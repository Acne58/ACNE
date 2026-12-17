# Installer le PC du président (une seule fois)

À suivre dans l'ordre, de préférence à deux : la personne qui connaît le site
et le président. Compter environ 45 minutes. Il faut une connexion internet et
l'adresse e-mail du président.

À la fin, le président aura :

| Outil | À quoi il sert |
|---|---|
| **GitHub Desktop** | récupérer le site, puis le mettre en ligne |
| **VS Code** | modifier les pages |
| **Chrome** | voir le résultat avant de publier |
| **PowerToys** | réduire les photos et les affiches |
| **Claude** (gratuit) | poser des questions sur la modification du site |

Le dépôt du site est `Flip437/ACNE` sur GitHub (ou `<organisation>/ACNE` s'il a
été transféré à l'association, voir [mise-en-ligne.md](mise-en-ligne.md)).

## 1. Compte GitHub et accès au site

1. Sur https://github.com, cliquez sur **Sign up** et créez un compte gratuit
   avec l'adresse e-mail du président. Notez l'identifiant et le mot de passe.
2. **Donner l'accès au dépôt** (à faire par le propriétaire du dépôt) :
   - dépôt personnel : sur la page du dépôt, *Settings → Collaborators →
     Add people*, et saisissez l'identifiant du président ;
   - dépôt de l'association : *Organisation → People → Invite member*.
3. Le président reçoit un e-mail d'invitation : cliquez sur **Accept invitation**.

## 2. GitHub Desktop et récupération du site

1. Téléchargez et installez https://desktop.github.com.
2. Au premier lancement, cliquez sur **Sign in to GitHub.com** : le navigateur
   s'ouvre, connectez-vous avec le compte du président et cliquez sur
   *Authorize*. Revenez dans GitHub Desktop.
3. À l'écran *Configure Git*, laissez le nom et l'adresse e-mail proposés
   (ou mettez le nom du président) et validez. C'est le nom qui apparaîtra
   dans l'historique des modifications.
4. **File → Clone repository…**, onglet *GitHub.com* : choisissez **ACNE**.
   Dans *Local path*, choisissez `Documents\ACNE`, puis **Clone**.
   Le téléchargement (environ 70 Mo) prend quelques minutes.

Le site est maintenant dans `Documents\ACNE`. C'est le seul dossier à utiliser
désormais ; ne le copiez pas ailleurs.

## 3. VS Code

1. Téléchargez et installez https://code.visualstudio.com (laissez les options
   par défaut ; cocher *Ajouter l'action « Ouvrir avec Code »* est pratique).
2. Au premier lancement, acceptez le passage **en français** (sinon : icône
   des extensions à gauche, cherchez *French Language Pack*, *Install*, puis
   redémarrez VS Code).
3. **Fichier → Ouvrir le dossier…** → `Documents\ACNE`. À la question
   « Faites-vous confiance aux auteurs des fichiers de ce dossier ? », répondez
   **Oui, je fais confiance aux auteurs**.
4. Si VS Code propose d'installer des extensions ou de se connecter à
   Copilot, **refusez** (*Ne plus afficher*).
5. Vérifiez : à gauche, on voit les dossiers (`docs`, `img`, `modeles`,
   `programmes`, `films`, `technique_ne_pas_toucher`) puis les pages `.html`.

Les réglages du site s'appliquent tout seuls : enregistrement automatique,
pas de remise en forme du texte, dossier `technique_ne_pas_toucher` en
lecture seule.

## 4. Chrome

1. Si Chrome n'est pas installé : https://www.google.com/chrome.
2. Dans l'explorateur Windows, ouvrez `Documents\ACNE` et faites un clic
   droit sur `index.html` → *Ouvrir avec* → *Google Chrome* (cochez
   « Toujours utiliser cette application » pour que le double-clic ouvre
   ensuite Chrome).
3. **Vérifiez** que la page s'affiche avec le **menu rouge en haut**, le texte
   de bienvenue et le **pied de page** en bas. Cliquez sur *Programmation →
   Programmation en cours* : les affiches doivent apparaître.

Si le menu ou le pied de page manquent, prévenez la personne qui s'occupe du
site avant d'aller plus loin.

## 5. PowerToys (réduire les images)

1. Ouvrez le **Microsoft Store**, cherchez **PowerToys**, cliquez sur
   *Installer* (ou https://learn.microsoft.com/fr-fr/windows/powertoys/).
2. Lancez PowerToys une fois et vérifiez que **Image Resizer** est activé.
3. Essai : clic droit sur une photo → *Redimensionner avec Image Resizer*
   (sous Windows 11, d'abord *Afficher d'autres options*) → taille **Grande**
   → *Redimensionner*. Une copie réduite apparaît à côté de l'original.

## 6. Claude gratuit (pour poser des questions)

1. Installez Claude : https://claude.ai/download, et créez un compte gratuit.
2. **Projets → Nouveau projet**, nommez-le « Site ACNE ».
3. Dans les connaissances du projet, ajoutez le fichier
   `Documents\ACNE\docs\aide-pour-claude.md`.
4. Essai : dans ce projet, demandez *« Comment j'ajoute un film à la
   programmation en cours ? »*. La réponse doit citer `modeles/film.html` et
   `programmation_en_cours.html`.

## 7. Essai complet (à faire ensemble)

1. Dans **GitHub Desktop**, cliquez sur **Fetch origin** (en haut) pour
   récupérer la dernière version. *À faire à chaque fois avant de modifier.*
2. Dans **VS Code**, ouvrez `index.html` et ajoutez un mot dans le texte de
   bienvenue (entre `<p>` et `</p>`).
3. Dans **Chrome**, sur la page d'accueil, appuyez sur **F5** : le mot apparaît.
4. Dans **GitHub Desktop**, le fichier `index.html` apparaît à gauche avec la
   modification en vert. En bas à gauche, écrivez « Essai », cliquez sur
   **Commit to main**, puis sur **Push origin** en haut.
5. Annulez l'essai : onglet **History**, clic droit sur « Essai » →
   **Revert changes in commit**, puis **Push origin**.
   Le mot a disparu de `index.html`.

Si le site public est déjà branché sur le dépôt, on peut aussi vérifier
entre les étapes 4 et 5 que le mot apparaît sur https://acne-cine.com
(quelques minutes après, Ctrl + F5 pour actualiser).

## Ensuite

Le guide du quotidien est [modifier-le-site.md](modifier-le-site.md) :
recettes, modèles à copier-coller, vérifications et mise en ligne.
Mettez un raccourci vers ce fichier (ou une version imprimée) à portée de main.
