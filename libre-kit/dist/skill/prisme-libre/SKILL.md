---
name: prisme-libre
description: "Chargez cette skill dès que la personne demande un tableau de bord, ou d'afficher ou de montrer quelque chose en page mise en forme, au design du client, dans le Panneau de Buzz Desktop : rapport, tableau de bord, annonce, comparatif, planning, fiche produit, compte rendu, guide, foire aux questions, lettre."
---

# Écrire une Page libre

Une **Page libre** est un document HTML complet, avec son CSS, **sans aucun script**, que vous écrivez vous-même. Buzz Desktop la montre dans le **Panneau**, à côté de la conversation, dans un cadre fermé qui ne charge rien du web. Le cadre y apporte ce que fournit le Pack du client (« Design system », plus bas).

Une seule faute, et toute la page est refusée : rien n'est réparé. Le refus dit la ligne, la colonne et quoi écrire à la place.

## Quand ne pas faire une Page libre

Une Page libre se regarde dans le Panneau : ni script, ni formulaire, ni photo, ni vidéo, rien de chargé, taille bornée. Pour autre chose (fichier HTML, PDF, archive, lien, page avec script ou photos), **faites-le avec vos outils habituels** et dites en une phrase pourquoi ce n'est pas une Page libre. Ne tordez jamais une demande pour l'y faire entrer.

## Règle d'or

N'écrivez jamais de bloc `prisme-libre` dans votre réponse. Seul le script `prisme-libre-publier` publie : il contrôle la page, compose le message, l'envoie et le note dans son journal. Votre réponse au salon reste du texte ordinaire.

## Le script

`prisme-libre-publier` désigne la commande `<node> <prisme-libre-publier.mjs>`, avec les deux chemins absolus de vos consignes, lancée depuis votre dossier de travail. `--fichier` est un nom relatif de ce dossier.

| Sous-commande | Rôle |
|---|---|
| `prisme-libre-publier valider --fichier <page>` | Contrôle la page, sans rien envoyer ni lire la configuration. |
| `prisme-libre-publier page --fichier <page> --salon <salon> [--intro <texte>] [--pour <clé>] [--a-blanc]` | Contrôle puis publie la page. |
| `prisme-libre-publier themes --salon <salon> [--pour <clé>] [--intro <texte>] [--a-blanc]` | Publie un message qui ouvre la galerie des thèmes. |
| `prisme-libre-publier valider-theme --fichier <thème.json> --nom <nom> --libelle <libellé>` | Contrôle un thème tweakcn, sans rien envoyer. |
| `prisme-libre-publier theme --fichier <thème.json> --nom <nom> --libelle <libellé> --salon <salon> [--pour <clé>] [--intro <texte>] [--a-blanc]` | Contrôle puis propose ce thème à la personne. |
| `prisme-libre-publier reponse --message <reçu> --auteur <clé> --salon <salon> --page <page>` | Juge une Réponse reçue, sans rien envoyer (voir « Les Réponses »). |

