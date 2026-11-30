---
title: "Que sont les extensions Mihon / Aniyomi ? Comment ajouter des dépôts et installer des sources ?"
description: "Manga, vidéo et romans partagent un même système d'extensions de sources en ligne : extensions Mihon pour les mangas, extensions Aniyomi pour la vidéo (toutes deux des APK) et plugins LNReader pour les romans. Tout s'installe dans « Parcourir → Sources → Extensions » : Fushi n'intègre aucun dépôt, ajoutez donc d'abord vous-même l'URL d'un dépôt (ou importez un APK local), puis installez depuis la liste. Disponible sur Windows, macOS, Linux et Android, pas sur iOS."
category: "Extensions (Mihon / Aniyomi)"
order: 100
date: 2026-11-30
lang: fr
---

Fushi intègre un système d'extensions compatible avec [Mihon](https://mihon.app/), utilisé à la fois par les mangas et la vidéo, ainsi qu'un système distinct pour les romans :

- **Manga** : installez des APK d'extensions de sources de manga Mihon (famille Tachiyomi) ;
- **Vidéo** : installez des APK d'extensions de sources vidéo Aniyomi (extensions-lib 14–17) ; les épisodes sont lus dans le lecteur intégré ;
- **Romans** : installez des plugins [LNReader](https://github.com/LNReader/lnreader-plugins) pour lire en ligne ou télécharger des chapitres sous forme d'EPUB dans votre bibliothèque.

Une **extension** est un APK contenant une ou plusieurs **sources** (des adaptateurs pour un site web donné). Une fois l'extension installée, ses sources apparaissent dans la liste des sources en ligne ; la recherche et la récupération des listes de chapitres / épisodes sont assurées par la source auprès du site. Les extensions ne sont pas maintenues par Fushi : elles proviennent de **dépôts d'extensions** communautaires.

**Windows, macOS, Linux et Android sont pris en charge ; la version iOS n'a aucune fonction de sources en ligne, conformément aux règles de l'App Store.**

## Étape 1 : ouvrir la liste des extensions

Dans la barre du bas, **Parcourir → Sources**, passez à **Extensions** sur la droite, puis choisissez romans / manga / vidéo en haut. L'onglet « Sources » en haut de la bibliothèque de mangas, de la bibliothèque vidéo et de l'étagère est la même page.

Aucun des trois **n'intègre de dépôt d'extensions** (après une nouvelle installation, la liste des dépôts est vide ; les dépôts que vous utilisiez avant la mise à jour sont conservés comme des entrées ordinaires que vous pouvez supprimer). Pour installer une source, appuyez sur **Dépôts** dans l'en-tête et suivez l'une des deux voies :

- **Ajouter une boutique d'extensions** : collez l'URL d'un dépôt compatible Mihon / Aniyomi (généralement un lien se terminant par `index.min.json`). « This repository returned 0 extensions » signifie le plus souvent que l'URL pointe vers un index à l'ancien format ; utilisez la nouvelle URL fournie par le dépôt.
- **Importer un APK local** : vous avez déjà l'APK d'extension d'une source ? Importez directement le fichier.

## Étape 2 : installer une source

La liste des extensions peut être filtrée par **langue** (si vous apprenez le japonais : filtrez sur le japonais, généralement `ja`) et triée par popularité (nombre de téléchargements) ; chaque extension se déplie pour montrer les sources qu'elle contient.

- Appuyez sur **Installer**. La première extension d'un signataire affiche « Faire confiance au signataire de l'extension ? » avec le SHA-256 du signataire : les extensions exécutent du code avec les autorisations de Fushi, n'installez donc que des sources de confiance.
- Un doute ? Faites d'abord une **Prévisualisation** : elle exécute la source avant l'installation et affiche ses résultats de recherche et ses listes de chapitres / épisodes ; l'aperçu est en lecture seule et n'écrit rien dans votre bibliothèque tant que vous n'avez pas choisi d'installer.
- Plusieurs à la fois ? Utilisez **Installation groupée** ; quand le dépôt propose des versions plus récentes, **Tout mettre à jour**.

Les sources installées apparaissent dans **Parcourir → Sources → Sources** ; désactivez ou désinstallez les extensions que vous n'utilisez pas. Les réglages comme la qualité et la langue se trouvent dans les « Préférences de la source » de chaque extension.

## Une fois installée

- Manga : trouver → lire en ligne ou ajouter à l'étagère → reconnaître le texte, voir [Comment lire un manga en ligne et faire l'OCR du texte pour créer des cartes ?](/faq/manga-online.fr)
- Vidéo : trouver → appuyer sur un épisode → lire, voir [Comment regarder un anime en streaming via une source vidéo ?](/faq/anime-online.fr)
- Romans : « Lire en ligne » sur la page de l'œuvre, ou « Télécharger » une plage de chapitres sous forme d'un seul EPUB dans votre étagère.

## Situations courantes

- **Vérification du site** : certains sites sont derrière Cloudflare et affichent une page de vérification ; franchissez-la une fois à l'intérieur et le chargement reprend automatiquement.
- **Sites nécessitant une connexion** : la source propose « Se connecter » — connectez-vous sur le site puis appuyez sur « Terminé » pour conserver la session ; sur ordinateur, vous pouvez aussi « Importer depuis le navigateur » une session où vous êtes déjà connecté.
- **Rien trouvé / échec du chargement** : vérifiez d'abord que le site lui-même s'ouvre. « Effacer les données de la source » supprime les préférences et les cookies d'une source sans désinstaller l'extension.
- **Mises à jour des extensions** : quand le dépôt propose une version plus récente, la liste des extensions la signale — appuyez sur mettre à jour (si le rappel de mise à jour des extensions de manga est activé, le centre de mises à jour vous prévient aussi) ; changer l'URL du dépôt n'affecte pas les extensions installées.
