# Modifier le site à la main

Ce guide explique comment mettre à jour le site en modifiant directement les
fichiers, sans connaissance particulière. Le principe : **on copie un modèle,
on le colle au bon endroit, on remplace les textes.**

## Les outils (à installer une fois)

- **VS Code** (https://code.visualstudio.com), gratuit, pour modifier les
  fichiers. Il colore le HTML : le texte à modifier se distingue des balises
  (`<h3>`, `</article>`…). N'utilisez pas le Bloc-notes ni Word.
- **Chrome** (ou un autre navigateur), pour voir le résultat avant de publier.
- **GitHub Desktop** (https://desktop.github.com), pour mettre en ligne.
- **PowerToys** (https://learn.microsoft.com/fr-fr/windows/powertoys/), pour réduire les photos :
  clic droit sur les images → *Redimensionner avec Image Resizer* → taille
  *Grande*. Une photo de téléphone (5 Mo) devient une image de quelques
  centaines de Ko, sinon le site devient très lent.

### Préparer VS Code (une seule fois)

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

## Le rangement du dossier du site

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

## Où se trouve quoi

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

## Les recettes

### Ajouter une semaine de séances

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

### Ajouter le court métrage de la semaine

`modeles/semaine-court-metrage.html`, à coller dans
`programmation_courts_métrages.html`, juste sous la ligne `<summary>` de la
programmation en cours (la première, celle qui contient le mot `open`).

### Changer de programmation (ex. passer à la 2e programmation)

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

### Ajouter une actualité ou un évènement

`modeles/annonce.html` (texte, avec ou sans bouton) ou
`modeles/evenement.html` (avec bande-annonce YouTube), à coller dans
`index.html` sous la ligne ▼▼▼. Pensez à supprimer les actualités passées
(tout le bloc, de `<div class="annonce">` à `</div>`, ou de
`<article class="evenement">` à `</article>`).

### Ajouter des photos à la galerie

1. Réduisez les photos avec PowerToys, puis copiez-les dans
   `img/bg-img/annee_AAAA/`.
2. Dans `gallery.html`, ajoutez une ligne par photo dans le bloc de l'année :
   `<img src="img/bg-img/annee_2026/nom_de_la_photo.jpg" loading="lazy">`
3. Nouvelle année : `modeles/annee-galerie.html`, sous la ligne ▼▼▼.

## Vérifier avant de publier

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

## Mettre en ligne

Dans GitHub Desktop :
1. la colonne de gauche liste les fichiers modifiés ;
2. en bas à gauche, écrivez un petit résumé (« Séances du 5 novembre ») et
   cliquez sur **Commit to main** ;
3. cliquez sur **Push origin** en haut.

Le site est à jour 1 à 2 minutes plus tard. Toutes les versions précédentes
sont conservées : en cas d'erreur, on peut toujours revenir en arrière
(dans GitHub Desktop, onglet *History*, clic droit sur la modification →
*Revert changes in commit*).

## Demander de l'aide à Claude (gratuit)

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
