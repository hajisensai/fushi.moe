---
title: "Puis-je apprendre le japonais avec des chansons dans Fushi ? Comment fonctionnent la bibliothèque musicale, la recherche dans les paroles et les paroles animées ?"
description: "Oui. Le module Musique de Fushi est un lecteur centré sur les paroles. Vous pouvez ajouter des dossiers de musique locaux, connecter un serveur Jellyfin / Emby / OpenSubsonic ou lire la bibliothèque d'un autre de vos appareils via l'interconnexion Fushi. Sur la page des paroles, vous pouvez toucher un mot pour le chercher, boucler une ligne et créer des cartes qui contiennent cette ligne de la chanson. Les chansons sans paroles peuvent obtenir des sous-titres japonais grâce à la reconnaissance vocale sur l'appareil. La version 3.4 ajoute 18 styles de paroles animées en plein écran, des pistes MV, une file de lecture, des effets audio (égaliseur et plus) et l'import / export de playlists .m3u. Disponible sur Windows, macOS, Linux, Android et iOS."
category: "Méthode d'apprentissage"
order: 405
date: 2026-11-30
lang: fr
---

Oui. Les paroles de chansons sont courtes et répétitives, et on réécoute les mêmes chansons encore et encore, ce qui est idéal pour acquérir du vocabulaire parlé et un sentiment de la langue. Fushi a un module **Musique** dans la barre du bas. Ce qui le distingue d'un lecteur ordinaire, c'est qu'il est **construit autour des paroles** : chaque mot peut être cherché, une ligne que vous cherchez peut devenir une carte avec l'extrait de la chanson (dans la révision Fushi ou dans Anki), et le temps d'écoute ainsi que les caractères des paroles comptent dans vos statistiques d'étude.

Le module Musique est disponible sur Windows, macOS, Linux, Android et iOS. S'il n'est pas dans votre barre du bas, activez « Musique » dans **Paramètres → Navigation et accueil → Modules de fonctionnalités**.

## D'où vient la musique

