---
title: "Comment lire des animes depuis un serveur Jellyfin / Emby / Plex dans Fushi ?"
description: "Paramètres → Services en ligne → Jellyfin · Emby (ou Plex) : saisissez l'adresse du serveur et connectez-vous. Parcourez ensuite les dossiers du serveur dans la section « Serveurs multimédias » de la médiathèque vidéo ; les vidéos sont lues en streaming direct, les pistes de sous-titres restent cliquables pour les recherches et la création de cartes, et la progression se synchronise dans les deux sens avec le serveur. Fonctionne sur Windows, macOS, Linux, Android et iOS."
category: "Vidéo"
order: 82
date: 2026-11-30
lang: fr
---

Si vous faites tourner Jellyfin, Emby ou Plex chez vous, inutile de recopier vos animes dans Fushi : connectez-vous une fois et les vidéos du serveur se lisent directement dans Fushi, avec mots cliquables et création de cartes comme d'habitude. Jellyfin et Emby partagent la même API, donc les étapes ci-dessous valent pour les deux ; Plex est à la fin. (Vous ne savez pas ce que c'est ? Commencez par [Que sont Jellyfin, Emby et Plex ?](/faq/media-servers.fr).)

## Avant de commencer

- Le serveur est installé, a analysé ses bibliothèques, et vous voyez vos animes dans sa propre interface web ou son appli.
- Vous connaissez l'adresse du serveur : sur un réseau local, typiquement `http://192.168.x.x:8096` (Jellyfin et Emby utilisent tous deux le port 8096 par défaut ; Jellyfin avec HTTPS activé utilise le 8920 ; derrière un reverse proxy, c'est votre propre domaine). Sur téléphone, utilisez l'adresse IP : Android et iOS ne savent pas résoudre les noms `.local` ni les noms d'ordinateur Windows.
- Un compte sur le serveur (nom d'utilisateur + mot de passe). Les utilisateurs d'Emby qui se connectent via Emby Connect doivent avoir un mot de passe local défini sur le serveur pour cet utilisateur.

## Étape 1 : se connecter

**Paramètres → Services en ligne → Jellyfin · Emby**

1. Appuyez sur **Ajouter un serveur** et saisissez l'adresse ci-dessus comme **URL du serveur**. Attention aux deux-points et points pleine chasse si vous tapez avec une méthode de saisie CJK.
2. Saisissez le nom d'utilisateur et le mot de passe puis appuyez sur **Se connecter**. En cas de succès, le serveur apparaît sous « Serveurs connectés ». Vous pouvez vous connecter à plusieurs serveurs.

Le jeton de connexion est stocké sur l'appareil ; **Se déconnecter** le supprime avec le cache de ce serveur.

Si un serveur a plusieurs adresses (réseau local, publique, reverse proxy), ajoutez-les dans ses **Routes** avec « Ajouter une route » et changez à tout moment ; la connexion fonctionne sur chaque route.

## Étape 2 : parcourir la section « Serveurs multimédias »

La médiathèque vidéo comporte en haut une section **Serveurs multimédias** : serveur → bibliothèque → série → saison → épisode, en parcourant l'arborescence de dossiers du serveur, plus « Rechercher sur ce serveur ». Appuyez sur un épisode :

- **Streaming direct** : pas de transcodage ; le serveur envoie le fichier d'origine et le lecteur propre à Fushi le décode, donc HEVC / 10 bits / mkv ne posent aucun problème.
- **Sous-titres** : les sous-titres texte du serveur pour cette vidéo (`.srt` / `.ass` externes, ou pistes texte dans le mkv) sont récupérés automatiquement et chargés comme sous-titres externes — **cliquables et utilisables pour créer des cartes**. Les pistes graphiques de type PGS ne contiennent pas de texte et demandent de l'OCR, voir [sous-titres externes, intégrés et incrustés](/faq/subtitle-types.fr). Pas de sous-titre japonais sur le serveur ? Importez-en un à la main ou laissez Jimaku le trouver, comme pour une vidéo locale.
- **Progression synchronisée dans les deux sens** : le serveur enregistre où vous en êtes (toutes les 10 secondes, comme le client web de Jellyfin) et Fushi lit le point de reprise du serveur — arrêtez-vous à mi-épisode dans l'appli mobile Jellyfin et Fushi reprend là, et inversement.
- **Télécharger sur cet appareil** : pour regarder hors ligne ou exporter des extraits, téléchargez le fichier entier depuis le menu de la carte ; l'export d'extraits ne fonctionne que sur des fichiers locaux.
- Créer des cartes depuis un flux est plus lent ; « Paramètres → Création de cartes → Création de cartes depuis une vidéo en ligne » permet de les créer en arrière-plan ou après le visionnage, voir [l'article sur le streaming](/faq/anime-online.fr).

## Les mélanger aux vidéos locales

Par défaut, les éléments des serveurs multimédias n'apparaissent que dans la section « Serveurs multimédias ». Pour qu'ils s'affichent à côté des vidéos locales dans les vues Accueil, Séries et Toutes les vidéos, activez **Afficher dans la médiathèque vidéo** dans les réglages du serveur, puis ajustez si besoin deux options :

- **Bibliothèques à lister** : aucune case cochée = toutes les bibliothèques vidéo. Sur un gros serveur (des dizaines de milliers d'éléments, ou un serveur public), **ne cochez que la ou les deux bibliothèques que vous regardez vraiment** — le mélange impose de parcourir page par page la liste du serveur, et énumérer un serveur entier est lent et peut ressembler à un abus pour le serveur.
- **Lister les éléments à l'ouverture de Vidéo** : sur de très gros serveurs, désactivez-le et ne listez qu'en **tirant pour actualiser** dans la médiathèque vidéo.

## Plex

**Paramètres → Services en ligne → Plex** : **Se connecter avec Plex** (autorisez Fushi dans le navigateur ; les serveurs accessibles du compte sont ajoutés automatiquement), ou **Connexion manuelle** avec l'adresse du serveur et un X-Plex-Token. Parcourez-le ensuite dans la même section « Serveurs multimédias » ; la lecture envoie directement le fichier d'origine, sans transcodage Plex. La progression se synchronise aussi avec le serveur Plex : votre position est enregistrée pendant le visionnage et un épisode est marqué comme vu au-delà de 90 %.

## Et la musique aussi

Cet article parle de vidéo. Les bibliothèques musicales de votre serveur peuvent aussi être lues dans le module musique de Fushi : les serveurs Jellyfin / Emby auxquels vous vous êtes connecté ici apparaissent automatiquement dans les réglages des serveurs de musique, où un interrupteur ajoute leurs albums à votre bibliothèque ; les serveurs OpenSubsonic comme Navidrome s'y ajoutent séparément. Depuis la 3.4.0, albums, téléchargements hors ligne, favoris et paroles du serveur sont pris en charge ; voir [musique](/faq/music.fr).

## Situations courantes

- **La connexion échoue** : ouvrez d'abord la même adresse dans un navigateur sur téléphone ou ordinateur pour vérifier qu'elle se charge ; incluez le port ; derrière un reverse proxy en HTTPS, utilisez `https://` ; pour Jellyfin / Emby, le nom d'utilisateur et le mot de passe sont ceux du compte du serveur, pas ceux d'un compte cloud comme Emby Connect.
- **La liste est vide** : la bibliothèque n'est pas de type vidéo (dans Jellyfin, le type de bibliothèque doit être Films / Séries / Contenu mixte) ; en mode mélangé, le « listage automatique » peut aussi être désactivé — tirez pour actualiser.
- **Le mode mélangé ne liste qu'une partie du serveur** : les serveurs de centaines de milliers d'éléments déclenchent le disjoncteur de pagination, et Fushi vous indique que la liste est incomplète ; cochez moins de bibliothèques, ou parcourez simplement la section « Serveurs multimédias ».
- **Le serveur rejette l'appli** : certains serveurs n'autorisent que des clients précis ; demandez à l'administrateur du serveur.
- **Vous ne voulez pas faire tourner de serveur** : Fushi sur votre ordinateur peut être l'hôte lui-même, voir [Interconnexion Fushi](/faq/interconnect.fr).
