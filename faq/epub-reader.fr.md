---
title: "Comment lire des light novels EPUB dans Fushi, chercher un mot d'une simple pression et créer des cartes ?"
description: "Importez un light novel EPUB dans Livres et il s'ouvre dans un lecteur de texte vertical : touchez n'importe quel mot pour afficher une fenêtre de dictionnaire, touchez le plus pour en faire une carte avec la phrase et la couverture du livre (plus l'audio de narration pour les livres audio). Elle part par défaut dans la révision de Fushi, ou dans Anki si vous préférez. Modes paginé, défilement et visual novel ; la progression et la vitesse de lecture sont suivies automatiquement."
category: "Livres"
order: 61
date: 2026-11-30
lang: fr
---

Ce qui est pénible quand on lit des light novels japonais, ce n'est pas le nombre de mots inconnus, c'est que **chaque recherche vous sort du livre** : passer à une application de dictionnaire, taper les kana, revenir et retrouver sa place. Le lecteur de Fushi réduit cela à une seule pression : la fenêtre du dictionnaire flotte au-dessus du texte, vous la fermez et continuez à lire, et un mot qui mérite d'être gardé part dans la révision de Fushi (ou dans Anki) d'une pression de plus. Voici tout le parcours : ajouter à Livres → ouvrir → chercher → créer une carte → suivre la progression. Les exemples sont en japonais, mais les livres dans d'autres langues fonctionnent de la même façon.

## Étape 1 : mettre le livre dans Livres

Dans la barre du bas, allez dans **Livres → Importer**, touchez **Importer un livre**, choisissez votre fichier `.epub` sous **Choisir un EPUB**, saisissez le titre et importez. **Importer un dossier** permet d'analyser d'un coup tout un dossier de livres ; sur ordinateur, vous pouvez aussi glisser les fichiers directement dans la fenêtre. Outre l'EPUB, vous pouvez importer des PDF, du texte brut comme le TXT et des archives entières, et si vous n'avez qu'un peu de texte, vous pouvez utiliser « Coller du texte » et le lire directement ; détails dans [Quels formats de livre Fushi peut-il importer ?](/faq/book-import.fr).

Fushi ne peut ouvrir que les fichiers **sans DRM**. Si un livre acheté dans une boutique de livres numériques est protégé par DRM (chiffré), le lecteur ne peut pas l'ouvrir, et Fushi ne peut pas contourner cela ; à l'achat, privilégiez les boutiques qui vendent des EPUB sans DRM.

Pas encore de livres et envie de romans web gratuits pour vous entraîner ? Voir [Comment lire des romans web en ligne avec les plugins LNReader ?](/faq/novel-online.fr).

## Étape 2 : ouvrir le livre et découvrir le lecteur

Touchez un livre dans Livres pour ouvrir le lecteur. Par défaut, c'est le mode **paginé** avec « Suivre la mise en page du livre » activé : les EPUB de light novels japonais déclarent généralement un texte vertical qui se tourne de droite à gauche, ils s'ouvrent donc exactement comme un bunkobon papier ; les livres qui ne déclarent rien utilisent le sens d'écriture de vos réglages du lecteur. Sur les grands écrans et les pliables dépliés, **Affichage des pages** permet de choisir Simple, Deux pages ou Auto.

Des barres de contrôle se trouvent en haut et en bas de l'écran. La « Barre de contrôle flottante » est activée par défaut : laissez-la tranquille quelques secondes et elle se masque ; touchez un endroit vide du texte pour la faire revenir. Les boutons que vous utiliserez le plus :

- **Navigation** : trois pages – **Sommaire** (aller à un chapitre), **Favoris** (phrases enregistrées), **Rechercher** (chercher dans tout le livre ou aller directement à une position de caractère) ;
- **Parcourir les illustrations** : toutes les illustrations du livre en mosaïque ; touchez-en une pour y aller ;
- **Statistiques de lecture** : ce que vous avez lu pendant cette session, ce chapitre et ce livre, ainsi que le **Temps restant** à votre vitesse actuelle ;
- **Livre audio** : ouvre le panneau de lecture lorsque le livre a un audio de narration – voir [Comment utiliser les livres audio ?](/faq/audiobook.fr) ;
- **Réglages du lecteur** : taille de police, interligne, texte vertical / horizontal, thème et tourne de pages se trouvent ici et s'appliquent immédiatement – voir [Réglages typographiques du lecteur](/faq/reader-typography.fr).

Il y a plusieurs façons de tourner les pages : balayer vers la gauche ou la droite (sur ordinateur, glisser horizontalement avec la souris fonctionne aussi), la molette de la souris, les touches fléchées ou Page préc. / Page suiv. ; toucher un endroit vide du texte affiche / masque les barres de contrôle. Sur Android, vous pouvez aussi activer « Tourner les pages avec les boutons de volume » sous **Réglages du lecteur → Pages et gestes**. Si le texte vertical paginé ne vous convient pas, passez au mode défilement ou visual novel – les différences sont expliquées dans [Paginé, défilement ou visual novel : quel mode de lecture utiliser ?](/faq/reader-modes.fr).

## Étape 3 : toucher un mot pour le chercher

C'est le cœur du lecteur. Il vous faut au moins un dictionnaire installé (pour le japonais, installez simplement le pack recommandé – voir [Qu'est-ce que le pack recommandé ?](/faq/pack.fr)).

