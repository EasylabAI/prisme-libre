#!/usr/bin/env node
// Vérificateur de Prisme Libre, en lecture seule. Outil d'opérateur. Ne contrôle que ce que Prisme Libre a posé : il ne
// regarde pas si Prisme est là (ADR 0008).
//   node installation/verifier-installation-libre.mjs --cible worker --worker <slug> [--racine <dossier easycore>]
//   node installation/verifier-installation-libre.mjs --cible principal [--racine <dossier easycore>]
// Chaque échec nomme ce qui manque ; le bilan dit ce que l'agent peut faire ensuite.
// Codes : 0 tout est en place · 1 au moins un contrôle échoue · 2 argument.
import { accessSync, constants, statSync } from "node:fs";
import { join } from "node:path";
import {
  assertNoLink, callName, EXIT, lstatOrNull, modeOf, NODE_MIN, nodeVersion, pluginName, readNoFollow, readOptions,
  readTarget, resolveRoot, shaOf, shortKey, targetKey, toolPatterns, treeMatches,
} from "./prisme-lib.mjs";
import {
  checkConfig, findLibreBlock, LIBRE_PLUGIN_NAME, LIBRE_SKILL_NAME, libreConsignes, libreLayout, next, readLibreManifest,
  runLibreTool, targetArgs,
} from "./lib-libre.mjs";

