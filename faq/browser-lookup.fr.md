---
title: "Comment chercher des mots dans le navigateur ? Qu'est-ce que la recherche par Shift ?"
description: "Avec l'extension de navigateur Fushi installée, maintenez Shift et déplacez la souris sur un mot de n'importe quelle page web : le dictionnaire de Fushi s'affiche, avec création de cartes en un clic vers la révision Fushi (ou Anki) — la même habitude que dans Yomitan. L'extension fonctionne dans les navigateurs Chromium comme Chrome / Edge sous Windows, macOS et Linux, et dans Vivaldi sur Android ; ou utilisez le Navigateur intégré de Fushi, où vous touchez les mots des pages web pour les chercher. Étapes d'installation incluses."
category: "Extension de navigateur"
order: 110
date: 2026-11-30
lang: fr
---

## D'abord, la « recherche par Shift »

Dans le lecteur et le lecteur vidéo de Fushi, on cherche un mot en le **touchant**. Sur une page web, en revanche, un clic suit les liens, appuie sur les boutons et sélectionne du texte : ce ne peut donc pas être le geste de recherche. Les outils de recherche pour navigateur ([Yomitan](https://yomitan.wiki/), anciennement Yomichan) se sont fixés sur une autre habitude :

> **Maintenez Shift et déplacez la souris sur un mot** — le dictionnaire s'affiche ; relâchez Shift ou éloignez la souris et il se ferme. Pas de clic, pas de sélection.

Les utilisateurs de Yomitan l'ont dans les doigts ; ceux qui le découvrent croient l'extension cassée — elle attend simplement Shift.

Trois endroits dans Fushi, trois déclencheurs :

| Où | Comment |
|---|---|
| Lecteur de l'app, sous-titres vidéo / anime, manga | **Touchez** le mot (sur ordinateur, vous pouvez aussi activer « Rechercher au survol » dans Paramètres → Recherche : laisser la souris sur un mot le recherche) |
| Pages web dans le module « Navigateur » intégré de Fushi | **Touchez** le mot (l'interrupteur « Recherche au toucher » de la barre d'outils) |
| Les **sous-titres Fushi** que l'extension superpose aux vidéos des sites de streaming | Le **toucher** et le **survol avec Shift** fonctionnent tous deux (activez la recherche automatique pour les sous-titres en surimpression dans les réglages de l'extension et Shift devient inutile) |
| Extension de navigateur (texte de n'importe quelle page web) | **Survol avec Shift** |

## Extension de navigateur : rechercher sur n'importe quelle page web

Fushi fournit sa propre extension de navigateur qui permet de chercher des mots et de créer des cartes sur n'importe quelle page web avec les dictionnaires de l'app. Sur ordinateur (Windows / macOS / Linux), elle s'installe dans les navigateurs Chromium comme Chrome / Edge ; sur Android, dans Vivaldi (Chrome pour Android ne prend pas en charge les extensions) ; iOS n'a pas d'extension — utilisez le Navigateur intégré de l'app.

### Installation

**Paramètres → Services locaux → Extension**, puis suivez le guide d'installation de la page (les étapes ci-dessous valent pour les ordinateurs) :

1. Appuyez sur **Préparer les fichiers de l'extension**. Fushi active le service de recherche (le serveur Fushi API), décompresse l'extension en local et copie le chemin du dossier dans le presse-papiers.
2. Ouvrez `chrome://extensions` dans la barre d'adresse (`edge://extensions` sur Edge).
3. Activez le **Mode développeur** en haut à droite.
4. Cliquez sur **Charger l'extension non empaquetée**, collez le chemin copié et sélectionnez ce dossier.
5. De retour dans Fushi, appuyez sur **Vérifier la connexion** ; « Extension connectée » signifie que c'est terminé. Rien d'autre à configurer — les informations de connexion s'écrivent automatiquement.

**Android** : les deux premières étapes deviennent « Installer Vivaldi » et « Dans Vivaldi, touchez le bouton des extensions dans la barre d'adresse, choisissez Gérer les extensions, puis activez le Mode développeur » ; les fichiers de l'extension vont dans Download › Fushi (Fushi a besoin de l'accès à tous les fichiers). L'extension communique avec le Fushi de ce téléphone : laissez donc Fushi tourner en arrière-plan pendant vos recherches.

Pour vérifier, appuyez sur **Ouvrir la page de test** : une page servie par Fushi lui-même ; l'icône de l'extension en haut à droite doit ouvrir un panneau, et maintenir Shift sur un mot de la phrase d'exemple doit faire apparaître le dictionnaire.

### Utilisation

- **Maintenez Shift et déplacez la souris sur un mot** → la même fenêtre de dictionnaire que dans l'app (mêmes dictionnaires, même mise en page).
- Appuyez sur le **plus** de la fenêtre pour créer une carte ; la phrase entière est capturée et la carte va dans la [révision Fushi](/faq/srs.fr) (par défaut) ou dans l'Anki que vous avez connecté, selon la **Destination des cartes** dans **Paramètres → Création de cartes**.
- Un autre mot inconnu dans la définition ? Shift dessus — les recherches s'imbriquent.
- La taille de la fenêtre se règle dans **Paramètres → Recherche** (« Largeur max / Hauteur max du pop-up d'extension ») et peut différer de celle de l'app.

### Impossible à installer / aucune réaction

- **« Serveur de recherche désactivé »** : activez « Serveur Fushi API » sur la page de l'extension, ou appuyez de nouveau sur « Préparer les fichiers de l'extension ».
- **Port 19633 occupé** : il s'agit très probablement du composant yomitan-api (un processus Python) lancé par un Yomitan installé auparavant. Fushi vous le signale ; terminez directement ce processus, ou désactivez l'API Yomitan dans les réglages avancés de Yomitan et redémarrez le serveur de Fushi.
- **« L'extension chargée dans le navigateur n'est pas la dernière version »** : une mise à jour de Fushi a renouvelé les fichiers de l'extension ; appuyez sur « Recharger » sur l'extension dans `chrome://extensions`.
- **Certaines pages ne renvoient aucun mot** : le texte dessiné dans un canvas ou incrusté dans des images (certains sites de manga, aperçus de PDF) ne peut pas être lu par l'extension — c'est normal.
- Fermer Fushi déconnecte l'extension — elle interroge les dictionnaires de votre Fushi local.

## Vidéo web : les sous-titres Fushi de l'extension

Sur les sites de streaming, YouTube et autres, l'extension permet de regarder et de chercher directement dans le navigateur :

- **Afficher les sous-titres Fushi sur la vidéo** : la piste de sous-titres actuelle est superposée à la vidéo ; touchez un mot ou survolez-le avec Shift pour le chercher. Faites glisser les sous-titres où vous voulez et redimensionnez-les ; pour les sous-titres mot à mot comme les sous-titres automatiques de YouTube, « remplacer les sous-titres natifs du site » affiche des phrases entières. L'apparence (police, couleur, arrière-plan) se règle dans les paramètres de l'extension, y compris avec les polices de la bibliothèque de polices de Fushi.
- **Barre latérale des sous-titres** : sur Netflix, YouTube, TVer, Bilibili.tv, Hulu (Japon) et Prime Video, les sous-titres de tout l'épisode sont capturés automatiquement dans la liste des sous-titres — ouvrez-la depuis le menu de la barre d'outils et cliquez sur une ligne pour y aller ; les autres sites utilisent une capture générique. Il y a aussi un bouton Fushi dans les commandes du lecteur du site.
- **Pas de sous-titres japonais sur le site ?** Cherchez des sous-titres en ligne (Jimaku / OpenSubtitles / AJATT) dans le panneau de sous-titres de l'extension, ou faites glisser un fichier SRT / ASS / VTT sur la vidéo.
- **Création de cartes** : créez la carte depuis la fenêtre de recherche et elle rejoint la file ; générez ensuite les cartes en file depuis le menu de l'extension (avec l'image et l'audio de cette ligne).
- Regarder des vidéos sur le web compte dans votre temps d'immersion dans Fushi.

Si vous préférez ne pas installer l'extension, ouvrez le site vidéo dans le **Navigateur** de Fushi (barre du bas) : la page de lecture est confiée au lecteur de Fushi, avec sous-titres Fushi, recherches et progression de visionnage ; voir [peut-on apprendre le japonais avec YouTube dans Fushi](/faq/youtube.fr).

## Vous utilisez déjà Yomitan ?

Les deux peuvent coexister, ou vous pouvez n'en garder qu'un :

- **Gardez Yomitan pour les pages web** si vous le souhaitez — l'extension de Fushi n'est qu'une alternative ; les deux utilisent Shift, donc avec les deux installées vous aurez deux fenêtres ; n'en gardez qu'une pour la recherche sur le web.
- Pour que des **outils qui parlent le protocole yomitan-api** (GameSentenceMiner et autres) interrogent les dictionnaires de Fushi : activez le serveur Fushi API dans **Paramètres → Services locaux** (port 19633, clé facultative) et pointez l'outil dessus.
- Les outils de capture de texte comme Textractor / LunaTranslator / mpv peuvent envoyer le texte directement au « Texthooker (réception de texte) » de Fushi (connectez-vous à leur WebSocket dans le groupe « Intégrations externes » de Paramètres → Recherche) pour chercher mot à mot et créer des cartes dans Fushi — sans page texthooker ni Yomitan.

## En dehors du navigateur

- **Recherche globale sous Windows / macOS / Linux** : sélectionnez un mot dans n'importe quelle application et appuyez sur le « raccourci de recherche hors de l'app » (**Paramètres → Général → Clavier et manette → Raccourcis → Global (externe à l'app)**) ; la carte de recherche s'ouvre à côté de la souris. Sur macOS, accordez à Fushi l'autorisation d'Accessibilité la première fois. Le même groupe propose aussi « Mettre au premier plan et ouvrir la page de recherche ».
- **Recherche globale sur Android** : appuyez longuement pour sélectionner du texte dans une autre app, choisissez Fushi dans le menu de texte (ou via Partager) ; la fenêtre s'affiche par-dessus l'app d'origine. La bulle flottante à l'échelle du système fonctionne aussi.
