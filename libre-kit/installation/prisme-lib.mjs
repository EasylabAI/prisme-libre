// Bibliothèque commune des outils d'opérateur du Kit agent (installer, vérifier, désinstaller). Bibliothèque standard
// de Node seulement. Ces outils ne sont jamais autorisés à un worker : seul l'opérateur les lance.
// Règles : aucune écriture à travers un lien symbolique, aucune lecture des secrets d'easycore, aucune clé affichée en
// entier, aucun geste sur la configuration d'easycore (les outils autorisés restent à poser par l'opérateur).
import { execFileSync } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import {
  accessSync, chmodSync, closeSync, constants, fchmodSync, fstatSync, lstatSync, mkdirSync, openSync, readdirSync,
  readFileSync, realpathSync, renameSync, rmdirSync, rmSync, statSync, unlinkSync, writeSync,
} from "node:fs";
import { tmpdir, userInfo } from "node:os";
import { basename, delimiter, dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { parseArgs } from "node:util";

/** Codes de sortie des trois outils. */
export const EXIT = { done: 0, failed: 1, argument: 2, prerequisite: 3 };

/** Version minimale de Node exigée par la distro easycore. */
export const NODE_MIN = { major: 22, minor: 14 };

/** Ordre de recherche de l'installeur d'easycore (installer/lib/common.sh) : un Node 22 qui s'exécute réellement. */
export const NODE_CANDIDATES = [
  "/opt/homebrew/opt/node@22/bin/node", "/usr/local/opt/node@22/bin/node", "/opt/homebrew/bin/node", "/usr/local/bin/node",
];

export const SKILL_NAME = "prisme-dessiner";
/** Les skills posées par le Kit : la première est celle de la version 0.1.x. */
export const SKILL_NAMES = ["prisme-dessiner", "prisme-page"];
export const SCRIPT_NAME = "prisme-publier.mjs";
export const BEGIN = "<!-- PRISME:CONSIGNES -->";
export const END = "<!-- /PRISME:CONSIGNES -->";
const SLUG = /^[a-z0-9][a-z0-9-]{0,63}$/;
const PUBKEY = /^[0-9a-f]{64}$/;
const PLUGIN_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
/** Caractères qu'un motif d'outil Bash(...) ou une ligne de commande sans guillemets ne sait pas porter. */
const UNSAFE_PATH = /[\s$`\\;&|<>'"*?()[\]{}!#~%]/;

/** plugin.json posé quand la racine du plugin n'en a pas : comparé octet pour octet à la désinstallation. */
export const OWN_PLUGIN_JSON = `${JSON.stringify({ name: "prisme", description: "Prisme : affichages graphiques dans Buzz (Kit agent)." }, null, 2)}\n`;

/** Refus attendu : un message pour l'opérateur et un code de sortie. */
export class Refusal extends Error {
  /** @param {number} exitCode @param {string} message */
  constructor(exitCode, message) {
    super(message);
    this.exitCode = exitCode;
  }
}

/** Lance un outil : sortie standard ligne par ligne, refus sur la sortie d'erreur, code de sortie fermé. */
export async function runTool(body) {
  const out = (line) => process.stdout.write(`${line}\n`);
  try {
    process.exitCode = (await body(process.argv.slice(2), out)) ?? EXIT.done;
  } catch (e) {
    const known = e instanceof Refusal;
    process.stderr.write(`prisme : ${e instanceof Error ? e.message : String(e)}\n`);
    process.exitCode = known ? e.exitCode : EXIT.failed;
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Arguments

/**
 * Lit les options : toute option inconnue, répétée, sans valeur ou un argument positionnel donne le code 2.
 * @param {string[]} argv @param {string[]} strings @param {string[]} booleans
 */
export function readOptions(argv, strings, booleans) {
  /** @type {Record<string, { type: "string" | "boolean" }>} */
  const options = {};
  for (const s of strings) options[s] = { type: "string" };
  for (const b of booleans) options[b] = { type: "boolean" };
  let parsed;
  try {
    parsed = parseArgs({ args: argv, options, strict: true, allowPositionals: false, tokens: true });
  } catch (e) {
    throw new Refusal(EXIT.argument, e instanceof Error ? e.message : "arguments invalides");
  }
  const seen = new Set();
  for (const t of parsed.tokens) {
    if (t.kind !== "option") continue;
    if (seen.has(t.name)) throw new Refusal(EXIT.argument, `--${t.name} est donné deux fois`);
    seen.add(t.name);
  }
  return /** @type {Record<string, string | boolean | undefined>} */ (parsed.values);
}

/** Cible : { cible: "worker", worker } ou { cible: "principal" }. */
export function readTarget(values) {
  const cible = values.cible;
  if (cible === "worker") {
    const worker = values.worker;
    if (typeof worker !== "string") throw new Refusal(EXIT.argument, "--worker <slug> est obligatoire avec --cible worker");
    if (!SLUG.test(worker)) throw new Refusal(EXIT.argument, "--worker : minuscules, chiffres et tirets seulement");
    return { cible, worker };
  }
  if (cible === "principal") {
    if (values.worker !== undefined) throw new Refusal(EXIT.argument, "--worker ne va qu'avec --cible worker");
    return { cible };
  }
  throw new Refusal(EXIT.argument, "--cible worker ou --cible principal est obligatoire");
}

export const targetKey = (target) => (target.cible === "worker" ? `worker:${target.worker}` : "principal");

/** --signataire : clé publique (64 caractères hexadécimaux minuscules) qui signe les messages de l'agent. */
export function readSigner(value) {
  if (value === undefined) return undefined;
  if (typeof value !== "string" || !PUBKEY.test(value)) {
    throw new Refusal(EXIT.argument, "--signataire : clé publique de 64 caractères hexadécimaux minuscules");
  }
  return value;
}

/** Une clé n'est jamais affichée en entier : une clé privée a la même forme qu'une clé publique. */
export const shortKey = (key) => `${key.slice(0, 8)}…`;

export const defaultRoot = () => join(userInfo().homedir, ".easycore");

/**
 * Racine easycore. Par défaut ~/.easycore (dossier personnel lu par os.userInfo(), jamais par $HOME). Une autre
 * racine est réservée au mode à blanc, à la vérification et aux essais : une écriture réelle n'y est acceptée que
 * sous le dossier temporaire du système (arbitrage 21), car le script de publication ne lit sa configuration que
 * dans ~/.easycore/prisme/.
 */
export function resolveRoot(value, { writes }) {
  if (value === undefined) return defaultRoot();
  if (typeof value !== "string" || !isAbsolute(value)) throw new Refusal(EXIT.argument, "--racine doit être un chemin absolu");
  const root = resolve(value);
  if (!writes || root === defaultRoot()) return root;
  let real;
  try {
    real = realpathSync(root);
  } catch {
    throw new Refusal(EXIT.argument, `--racine ${root} n'existe pas`);
  }
  const tmp = realpathSync(tmpdir());
  if (!real.startsWith(tmp + sep)) {
    throw new Refusal(EXIT.argument, "--racine autre que ~/.easycore est réservé au mode à blanc et aux essais : "
      + "le script de publication ne lit sa configuration que dans ~/.easycore/prisme/");
  }
  return root;
}