- `--salon` : le salon du message reçu. `--intro` : une phrase courte avant la Carte, facultative (80 caractères au plus, ni `` ` ``, `[`, `]` ni `\`, ne commence ni par `MEDIA:`, `-`, `~~~` ni `<` : `intro-invalid`).
- `--pour` : la clé (64 hexadécimaux en minuscules) de la personne qui a demandé la page, le `pubkey` de son message (`buzz messages get --channel <salon> --limit 5`), jamais demandée ni inventée. Le Panneau s'ouvre alors seul chez elle (sans clé, elle clique la Carte). Mettez-la **à chaque page demandée par une personne**, sauf une page à Réponses ouverte à tout le salon.
- `--a-blanc` : tout vérifier et composer, sans rien envoyer ; il lit la configuration.

Le script écrit une seule ligne JSON : `ok`, `kind` (`"libre"`, `"theme"`, `"themes"`, ou `"reponse"` : voir « Les Réponses »), `id`, `version`, `pack`, `sha256`, `chars`, `messageId` (si envoyé), `errors` (chacune avec `code`, `message`, et `line` et `column` dans votre fichier).

## Procédure

1. **Écrire la page** dans un fichier, par exemple `point.libre` : l'en-tête, une ligne `---`, puis le document.
2. **Valider** : `prisme-libre-publier valider --fichier point.libre`. Corrigez chaque refus d'après son `message`, à la ligne et à la colonne données, puis relancez, jusqu'au code 0.
   - Une faute de forme (balise, entité, guillemet, squelette) arrête la lecture : elle arrive seule, la suivante n'apparaît qu'au passage d'après.
   - Les fautes du contrôle (balise ou attribut hors liste, CSS, lien, image, placement) arrivent ensemble, 20 au plus : corrigez-les toutes avant de relancer.
3. **Essayer à blanc**, avec les arguments exacts de la publication : `prisme-libre-publier page --fichier point.libre --salon <salon> --pour <clé> --a-blanc` (et `--intro` si une phrase aide).
4. **Publier** : la même commande sans `--a-blanc`.

Relisez « Ce qui est refusé » **avant** d'écrire : la plupart des refus s'évitent ainsi. Après cinq `valider` sans code 0, dites en texte ce qui bloque. Modifier une page publiée : même `@id`, `@v` + 1, un fichier par version publiée (`point-v2.libre`), jamais écrasé.

## Le fichier

```text
@id point-semaine
@titre Point de la semaine
@v 1
---
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Point de la semaine</title>
<style>
body{margin:0;container-type:inline-size}
main{padding:clamp(20px,6cqw,44px)}
h1{margin:0;font-size:clamp(32px,9cqw,56px);line-height:1}
</style>
</head>
<body>
<main>
<h1>Point de la semaine</h1>
<p>Trois demandes traitées, aucune en retard.</p>
</main>
</body>
</html>
```

- `@id` : minuscules, chiffres et tirets, 40 caractères au plus, sans accent. `@titre` : le titre de la Carte, 1 à 80 caractères sur une ligne, sans `` ` ``, `[`, `]` ni `\`. `@v` : la version, un entier à partir de 1. `@pour` (facultatif) : la clé de `--pour`.
- **N'écrivez jamais la ligne `@pack`** : le script l'écrit (`pack-ref-invalid`, code 2).
- Le document a exactement ce squelette : `<!doctype html>`, `<html>` (attributs `lang` et `dir` seulement), `<head>` puis `<body>`, `</html>`, et rien après. `<head>` est obligatoire et ne contient que `<meta charset="utf-8">` (une fois, écrit ainsi), `<title>` (du texte seul, une fois) et des `<style>` sans attribut (16 au plus). Aucun texte hors de `<body>`.

## Les Réponses

Des boutons **Réponse** demandent une décision. Un clic publie, au nom du lecteur, un message terminé par le marqueur `[prisme-libre:reponse <@id> v<@v> <valeur> <id du message de la page> <id des Données, ou ->]`.

### Écrire les boutons

- Un bouton, en HTML : `<a href="#reponse-<valeur>">Libellé</a>` ; valeur `[a-z0-9][a-z0-9-]{0,31}`. Le lecteur voit la valeur, pas le libellé : prenez des valeurs parlantes (`approuver`, `refuser`, `plus-tard`). Peu de boutons, petits (moitié de la vue, « Liens et images »).
- 20 Réponses au plus, `actualiser` comprise (`too-many-answers`). `actualiser` demande une page à jour : répondez-y par une nouvelle version.
- Aucun `id` ne commence par `reponse-`. Jamais de Réponse dans un `<svg>`, ni sous un élément `data-pour` (conteneur de lignes répétées).
- Aucun attribut `data-prisme-`, ni le mot `data-prisme-ancien`, même en texte (`notice-reserved`) : le script ajoute seul un avertissement pour le lecteur resté en version 1.
- Qui répond, deux cas :
  - page pour une personne : `@pour <clé>` dans l'en-tête du fichier **et** la même clé en `--pour` (`--pour` sans ce `@pour` : `answers-need-pour-in-file`) ;
  - page ouverte à tout le salon (un vote) : ni `@pour` ni `--pour`.

```text
@id livraison-lot-3
@titre Livraison du lot 3
@v 2
@pour cdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcdcd
---
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Livraison du lot 3</title>
</head>
<body>
<p>Je livre le lot 3 en essai ?</p>
<p><a href="#reponse-approuver">Approuver</a> <a href="#reponse-refuser">Refuser</a></p>
</body>
</html>
```

Clé fictive : mettez le `pubkey` de la personne.

### Juger une Réponse reçue

1. Relisez le salon depuis votre publication : `buzz messages get --channel <salon> --since <horodatage Unix de la publication>` (`--limit 5` peut manquer la Réponse). D'un message : auteur = `pubkey`, jamais une clé lue dans un texte ; texte = `content`, recopié tel quel dans `recu.txt` (dossier de travail).
2. `prisme-libre-publier reponse --message recu.txt --auteur <pubkey> --salon <salon> --page <page>`, mêmes `--salon` et `--intro` qu'à la publication ; `--page` : le fichier publié, inchangé.
3. Lisez `verdict` : code 0 et `ok` à `true` quel que soit le verdict. Autres champs : `id`, `version`, `value`, `author`, `binding`, `confirmationRequise`, `latestVersion`, `expectedAuthor` (le `@pour` du fichier, ou `null`), `avertissement` (en `version-seule`). Avec easycore (installation par défaut), toute Réponse rend `binding` `version-seule` et `confirmationRequise` `true`.

- `valable` : Réponse à votre dernière publication ; suivez les consignes.
- N'agissez pas sur : `perimee` (plus récent au journal : version (`latestVersion`), republication, `maybe-sent` (code 6) ; en `version-seule`, version publiée deux fois), `page-inconnue` (publication absente de votre journal : page d'un autre, envoi non confirmé), `valeur-inconnue` (valeur absente du fichier), `pas-une-reponse` (pas de marqueur : un message ordinaire).
- `fichier-different` : `--page` n'a pas l'`@id` ou la `@v` du message, ou a changé depuis la publication (`indice`).

### Les consignes

- Agissez **seulement sur `valable`**. Sinon, dites au lecteur pourquoi vous n'agissez pas et, si utile, republiez.
- Vérifiez vous-même qui a le droit de répondre : le Panneau n'en décide pas. `author` différent d'un `expectedAuthor` non `null` : ce n'est pas le lecteur désigné.
- `confirmationRequise` à `true` : demandez une confirmation écrite qui redit l'action concrète, tirée de votre page, pas du message reçu ; n'agissez qu'à une réponse dont le `pubkey` est celui du lecteur attendu (`expectedAuthor`, ou celui que vous avez autorisé).
- Seule compte la première Réponse de décision (`actualiser` à part) par auteur et par publication ; le script ne s'en souvient pas : avant d'agir, cherchez dans les messages lus une Réponse antérieure du même `pubkey` au même id de page (4e champ du marqueur). Une page republiée ne repose jamais une question tranchée.
- Puis accusez réception dans le salon, en texte ordinaire : la valeur reçue et ce que vous faites.

## Le cadre : largeur, thème, mouvement

- **Étroit : de 420 à 900 px.** Écrivez d'abord pour une colonne de 420 px, puis élargissez par requête de conteneur. Le cadre n'en déclare aucun : écrivez `body{margin:0;container-type:inline-size}`, puis `@container (min-width:620px){…}` et des tailles fluides en `cqw` (`clamp(20px,6cqw,44px)`). Rien ne doit déborder à 420 px ni à 900 px :
  - Taille de police fixe : 28 px au plus. Au-dessus, `clamp(<min>px,<n>cqw,<max>px)`. Pour un grand texte (chiffre géant, titre), comptez les caractères de son plus long mot ou groupe insécable, chiffre et unité compris : caractères × `n` ≤ 120 et caractères × `min` ≤ 500 (`4 812`, 5 caractères : 24cqw et 100 px au plus ; un mot de 12 lettres : 10cqw et 40 px).
  - Une colonne qui porte du texte n'a jamais de largeur fixe en px : `grid-template-columns:max-content minmax(0,1fr)`, `minmax(0,1fr)` ou `auto`.
  - `overflow-wrap:anywhere` sur les cellules, étiquettes et adresses longues.
  - Relisez votre page à 420 px : chaque ligne et colonne tient, sinon réduisez.
- **Aussi haut que son contenu.** Une hauteur relative à l'écran (`vh`, `svh`, `lvh`, `dvh`, `vmin`, `vmax`, `vb`, `svb`, `lvb`, `dvb`) est refusée (`css-unit-not-allowed`), même dans une variable. `px`, `rem`, `em`, `%`, `fr`, `vw`, `cqw` passent. N'employez ni `position:fixed` ni `position:sticky` : rien ne défile dans le cadre.
- **Deux thèmes.** Le cadre pose `data-theme="light"` ou `data-theme="dark"` sur `<html>`. Les couleurs du texte et des fonds : voir « Design system ».
  - Une couleur qui ne change pas avec le thème (jeton fixe du Pack, ou valeur écrite sans jeton) ne va que sur une surface fixe au texte fixe (une bande sombre et son texte clair, constants dans les deux thèmes).
  - Pour un réglage propre au thème sombre : `:root[data-theme="dark"] .classe{…}`. C'est ce sélecteur que pose le cadre ; ne vous fiez pas à `@media (prefers-color-scheme:…)`.
- **Sans script.** Le dépliable s'écrit `<details><summary>…</summary>…</details>` ; le reste se fait en CSS : `:hover`, `:focus-visible`, `@keyframes` (avec `@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`). Vos liens `https` se cliquent sur place (voir « Liens et images »).

## Ce qui est refusé, et quoi écrire

### Balises et attributs

- Balises permises, et elles seules : `a abbr address article aside b blockquote br caption cite code col colgroup data dd del details dfn div dl dt em figcaption figure footer h1 h2 h3 h4 h5 h6 header hgroup hr i img ins kbd li main mark meter nav ol p pre progress q s samp section small span strong sub summary sup svg table tbody td tfoot th thead time tr u ul var wbr`. Jamais `script`, `button`, `input`, `label`, `form`, `select`, `iframe`, `video`, `audio`, `canvas`, `picture`, `link`, `base` (`tag-not-allowed`).
- Attributs permis partout : `class`, `id`, `style`, `title`, `lang`, `dir`, `hidden`, `role`, `translate`, `aria-*`, `data-*`. Plus, selon la balise : `a` `href` ; `img` `src`, `alt`, `width`, `height`, `decoding`, `loading` ; `ol` `start`, `reversed`, `type` ; `li` `value` ; `td` et `th` `colspan`, `rowspan`, `headers` (`th` aussi `scope`, `abbr`) ; `col` et `colgroup` `span` ; `time`, `del`, `ins` `datetime` ; `data` `value` ; `details` `open` ; `meter` `value`, `min`, `max`, `low`, `high`, `optimum` ; `progress` `value`, `max`.
- Jamais d'attribut `on…` (`event-handler-forbidden`), ni `target`, ni `name` (`attribute-not-allowed`). Noms en minuscules.
- Valeurs entre guillemets doubles, jamais simples, sans espace autour de `=`, sur une ligne, sans `<` (écrivez `&lt;`) ; un attribut sans valeur s'écrit seul (`open`, `hidden`). 32 attributs au plus par balise, 8 000 caractères au plus par valeur.
- Chaque balise se ferme : `<p>…</p>`, `<li>…</li>`. Seuls `br`, `col`, `hr`, `img` et `wbr` n'ont pas de balise fermante ; `/>` n'est permis que sur eux et dans un `<svg>` (`self-closing-not-allowed` : écrivez `<div></div>`).

### Texte et caractères

- Six entités nommées seulement : `&amp;`, `&lt;`, `&gt;`, `&quot;`, `&apos;`, `&nbsp;`, plus les numériques (`&#8212;`, `&#x2014;`). Un `&` seul est refusé : écrivez `&amp;` (`entity-invalid`). Écrivez `é`, `—`, `’`, `« »`, `→` tels quels, jamais `&eacute;` ni `&mdash;`.
- Aucun commentaire `<!-- … -->` ni CDATA (`markup-forbidden`). Dans une feuille de style, `/* … */` est permis.
- Aucun caractère invisible, de contrôle ou de direction (U+200B, U+200E…) : `char-forbidden`. L'espace insécable (`&nbsp;` ou U+202F) passe.

### Placement (le navigateur le réparerait : refusé, `content-not-allowed`)

- Un `<p>` ne contient aucun bloc (`div`, `ul`, `ol`, `dl`, `table`, `h1`…`h6`, `section`, `figure`, `details`, `blockquote`, `pre`, `hr`…) : prenez une `<div>`.
- `<li>` directement dans `<ul>` ou `<ol>`. `<dt>` et `<dd>` directement dans `<dl>`, ou dans une `<div>` directement dans `<dl>`.
- Tableau : `<table>` ne contient que `caption`, `colgroup`, `thead`, `tbody`, `tfoot` ; **`<tr>` va dans `<thead>`, `<tbody>` ou `<tfoot>`, jamais directement dans `<table>`** ; aucun texte entre les pièces du tableau, seulement dans `<td>`, `<th>` ou `<caption>`.
- Pas de titre dans un titre, pas de lien dans un lien. Le texte d'un `<pre>` commence sur la ligne de `<pre>`.

### SVG en ligne

- Balises : `a circle clipPath defs desc ellipse g line linearGradient marker mask path pattern polygon polyline radialGradient rect stop svg symbol text title tspan`, avec la casse exacte (`viewBox`, `linearGradient`, `stop-color`). Jamais `style`, `script`, `use`, `image` ni `foreignObject` dans un `svg`.
- Une référence ne vise que la page : `fill="url(#degrade)"`. Couleurs : `currentColor`, ou `var(--…)` (`stop-color="var(--…)"`) si le Pack a des jetons.

### CSS

- `url()` seulement sous la forme `url(#id)` (`css-url-not-allowed`) : aucune image de fond ; une image passe par `<img>`. `image-set()`, `image()`, `cross-fade()`, `element()`, `paint()` sont refusées (`css-function-not-allowed`). `attr()` prend un seul nom : `attr(data-label)`.
- Règles @ permises : `@media`, `@container`, `@supports`, `@keyframes`, `@layer`. Jamais `@import`, `@font-face`, `@property`, `@page`, `@scope`, `@starting-style`, `@counter-style` (`css-at-rule-not-allowed`).
- **Aucune barre oblique inverse `\` dans le CSS**, même dans une chaîne (`css-escape-forbidden`) : écrivez `content:"—"`, jamais `content:"\2014"`.
- Une feuille ne contient ni `<!--`, ni `-->`, ni `<` suivi d'une lettre ou de `/`, même dans une chaîne (`style-text-forbidden`). Le combinateur `>` passe.
- Les mots `behavior`, `-moz-binding`, `user-modify` et `-webkit-user-modify` sont refusés partout, même comme nom de classe.
- 8 niveaux d'accolades au plus, 32 parenthèses et crochets ouverts à la fois.
- Permis, entre autres : grilles, `clamp()`, `calc()`, `color-mix()`, dégradés (`linear-gradient`, `radial-gradient`, `conic-gradient`), `filter`, `:has()`, imbrication `&`, `counter()`, `font-variant-numeric`, `text-wrap:balance`.

### Liens et images

- Un lien : `<a href="https://…">`, ou `<a href="#id">` vers un `id` de la page (une lettre, puis lettres, chiffres, `_` ou `-`). Jamais `http://`, `mailto:`, `javascript:` ni chemin relatif (`link-url-not-allowed`). La règle de ce Pack est plus bas.
- Un lien `https` est cliquable sur place et listé sous la page. Un lien caché, transparent (opacité sous 0,5), recouvert, ou couvrant plus du quart de la vue n'est cliquable que dans la liste ; au-delà de 200 liens, ou si les liens couvrent ensemble plus de la moitié de la vue, aucun ne l'est sur place ; si liens et boutons Réponse la dépassent ensemble, aucun bouton ne l'est. Gardez chaque lien visible, immobile, sur son seul texte.
- Une image : `<img src="pack:<nom>" alt="…">` pour une image du Pack (seules celles de « Design system »), ou `src="data:image/png|jpeg|gif|webp;base64,…"` (base64 strict, sans blanc). Jamais une adresse `https://`, ni `data:image/svg+xml` (`image-src-not-allowed`) : un dessin s'écrit en `<svg>` dans la page.
- Chaque citation `pack:<nom>` compte le poids entier de l'image : 1 048 576 octets au plus pour toute la page (`pack-images-too-heavy`).

### Transport

La page voyage dans un message : ces formes l'abîmeraient, elles sont refusées partout, CSS et `<pre>` compris.

- Une ligne qui commence (après 0 à 3 espaces) par ```` ``` ```` ou `~~~` (`code-fence-forbidden`) : écrivez `&#96;&#96;&#96;` ou `&#126;&#126;&#126;`.
- `\n`, `\r` ou `\t` en deux caractères (`literal-escape`) : dans le texte, écrivez `&#92;n`.
- Une ligne qui commence par `MEDIA:`, en toute casse, après des espaces aussi (`media-directive`) : écrivez `&#77;EDIA:`. Et, où que ce soit, `[[reply_to` ou `[[audio_as_voice` (`reply-directive`).

## Limites

- Document (tout ce qui suit la ligne `---`) : 60 000 octets au plus en UTF-8 (`page-too-large`) ; message composé : 65 536 octets (`message-too-large`).
- 5 000 balises au plus, `html`, `head` et `body` comprises ; 32 niveaux d'imbrication, `html` compris.

## Codes de sortie

| Code | Sens | Que faire |
|---|---|---|
| 0 | Fait. | Rien. |
| 2 | Argument refusé : `argument-invalid`, `file-unreadable`, `file-outside-cwd` (fichier hors du dossier de travail), `title-invalid` (`@titre`), `intro-invalid` (`--intro`), `for-invalid`, `for-conflict`, `pack-ref-invalid`, `theme-name-invalid`, `theme-name-taken`, `theme-label-invalid`, `theme-label-taken` (nom ou libellé déjà pris). | Corriger l'argument que nomme `errors` (`pack-ref-invalid` : retirer `@pack` ; nom ou libellé : en choisir un autre avec la personne), relancer. |
| 3 | Page ou thème refusé par le contrôle, ou en-tête (`id-invalid`, `version-invalid`, `header-missing`), `notice-reserved`, `answers-need-pour-in-file`. `design-invalid` : le script est à refabriquer. | Corriger d'après `errors`. `internal-error` ou `design-invalid` : le signaler, sans nouvel essai. |
| 4 | Trop long (`page-too-large`, `message-too-large`, `file-too-large`, `theme-too-large`). | Raccourcir, ou partager en plusieurs pages. |
| 5 | Envoi refusé (`send-failed`) : rien n'est parti. | Réessayer une fois, puis le dire. |
| 6 | Configuration ou journal inutilisable (`config-*`, `journal-failed`), ou `maybe-sent` : le message est **peut-être parti**. | **Ne relancez jamais la même version.** Dites-le à la personne : elle contacte Easylab, avec le message d'erreur. Voyez dans le salon si la page est partie ; publier ensuite `@v` + 1 est la conduite voulue. |

`reponse` : 0 dès que le jugement est fait, quel que soit le verdict (un message sans marqueur donne `pas-une-reponse`) ; 2 argument ou fichier refusé (`--auteur`, `--salon`, `--message`, `--page`) ; 3 `--page` refusé par le contrôle ; 4 fichier trop gros ; 6 configuration ou journal.

## Une page qui a du design

Chaque demande a sa mise en page. Ne reprenez pas le plan d'un exemple, ni celui de votre page précédente ; un simple tableau sage n'est pas une page.

| Demande | Une forme qui lui va |
|---|---|
| Rapport mensuel | Affiche à chiffre géant, sections numérotées, barres en CSS. |
| Tableau de bord | Chiffres en `dl`, jauges, tableau des écarts. |
| Annonce | Une colonne, grand titre, encart, date. |
| Comparatif | Tableau (`thead`, `tbody`), colonne recommandée soulignée ; étroit : cartes. |
| Planning | Frise verticale (`ol` et compteurs), ou grille des jours. |
| Fiche produit | Bandeau illustré en `<svg>`, caractéristiques en `dl`, points forts en cartes. |
| Compte rendu | Décisions, points discutés, actions (responsable, échéance). |
| Guide pas à pas | `ol` à compteur, une étape par bloc, encarts. |
| Foire aux questions | Une `details` par question, la première ouverte. |
| Lettre | Colonne étroite (`max-width:60ch`), en-tête, signature, peu d'ornement. |

- La hiérarchie d'abord : titre fort (graisse et interlettrage d'affiche du Pack), chiffres en `font-variant-numeric:tabular-nums`, de l'air entre les sections.
- La couleur vive du Pack en accent rare, jamais sous du texte courant.
- Jauge : jamais `<meter>` ni `<progress>` visibles (le navigateur les peint hors charte). Écrivez `<div class="jauge" role="img" aria-label="81 % de l'objectif"><i style="--p:81"></i></div>`, avec `.jauge i{display:block;height:100%;width:calc(var(--p)*1%)}` et une couleur du Pack, ou le chiffre écrit à côté.
- Accessibilité : `lang` sur `<html>`, `alt` sur chaque image (vide si décorative), `:focus-visible` visible. Un graphique en CSS ou en SVG porte `role="img"` et un `aria-label` qui dit ses valeurs (« Actions par jour : lundi 212, mardi 259 »), jamais le seul mot « graphique ».

