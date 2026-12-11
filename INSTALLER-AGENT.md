# Prisme Libre : notice pour l'agent qui installe

Cette notice s'adresse à **vous, l'agent principal d'easycore**, à qui une personne a écrit dans Buzz « Installe
Prisme Libre depuis https://github.com/EasylabAI/prisme-libre ». Vous installez Prisme Libre sur votre propre machine, avec le compte qui fait
tourner easycore. Personne ne travaille sur cette machine : la personne ne vous parle que par Buzz, depuis son poste.

Prisme Libre vous permet de publier des Pages libres : des pages HTML et CSS que vous écrivez, aux couleurs du Pack,
que Buzz Desktop affiche dans un cadre fermé. Le dépôt se suffit : Prisme n'a pas à être installé.

**Pour un worker** : rien à installer chez lui. Vos consignes, une fois Prisme Libre installé, disent quoi écrire dans
la tâche que vous lui confiez. N'utilisez jamais `--cible worker`.

## Vos règles

1. **Rien hors de ces commandes.** Vous lancez seulement `git`, `cd ~/prisme-libre`, `shasum`, `cat`, `node --version` et les trois outils
   de `~/prisme-libre/libre-kit/installation/`, comme écrits ici, toujours avec leurs chemins complets. Vous ne
   modifiez aucun fichier du dépôt, ni de `~/.easycore` vous-même, ni la configuration d'easycore, ni Buzz. Jamais
   l'option `--racine`.
2. **Demander avant d'écrire.** Les étapes 1 à 4 n'écrivent rien dans `~/.easycore` (l'étape 1 clone le dépôt dans
   `~/prisme-libre`, rien d'autre). L'étape 5 installe : seulement après un « oui » clair de la personne, donné après
   avoir vu l'adresse, la version et la sortie de l'essai à blanc.
3. **S'arrêter au premier échec.** Une empreinte qui ne correspond pas, ou un code de sortie autre que 0 (sauf le
   code 1 du vérificateur à l'étape 3, attendu avant une première installation) : arrêtez, montrez le message tel
   quel à la personne. S'il commence une phrase par « Ce que vous pouvez faire : », faites ce qu'il dit, une fois, en
   le disant à la personne (une commande qui écrit demande toujours son « oui »). Sinon, ou si le même échec revient,
   dites à la personne de contacter Easylab, avec ce message. Ne contournez rien.
4. **Une commande coupée se relance.** Si une commande s'est arrêtée avant sa fin (redémarrage, coupure, outil
   arrêté), relancez la même commande : les outils reprennent où ils en étaient. Le vérificateur le signale par
   « opération coupée ».
5. **Aucun secret.** Ne lisez ni n'affichez aucune clé privée, aucun jeton, ni `easycore.json`, ni
   `~/.easycore/secrets/`. L'installateur n'en a pas besoin.
6. **Le plugin de Buzz, c'est la personne** qui l'ajoute, sur son poste (étape 7).

## Étape 0 : la clé de signature (facultatif)

Si la personne vous donne la clé publique (64 caractères hexadécimaux) qui signe vos messages dans le salon, ajoutez
`--signataire <clé>` aux étapes 4 et 5 ; sinon, n'en mettez pas (les liens des Cartes partiront sans signataire).

## Étape 1 : cloner ou mettre à jour le dépôt

Dans `~/prisme-libre`, gardé après l'installation (il sert aux mises à jour et à la désinstallation) :

```sh
git clone --branch main https://github.com/EasylabAI/prisme-libre ~/prisme-libre   # première fois
git -C ~/prisme-libre pull --ff-only                         # les fois suivantes
git -C ~/prisme-libre status --porcelain                     # doit être vide
git -C ~/prisme-libre rev-parse HEAD                         # l'identifiant de la version clonée
```

## Étape 2 : contrôler le paquet

```sh
cd ~/prisme-libre && shasum -a 256 -c SHA256SUMS
cat ~/prisme-libre/PACK.json
node --version
```