// ---------------------------------------------------------------------------------------------------------------
// Emplacements

/** Tous les chemins que les outils touchent, pour une racine et une cible. */
export function layout(root, target) {
  const workspace = join(root, "workspace");
  const data = join(root, "prisme");
  const scriptsParent = join(workspace, "scripts");
  const scriptsDir = join(scriptsParent, "prisme");
  const workerDir = target.cible === "worker" ? join(workspace, target.worker) : undefined;
  const pluginRoot = workerDir ? join(workerDir, "skills") : join(workspace, "skills");
  return {
    root, workspace, data,
    config: join(data, "config.json"),
    manifest: join(data, "installation.json"),
    backups: join(data, "sauvegardes"),
    scriptsParent, scriptsDir,
    script: join(scriptsDir, SCRIPT_NAME),
    pluginRoot,
    pluginMeta: join(pluginRoot, ".claude-plugin"),
    pluginJson: join(pluginRoot, ".claude-plugin", "plugin.json"),
    skillsDir: join(pluginRoot, "skills"),
    /** @type {Record<string, string>} */
    skillDirs: Object.fromEntries(SKILL_NAMES.map((n) => [n, join(pluginRoot, "skills", n)])),
    workerDir,
    // Dossier de travail du worker, ou workspace/ pour l'agent principal.
    claudeMd: join(workerDir ?? workspace, "CLAUDE.md"),
  };
}

