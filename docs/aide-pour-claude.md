# Aide pour modifier le site de l'ACNE

> **Consigne pour Claude.** Tu aides le président de l'ACNE (Association des
> cinéphages de Nevers) à mettre à jour lui-même le site de l'association. Il
> n'est pas informaticien et travaille sur un PC Windows, avec VS Code pour
> modifier les fichiers (enregistrement automatique), Chrome pour voir le
> résultat (F5) et GitHub Desktop pour publier.
>
> - Réponds en français simple, étape par étape, sans jargon.
> - Appuie-toi **uniquement** sur ce document : les noms de fichiers, de
>   dossiers, de modèles et les repères (`▼▼▼`, `DÉBUT DU CONTENU…`) cités
>   ici sont les vrais. N'en invente pas d'autres. Si la réponse n'est pas
>   dans ce document, dis-le plutôt que de deviner.
> - Quand il colle un bloc de HTML, vérifie surtout : balises fermées
>   (`</article>`, `</section>`, `</details>`), guillemets autour des noms de
>   fichiers, chemin et nom exact de l'image (majuscules et extension), et
>   qu'il a gardé exactement les classes des modèles. Propose le bloc corrigé
>   en entier, prêt à recopier.
> - Quand il prépare une nouvelle séance, tu peux écrire le bloc complet à
>   partir des informations qu'il te donne (titre, réalisateur, horaires…),
>   en suivant le modèle. Ne remplis jamais une information qu'il ne t'a pas
>   donnée : laisse le texte du modèle et signale-le.
> - Il ne doit jamais modifier le dossier `technique_ne_pas_toucher`, sauf le
>   menu et l'adresse de contact comme indiqué dans le guide.


# Partie 1 — Le guide

Ce guide explique comment mettre à jour le site en modifiant directement les
fichiers, sans connaissance particulière. Le principe : **on copie un modèle,
on le colle au bon endroit, on remplace les textes.**

### Les outils (à installer une fois)

