---
title: "En quoi Fushi diffère-t-il d'asbplayer, Language Reactor, Migaku, Yomitan et Anki ? Puis-je les utiliser ensemble ?"
description: "Yomitan est une extension de navigateur pour consulter les mots, asbplayer et Language Reactor ajoutent surtout aux vidéos du navigateur des sous-titres consultables, Migaku est un abonnement payant tout-en-un, et Anki gère la révision espacée. Fushi est une application autonome, gratuite et open source qui réunit le visionnage d'anime, la lecture de light novels, l'OCR de manga, la consultation de galgames, la création de cartes et la révision (intégrée ou Anki), et qui fonctionne aussi avec tous ces outils."
category: "À propos de Fushi"
order: 25
date: 2026-11-30
lang: fr
---

Si vous apprenez une langue par immersion (voir [Qu'est-ce que l'apprentissage par immersion ?](/fr/immersion)), votre boîte à outils contient probablement déjà quelques éléments : Yomitan dans le navigateur, Language Reactor ou asbplayer pour Netflix, et Anki pour vos cartes. Fushi ne vous demande pas de tous les remplacer ; il comble ce qu'ils ne couvrent pas. Cette page passe en revue chaque outil, la différence et la façon de les combiner.

D'abord, ce qu'est Fushi : **une application autonome que vous installez** (Windows, macOS, Android, iOS et Linux — voir [Quelles plateformes sont prises en charge ?](/faq/platforms.fr)), et non une extension de navigateur. Elle réunit dans un seul programme un lecteur vidéo local, un lecteur EPUB, un lecteur de manga, des livres audio, de la musique, un hook de texte pour galgames et la consultation de dictionnaires, et transforme un mot consulté en carte d'une simple pression, pour la révision intégrée de Fushi ou pour Anki. Elle est open source sous GPLv3 et entièrement gratuite (voir [Fushi est-il gratuit ?](/faq/free.fr)).

Ce qui suit sur les autres outils repose sur leurs documents publics. Les fonctionnalités et les prix changent, vérifiez donc sur le site de chaque outil.

## Les différences en un coup d'œil

| | Forme | Usage principal | Coût | Révision (SRS) |
|---|---|---|---|---|
| **Fushi** | Application autonome (bureau + mobile), plus une extension de navigateur | Anime / vidéo en local, EPUB de light novels, manga, livres audio, galgames, pages web | Gratuit, open source | Révision intégrée de Fushi, ou envoi vers Anki |
| **Yomitan** | Extension de navigateur | Consultation au survol sur les pages web | Gratuit, open source | Envoi vers Anki |
| **asbplayer** | Extension de navigateur + lecteur web | Sous-titres et sentence mining sur les sites de streaming et les vidéos locales | Gratuit, open source | Envoi vers Anki |
| **Language Reactor** | Extension de navigateur | Doubles sous-titres et consultation sur Netflix et YouTube | Offre gratuite plus Pro payant | Voir son site |
| **Migaku** | Extension de navigateur + application | Consultation et création de cartes sur le web et en vidéo, suivi du vocabulaire | Abonnement payant | Intégrée |
| **Anki** | Application autonome | Révision espacée | Bureau et AnkiDroid gratuits, AnkiMobile payant | C'est le SRS lui-même |

## Fushi et Yomitan

