# Prisme Libre

Prisme Libre permet à votre agent easycore de publier des **Pages libres** dans Buzz Desktop : des pages qu'il écrit
lui-même en HTML et CSS, aux couleurs de votre Pack. Buzz les affiche dans un **cadre fermé** (aucun script, rien de
chargé hors du paquet), en Carte dans le fil et en Panneau à côté de la conversation.

Ce dépôt contient tout. Rien d'autre à installer avant : ni Prisme, ni compte, ni serveur. Vous n'avez rien à faire
sur la machine de l'agent : tout passe par Buzz, depuis votre poste.

**Si vous êtes l'agent** à qui l'on demande d'installer : suivez `INSTALLER-AGENT.md`, et rien d'autre.

## Deux gestes, depuis votre poste

**1. Dans Buzz Desktop, ajouter le plugin** (sur chaque poste qui doit voir les Pages libres). Au choix :

- ouvrir ce lien : `buzz://plugin-install/?repository=https%3A%2F%2Fgithub.com%2FEasylabAI%2Fprisme-libre&ref=main` ;
- ou **Settings → Plugins → Manage plugins → Add → Git repository**, adresse `https://github.com/EasylabAI/prisme-libre`, branche `main` ;
- ou, avec une copie de ce dossier sur votre poste : **Add → Browse**, et choisir ce dossier.

Puis activer **Prisme Libre**.

**2. Écrire à votre agent principal, dans son salon :**

> Installe Prisme Libre depuis https://github.com/EasylabAI/prisme-libre en suivant le fichier INSTALLER-AGENT.md du dépôt

## Ce qui va se passer

1. L'agent récupère le dépôt et le contrôle.
2. Il vous répète l'adresse du dépôt et l'identifiant de la version récupérée : vérifiez qu'ils sont ceux qu'Easylab
   vous a donnés. C'est ce qui garantit l'origine du paquet.
3. Il vous montre ce qu'il va écrire sur sa machine, et attend votre « oui ».
4. Il installe, vérifie, et vous fait un compte rendu.

Premier essai : « Fais-moi une Page libre qui présente l'équipe. » La Carte s'ouvre en Panneau.

Pour un worker : rien à installer. Quand l'agent principal lui confie une tâche à afficher, il lui indique lui-même
l'outil à utiliser et comment.

## Répondre depuis une page (depuis la 0.6.0)

Une Page libre peut porter des boutons **Réponse** : « Approuver », « Refuser », un vote. Demandez-le à l'agent :
« Fais-moi une Page libre avec deux boutons, approuver et refuser. »

- Un clic publie un message dans le salon, à votre nom, qui dit la page, sa version et la valeur choisie. Avant
  l'envoi, une bande du plugin affiche la valeur qui partira : lisez-la, c'est elle qui compte, pas le libellé du bouton.
- Une décision par lecteur et par publication : les boutons se grisent ensuite, et le Panneau rappelle la réponse
  envoyée. Une page faite pour une personne n'a de boutons que pour elle.
- L'agent contrôle chaque réponse reçue avant d'agir. Avec easycore, il vous demande une confirmation écrite.
- Un poste resté en 0.5.x affiche la page avec une ligne « mettez à jour Prisme Libre », sans bouton : faites
  **Update** sur Prisme Libre dans Buzz, sur chaque poste.

## Pages vivantes (depuis la 0.7.0)

Une **page vivante** se met à jour sans être republiée : chiffres, jauges, couleurs d'état, et listes dont le nombre de
lignes change. L'agent publie la page une fois, puis envoie de petits messages de **Données** qui en changent les
valeurs. Demandez-le à l'agent : « Fais-moi une page vivante du suivi des commandes, et mets-la à jour chaque matin. »

- **Ce que vous voyez.** Le Panneau montre la page avec les dernières Données reçues, et se met à jour pendant que vous
  la lisez. Au-dessus de la page, une ligne dit « Données du 16 décembre à 09:30 · 3 valeurs changées ». Si elle
  ajoute « · 1 ignorée », un clic sur la ligne dit quelle valeur n'a pas été prise, et pourquoi. Ce qui vient de changer
  s'entoure d'un contour, une fois, un instant. Avant les premières Données, la page montre les valeurs écrites par
  l'agent.
- **Dans la conversation**, chaque message de Données s'affiche comme une phrase de l'agent suivie d'une ligne discrète
  (depuis la 0.7.1) : « Données », la page, le nombre de valeurs et l'heure, jamais les valeurs. Un poste resté en 0.7.0
  voit encore le bloc de code brut. La Carte de la page, elle, ne change pas.
