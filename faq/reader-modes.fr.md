---
title: "Paginé, défilement ou visual novel (VN) : quelle différence entre les modes de lecture de Fushi, et lequel choisir ?"
description: "Le mode paginé tourne les pages une à une comme un livre papier et convient aux light novels verticaux ; le défilement est une longue bande continue, idéale pour les romans web et la lecture à une main sur téléphone ; le mode visual novel affiche un paragraphe ou quelques phrases par écran avec un effet machine à écrire, parfait pour la lecture intensive et les livres audio. Les trois permettent de rechercher un mot d'un appui et de créer des cartes, et vous pouvez changer à tout moment sans perdre votre place."
category: "Livres"
order: 62
date: 2026-11-30
lang: fr
---

Le lecteur de romans de Fushi propose trois façons de présenter un livre : **Paginé**, **Défilement** et **Visual novel**. Ils lisent le même EPUB avec la même progression, et la recherche de mots et la création de cartes fonctionnent de façon identique ; la seule différence est la manière dont le texte est disposé à l'écran et dont vous avancez. Cet article explique l'aspect de chaque mode, ses réglages propres et quand l'utiliser.

## Où changer de mode

Deux points d'entrée modifient le même réglage :

- Pendant la lecture, ouvrez **Paramètres du lecteur → Disposition → Fréquemment utilisés → Mode de lecture** ; les trois options sont « Paginé », « Défilement » et « Visual novel » ;
- En dehors d'un livre, **Paramètres → Lecture → Mode et orientation → Mode de lecture**.

C'est un réglage global du lecteur, partagé par tous les livres. Après le changement, le chapitre en cours est remis en page dans le nouveau mode et votre position de lecture reste sur le même caractère : vous ne revenez pas au début du chapitre. Le sens d'écriture (vertical / horizontal) est une option distincte, et chacun des trois modes peut se combiner avec l'un ou l'autre. « Suivre la mise en page du livre » est activé par défaut : quand un livre déclare son sens d'écriture et de pagination (métadonnées EPUB), c'est lui qui l'emporte, et vos réglages ne s'appliquent qu'à ce que le livre ne déclare pas.

## Paginé : tourner les pages une à une comme dans un livre papier

Le mode paginé est le mode par défaut. Le texte est découpé en pages qui tiennent à l'écran ; chaque tour de page remplace tout l'écran, les limites de page restent fixes et vous savez toujours où se termine une page.

- **Comment tourner** : glisser vers la gauche / la droite (sur ordinateur, faire glisser horizontalement à la souris fonctionne aussi), la molette de la souris, les touches fléchées ou Page précédente / Page suivante ; sur Android, vous pouvez activer « Tourner les pages avec les boutons de volume ». Si le sens vous semble inversé, **Paramètres du lecteur → Pages et gestes → Sens de tournage des pages** propose « Inverser la direction du balayage pour tourner les pages » et « Inverser le sens des touches gauche/droite pour tourner les pages ». Si la molette tourne les pages trop vite, augmentez « Intervalle de changement de page à la molette » ; si votre téléphone tourne les pages par accident, ajustez « Sensibilité du changement de page par glissement ».
- **Affichage des pages** (**Paramètres du lecteur → Disposition → Fréquemment utilisés**) : réservé au mode paginé, avec trois options : « Simple », « Deux pages » et « Auto ». « Auto » dispose deux pages côte à côte comme dans un livre ouvert sur un pliable déplié ou dans une fenêtre large en paysage ; le texte vertical sur deux pages nécessite un WebView récent. L'option n'apparaît pas dans les modes défilement et visual novel.
- **Mode d'étalement** : pour les pages d'illustrations. Lorsqu'il est activé (ou sur « Auto »), deux illustrations pleine page adjacentes qui vont ensemble sont affichées côte à côte comme une double page ; la « Direction d'étalement » peut être de droite à gauche (livres japonais) ou de gauche à droite.

Idéal pour : les light novels et bunkobon japonais en vertical. Le mode paginé est le plus proche du rythme d'un livre imprimé et donne le sentiment le plus net de « la page où j'en suis ».

## Défilement : une longue bande continue

Le mode défilement dispose un chapitre en une bande continue, sans pages ; vous poussez du doigt et le texte défile.

- **Le texte horizontal défile de haut en bas, le texte vertical sur le côté** : en vertical, c'est une bande horizontale que l'on pousse de droite à gauche.
- Il y a un peu d'espace vide à la fin de chaque chapitre, de sorte que les dernières lignes peuvent être amenées à un endroit confortable au lieu de rester collées au bord de l'écran ; continuez à faire défiler pour entrer dans le chapitre suivant. Pour éviter toute pause entre les chapitres, activez « Chapitres sans coupure », qui garde chargés le chapitre précédent et le suivant afin que le défilement traverse les limites de chapitre sans rechargement.
- Quand vous continuez à faire défiler après une recherche, la fenêtre se ferme toute seule (« Fermer la fenêtre au défilement » dans **Paramètres du lecteur → Recherche → Fermeture de la fenêtre contextuelle**, valable pour le texte horizontal comme vertical), inutile donc de la fermer à chaque fois.