- **Téléphone / tablette** : touchez un mot. Fushi prend une suite de texte à partir du caractère touché et laisse le dictionnaire trouver la plus longue correspondance, vous n'avez donc jamais à sélectionner quoi que ce soit à la main – touchez le premier caractère de 「食べられなかった」 et le dictionnaire le résout en 「食べる」 et explique la conjugaison.
- **Ordinateur** : le clic fonctionne de la même façon ; vous pouvez aussi maintenir **Maj** et déplacer la souris sur le texte pour obtenir directement la fenêtre. Si maintenir Maj est pénible, activez « Rechercher au survol » sous **Réglages du lecteur → Recherche** : il suffit alors de laisser la souris sur un caractère pour le chercher (ordinateur uniquement).
- **Clavier / manette** : le raccourci « Activer le curseur de recherche » place un curseur dans le texte ; déplacez-le caractère par caractère avec les flèches et appuyez sur confirmer pour chercher – vous pouvez finir tout un livre sans toucher la souris.

Des mots inconnus dans une définition ? **Continuez à toucher dans la fenêtre** et cherchez-les couche par couche ; quand vous avez fini, touchez en dehors de la fenêtre ou balayez-la pour la fermer. Si la fenêtre flottante masque le texte pendant la lecture de romans, activez « Ancrer dans les romans » dans les réglages de recherche : la fenêtre devient un panneau pleine largeur fixé en bas de l'écran. Ce réglage ne concerne que les romans ; les mangas et les jeux ont leurs propres réglages. Avec « Lire automatiquement le mot lors de la recherche » activé, chaque recherche joue aussi la prononciation du mot.

Si le livre a des furigana (lectures ruby) et que vous les avez réglés sur « Basculer », toucher une lecture masquée ne révèle que la lecture de ce mot sans lancer de recherche – pratique pour deviner d'abord la lecture puis la vérifier.

## Étape 4 : toucher le plus pour garder un mot qui le mérite

À côté de chaque entrée de la fenêtre se trouve un plus. Touchez-le et le mot devient une carte. Par défaut, la carte va dans la révision intégrée de Fushi, sans rien d'autre à installer – voir [Qu'est-ce que la révision de Fushi ? Puis-je réviser sans Anki ?](/faq/srs.fr).

Si vous préférez continuer à utiliser Anki : réglez **Paramètres → Création de cartes → Destination des cartes** sur **Anki** ; si vous n'avez pas encore connecté Anki, lisez d'abord [Comment connecter Anki ?](/faq/anki.fr).

Une carte créée depuis un livre contient :

- **La phrase** : la phrase dans laquelle vous avez cherché le mot, avec le mot en gras ;
- **Une image** : la couverture du livre, pour reconnaître au premier coup d'œil de quel livre vient la carte pendant les révisions ;
- **L'audio de la phrase** : quand le livre a un livre audio et que cette phrase est associée à l'audio, la carte inclut la narration de cette phrase ;
- **L'audio du mot** : ajouté automatiquement lorsqu'une bibliothèque audio de prononciation est installée.

Les cartes de la révision de Fushi utilisent le type de note intégré « Fushi Card » ; les cartes envoyées à Anki utilisent par défaut le modèle Lapis intégré. Pour savoir quels mots valent la peine d'être gardés et combien par jour, voir les conseils dans [C'est installé – comment créer des cartes en regardant un anime ?](/faq/first-card.fr).

## Étape 5 : progression, statistiques et changement d'appareil

- **La position de lecture est enregistrée automatiquement**, au caractère près ; fermez l'application, rouvrez-la, et vous êtes de retour sur la même phrase.
- **Statistiques de lecture** : le temps et la vitesse de lecture (car./h) sont enregistrés par livre et par jour ; les « Statistiques de lecture » du lecteur montrent ce livre, la page de statistiques les tendances à long terme.
- **Plusieurs appareils** : avec [l'interconnexion Fushi](/faq/interconnect.fr) ou la synchronisation configurée, reprenez sur ordinateur là où vous vous êtes arrêté sur téléphone.

## Situations courantes

- **Toucher un mot ne fait rien / la fenêtre est vide** : il n'y a très probablement pas encore de dictionnaire installé, ou la langue du dictionnaire ne correspond pas à celle du livre.
- **« Échec de l'ouverture du livre » tout de suite** : le fichier a peut-être un DRM, ou l'EPUB lui-même est corrompu ; si d'autres lecteurs ne l'ouvrent pas non plus, c'est le fichier.
- **Tout le livre est en images et rien n'est touchable** : c'est un livre numérisé (chaque page est une image) sans texte à l'intérieur. Appuyez longuement sur le livre dans Livres et choisissez « Convertir en manga » ; une fois que l'OCR manga l'a reconnu, le texte devient touchable – voir [Comment lire des mangas en ligne et faire l'OCR du texte pour créer des cartes ?](/faq/manga-online.fr).
- **La police, la taille ou la disposition verticale / horizontale ne vous plaisent pas** : tout se trouve dans **Réglages du lecteur** – voir [Réglages typographiques du lecteur](/faq/reader-typography.fr).

Fushi est gratuit et open source ; le lecteur fonctionne sur Windows, macOS (Apple Silicon), Android, iOS et Linux. Choisissez votre plateforme sur la [page de téléchargement](/fr/download).
