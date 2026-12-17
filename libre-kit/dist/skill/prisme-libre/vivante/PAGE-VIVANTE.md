# Écrire une page vivante

Une **page vivante** est une Page libre dont certaines valeurs changent sans la republier. Vous publiez la page une fois, avec `page`. Puis vous envoyez des **Données** avec `donnees` : un petit message qui donne une valeur à chaque **Emplacement** de la page. Le Panneau réécrit la page avec les dernières Données reçues. Tout ce que dit la skill reste vrai ici ; ce guide n'ajoute que les Données.

## Les Emplacements

Un Emplacement est un élément de la page qui porte une **clé**. La valeur écrite dans la page est sa **valeur de départ** : c'est ce que voit le lecteur tant qu'aucune Donnée n'est arrivée, et ce que voit un lecteur resté en version 1.

| Sorte | Écriture | Valeur de départ | Ce que les Données y écrivent |
|---|---|---|---|
| Valeur | `<span data-valeur="clé">40 %</span>` | Le texte de l'élément | Un texte ou un nombre, à la place du texte (écrit comme du texte : `<b>` s'affiche tel quel). |
| Mesure | `<i data-mesure="clé" style="--mesure: 40"></i>` | La propriété `--mesure` de son `style` | Un nombre, en `--mesure` de l'élément. La page s'en sert : `width:calc(var(--mesure, 0) * 1%)`. |
| État | `<strong data-etat-de="clé" data-etat="ok">…</strong>` | L'attribut `data-etat` | Un jeton (`ok`, `alerte`, `en-retard`) ou un booléen, écrit `true` ou `false`, dans `data-etat`. Le CSS de la page colore : `[data-etat="alerte"]{…}`. |

