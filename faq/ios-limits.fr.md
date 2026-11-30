---
title: "Comment installer Fushi sur iOS ? Pourquoi n'y a-t-il pas de Découvrir ni de sources en ligne sur iPhone ?"
description: "Fushi pour iPhone / iPad s'installe via TestFlight et nécessite iOS 15.1 ou plus récent. À cause des règles de validation de l'App Store, la version iOS n'a pas de module Parcourir : pas de page Découvrir, pas de sources en ligne de manga / vidéo / romans et pas de centre de téléchargements. Les romans légers, mangas et animes importés localement fonctionnent comme d'habitude, et la recherche et la création de cartes, la révision Fushi, les serveurs multimédias et l'interconnexion sont tous là ; la page Jeux est un client de streaming."
category: "Installation et configuration"
order: 41.4
date: 2026-11-30
lang: fr
---

Fushi sur iPhone et iPad s'installe via **TestFlight** et nécessite **iOS 15.1 ou plus récent**. C'est la même interface, le même lecteur et le même player que sur les autres plateformes, mais les règles de l'App Store excluent quelques types de fonctions. Ci-dessous : d'abord l'installation, puis ce qui manque, pourquoi, et comment contourner.

## Comment l'installer sur iPhone / iPad ?

1. Installez l'app **TestFlight** d'Apple depuis l'App Store.
2. Sur votre iPhone / iPad, ouvrez le lien d'invitation public TestFlight de Fushi : [testflight.apple.com/join/j88d69jx](https://testflight.apple.com/join/j88d69jx) (la ligne iOS de la [page de téléchargement](/fr/download) indique aussi « Installer via TestFlight »).
3. Dans TestFlight, touchez « Accepter » → « Installer » ; Fushi apparaît ensuite sur votre écran d'accueil.
4. Le premier lancement ouvre l'assistant de démarrage : choisissez la langue et le thème, sélectionnez les fonctions, installez le pack recommandé et choisissez « Mode de révision ». Par défaut, c'est la **révision Fushi**, intégrée aussi sur iOS ; les cartes que vous créez vont directement en révision. Voir [Puis-je réviser sans Anki ?](/faq/srs.fr)
   - **Si vous préférez continuer avec Anki** : touchez « Utiliser Anki à la place… » à cette étape ; sur iOS, cela connecte AnkiMobile. Voir [Comment connecter Anki ?](/faq/anki.fr)

**Mises à jour** : les nouvelles versions sont distribuées via TestFlight, généralement quelques jours après les autres plateformes (elles passent d'abord par le traitement d'Apple). Dans Fushi, allez dans **Réglages → Système et à propos** et touchez « Vérifier les mises à jour » ; s'il y a une nouvelle version, un bouton « Ouvrir TestFlight » vous y emmène pour mettre à jour. iOS n'autorise pas l'installation depuis l'app, il n'y a donc pas d'interrupteur « Installer automatiquement les mises à jour ».

GitHub Releases propose aussi un `fushi-<version>-ios.ipa`. Ce paquet est **non signé** et ne s'adresse qu'à ceux qui signent et installent eux-mêmes leurs apps (sideload) ; tous les autres doivent utiliser TestFlight. Une installation en sideload offre les mêmes fonctions que celle de TestFlight : les limitations ci-dessous s'y appliquent aussi.

## Quelles fonctions manquent sur iOS ?

La version iOS n'a pas de module **Parcourir**. Concrètement, rien de ce qui suit n'est disponible sur iPhone / iPad :