await runLibreTool(async (argv, out) => {
  const values = readOptions(argv, ["cible", "worker", "racine"], []);
  const target = readTarget(values);
  const root = resolveRoot(values.racine, { writes: false });
  const L = libreLayout(root, target);
  const key = targetKey(target);
  let failures = 0;
  /** Un contrôle : vrai, ou un message d'échec ; une exception compte comme un échec. */
  const check = (label, fn) => {
    let result;
    try {
      result = fn();
    } catch (e) {
      result = e instanceof Error ? e.message : String(e);
    }
    if (result === true) out(`ok     ${label}`);
    else {
      failures++;
      out(`ÉCHEC  ${label} : ${result}`);
    }
    return result === true;
  };
  const mode = (p, expected) => {
    const st = lstatOrNull(p);
    if (!st) return `${p} absent`;
    if (st.isSymbolicLink()) return `${p} est un lien symbolique`;
    return modeOf(st) === expected || `${p} en ${modeOf(st).toString(8)}, attendu ${expected.toString(8)}`;
  };

  out(`Prisme Libre : vérification, cible ${key}, racine ${root}`);
  for (const p of [L.config, L.manifest, L.script, L.pluginJson, L.skillDir, L.claudeMd]) {
    check(`aucun lien symbolique jusqu'à ${p}`, () => {
      assertNoLink(root, p);
      return true;
    });
  }

  check(`dossier de données ${L.data} en 700`, () => mode(L.data, 0o700));
  /** @type {{ sender?: string; easycoreBin?: string; buzzBin?: string; nodeBin: string; owner?: string } | null} */
  let config = null;
  check(`configuration ${L.config} (600, chemins absolus)`, () => {
    const file = readNoFollow(L.config);
    if (!file) return "absente";
    if (file.mode !== 0o600) return `en ${file.mode.toString(8)}, attendu 600`;
    const c = checkConfig(file);
    if (typeof c === "string") return c;
    config = c;
    return true;
  });
  const cfg = /** @type {{ sender?: string; easycoreBin?: string; buzzBin?: string; nodeBin: string; owner?: string } | null} */ (config);
  if (cfg) {
    check(`Node ≥ ${NODE_MIN.major}.${NODE_MIN.minor} (${cfg.nodeBin})`, () => {
      const v = nodeVersion(cfg.nodeBin);
      if (!v) return "ne répond pas";
      return v.major > NODE_MIN.major || (v.major === NODE_MIN.major && v.minor >= NODE_MIN.minor) || `version ${v.text}`;
    });
    const [senderName, bin] = cfg.sender === "buzz" ? ["buzz", cfg.buzzBin] : ["easycore", cfg.easycoreBin];
    check(`binaire ${senderName} (${bin})`, () => {
      if (!statSync(String(bin)).isFile()) return "pas un fichier";
      accessSync(String(bin), constants.X_OK);
      return true;
    });
    out(`       signataire : ${cfg.owner ? shortKey(cfg.owner) : "non renseigné (les liens des Cartes n'ont pas de signataire)"}`);
  }

  const manifest = (() => {
    try {
      return readLibreManifest(L.manifest);
    } catch {
      return null;
    }
  })();
  const entry = manifest?.targets[key];
  check(`manifeste ${L.manifest} (600) avec la cible ${key}`, () => {
    if (!manifest) return "absent ou illisible";
    const m = mode(L.manifest, 0o600);
    if (m !== true) return m;
    return entry !== undefined || "cible non installée";
  });
  check("aucune opération coupée avant sa fin", () => {
    const pending = manifest?.enCours;
    if (!pending) return true;
    const tool = pending.operation === "installation" ? "installer-prisme-libre.mjs" : "desinstaller-prisme-libre.mjs";
    const who = pending.cible === "principal" ? "relancer" : "Easylab relance";
    return `${pending.operation === "installation" ? "installation" : "désinstallation"} de ${pending.cible} coupée : ${who} ${tool} ${targetArgs(pending.cible)}`;
  });
  check(`aucune installation 0.3.x à reprendre (${L.legacyManifest})`, () => lstatOrNull(L.legacyManifest) === null
    || "présente : relancer installer-prisme-libre.mjs, qui la reprend");
  check("configuration identique à celle posée", () => {
    const file = readNoFollow(L.config);
    if (!file || !manifest?.config) return "aucune empreinte de référence";
    return shaOf(file.buf) === manifest.config || "modifiée depuis l'installation : relancer l'installateur";
  });
  check(`dossier du script ${L.scriptsDir} en 555`, () => mode(L.scriptsDir, 0o555));
  check(`script ${L.script} en 444, identique à celui posé`, () => {
    const file = readNoFollow(L.script);
    if (!file) return "absent";
    if (file.mode !== 0o444) return `en ${file.mode.toString(8)}, attendu 444`;
    if (!manifest?.script) return "aucune empreinte de référence";
    return shaOf(file.buf) === manifest.script || "modifié depuis l'installation";
  });
  /** @type {string | null} */
  let plugin = null;
  check(`plugin de skills ${L.pluginJson}`, () => {
    plugin = pluginName(L.pluginJson);
    return plugin !== null || "absent";
  });
  check(`skill ${L.skillDir} (444/555, identique à celle posée)`, () => {
    if (!entry) return "aucune empreinte de référence";
    return treeMatches(L.skillDir, entry.skill) || "absente, modifiée ou droits changés";
  });
  // Le script est partagé entre les cibles : posé depuis un autre paquet pour une autre cible, il ne va plus avec cette skill.
  check(`skill et script du même paquet pour ${key}`, () => {
    if (!manifest || !entry) return "aucune empreinte de référence";
    return entry.script === manifest.script
      || "la skill de cette cible vient d'un autre paquet que le script en place : relancer l'installateur, avec le paquet voulu, pour cette cible";
  });
  const name = /** @type {string | null} */ (plugin) ?? LIBRE_PLUGIN_NAME;
  check(`consignes ${L.claudeMd} (bloc PRISME-LIBRE:CONSIGNES à jour)`, () => {
    if (!cfg) return "configuration illisible";
    const file = readNoFollow(L.claudeMd);
    if (!file) return "CLAUDE.md absent";
    const text = file.buf.toString("utf8");
    const at = findLibreBlock(text, L.claudeMd);
    if (!at) return "marqueurs absents";
    const expected = libreConsignes(name, cfg.nodeBin, L.script, target.cible === "principal", join(L.skillDir, "SKILL.md"));
    return text.slice(at.start, at.end) === expected || "bloc périmé : relancer l'installateur";
  });
  if (cfg && target.cible === "worker") {
    out("       outils à autoriser (non vérifiable ici, voir easycore workers) :");
    for (const p of toolPatterns(cfg.nodeBin, L.script)) out(`       ${p}`);
  }
  out(`       nom d'appel de la skill : ${callName(name, LIBRE_SKILL_NAME)}`);
  out(failures === 0 ? "Bilan : tout est en place" : `Bilan : ${failures} contrôle(s) en échec`);
  if (failures > 0 && !entry && !manifest?.enCours) {
    out(`       Prisme Libre n'est pas installé pour ${key}. ${next("l'installer (INSTALLER-AGENT.md, étapes 4 à 6)")}`);
  } else if (failures > 0 && manifest?.enCours && manifest.enCours.cible !== "principal") {
    out("       Une opération d'Easylab sur un worker a été coupée : dites à la personne de contacter Easylab, avec ces sorties.");
  } else if (failures > 0) {
    out(`       ${next("relancer la commande que nomme l'échec, sinon installer-prisme-libre.mjs " + targetArgs(key)
      + " (essai à blanc, accord de la personne, installation), puis ce vérificateur")}`);
    out("       S'il refuse, ou si ce vérificateur échoue encore après : dites à la personne de contacter Easylab, avec ces sorties.");
  }
  return failures === 0 ? EXIT.done : EXIT.failed;
});
