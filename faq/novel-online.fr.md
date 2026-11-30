---
title: "Comment lire des romans web en ligne dans Fushi avec les plugins LNReader, et les télécharger en EPUB dans ma bibliothèque ?"
description: "Fushi prend en charge les plugins de romans LNReader : ajoutez vous-même un dépôt de plugins, installez des sources de romans, puis recherchez et lisez des romans web en ligne avec consultation d'un toucher et création de cartes ; ou téléchargez une plage de chapitres en EPUB avec table des matières et illustrations pour la lire hors ligne depuis votre bibliothèque. Disponible sur Windows, macOS, Android et Linux ; iOS n'a pas cette fonction."
category: "Livres"
order: 64
date: 2026-11-30
lang: fr
---

Vous voulez vous entraîner à lire avec des romans web japonais sans copier des pages web à la main ? Fushi intègre un environnement d'exécution pour les plugins [LNReader](https://github.com/LNReader/lnreader-plugins) : chaque plugin correspond à un site de romans, et une fois installé, vous pouvez rechercher, parcourir les listes de chapitres et lire en ligne directement dans Fushi. Pendant la lecture, vous **touchez les mots pour les consulter et touchez le plus pour créer des cartes**, exactement comme avec un EPUB ordinaire, et la position de lecture et les statistiques sont enregistrées comme d'habitude. Pour lire hors ligne, téléchargez une plage de chapitres en un seul EPUB dans votre bibliothèque.

## D'abord, vérifiez votre plateforme

- **Windows, macOS, Android** : disponible.
- **Linux** : disponible ; les plugins s'exécutent sur WPE WebKit (inclus dans le Flatpak ; la version tar.gz utilise le WPE installé sur votre système, et si ce composant manque, la page des sources de romans vous indique ce qui manque et quoi installer).
- **iOS** : **non disponible**. Selon les règles de validation de l'App Store, la version iOS ne contient aucune source en ligne (ni manga, ni vidéo, ni roman) ; la bibliothèque, la lecture de livres locaux, les consultations et la création de cartes ne sont pas affectées. Pour lire des romans web sur iOS, téléchargez-les en EPUB sur un ordinateur et importez-les, ou lisez-les depuis l'ordinateur via l'[interconnexion Fushi](/faq/interconnect.fr).

## Étape 1 : ajouter un dépôt de plugins (Fushi n'en inclut aucun)

Les plugins LNReader sont des scripts tiers qui récupèrent du contenu sur des sites web ; Fushi ne les maintient pas. **Fushi n'inclut aucun dépôt de plugins de romans** : la liste est vide à la première ouverture, et vous devez ajouter vous-même un dépôt de confiance.

1. Ouvrez « Parcourir → Extensions » dans la barre du bas et choisissez « Romans » comme type de contenu en haut. Le sous-onglet « Extensions » de Livres est la même page.
2. Touchez « Dépôts » dans l'en-tête, puis « Ajouter une boutique d'extensions ».
3. Collez l'URL d'index du dépôt. L'index d'un dépôt LNReader est un fichier JSON (généralement nommé `plugins.min.json`) fourni par l'auteur du dépôt ; si l'adresse est incorrecte ou si le contenu n'est pas un index de plugins LNReader, une erreur s'affiche et rien n'est ajouté. Avant l'ajout, Fushi vous avertit de « n'ajouter que des dépôts de confiance » : les plugins sont des scripts qui s'exécutent sur votre appareil et visitent des sites web en votre nom, n'ajoutez donc pas de dépôts d'origine inconnue.

Plus tard, touchez « Actualiser les boutiques » quand un dépôt a des mises à jour ; si son adresse change, utilisez « Modifier l'URL du dépôt » ; quand vous n'en avez plus besoin, « Supprimer la boutique d'extensions ».

Une remarque pour les utilisateurs de longue date : les versions précédentes intégraient le dépôt officiel de LNReader. Si vous y aviez installé des plugins, il est conservé après la mise à jour comme une entrée de dépôt ordinaire que vous pouvez supprimer comme celles que vous avez ajoutées vous-même ; si vous ne l'avez jamais utilisé, il n'apparaît plus.

« Parcourir » n'apparaît pas dans la barre du bas ? « Parcourir » est un module de fonctionnalités que vous pouvez activer ou désactiver ; activez-le dans **Paramètres → Navigation et accueil → Modules de fonctionnalités**. Les sous-onglets « Sources » et « Extensions » de la page Livres ne dépendent pas de ce réglage.

## Étape 2 : installer des sources de romans

Une fois un dépôt ajouté, la liste des extensions affiche les plugins qu'il propose. Vous pouvez filtrer par « Langue » (choisissez le japonais si vous apprenez le japonais) et rechercher par nom de plugin.

- Touchez « Installer » pour un seul plugin, ou « Installation groupée » pour plusieurs à la fois ;
- Quand le dépôt a une version plus récente, touchez « Mettre à jour » ou « Tout mettre à jour ».

Les plugins installés apparaissent dans « Parcourir → Sources » (choisissez « Romans ») et dans le sous-onglet « Sources » de Livres. Épinglez ceux que vous utilisez souvent avec « Épingler en haut » ; si un plugin conserve des données comme des jetons de connexion et que vous voulez les effacer, utilisez « Effacer les données de la source » (le plugin reste installé).

## Étape 3 : rechercher et lire en ligne

Ouvrez une source :

