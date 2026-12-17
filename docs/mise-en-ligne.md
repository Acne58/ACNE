# Mise en ligne sur l'hébergement OVH (à faire une seule fois)

Le site est hébergé chez **OVH**, sur l'hébergement web de l'association, qui
est **relié au dépôt GitHub** : à chaque publication sur la branche `main`
(GitHub Desktop *Push origin*, ou Claude), GitHub prévient OVH, qui récupère
la nouvelle version. Plus de FTP, rien à envoyer à la main.

L'ordre conseillé :
**accès OVH → dépôt GitHub → nouveau dossier vide → relier Git → webhook → vérifier.**

## 1. Récupérer les accès OVH

Il faut, de la part de l'association :
- l'accès à l'**espace client OVH** (https://www.ovh.com/manager/) qui contient
  l'hébergement web et le domaine `acne-cine.com` ;
- les **identifiants FTP** de l'hébergement (dans l'espace client :
  *Web Cloud → Hébergements web → l'hébergement → onglet FTP - SSH*), utiles
  pour la sauvegarde facultative de l'étape 3.

Le domaine, la zone DNS et l'adresse `contact@acne-cine.com` **ne changent pas**.

## 2. Le dépôt GitHub

Deux possibilités :

- **Garder le dépôt actuel** `Flip437/ACNE` : rien à faire.
- **Le mettre sur le compte de l'association** (recommandé, pour qu'elle en
  soit propriétaire) :
  1. créer le compte GitHub de l'association (https://github.com/signup) ;
  2. dans le dépôt actuel : *Settings → General → Danger Zone →
     Transfer ownership*, saisir le nom du compte de l'association ;
     accepter le transfert depuis ce compte (e-mail de GitHub).
     Le transfert garde tout l'historique, et GitHub redirige l'ancienne
     adresse vers la nouvelle ;
  3. sur chaque ordinateur qui a déjà le site, mettre à jour l'adresse :
     `git remote set-url origin git@github.com:<compte-asso>/ACNE.git`
     (GitHub Desktop suit la redirection tout seul).

  Mieux vaut **transférer** que créer un nouveau dépôt vide : on garde
  l'historique et les possibilités d'annulation.

Ensuite, donner l'accès aux personnes qui modifieront le site :
*Settings → Collaborators → Add people*.

**Public ou privé ?** Le dépôt peut rester **public** (rien de confidentiel :
les originaux des images restent hors du dépôt), c'est le plus simple. S'il
devient privé, OVH demande en plus une clé de déploiement (voir étape 5).

## 3. Repérer le dossier de l'ancien site (et le sauvegarder si on veut)

Dans l'espace client : *Web Cloud → Hébergements web → l'hébergement →
onglet Mes sites*. La colonne **Dossier racine** indique le dossier
actuellement affiché pour `acne-cine.com` et `www.acne-cine.com`. C'est en
général `www` (le dossier créé par défaut par OVH), mais l'ancien développeur
a pu en choisir un autre : notez son nom.