[Yomitan](https://yomitan.wiki/) (le successeur de Yomichan) est un dictionnaire contextuel pour le navigateur : maintenez Maj, passez la souris sur un mot d'une page web, et sa définition s'affiche, prête à devenir une carte Anki. C'est le standard de fait pour la consultation sur le web, et son format de dictionnaire est devenu le format commun de la communauté.

Sa relation avec Fushi :

- **Les mêmes dictionnaires** : Fushi importe directement les zip de dictionnaires Yomitan (ainsi que MDict `.mdx` / `.mdd`, `.dsl` et StarDict), et utilise les tables de transformation de Yomitan pour la déflexion. Les dictionnaires que vous avez rassemblés pour Yomitan fonctionnent tels quels ; voir [Comment importer des dictionnaires ?](/faq/dictionaries.fr)
- **La même base audio** : la base de données derrière le « serveur audio local » de Yomitan s'utilise directement : faites pointer la « base audio locale » de Fushi vers son `entries.db`.
- **Des endroits différents** : Yomitan vit dans le navigateur ; dans Fushi, vous touchez un mot dans l'application, ce qui couvre tout ce qui est hors du navigateur — sous-titres de vidéos locales, EPUB, texte dans les images de manga, dialogues de galgames — et cela fonctionne aussi sur téléphone.
- **Ils fonctionnent ensemble** : Fushi fournit sa propre extension de navigateur, elle aussi avec Maj pour consulter, qui utilise les dictionnaires de Fushi. Avec les deux extensions installées, chacune affiche sa propre fenêtre ; n'en gardez donc qu'une pour la consultation web (voir [Comment consulter des mots dans le navigateur ?](/faq/browser-lookup.fr)). Fushi peut aussi lancer un « serveur Fushi API » qui parle le protocole yomitan-api, de sorte que les outils conçus pour Yomitan peuvent interroger les dictionnaires de Fushi.

## Fushi, asbplayer et Language Reactor

[asbplayer](https://github.com/asbplayer/asbplayer) est une extension de navigateur et un lecteur web open source qui affiche des sous-titres sélectionnables sur les sites de streaming et les vidéos locales, fonctionne avec Yomitan pour la consultation, et transforme la ligne en cours (avec capture d'écran et audio) en carte Anki. La partie sous-titres de streaming de l'extension de navigateur de Fushi s'en est inspirée.

[Language Reactor](https://www.languagereactor.com/) est une extension de navigateur pour Netflix et YouTube, connue pour ses doubles sous-titres, son dictionnaire contextuel et sa pause automatique. Elle propose une offre gratuite et un Pro payant avec plus de fonctionnalités.

La plus grande différence avec Fushi, c'est **l'endroit où vous regardez** :

- Ils fonctionnent surtout dans un navigateur de bureau, autour des sites de streaming ;
- Le lecteur vidéo de Fushi est un lecteur local (basé sur mpv). Il lit des anime depuis votre disque, un NAS, un serveur multimédia Jellyfin / Emby / Plex (voir [serveurs multimédias](/faq/media-servers.fr)) ou un ordinateur appairé, et il fonctionne aussi sur téléphone. Touchez un mot dans les sous-titres pour le consulter ; il y a des [doubles sous-titres / sous-titres secondaires](/faq/secondary-subtitle.fr), une liste des sous-titres, la relecture de la ligne en cours et l'alignement du timing des sous-titres, et les cartes créées reçoivent automatiquement la capture ou l'extrait de la ligne et son audio d'origine.
- Pour la vidéo web, l'extension de navigateur de Fushi peut aussi superposer des sous-titres Fushi consultables sur des sites comme Netflix et YouTube, et extraire les sous-titres dans un panneau latéral.

**Puis-je les utiliser ensemble ?** Oui. Une répartition courante : continuer à utiliser asbplayer ou Language Reactor pour le streaming dans le navigateur, et Fushi pour les anime téléchargés et pour regarder sur téléphone. Notez simplement que deux superpositions de sous-titres et deux extensions de consultation avec Maj sur la même page se gênent mutuellement ; choisissez-en donc une par page.

## Fushi et Migaku

[Migaku](https://migaku.com/) est un outil d'apprentissage commercial tout-en-un vendu par abonnement : son extension de navigateur gère la consultation et la création de cartes sur les pages web et les vidéos, il dispose de son propre système de révision par cartes, et il suit les mots que vous connaissez et estime la part d'un contenu que vous comprendrez.

En quoi Fushi diffère :

- **Coût et ouverture** : Migaku est un abonnement commercial payant ; Fushi est gratuit, son code source est public et il n'y a aucun achat intégré.
- **Où se fait la révision** : Migaku a son propre système de révision ; Fushi a aussi une [révision Fushi](/faq/srs.fr) intégrée (planification RWKV / FSRS-7, import et export de .apkg Anki), ou chaque carte peut aller vers Anki, avec vos propres paquets, modèles et FSRS.
- **Orientation du contenu** : Fushi penche vers le contenu local — anime locaux, light novels EPUB, OCR de manga, livres audio, et un hook de texte pour galgames sous Windows.
- **Données** : Fushi ne demande aucun compte, et vos données restent par défaut sur vos appareils (voir [Où sont stockées mes données ?](/faq/data.fr)).

Si vous avez déjà accumulé des révisions dans Migaku, inutile de les déplacer pour Fushi ; les deux systèmes de cartes sont séparés, et les cartes créées par Fushi vont vers la révision Fushi ou Anki.

## Fushi et Anki lui-même

Anki est un logiciel de révision espacée. Fushi intègre sa propre révision ([révision Fushi](/faq/srs.fr)) ; c'est la façon de réviser par défaut, et elle ne nécessite pas d'installer Anki. Si vous préférez continuer avec Anki — parce que vous y êtes habitué, ou que vous tenez à AnkiDroid / AnkiMobile / Anki bureau —, Fushi continue de l'alimenter en cartes :

- Sur ordinateur, Fushi se connecte à Anki via le module AnkiConnect, à AnkiDroid sur Android et à AnkiMobile sur iOS ; vous pouvez même vous passer d'installer Anki et synchroniser directement avec un serveur de synchronisation Anki (voir [Comment connecter Anki ?](/faq/anki.fr)).
- Touchez le plus dans la fenêtre de consultation et vous obtenez une carte avec la phrase d'origine, une capture / un extrait vidéo, l'audio d'origine et la prononciation du mot ; le modèle Lapis intégré se configure d'une pression.
- La consultation reconnaît les mots déjà présents dans Anki, ce qui évite les doublons.
- Avec Anki comme cible de création, la révision, la planification et FSRS se font dans Anki ; l'introduction de Fushi vous rappelle d'y activer FSRS.

« Fushi ou Anki » n'est donc pas un choix : Fushi gère la saisie et la création de cartes, et la révision se fait par défaut dans la révision Fushi, ou dans Anki si vous préférez (vous choisissez l'un des deux comme cible de création, et le .apkg déplace les cartes de l'un à l'autre).

## Quand Fushi n'est pas le plus adapté

Pour être honnête, certaines situations conviennent mieux à d'autres outils :

- **Vous ne lisez que des articles dans le navigateur** : Yomitan suffit ; inutile d'installer toute une application.
- **Vous regardez surtout Netflix dans un navigateur de bureau** : la combinaison asbplayer / Language Reactor à laquelle vous êtes habitué fonctionne toujours bien ; l'extension de navigateur de Fushi vaut le coup d'être essayée, sans être indispensable.

En revanche, si votre contenu est surtout constitué d'anime locaux, de light novels, de manga ou de galgames, ou si vous voulez sur téléphone la même consultation et le même mining que sur ordinateur, c'est exactement ce pour quoi Fushi est conçu. Installez-le depuis la [page de téléchargement](/fr/download) et suivez l'[introduction](/faq/onboarding.fr) : votre première carte est à quelques minutes.