Idéal pour : les romans web horizontaux (surtout les livres à longs chapitres et sans fioritures que vous téléchargez via les [plugins LNReader](/faq/novel-online.fr)), la lecture à une main sur téléphone, et ceux qui aiment avancer petit à petit au pavé tactile ou à la molette.

## Visual novel : un bloc par écran, révélé caractère par caractère

Le mode visual novel (VN) imite la boîte de texte d'un galgame : seul un petit morceau de texte est à l'écran à la fois, et vous passez à l'écran suivant quand vous l'avez lu. Votre attention reste sur les quelques phrases devant vous, ce qui est idéal pour la lecture intensive, le shadowing ou le suivi d'un livre audio.

Il possède des réglages qui n'apparaissent que dans ce mode, dans **Paramètres du lecteur → Disposition → Réglages du visual novel** :

- **Contenu de l'écran** : « Un bloc » (par défaut, un paragraphe par écran) ou « Phrases ».
- **Phrases par écran** : apparaît lorsque vous choisissez « Phrases » ; de 1 à 12, par défaut 1 phrase par écran.
- **Garder les dialogues ensemble** : lors du découpage par phrases, une réplique entière entre 「」 ou 『』 compte pour une seule phrase ; même si elle contient plusieurs points, elle n'est pas coupée en deux.
- **Vitesse d'affichage du texte** : le texte de chaque nouvel écran apparaît caractère par caractère comme dans un jeu ; la valeur par défaut est de 45 caractères par seconde, et 0 signifie « Instantané ».
- **Un appui sur une zone vide avance** : désactivé par défaut. Une fois activé, appuyer sur un endroit vide passe à l'écran suivant ; si les barres de commande sont masquées à ce moment-là, le premier appui les rappelle, et seul un appui lorsqu'elles sont affichées fait avancer, de sorte que vous ne pouvez jamais perdre l'accès au menu. Quand l'option est désactivée, avancez par balayage, au clavier ou à la manette.
- **Garder la phrase parlée sur un seul écran** (sur la page « Livre audio ») : avec un livre audio, empêche qu'une phrase narrée soit coupée entre deux écrans, pour que vous voyiez toujours la phrase entière que vous entendez.

L'appui pour rechercher un mot et le bouton plus pour créer des cartes fonctionnent en mode VN comme dans les autres, et les furigana du livre s'affichent comme d'habitude.

Idéal pour : mâcher le texte phrase par phrase, s'entraîner au shadowing avec un livre audio, et les joueurs habitués au rythme des galgames. Moins adapté quand vous voulez survoler rapidement ou faire des allers-retours dans le texte précédent ; pour revenir en arrière, il est plus rapide de sauter via **Navigation → Sommaire / Rechercher**.

## Alors, lequel choisir ?

| Votre situation | Recommandé |
|---|---|
| Light novels japonais verticaux, sensation de livre papier | Paginé |
| Tablette en paysage ou ordinateur en plein écran, écran très large | Paginé + Affichage des pages sur « Deux pages » ou « Auto » |
| Romans web horizontaux aux chapitres très longs | Défilement |
| Lecture à une main sur téléphone, dans les moments perdus | Défilement |
| Lecture intensive, recherches phrase par phrase, extraction de phrases | Visual novel (Phrases, 1 à 2 par écran) |
| Lire en suivant un livre audio | Visual novel (avec « Garder la phrase parlée sur un seul écran ») ou Paginé |

Si vous débutez avec des livres japonais authentiques, le mode VN est le moins intimidant : une ou deux phrases par écran, vous cherchez ces quelques mots et vous continuez, si bien que le sentiment de progresser vient vite. Une fois la lecture plus fluide, repassez au paginé ou au défilement pour gagner en vitesse. Passer de l'un à l'autre ne fait rien perdre, choisissez donc ce qui vous convient ce jour-là.

## Mode paroles pour les livres audio

Les livres avec livre audio disposent aussi d'un **mode paroles** (un mode à part entière depuis la 3.4.0) : comme les paroles dans un lecteur de musique, le texte est disposé phrase par phrase et défile avec la narration en mettant en évidence la ligne courante, les illustrations apparaissant entre les lignes sous forme de cartes ; la position de lecture et les statistiques sont comptées par phrase. Ce n'est pas l'un des trois modes ci-dessus ; vous l'activez depuis les commandes de lecture du livre audio (ou en associant le raccourci « Activer/désactiver le mode paroles »), et il possède sa propre « Taille de police des paroles » sur la page **Mode paroles** des paramètres du lecteur. Voir [Comment utiliser les livres audio ?](/faq/audiobook.fr).

## Réglages et articles associés

- Taille de police, interligne, polices, texte vertical / horizontal, furigana et plus : [Réglages typographiques du lecteur](/faq/reader-typography.fr).
- Notions de base du lecteur, recherche d'un appui et création de cartes : [Comment lire des light novels EPUB dans Fushi ?](/faq/epub-reader.fr).
- Écouter en lisant avec des livres audio : [Comment utiliser les livres audio ?](/faq/audiobook.fr).
