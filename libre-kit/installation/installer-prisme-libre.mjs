#!/usr/bin/env node
// Installateur de Prisme Libre. Outil d'opérateur, jamais autorisé à un worker. Prisme Libre se suffit (ADR 0008) : il
// n'exige pas Prisme, et ne modifie aucun de ses fichiers (hors son propre bloc dans le CLAUDE.md partagé).
//   node installation/installer-prisme-libre.mjs --cible worker --worker <slug> [--a-blanc] [--racine <dossier easycore>]
//   node installation/installer-prisme-libre.mjs --cible principal [--a-blanc] [--racine <dossier easycore>]
//   Options : --node <chemin absolu>, --easycore <chemin absolu> (sinon recherchés), --signataire <clé publique>.
// Pose : <racine>/prisme-libre/ (config.json, installation.json, sauvegardes/), le script, la skill dans le plugin de
// skills de l'agent (plugin.json créé s'il manque), le bloc PRISME-LIBRE:CONSIGNES du CLAUDE.md de la cible. Reprend une
// installation 0.3.x (posée sur Prisme : manifeste <racine>/prisme/installation-libre.json) : toutes ses cibles.
// Reprenable : tout est contrôlé avant le premier geste ; le premier geste écrit le manifeste de l'état visé, avec
// l'opération en cours (enCours) ; chaque geste refait ce qui manque ; le dernier retire enCours. Coupé n'importe où,
// l'installateur relancé termine, et le désinstallateur sait défaire ce qui a été posé.
// Codes : 0 fait · 1 échec · 2 argument · 3 prérequis manquant.
import { chmodSync, lstatSync, readdirSync, renameSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  assertNoLink, assertPlainPath, backup, callName, ensureDir, executableFile, EXIT, findEasycore, findNode, lstatOrNull,
  manifestText, modeOf, pluginName, readNoFollow, readOptions, readSigner, readTarget, Refusal, removeDirIfEmpty, removeFile,
  removeTree, resolveRoot, shaOf, shortKey, targetKey, toolPatterns, treeHashes, treeMatches, withWritable, writeTree,
} from "./prisme-lib.mjs";
import {
  checkConfig, cleanTemps, currentModes, findLibreBlock, keptNode, LIBRE_CREATABLE, LIBRE_PLUGIN_JSON, LIBRE_PLUGIN_NAME,
  LIBRE_SCRIPT_NAME, LIBRE_SHARED_CREATABLE, LIBRE_SKILL_NAME, libreConsignes, libreLayout, libreSources, next, pendingElsewhere,
  readLegacyManifest, readLibreManifest, restoreModes, rewriteKeepingModeLibre, runLibreTool, TMP_SUFFIX, treePartOf, upsertLibreBlock,
  utf8Text, writeAtomicLibre,
} from "./lib-libre.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const uniq = (list) => [...new Set(list)];