Ce dossier ne sera **ni modifié ni effacé** (voir l'étape 4) : il sert
lui-même de sauvegarde sur le serveur. Une copie sur un ordinateur
(FileZilla, https://filezilla-project.org, avec les identifiants FTP) est
**facultative** ; elle devient utile le jour où l'on voudra supprimer
l'ancien dossier pour faire le ménage.

Les anciennes pages de films et les anciens PDF qui n'existent que sur le
serveur ne seront plus en ligne après la bascule. Si certains méritent d'être
gardés, les ajouter au dépôt (PDF dans `programmes/`).

## 4. Donner au site un dossier vide

OVH exige que le dossier du site soit **vide** au moment où on le relie à
GitHub. Plutôt que de vider le dossier de l'ancien site (`www` en général),
on fait pointer le domaine vers un **nouveau dossier** : l'ancien site reste
sur le serveur et permet de revenir en arrière en une minute.

1. Espace client : *Web Cloud → Hébergements web → l'hébergement → onglet
   Mes sites* (anciennement *Multisite*).
2. Sur la ligne `acne-cine.com` : bouton `⋮` → *Modifier* (ou *Configurer mon
   site*) → **Dossier racine** : `site-acne` → valider.
   Si le dossier n'existe pas, OVH le crée ; sinon, le créer vide par FTP.
3. Faire de même pour la ligne `www.acne-cine.com` (même dossier `site-acne`).

Le site affichera une page vide jusqu'à la fin de l'étape 5 : enchaîner
les étapes 4 et 5.

## 5. Relier le dossier au dépôt GitHub

1. Toujours dans *Mes sites*, ligne `acne-cine.com` : bouton `⋮` → groupe
   **Git** → **Configurer** (ou cliquer sur *Non configuré* dans la colonne Git).
2. Dans le panneau **Configuration git** :
   - **Dépôt** :
     - dépôt public : `https://github.com/<compte>/ACNE.git`
     - dépôt privé : `git@github.com:<compte>/ACNE.git`
   - **Branche** : `main`
   - **Dépôt privé seulement** : copier la clé affichée dans *Clé SSH (dépôt
     privé)*, puis sur GitHub : *Settings → Deploy keys → Add deploy key*,
     titre « OVH », coller la clé, **ne pas** cocher *Allow write access*,
     *Add key*.
3. Cliquer sur **Appliquer la configuration**. Le statut passe de
   *Configuration en cours…* à **Actif** (quelques minutes) : OVH a copié le
   site dans `site-acne`.

La liaison vaut pour tous les domaines qui pointent vers `site-acne`
(`acne-cine.com` et `www.acne-cine.com`).

## 6. Mise à jour automatique (webhook)

1. En bas du panneau **Configuration git** (ou `⋮` → Git → *Éditer*),
   section *Configurer votre déploiement automatique* : copier l'**URL de
   webhook**.
2. Sur GitHub, dans le dépôt : *Settings → Webhooks → Add webhook* :
   - **Payload URL** : l'URL copiée ;
   - **Content type** : `application/json` ;
   - **Secret** : vide ;
   - **SSL verification** : activée ;
   - **Which events…** : *Just the push event* ;
   - **Active** : cochée → *Add webhook*.
3. Test : ouvrir le webhook (*Edit*) → onglet *Recent Deliveries* → l'envoi
   `ping` doit avoir une réponse **200** (sinon *Redeliver* après avoir
   vérifié l'URL).

## 7. Vérifier

- Ouvrir https://acne-cine.com (Ctrl + F5) et vérifier :
  - le menu, le pied de page, les affiches ;
  - les pages dont le nom a un accent (Courts métrages, Adhésions) ;
  - la galerie (ouverture des photos en grand) ;
  - le PDF du programme sur l'accueil ;
  - le cadenas HTTPS (sinon : onglet *Mes sites*, activer le certificat SSL
    pour les deux lignes).
- Faire une petite modification, la publier, et vérifier qu'elle apparaît en
  ligne. En cas de doute : `⋮` → Git → **Voir les derniers logs**.

## En cas de problème

- **Le site n'est pas mis à jour après une publication** : `⋮` → Git →
  *Voir les derniers logs* ; on peut aussi lancer la mise à jour à la main :
  `⋮` → Git → **Déployer**. Vérifier dans GitHub (*Settings → Webhooks →
  Recent Deliveries*) que l'envoi a reçu une réponse 200.
- **Statut Git « Erreur »** : cliquer dessus. Causes habituelles : dossier pas
  vide, adresse du dépôt ou nom de branche erronés, clé de déploiement absente
  (dépôt privé).
- **Revenir à l'ancien site** : *Mes sites* → `⋮` → *Modifier* → remettre
  l'ancien dossier racine (noté à l'étape 3, `www` en général) pour les deux lignes. Le site Git reste dans `site-acne`.
- **Changer d'adresse de dépôt** (par exemple après un transfert vers le
  compte de l'association) : l'adresse ne se modifie pas. Il faut `⋮` → Git
  → *Supprimer*, en cochant *Vider le contenu du répertoire* (le dossier doit
  redevenir vide), puis refaire l'étape 5. Le plus simple est donc de
  **transférer le dépôt avant** de relier OVH.

Source : [OVHcloud – Configurer et utiliser Git avec son hébergement web](https://docs.ovhcloud.com/fr/guides/web-cloud/web-hosting/git-integration-webhosting).
