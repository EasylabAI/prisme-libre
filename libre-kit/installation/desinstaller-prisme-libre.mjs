#!/usr/bin/env node
// Désinstallateur de Prisme Libre. Outil d'opérateur, jamais autorisé à un worker.
//   node installation/desinstaller-prisme-libre.mjs --cible worker --worker <slug> [--a-blanc] [--racine <dossier easycore>]
//   node installation/desinstaller-prisme-libre.mjs --cible principal [--a-blanc] [--racine <dossier easycore>]
// Ne retire que ce que le manifeste <racine>/prisme-libre/installation.json nomme, si les empreintes concordent, sans
// suivre de lien : le bloc PRISME-LIBRE:CONSIGNES, la skill, ce que l'installateur a créé autour d'elle (plugin.json et
// dossiers, s'ils sont vides de toute autre skill), et avec la dernière cible le script, la configuration et le manifeste.
// Ne touche à aucun fichier de Prisme. Restent, voulus : sauvegardes de CLAUDE.md et journal des envois, dans
// <racine>/prisme-libre/.
// Reprenable comme l'installateur : avant le premier geste, le manifeste note l'opération en cours (enCours) ; coupé,
// relancé, il termine. Il défait aussi une installation coupée : ce qui est en place est reconnu à ses empreintes.
// Codes : 0 fait · 1 échec · 2 argument.
import { readdirSync } from "node:fs";
import {
  assertNoLink, backup, EXIT, lstatOrNull, manifestText, readNoFollow, readOptions, readTarget, Refusal, removeDirIfEmpty,
  removeFile, removeTree, resolveRoot, shaOf, targetKey, toolPatterns, treeMatches,
} from "./prisme-lib.mjs";
import {
  cleanTemps, currentModes, findLibreBlock, LIBRE_PLUGIN_JSON, LIBRE_SKILL_NAME, libreLayout, next, pendingElsewhere, readLibreManifest,
  removeLibreBlock, restoreModes, rewriteKeepingModeLibre, runLibreTool, targetArgs, treePartOf, utf8Text, writeAtomicLibre,
} from "./lib-libre.mjs";

/** Refus (1) avant tout geste : ce qui est en place n'est pas ce que l'installateur a posé. */
const differs = (what, exit) => new Refusal(EXIT.failed, `${what}. Rien n'a été supprimé. ${exit}`);
/** Bloc ou configuration modifiés, ou installation sans manifeste : l'installateur remet ce qu'il pose, puis ce désinstallateur le retire. */
const rerun = (key) => next(`relancer installer-prisme-libre.mjs ${targetArgs(key)} (il remet ce qu'il pose ; l'ancien CLAUDE.md `
  + "reste dans les sauvegardes), puis ce désinstallateur");
/** Skill ou script modifiés : ni l'installateur ni ce désinstallateur ne les remplacent (runLibreTool ajoute : contacter Easylab). */
const FOREIGN = "Ne le déplacez pas.";

