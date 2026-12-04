# Note de livraison — maquette du site de Maître Cloé Augustyn

Suite à la revue du vendredi 4 décembre. Prochaine revue : vendredi 11 décembre, 9 h 30.

- Maquette en ligne : https://fabiencollet64.github.io/cloeaugustyn/ (redirige vers `maquette/`)
- Fichiers : `maquette/` (8 pages HTML, `css/style.css`, `js/script.js`, `images/`, `fonts/`)
- Captures : `captures/` (chaque page en 1440 px et 375 px, l'accueil aussi en 768 px)
- Version 2 (verte), abandonnée mais conservée : `archives/version-2-verte/`

Toutes les pages sont en `noindex, nofollow`, ont un seul H1, un `title` et une méta description propres.
Dans la maquette, **le surlignage jaune signale ce qui est à faire valider par Cloé** (pages Honoraires, Mentions légales, Politique de confidentialité, Gestion des cookies).

## 1. Ce qui a changé sur la page d'accueil

| Demande | Ce qui a été fait |
|---|---|
| Nom | « Cabinet Augustyn » remplacé partout par « Cloé Augustyn » ou « Maître Cloé Augustyn » : en-tête, titres, pied de page, `title`, méta description, données structurées, texte alternatif, case de consentement du formulaire, nom des fichiers du logo. |
| H1 | Inchangé : « Avocate en droit de la famille à Paris ». |
| Présentation | Ligne « Avocate dédiée au droit de la famille à Paris ». Texte réduit à deux paragraphes de Cloé (le 1er et le 3e de son texte, non réécrits), bouton « En savoir plus » vers la page À propos. Photo fixe et texte qui défile conservés. |
| Domaines | Mise en page inchangée. Chaque « En savoir plus » pointe vers l'ancre du domaine sur la page Domaines d'intervention. |
| Honoraires | Encart conservé, second bouton « Consulter les honoraires » vers la page Honoraires. |
| Témoignages | Refaits en carrousel : un avis à la fois dans un panneau translucide (flou + transparence), sur une des photos de forêt du carrousel d'en-tête, floutée et presque monochrome. Flèches, compteur « 1 / 4 », défilement au doigt et au clavier, pas de défilement automatique. La hauteur du panneau suit la longueur de l'avis : le rendu tient avec 3 avis comme avec 15. |
| Contact | Plus de seconde photo : panneaux translucides posés sur une carte interactive OpenStreetMap (bibliothèque Leaflet hébergée sur le site), teintée aux couleurs du site, repère et étiquette sur le 3 rue Geoffroy-Marie, lien « Voir sur la carte ». Aucun appel à Google Maps, aucun cookie. Sans JavaScript, une image fixe du plan s'affiche à la place. Formulaire inchangé. |
| Pied de page | Téléphone 06 38 93 50 21 ajouté aux coordonnées (cliquable). Il figure aussi dans le bloc contact. |
| Signature | « Site réalisé par Collet Marketing » en bas du pied de page, sur toutes les pages. Sans lien pour l'instant : l'adresse du site de l'agence est à fournir. |
| Menu | Accueil, À propos, Domaines d'intervention, Honoraires, puis le bouton « Prendre contact » (seul accès au contact dans le menu, il mène au formulaire). |
| Images | Toutes les photos de forêt remplacées (voir point 2). |

## 2. Images retenues et sources

Toutes viennent d'Unsplash (licence Unsplash, usage commercial libre, sans personne à l'image), converties en WebP. Originaux dans `contenus/images/unsplash/`.

| Emplacement | Fichier | Photo | Auteur | Source |
|---|---|---|---|---|
| Carrousel d'accueil 1 | `accueil-1-2400.webp` (2400 px) | Sun shining through the trees | Sander Mathlener | https://unsplash.com/photos/1HW6B-huMc8 |
| Carrousel d'accueil 2, et fond flouté des témoignages | `accueil-2-2400.webp`, `temoignages-fond.webp` | Sunbeams in the forest, Golden Ears Park | Ron Otsu | https://unsplash.com/photos/62_2KGyX13E |
| Carrousel d'accueil 3 | `accueil-3-2400.webp` | Sunny autumn forest | Julian Hochgesang | https://unsplash.com/photos/uSdvhL8pEEI |
| Le couple et la séparation | `domaine-couple-separation.webp` | Rotting leaves on a forest path | Charles Black | https://unsplash.com/photos/F7HGqkkMYAU |
| Les enfants et l'autorité parentale | `domaine-enfants.webp` | Conifer sapling (photo déjà utilisée sur le site actuel) | Matthew Smith | https://unsplash.com/photos/Rfflri94rs8 |
| Le droit pénal de la famille | `domaine-droit-penal.webp` | Sun shining on forest floor | Janus Clemmensen | https://unsplash.com/photos/jGbSl2lXcoU |
| Le droit international de la famille | `domaine-droit-international.webp` | Vast green forest | Rhema Kallianpur | https://unsplash.com/photos/t0GpJ2cdJuo |
| L'état civil et la filiation | `domaine-etat-civil-filiation.webp` | Root-covered path through green forest | Ales Krivec | https://unsplash.com/photos/4k-U1Wp2d00 |
| Plan du quartier | carte interactive ; `carte-cabinet.webp` en secours sans JavaScript | Tuiles OpenStreetMap | © les contributeurs d'OpenStreetMap (mention affichée sur la carte) | https://www.openstreetmap.org/copyright |