- **Fichiers locaux** : sur la page Musique, utilisez « Ajouter un dossier de musique » et Fushi analyse tout le dossier pour l'ajouter à la bibliothèque. Les formats sans perte comme FLAC, ALAC et APE fonctionnent, ainsi que les rips CUE + fichier unique. Les fichiers de paroles placés à côté de l'audio et les paroles intégrées sont détectés automatiquement.
- **Serveurs multimédias** : sous « Sources musicales » sur la page Musique, choisissez « Ajouter une source » → « Serveur Jellyfin / Emby / OpenSubsonic ». Depuis la 3.4, les bibliothèques de serveur ont des albums, des favoris, les paroles du serveur et des **téléchargements hors ligne** (télécharger sur l'appareil et écouter sans connexion). Pour configurer un serveur d'anime, voir [lire des animes Jellyfin dans Fushi](/faq/jellyfin-setup.fr).
- **La bibliothèque de votre autre appareil** : une fois votre téléphone et votre ordinateur jumelés avec l'[interconnexion Fushi](/faq/interconnect.fr), le module Musique du téléphone obtient automatiquement une source intitulée « Appareil Fushi (interconnexion) ». Elle lit directement la bibliothèque de l'ordinateur, récupère ses paroles, ses MV et ses playlists, et peut télécharger des pistes sur le téléphone.

## La page des paroles : recherche, boucle, création de cartes

Pendant la lecture, touchez la barre de lecture en cours pour ouvrir la page du lecteur / des paroles :

- **Touchez un mot** des paroles pour ouvrir la même fenêtre de recherche que pour les livres et les animes. Activez « Mettre en pause pendant la recherche de mots » pour arrêter la musique pendant que vous cherchez.
- **Boucler cette ligne** quand vous n'avez pas bien compris, et utilisez « Ajouter la ligne suivante à la boucle » pour allonger la boucle.
- **Créez des cartes** avec le plus dans la fenêtre. La phrase de la carte est la ligne de paroles depuis laquelle vous avez cherché, l'audio est l'extrait de cette ligne dans la chanson (avec une petite marge de chaque côté) et l'image est la pochette de l'album.
- **« Afficher la traduction », « Afficher la romanisation » et « Afficher les furigana »** ne fonctionnent que si la source des paroles les inclut. Les furigana viennent toujours de la source des paroles ; Fushi ne les génère jamais.
- **Rechercher dans les paroles** trouve un mot dans les paroles de la chanson en cours, et toucher un résultat saute à cette ligne.
- **Source des paroles** : quand il n'y a pas de paroles locales, Fushi cherche une correspondance exacte sur « Paroles en ligne (LRCLIB) » d'après le titre, l'artiste, l'album et la durée. Si cela échoue (une reprise, ou un titre qui est en fait un titre de vidéo), ouvrez « Choisir la source des paroles » et cherchez avec le vrai titre de la chanson. Si la synchronisation est décalée, corrigez-la avec « Paroles plus tôt » / « Paroles plus tard ».

Si « Compter l'écoute comme temps d'étude » est activé dans **Paramètres → Général → Chronomètre d'étude**, le temps d'écoute et les caractères des paroles (chaque ligne n'est comptée qu'une fois) vont dans vos [statistiques d'étude](/faq/stats.fr). S'il est désactivé, seules comptent les parties où vous avez cherché un mot, créé une carte ou bouclé une ligne sur la page des paroles.

## Pas de paroles ? Générez-les sur l'appareil

Les chansons d'anime, les drama CD et l'ASMR n'ont souvent de paroles nulle part. Vous pouvez demander à Fushi de **transcrire des sous-titres japonais sur l'appareil** à plusieurs endroits : la page des paroles (un bouton apparaît quand une chanson n'a pas de paroles, et il est aussi dans le menu des sources), les détails de la piste, « Générer les sous-titres de cet album » pour un album, ou « Générer les sous-titres de cette source » pour une source musicale. Le résultat devient la source « Sous-titres générés (ASR sur l'appareil) », et vous pouvez basculer à tout moment entre elle et les paroles en ligne. Il utilise les mêmes modèles que la [génération de sous-titres vidéo](/faq/asr-subtitles.fr) et la transcription de livres audio, et rien n'est envoyé en ligne. Les chansons des serveurs Jellyfin / Subsonic peuvent aussi être transcrites.

Si vous n'avez que des **paroles brutes sans synchronisation**, utilisez « Synchroniser automatiquement les paroles avec l'audio ». Fushi sépare la voix, la transcrit, cale les paroles brutes ligne par ligne et enregistre le résultat sous forme de LRC local.

## Paroles animées en plein écran (nouveau dans la 3.4)

Appuyez sur « **Paroles animées** » dans la barre d'outils de la page des paroles pour passer aux paroles animées en plein écran, avec **18 styles** : Luminous, Mindscape, Metaphor, Lumiere, Hanabi, Nebbia, Diorama, Monet et d'autres. Choisissez-en un dans le sélecteur, ou activez « Style aléatoire pour chaque morceau ». L'animation suit les temps, la batterie et la voix du morceau. Cette analyse s'exécute sur votre appareil : sans les modèles d'analyse, elle utilise une analyse légère, et elle devient plus précise une fois les modèles téléchargés dans **Paramètres → Musique**. « Intensité de l'animation » va de Calme à Normale puis Chaotique, et un « Thème IA » peut générer des couleurs pour chaque morceau (attribuez d'abord un fournisseur d'IA à cette fonction dans Paramètres → IA).

Deux choses à savoir :

- Les paroles animées **nécessitent des paroles synchronisées dans le temps**. Des paroles brutes ne les ouvriront pas.
- L'animation plein écran est **réservée au visionnage** : on ne peut donc pas y chercher de mots. Un toucher, Échap ou la touche retour vous ramène à la page des paroles normale, où vous faites vos recherches.

## Pistes MV

Depuis la 3.4, les fichiers vidéo placés dans les dossiers de musique rejoignent la bibliothèque comme **pistes MV** (marquées « MV » dans les listes) ; déplacez donc d'abord hors de ces dossiers les vidéos qui ne sont pas des clips. Sous « Clip vidéo » dans les détails de la piste, vous pouvez « Trouver un clip local », en « Associer » un à la main et « Lire le clip ». Avec « Afficher le clip derrière les paroles » activé, la page des paroles et les paroles animées jouent le MV de la chanson en sourdine à l'arrière-plan, aligné sur l'audio de la bibliothèque.

Dans la bibliothèque vidéo, vous pouvez aussi utiliser « Écouter (audio seul) » sur les vidéos locales. Elles sont lues comme de l'audio dans le lecteur de musique, en arrière-plan, et rejoignent la bibliothèque Musique comme MV. Ajoutez-les à une playlist pour garder une liste d'écoute.

## File de lecture, effets audio, playlists

- **File de lecture** : ouvrez-la depuis la barre de lecture en cours ou la page des paroles pour réorganiser ce qui sera lu ensuite.
- **Effets audio** : égaliseur (EQ), graves / aigus, balance des canaux, largeur stéréo, mono et limiteur anti-écrêtage. Avec tout à zéro, ou « Activer les effets audio » désactivé, aucun filtre n'est inséré et la lecture reste bit-perfect.
- **Playlists** : utilisez « Nouvelle playlist ». « Importer un fichier de playlist » accepte .m3u / .m3u8, et « Exporter en .m3u8 » emporte une playlist vers d'autres lecteurs.

## À ne pas confondre avec le « Mode paroles » des livres audio

Les livres audio de l'étagère ont un mode de lecture appelé « **Mode paroles** » (un mode de lecture à part entière depuis la 3.4). Il présente le texte phrase par phrase, garde la phrase en cours au centre et défile avec la narration, et vous pouvez aussi y toucher des mots pour les chercher. Il relève des [livres audio](/faq/audiobook.fr) et est distinct de la page des paroles du module Musique.

## Différences entre plateformes

- La lecture, les paroles, la recherche, la création de cartes, les paroles animées, les serveurs multimédias et le partage par interconnexion sont disponibles sur les cinq plateformes.
- Les **plugins de sources musicales en ligne** (sources tierces installées à partir de fichiers .fushiplug) ne sont pas disponibles sur iOS. Voir [les limites d'iOS](/faq/ios-limits.fr) pour comprendre pourquoi.
- La génération de paroles nécessite la reconnaissance vocale sur l'appareil, et ses boutons n'apparaissent que sur les appareils qui la prennent en charge.