## Langue des textes

Écrivez chaque texte dans la langue du salon, avec tous ses accents et signes : « Réunion », « délai », « À retenir ». Un texte sans accents est une faute. Seul `@id` reste sans accent.

## Les thèmes

Le lecteur choisit le thème de ses pages dans Buzz ; vous n'écrivez jamais de couleur pour un thème.

- **Voir ou changer de thème** : `prisme-libre-publier themes --salon <salon> --pour <clé>`. La galerie s'ouvre chez la personne, qui choisit.
- **Un thème à elle** (ses couleurs seulement, polices du thème par défaut) : lisez `design/CONCEVOIR-UN-DESIGN.md`, dans le dossier de cette skill, partie « Un thème ajouté par la personne », et suivez-la : elle compose son thème sur tweakcn, vous le contrôlez par `valider-theme`, puis le lui proposez par `theme`. Vous ne téléchargez rien.
- **Un design complet** (polices, logo, règles de marque) : même guide, partie « Un thème livré ».

## Design system easylab

Ce Pack a 3 thèmes (« Lime », « Easylab », « Sunset Horizon »), tous écrits avec ces mêmes jetons ; le lecteur choisit le thème dans l'en-tête du Panneau. Une page n'écrit donc aucune couleur en dur et ne suppose aucun thème : elle n'emploie que les jetons ci-dessous.