/** Sources à copier : <kit>/dist/, construit par npm run build -w @prisme/agent-kit. Code 3 si elles manquent. */
export function kitSources(installationDir) {
  const dist = resolve(installationDir, "..", "dist");
  const script = join(dist, SCRIPT_NAME);
  const skill = (name) => join(dist, "skill", name);
  const isFile = (p) => {
    try {
      return lstatSync(p).isFile();
    } catch {
      return false;
    }
  };
  if (!isFile(script) || !SKILL_NAMES.every((n) => isFile(join(skill(n), "SKILL.md")))) {
    throw new Refusal(EXIT.prerequisite, `kit non construit : ${dist} doit contenir ${SCRIPT_NAME}, `
      + `${SKILL_NAMES.map((n) => `skill/${n}/SKILL.md`).join(" et ")}. `
      + "Construire d'abord, à la racine du dépôt : npm run build -w @prisme/agent-kit");
  }
  return { script: readFileSync(script), skills: Object.fromEntries(SKILL_NAMES.map((n) => [n, readTree(skill(n))])) };
}

// ---------------------------------------------------------------------------------------------------------------
// Prérequis

/** Version de Node d'un binaire, en l'exécutant (« --version ») sans interpréteur de commandes ; null si illisible. */
export function nodeVersion(bin) {
  let text;
  try {
    text = execFileSync(bin, ["--version"], { encoding: "utf8", timeout: 10_000, stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
  const m = /^v(\d+)\.(\d+)\.(\d+)$/.exec(text);
  return m ? { text, major: Number(m[1]), minor: Number(m[2]) } : null;
}

const recentEnough = (v) => v.major > NODE_MIN.major || (v.major === NODE_MIN.major && v.minor >= NODE_MIN.minor);

export function executableFile(p) {
  try {
    if (!statSync(p).isFile()) return false;
    accessSync(p, constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

/** Refuse (3) un chemin qu'un motif Bash(...) sans guillemets ne sait pas porter. */
export function assertPlainPath(p, label) {
  if (!isAbsolute(p) || UNSAFE_PATH.test(p)) {
    throw new Refusal(EXIT.prerequisite, `${label} ${JSON.stringify(p)} : chemin absolu sans espace ni caractère spécial exigé (motifs d'outils)`);
  }
}

/**
 * Un Node ≥ 22.14 par chemin absolu : --node s'il est donné, sinon le premier candidat qui s'exécute. Le chemin
 * n'est pas résolu par realpath : un chemin de Cellar casserait à la prochaine mise à jour de Homebrew.
 */
export function findNode(explicit) {
  if (explicit !== undefined && (typeof explicit !== "string" || !isAbsolute(explicit))) {
    throw new Refusal(EXIT.argument, "--node doit être un chemin absolu");
  }
  const candidates = explicit === undefined ? NODE_CANDIDATES : [explicit];
  const seen = [];
  for (const c of candidates) {
    if (!executableFile(c)) continue;
    const v = nodeVersion(c);
    if (v && recentEnough(v)) {
      assertPlainPath(c, "Node");
      return { path: c, version: v.text };
    }
    seen.push(`${c} (${v ? v.text : "ne répond pas"})`);
  }
  throw new Refusal(EXIT.prerequisite, `aucun Node ≥ ${NODE_MIN.major}.${NODE_MIN.minor} trouvé`
    + `${seen.length ? ` : ${seen.join(", ")}` : ` parmi ${candidates.join(", ")}`}. Passer --node <chemin absolu>`);
}

/** Le binaire easycore par chemin absolu : --easycore s'il est donné, sinon le PATH puis les emplacements Homebrew. */
export function findEasycore(explicit) {
  if (explicit !== undefined && (typeof explicit !== "string" || !isAbsolute(explicit))) {
    throw new Refusal(EXIT.argument, "--easycore doit être un chemin absolu");
  }
  const fromPath = (process.env.PATH ?? "").split(delimiter).filter((d) => isAbsolute(d)).map((d) => join(d, "easycore"));
  const candidates = explicit === undefined ? [...fromPath, "/opt/homebrew/bin/easycore", "/usr/local/bin/easycore"] : [explicit];
  const found = candidates.find(executableFile);
  if (!found) {
    throw new Refusal(EXIT.prerequisite, explicit === undefined
      ? "binaire easycore introuvable (PATH, /opt/homebrew/bin, /usr/local/bin). Passer --easycore <chemin absolu>"
      : `${explicit} n'est pas un fichier exécutable`);
  }
  assertPlainPath(found, "easycore");
  return found;
}

// ---------------------------------------------------------------------------------------------------------------
// Système de fichiers sans lien symbolique

/** lstat, ou null si le chemin n'existe pas. */
export function lstatOrNull(p) {
  try {
    return lstatSync(p);
  } catch (e) {
    if (/** @type {NodeJS.ErrnoException} */ (e).code === "ENOENT") return null;
    throw e;
  }
}

export const modeOf = (st) => st.mode & 0o777;

/** Refuse (1) si un élément du chemin, de la racine (exclue) jusqu'à p (inclus), est un lien symbolique. */
export function assertNoLink(root, p) {
  const rel = relative(root, p);
  if (rel.startsWith("..") || isAbsolute(rel)) throw new Refusal(EXIT.failed, `${p} est hors de la racine ${root}`);
  let cur = root;
  for (const part of rel.split(sep).filter(Boolean)) {
    cur = join(cur, part);
    const st = lstatOrNull(cur);
    if (!st) return;
    if (st.isSymbolicLink()) throw new Refusal(EXIT.failed, `${cur} est un lien symbolique : refusé, rien n'est suivi`);
  }
}

/** Lit un fichier ordinaire sans suivre de lien ; null s'il n'existe pas ; refus (1) si c'est un lien ou autre chose. */
export function readNoFollow(p) {
  let fd;
  try {
    fd = openSync(p, constants.O_RDONLY | constants.O_NOFOLLOW);
  } catch (e) {
    const code = /** @type {NodeJS.ErrnoException} */ (e).code;
    if (code === "ENOENT") return null;
    if (code === "ELOOP") throw new Refusal(EXIT.failed, `${p} est un lien symbolique : refusé, rien n'est suivi`);
    throw e;
  }
  try {
    const st = fstatSync(fd);
    if (!st.isFile()) throw new Refusal(EXIT.failed, `${p} n'est pas un fichier ordinaire`);
    return { buf: readFileSync(fd), mode: modeOf(st) };
  } finally {
    closeSync(fd);
  }
}

/** Écrit par un fichier temporaire (O_EXCL, sans lien) renommé à la place de p : jamais d'écriture à travers un lien. */
export function writeAtomic(p, content, mode) {
  const tmp = join(dirname(p), `.${basename(p)}.prisme-${randomBytes(6).toString("hex")}`);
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

/** Exécute fn avec dir accessible en écriture au propriétaire, puis rend son mode d'origine. */
export function withWritable(dir, fn) {
  const st = lstatSync(dir);
  const orig = st.mode & 0o7777;
  const change = (orig & 0o300) !== 0o300;
  if (change) chmodSync(dir, orig | 0o300);
  try {
    return fn();
  } finally {
    if (change) chmodSync(dir, orig);
  }
}

/** Crée dir (et ses parents absents) ; les dossiers créés prennent createdMode. Rend la liste des dossiers créés. */
export function ensureDir(dir, createdMode) {
  const st = lstatOrNull(dir);
  if (st) {
    if (!st.isDirectory()) throw new Refusal(EXIT.failed, `${dir} existe et n'est pas un dossier`);
    return [];
  }
  const created = ensureDir(dirname(dir), createdMode);
  withWritable(dirname(dir), () => mkdirSync(dir, { mode: 0o700 }));
  chmodSync(dir, createdMode);
  return [...created, dir];
}

const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");

/**
 * Arborescence lue sans suivre de lien : fichiers (contenu, empreinte, mode) et dossiers (mode), par chemin relatif
 * trié. Un lien symbolique dedans : refus (1).
 */
export function readTree(dir) {
  /** @type {{ files: Map<string, { buf: Buffer; sha: string; mode: number }>; dirs: Map<string, number> }} */
  const tree = { files: new Map(), dirs: new Map() };
  const walk = (p, rel) => {
    const st = lstatSync(p);
    if (st.isSymbolicLink()) throw new Refusal(EXIT.failed, `${p} est un lien symbolique : refusé, rien n'est suivi`);
    if (st.isDirectory()) {
      tree.dirs.set(rel || ".", modeOf(st));
      for (const name of readdirSync(p).sort()) walk(join(p, name), rel ? `${rel}/${name}` : name);
    } else if (st.isFile()) {
      const buf = readFileSync(p);
      tree.files.set(rel, { buf, sha: sha256(buf), mode: modeOf(st) });
    } else {
      throw new Refusal(EXIT.failed, `${p} n'est ni un fichier ni un dossier`);
    }
  };
  walk(dir, "");
  return tree;
}

export const shaOf = sha256;

/** Empreintes des fichiers d'une arborescence, pour le manifeste. */
export const treeHashes = (tree) => Object.fromEntries([...tree.files].map(([rel, f]) => [rel, f.sha]));

/** Vrai si l'arborescence en place porte exactement les fichiers attendus, en 444, et des dossiers en 555. */
export function treeMatches(dir, hashes) {
  const st = lstatOrNull(dir);
  if (!st || !st.isDirectory()) return false;
  const tree = readTree(dir);
  const names = Object.keys(hashes).sort();
  if ([...tree.files.keys()].sort().join("\n") !== names.join("\n")) return false;
  for (const name of names) {
    const f = tree.files.get(name);
    if (!f || f.sha !== hashes[name] || f.mode !== 0o444) return false;
  }
  return [...tree.dirs.values()].every((m) => m === 0o555);
}

/** Rend une arborescence supprimable (dossiers en 700), sans suivre de lien. */
function unlockTree(p) {
  const st = lstatSync(p);
  if (!st.isDirectory()) return;
  chmodSync(p, 0o700);
  for (const name of readdirSync(p)) unlockTree(join(p, name));
}

/** Supprime une arborescence (jamais à travers un lien : refus si dir en est un). */
export function removeTree(dir) {
  const st = lstatOrNull(dir);
  if (!st) return false;
  if (st.isSymbolicLink()) throw new Refusal(EXIT.failed, `${dir} est un lien symbolique : refusé, rien n'est suivi`);
  withWritable(dirname(dir), () => {
    unlockTree(dir);
    rmSync(dir, { recursive: true });
  });
  return true;
}

/** Copie une arborescence lue par readTree : fichiers en 444, dossiers en 555. */
export function writeTree(tree, dir) {
  withWritable(dirname(dir), () => mkdirSync(dir, { mode: 0o700 }));
  const dirs = [...tree.dirs.keys()].filter((d) => d !== ".").sort();
  for (const d of dirs) mkdirSync(join(dir, d), { mode: 0o700 });
  for (const [rel, f] of tree.files) writeAtomic(join(dir, rel), f.buf, 0o444);
  for (const d of dirs.reverse()) chmodSync(join(dir, d), 0o555);
  chmodSync(dir, 0o555);
}

/** Supprime un fichier ordinaire (pas un lien) dans un dossier peut-être en lecture seule. */
export function removeFile(p) {
  const st = lstatOrNull(p);
  if (!st) return false;
  if (!st.isFile()) throw new Refusal(EXIT.failed, `${p} n'est pas un fichier ordinaire : laissé en place`);
  withWritable(dirname(p), () => unlinkSync(p));
  return true;
}

/** Supprime un dossier s'il est vide (et n'est pas un lien). */
export function removeDirIfEmpty(dir) {
  const st = lstatOrNull(dir);
  if (!st || !st.isDirectory() || readdirSync(dir).length > 0) return false;
  withWritable(dirname(dir), () => rmdirSync(dir));
  return true;
}

// ---------------------------------------------------------------------------------------------------------------
// Plugin, manifeste, consignes

/** Nom du plugin en place (plugin.json), ou null s'il n'y en a pas. Refus (1) s'il est illisible. */
export function pluginName(pluginJson) {
  const file = readNoFollow(pluginJson);
  if (!file) return null;
  let name;
  try {
    name = JSON.parse(file.buf.toString("utf8")).name;
  } catch {
    throw new Refusal(EXIT.failed, `${pluginJson} n'est pas du JSON valide : laissé tel quel, installation arrêtée`);
  }
  if (typeof name !== "string" || !PLUGIN_NAME.test(name)) {
    throw new Refusal(EXIT.failed, `${pluginJson} n'a pas de nom de plugin lisible : laissé tel quel, installation arrêtée`);
  }
  return name;
}

export const callName = (plugin, skill = SKILL_NAME) => `${plugin}:${skill}`;

/** Ce que l'installateur peut avoir créé autour de la skill ; noms résolus par layout(), jamais des chemins. */
export const CREATABLE = ["pluginRoot", "pluginMeta", "pluginJson", "skillsDir"];
const TARGET_KEY = /^(principal|worker:[a-z0-9][a-z0-9-]{0,63})$/;
const SHA = /^[0-9a-f]{64}$/;
const SKILL_FILE = /^[A-Za-z0-9._-]+(\/[A-Za-z0-9._-]+)*$/;

const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const onlyKeys = (o, keys) => Object.keys(o).every((k) => keys.includes(k));

/** Dossier commun que l'installateur peut avoir créé (workspace/scripts), retiré vide avec la dernière cible. */
export const SHARED_CREATABLE = ["scriptsParent"];

const createdList = (list, allowed) => Array.isArray(list) && list.every((c) => allowed.includes(c));

/** Empreintes des fichiers d'une skill, par chemin relatif sans « . » ni « .. ». */
const validHashes = (h) => isObject(h) && Object.entries(h).every(([rel, sha]) => SKILL_FILE.test(rel)
  && !rel.split("/").some((part) => part === "." || part === "..") && typeof sha === "string" && SHA.test(sha));

/** Entrée d'une cible : version 1 (0.1.x), { skill, created } ; version 2, { skills: { <nom>: empreintes }, created }. */
const validEntry = (t, version) => isObject(t) && createdList(t.created, CREATABLE) && (version === 1
  ? onlyKeys(t, ["skill", "created"]) && validHashes(t.skill)
  : onlyKeys(t, ["skills", "created"]) && isObject(t.skills) && Object.keys(t.skills).length > 0
    && Object.entries(t.skills).every(([name, h]) => SKILL_NAMES.includes(name) && validHashes(h)));

function validManifest(m) {
  if (!isObject(m) || !onlyKeys(m, ["version", "script", "config", "targets", "kept", "shared"])) return false;
  if ((m.version !== 1 && m.version !== 2) || !isObject(m.targets)) return false;
  // Sans cible, le manifeste ne garde que ce qui est encore en place (kept, shared) : script et config sont partis.
  const installed = Object.keys(m.targets).length > 0;
  if (installed ? !(SHA.test(m.script) && SHA.test(m.config)) : (m.script !== undefined || m.config !== undefined)) return false;
  if (m.shared !== undefined && !createdList(m.shared, SHARED_CREATABLE)) return false;
  if (m.kept !== undefined && !(isObject(m.kept)
    && Object.entries(m.kept).every(([key, list]) => TARGET_KEY.test(key) && createdList(list, CREATABLE)))) return false;
  return Object.entries(m.targets).every(([key, t]) => TARGET_KEY.test(key) && validEntry(t, m.version));
}

/**
 * Manifeste <racine>/prisme/installation.json (600) : ce que l'installateur a posé, par cible, avec les empreintes
 * (script, configuration, fichiers de la skill) et ce qu'il a créé autour de la skill. À part de config.json, que
 * loadConfig lit avec une liste fermée de clés. Format fermé : tout écart donne un refus (1).
 * kept : par cible désinstallée, ce qu'elle avait créé et qui reste en place (plugin gardé pour une autre skill) ;
 * shared : dossiers communs créés (workspace/scripts). Un manifeste sans cible ne porte que kept et shared.
 * Version 2 : skills, empreintes par skill. La version 1 (0.1.x, une skill) est toujours lue, rendue en version 2 :
 * { skill: … } vaut { skills: { "prisme-dessiner": … } }. Les outils n'écrivent que la version 2 (écart E21), sauf un
 * manifeste sans cible (après la dernière désinstallation, quand kept ou shared restent) : écrit en version 1, identique
 * à la version 2 dans ce cas, pour que les outils 0.1.x puissent réinstaller (retour arrière, lot 6).
 * @returns {{ version: 2; script?: string; config?: string; targets: Record<string, { skills: Record<string, Record<string, string>>; created: string[] }>; kept?: Record<string, string[]>; shared?: string[] } | null}
 */
export function readManifest(p) {
  const file = readNoFollow(p);
  if (!file) return null;
  let m;
  try {
    m = JSON.parse(file.buf.toString("utf8"));
  } catch {
    m = undefined;
  }
  if (!validManifest(m)) throw new Refusal(EXIT.failed, `${p} est illisible ou modifié à la main : le corriger ou le retirer à la main`);
  if (m.version === 2) return m;
  const targets = Object.fromEntries(Object.entries(m.targets)
    .map(([key, t]) => [key, { skills: { [SKILL_NAME]: t.skill }, created: t.created }]));
  return { ...m, version: 2, targets };
}

export const manifestText = (m) => `${JSON.stringify(m, null, 2)}\n`;

/**
 * Les lignes de consignes entre les deux marqueurs : noms d'appel des deux skills, règle de choix, chemins absolus,
 * exemple. Pour l'agent principal, une première ligne en borne la portée : les workers peuvent hériter de
 * workspace/CLAUDE.md. plugin : nom du plugin qui porte les skills.
 */
export function consignesBlock(plugin, node, script, principal = false) {
  const [drawing, page] = SKILL_NAMES;
  return [
    BEGIN,
    ...(principal ? [`Ce bloc ne vaut que pour l'agent qui a la skill \`${drawing}\` ou \`${page}\` et l'outil \`${node} ${script}\` autorisé ; sinon, ignorez-le.`] : []),
    `Pour publier un affichage (tableau, graphique, tableau de bord) dans le salon, invoquez la skill \`${callName(plugin, drawing)}\` ; `
      + `pour publier une Page (texte mis en forme), invoquez la skill \`${callName(plugin, page)}\`.`,
    "Choix : une Page pour un texte, un compte rendu, une fiche ; un Dessin pour ce qui se rafraîchit ou se filtre.",
    `La commande \`prisme-publier\` de ces skills s'écrit toujours avec ces deux chemins absolus : \`${node} ${script}\`.`,
    `Exemple, depuis votre dossier de travail : \`${node} ${script} valider --fichier ventes.prisme\`.`,
    END,
  ].join("\n");
}

/** Le bloc que posait la version 0.1.x (une skill) : reconnu à la désinstallation d'une cible pas encore mise à niveau. */
export function consignesBlock01(plugin, node, script, principal = false) {
  return [
    BEGIN,
    ...(principal ? [`Ce bloc ne vaut que pour l'agent qui a la skill \`${SKILL_NAME}\` et l'outil \`${node} ${script}\` autorisé ; sinon, ignorez-le.`] : []),
    `Pour publier un affichage (tableau, graphique, tableau de bord) dans le salon, invoquez la skill \`${callName(plugin)}\`.`,
    `La commande \`prisme-publier\` de cette skill s'écrit toujours avec ces deux chemins absolus : \`${node} ${script}\`.`,
    `Exemple, depuis votre dossier de travail : \`${node} ${script} valider --fichier ventes.prisme\`.`,
    END,
  ].join("\n");
}

/** Position du bloc balisé ; null s'il est absent ; refus (1) si les marqueurs sont incomplets, répétés ou inversés. */
export function findBlock(text, file) {
  const count = (s) => text.split(s).length - 1;
  const begins = count(BEGIN);
  const ends = count(END);
  if (begins === 0 && ends === 0) return null;
  const start = text.indexOf(BEGIN);
  const end = text.indexOf(END);
  if (begins !== 1 || ends !== 1 || end < start) {
    throw new Refusal(EXIT.failed, `${file} : marqueurs ${BEGIN} … ${END} incomplets ou répétés. Corriger à la main, rien n'a été écrit`);
  }
  return { start, end: end + END.length };
}

/**
 * Remplace le bloc en place, ou l'ajoute à la fin sous la forme « \n<bloc>\n » (« <bloc>\n » si le fichier est
 * vide) : le reste du fichier ne change pas, et removeBlock rend les octets d'origine.
 */
export function upsertBlock(text, block, file) {
  const at = findBlock(text, file);
  if (at) return text.slice(0, at.start) + block + text.slice(at.end);
  return text === "" ? `${block}\n` : `${text}\n${block}\n`;
}

/**
 * Retire le bloc ; s'il est en fin de fichier comme upsertBlock l'ajoute, retire aussi les deux « \n » ajoutés, ou les
 * deux « \r\n » qu'ils sont devenus si CLAUDE.md a été passé en CRLF après l'installation.
 */
export function removeBlock(text, file) {
  const at = findBlock(text, file);
  if (!at) return text;
  const tail = text.slice(at.end);
  const appended = tail === "\n" || tail === "\r\n";
  if (appended && at.start === 0) return "";
  if (appended && text[at.start - 1] === "\n") {
    const before = tail === "\r\n" && text[at.start - 2] === "\r" ? 2 : 1;
    return text.slice(0, at.start - before);
  }
  return text.slice(0, at.start) + text.slice(at.end);
}

/** Copie de sauvegarde datée de CLAUDE.md dans <racine>/prisme/sauvegardes/ (700, fichier 600). */
export function backup(L, key, buf) {
  ensureDir(L.data, 0o700);
  ensureDir(L.backups, 0o700);
  if (modeOf(lstatSync(L.backups)) !== 0o700) chmodSync(L.backups, 0o700);
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const name = `CLAUDE.md.${key.replace(":", "-")}.${stamp}`;
  for (let i = 0; ; i++) {
    const p = join(L.backups, i === 0 ? name : `${name}.${i}`);
    let fd;
    try {
      fd = openSync(p, constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL | constants.O_NOFOLLOW, 0o600);
    } catch (e) {
      if (/** @type {NodeJS.ErrnoException} */ (e).code === "EEXIST") continue;
      throw e;
    }
    try {
      writeSync(fd, buf);
      fchmodSync(fd, 0o600);
    } finally {
      closeSync(fd);
    }
    return p;
  }
}

/** Réécrit CLAUDE.md (fichier temporaire renommé) en rendant son mode d'origine. */
export function rewriteKeepingMode(p, text, mode) {
  withWritable(dirname(p), () => writeAtomic(p, text, mode));
}

/** Les deux motifs d'outils à autoriser à un worker, sans guillemets, comme le hook d'allowlist les compare. */
export const toolPatterns = (node, script) => [`Bash(${node} ${script} *)`, `Bash(${node} ${script})`];