| Ce qui manque | Ce que c'est sur les autres plateformes |
|---|---|
| **Découvrir** | L'onglet « Découvrir » du module Parcourir, ainsi que le sous-onglet « Découvrir » de chaque page de bibliothèque (livres, manga, vidéo, jeux) ; les sources de découverte externes intégrées et les indexeurs de ressources vidéo (les serveurs dont vous saisissez vous-même l'adresse — OPDS, AList / OpenList, Kavita, Audiobookshelf — ne sont pas concernés et peuvent toujours être parcourus, lus et téléchargés sur l'appareil) |
| **Sources de manga en ligne** | Extensions Mihon et téléchargements de volumes mokuro.moe ; voir [Comment lire des mangas en ligne et extraire le texte par OCR pour créer des cartes ?](/faq/manga-online.fr) |
| **Sources vidéo en ligne** | Extensions Aniyomi ; voir [Comment regarder un anime en streaming via une source vidéo ?](/faq/anime-online.fr) |
| **Sources de romans en ligne** | Plugins LNReader |
| **Centre de téléchargements** | La file de téléchargement BitTorrent / magnet / liens directs, y compris un qBittorrent externe |
| **Sources de musique en ligne** | Les sources par plugin du module musique qui se connectent à des plateformes musicales tierces, et la source YouTube intégrée (votre bibliothèque locale et vos propres serveurs Jellyfin / Subsonic fonctionnent comme d'habitude) |
| **Déchiffrement AACS des Blu-ray** | Les disques Blu-ray chiffrés ne peuvent pas être lus directement (les copies déchiffrées et les disques non chiffrés se lisent comme d'habitude) |

Le « téléchargement par IA », qui se trouve sur la page Découvrir, disparaît lui aussi ; voir [Qu'est-ce que le téléchargement par IA ?](/faq/ai-download.fr)

## Pourquoi manquent-elles ? Ce n'est pas parce qu'iOS en est incapable

Rien de tout cela n'est techniquement impossible : le même code tourne sur Android, Windows et macOS. La raison est que les **règles de validation de l'App Store n'autorisent pas** ces types de fonctions : les index de contenu et sources torrent tiers intégrés, les hôtes de sources de contenu qui chargent à l'exécution des dépôts d'extensions tiers arbitraires (extensions Mihon / Aniyomi, plugins LNReader — les plugins eux-mêmes sont du code tiers), les téléchargeurs BitTorrent / magnet généralistes et la suppression de la protection anticopie des disques font rejeter les apps.

Fushi retire donc exactement ces capacités de la version iOS et rien d'autre ; les quatre autres plateformes ne sont pas distribuées par un store et ne sont absolument pas concernées. Ce qui décide, c'est « est-ce iOS ? », pas que vous ayez installé via TestFlight ou en sideload.

## Qu'est-ce qu'iOS conserve ?

En dehors de ce tableau, tout fonctionne comme sur les autres plateformes :

- **Import, lecture et lecture multimédia en local** : romans légers EPUB, mangas, vidéos et animes locaux et livres audio peuvent tous être importés ; le lecteur, le player vidéo, la recherche au toucher et les sous-titres bilingues sont tous là.
- **Import depuis l'app Fichiers** (depuis la 3.4.0) : dans l'app Fichiers, placez les fichiers dans le dossier Books / Manga / Video sous Sur mon iPhone (ou iPad) › Fushi, puis touchez « Importer depuis l'app Fichiers » sur la page d'import dans Fushi pour les importer en une fois ; les fichiers copiés à la racine du dossier Fushi via le partage de fichiers iTunes depuis un ordinateur sont importés après que Fushi vous l'a demandé.
- **Dictionnaires et création de cartes** : import de dictionnaires, pack recommandé, fenêtre de recherche et cartes en un geste (avec phrase, capture d'écran et audio d'origine) ; voir [C'est installé : comment créer des cartes en regardant un anime ?](/faq/first-card.fr)
- **Révision Fushi** : la manière de réviser par défaut ; la répétition espacée intégrée fonctionne aussi sur iOS et les cartes que vous créez vont directement en révision ; voir [Puis-je réviser sans Anki ?](/faq/srs.fr). Si vous préférez continuer avec Anki, réglez la « Destination des cartes » sur Anki dans **Réglages → Création de cartes** et créez vos cartes dans AnkiMobile.
- **Serveurs multimédias** : connexion, navigation et lecture depuis Jellyfin / Emby / Plex comme d'habitude ; voir [Que sont Jellyfin, Emby et Plex ?](/faq/media-servers.fr)
- **Interconnexion Fushi** : associez l'appareil à un ordinateur ou au [serveur Fushi](/faq/server.fr) pour parcourir sa médiathèque, la lire en streaming et synchroniser progression et sauvegardes.
- **La page Jeux est un client de streaming** : la capture de texte / voix des galgames est réservée à Windows ; sur iPhone / iPad, la page « Jeux » liste les bibliothèques de jeux des PC Windows associés, permet de lancer un jeu à distance et de le recevoir en streaming ; les cartes sont créées sur le PC.

## Comment regarder du contenu en ligne sur iPhone alors ?

Le plus fluide est de laisser un autre appareil jouer le rôle de « source » pendant que l'iPhone se contente de regarder :

1. Utilisez les sources en ligne ou les fonctions de téléchargement de Fushi sur un ordinateur Windows / Mac pour amener livres, mangas et animes dans une bibliothèque locale ; si vous avez un NAS, le [serveur Fushi](/faq/server.fr) installé dessus peut aussi télécharger et importer pour vous.
2. Faites de cet ordinateur ou serveur l'hôte, et associez l'iPhone avec lui via l'[interconnexion Fushi](/faq/interconnect.fr) (l'iPhone est le client) ; vous pouvez alors parcourir sa bibliothèque, la lire en streaming et synchroniser la progression directement sur l'iPhone.
3. Ou placez le contenu dans votre propre Jellyfin / Emby / Plex et regardez-le sur l'iPhone comme serveur multimédia.

Ainsi, tout ce qui est sur l'iPhone est « votre propre bibliothèque », en dehors de ce que restreignent les règles de validation, et la recherche et la création de cartes fonctionnent exactement pareil. Pour une vue d'ensemble de toutes les plateformes, voir [Quelles plateformes sont prises en charge ?](/faq/platforms.fr) ; pour l'installation sur d'autres plateformes, voir [Comment installer Fushi sur Android ?](/faq/android-install.fr) et [Comment installer Fushi sur macOS ?](/faq/macos-install.fr)
