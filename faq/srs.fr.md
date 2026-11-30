---
title: "Qu'est-ce que la révision Fushi ? Puis-je réviser sans Anki ?"
description: "La répétition espacée intégrée de Fushi (l'onglet « Révision ») est la méthode de révision recommandée par défaut : paquets, planification RWKV / FSRS-7 et synchronisation entre appareils. Les cartes que vous créez passent directement en révision sans installer Anki, et vous pouvez importer des paquets Anki .apkg / .colpkg ainsi que des fichiers CSV / TSV / TXT. Incluse dans les versions stables depuis la 3.4.0 ; Anki reste disponible comme alternative."
category: "Révision et création de cartes"
order: 55.5
date: 2026-11-30
lang: fr
---

Oui. Fushi a sa propre répétition espacée, l'onglet **Révision** de la barre de navigation : les cartes que vous créez en cherchant des mots vont directement dans ses paquets et sont planifiées par défaut avec RWKV (vous pouvez passer un paquet à FSRS-7 dans ses réglages). Aucune installation d'Anki, aucune configuration nécessaire.

**La révision Fushi est le choix recommandé par défaut.** Anki fonctionne toujours, pour celles et ceux qui l'utilisent déjà ou qui veulent réviser précisément dans AnkiDroid / AnkiMobile / Anki sur ordinateur — voir « Si vous préférez continuer avec Anki » à la fin.

## Quelles versions l'incluent ?

**Les versions stables l'incluent depuis la 3.4.0**, sur les cinq plateformes (iOS compris).

- **Nouvelle installation** : l'accueil comporte une étape « Mode de révision », et **Révision Fushi** est la première option. La choisir active le module et en fait votre destination de création de cartes ; seul « Utiliser Anki à la place… » bascule vers Anki, et l'étape suivante connecte alors Anki et choisit un paquet et un type de note (voir [Comment connecter Anki ?](/faq/anki.fr)).
- **Mise à jour depuis une version plus ancienne** : le module Révision démarre désactivé ; activez « Révision » dans **Paramètres → Navigation et accueil → Modules de fonctionnalités**.

## Qu'est-ce qui change en passant de la 3.3 à la 3.4 ?

- **Mise à niveau de la bibliothèque de révision (protocole 4)** : au premier lancement, votre bibliothèque de révision est convertie une seule fois au nouveau format ; cartes, historique et réglages sont conservés. Dès qu'un appareil en 3.4 se synchronise avec un emplacement de synchronisation, les versions plus anciennes cessent de s'y synchroniser et ne peuvent pas ouvrir la bibliothèque convertie — **mettez à jour tous les appareils et le serveur Fushi ensemble**.
- **Gestes de révision modifiés** : glisser vers le bas annule ; côté réponse, glisser vers la gauche donne Bien et vers la droite donne À revoir ; toucher ne retourne plus la carte. Les raccourcis personnalisés sont conservés.
- **Les limites quotidiennes comptent désormais les révisions par défaut** : les paquets qui comptaient des cartes reçoivent une invite unique, où « Continuer à compter les cartes » conserve l'ancien comportement.
- **Changement de modèle RWKV** : le modèle par défaut est maintenant sm98 ; les paquets RWKV téléchargent les nouveaux poids et rejouent une fois votre historique.

## Que fait-elle ?

- **Prête à l'emploi** : un paquet par défaut et le type de note « Fushi Card » sont prêts, et la phrase, la capture d'écran et l'audio issus de la création de cartes vont sur la carte comme d'habitude.
- **Planification RWKV (par défaut)** : un réseau de neurones estime, à partir de tout votre historique de révisions, à quel point vous vous souvenez encore de chaque carte ; un petit modèle est téléchargé à la première utilisation. L'**Algorithme de planification** d'un paquet peut être basculé sur **FSRS-7**, qui optimise ses paramètres à partir de votre propre historique. Si vous ne voulez pas de quatre boutons, activez « Masquer les boutons « Difficile » et « Facile » ».
- **Ordre d'affichage et limites quotidiennes** : l'**Ordre d'affichage** d'un paquet est personnalisable et peut mélanger révisions et nouvelles cartes ; l'**Unité de limite** de **Révisions par jour** peut être Révisions, Cartes ou Minutes.
- **Nouvelles cartes par fréquence** : réglez l'**Ordre des nouvelles cartes** d'un paquet sur « Par fréquence » et les mots courants viennent en premier (d'après le rang de fréquence enregistré sur la carte lors de sa création).
- **« Générer avec TTS » pour les champs audio** : quand une carte n'a pas d'audio, vous pouvez le synthétiser pendant l'édition de la note.
- **Cherchez des mots directement sur la carte de révision** ; la carte suit votre système de design actuel.
- **Synchronisation entre appareils** : les paquets et la progression de révision voyagent avec la synchronisation, vous pouvez donc réviser sur votre téléphone et créer des cartes sur votre ordinateur ; si les deux côtés ont modifié la même carte, une page de conflit vous laisse choisir. L'accueil de la révision liste aussi les arborescences de paquets des appareils appairés, et le [serveur Fushi](/faq/server.fr) peut lui aussi exécuter la révision Fushi (révision à distance, planification RWKV).
- **Statistiques** : le centre de statistiques comporte un onglet « Révision », avec calibration du modèle et graphiques UM+.
- **Sauvegardes** : les données de révision sont **sauvegardées automatiquement** après chaque modification, et vous pouvez « Restaurer à ce point ». Les sauvegardes restent sur l'appareil ; gardez donc une copie des plus importantes ailleurs.

## Où vont les cartes créées ?

**Paramètres → Création de cartes → Destination des cartes** est un choix exclusif : **Révision Fushi** (recommandé) ou **Anki**. Une carte ne va que dans l'un des deux ; la barre supérieure de la fenêtre de recherche permet de basculer sur-le-champ.

## J'ai déjà beaucoup de cartes dans Anki, ou une liste de mots

Utilisez **Importer** dans la liste des paquets de l'onglet Révision et choisissez un `.apkg` exporté depuis Anki, ou une collection entière `.colpkg` :

- choisissez d'importer ou non la planification (historique de révisions, dates d'échéance) et la configuration des préréglages de paquet ;
- Anki remplacerait toute sa collection par un `.colpkg` ; **Fushi la fusionne à la place** et ne supprime ni ne remplace jamais les cartes que vous avez déjà ;
- l'historique de révision des cartes déjà supprimées dans Anki est conservé lui aussi ;
- vos propres listes de mots peuvent être importées depuis des **CSV / TSV / TXT**, en associant chaque colonne à un champ de note ;
- dans l'autre sens, **Exporter (.apkg)** ramène vos cartes dans Anki.

## Si vous préférez continuer avec Anki

C'est possible ; Anki est désormais l'alternative. Réglez (ou laissez) la destination des cartes sur **Anki**, ou n'activez simplement pas le module Révision, et tout fonctionne comme avant. Vous pouvez aussi importer vos cartes dans la révision Fushi à tout moment, comme dans la section précédente. Voir [Comment connecter Anki ?](/faq/anki.fr) et [Comment utiliser Anki ?](/faq/anki-basics.fr).
