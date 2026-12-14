---
name: photos-galerie
description: Ajouter des photos à la galerie du site ACNE (gallery.html), dans l'année existante ou dans une nouvelle année.
---

# Ajouter des photos à la galerie

1. `git pull`. Demande où sont les photos (un dossier du PC) et l'année.
2. Copie-les dans `img_originals/bg-img/annee_AAAA/` (crée le dossier si besoin),
   en gardant des noms sans espaces ni accents, puis
   `python technique_ne_pas_toucher/outils/reduire-images.py`.
3. Dans `gallery.html` :
   - année déjà présente : ajoute une ligne
     `<img src="img/bg-img/annee_AAAA/nom.jpg" loading="lazy">` par photo au
     début de son `<div class="galerie">` ;
   - nouvelle année : colle `modeles/annee-galerie.html` juste sous la ligne
     ▼▼▼ et retire `open` de l'année précédente.
4. Vérifie dans l'aperçu que les vignettes s'affichent et que le clic ouvre
   la photo en grand, puis `/publier`.
