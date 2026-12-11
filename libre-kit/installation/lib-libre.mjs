// Bibliothèque des outils d'opérateur de Prisme Libre (installer, vérifier, désinstaller). Prisme Libre se suffit (ADR
// 0008) : il n'exige rien de Prisme, ne lit aucun de ses fichiers, sauf la configuration de Prisme en lecture seule pour
// reprendre une installation 0.3.x (posée sur Prisme). Il reprend les fonctions exportées de la bibliothèque de Prisme
// par ./prisme-lib.mjs : dans le dépôt, un renvoi vers packages/agent-kit/installation/lib.mjs ; dans le paquet, une copie
// octet pour octet de ce fichier (du code, pas une installation de Prisme).
// Ce qu'il pose : son dossier <racine>/prisme-libre/ (configuration, manifeste, sauvegardes, journal), son script, sa
// skill dans le plugin de skills que l'agent charge (créé s'il manque), son bloc de consignes. Ses propres balises de
// consignes : les fonctions de bloc de Prisme ne lisent que les siennes.
import { basename, dirname, isAbsolute, join, resolve } from "node:path";
import {
  chmodSync, closeSync, constants, fchmodSync, lstatSync, openSync, renameSync, rmSync, unlinkSync, writeSync,
} from "node:fs";
import {
  callName, EXIT, findNode, layout, lstatOrNull, modeOf, readNoFollow, readTree, Refusal, withWritable,
} from "./prisme-lib.mjs";

export const LIBRE_SCRIPT_NAME = "prisme-libre-publier.mjs";
export const LIBRE_SKILL_NAME = "prisme-libre";
export const LIBRE_BEGIN = "<!-- PRISME-LIBRE:CONSIGNES -->";
export const LIBRE_END = "<!-- /PRISME-LIBRE:CONSIGNES -->";
/**
 * Nom du plugin de skills quand Prisme Libre le crée : « prisme », pour que le nom d'appel soit prisme:prisme-libre dans
 * tous les cas (racine vierge, Prisme déjà là, reprise d'une 0.3.x). Un plugin.json en place est toujours gardé.
 */
export const LIBRE_PLUGIN_NAME = "prisme";
/** plugin.json posé quand la racine du plugin n'en a pas : comparé octet pour octet à la désinstallation. */
export const LIBRE_PLUGIN_JSON = `${JSON.stringify({ name: LIBRE_PLUGIN_NAME, description: "Prisme Libre : Pages libres dans Buzz (Kit libre)." }, null, 2)}\n`;
/** Les clés de config.json, dans l'ordre où l'installateur les écrit ; loadLibreConfig (src/config.ts) n'en accepte pas d'autre. */
export const CONFIG_KEYS = ["sender", "buzzBin", "easycoreBin", "nodeBin", "owner"];
/** Ce que l'installateur peut créer autour de la skill (noms résolus par layout(), jamais des chemins), et en commun. */
export const LIBRE_CREATABLE = ["pluginRoot", "pluginMeta", "pluginJson", "skillsDir"];
export const LIBRE_SHARED_CREATABLE = ["scriptsParent"];
/**
 * Les dossiers qui ne sont pas à Prisme Libre et qu'une opération peut ouvrir un instant en écriture (withWritable) :
 * leur mode d'avant est noté au manifeste avant le premier geste, et remis par l'outil relancé après une coupure.
 */
export const OPENED_DIRS = ["workspace", "workerDir", "pluginRoot", "pluginMeta", "skillsDir", "scriptsParent", "legacyData", "legacyBackups"];

// ---------------------------------------------------------------------------------------------------------------
// Ce que l'agent peut faire après un refus. Personne ne travaille sur la machine de l'agent : chaque refus dit à
// l'agent ce qu'il peut relancer, ou qu'il ne peut rien et que la personne contacte Easylab.

