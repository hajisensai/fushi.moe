---
title: "Comment utiliser Anki ? FSRS, les quatre boutons et l'audio au recto"
description: "Pour celles et ceux qui révisent dans Anki (le choix par défaut de Fushi est sa révision Fushi intégrée, dont la planification est déjà configurée). Trois choses à faire une fois Anki connecté : passer le planificateur sur FSRS (désactivé par défaut ; l'assistant de prise en main détaille les étapes), n'utiliser que « Again » et « Good » en révisant, et ne garder au recto de la carte que le mot et sa phrase, jamais d'audio. Fushi peut aussi réordonner les nouvelles cartes d'Anki par fréquence (AnkiConnect) et fusionner plusieurs lignes de sous-titres en une seule carte."
category: "Révision et création de cartes"
order: 59
date: 2026-11-30
lang: fr
---

Par défaut, Fushi utilise sa [révision Fushi](/faq/srs.fr) intégrée, dont la planification repose par défaut sur RWKV, avec FSRS-7 en option, sans configuration supplémentaire ; cet article s'adresse à celles et ceux qui ont choisi Anki. Après avoir [connecté Anki](/faq/anki.fr) et [créé votre première carte](/faq/first-card.fr), quelques points méritent d'être réglés correctement dans Anki dès le départ. Ce sont des réglages d'Anki, pas de Fushi.

## 1. Passer l'algorithme sur FSRS

Anki embarque **FSRS**, l'un des meilleurs algorithmes de répétition espacée existants, mais il est **désactivé par défaut** ; tant que vous ne l'activez pas, vous êtes planifié par SM-2, un algorithme vieux de plus de trente ans. FSRS prédit quand vous allez oublier à partir de votre historique réel de révisions et obtient la même rétention avec moins de révisions.

L'assistant de prise en main de Fushi a justement une étape pour cela (**Paramètres → Général → Guide de démarrage**, l'étape « Configurer Anki » après avoir choisi Anki sous « Mode de révision ») :

1. Dans Anki sur ordinateur, cliquez sur la roue dentée à côté du paquet → **Options** (AnkiDroid 2.17+ / AnkiMobile : appui long sur le paquet → Options) ;
2. faites défiler jusqu'au bloc **FSRS** tout en bas et activez-le ; il s'applique à toute la collection, une seule fois suffit ;
3. cliquez sur **Optimiser**, puis enregistrez. Avec moins d'un millier de révisions environ, les paramètres par défaut battent déjà SM-2 ; optimisez à nouveau quand vous en aurez davantage.

Avec FSRS activé, **ne touchez pas au calendrier** : une carte repoussée de plusieurs semaines, c'est ce que l'algorithme a calculé ; si vous ne lui faites pas confiance, ne l'utilisez pas. Si les délais de « prochaine révision » affichés sur les boutons influencent vos réponses, masquez-les dans les réglages d'Anki.

## 2. N'utiliser que deux des quatre boutons

Rappelez-vous le verso en regardant le recto, retournez pour vérifier, puis appuyez :

| Souvenir | Appuyez sur |
|---|---|
| Oublié, ou mal retenu | **Again** (bouton 1) |
| Trouvé, mais avec un vrai effort | Hard (bouton 2) — ne l'utilisez jamais si vous vous êtes trompé |
| Trouvé assez facilement | **Good** (bouton 3), celui que vous utiliserez le plus |
| Su sur le bout des doigts | Easy (bouton 4), rarement |

Un doute ? Utilisez simplement **1 et 3**. Se tromper en appuyant sur « Hard » ou « Easy » coûte plus cher que de ne pas les utiliser. La révision Fushi a les mêmes quatre boutons, et les réglages de son paquet permettent d'activer « Masquer les boutons « Difficile » et « Facile » ».

## 3. Pas d'audio au recto

Le recto contient **le mot** et **la phrase** dont il provient, sans audio. C'est le réglage par défaut du paquet Lapis que crée Fushi : le mot en haut, la phrase en dessous comme indice (les types de cartes sont expliqués dans [le modèle Lapis](/faq/lapis-template.fr)). Avec de l'audio au recto, vous vous entraîneriez à « retrouver le sens à partir du son », et non à « retrouver la lecture et le sens en voyant le mot » — or c'est ce qui se passe dans les sous-titres et les livres. L'audio va au verso ; écoutez-le après avoir retourné la carte.

## 4. Ce que Fushi peut faire pour vous

- **Réordonner les nouvelles cartes par fréquence** : **Paramètres → Création de cartes** propose « Réorganiser les nouvelles cartes par fréquence », qui trie les nouvelles cartes selon la fréquence du mot grâce à vos dictionnaires de fréquence (ou au champ FreqSort de Lapis) : mots courants d'abord, mots rares ensuite. Lancez-le après une session de création de cartes, et utilisez « Annuler la dernière réorganisation » si quelque chose s'est mal passé ; avec « Repositionnement automatique après la création » activé, il se lance tout seul environ 30 secondes après votre dernière carte. Côté Anki, les deux nécessitent AnkiConnect (Anki sur ordinateur) ; avec la révision Fushi, il suffit de régler l'« Ordre des nouvelles cartes » du paquet sur « Par fréquence ».
- **Plusieurs lignes, une carte** : quand une réplique s'étend sur deux ou trois sous-titres, faites une **sélection multiple** dans la liste des sous-titres avant de créer la carte ; la phrase et l'audio couvrent alors toute la durée. Les recherches fusionnent aussi les sous-titres adjacents.
- **Combien par jour** : moins, c'est mieux. Une dizaine de nouvelles cartes par jour tout en continuant à regarder vaut mieux qu'une centaine un jour et plus de révisions le lendemain. Quels mots méritent une carte : [la première carte](/faq/first-card.fr).
- **Le modèle** : le paquet créé par Fushi utilise Lapis ; la correspondance des champs se trouve dans **Paramètres → Création de cartes**, et vous pouvez aussi associer votre propre type de note.

## Situations courantes

- **Erreur d'importation du paquet** : il s'agit très probablement d'une version obsolète d'Anki téléchargée sur un site tiers ; installez la version officielle depuis [apps.ankiweb.net](https://apps.ankiweb.net/).
- **Les cartes atterrissent dans le mauvais paquet / les champs sont vides** : vérifiez la correspondance du paquet et des champs dans **Paramètres → Création de cartes** ; changer de type de note oblige à refaire la correspondance.
- **Les cartes créées sur le téléphone doivent aller dans l'Anki de l'ordinateur** : utilisez « Envoyer au périphérique apparié » depuis [Fushi Interconnect](/faq/interconnect.fr) ; pour les autres options (cartes en attente, synchronisation sans Anki installé), voir [Comment connecter Anki ?](/faq/anki.fr).
