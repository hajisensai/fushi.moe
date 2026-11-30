---
title: "Que sont Jellyfin, Emby et Plex, et quel rapport avec Fushi ?"
description: "Jellyfin, Emby et Plex sont des « serveurs multimédias » : installés sur un NAS ou un PC toujours allumé, ils organisent les vidéos de vos disques en une médiathèque avec affiches que les téléphones, téléviseurs et autres ordinateurs peuvent lire en streaming. Fushi fonctionne comme client des trois (les sous-titres restent touchables pour les recherches et les cartes, la progression se synchronise avec le serveur) et se connecte aussi à SFTP / WebDAV / AList, Kavita, Audiobookshelf et OPDS, ou à un autre Fushi via l'interconnexion."
category: "Sous-titres et vidéo : les bases"
order: 250
date: 2026-11-30
lang: fr
---

## Ce qu'est un serveur multimédia

Quand on a rassemblé assez d'anime, un problème apparaît : les fichiers sont sur le PC d'étude (ou un NAS), et on veut regarder sur le téléviseur du salon, sur le téléphone au lit, sur l'ordinateur portable au travail, sans les copier à chaque fois.

Un **serveur multimédia** résout cela : c'est un programme qui tourne sur la machine contenant les fichiers et qui fait trois choses :

1. Il **analyse** vos dossiers de vidéos, reconnaît les séries d'après les noms de fichiers, [récupère](/faq/scraping.fr) sur le web affiches, synopsis et listes d'épisodes, et range le tout en un mur de jaquettes ;
2. Il **les diffuse** : les autres appareils se connectent via le réseau, parcourent le mur, touchent une série et elle se lit, sans copie, en streaming pendant la lecture ;
3. Il **retient la progression par appareil** : la moitié d'un épisode sur le téléphone, on reprend sur le téléviseur.

La machine qui exécute le serveur est le **côté serveur** ; les appareils qui s'y connectent sont les **clients** : les applications propres au projet, une page web, un boîtier TV, ou Fushi.

## Les trois noms

| | Jellyfin | Emby | Plex |
|---|---|---|---|
| Prix | Entièrement gratuit, open source | Fonctions de base gratuites, les fonctions premium nécessitent Emby Premiere | Fonctions de base gratuites, de nombreuses fonctions nécessitent Plex Pass |
| Comptes | Comptes locaux uniquement, ne contacte jamais l'extérieur | Comptes locaux + Emby Connect facultatif | Compte Plex obligatoire, la connexion passe par les serveurs de Plex |
| Couverture des clients | Toutes les plateformes majeures, nombreux clients tiers | Toutes les plateformes majeures | La plus large, meilleure prise en charge des TV / décodeurs |
| Anime / releases de fansubs | Via des plugins (AniDB / AniList) et des scrapers communautaires | Possède des plugins d'anime | Peu adapté à la nomenclature des fansubs |
| Port par défaut | 8096 | 8096 | 32400 |

**Jellyfin** est issu en 2018 d'un fork du code open source d'Emby, après quoi Emby est devenu propriétaire. Leurs API restent largement compatibles aujourd'hui, ce qui explique que de nombreux clients (Fushi compris) prennent en charge les deux avec une seule base de code. **Plex** est une lignée distincte, plus commerciale et plus clé en main, mais les comptes et certaines fonctions dépendent des services propres à Plex, et l'API diffère.

Pour regarder des anime afin d'apprendre le japonais, **Jellyfin** est généralement le meilleur choix : gratuit, sans compte, bonne gestion des pistes de sous-titres et des sous-titres externes, et nombreux plugins de récupération pour l'anime.

## Termes que vous rencontrerez