await runLibreTool(async (argv, out) => {
  const values = readOptions(argv, ["cible", "worker", "racine"], ["a-blanc"]);
  const dryRun = values["a-blanc"] === true;
  const target = readTarget(values);
  const root = resolveRoot(values.racine, { writes: !dryRun });
  const L = libreLayout(root, target);
  const key = targetKey(target);

  // Tout est contrôlé avant le premier geste : liens, manifeste, empreintes.
  for (const p of [L.data, L.config, L.manifest, L.backups, L.script, L.pluginJson, L.skillDir, L.claudeMd, L.legacyManifest]) assertNoLink(root, p);
  if (lstatOrNull(L.legacyManifest) !== null) {
    throw differs(`${L.legacyManifest} : une installation 0.3.x (posée sur Prisme) est encore là`,
      next(`lancer d'abord installer-prisme-libre.mjs de ce paquet ${targetArgs(key)} (il la reprend, sans rien perdre), puis ce désinstallateur`));
  }
  const manifest = readLibreManifest(L.manifest);
  const pending = manifest?.enCours;
  if (pending && pending.cible !== key) throw pendingElsewhere(pending);
  const entry = manifest?.targets[key];
  const skillPresent = lstatOrNull(L.skillDir) !== null;
  const claude = readNoFollow(L.claudeMd);
  const claudeText = claude ? utf8Text(claude.buf, L.claudeMd) : null;
  const at = claudeText !== null ? findLibreBlock(claudeText, L.claudeMd) : null;
  if (!manifest || !entry) {
    // Rien de cette cible en place (déjà désinstallée) : rien à faire. Sinon, une installation sans manifeste.
    if (!skillPresent && at === null && (manifest !== null || lstatOrNull(L.scriptsDir) === null)) {
      // Une installation coupée avant son premier geste a pu laisser le dossier de données vide, ou un fichier temporaire.
      if (!dryRun) {
        cleanTemps(L);
        if (manifest === null) removeDirIfEmpty(L.data);
      }
      out(`Prisme Libre : désinstallation, cible ${key}, racine ${root} : rien à retirer, aucune installation pour cette cible`);
      return EXIT.done;
    }
    throw differs(`aucune installation de Prisme Libre enregistrée pour ${key} dans ${L.manifest}`, rerun(key));
  }
  // Ce que Prisme Libre a posé : l'état du manifeste, ou un état d'avant noté par une opération coupée (enCours). Après
  // une coupure, une skill à moitié écrite ou retirée est reconnue à ses empreintes.
  const skills = [entry.skill, ...(pending?.skill ?? [])];
  const scripts = [manifest.script, ...(pending?.script ?? [])];
  const configs = [manifest.config, ...(pending?.config ?? [])];
  const blocks = [entry.consignes, ...(pending?.consignes ?? [])];
  const ownSkill = skills.some((h) => treeMatches(L.skillDir, h) || (pending !== undefined && treePartOf(L.skillDir, h)));
  if (skillPresent && !ownSkill) throw differs(`${L.skillDir} diffère de la skill posée par l'installateur`, FOREIGN);
  const others = Object.keys(manifest.targets).filter((k) => k !== key);
  const last = others.length === 0;
  const script = readNoFollow(L.script);
  if (last && script && !scripts.includes(shaOf(script.buf))) throw differs(`${L.script} diffère du script posé`, FOREIGN);
  const config = readNoFollow(L.config);
  if (last && config && !configs.includes(shaOf(config.buf))) throw differs(`${L.config} diffère de la configuration posée`, rerun(key));
  // Le bloc en place doit être celui que l'installateur a posé (son empreinte au manifeste), CRLF compris.
  if (claudeText !== null && at !== null
    && !blocks.includes(shaOf(Buffer.from(claudeText.slice(at.start, at.end).replace(/\r\n/g, "\n"), "utf8")))) {
    throw differs(`${L.claudeMd} : le bloc PRISME-LIBRE:CONSIGNES a été modifié depuis l'installation`, rerun(key));
  }
  // plugin.json et les dossiers créés ne partent que si plus aucune autre skill ne reste dans le plugin.
  const skillsLeft = lstatOrNull(L.skillsDir)?.isDirectory() ? readdirSync(L.skillsDir).filter((n) => n !== LIBRE_SKILL_NAME) : [];
  const ownPlugin = entry.created.includes("pluginJson") && readNoFollow(L.pluginJson)?.buf.toString("utf8") === LIBRE_PLUGIN_JSON;
  const verb = dryRun ? "à retirer" : "retiré";
  let keptNote = "";

  // Premier geste : le manifeste note l'opération en cours, les états d'avant d'une opération coupée et les modes des
  // dossiers qui ne sont pas à Prisme Libre.
  if (!dryRun) {
    if (pending) restoreModes(L, pending.modes);
    const enCours = {
      operation: "desinstallation", cible: key, modes: currentModes(L, [...entry.created, ...(manifest.shared ?? [])]),
      skill: pending?.skill ?? [], script: pending?.script ?? [], config: pending?.config ?? [], consignes: pending?.consignes ?? [],
    };
    writeAtomicLibre(L.manifest, manifestText({ ...manifest, enCours }), 0o600);
    cleanTemps(L);
  }

  out(`Prisme Libre : désinstallation, cible ${key}, racine ${root}${dryRun ? " (à blanc : rien n'est écrit)" : ""}`);
  if (pending) out(`   opération précédente coupée avant sa fin : ${dryRun ? "sera reprise" : "reprise"}`);

  if (claude && claudeText !== null && at !== null) {
    if (!dryRun) {
      backup(L, key, claude.buf);
      rewriteKeepingModeLibre(L.claudeMd, removeLibreBlock(claudeText, L.claudeMd), claude.mode);
    }
    out(`1. Consignes : bloc PRISME-LIBRE:CONSIGNES de ${L.claudeMd} : ${verb}`);
  } else {
    out(`1. Consignes : aucun bloc PRISME-LIBRE:CONSIGNES dans ${L.claudeMd}`);
  }

  if (!dryRun && skillPresent) removeTree(L.skillDir);
  out(`2. Skill : ${L.skillDir} : ${skillPresent ? verb : "absente"}`);
  if (skillsLeft.length > 0) {
    out(`   plugin gardé : d'autres skills y restent (${skillsLeft.join(", ")})`);
  } else if (dryRun) {
    const candidates = entry.created.filter((n) => n !== "pluginJson" || ownPlugin);
    out(`   plugin : ${candidates.length ? `à retirer s'ils sont vides : ${candidates.join(", ")}` : "rien de créé par l'installateur, gardé"}`);
  } else {
    const removed = [];
    if (ownPlugin && removeFile(L.pluginJson)) removed.push("plugin.json");
    for (const n of ["pluginMeta", "skillsDir", "pluginRoot"]) if (entry.created.includes(n) && removeDirIfEmpty(L[n])) removed.push(n);
    out(`   plugin : ${removed.length ? `retiré ${removed.join(", ")}` : "rien de créé par l'installateur, gardé"}`);
  }

  if (!dryRun) {
    if (last) {
      removeFile(L.script);
      removeDirIfEmpty(L.scriptsDir);
      if ((manifest.shared ?? []).includes("scriptsParent")) removeDirIfEmpty(L.scriptsParent);
      removeFile(L.config);
    }
    // Ce que cette cible avait créé et qui reste (plugin gardé pour une autre skill) est noté dans kept : une
    // réinstallation suivie d'une désinstallation pourra le retirer. Sans cible ni reste, le manifeste part.
    const targets = { ...manifest.targets };
    delete targets[key];
    const kept = { ...(manifest.kept ?? {}) };
    const remaining = entry.created.filter((n) => lstatOrNull(L[n]) !== null);
    if (remaining.length) kept[key] = remaining;
    else delete kept[key];
    const shared = (manifest.shared ?? []).filter((n) => lstatOrNull(L[n]) !== null);
    const rest = { ...(Object.keys(kept).length ? { kept } : {}), ...(shared.length ? { shared } : {}) };
    // Dernier geste : le manifeste sans l'opération en cours, ou plus de manifeste du tout.
    if (!last) writeAtomicLibre(L.manifest, manifestText({ version: 2, script: manifest.script, config: manifest.config, targets, ...rest }), 0o600);
    else if (Object.keys(rest).length) writeAtomicLibre(L.manifest, manifestText({ version: 2, targets: {}, ...rest }), 0o600);
    else removeFile(L.manifest);
    if (last) removeDirIfEmpty(L.data);
    keptNote = [...Object.values(kept).flat(), ...shared].join(", ");
  }
  if (!last) out(`3. Script et configuration : gardés, encore utilisés par ${others.join(", ")}`);
  else if (keptNote) out(`3. Script et configuration : ${L.script}, ${L.config} : ${verb} ; manifeste ${L.manifest} gardé (reste noté : ${keptNote})`);
  else out(`3. Script, configuration et manifeste : ${L.script}, ${L.config}, ${L.manifest} : ${verb}${dryRun ? " (le manifeste est gardé s'il reste un plugin partagé)" : ""}`);
  out(`   gardés : sauvegardes de CLAUDE.md et journal des envois dans ${L.data}`);

  if (target.cible === "worker") {
    out(`4. Outils : à retirer des outils autorisés du worker ${target.worker} (geste d'Easylab, par easycore workers), puis /forcereset :`);
    for (const p of toolPatterns(entry.node, L.script)) out(`   ${p}`);
  }
  out(dryRun ? "Bilan : à blanc, rien n'a été retiré" : "Bilan : désinstallation faite");
  return EXIT.done;
});