- **Actualiser.** Un bouton « Actualiser » demande à l'agent des Données à jour, pas une nouvelle page. Si de nouvelles
  Données arrivent au moment d'un clic, rien ne part et le Panneau dit « La page a changé : relisez-la ».
- Seules comptent les Données envoyées par l'agent qui a publié la page. Une nouvelle version de la page repart des
  valeurs écrites par l'agent, jusqu'à ses prochaines Données.
- **Un poste resté en 0.6.x** montre la page avec les valeurs écrites par l'agent, sans jamais les mettre à jour, et
  sans rien qui l'en avertisse. Faites **Update** sur Prisme Libre dans Buzz, sur chaque poste, et demandez à l'agent
  « Mets à jour Prisme Libre » : son kit doit être en 0.7.0 pour envoyer des Données.
- **Sur l'iPhone**, seule l'app iPhone d'Easylab affiche les Pages libres. Il faut sa version mise à jour pour les pages
  vivantes ; une version plus ancienne montre les valeurs écrites par l'agent, comme un poste resté en 0.6.x.

## Ce qui est posé sur la machine de l'agent

| Quoi | Où |
|---|---|
| son dossier : configuration, manifeste, sauvegardes de `CLAUDE.md`, journal des envois | `~/.easycore/prisme-libre/` |
| le script de publication | `~/.easycore/workspace/scripts/prisme-libre/prisme-libre-publier.mjs` |
| la skill `prisme-libre` (nom d'appel donné par l'agent dans son compte rendu, en général `prisme:prisme-libre`) | dans le plugin de skills de l'agent, `~/.easycore/workspace/skills/`, créé s'il n'existe pas |
| un bloc de consignes entre deux repères `PRISME-LIBRE:CONSIGNES` | à la fin du `CLAUDE.md` de l'agent |

Rien d'autre. L'installateur n'écrase jamais ce qu'il n'a pas posé : il refuse et n'écrit rien. Interrompu (coupure,
redémarrage), il reprend où il en était quand l'agent le relance.

## Mettre à jour, désinstaller

- **Mettre à jour** : écrire à l'agent « Mets à jour Prisme Libre ». Il récupère le dépôt, vous répète l'adresse et la
  version, vous montre ce qui change, attend votre « oui ». Puis **Update** sur Prisme Libre dans Buzz.
- **Désinstaller** : écrire à l'agent « Désinstalle Prisme Libre ». Puis, dans Buzz, désactiver et retirer le
  plugin. Restent, voulus : les sauvegardes de `CLAUDE.md` et le journal des envois, dans
  `~/.easycore/prisme-libre/`.

## Si Prisme est déjà sur la machine

Prisme et Prisme Libre sont deux produits : on installe l'un ou l'autre. Si Prisme est déjà là, Prisme Libre
s'installe quand même sans toucher à ses fichiers (seul son propre bloc s'ajoute au `CLAUDE.md`). Une installation de
Prisme Libre 0.3.x (qui se posait sur Prisme) est reprise par l'installateur pour l'agent principal. Pour retirer les deux produits sans aucun reste, contactez Easylab.

## Si quelque chose ne va pas

| Ce que vous voyez | Que faire |
|---|---|
| la Page reste un bloc de texte dans Buzz | le plugin Prisme Libre n'est pas ajouté ou pas activé sur ce poste |
| l'agent ne connaît pas la skill | commencer une nouvelle conversation avec l'agent |
| l'agent vous montre un refus et vous dit de contacter Easylab | contacter Easylab, avec le message qu'il vous a montré |
| l'agent dit qu'une installation a été coupée | lui écrire « Relance l'installation de Prisme Libre » |

## Contenu du dépôt

| Fichier | Rôle |
|---|---|
| `manifest.json`, `plugin.js` | le plugin pour Buzz Desktop |
| `libre-kit/` | le kit de l'agent : script, skill, installateur, vérificateur, désinstallateur |
| `INSTALLER-AGENT.md` | la notice que suit l'agent |
| `README.md` | la présentation publique, en anglais, avec le chemin pour un agent sans easycore |
| `LISEZMOI.md` | cette notice |
| `captures/` | les images du README |
| `PACK.json` | le Pack embarqué : nom, empreintes, thèmes, version |
| `LICENSE` | la licence de ce paquet : Apache 2.0 |
| `LICENCES/` | la licence de chaque police embarquée |
| `SHA256SUMS` | l'empreinte de chaque fichier : prouve que la copie est complète et intacte, pas d'où elle vient |