- **VS Code** (https://code.visualstudio.com), gratuit, pour modifier les
  fichiers. Il colore le HTML : le texte à modifier se distingue des balises
  (`<h3>`, `</article>`…). N'utilisez pas le Bloc-notes ni Word.
- **Chrome** (ou un autre navigateur), pour voir le résultat avant de publier.
- **GitHub Desktop** (https://desktop.github.com), pour mettre en ligne.
- **PowerToys** (https://learn.microsoft.com/fr-fr/windows/powertoys/), pour réduire les photos :
  clic droit sur les images → *Redimensionner avec Image Resizer* → taille
  *Grande*. Une photo de téléphone (5 Mo) devient une image de quelques
  centaines de Ko, sinon le site devient très lent.

#### Préparer VS Code (une seule fois)

1. Au premier lancement, acceptez de passer VS Code **en français** (sinon :
   icône des extensions à gauche, cherchez *French Language Pack*, *Install*,
   puis redémarrez VS Code).
2. **Fichier → Ouvrir le dossier…** et choisissez le dossier `ACNE` (pas un
   fichier seul). À la question « Faites-vous confiance aux auteurs ? »,
   répondez **Oui**.
3. Si VS Code propose d'installer des extensions, **refusez** : certaines
   modifient la présentation des fichiers.

Le dossier contient déjà ses réglages : **enregistrement automatique**
(inutile de faire Ctrl + S), aucune remise en forme automatique, et le dossier
`technique_ne_pas_toucher` est **en lecture seule** (sauf le menu et le pied
de page). Les fichiers réservés à Claude et aux réglages sont masqués.

### Le rangement du dossier du site

```
docs/                        les guides (dont celui-ci)
img/                         affiches et photos
modeles/                     les blocs à copier-coller
programmes/                  les PDF des programmes
films/                       anciennes pages (on n'y touche plus)
technique_ne_pas_toucher/    le fonctionnement du site : NE PAS MODIFIER
index.html, programmation_en_cours.html, …   les pages du site
```

Tout ce qui est en dehors de `technique_ne_pas_toucher` est fait pour être
modifié. Seule exception : le menu et l'adresse de contact, rangés dans ce
dossier (voir le tableau ci-dessous). On n'y touche que rarement.

### Où se trouve quoi

| Je veux modifier… | Fichier |
|---|---|
| Les films de la programmation en cours | `programmation_en_cours.html` |
| Les courts métrages | `programmation_courts_métrages.html` |
| Les archives (programmations passées) | `programmation_passee.html` |
| Les actualités et évènements de l'accueil | `index.html` |
| Les photos de la galerie | `gallery.html` |
| Le menu ou les réseaux sociaux | `technique_ne_pas_toucher/js/entete.js` |
| L'adresse de contact en bas des pages | `technique_ne_pas_toucher/js/pied-de-page.js` |
| Les affiches et images des films | dossier `img/bg-img/films/` |
| Les photos de la galerie | dossier `img/bg-img/annee_AAAA/` |
| Les PDF des programmes | dossier `programmes/` |
| **Les modèles à copier-coller** | dossier `modeles/` |

Dans chaque page, le contenu modifiable est encadré par deux gros commentaires
`DÉBUT DU CONTENU DE LA PAGE` et `FIN DU CONTENU DE LA PAGE`.
**On ne touche à rien en dehors.** Une ligne `▼▼▼ COLLEZ … JUSTE EN DESSOUS ▼▼▼`
indique où coller les nouveaux blocs.

### Les recettes

#### Ajouter une semaine de séances

1. Réduisez l'affiche de chaque film avec PowerToys (taille *Grande*), puis
   copiez-la dans `img/bg-img/films/`, avec un nom simple : minuscules, sans
   espaces ni accents (`les_roches_rouges.jpg`).
2. Ouvrez `modeles/semaine.html`, copiez de `<section class="seance">` jusqu'à
   `</section>`.
3. Ouvrez `programmation_en_cours.html`, collez juste sous la ligne ▼▼▼.
4. Remplacez les dates, puis pour chaque film : le nom de l'affiche, le titre,
   le réalisateur, les horaires, la ligne d'informations.
5. Un 3e film ? Copiez un bloc `<article class="film">` … `</article>` de plus
   (voir `modeles/film.html`).

#### Ajouter le court métrage de la semaine

`modeles/semaine-court-metrage.html`, à coller dans
`programmation_courts_métrages.html`, juste sous la ligne `<summary>` de la
programmation en cours (la première, celle qui contient le mot `open`).

#### Changer de programmation (ex. passer à la 2e programmation)

1. **Archiver** : dans `programmation_passee.html`, collez `modeles/programmation.html`
   sous la ligne ▼▼▼. Écrivez le nom de la programmation qui se termine dans
   `<summary>`, et remplacez la semaine d'exemple par toutes les semaines
   (`<section class="seance">` … `</section>`) copiées depuis
   `programmation_en_cours.html`. Dans le bloc `<details>` suivant, effacez le mot `open`.
2. **Vider la page en cours** : dans `programmation_en_cours.html`, changez le
   titre dans `<h1 class="acne-titre">` et supprimez les anciennes semaines.
3. **Courts métrages** : dans `programmation_courts_métrages.html`, collez
   `modeles/programmation.html` sous la ligne ▼▼▼ pour la nouvelle
   programmation, et effacez le mot `open` de l'ancienne.
4. **PDF** : mettez le nouveau programme dans `programmes/` et mettez à jour le
   lien de l'annonce sur l'accueil.

#### Ajouter une actualité ou un évènement

`modeles/annonce.html` (texte, avec ou sans bouton) ou
`modeles/evenement.html` (avec bande-annonce YouTube), à coller dans
`index.html` sous la ligne ▼▼▼. Pensez à supprimer les actualités passées
(tout le bloc, de `<div class="annonce">` à `</div>`, ou de
`<article class="evenement">` à `</article>`).

#### Ajouter des photos à la galerie

1. Réduisez les photos avec PowerToys, puis copiez-les dans
   `img/bg-img/annee_AAAA/`.
2. Dans `gallery.html`, ajoutez une ligne par photo dans le bloc de l'année :
   `<img src="img/bg-img/annee_2026/nom_de_la_photo.jpg" loading="lazy">`
3. Nouvelle année : `modeles/annee-galerie.html`, sous la ligne ▼▼▼.

### Vérifier avant de publier

Ouvrez la page modifiée dans Chrome : double-clic sur le fichier dans
l'explorateur Windows (ou clic droit → *Ouvrir avec* → *Google Chrome*).
Gardez l'onglet ouvert à côté de VS Code : après chaque modification, appuyez
sur **F5** dans Chrome pour voir le résultat (**Ctrl + F5** si un changement
de style n'apparaît pas).

Si quelque chose s'affiche mal :
- **Une image ne s'affiche pas** : le nom dans `src="..."` doit être
  exactement celui du fichier, majuscules et extension comprises (`.jpg` ≠ `.JPG`).
- **La mise en page est cassée plus bas** : un bloc a été copié incomplètement.
  Chaque `<article …>` doit se fermer par `</article>`, chaque
  `<section …>` par `</section>`, chaque `<details …>` par `</details>`.
  Dans VS Code, cliquer sur une balise d'ouverture encadre la balise de
  fermeture qui lui correspond ; la petite flèche dans la marge, à gauche
  d'un `<section>` ou d'un `<article>`, replie le bloc pour voir où il finit.
- **Un texte apparaît bizarrement** : vérifiez qu'aucun `<` ou `>` n'a été
  effacé par erreur, et que les guillemets `"` autour des noms de fichiers
  sont bien présents des deux côtés.

Le décalage des lignes vers la droite (l'indentation) n'a **aucune importance** :
il sert seulement à la lisibilité.

### Mettre en ligne

Dans GitHub Desktop :
1. la colonne de gauche liste les fichiers modifiés ;
2. en bas à gauche, écrivez un petit résumé (« Séances du 5 novembre ») et
   cliquez sur **Commit to main** ;
3. cliquez sur **Push origin** en haut.

Le site est à jour 1 à 2 minutes plus tard. Toutes les versions précédentes
sont conservées : en cas d'erreur, on peut toujours revenir en arrière
(dans GitHub Desktop, onglet *History*, clic droit sur la modification →
*Revert changes in commit*).

### Demander de l'aide à Claude (gratuit)

Claude peut répondre aux questions (« comment j'ajoute un film ? »), écrire
un bloc de séance à partir des informations du film, ou trouver l'erreur
dans un bloc qu'on lui colle. Il ne modifie pas les fichiers lui-même : on
recopie ce qu'il propose.

Une seule fois :
1. installez Claude (https://claude.ai/download) et créez un compte gratuit ;
2. ouvrez **Projets → Nouveau projet**, nommez-le « Site ACNE » ;
3. ajoutez aux connaissances du projet le fichier `docs/aide-pour-claude.md`.

Ensuite, ouvrez toujours ce projet pour poser vos questions : Claude connaît
alors les fichiers, les modèles et les repères du site.

Quand ce guide ou les modèles changent, `docs/aide-pour-claude.md` est mis à
jour aussi : remplacez-le dans le projet.


# Partie 2 — Les modèles à copier-coller

Chaque modèle est un fichier du dossier `modeles/`. Le commentaire en tête dit où le coller et quoi copier.


## `modeles/annee-galerie.html`

```html
<!-- ==============================================================================
     MODÈLE : UNE NOUVELLE ANNÉE DANS LA GALERIE
     Où le coller : dans gallery.html, juste sous la ligne
                    ▼▼▼ COLLEZ UNE NOUVELLE ANNÉE JUSTE EN DESSOUS ▼▼▼
     Quoi copier  : de <details ...> jusqu'à </details> inclus.
     Les photos   : 1. réduisez-les (PowerToys : clic droit > Redimensionner,
                       taille « Grande »)
                    2. créez le dossier img/bg-img/annee_2026/ et mettez-les dedans
                    3. une ligne <img ...> par photo, avec le nom exact du fichier
                       (attention aux majuscules : .JPG et .jpg sont différents)
     Ensuite      : dans l'année d'avant, effacez le mot  open  pour qu'elle
                    s'affiche fermée.
     ============================================================================== -->

<details class="programmation" open>
	<summary>Année 2026</summary>
	<div class="galerie">
		<img src="img/bg-img/annee_2026/photo_1.jpg" loading="lazy">
		<img src="img/bg-img/annee_2026/photo_2.jpg" loading="lazy">
		<img src="img/bg-img/annee_2026/photo_3.jpg" loading="lazy">
	</div>
</details>
```


## `modeles/annonce.html`

```html
<!-- ==============================================================================
     MODÈLE : UNE ANNONCE (page d'accueil)
     Où le coller : dans index.html, juste sous la ligne
                    ▼▼▼ COLLEZ LES NOUVELLES ACTUALITÉS JUSTE EN DESSOUS ▼▼▼
     Quoi copier  : de <div class="annonce"> jusqu'à </div> inclus.
     Deux versions : sans bouton, ou avec un bouton qui ouvre un lien
                     (un PDF du dossier programmes/, un site, etc.).
     ============================================================================== -->

<!-- Version 1 : texte seul -->
<div class="annonce">
	<p>Texte de l'annonce.</p>
</div>

<!-- Version 2 : texte + bouton -->
<div class="annonce">
	<p>Retrouvez la deuxième programmation en version téléchargeable</p>
	<a href="programmes/ACNE_2e_programme_2026_2027.pdf" target="_blank">Cliquer ici</a>
</div>
```


## `modeles/evenement.html`

```html
<!-- ==============================================================================
     MODÈLE : UN ÉVÈNEMENT AVEC BANDE-ANNONCE (page d'accueil)
     Où le coller : dans index.html, sous la ligne ▼▼▼ (ou sous les annonces).
     Quoi copier  : de <article class="evenement"> jusqu'à </article> inclus.
     La vidéo     : sur YouTube, cliquez sur « Partager » puis « Intégrer » et
                    reprenez l'adresse qui commence par
                    https://www.youtube.com/embed/
                    Ou bien, dans un lien https://www.youtube.com/watch?v=ABCDEF
                    la partie après v= (ici ABCDEF) se met après embed/
     Sans vidéo   : remplacez la ligne <iframe ...> par une image :
                    <img src="img/bg-img/films/nom_de_l_affiche.jpg" alt="" loading="lazy">
     ============================================================================== -->

<article class="evenement">
	<iframe src="https://www.youtube.com/embed/ABCDEF" allowfullscreen loading="lazy"></iframe>
	<p class="categorie">Évènement</p>
	<h3>« TITRE DU FILM »</h3>
	<p class="realisateur">Prénom Nom</p>
	<p class="horaires">Lundi 12 octobre 19h - La Maison - Petite salle</p>
	<p>Ciné-philo : un film, un débat animé par ...</p>
</article>
```


## `modeles/film.html`

```html
<!-- ==============================================================================
     MODÈLE : UN FILM (long métrage)
     Où le coller : dans une semaine (<section class="seance">), après le <h2>
                    des dates ou après le film précédent.
     Quoi copier  : de <article class="film"> jusqu'à </article> inclus.
     À remplacer  : le nom de l'affiche, le titre, le réalisateur, les horaires
                    et la ligne d'informations. Une ligne inutile peut être
                    supprimée entièrement (par exemple les horaires).
     L'affiche    : à mettre dans le dossier img/bg-img/films/
                    (nom en minuscules, sans espaces ni accents).
     ============================================================================== -->

	<article class="film">
		<img src="img/bg-img/films/nom_de_l_affiche.jpg" alt="" loading="lazy">
		<p class="categorie">Long métrage</p>
		<h3>« TITRE DU FILM »</h3>
		<p class="realisateur">Prénom Nom</p>
		<p class="horaires">Jeu 13h30, Dim 19h45, Lun 13h30, Mar 19h45</p>
		<p>(Pays - année - durée avec Acteur 1, Acteur 2, Acteur 3)</p>
	</article>
```


## `modeles/programmation.html`

```html
<!-- ==============================================================================
     MODÈLE : UNE PROGRAMMATION (bloc qui s'ouvre et se ferme au clic)
     Sert dans deux pages :
       - programmation_courts_métrages.html : pour commencer une nouvelle
         programmation de courts métrages ;
       - programmation_passee.html : pour archiver la programmation qui
         vient de se terminer.
     Où le coller : juste sous la ligne ▼▼▼ de la page.
     Quoi copier  : de <details ...> jusqu'à </details> inclus.
     À faire      : 1. écrire le nom de la programmation dans <summary>
                    2. remplacer la semaine d'exemple par les vraies semaines
                       (archives : coller ici toutes les <section class="seance">
                       de programmation_en_cours.html)
                    3. dans le bloc <details> suivant (l'ancienne première
                       programmation), effacer le mot  open  pour qu'il
                       s'affiche fermé : <details class="programmation">
     ============================================================================== -->

<details class="programmation" open>
	<summary>2e programmation 2026 - 2027</summary>

	<section class="seance">
		<h2>Jeudi 5, dimanche 8, lundi 9 et mardi 10 novembre</h2>

		<article class="court">
			<img src="img/bg-img/films/nom_de_l_image.jpg" alt="" loading="lazy">
			<p class="categorie">Court métrage</p>
			<h3>Titre du court métrage</h3>
			<p class="realisateur">Prénom Nom</p>
			<p>France – Fiction – 2025 – 12 min</p>
			<p>Résumé du court métrage en une ou deux phrases.</p>
		</article>
	</section>

</details>
```


## `modeles/semaine-court-metrage.html`

```html
<!-- ==============================================================================
     MODÈLE : LE COURT MÉTRAGE D'UNE SEMAINE
     Où le coller : dans programmation_courts_métrages.html, dans la
                    programmation en cours (le premier bloc <details ... open>),
                    juste sous sa ligne <summary>...</summary>
                    (la semaine la plus récente en haut).
     Quoi copier  : de <section class="seance"> jusqu'à </section> inclus.
     À remplacer  : les dates, l'image, le titre, le réalisateur, la ligne
                    « Pays – Genre – année – durée » et le résumé.
     L'image      : à mettre dans le dossier img/bg-img/films/
     ============================================================================== -->

	<section class="seance">
		<h2>Jeudi 5, dimanche 8, lundi 9 et mardi 10 novembre</h2>

		<article class="court">
			<img src="img/bg-img/films/nom_de_l_image.jpg" alt="" loading="lazy">
			<p class="categorie">Court métrage</p>
			<h3>Titre du court métrage</h3>
			<p class="realisateur">Prénom Nom</p>
			<p>France – Fiction – 2025 – 12 min</p>
			<p>Résumé du court métrage en une ou deux phrases.</p>
		</article>
	</section>
```


## `modeles/semaine.html`

```html
<!-- ==============================================================================
     MODÈLE : UNE SEMAINE DE SÉANCES (avec deux films)
     Où le coller : dans programmation_en_cours.html, juste sous la ligne
                    ▼▼▼ COLLEZ LA NOUVELLE SEMAINE JUSTE EN DESSOUS ▼▼▼
     Quoi copier  : de <section class="seance"> jusqu'à </section> inclus.
     À remplacer  : les dates dans <h2>, puis les informations de chaque film.
                    Pour un 3e film, copiez un bloc <article> ... </article>
                    de plus (voir aussi modeles/film.html).
     ============================================================================== -->

<section class="seance">
	<h2>Jeudi 5, dimanche 8, lundi 9 et mardi 10 novembre</h2>

	<article class="film">
		<img src="img/bg-img/films/nom_de_l_affiche.jpg" alt="" loading="lazy">
		<p class="categorie">Long métrage</p>
		<h3>« TITRE DU PREMIER FILM »</h3>
		<p class="realisateur">Prénom Nom</p>
		<p class="horaires">Jeu 13h30, Dim 19h45, Lun 13h30, Mar 19h45</p>
		<p>(Pays - année - durée avec Acteur 1, Acteur 2, Acteur 3)</p>
	</article>

	<article class="film">
		<img src="img/bg-img/films/nom_de_l_affiche.jpg" alt="" loading="lazy">
		<p class="categorie">Long métrage</p>
		<h3>« TITRE DU DEUXIÈME FILM »</h3>
		<p class="realisateur">Prénom Nom</p>
		<p class="horaires">Jeu 20h, Dim 11h, Lun 20h, Mar 16h30</p>
		<p>(Pays - année - durée avec Acteur 1, Acteur 2, Acteur 3)</p>
	</article>
</section>
```


# Partie 3 — À quoi ressemble une vraie page

Début du contenu de `programmation_en_cours.html` (le haut et le bas de la page, avant et après, ne se modifient pas) :

```html
<!-- ==============================================================================
     DÉBUT DU CONTENU DE LA PAGE « PROGRAMMATION EN COURS »
     Pour ajouter une semaine de séances :
       1. ouvrez modeles/semaine.html (et modeles/film.html pour chaque film)
       2. copiez tout le bloc, de <section class="seance"> à </section>
       3. collez-le juste sous la ligne ▼▼▼ plus bas (la semaine la plus récente en haut)
       4. remplacez les textes et le nom de l'image de l'affiche
     ============================================================================== -->
<main class="container acne-page">

<h1 class="acne-titre">3e Programmation 2025-2026</h1>
<p>Chaque film est précédé d'un court métrage</p>
<p>(plus de détail sur les courts <a href="programmation_courts_métrages.html">ici !</a>)</p>

<h2 class="acne-rubrique">Programme</h2>

<!-- ▼▼▼▼▼▼▼▼▼▼ COLLEZ LA NOUVELLE SEMAINE JUSTE EN DESSOUS (la plus récente en haut) ▼▼▼▼▼▼▼▼▼▼ -->

<section class="seance">
	<h2>Jeudi 29 octobre, dimanche 1er, lundi 2 et mardi 3 novembre</h2>

	<article class="film">
		<img src="img/bg-img/films/notre_salut.jpg" alt="" loading="lazy">
		<p class="categorie">Long métrage</p>
		<h3>« NOTRE SALUT »</h3>
		<p class="realisateur">Emmanuel Marre</p>
		<p class="horaires">Jeu 13h30, Dim 19h45, Lun 13h30, Mar 19h45</p>
		<p>(France - 2026 - 2h33 avec Swann Arlaud, Sandrine Blancke, Mathieu Perotto)</p>
	</article>

	<article class="film">
		<img src="img/bg-img/films/memoire_fille.jpg" alt="" loading="lazy">
		<p class="categorie">Long métrage</p>
		<h3>« MÉMOIRE DE FILLE »</h3>
		<p class="realisateur">Judith Godrèche</p>
		<p class="horaires">Jeu 20h, Dim 11h, Lun 20h, Mar 16h30</p>
		<p>(France - 2026 - 1h57 avec Tess Barthélemy, Valérie Dréville, Maïwène Barthélemy)</p>
	</article>
</section>
```
