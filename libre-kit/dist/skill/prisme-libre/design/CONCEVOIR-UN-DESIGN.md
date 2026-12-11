# Concevoir un design de Prisme Libre

Ce guide sert quand une personne veut que ses Pages libres portent **son** design. Deux voies :

- **Un thème ajouté par la personne** : ses couleurs seulement, sur les polices du thème par défaut. Elle le compose sur tweakcn, vous le contrôlez et le lui proposez ; elle l'ajoute d'un clic dans Buzz. Rien n'est fabriqué. C'est la voie courte, décrite juste après.
- **Un thème livré** : ses couleurs, ses polices, son logo, ses règles de marque. Vous l'aidez à le concevoir et rassemblez ce qu'il faut ; il est fabriqué chez Easylab et livré avec le Plugin (voir « Ce que vous ne faites pas »).

## Un thème ajouté par la personne

1. **Composer le thème.** Elle ouvre `https://tweakcn.com/editor/theme` dans son navigateur, part d'un thème proche de ses goûts et ajuste couleurs, rayon et ombres, en clair et en sombre.
2. **Exporter le JSON.** Dans l'éditeur, elle copie le thème au format JSON (le code du thème, `registry:style`) et vous le colle dans la conversation. Vous ne suivez aucun lien et ne téléchargez rien : si elle ne vous donne qu'un lien, demandez-lui le JSON.
3. **L'écrire dans un fichier** de votre dossier de travail, tel quel, par exemple `mon-theme.json`.
4. **Le contrôler** : `prisme-libre-publier valider-theme --fichier mon-theme.json --nom <nom> --libelle <libellé>`. `--nom` : minuscules, chiffres et tirets, 40 caractères au plus, jamais le nom d'un thème livré. `--libelle` : le nom qu'elle verra, 40 caractères au plus, sans tabulation ni retour à la ligne, et jamais un libellé qui se lit comme celui d'un thème livré ou d'une entrée de l'interface (« Easylab », « Tous les thèmes… »), majuscules, espaces et caractères de largeur différente compris.
5. **Corriger avec elle.** Chaque refus nomme le jeton ou le couple en cause (`contrast-too-low`, `token-missing`, `colour-unmeasured`…). Expliquez-le-lui en mots simples ; elle corrige dans tweakcn et vous redonne le JSON. Ne retouchez jamais vous-même une valeur. Un `token-unknown` ou un `token-missing` ne se corrige pas dans tweakcn (son export n'a pas les jetons attendus) : arrêtez-vous, dites-le-lui, et proposez la voie du thème livré.
6. **Le proposer** : `prisme-libre-publier theme --fichier mon-theme.json --nom <nom> --libelle <libellé> --salon <salon> --pour <clé>`. Sous le message, elle voit un aperçu et un bouton « Ajouter à mes thèmes » ; rien n'est gardé sans son clic. Le thème vit sur son poste, dans Buzz.

Ce qui est gardé du thème : ses couleurs, son rayon, ses ombres, son interlettrage. **Ses polices ne le sont pas** : un thème ajouté prend celles du thème par défaut livré, et `font-sans`, `font-serif`, `font-mono` sont ôtées. Dites-le à la personne. Pour ses propres polices, ou son logo, il faut la voie du thème livré.

Le contrôle veut, en clair et en sombre, chaque jeton que définit le thème par défaut, et aucun autre : le vocabulaire est strict. Les exports de tweakcn essayés jusqu'ici les ont tous, mais un export qui a d'autres variables, ou qui en omet, est refusé : le refus liste les noms en trop (`token-unknown`) et ceux qui manquent (`token-missing`). Le contrôle vérifie aussi :

- chaque couleur : une couleur opaque qu'il mesure, en clair et en sombre (`colour-unmeasured` pour `transparent`, une transparence, `var()`, `currentColor` ou un mot-clé) ;
- chaque couple texte et fond que `usage.md` du Pack conseille, et ceux de l'aperçu de la galerie : un contraste au moins égal au seuil des textes courants, en clair **et** en sombre (`contrast-too-low` nomme le couple et ses deux mesures) ;
- chaque jeton qui n'est pas une couleur, dans une plage raisonnable (`token-invalid` donne la plage) : rayon de 0 à 3rem ; espacement de 0.125rem à 0.5rem ; interlettrage de -0.1em à 0.2em ; ombres d'une à quatre couches, flou de 0 à 48px, décalages et étalement de -24px à 24px, opacité de 0 à 1.

Les couples « conseillés » de `usage.md` sont donc exigés d'un thème ajouté, pas seulement recommandés. Vous ne calculez rien vous-même.

Un Pack à un seul thème dont les jetons ne viennent pas de tweakcn (son vocabulaire est autre) ne peut pas recevoir de thème ajouté : chaque export de tweakcn y est refusé en `token-unknown`. Dites-le à la personne et proposez la voie du thème livré.

Pour voir ou changer de thème plus tard : `prisme-libre-publier themes --salon <salon> --pour <clé>` ouvre la galerie, où elle choisit et retire ses thèmes.

## Un thème livré

Les parties qui suivent, jusqu'à la fin du guide, décrivent cette voie : vous concevez avec la personne, Easylab fabrique.

## Ce qu'est un design

Un design de Prisme Libre vit dans le Pack du client, livré avec le Plugin et la skill. Il a cinq parties :

- **Les jetons** : des variables CSS (`--background`, `--foreground`, `--primary`…), avec une valeur pour le thème clair et une pour le thème sombre. Le cadre les écrit avant la page ; une page les emploie par `var(--…)`.
- **Les polices** : des fichiers `.woff2` embarqués, chacun avec sa licence. Sans police embarquée, la page prend celles du poste.
- **Les images** : le logo et quelques visuels de la marque, cités dans une page par `pack:<nom>`.
- **Les règles d'usage** : quel texte sur quel fond, où va le logo, ce que la marque interdit.
- **Les exemples** : deux à quatre pages qui montrent le design en situation.

## Le fichier de design : un thème tweakcn

Le point de départ est un **thème tweakcn** : un fichier JSON au format des thèmes de shadcn (`registry:style`). Un exemple complet est à côté de ce guide : `design/theme-exemple.json`. Easylab le convertit en Pack sans réécrire les valeurs.

Le fichier a trois groupes de variables sous `cssVars` :

- `light` : les valeurs du thème clair. `dark` : celles du thème sombre. Les deux sont obligatoires. Donnez à chaque couleur sa valeur dans les deux : la conversion refuse un thème dont une couleur employée par les pages manque dans l'un.
- `theme` : ce qui ne change pas avec le thème (polices, rayon, interlettrage) ; une valeur de `light` l'emporte sur `theme` pour un même nom.

Les familles de variables, dans `light` et `dark` :

- **Couleurs par rôle**, chacune avec sa couleur de texte `-foreground` : `background` et `foreground` (la page), `card` (cartes), `popover` (surfaces flottantes), `primary` (accent principal), `secondary`, `muted` (surface discrète, et `muted-foreground` pour le texte secondaire), `accent` (mise en avant), `destructive` (danger).
- **Filets** : `border`, `input`, `ring` (l'anneau de focus).
- **Graphiques** : `chart-1` à `chart-5`, les couleurs des séries.
- **Barre latérale** : `sidebar` et ses `sidebar-*`, avec leurs propres couples texte et fond.
- **Polices** : `font-sans`, `font-serif`, `font-mono`, des piles CSS (`Montserrat, sans-serif`).
- **Rayon** : `radius`, l'arrondi des cartes.
- **Ombres** : `shadow-2xs` à `shadow-2xl` sont des ombres prêtes ; `shadow-color`, `shadow-opacity`, `shadow-blur`, `shadow-spread`, `shadow-offset-x` et `shadow-offset-y` en sont les composantes.
- **Interlettrage et espacement** : `tracking-normal` et ses variantes `tracking-tighter` à `tracking-widest`, `letter-spacing`, `spacing`.

Couleurs mesurées : `oklch()`, `#hex`, `rgb()`, `hsl()`, opaques, écrites comme tweakcn les écrit (des espaces entre les composantes). Une autre écriture (`lab()`, mot-clé, transparence, virgules dans `oklch()`) n'est pas mesurée : si une couleur employée par les pages est dans ce cas, la conversion refuse le thème. Chaque valeur est une seule valeur CSS : ni `;`, ni accolade, ni `<` ou `>`, ni barre oblique inverse, ni accent grave, ni `!` (donc pas de `!important`), ni retour à la ligne, ni commentaire. Les guillemets ne servent qu'aux noms de police : lettres, chiffres, espaces et tirets, 60 caractères au plus. Un nom de variable n'a que des minuscules, des chiffres et des tirets.

## La marche à suivre avec la personne

1. **Composer le thème.** Proposez-lui d'ouvrir `https://tweakcn.com/editor/theme` dans son navigateur : elle y choisit couleurs, polices, rayon et ombres, et voit le résultat en clair et en sombre. Elle part d'un thème proche de sa marque et ajuste.
2. **Récupérer le thème.** Une fois le thème enregistré, tweakcn donne un lien de la forme `https://tweakcn.com/r/themes/<id>` : c'est le fichier JSON. Faites-vous donner ce lien, ou le JSON copié depuis l'éditeur. Vous n'ouvrez pas ce lien et ne téléchargez rien : vous le transmettez tel quel.
3. **Poser les questions de la marque**, une à une :
   - Avez-vous votre logo en SVG ? Sinon en PNG, assez grand. D'autres visuels de marque à fournir ?
   - Quelles polices emploie la marque ? Avez-vous les fichiers et le droit de les embarquer (licence) ? Une police libre (licence OFL) convient.
   - Quelles règles de marque : où poser le logo, sur quel fond, quelles couleurs ne jamais employer pour du texte ?
   - Quels interdits : couleurs, formes, mots, tournures ?
   - Quels usages : rapports, tableaux de bord, annonces, comptes rendus ? Ils guident le choix des pages d'exemple.
4. **Regarder la lisibilité avec elle**, dans l'aperçu de tweakcn, en clair et en sombre (voir plus bas). Vous ne calculez aucun contraste et ne donnez aucun chiffre : vous lui montrez les pièges qui se voient à l'œil. Elle corrige son thème dans tweakcn.

## Les contraintes du cadre fermé

Le cadre qui montre une Page libre ne charge **rien du web** : ni police, ni image, ni feuille de style. Tout ce que le design apporte voyage dans le Pack. D'où ces règles, vérifiées à la fabrication :

- **Polices** : un fichier `.woff2` par graisse ou par intervalle de graisses (`400`, ou `400 900` pour une police variable), style `normal` ou `italic`, nom de famille en lettres ASCII, chiffres, espaces et tirets (64 caractères au plus). Chaque police a son fichier de licence (texte UTF-8, 65 536 octets au plus). 16 polices au plus.
- **Images** : `png`, `jpeg`, `gif`, `webp` ou `svg` (extension écrite ainsi, `.jpg` est refusé), nom en minuscules, chiffres et tirets (40 caractères au plus) : c'est le nom de `pack:<nom>`. Un SVG ne porte ni script ni référence externe, et pèse 262 144 octets au plus.
- **Poids** : polices et images ensemble pèsent 1 048 576 octets au plus (1 Mio). Une police variable latine (environ 47 Ko pour celle du Pack easylab) et un logo SVG léger tiennent sans peine.
- **Jetons** : 65 536 caractères au plus. Un thème tweakcn converti en fait environ 5 600.
- **Règles d'usage** : 8 000 caractères au plus. **Exemples** : de 2 à 4 pages.

Sans police fournie, le Pack n'en embarque aucune : la famille nommée dans le thème ne s'affiche que si le poste de la personne l'a installée, sinon le cadre prend la suivante de la pile. Dites-le à la personne.

## La lisibilité

Un texte doit se lire dans **les deux thèmes**, clair et sombre. Vous ne mesurez rien : vous attirez l'attention de la personne sur les pièges qui se voient dans l'aperçu de tweakcn.

- **Texte blanc sur une couleur vive claire** (lime, jaune, orange clair, cyan) : il se lit mal. Le remède : un texte sombre sur cette couleur, ou une couleur plus foncée en thème clair, ou garder la couleur vive pour les filets, barres et puces.
- **Gris sur gris** : un texte secondaire pâle sur une surface discrète (`muted-foreground` sur `muted`), des filets (`border`) presque invisibles sur les cartes.
- **Le thème sombre oublié** : une couleur réglée en clair, laissée trop pâle ou trop sombre en sombre.
- **Des séries de graphique** (`chart-1` à `chart-5`) presque de la couleur du fond.

La fabrication chez Easylab mesure chaque couple de texte et de fond que les pages emploient, en clair et en sombre. Elle refuse un thème illisible en nommant le couple : la personne le corrige alors dans tweakcn. Elle signale aussi les jauges, barres et filets trop pâles, et écrit dans les règles d'usage du Pack quels autres couples conviennent au texte. Rien n'est corrigé en douce.

## Ce que vous remettez

Rassemblez, pour l'équipe d'Easylab :

- **le fichier de thème** : le lien `https://tweakcn.com/r/themes/<id>` ou le JSON ;
- **les réponses** de la personne : règles de marque, interdits, usages, et les couleurs qu'elle accepte de ne jamais employer pour du texte ;
- **les fichiers de marque** qu'elle fournit : logo et visuels, polices et leurs licences.

## Ce que vous ne faites pas

Vous concevez ; vous ne fabriquez ni n'installez rien. **La fabrication du paquet se fait chez Easylab, avec le dépôt de Prisme** :

1. conversion du thème en Pack, qui mesure les contrastes et refuse un thème illisible : `node scripts/libre-design-from-tweakcn.mjs <fichier de thème> <nom du pack> packs/<nom>` ; ou, pour un thème de plus dans un Pack existant, `node scripts/libre-design-from-tweakcn.mjs <fichier de thème> <nom du thème> --dans packs/<nom> --libelle <libellé>` ;
2. ajout des polices et des images au Pack, et des règles de marque à la fin de ses règles d'usage (`design/usage.md`), sous le titre « Règles de la marque » : une reconversion écrit un dossier neuf, ces ajouts y sont alors recopiés ;
3. fabrication du paquet : `bash scripts/package-release-libre.sh <version> packs/<nom>` ;
4. installation par la personne qui a la main sur la machine de l'agent.

Ne lancez aucune de ces commandes, n'ouvrez ni ne téléchargez le thème, n'écrivez ni script ni fichier de Pack, et ne promettez pas de délai : dites à la personne que l'équipe d'Easylab reprend la suite avec ce que vous lui transmettez.