export const NEXT = "Ce que vous pouvez faire :";
export const EASYLAB = "Vous ne pouvez rien y changer vous-même : dites à la personne de contacter Easylab, avec ce message.";
const ARGUMENT = `${NEXT} relire la commande dans INSTALLER-AGENT.md et la relancer telle qu'elle y est écrite.`;
/** « Ce que vous pouvez faire : … » */
export const next = (what) => `${NEXT} ${what}.`;
/** Les options d'une cible du manifeste (« principal », « worker:<slug> »). */
export const targetArgs = (key) => (key === "principal" ? "--cible principal" : `--cible worker --worker ${key.slice("worker:".length)}`);

/**
 * Une opération coupée sur une autre cible : à terminer d'abord. Sur un worker, c'est à Easylab (l'agent n'installe
 * pas de worker) : pas de « Ce que vous pouvez faire », runLibreTool ajoute « contacter Easylab ».
 */
export function pendingElsewhere(pending) {
  const tool = pending.operation === "installation" ? "installer-prisme-libre.mjs" : "desinstaller-prisme-libre.mjs";
  const what = `une ${pending.operation === "installation" ? "installation" : "désinstallation"} de Prisme Libre pour ${pending.cible} `
    + "a été coupée avant sa fin. Rien n'a été écrit.";
  const command = `${tool} ${targetArgs(pending.cible)}`;
  return new Refusal(EXIT.failed, pending.cible === "principal" ? `${what} ${next(`relancer d'abord ${command}, puis cette commande`)}`
    : `${what} À terminer d'abord par Easylab : ${command}.`);
}

/**
 * runTool de Prisme, aux refus complétés : un refus qui ne dit pas ce que l'agent peut faire reçoit « relire la
 * commande » (code 2) ou « contacter Easylab » (autres codes, et toute erreur inattendue). Préfixe « prisme-libre : ».
 */