Chaque version mobile du carrousel fait 1000 px de large. Chaque image a un texte alternatif.

Réserves :
- Je n'ai pas pu parcourir le site Unsplash lui-même (il bloque les accès automatisés). Les photos ont été choisies dans un catalogue public de photos Unsplash, les titres, auteurs et liens ci-dessus en proviennent. **À faire avant mise en ligne : ouvrir chaque lien pour confirmer l'auteur et la licence.**
- Deux photos de domaines sont plus sombres que les autres (droit pénal, état civil) : à remplacer si Cloé les trouve trop sombres.

## 3. Textes que j'ai écrits moi-même

Tout le reste est repris du site actuel.

- **Accueil** (déjà présents à la première revue) : accroche du bandeau, encart « Premier rendez-vous » (paragraphe et trois points), intitulés et messages du formulaire, phrase « Le cabinet reçoit uniquement sur rendez-vous ». Nouveau : surtitres (« À propos », « Avis publiés sur Google »), libellés des boutons.
- **À propos** : aucun texte de fond. Seuls les titres « Parcours » et l'encart de prise de contact.
- **Domaines d'intervention** : intitulés « Sur cette page », « Pour aller plus loin », « Vue d'ensemble », « Questions fréquentes ». Titres de sections alignés sur ceux de l'accueil.
- **Honoraires** (surlignés) : « Le cabinet ne pratique pas d'honoraires au forfait pour le suivi d'un dossier. » et « Le premier rendez-vous donne lieu à un honoraire forfaitaire de 250 € HT, soit 300 € TTC. »
- **Politique de confidentialité** (surlignés) : tableau des données du formulaire, finalités, base légale, proposition de durée de conservation, phrase sur les prestataires techniques, renvoi vers la page cookies.
- **Gestion des cookies** (surlignés) : section « Cookies déposés par ce site ».
- **Mentions légales** (surlignés) : notes de mise à jour éditeur et hébergeur, ajout « Profession réglementée ».
- Méta descriptions et `title` de toutes les pages, textes alternatifs.

## 4. Textes repris et modifiés à la marge

- « Le Cabinet Augustyn » remplacé par « Maître Cloé Augustyn » ou « le cabinet » (introduction de la page Domaines, droit pénal).
- « Me Augustyn » écrit « Maître Augustyn ».
- Émojis retirés (💡, 🔗, 📅), « Le conseil de Maître Augustyn » présenté en encadré.
- Fautes corrigées : « divoce » dans un avis, « Etablissement », adresse mail de l'article 6 des mentions légales (« ca@augustyn avocat.com »).
- Blocs répétés en bas de chaque page de domaine non repris : « Une approche fondée sur la confiance et la transparence », avis clients, « Prendre contact » (ils existent déjà ailleurs sur le site).

## 5. Page Domaines d'intervention : passages trop longs à raccourcir

Rien n'a été réécrit. Chaque section montre le texte de la page « Domaines » actuelle (accroche, deux ou trois paragraphes, liste). Le texte détaillé de chaque sous-page actuelle est repris en entier, replié sous « Pour aller plus loin ».

| Domaine | Longueur du texte détaillé | Mentions de « Maître / Cloé Augustyn » |
|---|---|---|
| Couple et séparation | environ 1 150 mots | 10 |
| Enfants et autorité parentale | environ 1 260 mots | 9 |
| Droit pénal de la famille | environ 900 mots | 7 |
| Droit international de la famille | environ 1 770 mots | 12 |
| État civil et filiation | environ 780 mots | 5 (et 6 « le cabinet ») |

Passages à raccourcir en priorité :

1. **Les paragraphes d'introduction de chaque sous-page** (« Vue d'ensemble ») : ils redisent ce que la section vient de dire et commencent presque tous par « Maître Cloé Augustyn, avocate en droit de la famille à Paris, … ». Candidats à la suppression pure.
2. **Les sous-parties « L'accompagnement de Maître Cloé Augustyn », « Votre accompagnement avec Maître Augustyn », « Un accompagnement juridique sur mesure », « Un accompagnement sécurisé et personnalisé », « Une stratégie juridique adaptée à chaque situation », « Approche du cabinet »** : elles parlent du cabinet et non de la situation du lecteur. À fusionner en une phrase par domaine.
3. **Droit international** (le plus long) : la formule « Maître Cloé Augustyn, avocat·e au barreau de Paris » revient trois fois ; les parties « Mariage, séparation et succession à l'international » et « Reconnaissance et exécution des décisions étrangères » se terminent chacune par un paragraphe « Maître Augustyn vous assiste… » par sous-titre (7 au total).
4. **Couple et séparation** : la partie « Le Divorce » répète deux fois la liste des points à régler (enfants, patrimoine, logement…).
5. **Enfants** : chaque sous-partie se termine par « Maître Augustyn vous accompagne / vous assiste… » ; à garder une fois.
6. **Les quatre « Questions fréquentes »** de chaque domaine sont courtes et utiles : à garder.

