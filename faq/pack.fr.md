---
title: "Qu'est-ce que le pack recommandé de Fushi ? Dois-je l'installer ?"
description: "Le pack recommandé pèse environ 9,5 Go de ressources japonaises : dictionnaires de vocabulaire, d'accent de hauteur et de fréquence, ainsi que des bibliothèques audio locales de prononciation japonais / anglais. Conseillé aux apprenants de japonais : touchez « Télécharger et importer » à l'étape « Pack recommandé » de l'assistant de démarrage (téléchargement en arrière-plan, reprise possible). Pour les autres langues, ignorez-le et importez vos propres dictionnaires."
category: "Installation et configuration"
order: 40
date: 2026-11-30
lang: fr
---

Le pack recommandé pèse environ 9,5 Go : des **dictionnaires japonais de vocabulaire, d'accent de hauteur et de fréquence**, plus des **bibliothèques audio locales de prononciation japonais / anglais**. Si vous apprenez le japonais, installez-le : définitions, marques d'accent de hauteur, badges de fréquence et audio des mots fonctionnent aussitôt dans la fenêtre de recherche, sans avoir à choisir les dictionnaires un par un. Ce qu'il contient et ce que vous pouvez ajouter vous-même est détaillé dans [Comment importer des dictionnaires ?](/faq/dictionaries.fr).

Si vous n'apprenez pas le japonais, vous pouvez l'ignorer : les langues que vous pouvez consulter dépendent des dictionnaires importés, voir [Est-ce seulement pour le japonais ?](/faq/languages.fr).

## Comment l'installer

Le plus simple : à l'étape « Pack recommandé » de l'assistant de démarrage, touchez **Télécharger et importer**. Le téléchargement se fait depuis plusieurs sources à la fois, en arrière-plan, puis l'import est automatique ; vous pouvez annuler à tout moment et reprendre plus tard. Comme il tourne en arrière-plan, vous pouvez continuer ou fermer l'assistant, puis suivre la progression, annuler ou importer depuis la ligne « Pack recommandé » sous **Paramètres → Général → Performances et prise en main**.

Vous avez déjà le fichier du pack (téléchargé sur un ordinateur puis copié, par exemple) ? Touchez **Choisir un fichier de pack** à la même étape. Le pack suit le même parcours que l'import d'une sauvegarde : une boîte de confirmation s'affiche avec **« Fusionner avec la bibliothèque actuelle »** déjà sélectionné, ce qui ajoute seulement les dictionnaires et les bibliothèques de prononciation sans toucher à vos livres, votre progression ni vos réglages. Ne passez pas sur « Écraser toute la bibliothèque » : cela remplace toute votre bibliothèque par le pack.

Peu d'espace sur le téléphone ? Vous pouvez installer le pack uniquement sur un ordinateur et laisser le téléphone utiliser les dictionnaires et l'audio de cet ordinateur via l'[interconnexion Fushi](/faq/interconnect.fr).

## Téléchargement lent ou en échec

La section du pack recommandé de la [page de téléchargement](/fr/download) propose trois solutions :

- **Télécharger le pack complet dans le navigateur** (Chrome / Edge sur ordinateur) : il demande où enregistrer, puis télécharge les 39 parties dans l'ordre et vérifie le SHA-256 de chacune. Gardez la page ouverte : le téléchargement web ne peut pas reprendre.
- **Fichiers en parties sur GitHub** : confiez-les à IDM / aria2 ou équivalent, puis assemblez-les dans l'ordre en un seul fichier (`copy /b` sous Windows, `cat` sous macOS / Linux ; la page de téléchargement donne la commande complète).
- **Pack complet sur Google Drive**.

Revenez ensuite dans l'app, importez avec « Choisir un fichier de pack » et laissez « Fusionner avec la bibliothèque actuelle » sélectionné dans la boîte de dialogue.