- **NAS** : stockage en réseau ; en gros, un petit ordinateur toujours allumé rempli de disques (Synology, QNAP, monté soi-même). Le foyer habituel d'un serveur multimédia.
- **Lecture directe et transcodage** : si le client peut décoder le fichier, le serveur le diffuse tel quel (lecture directe) pour presque aucun coût en CPU ; sinon (un téléviseur incompatible HEVC 10 bits), le serveur le ré-encode en temps réel dans un format compris, ce qui sollicite fortement le CPU / GPU. Fushi utilise libmpv, décode tout et lit normalement en lecture directe depuis Jellyfin / Emby / Plex.
- **Scraper / métadonnées** : la partie qui reconnaît les séries et récupère les affiches, voir [ce qu'est le scraping](/faq/scraping.fr).
- **SMB / WebDAV / SFTP** : ce ne sont pas des serveurs multimédias mais des protocoles de **partage de fichiers en réseau** : ils exposent un dossier sans mur d'affiches ni progression, mais restent simples. Des serveurs comme Jellyfin lisent souvent eux-mêmes leurs fichiers depuis un partage SMB. Les sources réseau de Fushi prennent en charge **SFTP, WebDAV et AList / OpenList** (la vidéo et la musique sont lues en streaming sur place ; les livres et mangas prennent aussi en charge FTP et sont téléchargés puis importés). Les partages SMB ne peuvent pas être ajoutés directement.
- **OPDS** : le standard équivalent pour les livres. Des serveurs de bibliothèque comme Calibre-Web, Komga et Kavita publient leur catalogue via OPDS et les lecteurs s'y connectent pour télécharger.
- **DLNA** : un ancien protocole de diffusion sur réseau local pris en charge par les téléviseurs et enceintes ; peu de fonctions, conservé surtout pour la compatibilité.

## Le lien avec Fushi

Fushi n'est pas un serveur multimédia ; c'est un lecteur doublé d'un outil d'apprentissage : **toucher les mots des sous-titres pour les chercher et créer des cartes** en est le cœur. Mais il peut prendre des vidéos de tout ce qui précède :

- **Jellyfin / Emby / Plex** : connectez-vous à votre serveur dans Fushi et parcourez ses dossiers dans la section « Serveurs multimédias » de la médiathèque vidéo ; les vidéos sont lues en streaming au toucher, les pistes de sous-titres restent touchables et la progression de visionnage se synchronise dans les deux sens avec le serveur. Configuration : [Comment lire des anime depuis un serveur Jellyfin / Emby / Plex dans Fushi ?](/faq/jellyfin-setup.fr) Les bibliothèques musicales du serveur peuvent aussi être lues dans le module musique de Fushi, voir [musique](/faq/music.fr).
- **SFTP / WebDAV / AList** : ajoutez une source réseau depuis la page d'import de la vidéo, de la musique, des livres ou des mangas (« Ajouter une source › Réseau ») ; la vidéo et la musique sont lues en streaming sur place, les livres et mangas sont téléchargés et importés (ils prennent aussi en charge FTP).
- **AList / OpenList** : vous pouvez aussi ajouter des sites sous **Paramètres → Services en ligne → Sites AList / OpenList** pour parcourir et télécharger leurs fichiers sur la page « Découvrir ».
- **Kavita** : ajoutez-le sous **Paramètres → Services en ligne → Serveurs Kavita** pour lire en ligne les mangas et livres du serveur, les télécharger et synchroniser la progression de lecture dans les deux sens.
- **Audiobookshelf** : un serveur de livres audio auto-hébergé, ajouté sous **Paramètres → Services en ligne → Serveurs Audiobookshelf** ; écoutez ses livres audio et podcasts en streaming dans l'onglet Audiobookshelf de la bibliothèque.
- **OPDS** : ajoutez Calibre-Web, Komga, Kavita et serveurs similaires sous **Paramètres → Services en ligne → Catalogues OPDS**, puis parcourez et téléchargez livres et mangas sur la page « Découvrir ».
- **Interconnexion Fushi** : aucun serveur nécessaire ; le Fushi de votre PC devient l'« hôte » d'un simple interrupteur, et le Fushi de votre téléphone s'y connecte pour regarder les anime, livres et mangas du PC et utiliser ses dictionnaires et Anki ; les serveurs auxquels l'hôte est connecté (Jellyfin, Plex, Kavita, etc.) peuvent aussi être partagés avec vos autres appareils pour ne pas vous reconnecter. Voir [Interconnexion Fushi](/faq/interconnect.fr).

Plex se connecte différemment des deux autres : autorisez-le avec votre compte Plex dans le navigateur, ou saisissez à la main l'adresse du serveur et un X-Plex-Token ; voir [l'article de configuration](/faq/jellyfin-setup.fr).
