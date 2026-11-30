---
title: "Qu'est-ce que le téléchargement par IA dans Fushi ? Comment faire télécharger des animes par l'IA, et ai-je besoin de ma propre IA ?"
description: "Donnez un titre à l'IA : elle trouve l'œuvre, choisit une version, puis la télécharge ou s'y abonne, avec les sous-titres associés automatiquement. Vous configurez d'abord votre propre fournisseur d'IA dans « Paramètres → IA » (facturé aux tarifs de ce fournisseur ; un modèle local fonctionne aussi). Sans fournisseur, tout le reste continue de fonctionner. Non disponible sur iOS."
category: "Téléchargements"
order: 92
date: 2026-11-30
lang: fr
---

Le **téléchargement par IA** confie à une IA le parcours « trouver l'œuvre → choisir une version → télécharger / s'abonner → associer les sous-titres » : dites « Spy x Family saison 2 » et elle trouve l'œuvre, choisit une version adaptée et, une fois que vous avez confirmé, la télécharge ou s'y abonne, avec les sous-titres associés automatiquement. Les séries entières fonctionnent aussi : elle liste toutes les saisons et tous les films, « Toute la série » les récupère ensemble et s'abonne à ce qui est encore en cours de diffusion.

Fushi ne fournit pas de service d'IA ; il utilise **un fournisseur d'IA que vous configurez vous-même**, il faut donc en configurer un une fois. La version iOS n'a pas de fonctions de téléchargement, conformément aux règles de l'App Store, et n'a donc pas non plus de téléchargement par IA.

## Étape 1 : configurer un fournisseur d'IA

**Paramètres → IA** (si cette ligne est absente, activez d'abord « IA » dans **Paramètres → Navigation et accueil → Modules de fonctionnalités** — le désactiver masque toutes les entrées IA et arrête toutes les requêtes IA) :

1. **Configuration des fournisseurs** → **Ajouter un fournisseur** : plusieurs préréglages sont intégrés, ou vous pouvez saisir n'importe quel point de terminaison d'API compatible Chat Completions. Renseignez la clé d'API, touchez « Récupérer les modèles », choisissez un modèle et lancez « Tester la connexion ». Pour un serveur de modèles sur votre propre machine (`http://localhost`), activez « Autoriser le HTTP simple ».
2. **Fournisseurs par fonctionnalité** → définissez-le comme **Fournisseur par défaut**. Toutes les fonctions d'IA l'utilisent sauf affectation contraire ; pour utiliser un autre fournisseur pour une fonction, ou aucune IA, modifiez uniquement cette fonction.

Le fournisseur choisi vous facture à ses propres tarifs ; Fushi n'intervient pas. Si aucun fournisseur n'est configuré, toucher une entrée IA vous amène d'abord ici.

## Étape 2 : dire à l'IA ce que vous voulez

L'IA choisit les versions parmi les sources de ressources que vous avez configurées vous-même : Fushi ne fournit aucun site BT. Avant de télécharger une vidéo, ajoutez donc un site BT ou un indexeur Torznab dans **Paramètres → Services en ligne → Indexeurs de ressources** (voir [l'article sur BitTorrent](/faq/bittorrent.fr)) ; sinon l'IA peut trouver l'œuvre mais n'a aucune version à choisir.


- **Vidéo** : le bouton ✨ à côté de la zone de recherche dans **Parcourir → Découvrir** (l'onglet « Découvrir » de la bibliothèque vidéo fonctionne de la même façon), ou **Demander à l'IA de télécharger une œuvre** dans le menu « ⋯ » de la page de détails d'une œuvre.
- **Romans, mangas, jeux** : le bouton ✨ **Téléchargement par IA** à la fin de la ligne de recherche sur leurs pages Découvrir. Il recommande jusqu'à trois résultats et vous confirmez chacun avec « Télécharger ».

Une conversation vidéo se déroule à peu près ainsi :

1. Dites le titre. S'il y a une seule correspondance, elle est choisie directement ; s'il y en a plusieurs, l'IA en choisit une lorsqu'elle est sûre et vous le dit, sinon elle liste les candidats pour que vous en touchiez un.
2. Elle ne demande que ce qui manque : pour une série encore en diffusion, « Télécharger maintenant » ou « S'abonner » ; les séries terminées sont simplement téléchargées. La qualité et la langue des sous-titres sont demandées la première fois — cochez « Utiliser par défaut désormais » et la question ne sera plus posée.
3. Elle affiche un résumé de la version choisie ; « Utiliser celle-ci » la lance, « Autre version » affiche la version suivante.

Pour identifier les œuvres, Fushi récupère lui-même des articles auprès de sources de « connaissances web » comme Wikipédia, Moegirlpedia et Anime News Network et les remet à l'IA (le fournisseur n'a pas besoin d'accès au web), et chaque œuvre listée est vérifiée auprès des sources de métadonnées.

## Qualité, source et sous-titres par défaut

Tout se trouve dans **Paramètres → IA → Téléchargement vidéo par IA** : qualité par défaut (« la plus haute disponible » ou « demander à chaque fois » sont des options), source préférée (p. ex. Blu-ray en premier), débit, langue des sous-titres (par défaut la langue d'origine de l'œuvre) et ignorer les bonus (les PV, CM, NCOP/NCED et assimilés ne sont pas téléchargés).

## Laisser votre ordinateur télécharger

Une fois votre téléphone appairé via l'[interconnexion Fushi](/faq/interconnect.fr), choisissez un ordinateur appairé ou un serveur Fushi sous « Exécuter sur un ordinateur apparié » dans **Paramètres → IA** (le même réglage que « Télécharger sur l'appareil » dans les paramètres de téléchargement) et le téléchargement par IA s'exécute là-bas : il utilise l'affectation d'IA et les téléchargements de cet appareil, les fichiers y sont enregistrés, et le téléphone ne porte que la conversation.

## Autres fonctions d'IA

Le même fournisseur peut aussi : choisir l'entrée de dictionnaire adaptée à la phrase lors d'une recherche (le ✨ de la barre supérieure de la fenêtre contextuelle), relire les bulles de manga avec un modèle de vision, aider à choisir l'œuvre quand le scraping hésite, reclasser les résultats de recherche de sous-titres pour le remplissage de sous-titres en arrière-plan, générer des styles de fenêtre de dictionnaire / styles de carte Lapis / thèmes personnalisés à partir d'une description, et écrire des règles de nettoyage pour le texte du hook de galgames. Chacune peut être désactivée séparément dans « Fournisseurs par fonctionnalité ».