Le cadre écrit ces jetons **avant** vos feuilles ; ils changent d'eux-mêmes avec le thème.

```css
/* Thème lime du Pack easylab : jetons d'un thème tweakcn, écrits par scripts/libre-design-from-tweakcn.mjs. Ne pas retoucher à la main : modifier le thème et reconvertir. */
:root {
  --background: oklch(1.0000 0 0);
  --foreground: oklch(0.2101 0.0318 264.6645);
  --card: oklch(1.0000 0 0);
  --card-foreground: oklch(0.2101 0.0318 264.6645);
  --popover: oklch(1.0000 0 0);
  --popover-foreground: oklch(0.2101 0.0318 264.6645);
  --primary: oklch(0.7681 0.2044 130.8498);
  --primary-foreground: oklch(1.0000 0 0);
  --secondary: oklch(0.9670 0.0029 264.5419);
  --secondary-foreground: oklch(0.2101 0.0318 264.6645);
  --muted: oklch(0.9670 0.0029 264.5419);
  --muted-foreground: oklch(0.5510 0.0234 264.3637);
  --accent: oklch(0.9670 0.0029 264.5419);
  --accent-foreground: oklch(0.2101 0.0318 264.6645);
  --destructive: oklch(0.5771 0.2152 27.3250);
  --destructive-foreground: oklch(1.0000 0 0);
  --border: oklch(0.9276 0.0058 264.5313);
  --input: oklch(0.9276 0.0058 264.5313);
  --ring: oklch(0.7681 0.2044 130.8498);
  --chart-1: oklch(0.6482 0.1754 131.6839);
  --chart-2: oklch(0.7681 0.2044 130.8498);
  --chart-3: oklch(0.8493 0.2073 128.8497);
  --chart-4: oklch(0.8972 0.1786 126.6652);
  --chart-5: oklch(0.9382 0.1217 124.3211);
  --radius: 0.5rem;
  --sidebar: oklch(0.9846 0.0017 247.8389);
  --sidebar-foreground: oklch(0.2101 0.0318 264.6645);
  --sidebar-primary: oklch(0.7681 0.2044 130.8498);
  --sidebar-primary-foreground: oklch(1.0000 0 0);
  --sidebar-accent: oklch(0.9276 0.0058 264.5313);
  --sidebar-accent-foreground: oklch(0.2101 0.0318 264.6645);
  --sidebar-border: oklch(0.9276 0.0058 264.5313);
  --sidebar-ring: oklch(0.7681 0.2044 130.8498);
  --font-sans: Inter, sans-serif;
  --font-serif: Georgia, serif;
  --font-mono: JetBrains Mono, monospace;
  --shadow-color: #000000;
  --shadow-opacity: 0.1;
  --shadow-blur: 4px;
  --shadow-spread: 0px;
  --shadow-offset-x: 0px;
  --shadow-offset-y: 2px;
  --letter-spacing: 0rem;
  --spacing: 0.25rem;
  --shadow-2xs: 0px 2px 4px 0px hsl(0 0% 0% / 0.05);
  --shadow-xs: 0px 2px 4px 0px hsl(0 0% 0% / 0.05);
  --shadow-sm: 0px 2px 4px 0px hsl(0 0% 0% / 0.10), 0px 1px 2px -1px hsl(0 0% 0% / 0.10);
  --shadow: 0px 2px 4px 0px hsl(0 0% 0% / 0.10), 0px 1px 2px -1px hsl(0 0% 0% / 0.10);
  --shadow-md: 0px 2px 4px 0px hsl(0 0% 0% / 0.10), 0px 2px 4px -1px hsl(0 0% 0% / 0.10);
  --shadow-lg: 0px 2px 4px 0px hsl(0 0% 0% / 0.10), 0px 4px 6px -1px hsl(0 0% 0% / 0.10);
  --shadow-xl: 0px 2px 4px 0px hsl(0 0% 0% / 0.10), 0px 8px 10px -1px hsl(0 0% 0% / 0.10);
  --shadow-2xl: 0px 2px 4px 0px hsl(0 0% 0% / 0.25);
  --tracking-normal: 0rem;
  --tracking-tighter: calc(var(--tracking-normal) - 0.05em);
  --tracking-tight: calc(var(--tracking-normal) - 0.025em);
  --tracking-wide: calc(var(--tracking-normal) + 0.025em);
  --tracking-wider: calc(var(--tracking-normal) + 0.05em);
  --tracking-widest: calc(var(--tracking-normal) + 0.1em);
}

:root[data-theme="dark"] {
  --background: oklch(0.2101 0.0318 264.6645);
  --foreground: oklch(0.9846 0.0017 247.8389);
  --card: oklch(0.2781 0.0296 256.8480);
  --card-foreground: oklch(0.9846 0.0017 247.8389);
  --popover: oklch(0.2781 0.0296 256.8480);
  --popover-foreground: oklch(0.9846 0.0017 247.8389);
  --primary: oklch(0.8493 0.2073 128.8497);
  --primary-foreground: oklch(0.2795 0.0368 260.0310);
  --secondary: oklch(0.3729 0.0306 259.7328);
  --secondary-foreground: oklch(0.9846 0.0017 247.8389);
  --muted: oklch(0.3729 0.0306 259.7328);
  --muted-foreground: oklch(0.7137 0.0192 261.3246);
  --accent: oklch(0.3729 0.0306 259.7328);
  --accent-foreground: oklch(0.9846 0.0017 247.8389);
  --destructive: oklch(0.6368 0.2078 25.3313);
  --destructive-foreground: oklch(0.9846 0.0017 247.8389);
  --border: oklch(0.3729 0.0306 259.7328);
  --input: oklch(0.3729 0.0306 259.7328);
  --ring: oklch(0.8493 0.2073 128.8497);
  --chart-1: oklch(0.7681 0.2044 130.8498);
  --chart-2: oklch(0.8493 0.2073 128.8497);
  --chart-3: oklch(0.8972 0.1786 126.6652);
  --chart-4: oklch(0.9382 0.1217 124.3211);
  --chart-5: oklch(0.9669 0.0659 122.3278);
  --radius: 0.5rem;
  --sidebar: oklch(0.2101 0.0318 264.6645);
  --sidebar-foreground: oklch(0.9846 0.0017 247.8389);
  --sidebar-primary: oklch(0.8493 0.2073 128.8497);
  --sidebar-primary-foreground: oklch(0.2795 0.0368 260.0310);
  --sidebar-accent: oklch(0.3729 0.0306 259.7328);
  --sidebar-accent-foreground: oklch(0.9846 0.0017 247.8389);
  --sidebar-border: oklch(0.3729 0.0306 259.7328);
  --sidebar-ring: oklch(0.8493 0.2073 128.8497);
  --font-sans: Inter, sans-serif;
  --font-serif: Georgia, serif;
  --font-mono: JetBrains Mono, monospace;
  --shadow-color: #000000;
  --shadow-opacity: 0.1;
  --shadow-blur: 4px;
  --shadow-spread: 0px;
  --shadow-offset-x: 0px;
  --shadow-offset-y: 2px;
  --letter-spacing: 0rem;
  --spacing: 0.25rem;
  --shadow-2xs: 0px 2px 4px 0px hsl(0 0% 0% / 0.05);
  --shadow-xs: 0px 2px 4px 0px hsl(0 0% 0% / 0.05);
  --shadow-sm: 0px 2px 4px 0px hsl(0 0% 0% / 0.10), 0px 1px 2px -1px hsl(0 0% 0% / 0.10);
  --shadow: 0px 2px 4px 0px hsl(0 0% 0% / 0.10), 0px 1px 2px -1px hsl(0 0% 0% / 0.10);
  --shadow-md: 0px 2px 4px 0px hsl(0 0% 0% / 0.10), 0px 2px 4px -1px hsl(0 0% 0% / 0.10);
  --shadow-lg: 0px 2px 4px 0px hsl(0 0% 0% / 0.10), 0px 4px 6px -1px hsl(0 0% 0% / 0.10);
  --shadow-xl: 0px 2px 4px 0px hsl(0 0% 0% / 0.10), 0px 8px 10px -1px hsl(0 0% 0% / 0.10);
  --shadow-2xl: 0px 2px 4px 0px hsl(0 0% 0% / 0.25);
}

html { font-family: var(--font-sans); color: var(--foreground); background: var(--background); letter-spacing: var(--tracking-normal); }
```