Points de déontologie à faire relire par Cloé dans ces textes repris :
- « Forte d'une formation exigeante au sein de cabinets parisiens de renom » (À propos).
- « la solution la plus rapide, la plus souple et la moins conflictuelle » (divorce par consentement mutuel) : superlatifs, même s'ils qualifient une procédure.
- « agir vite, protéger efficacement et restaurer l'équilibre familial » (droit pénal) : peut se lire comme une promesse de résultat.
- Les délais de la FAQ (« 2 à 4 mois pour un divorce amiable, 12 à 18 mois pour un divorce judiciaire ») et la peine citée pour la non-représentation d'enfant : à vérifier.
- Les avis clients contiennent des éloges (« efficacité remarquable », « Excellente avocate ») : ce sont les mots des clients, mais Cloé doit confirmer qu'elle souhaite les afficher.

## 6. Points à faire valider par Cloé

**Honoraires**
1. Le site actuel écrit « Le premier rendez-vous est gratuit. » Cette phrase est remplacée par l'honoraire forfaitaire de 250 € HT (300 € TTC). Formulation surlignée à valider.
2. La phrase suivante du site actuel est conservée : « Les consultations sont facturées sur la base du temps passé selon un taux horaire fixé à 250 € HT ». À confirmer : elle cohabite avec le forfait du premier rendez-vous.
3. Phrase ajoutée « Le cabinet ne pratique pas d'honoraires au forfait pour le suivi d'un dossier » : à valider ou retirer.
4. « des articles L.612-1 du Code de la consommation » : texte d'origine, à faire corriger par Cloé (un seul article cité).

**Politique de confidentialité**
5. Durée de conservation des données du formulaire : à fixer (proposition entre crochets, 12 mois).
6. Base légale retenue : le consentement (case cochée).
7. Prestataires techniques : hébergeur et service d'envoi des messages du formulaire, à nommer.
8. Passages d'origine surlignés car ils semblent inadaptés : paragraphe sur la loi californienne (CCPA), interdiction de faire des liens vers le site, « licenciement de l'employé », « acheteurs potentiels de cette société », phrase contradictoire sur le partage avec des tiers, âge de 15 ans attribué au RGPD, « Cloé Augustyn ou l'un de ses employés sera tenu responsable de tout problème découlant de ce site ».
9. Date d'entrée en vigueur (26 janvier 2024) à mettre à jour. La mention « © DocumentsLégaux™ » du modèle d'origine a été retirée.

**Cookies**
10 bis. La carte charge ses images depuis les serveurs d'OpenStreetMap : pas de cookie, mais l'adresse IP du visiteur leur est transmise. C'est indiqué (surligné) sur la page Gestion des cookies. Si Cloé préfère Google Maps, il faudra un bandeau de consentement ou un chargement au clic.
10. La maquette ne dépose aucun cookie. Le site actuel liste Google Analytics, Tag Manager, AdSense, Remarketing, Ads Conversion et DoubleClick : à conserver seulement si ces outils sont réinstallés, auquel cas il faudra un bandeau de consentement.

**Mentions légales**
11. Éditeur (aujourd'hui « Ta Webmaster ») et hébergeur (aujourd'hui Planet Hoster) à mettre à jour.
12. Ajout proposé : mentions propres à la profession (Barreau de Paris, RIN, n° de TVA, assurance RCP).
13. Téléphone et adresse mail affichés dans les mentions légales : à confirmer.

**Autres**
14. L'adresse mail n'est affichée nulle part ailleurs que dans les pages légales (seul le téléphone a été remis, comme demandé). À confirmer.
15. Avis : je n'ai pas pu lire la fiche Google directement. Les quatre avis affichés sont ceux que le site actuel reprend de Google (P. B., Y. P., O. S., J. R.). La fiche en compte 7 (note 3,9/5, non affichée) : **Cloé doit fournir ou valider la liste des avis à publier**. Un cinquième avis (L. L.) n'a pas de texte.
16. Choix des deux paragraphes de présentation repris sur l'accueil.
17. Choix des photos (point 2).
18. Parcours de la page À propos (repris de l'ancienne page « Présentation ») : à confirmer, notamment les dates.

## 7. Remarques pour la suite

- Le site de référence pour les avis est celui de Maître Cyrielle **Dufloux** (dufloux-avocats.com), et non « Duflot ».
- Le formulaire n'envoie rien : il montre le parcours (erreurs, message « Autre », confirmation).
- Structure prête pour WordPress : sections délimitées par des commentaires, en-tête et pied de page identiques sur toutes les pages, bloc contact identique sur l'accueil et la page Contact.
- Non vérifié : rendu sur de vrais téléphones et sur Safari (contrôle fait sur Chromium, en 375, 768 et 1440 px).