await runLibreTool(async (argv, out) => {
  const values = readOptions(argv, ["cible", "worker", "racine", "node", "easycore", "signataire"], ["a-blanc"]);
  const dryRun = values["a-blanc"] === true;
  const target = readTarget(values);
  const signer = readSigner(values.signataire);
  const root = resolveRoot(values.racine, { writes: !dryRun });
  const L = libreLayout(root, target);
  const key = targetKey(target);

  // 1. Prérequis : rien n'est écrit tant que tout n'est pas vérifié. Un lien symbolique est nommé avant une absence.
  const sources = libreSources(here);
  assertPlainPath(L.script, "Script");
  for (const p of [L.data, L.config, L.manifest, L.backups, L.script, L.pluginJson, L.skillDir, L.claudeMd, L.legacyManifest,
    L.legacyBackups, L.prismeConfig]) assertNoLink(root, p);
  const workspace = lstatOrNull(L.workspace);
  if (!workspace || !workspace.isDirectory()) {
    throw new Refusal(EXIT.prerequisite, `${L.workspace} introuvable : easycore n'est pas installé à l'endroit attendu. Rien n'a été écrit.`);
  }
  if (L.workerDir) {
    const dir = lstatOrNull(L.workerDir);
    if (!dir || !dir.isDirectory()) {
      throw new Refusal(EXIT.prerequisite, `${L.workerDir} introuvable : ce worker n'existe pas sur cette machine. Rien n'a été écrit.`);
    }
  }
  // CLAUDE.md du worker ou de l'agent principal (workspace/) : jamais créé.
  const claude = readNoFollow(L.claudeMd);
  if (!claude) throw new Refusal(EXIT.prerequisite, `${L.claudeMd} introuvable : l'agent n'a pas ses consignes de distro. Rien n'a été écrit.`);
  const claudeText = utf8Text(claude.buf, L.claudeMd);

  // Les manifestes : le sien, et celui d'une installation 0.3.x à reprendre (toutes ses cibles d'un coup : le script est
  // partagé, deux manifestes ne doivent jamais le réclamer). Une reprise coupée laisse les deux : le sien l'emporte.
  const own = readLibreManifest(L.manifest);
  const legacy = readLegacyManifest(L.legacyManifest);
  const pending = own?.enCours;
  if (pending && pending.cible !== key) throw pendingElsewhere(pending);
  const legacyKeys = Object.keys(legacy?.targets ?? {}).filter((k) => own?.targets[k] === undefined);
  const known = {
    ...Object.fromEntries(legacyKeys.map((k) => [k, { ...legacy?.targets[k], created: [] }])),
    ...(own?.targets ?? {}),
  };
  const knownScript = own?.script ?? legacy?.script;
  const entry = known[key];

  // Configuration : la sienne si elle est là ; sinon, à la reprise d'une 0.3.x, celle de Prisme avec laquelle le script
  // 0.3.x tournait (lue, jamais modifiée) ; sinon rien. Elle est contrôlée comme le script la lit.
  const previousFile = readNoFollow(L.config);
  let base;
  let seeded = "";
  if (previousFile) {
    const c = checkConfig(previousFile);
    if (typeof c === "string") {
      throw new Refusal(EXIT.failed, `configuration en place ${L.config} : ${c}. Le script de publication la refuserait aussi. `
        + "Rien n'a été écrit.");
    }
    base = c;
  } else if (legacy) {
    const prisme = readNoFollow(L.prismeConfig);
    const c = prisme ? checkConfig(prisme) : "absente";
    if (typeof c === "string") seeded = `configuration de Prisme ${L.prismeConfig} non reprise (${c})`;
    else {
      base = c;
      seeded = `configuration reprise de ${L.prismeConfig} (lue, non modifiée)`;
    }
  }
  const node = values.node === undefined && base !== undefined ? keptNode(base.nodeBin, previousFile ? L.config : L.prismeConfig)
    : findNode(values.node);
  // Expéditeur buzz déjà posé : gardé avec son binaire, et easycore n'est plus exigé. easycore déjà posé et exécutable :
  // gardé, sauf --easycore.
  if (base?.sender === "buzz" && !executableFile(base.buzzBin)) {
    throw new Refusal(EXIT.prerequisite, `configuration avec l'expéditeur buzz : ${base.buzzBin} n'est pas un fichier exécutable `
      + "par chemin absolu. Rien n'a été écrit.");
  }
  const keptEasycore = values.easycore === undefined && base?.easycoreBin !== undefined && executableFile(base.easycoreBin)
    ? base.easycoreBin : undefined;
  const easycore = base?.sender === "buzz" && values.easycore === undefined ? base.easycoreBin
    : keptEasycore ?? findEasycore(values.easycore);
  if (easycore !== undefined) assertPlainPath(easycore, "easycore");
  const posed = base?.owner;
  if (signer !== undefined && posed !== undefined && signer !== posed) {
    throw new Refusal(EXIT.argument, `--signataire ${shortKey(signer)} diffère de la clé déjà posée (${shortKey(posed)}) : une clé `
      + `par machine, partagée par toutes les cibles. Rien n'a été écrit. ${next("relancer la commande sans --signataire")}`);
  }
  const owner = signer ?? posed;
  const configText = `${JSON.stringify({
    ...(base?.sender === undefined ? {} : { sender: base.sender }), ...(base?.buzzBin === undefined ? {} : { buzzBin: base.buzzBin }),
    ...(easycore === undefined ? {} : { easycoreBin: easycore }), nodeBin: node.path, ...(owner ? { owner } : {}),
  }, null, 2)}\n`;

  const plugin = pluginName(L.pluginJson);
  const name = plugin ?? LIBRE_PLUGIN_NAME;
  const block = libreConsignes(name, node.path, L.script, target.cible === "principal", join(L.skillDir, "SKILL.md"));
  const nextClaude = upsertLibreBlock(claudeText, block, L.claudeMd);
  const skillHashes = treeHashes(sources.skill);
  const scriptSha = shaOf(sources.script);
  const configSha = shaOf(Buffer.from(configText, "utf8"));
  const blockSha = shaOf(Buffer.from(block, "utf8"));
  // Ce que l'installation créera autour de la skill, plus ce qu'une installation précédente (ou coupée) avait créé ou gardé.
  const willCreate = LIBRE_CREATABLE.filter((n) => lstatOrNull(L[n]) === null && (plugin === null || (n !== "pluginMeta" && n !== "pluginJson")));
  const previousCreated = [...(entry?.created ?? []), ...(own?.kept?.[key] ?? [])];
  const created = LIBRE_CREATABLE.filter((n) => willCreate.includes(n) || previousCreated.includes(n));
  const kept = { ...(own?.kept ?? {}) };
  delete kept[key];
  const shared = LIBRE_SHARED_CREATABLE.filter((n) => lstatOrNull(L[n]) === null || (own?.shared ?? []).includes(n));
  const nextManifest = {
    version: 2, script: scriptSha, config: configSha,
    targets: { ...known, [key]: { skill: skillHashes, node: node.path, consignes: blockSha, script: scriptSha, created } },
    ...(Object.keys(kept).length ? { kept } : {}), ...(shared.length ? { shared } : {}),
  };
  // Les états d'avant reconnus comme les siens : ceux du manifeste en place, et ceux qu'une opération coupée avait notés.
  const before = {
    skill: [...(entry ? [entry.skill] : []), ...(pending?.skill ?? [])],
    script: uniq([...(knownScript ? [knownScript] : []), ...(entry ? [entry.script] : []), ...(pending?.script ?? [])]),
    config: uniq([...(own?.config ? [own.config] : []), ...(pending?.config ?? [])]),
    consignes: uniq([...(entry ? [entry.consignes] : []), ...(pending?.consignes ?? [])]),
  };

  // Ce qui changerait, étape par étape.
  const currentScript = readNoFollow(L.script);
  const scriptsDir = lstatOrNull(L.scriptsDir);
  const scriptDone = currentScript !== null && currentScript.buf.equals(sources.script) && currentScript.mode === 0o444
    && scriptsDir !== null && modeOf(scriptsDir) === 0o555;
  const dataDir = lstatOrNull(L.data);
  const configDone = previousFile !== null && previousFile.buf.toString("utf8") === configText && previousFile.mode === 0o600
    && dataDir !== null && modeOf(dataDir) === 0o700;
  const skillDone = plugin !== null && treeMatches(L.skillDir, skillHashes);
  const claudeDone = nextClaude === claudeText;
  const manifestDone = readNoFollow(L.manifest)?.buf.toString("utf8") === manifestText(nextManifest) && legacy === null;
  const nothing = configDone && scriptDone && skillDone && claudeDone && manifestDone;
  const state = (done) => (done ? "déjà en place" : dryRun ? "à faire" : "fait");
  // Un bloc en place qui n'est ni celui qui sera posé ni un de ceux que Prisme Libre a posés : modifié depuis.
  const at = findLibreBlock(claudeText, L.claudeMd);
  const blockNow = at ? shaOf(Buffer.from(claudeText.slice(at.start, at.end).replace(/\r\n/g, "\n"), "utf8")) : null;
  const blockEdited = blockNow !== null && blockNow !== blockSha && !before.consignes.includes(blockNow);

  // Jamais par-dessus ce que Prisme Libre n'a pas posé, ou qui a changé depuis : rien n'est remplacé sans la preuve du
  // manifeste (mêmes empreintes) ou sans être déjà identique à ce qui serait posé. Après une coupure (enCours), une
  // skill à moitié écrite ou retirée est reconnue à ses empreintes.
  const foreign = (p) => new Refusal(EXIT.prerequisite, `${p} existe déjà et n'a pas été posé par Prisme Libre, ou a été `
    + "modifié depuis l'installation : rien n'a été écrit. Ne le déplacez pas.");
  const scriptTmp = `.${LIBRE_SCRIPT_NAME}${TMP_SUFFIX}`;
  if (scriptsDir && (!scriptsDir.isDirectory() || readdirSync(L.scriptsDir).some((n) => n !== LIBRE_SCRIPT_NAME && n !== scriptTmp)
    || (knownScript === undefined && modeOf(scriptsDir) !== 0o555))) throw foreign(L.scriptsDir);
  if (currentScript && !scriptDone && ![scriptSha, ...before.script].includes(shaOf(currentScript.buf))) throw foreign(L.script);
  const ownSkill = [skillHashes, ...before.skill].some((h) => treeMatches(L.skillDir, h) || (pending !== undefined && treePartOf(L.skillDir, h)));
  if (lstatOrNull(L.skillDir) && !ownSkill) throw foreign(L.skillDir);
  // Le script est partagé : les autres cibles posées depuis un autre paquet gardent une skill qui ne va plus avec lui.
  const stale = Object.entries(nextManifest.targets).filter(([k, t]) => k !== key && t.script !== scriptSha).map(([k]) => k);
  const legacyBackups = legacy !== null && lstatOrNull(L.legacyBackups)?.isDirectory() ? readdirSync(L.legacyBackups).sort() : [];

  // Premier geste : le manifeste de l'état visé, avec l'opération en cours, les états d'avant et les modes des dossiers
  // qui ne sont pas à Prisme Libre (une coupure peut en laisser un ouvert en écriture : remis ici à la relance).
  if (!dryRun && !nothing) {
    if (pending) restoreModes(L, pending.modes);
    const enCours = {
      operation: "installation", cible: key, modes: currentModes(L, [...created, ...shared]),
      skill: before.skill, script: before.script, config: before.config, consignes: before.consignes,
    };
    ensureDir(L.data, 0o700);
    if (modeOf(lstatSync(L.data)) !== 0o700) chmodSync(L.data, 0o700);
    writeAtomicLibre(L.manifest, manifestText({ ...nextManifest, enCours }), 0o600);
    cleanTemps(L);
  }
  /** Un dossier que Prisme Libre a créé reprend son mode, même si une coupure l'a laissé entre mkdir et chmod. */
  const ownDir = (n, m) => {
    ensureDir(L[n], m);
    if (created.includes(n) && modeOf(lstatSync(L[n])) !== m) chmodSync(L[n], m);
  };

  out(`Prisme Libre : installation, cible ${key}, racine ${root}${dryRun ? " (à blanc : rien n'est écrit)" : ""}`);
  const senderText = base?.sender === "buzz" ? `expéditeur buzz (${base.buzzBin}), gardé de la configuration` : `easycore (${easycore})`;
  out(`1. Prérequis : Node ${node.version} (${node.path}), ${senderText} : ok`);
  if (pending && !dryRun) out("   opération précédente coupée avant sa fin : reprise");
  else if (pending) out("   opération précédente coupée avant sa fin : sera reprise");
  if (legacy !== null) {
    out(`   reprise de Prisme Libre 0.3.x (posé sur Prisme) : ${dryRun ? "à faire" : "faite"}, cibles ${Object.keys(legacy.targets).join(", ")}`);
    out(`     manifeste ${L.legacyManifest} : repris dans ${L.manifest}, puis retiré`);
    out(`     sauvegardes ${L.legacyBackups} : ${legacyBackups.length} fichier(s) déplacé(s) dans ${L.backups}, puis dossier retiré`);
    out(`     script et skill : mêmes chemins, remplacés ; rien d'autre n'est touché dans ${dirname(L.legacyManifest)}`);
    if (seeded) out(`     ${seeded}`);
  }

  if (!dryRun && !configDone) {
    if (modeOf(lstatSync(L.data)) !== 0o700) chmodSync(L.data, 0o700);
    writeAtomicLibre(L.config, configText, 0o600);
  }
  out(`2. Données : ${L.data} (700), config.json (600) : ${state(configDone)}`);
  out(`   signataire : ${owner ? shortKey(owner) : "non renseigné (--signataire <clé publique>) : les liens des Cartes n'auront pas de signataire"}`);

  if (!dryRun && !scriptDone) {
    ensureDir(L.scriptsParent, 0o755);
    if (shared.includes("scriptsParent") && modeOf(lstatSync(L.scriptsParent)) !== 0o755) chmodSync(L.scriptsParent, 0o755);
    ensureDir(L.scriptsDir, 0o555);
    withWritable(L.scriptsDir, () => writeAtomicLibre(L.script, sources.script, 0o444));
    chmodSync(L.scriptsDir, 0o555);
  }
  out(`3. Script : ${L.script} (dossier 555, fichier 444) : ${state(scriptDone)}`);
  if (stale.length > 0) {
    out(`   ce script vient d'un autre paquet que la skill de ${stale.join(", ")} : relancer cet installateur, avec ce paquet, pour chacune (un worker : Easylab)`);
  }

  const ownPluginJson = plugin !== null && (created.includes("pluginJson") && readNoFollow(L.pluginJson)?.buf.toString("utf8") === LIBRE_PLUGIN_JSON);
  if (!dryRun && !skillDone) {
    ownDir("pluginRoot", 0o555);
    if (plugin === null) {
      ownDir("pluginMeta", 0o555);
      withWritable(L.pluginMeta, () => writeAtomicLibre(L.pluginJson, LIBRE_PLUGIN_JSON, 0o444));
    } else if (created.includes("pluginMeta")) ownDir("pluginMeta", 0o555);
    ownDir("skillsDir", 0o555);
    removeTree(L.skillDir);
    writeTree(sources.skill, L.skillDir);
  }
  out(`4. Skill : ${L.skillDir}, ${plugin === null ? `plugin.json créé (nom ${LIBRE_PLUGIN_NAME})` : ownPluginJson ? `plugin.json de Prisme Libre en place (nom ${LIBRE_PLUGIN_NAME})` : `plugin.json en place gardé (nom ${plugin})`} : ${state(skillDone)}`);
  out(`   nom d'appel : ${callName(name, LIBRE_SKILL_NAME)}`);

  if (!dryRun && !claudeDone) {
    const saved = backup(L, key, claude.buf);
    rewriteKeepingModeLibre(L.claudeMd, nextClaude, claude.mode);
    out(`5. Consignes : bloc <!-- PRISME-LIBRE:CONSIGNES --> dans ${L.claudeMd} : fait (sauvegarde ${saved})`);
  } else {
    out(`5. Consignes : bloc <!-- PRISME-LIBRE:CONSIGNES --> dans ${L.claudeMd} : ${state(claudeDone)}`);
  }
  if (blockEdited) {
    out(`   le bloc en place a été modifié depuis l'installation : ${dryRun ? "sera remplacé" : "remplacé"} (l'ancien CLAUDE.md reste dans les sauvegardes)`);
  }

  if (target.cible === "worker") {
    out(`6. Outils : deux motifs à ajouter aux outils autorisés du worker ${target.worker}, à fusionner avec la liste actuelle du worker`);
    for (const p of toolPatterns(node.path, L.script)) out(`   ${p}`);
    out("   l'installateur n'y touche pas : geste d'Easylab, par easycore workers");
  } else {
    out("6. Outils : sans objet pour l'agent principal (pas de liste d'outils autorisés)");
  }

  if (!dryRun && !nothing) {
    // La reprise d'une 0.3.x : les sauvegardes rejoignent les siennes, l'ancien manifeste part ; puis le manifeste final.
    if (legacyBackups.length > 0) {
      ensureDir(L.backups, 0o700);
      for (const n of legacyBackups) {
        let dest = join(L.backups, n);
        for (let i = 1; lstatOrNull(dest) !== null; i++) dest = join(L.backups, `${n}.${i}`);
        withWritable(L.legacyBackups, () => renameSync(join(L.legacyBackups, n), dest));
      }
    }
    if (legacy !== null) {
      if (lstatOrNull(L.legacyBackups)) removeDirIfEmpty(L.legacyBackups);
      removeFile(L.legacyManifest);
    }
    // Dernier geste : le manifeste sans l'opération en cours.
    writeAtomicLibre(L.manifest, manifestText(nextManifest), 0o600);
  }
  out(`7. Bilan : ${dryRun ? "à blanc, rien n'a été écrit" : nothing ? "rien à changer, tout était en place" : "Prisme Libre posé"} (manifeste ${L.manifest})`);
  if (target.cible === "principal") {
    out("   dernier geste, après le compte rendu : la personne écrit /reset à l'agent dans Buzz (nouvelle session : la skill et les consignes se chargent au démarrage)");
  } else {
    out("   pour ce worker : /forcereset dans son salon, après l'ajout des deux motifs (nouvelle session : la skill et les consignes se chargent au démarrage)");
  }
  out(`   contrôle : node ${here}/verifier-installation-libre.mjs --cible ${target.cible}${target.cible === "worker" ? ` --worker ${target.worker}` : ""}${values.racine !== undefined ? ` --racine "${root}"` : ""}`);
  return EXIT.done;
});