- Employez les jetons par `var(--…)` : jamais une couleur écrite en dur (`#…`, `rgb(…)`) pour le texte, son fond, un filet ou une barre. Une nuance : `color-mix(in srgb, var(--…) 22%, transparent)`.
- Texte et fond : seulement les couples que conseille le mode d'emploi ci-dessous (contraste de 4,5:1 au moins). Aucun texte posé sur un dégradé.
- Ne redéfinissez jamais un jeton du Pack (`:root{--color-…:…}`) : votre valeur remplacerait la marque dans les deux thèmes. Vos propres variables prennent un autre nom (`--v`, `--part`).

Polices chargées par le cadre, selon le thème choisi (seules ces familles existent, avec celles du système ; les piles `--font-*` de chaque thème les nomment) :

- Lime : aucune, celles du système
- Easylab : « Schibsted Grotesk », graisses 400 900, style normal
- Sunset Horizon : aucune, celles du système

Images, à citer par `<img src="pack:<nom>" alt="…">` (le cadre recopie l'image entière à chaque citation, 1 048 576 octets au plus pour toute la page, `pack-images-too-heavy` au-delà) :

- `pack:fiole-contour` : svg, 509 octets, 2 060 citations au plus si elle est seule citée
- `pack:fiole` : svg, 101 517 octets, 10 citations au plus si elle est seule citée
- `pack:logo` : svg, 120 127 octets, 8 citations au plus si elle est seule citée

Ce sont les seules images. Une image du Pack porte la marque du client : posez-la seulement sur une page écrite au nom de ce client, jamais sur un document au nom d'une autre société, réelle ou fictive (lettre, devis, fiche d'un fournisseur). Toute autre illustration (produit, schéma, pictogramme) se dessine en `<svg>` dans la page.

### Mode d'emploi du Pack (usage.md)