- Clé : une minuscule ou un chiffre, puis minuscules, chiffres ou `-`, 40 caractères au plus, sans accent (`data-key-invalid`). 200 clés distinctes au plus par page, les trois sortes ensemble, clés des lignes répétées comprises (`data-keys-too-many`).
- Une Valeur ne contient que du texte, aucune balise (`data-value-not-text`). Jamais `data-valeur` sur un élément sans texte possible : `br`, `col`, `hr`, `img`, `wbr`, `table`, `thead`, `tbody`, `tfoot`, `tr`, `colgroup`, ni `pre` (même code) ; prenez un `<span>` ou un `<td>`.
- Un État a toujours son état de départ : `data-etat-de` sans `data-etat` valide (`[a-z0-9-]{1,32}`) est refusé (`data-state-missing`).
- Un même élément peut porter une Valeur et un État (l'exemple plus bas). Une clé écrite sur plusieurs Emplacements reçoit la même valeur, qui doit convenir à chacun : une clé à la fois Valeur et Mesure attend un nombre.
- Le Panneau pose l'attribut `data-prisme-modifie` sur les Emplacements que le dernier message a changés : stylez-le dans votre feuille, par exemple `[data-prisme-modifie]{background:color-mix(in oklch, var(--primary) 18%, transparent)}`. Écrivez ce sélecteur, jamais l'attribut lui-même dans une balise (refusé).
- Couleurs : les jetons du Pack (« Design system » de la skill), comme pour toute page.
- Une liste dont le nombre de lignes change s'écrit en lignes répétées (`data-pour`) : voir « Les lignes répétées ».

## Exemple complet

La page, `suivi-chantier.libre` :

```text
@id suivi-chantier
@titre Suivi du chantier
@v 1
---
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Suivi du chantier</title>
<style>
body{margin:0;container-type:inline-size}
main{padding:clamp(20px,6cqw,44px)}
.jauge{height:8px;border-radius:4px;background:var(--muted)}
.jauge i{display:block;height:100%;border-radius:4px;background:var(--primary);width:calc(var(--mesure, 0) * 1%)}
[data-etat="ok"]{color:var(--foreground)}
[data-etat="alerte"]{color:var(--destructive);font-weight:700}
[data-prisme-modifie]{background:color-mix(in oklch, var(--primary) 18%, transparent)}
</style>
</head>
<body>
<main>
<h1>Suivi du chantier</h1>
<p>Avancement : <span data-valeur="avancement-texte">40 %</span></p>
<div class="jauge" aria-hidden="true"><i data-mesure="avancement" style="--mesure: 40"></i></div>
<p>Santé : <strong data-valeur="sante-texte" data-etat-de="sante" data-etat="ok">Tout va bien</strong></p>
<p><a href="#reponse-actualiser">Actualiser</a></p>
</main>
</body>
</html>
```

Le fichier de Données, `donnees.json` : l'objet `data` seul, toutes les clés de la page.

```json
{
  "avancement-texte": "62 %",
  "avancement": 62,
  "sante": "alerte",
  "sante-texte": "Retard sur le lot 2"
}
```

La commande : `prisme-libre-publier donnees --page suivi-chantier.libre --fichier donnees.json --salon <salon> --intro "Point du chantier."`. Le message que le script compose et envoie (il écrit lui-même `id`, l'`@id` de la page, et `at`, l'heure d'envoi en secondes) :

````text
Point du chantier.

```prisme-libre-donnees
{"id":"suivi-chantier","at":1796994000,"data":{"avancement-texte":"62 %","avancement":62,"sante":"alerte","sante-texte":"Retard sur le lot 2"}}
```
````

Le Panneau montre alors « 62 % », la jauge à 62, « Retard sur le lot 2 » en couleur d'alerte, les trois Emplacements surlignés un instant.

## Envoyer des Données

1. **Publier la page** comme toute page : `valider`, puis `page` (avec `--pour` si une personne l'a demandée).
2. **Écrire le fichier** de Données : l'objet `data` seul, `{ "clé": valeur, … }`. Ni `id`, ni `at` : le script les écrit.
3. **Essayer à blanc** : `prisme-libre-publier donnees --page <page> --fichier <données.json> --salon <salon> --intro <texte> --a-blanc`.
4. **Envoyer** : la même commande sans `--a-blanc`.

Les règles :

- **Envoyez toutes les clés à chaque message.** Seul le message le plus récent compte, en entier : une clé absente reprend sa valeur de départ, pas la valeur du message d'avant.
- **`--page` est le fichier publié dans ce salon**, à sa dernière `@v`. Page modifiée (`@v` + 1) : publiez-la d'abord avec `page`, puis envoyez ses Données. Sinon `data-page-unpublished` (3) ; de même pour une page jamais publiée dans ce salon, ou dont la publication est seulement `maybe-sent`. À blanc, la même réponse donne aussi les refus du fichier de Données (code 3) : corrigez le fichier, publiez la page, puis envoyez.
- **Écrivez le salon à l'identique** dans `page`, `donnees` et `reponse` : même texte, caractère pour caractère. Le journal du script ne rapproche que des salons écrits de la même façon.
- **Une page publiée par un autre agent ne reçoit pas vos Données** : le Panneau n'applique que les Données signées par la clé qui a signé la page, et le script refuse une page absente de votre journal (`data-page-unpublished`). Publiez votre propre page.
- **Une nouvelle version de la page repart de ses valeurs de départ** : les Données plus anciennes que la page sont ignorées. Renvoyez des Données après chaque republication si les valeurs ont changé.
- **Toujours une introduction lisible** (`--intro`, mêmes règles que pour `page`) : la conversation, et le lecteur resté en version 1, montrent le bloc de Données brut sous cette phrase. Dites ce qui change : « Point du chantier. », « Chiffres de midi. ».

La sortie est une ligne JSON : `ok`, `kind` (`"donnees"`), `id`, `version`, `sha256`, `chars`, `messageId` (si envoyé : l'identifiant de ces Données), `applied` (le nombre de clés envoyées, 0 si rien n'est parti), `errors`.

## Types et bornes

| Emplacement | Valeur admise |
|---|---|
| Valeur | Un texte de 500 caractères au plus, ou un nombre. |
| Mesure | Un nombre. |
| État | Un jeton `[a-z0-9-]{1,32}`, ou un booléen. |

- Un nombre est fini, de valeur absolue 1 000 000 000 au plus ; il s'écrit arrondi à 4 décimales, avec un point, sans exposant ni mise en forme de langue (`62`, `1450.5`). Pour « 1 450 € » ou « 62 % », envoyez un **texte**.
- Un texte ne contient ni caractère de contrôle, ni retour chariot, ni séparateur de ligne ou de paragraphe (U+2028, U+2029), ni marque invisible (`data-char-forbidden`).
- Ni tableau ni objet comme valeur (`data-wrong-type`), sauf le tableau d'une clé `data-pour`.
- Le message composé tient en 65 536 octets (`message-too-large`) : quelques dizaines de clés courtes passent largement.
- La page, une fois ses valeurs écrites, tient en 60 000 octets comme une page écrite à la main (`data-page-too-large`) : une valeur compte à chacun de ses Emplacements. Une clé citée à des centaines d'endroits prend un texte court.

## Les lignes répétées

Une liste dont le nombre de lignes change (lots, tâches, factures) s'écrit dans un **conteneur** `data-pour="clé"`, par exemple un `tbody`, un `ul`, un `ol` ou une `div`. Les Données donnent à cette clé un **tableau** d'objets, et le Panneau écrit une ligne par objet, dans l'ordre du tableau.

Écrire la page :

- Le conteneur ne contient que des éléments, séparés de blancs au plus : ni texte direct, ni conteneur vide (`content-not-allowed`).
- Son premier élément est le **gabarit** : la ligne copiée pour chaque objet. Dedans, `data-valeur`, `data-mesure` et `data-etat-de` se lisent dans l'objet de la ligne, avec les sortes et les règles des Emplacements. Une clé de ligne vit dans son objet : `avancement` d'une ligne n'est pas `avancement` de la page.
- Écrivez **une ou deux lignes de départ lisibles**, de la forme du gabarit : le lecteur les voit avant les Données, et le lecteur resté en version 1 ne voit qu'elles. Le Panneau les remplace toutes dès qu'un tableau arrive.
- **Prévoyez un `data-si-vide="clé"`** à côté du conteneur (« Aucun lot en cours. ») : le Panneau le montre quand le tableau est vide, et le cache par l'attribut `hidden` sinon. Écrivez-le avec `hidden` tant que vos lignes de départ existent. Jamais sur le conteneur ni autour (`content-not-allowed`) ; sa clé nomme un `data-pour` de la page (`data-empty-unknown`).
- **Dans une ligne : ni lien vers un site, ni Réponse, ni `id`, ni `data-si-vide`** (`content-not-allowed`). Chaque ligne est une copie : un `id` y serait en double, une zone cliquable ne se placerait plus. Une ancre `#id` vers la page reste permise. Liens et Réponses vont hors du conteneur.
- Un seul niveau : pas de `data-pour` dans un `data-pour` (`data-rows-nested`).
- La clé du conteneur ne nomme aucun Emplacement de la page (`data-key-conflict`) : une clé reçoit des lignes ou une valeur, jamais les deux. Elle ne compte pas dans les 200 clés ; les clés des gabarits, si.
- Un gabarit a 32 clés distinctes au plus (`data-row-keys-too-many`), ceux des conteneurs de même clé ensemble.

Écrire les Données :

- La valeur de la clé est un tableau (`data-rows-not-array`) d'objets plats : chaque valeur un texte, un nombre ou un booléen, selon « Types et bornes » (`data-rows-not-flat`).
- **Chaque objet porte chaque clé du gabarit** (`data-rows-missing-key`), et elles seules (`data-key-unknown`). Une clé manquante laisserait sa case vide.
- 200 lignes au plus (`data-rows-too-many`), 32 clés au plus par objet (`data-rows-too-many-keys`), et 5 000 éléments au plus dans la page une fois les lignes copiées (`data-too-many-elements`). La ligne de l'exemple compte 6 éléments (`tr`, trois `td`, la jauge et son `i`) : 200 lignes en font 1 200.
- Une fois les lignes copiées, la page tient aussi les plafonds d'une page écrite à la main (`data-page-too-large`) : 60 000 octets, soit environ 300 octets par ligne à 200 lignes (gabarit et textes compris), et 1 Mio d'images du Pack, chaque `pack:` d'une ligne compté à chaque ligne. Gardez le gabarit court ; une image du Pack va hors du conteneur.
- Tableau vide `[]` : aucune ligne, le `data-si-vide` se montre. Clé absente du message : les lignes de départ reviennent (envoyez toutes les clés).
- Le script nomme une clé de ligne par son chemin : `lots[2].statut` est la clé `statut` de la troisième ligne, rang compté à partir de 0.
- Le Panneau surligne les Emplacements d'une ligne qui diffèrent de la ligne de même rang du message d'avant. Un tableau qu'il ne peut pas dessiner (plafond dépassé) est ignoré : les lignes de départ restent, et la ligne des Données le dit. Le script refuse ce tableau avant l'envoi.

### Exemple : la page du chantier et ses lots

La même page, version 2, avec le tableau des lots, dans un nouveau fichier `suivi-chantier-v2.libre` (la version 1 reste telle quelle) :

```text
@id suivi-chantier
@titre Suivi du chantier
@v 2
---
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Suivi du chantier</title>
<style>
body{margin:0;container-type:inline-size}
main{padding:clamp(20px,6cqw,44px)}
.jauge{height:8px;border-radius:4px;background:var(--muted)}
.jauge i{display:block;height:100%;border-radius:4px;background:var(--primary);width:calc(var(--mesure, 0) * 1%)}
table{width:100%;border-collapse:collapse}
th,td{text-align:left;padding:6px 8px;border-bottom:1px solid var(--border)}
[data-etat="ok"]{color:var(--foreground)}
[data-etat="alerte"]{color:var(--destructive);font-weight:700}
[data-etat="attente"]{color:var(--muted-foreground)}
[data-prisme-modifie]{background:color-mix(in oklch, var(--primary) 18%, transparent)}
</style>
</head>
<body>
<main>
<h1>Suivi du chantier</h1>
<p>Avancement : <span data-valeur="avancement-texte">40 %</span></p>
<div class="jauge" aria-hidden="true"><i data-mesure="avancement" style="--mesure: 40"></i></div>
<p>Santé : <strong data-valeur="sante-texte" data-etat-de="sante" data-etat="ok">Tout va bien</strong></p>
<table>
<thead><tr><th>Lot</th><th>Avancement</th><th>Statut</th></tr></thead>
<tbody data-pour="lots">
<tr><td data-valeur="nom">Lot 1</td>
  <td><div class="jauge"><i data-mesure="avancement" style="--mesure: 100"></i></div></td>
  <td data-valeur="statut-texte" data-etat-de="statut" data-etat="ok">Livré</td></tr>
<tr><td data-valeur="nom">Lot 2</td>
  <td><div class="jauge"><i data-mesure="avancement" style="--mesure: 30"></i></div></td>
  <td data-valeur="statut-texte" data-etat-de="statut" data-etat="ok">En cours</td></tr>
</tbody>
</table>
<p data-si-vide="lots" hidden>Aucun lot en cours.</p>
<p><a href="#reponse-actualiser">Actualiser</a></p>
</main>
</body>
</html>
```

Publiez-la (`page --fichier suivi-chantier-v2.libre`), puis écrivez le fichier de Données : toutes les clés de la page, et `lots` avec ses trois lignes.

```json
{
  "avancement-texte": "62 %",
  "avancement": 62,
  "sante": "alerte",
  "sante-texte": "Retard sur le lot 2",
  "lots": [
    {"nom": "Lot 1", "avancement": 100, "statut-texte": "Livré", "statut": "ok"},
    {"nom": "Lot 2", "avancement": 55, "statut-texte": "Retard de deux jours", "statut": "alerte"},
    {"nom": "Lot 3", "avancement": 0, "statut-texte": "Pas commencé", "statut": "attente"}
  ]
}
```

La commande : `prisme-libre-publier donnees --page suivi-chantier-v2.libre --fichier donnees.json --salon <salon> --intro "Les lots du chantier."`. Le lecteur voit trois lignes au lieu de deux : la deuxième en couleur d'alerte, la troisième en `data-etat="attente"`, et « Aucun lot en cours. » reste caché. Avec `"lots": []`, le tableau se vide et cette phrase apparaît.

## `actualiser` et les Réponses

- Une Réponse `actualiser` à une page vivante appelle un message de Données, rien d'autre : jugez-la avec `reponse` comme toute Réponse, puis, sur `valable`, envoyez des Données à jour avec `donnees`. Pas de nouvelle version de la page.
- `actualiser` ne demande aucune confirmation, même avec `confirmationRequise` à `true` : envoyer des Données n'est pas irréversible. Renvoyez les Données avec `donnees`, rien d'autre.
- Le marqueur d'une Réponse porte en dernier champ l'identifiant des Données que voyait le lecteur (`-` s'il n'en voyait aucune).
- En liaison `message-id` (Buzz), une Réponse sur des Données dépassées (votre journal en a de plus récentes) rend `perimee` : n'agissez pas, dites-le au lecteur.
- En `version-seule` (easycore, l'installation par défaut), les Données ne sont pas jugées : une Réponse donnée sur des Données dépassées rend quand même `valable`, d'où `confirmationRequise` à `true`. La confirmation vaut pour une Réponse de décision (`approuver`, `refuser`…), jamais pour `actualiser` : dans votre demande de confirmation, redites les valeurs actuelles.

## Les refus

Le contrôle de la page (`valider`, `page`, `donnees` ; code 3) :

| Code | Cause | Quoi faire |
|---|---|---|
| `data-key-invalid` | Clé mal écrite. | Minuscules, chiffres, `-`, 40 caractères au plus. |
| `data-state-missing` | `data-etat-de` sans `data-etat` valide. | Ajouter l'état de départ : `data-etat="ok"`. |
| `data-value-not-text` | Une balise dans une Valeur, ou `data-valeur` sur un élément sans texte possible. | Texte seul ; un `<span>` ou un `<td>`. |
| `data-keys-too-many` | Plus de 200 clés distinctes. | En retirer. |
| `data-rows-nested` | Un `data-pour` dans un `data-pour`. | Un seul niveau de lignes. |
| `data-empty-unknown` | `data-si-vide` dont la clé ne nomme aucun `data-pour`. | Corriger la clé, ou retirer l'élément. |
| `data-key-conflict` | Une clé nomme un `data-pour` et un Emplacement de la page. | Renommer l'un des deux. |
| `data-row-keys-too-many` | Plus de 32 clés dans un gabarit. | En retirer. |
| `content-not-allowed` | Dans un `data-pour` : lien vers un site, Réponse, `id`, `data-si-vide`, texte direct, ou aucun élément ; `data-si-vide` sur le conteneur ou autour. | Sortir l'élément du conteneur ; écrire une ligne de départ. |

La commande `donnees` (rien n'est envoyé au moindre refus) :

| Code de sortie | Codes | Quoi faire |
|---|---|---|
| 2 | `data-file-invalid` (le fichier n'est pas un objet JSON), arguments, `intro-invalid`, `file-outside-cwd`. | Corriger le fichier ou l'argument. |
| 3 | Les refus du contrôle de la page ; `data-page-unpublished` ; puis un refus par clé, la clé nommée : `data-key-unknown` (pas une clé de la page, ou du gabarit pour `lots[2].x`), `data-wrong-type`, `data-text-too-long`, `data-char-forbidden`, `data-number-out-of-range`, `data-page-too-large` ; pour un tableau, `data-rows-not-array`, `data-rows-too-many`, `data-rows-not-flat`, `data-rows-too-many-keys`, `data-rows-missing-key`, `data-too-many-elements`, `data-page-too-large`. | Corriger la page, la publier, ou corriger chaque clé nommée. |
| 4 | `message-too-large`, `file-too-large`. | Raccourcir les textes, ou partager en plusieurs pages. |
| 5 | `send-failed` : rien n'est parti. | Réessayer une fois, puis le dire. |
| 6 | Configuration, journal, ou `maybe-sent` : le message est **peut-être parti**. | Voyez dans le salon s'il est parti avant de renvoyer, et dites-le à la personne. |
