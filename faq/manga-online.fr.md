---
title: "Comment lire des mangas japonais en ligne dans Fushi et utiliser l'OCR pour chercher des mots et créer des cartes ?"
description: "Une fois une extension de source de manga installée, trouvez une série dans Parcourir et touchez un chapitre pour le lire en ligne, ou ajoutez-la à votre étagère et téléchargez les chapitres. Quand l'OCR sur l'appareil a lu les bulles, touchez le texte pour chercher des mots et créer des cartes Anki. Disponible sur Windows, macOS, Android et Linux (iOS n'a pas de sources de manga en ligne) ; si vous ne voulez pas vous embêter avec les extensions, le catalogue Mokuro intégré est déjà fourni avec les données OCR."
category: "Manga"
order: 70
date: 2026-11-30
lang: fr
---

Il vous faut d'abord au moins une extension de source de manga installée (voir [Que sont les extensions Mihon / Aniyomi ?](/faq/mihon.fr)). Disponible sur Windows, macOS, Android et Linux ; conformément aux règles de l'App Store, la version iOS n'a pas de sources de manga en ligne.

## Trouver → lire en ligne ou ajouter à l'étagère

Allez dans **Parcourir → Sources** (l'onglet « Sources » de la bibliothèque de manga fonctionne de la même façon), choisissez « Manga » et ouvrez une source : elle propose **Populaires / Récents / Rechercher** ; la page « Découvrir » liste aussi les séries populaires, les mieux notées et les tendances, et les confronte à vos sources activées.

Ouvrez une série et **touchez un chapitre pour le lire en ligne**, sans téléchargement préalable. Pour les séries que vous suivez, utilisez **Ajouter à la mangathèque** : elle prend alors place sur l'étagère comme un manga local, et la liste des chapitres suit le site de la source.

## Télécharger des chapitres

Pour lire hors ligne, ou pour faire reconnaître des chapitres entiers, téléchargez-les : « Télécharger » à côté d'un chapitre, ou « Tout télécharger ». Avec « Télécharger automatiquement les nouveaux chapitres » activé, les nouveaux chapitres sont récupérés dès que le site les publie. La progression se trouve dans **Parcourir → Téléchargements**, et la file de téléchargement peut être mise en pause puis reprise.

## Reconnaître le texte (OCR)

Les pages de manga sont des images : il faut donc reconnaître le texte des bulles avant de pouvoir le toucher. La reconnaissance s'exécute sur l'appareil ; la première fois, appuyez sur « Télécharger les modèles » dans les réglages **OCR de manga** (si le téléchargement ne passe pas, il y a aussi « Importer des modèles locaux »).

- **Chapitres téléchargés** : appuyez sur **Reconnaître ce chapitre** ou sur « Reconnaître tous les chapitres téléchargés » ; avec « Reconnaître après le téléchargement » coché, les chapitres sont reconnus dès la fin de leur téléchargement.
- **Reconnaître en lisant** : réglez le « Déclenchement de l'OCR » du lecteur sur **À l'ouverture** et, à l'ouverture d'un volume ou d'un chapitre, la reconnaissance démarre en arrière-plan à partir de la page courante, avec la progression en haut à droite. Les chapitres lus en ligne sont eux aussi reconnus page par page à partir de l'endroit où vous êtes, mais les résultats ne sont pas conservés ; téléchargez le chapitre pour un passage sur tout le volume.
- **Autres moteurs** : sous « Moteur OCR par défaut », vous pouvez aussi choisir l'OCR propre à l'appareil (aucun modèle à télécharger, mais nettement moins bon sur les bulles verticales et l'écriture manuscrite ; sur iOS / macOS, Apple Vision gère le texte vertical) ou Google Lens (en ligne : les images des pages sont envoyées à Google). Avec un hôte [Interconnexion Fushi](/faq/interconnect.fr) configuré, vous pouvez confier le travail au serveur Interconnexion Fushi appairé, si bien que le téléphone ne télécharge aucun modèle. Sous Windows, les modèles locaux peuvent utiliser le GPU.

Une fois la reconnaissance faite, ouvrez le chapitre et **touchez le texte d'une bulle pour le chercher** ; le plus crée une carte qui porte l'image de cette page. La lecture case par case, la bande de texte des dialogues, le zoom sur place des bulles, la mise à l'échelle par IA et la lecture à voix haute fonctionnent comme pour les mangas locaux, voir [l'article sur les mangas locaux](/faq/manga-local.fr) ; la progression de l'OCR de volumes entiers se trouve dans **Tâches d'OCR**, dans la barre supérieure de l'étagère de manga.

## Sans extensions : le catalogue Mokuro intégré

Parmi les sources de manga se trouve un **catalogue Mokuro intégré** : des mangas préparés par la communauté qui sont déjà livrés avec leurs données OCR (`.mokuro`). Choisissez un volume, téléchargez, puis lisez et touchez tout de suite, sans étape de reconnaissance.

## Situations courantes

- **Le site demande une connexion** : le menu de la source propose « Se connecter » ; connectez-vous sur le site, puis touchez « Terminé » pour garder la session. Sur ordinateur, vous pouvez aussi utiliser « Importer depuis le navigateur », qui récupère la session de votre navigateur système via l'extension de navigateur Fushi.
- **Chapitre verrouillé** : les chapitres que le site vend ou loue ne peuvent pas encore être déverrouillés en se connectant dans l'application.
- **Reconnaissance brouillonne / bulles manquées** : l'écriture manuscrite verticale et les polices décoratives ont une précision limitée ; essayez une source avec de meilleurs scans, ou vérifiez si le catalogue Mokuro propose le même titre.
- **Vérification du site / rien de trouvé** : voir [les situations courantes de l'article sur les extensions](/faq/mihon.fr).
