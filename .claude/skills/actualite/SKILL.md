---
name: actualite
description: Ajouter, modifier ou retirer une actualité ou un évènement sur la page d'accueil du site ACNE (annonce, soirée, débat, ciné-philo, bande-annonce YouTube).
---

# Actualités de l'accueil

Les actualités sont dans `index.html`, sous la ligne ▼▼▼ « COLLEZ LES
NOUVELLES ACTUALITÉS », les plus récentes en haut. Deux formats, dans `modeles/` :

- **Annonce** (`modeles/annonce.html`) : `<div class="annonce">` avec un `<p>`
  et éventuellement un bouton `<a href="..." target="_blank">Cliquer ici</a>`.
- **Évènement** (`modeles/evenement.html`) : `<article class="evenement">` avec
  la bande-annonce YouTube (`<iframe src="https://www.youtube.com/embed/<identifiant>" ...>`),
  catégorie, titre, réalisateur·rice, date/heure/lieu, description.
  L'identifiant YouTube est la partie après `v=` ou `youtu.be/` du lien fourni.

1. `git pull`, puis demande le texte, la date, le lieu et le lien de la
   bande-annonce si c'est un évènement.
2. Propose de retirer les actualités dont la date est passée.
3. Aperçu, puis `/publier`.
