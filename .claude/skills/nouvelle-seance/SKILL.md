---
name: nouvelle-seance
description: Ajouter une ou plusieurs séances (films de la semaine) à la programmation en cours du site ACNE, avec leurs affiches et les courts métrages associés.
---

# Ajouter une séance

1. `git pull`.
2. Rassemble les informations, en les demandant si elles manquent :
   - les dates de la semaine (ex. « Jeudi 5, dimanche 8, lundi 9 et mardi 10 novembre ») ;
   - pour chaque long métrage : titre, réalisateur·rice, horaires
     (format `Jeu 13h30, Dim 19h45, Lun 13h30, Mar 19h45`), ligne
     `(Pays - année - durée avec Acteurs)`, affiche ;
   - le court métrage de la semaine s'il y en a un : titre, réalisateur·rice,
     `Pays – Genre – année – durée`, résumé, image.
   Les infos peuvent venir d'un PDF ou d'un document fourni : lis-le et
   récapitule ce que tu as compris avant d'écrire.
3. Affiches : copie-les dans `img_originals/bg-img/films/` avec un nom en
   minuscules sans accents ni espaces, puis `python technique_ne_pas_toucher/outils/reduire-images.py`.
4. Dans `programmation_en_cours.html`, colle un bloc `<section class="seance">`
   (pars de `modeles/semaine.html`) **juste sous la ligne ▼▼▼**, puis remplis-le.
   Un `<article class="film">` par film ; supprime les lignes sans information.
5. Court métrage : bloc de `modeles/semaine-court-metrage.html`, à coller dans
   `programmation_courts_métrages.html` juste sous le `<summary>` du premier
   `<details class="programmation" open>`.
6. Termine avec la commande `/publier`.
