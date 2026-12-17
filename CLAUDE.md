# Site de l'ACNE (Association des cinéphages de Nevers)

Site vitrine statique : HTML + CSS (compilé depuis SCSS) + jQuery, sur le modèle
« Vizew » de Colorlib. Aucun outil de build : les fichiers du dépôt sont publiés
tels quels : l'hébergement web **OVH** de l'association est relié au dépôt
GitHub et récupère `main` à chaque push (voir `docs/mise-en-ligne.md`).

## À qui tu parles

Les personnes qui t'utilisent ici sont des **bénévoles de l'association, pas des
développeurs**, sur un **PC Windows**. Donc :

- Parle en français simple, sans jargon (pas de « commit », « push », « HTML »
  sauf si on te le demande). Dis plutôt « j'enregistre la modification »,
  « je mets le site en ligne ».
- Ne leur demande jamais de taper une commande ni d'utiliser git : tu t'en charges.
- Ils peuvent aussi avoir modifié des fichiers à la main avant de te parler :
  regarde `git status` / `git diff` et intègre ces changements.
- S'il manque une information (horaires, réalisateur, affiche…), demande-la
  plutôt que d'inventer. N'invente jamais de contenu.
- Commandes Windows : `python` (pas `python3`), chemins avec `\` possibles.

## Déroulé de chaque demande

1. **Mettre à jour la copie locale** avant toute modification : `git pull`.
   S'il y a des modifications locales non enregistrées, ne les écrase pas :
   montre-les à la personne et demande si on les garde.
2. **Faire la modification** (voir les recettes ci-dessous).
3. **Montrer un aperçu** : lance le serveur local (`.claude/launch.json`,
   configuration `site-acne` sur PC, `site-acne-mac` sur Mac, http://localhost:8080) et ouvre la page modifiée
   dans le navigateur intégré. Vérifie toi-même l'affichage avant de le montrer.
4. **Demander la validation** de la personne.
5. **Mettre en ligne**, seulement après son accord :
   `git add -A`, `git commit` avec un message en français qui décrit le
   changement (ex. « Ajout de la séance du 12 novembre »), puis `git push`.
   - Toujours directement sur `main` : **jamais de branche ni de pull request**.
   - Le site public est mis à jour par OVH quelques instants après. Dis-le à la personne.
6. Si `git push` est refusé parce que quelqu'un d'autre a publié entre-temps :
   `git pull --rebase`, vérifie que rien n'a été perdu, puis `git push`.

**Annuler une modification déjà en ligne** : `git revert <commit>` puis `git push`
(ne jamais réécrire l'historique : pas de `reset --hard`, pas de `push --force`).
`git log --oneline` permet de retrouver la modification à annuler.

## Organisation des dossiers

À la racine, **uniquement ce qu'on modifie pour faire vivre le site** : les pages
`.html`, `img/`, `programmes/`, `modeles/`, `docs/` (et `films/`, anciennes pages).
Tout le reste (styles, polices, scripts, outils) est rangé dans
`technique_ne_pas_toucher/`. Garde cette séparation : n'ajoute pas de fichier technique
à la racine. Les pages ne peuvent pas être déplacées dans un sous-dossier : leur
adresse publique (`acne-cine.com/<page>.html`) en dépend.

Le président modifie les fichiers avec **VS Code**, voit le résultat dans
Chrome et publie avec GitHub Desktop. `.vscode/settings.json` règle VS Code
pour lui : enregistrement automatique, pas de reformatage, `technique_ne_pas_toucher/`
en lecture seule (sauf `entete.js` et `pied-de-page.js`), fichiers techniques masqués.

## Les pages

| Fichier | Contenu |
|---|---|
| `index.html` | Accueil : texte de bienvenue + **Actualités** (annonces, PDF du programme, évènements avec bande-annonce YouTube) |
| `programmation_en_cours.html` | Programmation en cours : séances de longs métrages, **la plus récente en haut** |
| `programmation_courts_métrages.html` | Courts métrages diffusés avant les films, en accordéon par programmation |
| `programmation_passee.html` | Archives des programmations passées, en accordéon (la plus récente en haut, ouverte) |
| `gallery.html` | Galerie photo, un accordéon par année |
| `lien.html` | Partenaires et liens |
| `contact.html` | Contact |
| `nous_situer.html` | Lieux / informations pratiques |
| `pour_adhérer.html` | Tarifs et adhésion |
| `festival_diversité.html`, `films/*.html` | Anciennes pages, peu modifiées |

Attention aux **noms de fichiers avec accents** (`programmation_courts_métrages.html`,
`pour_adhérer.html`, `festival_diversité.html`) : ne pas les renommer, les liens en dépendent.

**Menu et pied de page** sont écrits une seule fois, dans `technique_ne_pas_toucher/js/entete.js`
(liste `MENU` et liens des réseaux sociaux) et `technique_ne_pas_toucher/js/pied-de-page.js` : chaque
page n'a qu'une ligne `<script>` à leur place.

## Recettes

Le site est aussi modifié **à la main** par le président de l'association
(voir `docs/modifier-le-site.md`). Le HTML du contenu est donc volontairement
court et plat, et chaque page porte des repères en commentaire :
`DÉBUT DU CONTENU DE LA PAGE`, `FIN DU CONTENU DE LA PAGE` et une ligne
`▼▼▼ COLLEZ … JUSTE EN DESSOUS ▼▼▼`. **Garde exactement ce format** (pas de
`<div>` Bootstrap, pas de classes en plus) et ne retire pas ces repères.

Les blocs à utiliser sont dans `modeles/` (`semaine.html`, `film.html`,
`semaine-court-metrage.html`, `programmation.html`, `annonce.html`,
`evenement.html`, `annee-galerie.html`) : pars toujours d'un modèle ou d'un
bloc existant. La mise en page est faite par `technique_ne_pas_toucher/scss/acne-blocs.scss`. Les
commandes `/nouvelle-seance`, `/nouvelle-programmation`, `/photos-galerie`,
`/actualite` et `/publier` détaillent les cas courants.

### Une semaine de séances

```html
<section class="seance">
	<h2>Jeudi 5, dimanche 8, lundi 9 et mardi 10 novembre</h2>

	<article class="film">
		<img src="img/bg-img/films/nom_du_film.jpg" alt="" loading="lazy">
		<p class="categorie">Long métrage</p>
		<h3>« TITRE DU FILM »</h3>
		<p class="realisateur">Prénom Nom</p>
		<p class="horaires">Jeu 13h30, Dim 19h45, Lun 13h30, Mar 19h45</p>
		<p>(Pays - année - durée avec Acteur 1, Acteur 2)</p>
	</article>
</section>
```

- `article.film` (long métrage), `article.court` (court métrage),
  `article.evenement` (accueil, avec `<iframe>` YouTube à la place de l'image).
- Toute ligne est facultative ; les `<p>` sans classe sont les informations
  complémentaires (une par ligne).
- Titres de longs métrages en MAJUSCULES entre « » ; courts métrages en casse
  normale sans guillemets, avec une ligne `Pays – Genre – année – durée` puis
  un résumé.

### Accordéons (courts métrages, archives, galerie)

`<details class="programmation">` + `<summary>Titre</summary>`, sans JavaScript
ni identifiant. Seul le premier bloc porte `open` (ouvert au chargement) :
quand tu en ajoutes un en haut, retire `open` de l'ancien premier.

### Galerie

Dans le `<details>` de l'année, une ligne par photo dans `<div class="galerie">` :
`<img src="img/bg-img/annee_2026/photo.jpg" loading="lazy">`.
`technique_ne_pas_toucher/js/galerie.js` ajoute l'agrandissement au clic.

### Images

- Ne mets jamais une photo brute dans `img/` : les photos de téléphone font
  plusieurs Mo et rendraient le site lent.
- Copie l'original dans `img_originals/` au **même chemin** que l'image du site
  (affiches : `img_originals/bg-img/films/`, photos : `img_originals/bg-img/annee_AAAA/`),
  puis lance `python technique_ne_pas_toucher/outils/reduire-images.py`, qui écrit la version réduite dans `img/`.
  Si Pillow manque : `python -m pip install pillow`.
- Noms de fichiers : minuscules, sans espaces ni accents (`les_roches_rouges.jpg`).
- `img_originals/` n'est pas versionné (`.gitignore`) : il reste sur le PC.

### Documents PDF (programmes à télécharger)

Dans `programmes/`, nom sans espaces ni accents
(ex. `programmes/ACNE_2e_programme_2026_2027.pdf`), lien relatif depuis la page :
`href="programmes/…pdf" target="_blank"`.

### Style (CSS)

Ne modifie pas `technique_ne_pas_toucher/style.css` à la main : il est généré. Les personnalisations de
l'ACNE sont dans `technique_ne_pas_toucher/scss/personnal.scss` et `technique_ne_pas_toucher/scss/acne-blocs.scss` (blocs simplifiés). Après modification, recompile :
`npx sass@1.83.4 --quiet technique_ne_pas_toucher/scss/style.scss technique_ne_pas_toucher/style.css` (nécessite Node.js ; s'il
n'est pas installé, propose de l'installer avec https://nodejs.org, version LTS).

### Aide pour Claude gratuit

`docs/aide-pour-claude.md` est **généré** (ne pas le modifier à la main) : il
réunit `docs/modifier-le-site.md` et `modeles/` pour un Projet Claude gratuit
du président. Après toute modification du guide ou des modèles, relance
`python technique_ne_pas_toucher/outils/faire-aide-claude.py` et dis à la
personne de remplacer le fichier dans son projet Claude.

## À ne pas toucher

- Dans `technique_ne_pas_toucher/`, tout sauf les fichiers ACNE cités plus haut (`js/entete.js`,
  `js/pied-de-page.js`, `js/galerie.js`, `scss/personnal.scss`, `scss/acne-blocs.scss`,
  `outils/`). `css/`, `fonts/`, `js/jquery/`, `js/bootstrap/`, `js/plugins/`,
  `js/active.js` sont les bibliothèques du modèle.
- Le lien « Colorlib » du pied de page : la licence du modèle (CC BY 3.0) l'impose.

## Vérifications avant publication

- La page s'affiche dans l'aperçu, sans image cassée ni erreur dans la console.
- Les liens ajoutés pointent vers des fichiers qui existent (attention aux accents).
- Le HTML est bien fermé : chaque `<article>`, `<section>`, `<details>` ouvert est refermé.
- Les repères en commentaire (DÉBUT / FIN / ▼▼▼) sont toujours là.
- `git status` ne contient que les fichiers attendus.