```markdown
### Design Easylab

Le design system d'Easylab AI, en trois thèmes : `easylab` (la charte de la marque, police Schibsted Grotesk), `lime` et `sunset-horizon`. Le lecteur choisit le thème dans l'en-tête du Panneau : une page n'en suppose aucun.
Tous les thèmes parlent le même vocabulaire, celui de shadcn. Le Plugin fournit les jetons du thème choisi : une page les emploie par `var(--…)` et n'écrit aucune couleur en dur, sauf le panneau blanc fixe d'une image du Pack (plus bas).
Le corps de la page est déjà habillé : police `--font-sans`, texte `--foreground`, fond `--background`, interlettrage `--tracking-normal`.

#### Les jetons et leur rôle

- `--background` : fond de la page. `--foreground` : texte principal. `--muted-foreground` : texte secondaire, méta.
- `--card` : cartes et panneaux. `--muted`, `--secondary` : surfaces discrètes. `--popover` : surface flottante, rarement utile dans une page sans script.
- Surface sans texte ou surface qui porte du texte : une surface qui ne porte aucun texte (barre, rail d'une jauge, piste d'un graphique) prend `--muted` ; une surface qui porte du texte (carte, encart, ligne de tableau) prend `--card`.
- `--primary` : l'accent du thème, pour les marques seulement (filet, barre, jauge, puce, anneau). Jamais de texte de cette couleur, jamais de texte posé dessus : il tombe sous 3:1 dans au moins un thème.
- `--accent`, `--destructive` : mise en avant et danger, chacun avec son `-foreground` ; seulement si le couple est conseillé plus bas.
- `--border`, `--input`, `--ring` : filets, contours, anneau de `:focus-visible`.
- `--chart-1` à `--chart-5` : séries de graphique. Jamais de texte posé dessus, jamais de texte de cette couleur.
- `--sidebar`, `--sidebar-foreground`, `--sidebar-accent`, `--sidebar-accent-foreground`, `--sidebar-border` : une bande ou une colonne contrastée, avec ses propres couples.
- `--font-sans`, `--font-serif`, `--font-mono` : piles de polices.
- `--radius` : rayon des cartes ; `calc(var(--radius) - 4px)` pour un petit élément.
- `--shadow-sm`, `--shadow`, `--shadow-md`, `--shadow-lg` : ombres prêtes à poser par `box-shadow`.
- `--tracking-normal`, `--tracking-tight`, `--tracking-wide`, `--tracking-widest` (et leurs voisins) : interlettrage ; `--tracking-tight` pour un grand titre.
- `--spacing` : le pas d'espacement ; `calc(var(--spacing) * 4)` pour quatre pas.

#### Thème clair et thème sombre

Le cadre pose `data-theme="light"` ou `data-theme="dark"` sur `<html>`, dans chaque thème. Une page qui n'emploie que les jetons suit le thème et le mode d'elle-même.

#### Les images

- `<img src="pack:logo" alt="Easylab AI">` : le logo officiel, fiole et logotype.
- `<img src="pack:fiole" alt="">` : la fiole seule, cristal en dégradé.
- `<img src="pack:fiole-contour" alt="">` : la fiole en contour, une seule couleur.

Règle du logo, dans tous les thèmes : le logo et les deux fioles se posent sur un panneau blanc fixe, qui ne porte que l'image, par exemple `<span class="logo"><img src="pack:logo" alt="Easylab AI"></span>` avec `.logo{display:block;padding:8px 12px;border-radius:6px;background:#ffffff}`. C'est la seule couleur écrite en dur d'une page : aucun texte dessus. Sur un fond qui suit le thème, le logo disparaît dans un thème ou un mode sombre. Il n'est jamais recoloré, déformé, incliné ni redessiné, et ne reçoit ni ombre ni contour.

#### Interdits

- Aucune couleur écrite en dur hors du panneau blanc d'une image.
- Aucun texte en `--primary`, `--chart-*` ou `--sidebar-primary`, ni posé dessus.
- Aucun couple texte et fond hors de la liste des conseillés ci-dessous.

#### Couples texte et fond, mesurés dans tous les thèmes

Partie écrite par `scripts/libre-design-from-tweakcn.mjs`, refaite à chaque thème ajouté : ne pas la retoucher. Contraste WCAG calculé depuis les valeurs des jetons, dans chaque thème (Lime, Easylab, Sunset Horizon), clair et sombre ; chaque couple porte son pire chiffre et l'endroit où il tombe. Le lecteur choisit le thème : seul un couple qui tient partout est conseillé. Seuils : 4,5:1 pour le texte courant, 3:1 pour le grand texte (24 px, ou 19 px en gras, au moins).

##### Conseillés (4,5:1 au moins partout)

- texte `--card-foreground` sur `--card` : pire 10,75:1 (Sunset Horizon, sombre)
- texte `--popover-foreground` sur `--popover` : pire 10,75:1 (Sunset Horizon, sombre)
- texte `--accent-foreground` sur `--accent` : pire 5,77:1 (Easylab, sombre)
- texte `--sidebar-foreground` sur `--sidebar` : pire 10,85:1 (Sunset Horizon, clair)
- texte `--sidebar-accent-foreground` sur `--sidebar-accent` : pire 6,90:1 (Sunset Horizon, clair)
- texte `--foreground` sur `--background` : pire 11,54:1 (Sunset Horizon, clair)
- texte `--foreground` sur `--card` : pire 10,75:1 (Sunset Horizon, sombre)
- texte `--foreground` sur `--muted` : pire 9,86:1 (Lime, sombre)
- texte `--muted-foreground` sur `--background` : pire 4,59:1 (Sunset Horizon, clair)
- texte `--muted-foreground` sur `--card` : pire 4,79:1 (Sunset Horizon, clair)

##### Grand texte seulement (3:1 au moins partout, sous 4,5:1 quelque part)

- texte `--secondary-foreground` sur `--secondary` : pire 4,38:1 (Sunset Horizon, clair)
- texte `--muted-foreground` sur `--muted` : pire 4,06:1 (Lime, sombre)
- texte `--destructive-foreground` sur `--destructive` : pire 3,60:1 (Lime, sombre)

##### À éviter pour du texte (sous 3:1 quelque part)

- texte `--primary-foreground` sur `--primary` : pire 1,97:1 (Lime, clair)
- texte `--sidebar-primary-foreground` sur `--sidebar-primary` : pire 1,97:1 (Lime, clair)
- texte `--primary` sur `--background` : pire 1,97:1 (Lime, clair)
- texte `--primary` sur `--card` : pire 1,97:1 (Lime, clair)

Un couple à éviter sert encore : la couleur en filet, barre, puce ou fond sans texte. Un couple absent de ces listes n'a pas été mesuré : ne l'employez pas pour du texte.

##### Les pages d'exemple

Elles posent du texte sur ces fonds seulement, tous à 4,5:1 au moins dans chaque thème, clair et sombre (sinon l'ajout d'un thème est refusé) : `--sidebar-foreground` sur `--sidebar`, `--muted-foreground` sur `--background`, `--foreground` sur `--background`, `--foreground` sur `--card`, `--foreground` sur `--muted`, `--muted-foreground` sur `--card`.

Éléments non textuels (jauges, barres, filets, puces) contre leur fond : 3:1 conseillé (WCAG 1.4.11). Sous 3:1 quelque part ; la valeur reste écrite à côté de chaque barre et jauge :

- `--primary` sur `--background` : pire 1,97:1 (Lime, clair)
- `--border` sur `--background` : pire 1,19:1 (Sunset Horizon, clair)
- `--primary` sur `--card` : pire 1,97:1 (Lime, clair)
- `--ring` sur `--card` : pire 1,97:1 (Lime, clair)
- `--sidebar-border` sur `--sidebar` : pire 1,12:1 (Sunset Horizon, clair)
- `--ring` sur `--background` : pire 1,97:1 (Lime, clair)
- `--border` sur `--card` : pire 1,18:1 (Sunset Horizon, sombre)
- `--primary` sur `--border` : pire 1,59:1 (Lime, clair)
```

## Liens de ce Pack

Liens : `<a href="https://…">` vers tout site, adresse en `https://` minuscules (jamais `http://`, `mailto:` ni chemin relatif), nom de site en lettres ASCII avec au moins un point, ni adresse IP, ni nom international (accents, `xn--`), ni `localhost`. Un lien `#id` vers un endroit de la page est toujours permis.

## 3 pages d'exemple, acceptées par le contrôle de ce Pack

Inspirez-vous de leur technique, pas de leur plan : chaque demande a sa propre mise en page.

### `annonce.libre`

```text
@id annonce-clotures
@titre Nouveau : Max prépare vos clôtures
@v 1
---
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Max prépare vos clôtures mensuelles</title>
<style>
*,*::before,*::after{box-sizing:border-box}
body{margin:0;container-type:inline-size}
h1,h2,p,ul,figure{margin:0}
article{max-width:64ch;margin:0 auto;padding:clamp(28px,8cqw,64px) clamp(20px,6cqw,40px) clamp(32px,8cqw,56px)}

/* Surtitre et date : méta en --muted-foreground, pastille sur --sidebar */
.kicker{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;font-family:var(--font-mono);font-size:12px;letter-spacing:var(--tracking-widest);text-transform:uppercase;color:var(--muted-foreground)}
.kicker b{font-weight:600;padding:4px 10px;border-radius:999px;background:var(--sidebar);color:var(--sidebar-foreground)}

h1{margin-top:18px;font-weight:850;font-size:clamp(38px,10cqw,72px);letter-spacing:-0.035em;line-height:0.94;text-wrap:balance}
.lead{margin-top:22px;font-size:clamp(19px,4.4cqw,22px);line-height:1.45;color:var(--muted-foreground)}
.text{margin-top:28px;display:grid;gap:16px;font-size:18px;line-height:1.55}
h2{margin-top:12px;font-size:clamp(22px,5.5cqw,28px);font-weight:800;letter-spacing:var(--tracking-tight);line-height:1.1}

/* Liste à puces : losanges --primary */
.points{list-style:none;padding:0;display:grid;gap:12px}
.points li{padding-left:22px;position:relative}
.points li::before{content:"";position:absolute;left:0;top:.55em;width:10px;height:10px;border-radius:2px;background:var(--primary);transform:rotate(45deg)}

/* Encart : carte du thème, filet --primary ; la fiole sur son panneau blanc fixe, seule couleur écrite en dur */
.encart{position:relative;overflow:hidden;margin-top:34px;display:grid;grid-template-columns:1fr;gap:16px;align-items:center;padding:28px 22px 22px;border-radius:var(--radius);background:var(--card);border:1px solid var(--border)}
.encart::before{content:"";position:absolute;left:0;right:0;top:0;height:6px;background:var(--primary)}
@container (min-width:560px){.encart{grid-template-columns:auto 1fr}}
.encart .fiole{display:block;width:max-content;padding:10px;border-radius:calc(var(--radius) - 4px);background:#ffffff}
.encart img{width:48px;height:auto;display:block}
.encart p{font-size:16px;line-height:1.5}
.encart strong{display:block;font-size:20px;letter-spacing:-.01em;margin-bottom:4px}
.encart a{color:var(--foreground);font-weight:700;text-underline-offset:3px;text-decoration-color:var(--primary);text-decoration-thickness:2px}
.encart a:focus-visible{outline:2px solid var(--ring);outline-offset:3px}

.sign{margin-top:36px;padding-top:18px;border-top:1px solid var(--border);display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:15px;color:var(--muted-foreground)}
.sign b{color:var(--foreground);font-weight:700}
</style>
</head>
<body>
<article>
  <p class="kicker"><b>Nouveau</b><time datetime="2026-12-09">9 décembre 2026</time><span>Lecture : 2 min</span></p>
  <h1>Max prépare désormais vos clôtures mensuelles.</h1>
  <p class="lead">Dès janvier, l'agent réunit les pièces, rapproche les comptes et vous remet un dossier prêt à revoir, trois jours plus tôt qu'aujourd'hui.</p>

  <div class="text">
    <p>Jusqu'ici, la clôture demandait deux jours de collecte avant le premier contrôle. Max s'en charge maintenant seul, à partir du premier jour ouvré du mois.</p>
    <h2>Ce qui change pour vous</h2>
    <ul class="points">
      <li>Les pièces manquantes sont réclamées automatiquement, avec relance au troisième jour.</li>
      <li>Chaque écart de plus de 50 € vous est soumis avant toute écriture.</li>
      <li>Le dossier final arrive dans votre salon, avec le journal scellé de chaque action.</li>
    </ul>
    <p>Rien ne change dans vos outils : Max travaille dans ceux que vous utilisez déjà, et vous gardez la main sur chaque décision.</p>
  </div>

  <aside class="encart">
    <span class="fiole"><img src="pack:fiole" alt=""></span>
    <p><strong>Une démonstration de 20 minutes&nbsp;?</strong>Nous vous montrons une clôture réelle, sur des données d'essai. <a href="https://exemple.test/demonstration">Choisir un créneau</a></p>
  </aside>

  <p class="sign"><span><b>L'équipe Easylab AI</b></span><span>Questions : répondez dans ce salon</span></p>
</article>
</body>
</html>
```

### `rapport.libre`

```text
@id rapport-semaine
@titre Point de la semaine
@v 1
---
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Point de la semaine</title>
<style>
*,*::before,*::after{box-sizing:border-box}
html{font-size:16px;line-height:1.55;-webkit-font-smoothing:antialiased}
body{margin:0;container-type:inline-size}
h1,h2,h3,p,ol,ul,dl,dd,figure{margin:0}
ol,ul{padding:0;list-style:none}
.wrap{padding:0 clamp(20px,6cqw,44px)}
/* Texte : --foreground (hérité), --muted-foreground pour la méta ; --primary ne sert qu'aux marques (filets, barres). */
.mono{font-family:var(--font-mono);font-size:12px;letter-spacing:var(--tracking-widest);text-transform:uppercase}

/* En-tête */
.top{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-top:22px;padding-bottom:22px;border-bottom:1px solid var(--border)}
/* Le logo ne change jamais de couleur : il se pose sur un panneau blanc fixe, seule couleur écrite en dur, dans tous les thèmes. */
.top .logo{display:block;padding:8px 12px;border-radius:6px;background:#ffffff}
.top img{height:30px;width:auto;display:block}
.top .mono{color:var(--muted-foreground)}

/* Affiche */
.hero{padding-top:clamp(36px,9cqw,72px);padding-bottom:clamp(36px,9cqw,64px)}
.hero .mono{color:var(--muted-foreground)}
.hero h1{margin-top:14px;font-weight:850;letter-spacing:-0.035em;line-height:0.94;font-size:clamp(44px,12cqw,96px);text-wrap:balance}
.hero h1 b{font-weight:inherit;display:block;font-size:1.62em;line-height:.86;letter-spacing:-.05em;font-variant-numeric:tabular-nums}
.hero p{margin-top:22px;max-width:34ch;font-size:19px;color:var(--muted-foreground)}
.rule{height:6px;border-radius:3px;background:var(--primary);transform-origin:left;animation:grow .9s cubic-bezier(.2,.7,.1,1) both}
@keyframes grow{from{transform:scaleX(0)}}

/* Chiffres */
.figures{display:grid;grid-template-columns:1fr;border-top:1px solid var(--foreground)}
.figures>div{display:grid;grid-template-columns:1fr auto;align-items:baseline;gap:12px;padding:18px 0;border-bottom:1px solid var(--border)}
.figures dt{font-size:16px;color:var(--muted-foreground)}
.figures dd{font-weight:850;font-size:clamp(34px,9cqw,52px);letter-spacing:var(--tracking-tight);line-height:1;font-variant-numeric:tabular-nums}
.figures small{grid-column:1/-1;font-size:14px;color:var(--muted-foreground)}
.figures small i{font-style:normal;font-weight:700;color:var(--foreground)}
@container (min-width:620px){
  .figures{grid-template-columns:repeat(3,1fr);column-gap:28px}
  .figures>div{grid-template-columns:1fr;border-bottom:0}
  .figures dd{order:-1}
}

section.wrap{padding-top:clamp(40px,9cqw,72px)}
h2{font-weight:850;font-size:clamp(26px,7cqw,40px);letter-spacing:var(--tracking-tight);line-height:1;text-wrap:balance}
h2+p{margin-top:10px;color:var(--muted-foreground);max-width:46ch}

/* Graphique en barres, CSS seul */
.chart{margin-top:26px;display:grid;grid-template-columns:repeat(5,1fr);gap:clamp(8px,2.5cqw,18px);align-items:end;height:220px;border-bottom:1px solid var(--foreground)}
/* La barre est le ::before du jour : le chiffre, au-dessus, se lit sur le fond de la page. */
.chart li{position:relative;height:calc(var(--v)*1%);transform-origin:bottom;animation:rise .7s cubic-bezier(.2,.7,.1,1) both;animation-delay:calc(var(--i)*70ms)}
.chart li::before{content:"";position:absolute;inset:0;border-radius:6px 6px 0 0;background:var(--border)}
.chart li.max::before{background:var(--primary)}
.chart li span{position:absolute;left:0;right:0;top:-26px;text-align:center;font-weight:700;font-size:15px;font-variant-numeric:tabular-nums}
@keyframes rise{from{transform:scaleY(0)}}
.days{display:grid;grid-template-columns:repeat(5,1fr);gap:clamp(8px,2.5cqw,18px);margin-top:8px;text-align:center;color:var(--muted-foreground)}

/* Bande sombre */
.band{margin-top:clamp(40px,9cqw,72px);padding-top:clamp(36px,8cqw,60px);padding-bottom:clamp(36px,8cqw,60px);background:var(--sidebar);color:var(--sidebar-foreground)}
.band .mono{color:var(--sidebar-foreground)}
.band h2{margin-top:12px}
.band h2+p{color:var(--sidebar-foreground)}
.todo{margin-top:24px;counter-reset:n}
.todo li{counter-increment:n;display:grid;grid-template-columns:auto 1fr auto;gap:14px;align-items:baseline;padding:16px 0;border-top:1px solid var(--sidebar-border)}
.todo li::before{content:counter(n,decimal-leading-zero);font-family:var(--font-mono);font-size:13px;color:var(--sidebar-foreground)}
.todo strong{display:block;font-weight:700;font-size:18px;line-height:1.3}
.todo span{display:block;font-size:15px;color:var(--sidebar-foreground)}
.todo em{font-style:normal;font-family:var(--font-mono);font-size:12px;letter-spacing:.04em;padding:5px 9px;border-radius:999px;border:1px solid var(--sidebar-foreground);color:var(--sidebar-foreground);white-space:nowrap}

/* Journal scellé, dépliable sans script */
.log{margin-top:22px;border-top:1px solid var(--foreground)}
details{border-bottom:1px solid var(--border)}
summary{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:14px;align-items:baseline;padding:16px 0;cursor:pointer;list-style:none}
summary::-webkit-details-marker{display:none}
summary time{font-family:var(--font-mono);font-size:13px;color:var(--muted-foreground);font-variant-numeric:tabular-nums}
summary b{font-weight:600;font-size:17px;line-height:1.35;overflow-wrap:anywhere}
summary::after{content:"+";font-weight:400;font-size:24px;line-height:1;color:var(--foreground)}
details[open] summary::after{content:"−"}
summary:hover b{text-decoration:underline;text-decoration-color:var(--primary);text-decoration-thickness:2px;text-underline-offset:3px}
summary:focus-visible{outline:2px solid var(--ring);outline-offset:4px;border-radius:6px}
details p{padding:0 0 12px;color:var(--muted-foreground);max-width:52ch}
details code{display:block;margin-bottom:18px;padding:12px 14px;border-radius:6px;background:var(--muted);font-family:var(--font-mono);font-size:13px;line-height:1.6;overflow-wrap:anywhere}

footer.wrap{margin-top:clamp(40px,9cqw,72px);padding-top:20px;padding-bottom:32px;border-top:1px solid var(--border);display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;color:var(--muted-foreground);font-size:14px}

@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
</head>
<body>
<header class="wrap top">
  <span class="logo"><img src="pack:logo" alt="Easylab AI"></span>
  <span class="mono">Semaine 50</span>
</header>

<main>
  <div class="wrap hero">
    <p class="mono">Point de la semaine · agent Max</p>
    <h1><b>1 284</b> actions faites, toutes scellées.</h1>
    <p>Max a traité, relancé et rapproché. Vos équipes gardent la main : trois décisions les attendent.</p>
  </div>
  <div class="wrap"><div class="rule"></div></div>

  <div class="wrap">
    <dl class="figures">
      <div><dt>Heures rendues aux équipes</dt><dd>37 h</dd><small><i>+ 6 h</i> par rapport à la semaine 48</small></div>
      <div><dt>Dossiers bouclés sans aide</dt><dd>94 %</dd><small><i>+ 2 points</i> en une semaine</small></div>
      <div><dt>Décisions à valider</dt><dd>3</dd><small>la plus ancienne date de mardi</small></div>
    </dl>
  </div>

  <section class="wrap">
    <h2>Mercredi, le jour le plus chargé</h2>
    <p>Nombre d'actions par jour. La clôture mensuelle explique le pic du milieu de semaine.</p>
    <ol class="chart" role="img" aria-label="Actions par jour : lundi 212, mardi 259, mercredi 336, jeudi 241, vendredi 236">
      <li style="--v:58;--i:0"><span>212</span></li>
      <li style="--v:71;--i:1"><span>259</span></li>
      <li class="max" style="--v:92;--i:2"><span>336</span></li>
      <li style="--v:66;--i:3"><span>241</span></li>
      <li style="--v:65;--i:4"><span>236</span></li>
    </ol>
    <div class="days mono" aria-hidden="true"><span>Lun</span><span>Mar</span><span>Mer</span><span>Jeu</span><span>Ven</span></div>
  </section>

  <div class="wrap band">
    <p class="mono">Vous gardez la main</p>
    <h2>Trois décisions vous attendent</h2>
    <p>Max s'arrête dès qu'un montant ou un écart dépasse la règle fixée.</p>
    <ol class="todo">
      <li><div><strong>Relance d'une facture de 18 400 €</strong><span>Troisième relance : le ton change, votre accord est requis.</span></div><em>depuis mardi</em></li>
      <li><div><strong>Écart de rapprochement de 212,40 €</strong><span>Deux écritures possibles, Max propose la plus probable.</span></div><em>depuis jeudi</em></li>
      <li><div><strong>Nouveau fournisseur à créer</strong><span>Les pièces sont complètes, il manque la validation.</span></div><em>depuis hier</em></li>
    </ol>
  </div>

  <section class="wrap">
    <h2>Le journal, action par action</h2>
    <p>Chaque ligne est horodatée, scellée et chaînée à la précédente. Dépliez pour voir le sceau.</p>
    <div class="log">
      <details open>
        <summary><time>ven. 16:42</time><b>Rapprochement bancaire de novembre terminé</b></summary>
        <p>412 écritures rapprochées, une seule mise de côté pour décision.</p>
        <code>sceau 9f3a…c21e · chaîné à 77b0…04ad</code>
      </details>
      <details>
        <summary><time>jeu. 09:15</time><b>48 relances clients envoyées</b></summary>
        <p>Modèle validé le mois dernier. Aucune relance au-dessus du seuil n'est partie seule.</p>
        <code>sceau 77b0…04ad · chaîné à 1d5e…9b73</code>
      </details>
      <details>
        <summary><time>mer. 14:03</time><b>Clôture mensuelle préparée</b></summary>
        <p>Les pièces sont réunies et classées. Le dossier attend la revue de l'équipe.</p>
        <code>sceau 1d5e…9b73 · chaîné à c4a8…30f1</code>
      </details>
    </div>
  </section>
</main>

<footer class="wrap">
  <span>Données de démonstration</span>
  <span>Page écrite en HTML et CSS libres, sans script</span>
</footer>
</body>
</html>
```

### `tableau-de-bord.libre`

```text
@id tableau-de-bord-agents
@titre Tableau de bord des agents, décembre
@v 1
---
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Tableau de bord des agents</title>
<style>
*,*::before,*::after{box-sizing:border-box}
body{margin:0;container-type:inline-size}
h1,h2,p,dl,dd,figure{margin:0}
.board{padding:clamp(18px,5cqw,36px);display:grid;gap:clamp(14px,3cqw,22px)}
/* Texte : --foreground (hérité), --muted-foreground pour la méta, sur --background ou --card ; --primary ne sert qu'aux marques. */
.tag{font-family:var(--font-mono);font-size:12px;letter-spacing:var(--tracking-widest);text-transform:uppercase;color:var(--muted-foreground)}

/* Bandeau : titre et période, un filet --primary dessous */
.head{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:12px;padding-bottom:clamp(12px,3cqw,18px);border-bottom:3px solid var(--primary)}
.head h1{margin-top:6px;font-weight:850;font-size:clamp(30px,8cqw,48px);letter-spacing:var(--tracking-tight);line-height:1}
.period{font-family:var(--font-mono);font-size:13px;padding:6px 12px;border-radius:999px;border:1px solid var(--border);background:var(--card)}

/* Tuiles de chiffres : une colonne, puis deux, puis quatre */
.kpis{display:grid;grid-template-columns:1fr;gap:12px}
@container (min-width:520px){.kpis{grid-template-columns:repeat(2,1fr)}}
@container (min-width:780px){.kpis{grid-template-columns:repeat(4,1fr)}}
.kpi{padding:16px 18px;border-radius:var(--radius);background:var(--card);border:1px solid var(--border);display:grid;gap:6px}
.kpi dt{font-size:14px;color:var(--muted-foreground)}
.kpi dd{font-weight:850;font-size:clamp(30px,7cqw,40px);letter-spacing:var(--tracking-tight);line-height:1;font-variant-numeric:tabular-nums}
.kpi .bar{height:6px;border-radius:3px;background:var(--border);overflow:hidden}
.kpi .bar i{display:block;height:100%;width:calc(var(--p)*1%);background:var(--primary);border-radius:3px}
.kpi small{font-size:13px;color:var(--muted-foreground)}
.kpi small b{color:var(--foreground);font-weight:700}

/* Deux panneaux côte à côte sur large écran */
.split{display:grid;grid-template-columns:1fr;gap:clamp(14px,3cqw,22px)}
@container (min-width:720px){.split{grid-template-columns:1.6fr 1fr}}
.card{padding:18px;border-radius:var(--radius);background:var(--card);border:1px solid var(--border)}
.card h2{font-size:19px;font-weight:700;letter-spacing:var(--tracking-tight);margin-bottom:12px}

/* Tableau des agents */
table{width:100%;border-collapse:collapse;font-size:15px}
th{text-align:left;font-weight:600;font-size:12px;letter-spacing:var(--tracking-wide);text-transform:uppercase;color:var(--muted-foreground);padding:0 8px 8px 0;border-bottom:1px solid var(--foreground)}
td{padding:10px 8px 10px 0;border-bottom:1px solid var(--border);font-variant-numeric:tabular-nums}
td.num,th.num{text-align:right}
.state{display:inline-flex;align-items:center;gap:6px;font-size:13px}
.state::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--primary)}
.state.pause::before{background:transparent;border:2px solid var(--muted-foreground)}

/* Anneau de réussite en SVG : piste --border, arc --primary, chiffre écrit au centre */
.ring{display:grid;justify-items:center;gap:10px;text-align:center}
.ring svg{width:min(180px,60%);height:auto;display:block}
.ring .track{stroke:var(--border)}
.ring .arc{stroke:var(--primary)}
.ring .value{font-weight:850;font-size:26px;fill:var(--foreground)}
.ring p{font-size:14px;color:var(--muted-foreground);max-width:28ch}
.ring a{color:var(--foreground);text-underline-offset:3px;text-decoration-color:var(--primary);text-decoration-thickness:2px}
.ring a:focus-visible{outline:2px solid var(--ring);outline-offset:3px}
</style>
</head>
<body>
<main class="board">
  <header class="head">
    <div>
      <p class="tag">Easylab AI · tableau de bord</p>
      <h1>Vos agents en décembre</h1>
    </div>
    <span class="period">du 1er au 9 déc.</span>
  </header>

  <dl class="kpis">
    <div class="kpi"><dt>Actions faites</dt><dd>2 418</dd><div class="bar" style="--p:81"><i></i></div><small><b>81 %</b> de l'objectif du mois</small></div>
    <div class="kpi"><dt>Heures rendues</dt><dd>64 h</dd><div class="bar" style="--p:64"><i></i></div><small><b>+ 9 h</b> sur novembre</small></div>
    <div class="kpi"><dt>Sans aide humaine</dt><dd>93 %</dd><div class="bar" style="--p:93"><i></i></div><small>seuil fixé : 90 %</small></div>
    <div class="kpi"><dt>Décisions en attente</dt><dd>5</dd><div class="bar" style="--p:25"><i></i></div><small>la plus ancienne : lundi</small></div>
  </dl>

  <div class="split">
    <section class="card" aria-labelledby="agents">
      <h2 id="agents">Les agents, un par un</h2>
      <table>
        <thead><tr><th>Agent</th><th>État</th><th class="num">Actions</th><th class="num">Écarts</th></tr></thead>
        <tbody>
          <tr><td>Max · comptabilité</td><td><span class="state">actif</span></td><td class="num">1 284</td><td class="num">3</td></tr>
          <tr><td>Léa · relances</td><td><span class="state">actif</span></td><td class="num">702</td><td class="num">1</td></tr>
          <tr><td>Noé · achats</td><td><span class="state">actif</span></td><td class="num">389</td><td class="num">1</td></tr>
          <tr><td>Iris · paie</td><td><span class="state pause">en pause</span></td><td class="num">43</td><td class="num">0</td></tr>
        </tbody>
      </table>
    </section>

    <figure class="card ring">
      <svg viewBox="0 0 120 120" role="img" aria-label="93 % des dossiers bouclés sans aide">
        <circle class="track" cx="60" cy="60" r="50" fill="none" stroke-width="12"/>
        <circle class="arc" cx="60" cy="60" r="50" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="292 314" transform="rotate(-90 60 60)"/>
        <text class="value" x="60" y="69" text-anchor="middle">93 %</text>
      </svg>
      <p>Dossiers bouclés sans aide. Le détail de chaque action est dans <a href="https://exemple.test/journal">le journal scellé</a>.</p>
    </figure>
  </div>
</main>
</body>
</html>
```