Chaque ligne doit finir par `OK`. Sinon : arrêtez, n'installez rien. Notez `pack`, `design` et `version` de
`PACK.json` pour votre compte rendu. Node doit être en version 22.14 ou plus.

Ce que ce contrôle prouve : la copie clonée est complète et intacte. Ce qu'il ne prouve pas : d'où elle vient.
Quiconque peut écrire dans le dépôt peut changer un fichier et son empreinte ensemble. L'origine tient à l'adresse
que la personne vous a donnée. Avant l'étape 5, répétez-lui donc mot pour mot l'adresse clonée et l'identifiant de
version (`rev-parse HEAD`), pour qu'elle les compare à ce qu'Easylab lui a donné.

## Étape 3 : vérifier l'état actuel

```sh
node ~/prisme-libre/libre-kit/installation/verifier-installation-libre.mjs --cible principal
```

Lecture seule. Code 0 : Prisme Libre est déjà installé et à jour, il n'y a rien à faire (dites-le). Code 1 : normal
pour une première installation ; continuez.

## Étape 4 : essai à blanc

```sh
node ~/prisme-libre/libre-kit/installation/installer-prisme-libre.mjs --cible principal --a-blanc
```

Montrez la sortie à la personne, telle quelle, avec l'adresse et l'identifiant de version de l'étape 2 : sept
étapes, chacune « à faire » ou « déjà en place », rien d'écrit. Si elle annonce une « reprise de Prisme Libre
0.3.x », dites-le : l'ancienne installation sera reprise, sans perte.

Puis demandez : « J'installe ? »

| Code | Sens |
|---|---|
| 0 | prêt : demandez « J'installe ? » |
| 2 | commande mal écrite : relisez-la ici et relancez-la telle qu'elle est écrite |
| 1 ou 3 | refus : montrez le message ; suivez la règle 3 |

## Étape 5 : installer (seulement après un « oui »)

```sh
node ~/prisme-libre/libre-kit/installation/installer-prisme-libre.mjs --cible principal
```

## Étape 6 : vérifier

```sh
node ~/prisme-libre/libre-kit/installation/verifier-installation-libre.mjs --cible principal
```

Code 0 et « Bilan : tout est en place ». Sinon, suivez ce que dit son bilan.

## Étape 7 : votre compte rendu, puis le dernier geste

Dites à la personne, en quelques lignes : ce qui a été installé (pack, design, version, identifiant de version), le
nom d'appel de la skill affiché par le vérificateur, et le résultat du vérificateur. Puis :

- si ce n'est pas fait : dans Buzz Desktop, sur son poste, ajouter le plugin (lien `buzz://` du README, ou
  **Settings → Plugins → Manage plugins → Add → Git repository**, adresse `https://github.com/EasylabAI/prisme-libre`, branche `main`),
  puis activer **Prisme Libre** ;
- **dernier geste** : écrire `/reset` dans votre salon. Vous repartez dans une nouvelle session, la seule où la skill
  et les consignes se chargent. Ensuite, pour essayer : demander une Page libre.

## Mettre à jour

Étapes 1 et 2 (`pull`, `shasum`, l'adresse et l'identifiant de version répétés), puis 4, le « oui », 5 et 6. Dites
ensuite à la personne de faire **Update** sur Prisme Libre dans Buzz, puis d'écrire `/reset` dans votre salon.

## Désinstaller

```sh
node ~/prisme-libre/libre-kit/installation/desinstaller-prisme-libre.mjs --cible principal --a-blanc
node ~/prisme-libre/libre-kit/installation/desinstaller-prisme-libre.mjs --cible principal        # après un « oui »
```

Dites ensuite à la personne de retirer le plugin dans Buzz, puis d'écrire `/reset` dans votre salon. Restent, voulus :
les sauvegardes de `CLAUDE.md` et le journal des envois, dans `~/.easycore/prisme-libre/`. Si Prisme est aussi
installé sur la machine, il peut rester un plugin de skills ou deux lignes vides à la fin de `CLAUDE.md` : ce n'est
pas une panne, et Prisme n'est pas à vous de désinstaller ; pour un nettoyage complet, la personne contacte Easylab.
