---
title: "Comment regarder des animes en streaming via une source vidéo ?"
description: "Avec une extension de source vidéo Aniyomi installée, trouvez une série dans Parcourir → Sources et touchez un épisode : il se lit dans le lecteur intégré de Fushi et enchaîne automatiquement ; si le flux contient des sous-titres japonais, vous pouvez toucher les mots pour les rechercher et créer des cartes (vers la révision de Fushi par défaut, ou vers Anki). Vous pouvez aussi ajouter des séries à votre bibliothèque ou les télécharger. Windows, macOS, Linux et Android ; pas sur iOS."
category: "Vidéo"
order: 80
date: 2026-11-30
lang: fr
---

Il faut d'abord avoir installé au moins une extension de source vidéo (voir [Que sont les extensions Mihon / Aniyomi ?](/faq/mihon.fr)). Disponible sous Windows, macOS, Linux et Android ; en raison des règles de l'App Store, la version iOS n'a pas de sources vidéo en ligne.

## Trouver → toucher un épisode → lire

Allez dans **Parcourir → Sources**, passez sur « Sources » à droite et choisissez « Vidéo » (l'onglet « Sources » en haut de la vidéothèque est la même page), puis ouvrez une source : Populaires / Récents / Rechercher. La page d'une série affiche les détails et la liste des **épisodes** ; touchez un épisode et il passe directement dans le lecteur intégré :

- il utilise le flux que l'extension classe en premier (réglez vos préférences de qualité / de langue dans les préférences de source de l'extension elle-même) ; pour changer, choisissez un autre flux dans le menu **Qualité** du lecteur — votre choix est mémorisé pour cet épisode ;
- l'épisode suivant se lit automatiquement à la fin ; la position de lecture, la position des sous-titres et le décalage de synchronisation sont mémorisés par épisode ;
- « Ouvrir sur le site web » mène au site de la source.

## D'où viennent les sous-titres

Si le flux contient une piste de sous-titres (le plus souvent du WebVTT dans l'écosystème Aniyomi), elle est chargée comme sous-titre externe — **seuls les sous-titres japonais permettent de toucher les mots et de créer des cartes** ; la langue obtenue dépend du site. Si le site ne propose que des sous-titres anglais / chinois, importez à la main un sous-titre japonais comme pour une vidéo locale ([Jimaku](https://jimaku.cc) couvre la plupart des séries) et [ajustez la synchronisation](/faq/subtitle-sync.fr) si elle est décalée.

## Ajouter à la bibliothèque, télécharger

La page de la série propose aussi :

- **Ajouter à la vidéothèque** : chaque épisode devient une entrée en ligne dans votre vidéothèque, regroupée en une collection par série, ce qui permet de reprendre directement depuis la vidéothèque ; un nouvel appui n'ajoute que les nouveaux épisodes. « Retirer de la vidéothèque » ne retire que les entrées en ligne — les épisodes téléchargés restent.
- **Télécharger cet épisode / Tout télécharger** : enregistre la vidéo en local, avec la progression dans **Parcourir → Téléchargements** ; ensuite, toucher cet épisode lit le fichier local — hors ligne, et l'export de clips fonctionne aussi.

## Créer des cartes depuis une vidéo en ligne

Créer une carte depuis un flux oblige à récupérer l'audio et les images à la volée, ce qui est plus lent qu'avec des fichiers locaux : après avoir touché créer, la fenêtre de recherche se ferme donc aussitôt, la vidéo continue de jouer et la carte est construite en arrière-plan. « Création de cartes depuis une vidéo en ligne » dans **Paramètres → Création de cartes** détermine sa destination :

- **En arrière-plan** (par défaut) : dès que les médias sont prêts, la carte est écrite directement dans votre destination (révision Fushi ou Anki) ; les échecs sont signalés et peuvent être relancés ;
- **Après le visionnage** : les cartes attendent dans une liste en attente et sont écrites ensemble dans votre destination quand vous quittez le lecteur ou touchez « Tout ajouter » — vous pouvez d'abord supprimer les appuis par erreur.

## Différence avec les téléchargements d'animes

Les sources en ligne l'emportent par la lecture immédiate ; pour les sous-titres japonais Jimaku automatiques, les abonnements par épisode et le choix de la release par vous-même, utilisez les [téléchargements d'animes](/faq/anime-download.fr).

## Situations courantes

- **Aucun flux lisible pour cet épisode** : aucun des flux du site n'a pu être résolu pour cet épisode — essayez un autre flux, une autre source, ou « Ouvrir sur le site web » pour voir si le site lui-même fonctionne encore.
- **Mauvaise qualité / saccades** : changez de flux dans le menu « Qualité » ; avec un seul flux, vous obtenez ce que le site donne.
- **L'extension de source vidéo n'est pas installée ou est désactivée** : les entrées en ligne de votre bibliothèque dépendent de l'extension d'origine — réinstallez-la ou activez-la dans « Parcourir → Sources → Extensions ».
- **Vérification du site / rien trouvé** : voir [les situations courantes de l'article sur les extensions](/faq/mihon.fr).