- « Populaires » / « Récents » parcourent les classements du site, et « Rechercher des romans » en haut trouve des œuvres par mot-clé ; si le plugin le permet, il y a aussi des « Filtres » (genre, statut, etc.).
- Toucher une œuvre ouvre sa page de détail : couverture, auteur, statut (En cours, Terminé, En pause…), synopsis et la liste complète « Chapitres (N) ».

Touchez « Lire en ligne » pour l'ouvrir dans le lecteur de Fushi. La première fois que vous ouvrez une œuvre en ligne, Fushi crée le livre dans votre bibliothèque avec sa table des matières et sa couverture, et ne récupère le texte d'un chapitre sur le site que lorsque vous arrivez à ce chapitre : inutile d'attendre tout le livre. Les chapitres lus sont mis en cache ; si vous êtes hors ligne et ouvrez un chapitre non chargé, vous verrez « Ce chapitre n'a pas encore été chargé » : rouvrez le chapitre une fois reconnecté.

Un livre lu en ligne est simplement un livre ordinaire de votre bibliothèque : les modes paginé / défilement / roman visuel, le texte vertical et horizontal, les polices et les tailles fonctionnent tous (voir [Quel mode de lecture dois-je utiliser ?](/faq/reader-modes.fr) et [Réglages typographiques](/faq/reader-typography.fr)), et les consultations, la création de cartes et les statistiques de lecture sont exactement les mêmes qu'avec un EPUB ordinaire — voir [Comment lire des light novels EPUB dans Fushi ?](/faq/epub-reader.fr).

Pour suivre une œuvre sur la durée, touchez « Ajouter à la bibliothèque » sur sa page de détail ; pour les œuvres déjà dans votre bibliothèque, le bouton principal devient « Reprendre la lecture ». Vous n'en voulez plus ? Touchez « Retirer de la bibliothèque » — cela supprime aussi les chapitres en cache et votre progression de lecture.

## Étape 4 : télécharger une plage de chapitres en EPUB

La lecture en ligne dépend du site web. Pour être totalement hors ligne ou lire sur un autre appareil, téléchargez :

1. Touchez « Télécharger » sur la page de détail pour ouvrir la boîte de dialogue « Télécharger des chapitres » ;
2. Faites glisser le curseur de plage pour choisir le premier et le dernier chapitre ; la boîte de dialogue affiche « Les chapitres X–Y (N) seront enregistrés dans votre bibliothèque en un seul EPUB » ; pour toute l'œuvre, touchez « Tous les chapitres » ;
3. Touchez « Télécharger » ; la progression indique quel chapitre est en cours de récupération, puis « Construction de l'EPUB… » ; à la fin, on vous indique qu'il a été ajouté à la bibliothèque.

Vous pouvez aussi toucher « Télécharger à partir de ce chapitre » à côté d'un chapitre de la liste pour démarrer la plage à cet endroit.

Le résultat est un EPUB standard : **chaque titre de chapitre figure dans la table des matières**, et la couverture ainsi que les illustrations des chapitres sont incluses. Ensuite, c'est exactement comme un livre que vous auriez importé vous-même : plus de dépendance au site web, et vous pouvez même l'associer à un livre audio. Si un chapitre échoue en cours de téléchargement, on vous indique lequel, afin que vous puissiez relancer à partir de là ; annuler en cours de route ne laisse pas de demi-livre.

## Situations courantes

- **Invite de vérification du site** : le site utilise une vérification humaine comme Cloudflare et les requêtes du plugin ont été bloquées. Touchez le bouton « Vérification du site » qui apparaît et passez la vérification dans la page qui s'ouvre ; les requêtes suivantes reprennent le résultat automatiquement. Fushi n'affiche jamais de pages de vérification en arrière-plan — uniquement lorsque vous touchez le bouton.
- **Le site exige une connexion** : touchez « Se connecter » dans le menu « ⋯ » de la liste des sources ou dans le menu de la page de l'œuvre, puis connectez-vous dans la page qui s'ouvre ; les requêtes suivantes du plugin reprennent votre connexion automatiquement. Sur ordinateur, vous pouvez aussi utiliser « Importer depuis le navigateur » pour récupérer une session de votre navigateur système via l'extension de navigateur Fushi.
- **La page Sources indique qu'il n'y a pas encore de source de romans** : aucun plugin n'est installé ; installez-en un d'abord dans « Extensions ».
- **La liste des extensions est vide** : aucun dépôt n'a encore été ajouté — voir l'étape 1.
- **Rien trouvé / les chapitres ne se chargent pas** : en général le site a changé et le plugin n'a pas suivi ; attendez que le dépôt mette à jour le plugin et touchez « Mettre à jour ». Vous pouvez aussi utiliser « Ouvrir sur le site web » dans le menu de la page de détail pour vérifier si le site lui-même fonctionne.
- **Droit d'auteur** : les plugins aident seulement à accéder aux sites web ; le contenu provient des sites sources. Respectez les conditions d'utilisation de chaque site et privilégiez les plateformes où les auteurs publient eux-mêmes leurs œuvres.

Le manga et la vidéo ont des extensions de sources en ligne similaires ; pour leur fonctionnement, voir [Que sont les extensions Mihon / Aniyomi ?](/faq/mihon.fr). Vous n'avez pas encore installé Fushi ? Choisissez votre plateforme sur la [page de téléchargement](/fr/download).