export async function runLibreTool(body) {
  const out = (line) => process.stdout.write(`${line}\n`);
  try {
    process.exitCode = (await body(process.argv.slice(2), out)) ?? EXIT.done;
  } catch (e) {
    const known = e instanceof Refusal;
    const message = e instanceof Error ? e.message : String(e);
    const done = message.includes(NEXT) || message.includes(EASYLAB);
    const suffix = done ? "" : ` ${known && e.exitCode === EXIT.argument ? ARGUMENT : EASYLAB}`;
    process.stderr.write(`prisme-libre : ${message}${suffix}\n`);
    process.exitCode = known ? e.exitCode : EXIT.failed;
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Écritures reprenables. Le fichier temporaire d'une écriture a un nom fixe (« .<nom>.prisme-libre-tmp ») : une coupure
// peut le laisser, l'outil relancé le reconnaît comme sien et le retire (cleanTemps). writeTree, de la bibliothèque de
// Prisme, garde ses noms tirés au hasard (FROZEN_TMP), mais seulement dans le dossier de la skill, retiré en entier.

export const TMP_SUFFIX = ".prisme-libre-tmp";
const FROZEN_TMP = /^\..+\.prisme-[0-9a-f]{12}$/;
const tmpOf = (p) => join(dirname(p), `.${basename(p)}${TMP_SUFFIX}`);

/** writeAtomic de Prisme, au fichier temporaire de nom fixe : un reste d'une coupure est remplacé. */
export function writeAtomicLibre(p, content, mode) {
  const tmp = tmpOf(p);
  const st = lstatOrNull(tmp);
  if (st && !st.isFile()) throw new Refusal(EXIT.failed, `${tmp} n'est pas un fichier ordinaire : laissé en place, rien n'a été écrit`);
  if (st) unlinkSync(tmp);
  const fd = openSync(tmp, constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL | constants.O_NOFOLLOW, 0o600);
  try {
    writeSync(fd, typeof content === "string" ? Buffer.from(content, "utf8") : content);
    fchmodSync(fd, mode);
  } finally {
    closeSync(fd);
  }
  try {
    renameSync(tmp, p);
  } catch (e) {
    rmSync(tmp, { force: true });
    throw e;
  }
}

/** rewriteKeepingMode de Prisme, par writeAtomicLibre. */
export function rewriteKeepingModeLibre(p, text, mode) {
  withWritable(dirname(p), () => writeAtomicLibre(p, text, mode));
}

/** Retire les fichiers temporaires de nom fixe que writeAtomicLibre a pu laisser à côté des fichiers que posent les outils. */
export function cleanTemps(L) {
  for (const p of [L.config, L.manifest, L.script, L.pluginJson, L.claudeMd]) {
    const tmp = tmpOf(p);
    if (lstatOrNull(tmp)?.isFile()) withWritable(dirname(tmp), () => unlinkSync(tmp));
  }
}

/** Les modes des dossiers d'OPENED_DIRS qui existent et ne sont pas à Prisme Libre (ours : noms créés par lui). */
export function currentModes(L, ours) {
  /** @type {Record<string, number>} */
  const modes = {};
  for (const name of OPENED_DIRS) {
    if (L[name] === undefined || ours.includes(name)) continue;
    const st = lstatOrNull(L[name]);
    if (st && st.isDirectory()) modes[name] = modeOf(st);
  }
  return modes;
}

/** Remet les modes notés avant une opération coupée (un dossier ouvert en écriture par withWritable y est resté). */
export function restoreModes(L, modes) {
  for (const [name, m] of Object.entries(modes)) {
    const st = lstatOrNull(L[name]);
    if (st && st.isDirectory() && modeOf(st) !== m) chmodSync(L[name], m);
  }
}

/**
 * Vrai si le dossier ne porte qu'une partie de l'arborescence attendue (fichiers aux bonnes empreintes, modes non
 * regardés, plus les fichiers temporaires de writeTree) : ce qu'une écriture ou un retrait coupés laissent.
 */
export function treePartOf(dir, hashes) {
  const st = lstatOrNull(dir);
  if (!st || !st.isDirectory()) return false;
  const tree = readTree(dir);
  const dirs = new Set(Object.keys(hashes).flatMap((rel) => rel.split("/").slice(0, -1).map((_, i, parts) => parts.slice(0, i + 1).join("/"))));
  return [...tree.files].every(([rel, f]) => hashes[rel] === f.sha || FROZEN_TMP.test(basename(rel)))
    && [...tree.dirs.keys()].every((d) => d === "." || dirs.has(d));
}

/**
 * Les chemins de Prisme Libre. Du layout() de Prisme ne restent que ceux d'easycore : workspace, CLAUDE.md, racine du
 * plugin de skills et workspace/scripts. Données : <racine>/prisme-libre/ (config.json, installation.json, sauvegardes/).
 * legacy* : l'installation 0.3.x, posée sur Prisme, que l'installateur reprend.
 */
export function libreLayout(root, target) {
  const L = layout(root, target);
  const data = join(root, "prisme-libre");
  const scriptsDir = join(L.scriptsParent, "prisme-libre");
  return {
    root, workspace: L.workspace, workerDir: L.workerDir, claudeMd: L.claudeMd, scriptsParent: L.scriptsParent,
    pluginRoot: L.pluginRoot, pluginMeta: L.pluginMeta, pluginJson: L.pluginJson, skillsDir: L.skillsDir,
    data,
    config: join(data, "config.json"),
    manifest: join(data, "installation.json"),
    backups: join(data, "sauvegardes"),
    scriptsDir,
    script: join(scriptsDir, LIBRE_SCRIPT_NAME),
    skillDir: join(L.skillsDir, LIBRE_SKILL_NAME),
    legacyData: L.data,
    legacyManifest: join(L.data, "installation-libre.json"),
    legacyBackups: join(L.data, "sauvegardes-libre"),
    prismeConfig: L.config,
  };
}

/** Sources à copier : <kit>/dist/ (dans le dépôt source, construit par npm run build -w @prisme/libre-kit). Code 3 si elles manquent. */
export function libreSources(installationDir) {
  const dist = resolve(installationDir, "..", "dist");
  const script = join(dist, LIBRE_SCRIPT_NAME);
  const skill = join(dist, "skill", LIBRE_SKILL_NAME);
  const isFile = (p) => {
    try {
      return lstatSync(p).isFile();
    } catch {
      return false;
    }
  };
  if (!isFile(script) || !isFile(join(skill, "SKILL.md"))) {
    throw new Refusal(EXIT.prerequisite, `paquet incomplet : ${dist} doit contenir ${LIBRE_SCRIPT_NAME} et `
      + `skill/${LIBRE_SKILL_NAME}/SKILL.md. Rien n'a été écrit. ${next("refaire les étapes 1 et 2 de INSTALLER-AGENT.md "
        + "(git status --porcelain vide, shasum -c) ; si elles passent et que ce refus revient, dire à la personne de contacter "
        + "Easylab, avec ce message")}`);
  }
  return { script: /** @type {Buffer} */ (readNoFollow(script)?.buf), skill: readTree(skill) };
}

/**
 * Le bloc de consignes entre LIBRE_BEGIN et LIBRE_END : quand faire une Page libre, à qui l'adresser, nom d'appel de la
 * skill, chemins absolus, exemple. Pour l'agent principal, une première ligne en borne la portée (les workers peuvent
 * hériter de workspace/CLAUDE.md). Rien n'y dépend de ce qui est installé à côté : le vérificateur le recompose à l'identique.
 */
export function libreConsignes(plugin, node, script, principal = false, skillFile = "") {
  return [
    LIBRE_BEGIN,
    ...(principal ? [`Ce bloc ne vaut que pour l'agent qui a la skill \`${LIBRE_SKILL_NAME}\` et l'outil \`${node} ${script}\` autorisé ; sinon, ignorez-le.`] : []),
    `Pour publier une Page libre (une page HTML et CSS écrite par vous, montrée dans Buzz dans un cadre fermé), invoquez la skill \`${callName(plugin, LIBRE_SKILL_NAME)}\`.`,
    "Faites une Page libre quand la personne vous demande un tableau de bord, ou d'afficher ou de montrer quelque chose (compte rendu, fiche, tableau, présentation), et que cela tient dans les limites d'une Page libre.",
    "Prisme Libre ne vous interdit rien d'autre : si la personne demande un fichier HTML, un PDF, une archive ou un lien, ou si la page a besoin de ce qu'une Page libre refuse (script, formulaire, photos, vidéo, données chargées), faites ce qui est demandé avec vos outils habituels, et dites en une phrase pourquoi ce n'est pas une Page libre.",
    "Publiez-la avec `--pour <clé publique de la personne qui a demandé>` : le Panneau s'ouvre alors seul chez elle.",
    `La commande \`prisme-libre-publier\` de cette skill s'écrit toujours avec ces deux chemins absolus : \`${node} ${script}\`.`,
    `Exemple, depuis votre dossier de travail : \`${node} ${script} valider --fichier point.libre\`.`,
    ...(principal && skillFile ? [`Quand vous confiez à un worker une tâche dont le résultat doit s'afficher, écrivez dans la tâche : de lire \`${skillFile}\` et de le suivre, la commande \`${node} ${script}\`, et la clé publique de la personne à passer à \`--pour\`. Rien n'est à installer chez le worker.`] : []),
    LIBRE_END,
  ].join("\n");
}

// Les trois fonctions de bloc de Prisme (findBlock, upsertBlock, removeBlock), avec les balises de Prisme Libre : celles de
// Prisme ne lisent que BEGIN et END, et remplaceraient le bloc de Prisme par celui-ci. Même comportement, mêmes refus.

/** Position du bloc libre ; null s'il est absent ; refus (1) si les marqueurs sont incomplets, répétés ou inversés. */
export function findLibreBlock(text, file) {
  const count = (s) => text.split(s).length - 1;
  const begins = count(LIBRE_BEGIN);
  const ends = count(LIBRE_END);
  if (begins === 0 && ends === 0) return null;
  const start = text.indexOf(LIBRE_BEGIN);
  const end = text.indexOf(LIBRE_END);
  if (begins !== 1 || ends !== 1 || end < start) {
    throw new Refusal(EXIT.failed, `${file} : marqueurs ${LIBRE_BEGIN} … ${LIBRE_END} incomplets ou répétés. Rien n'a été écrit.`);
  }
  return { start, end: end + LIBRE_END.length };
}

/** Remplace le bloc libre en place, ou l'ajoute à la fin (« \n<bloc>\n », ou « <bloc>\n » si le fichier est vide). */
export function upsertLibreBlock(text, block, file) {
  const at = findLibreBlock(text, file);
  if (at) return text.slice(0, at.start) + block + text.slice(at.end);
  return text === "" ? `${block}\n` : `${text}\n${block}\n`;
}

/**
 * Retire le bloc libre ; en fin de fichier, retire aussi les deux « \n » (ou « \r\n ») qu'upsertLibreBlock a ajoutés.
 * Suivi d'un autre bloc ajouté après lui (« \n<bloc>\n\n<autre> », celui de Prisme par exemple), il part avec ses deux
 * « \n » : le fichier redevient ce qu'il aurait été sans lui.
 */
export function removeLibreBlock(text, file) {
  const at = findLibreBlock(text, file);
  if (!at) return text;
  const tail = text.slice(at.end);
  const appended = tail === "\n" || tail === "\r\n";
  if (appended && at.start === 0) return "";
  if (appended && text[at.start - 1] === "\n") {
    const before = tail === "\r\n" && text[at.start - 2] === "\r" ? 2 : 1;
    return text.slice(0, at.start - before);
  }
  if (text[at.start - 1] === "\n" && tail.startsWith("\n\n")) return text.slice(0, at.start - 1) + tail.slice(1);
  return text.slice(0, at.start) + text.slice(at.end);
}

const SHA = /^[0-9a-f]{64}$/;
const TARGET_KEY = /^(principal|worker:[a-z0-9][a-z0-9-]{0,63})$/;
const SKILL_FILE = /^[A-Za-z0-9._-]+(\/[A-Za-z0-9._-]+)*$/;
const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const onlyKeys = (o, keys) => Object.keys(o).length === keys.length && keys.every((k) => Object.hasOwn(o, k));
const someKeys = (o, keys) => Object.keys(o).every((k) => keys.includes(k));
const validHashes = (h) => isObject(h) && Object.keys(h).length > 0 && Object.entries(h).every(([rel, sha]) => SKILL_FILE.test(rel)
  && !rel.split("/").some((part) => part === "." || part === "..") && typeof sha === "string" && SHA.test(sha));
const validNode = (n) => typeof n === "string" && isAbsolute(n);
const createdList = (list, allowed) => Array.isArray(list) && list.every((c) => allowed.includes(c));
/** L'entrée d'une cible dans les deux formats : skill, node, consignes, script ; plus created en version 2. */
const validEntry = (t, version) => isObject(t)
  && onlyKeys(t, version === 1 ? ["skill", "node", "consignes", "script"] : ["skill", "node", "consignes", "script", "created"])
  && validHashes(t.skill) && validNode(t.node) && typeof t.consignes === "string" && SHA.test(t.consignes)
  && typeof t.script === "string" && SHA.test(t.script) && (version === 1 || createdList(t.created, LIBRE_CREATABLE));

const shaList = (l) => Array.isArray(l) && l.every((x) => typeof x === "string" && SHA.test(x));
/** L'opération en cours (enCours) : sa cible, les modes notés, et les autres états reconnus comme les siens. */
const validPending = (e) => isObject(e) && onlyKeys(e, ["operation", "cible", "modes", "skill", "script", "config", "consignes"])
  && (e.operation === "installation" || e.operation === "desinstallation") && typeof e.cible === "string" && TARGET_KEY.test(e.cible)
  && isObject(e.modes) && Object.entries(e.modes).every(([k, v]) => OPENED_DIRS.includes(k) && Number.isInteger(v) && v >= 0 && v <= 0o7777)
  && Array.isArray(e.skill) && e.skill.every(validHashes) && shaList(e.script) && shaList(e.config) && shaList(e.consignes);

/** Lit un manifeste JSON ; null s'il n'existe pas ; refus (1) si valid le rejette. */
function readJson(p, valid) {
  const file = readNoFollow(p);
  if (!file) return null;
  let m;
  try {
    m = JSON.parse(file.buf.toString("utf8"));
  } catch {
    m = undefined;
  }
  if (!valid(m)) throw new Refusal(EXIT.failed, `${p} est illisible ou a été modifié hors des outils de Prisme Libre. Rien n'a été écrit.`);
  return m;
}

/**
 * Manifeste <racine>/prisme-libre/installation.json (600), format fermé, version 2 :
 * { version: 2, script, config, targets: { <cible>: { skill: { <fichier>: <sha> }, node, consignes: <sha du bloc>,
 * script: <sha du script posé avec cette cible>, created: [ce que l'installateur a créé autour de la skill] } },
 * kept?: { <cible>: [créé, gardé à la désinstallation] }, shared?: ["scriptsParent"], enCours?: { operation, cible, modes,
 * skill: [...], script: [...], config: [...], consignes: [...] } }. Sans cible, il ne garde que kept et shared (script et
 * config sont partis). Le script est partagé : quand targets[k].script diffère de script, la skill de k vient d'un autre
 * paquet que le script en place.
 * enCours : écrit avant le premier geste d'une opération (le manifeste dit alors l'état visé), retiré à sa fin. Une
 * coupure le laisse : l'outil relancé sait que ce qui est en place, même à moitié posé ou retiré, est à lui s'il
 * correspond à l'état visé ou à l'un des états d'avant notés (skill, script, config, consignes), et remet les modes notés
 * des dossiers qu'il avait ouverts. null s'il n'existe pas ; tout écart : refus (1).
 * @returns {{ version: 2; script?: string; config?: string; targets: Record<string, { skill: Record<string, string>; node: string; consignes: string; script: string; created: string[] }>; kept?: Record<string, string[]>; shared?: string[]; enCours?: { operation: "installation" | "desinstallation"; cible: string; modes: Record<string, number>; skill: Record<string, string>[]; script: string[]; config: string[]; consignes: string[] } } | null}
 */
export function readLibreManifest(p) {
  return readJson(p, (m) => {
    if (!isObject(m) || !someKeys(m, ["version", "script", "config", "targets", "kept", "shared", "enCours"]) || m.version !== 2
      || !isObject(m.targets)) return false;
    if (m.enCours !== undefined && !validPending(m.enCours)) return false;
    const installed = Object.keys(m.targets).length > 0;
    if (installed ? !(SHA.test(m.script) && SHA.test(m.config)) : (m.script !== undefined || m.config !== undefined)) return false;
    if (!installed && m.kept === undefined && m.shared === undefined) return false;
    if (m.shared !== undefined && !createdList(m.shared, LIBRE_SHARED_CREATABLE)) return false;
    if (m.kept !== undefined && !(isObject(m.kept)
      && Object.entries(m.kept).every(([key, list]) => TARGET_KEY.test(key) && createdList(list, LIBRE_CREATABLE)))) return false;
    return Object.entries(m.targets).every(([key, t]) => TARGET_KEY.test(key) && validEntry(t, 2));
  });
}

/**
 * Manifeste de Prisme Libre 0.3.x, <racine>/prisme/installation-libre.json, version 1 : { version: 1, script, targets:
 * { <cible>: { skill, node, consignes, script } } }. Lu seulement pour le reprendre. null s'il n'existe pas ; écart : refus (1).
 * @returns {{ version: 1; script: string; targets: Record<string, { skill: Record<string, string>; node: string; consignes: string; script: string }> } | null}
 */
export function readLegacyManifest(p) {
  return readJson(p, (m) => isObject(m) && onlyKeys(m, ["version", "script", "targets"]) && m.version === 1
    && typeof m.script === "string" && SHA.test(m.script) && isObject(m.targets) && Object.keys(m.targets).length > 0
    && Object.entries(m.targets).every(([key, t]) => TARGET_KEY.test(key) && validEntry(t, 1)));
}

/**
 * Le texte d'un CLAUDE.md, s'il est en UTF-8 ; sinon refus (1) : le réécrire changerait ses octets hors du bloc. Le BOM
 * éventuel reste dans le texte rendu, comme avant.
 */
export function utf8Text(buf, file) {
  try {
    new TextDecoder("utf-8", { fatal: true }).decode(buf);
  } catch {
    throw new Refusal(EXIT.failed, `${file} n'est pas en UTF-8 : le réécrire changerait ses octets hors du bloc. Rien n'a été écrit.`);
  }
  return buf.toString("utf8");
}

/**
 * Une configuration au format que lit le script (loadLibreConfig) : objet JSON, aucune clé inconnue, sender easycore ou
 * buzz, chemin de l'expéditeur choisi absolu (l'autre absolu s'il est donné), nodeBin absolu, owner en forme de clé
 * publique, fichier fermé au groupe et aux autres. Rend la configuration, ou le motif du refus (texte).
 * @returns {{ sender?: "easycore" | "buzz"; buzzBin?: string; easycoreBin?: string; nodeBin: string; owner?: string } | string}
 */
export function checkConfig(file) {
  if ((file.mode & 0o077) !== 0) return `ouverte au groupe ou aux autres (mode ${file.mode.toString(8)}, attendu 600)`;
  let c;
  try {
    c = JSON.parse(file.buf.toString("utf8"));
  } catch {
    return "ce n'est pas du JSON valide";
  }
  if (c === null || typeof c !== "object" || Array.isArray(c)) return "ce n'est pas un objet JSON";
  const unknown = Object.keys(c).filter((k) => !CONFIG_KEYS.includes(k));
  if (unknown.length) return `clés inconnues : ${unknown.join(", ")}`;
  const absolute = (v) => typeof v === "string" && isAbsolute(v);
  if (c.sender !== undefined && c.sender !== "easycore" && c.sender !== "buzz") return "sender doit valoir easycore ou buzz";
  const buzz = c.sender === "buzz";
  if (buzz ? !absolute(c.buzzBin) : c.buzzBin !== undefined && !absolute(c.buzzBin)) return "buzzBin n'est pas un chemin absolu";
  if (buzz ? c.easycoreBin !== undefined && !absolute(c.easycoreBin) : !absolute(c.easycoreBin)) return "easycoreBin n'est pas un chemin absolu";
  if (!absolute(c.nodeBin)) return "nodeBin n'est pas un chemin absolu";
  if (c.owner !== undefined && (typeof c.owner !== "string" || !/^[0-9a-f]{64}$/.test(c.owner))) return "owner n'a pas la forme d'une clé publique";
  return c;
}

/** Le Node d'une configuration, s'il s'exécute encore en version ≥ 22.14 ; sinon refus (3) qui nomme le fichier. */
export function keptNode(nodeBin, path) {
  try {
    return findNode(nodeBin);
  } catch (e) {
    if (!(e instanceof Refusal)) throw e;
    throw new Refusal(EXIT.prerequisite, `${path} : son nodeBin ${nodeBin} ne convient plus (${e.message}). Rien n'a été écrit.`);
  }
}
