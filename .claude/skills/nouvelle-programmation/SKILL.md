---
name: nouvelle-programmation
description: Passer à une nouvelle programmation du site ACNE (ex. « 2e programmation 2026-2027 ») - archiver la programmation en cours dans les archives et repartir d'une page vide, avec le nouveau PDF du programme.
---

# Nouvelle programmation

1. `git pull`. Demande le nom exact de la nouvelle programmation
   (ex. « 2e programmation 2026 - 2027 ») et le PDF du programme s'il existe.
2. **Archiver l'actuelle** dans `programmation_passee.html` : colle
   `modeles/programmation.html` juste sous la ligne ▼▼▼, mets dans `<summary>`
   le nom de la programmation qui se termine (le `<h1 class="acne-titre">` de
   `programmation_en_cours.html`) et remplace la semaine d'exemple par toutes
   ses `<section class="seance">`. Retire `open` de l'ancien premier `<details>`.
3. **Vider la programmation en cours** : change le `<h1 class="acne-titre">` et
   supprime les anciens blocs de séances. Ajoute les nouvelles séances si on
   te les donne (voir `/nouvelle-seance`).
4. **Courts métrages** : dans `programmation_courts_métrages.html`, colle
   `modeles/programmation.html` sous la ligne ▼▼▼ pour la nouvelle
   programmation et retire `open` de l'ancienne.
5. **PDF** : copie-le dans `programmes/` (nom sans espaces ni accents) et mets à
   jour le lien « Retrouvez la … programmation en version téléchargeable » dans
   les actualités de `index.html`.
6. Vérifie avec l'aperçu que les accordéons s'ouvrent et se ferment, puis `/publier`.
