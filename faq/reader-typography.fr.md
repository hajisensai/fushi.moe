---
title: "Comment régler dans le lecteur de Fushi le texte vertical / horizontal, les polices, la taille, l'interligne et les furigana ?"
description: "Toute la mise en page pour lire des light novels japonais se trouve dans les réglages du lecteur : passez du texte vertical à l'horizontal d'une simple touche, importez votre police Mincho ou Gothic préférée comme police du texte, et ajustez la taille, la hauteur de ligne, les marges et l'affichage en page simple ou double avec aperçu en direct ; les furigana peuvent être affichés tels quels, révélés au toucher, atténués ou masqués complètement pour s'exercer aux lectures."
category: "Livres"
order: 63
date: 2026-11-30
lang: fr
---

Avec le même EPUB, une autre police ou un peu plus d'interligne change beaucoup la fatigue de lecture. Chaque option de mise en page du lecteur de Fushi peut être modifiée pendant la lecture ; le texte se recompose aussitôt dans le nouveau style, sans quitter le livre. Cet article passe en revue la direction → les polices → l'espacement → les furigana → les thèmes et styles du livre, avec les mêmes noms de réglages que dans l'app.

## Où modifier

- **Pendant la lecture** : touchez un endroit vide pour afficher les barres de commande, puis touchez **Paramètres du lecteur**. Le panneau compte plusieurs pages : **Thème et police** (papier de lecture, police du texte, taille de police, graisse de police, affichage des furigana), **Disposition** (mode, direction, hauteur de ligne, marges, options avancées), **Pages et gestes**, **Livre audio** et **Recherche**. Un court texte d'exemple en japonais dans le panneau prévisualise vos changements au fur et à mesure.
- **En dehors d'un livre** : **Paramètres → Lecture** propose les mêmes réglages, dans des groupes tels que « Mode et orientation », « Pages et doubles pages », « Typographie » et « Marges ».

Ce sont des réglages globaux du lecteur, un seul jeu partagé par tous les livres.

## Vertical ou horizontal

**Paramètres du lecteur → Disposition → Fréquemment utilisés → Direction d'écriture** : « Vertical » ou « Horizontal ». Le réglage par défaut est vertical, lu de droite à gauche comme un bunkobon japonais ; passez en horizontal pour les romans web horizontaux, les livres en anglais, ou si le texte vertical ne vous convient tout simplement pas. Changer ne vous fait pas perdre votre position de lecture.

Le texte vertical offre quelques réglages fins supplémentaires sous **Disposition → Avancé** (masqués quand vous passez en horizontal) :

- **Orientation du texte** : la façon dont les lettres latines et les chiffres sont composés dans le texte vertical. « Mixte » (par défaut) couche les lettres demi-chasse pour qu'elles suivent la ligne ; « Droit » redresse chaque lettre pour qu'elle s'empile vers le bas comme un kanji.
- **Crénage (vertical)** : active le crénage vertical propre à la police, pour que la ponctuation et les petits kana soient plus serrés.
- **VPAL (alt. vertical)** : active les glyphes verticaux proportionnels de la police, pour un espacement des kana plus naturel. Vous ne verrez de différence que si la police contient réellement ces fonctions OpenType.

Chacun des trois modes (paginé, défilement, visual novel) peut se combiner avec l'une ou l'autre direction ; voir [Quel mode de lecture dois-je utiliser ?](/faq/reader-modes.fr).

## Police, taille et graisse

**Police du texte** ouvre la **Bibliothèque de polices** de toute l'app, où vous pouvez :

- **Importer un fichier de police** : choisir un fichier de police TTF / OTF ou similaire sur votre appareil ;
- **Importer depuis une URL** : coller l'adresse de téléchargement d'un fichier de police ;
- **Ajouter une police système** : utiliser une police déjà installée sur votre ordinateur ;
- **Polices recommandées** : quelques polices chinoises / japonaises courantes, téléchargées d'une touche.

Pour chaque police, vous pouvez cocher ses « Rôles des polices » : « Police du texte des romans », « Police du dictionnaire », « Video Subtitle Font », etc. sont indépendants les uns des autres ; faites glisser les polices pour fixer leur priorité, de sorte que celles du haut sont utilisées en premier et les suivantes ne servent qu'à combler les caractères manquants. Le réglage par défaut est « Par défaut (police du livre / du système) » : rien n'est forcé, les polices déclarées par l'EPUB sont utilisées, et la police système s'il n'y en a pas.

La chaîne de polices dépend aussi de la **langue du contenu** : un même kanji a des formes standard différentes en japonais, en chinois simplifié et en chinois traditionnel, et Fushi choisit les polices selon la langue du livre. Si l'EPUB déclare sa langue, elle est utilisée automatiquement ; si elle est erronée ou absente, faites un appui long sur le livre dans Livres et choisissez « Langue du contenu » pour la définir à la main. Le réglage global se trouve sous **Paramètres → Général → Langue du contenu par défaut**.

**Taille de police** : 8–128, 22 par défaut. Sur un téléphone, 18–24 est généralement confortable ; les tablettes et les ordinateurs supportent plus grand. **Graisse de police** : 100–900, 400 par défaut (normal) ; passez à 500–600 si l'écran paraît délavé ou si la police est trop fine.

## Hauteur de ligne, paragraphes et marges

- **Hauteur de ligne** : 1–3×, 1,65 par défaut. En texte vertical, c'est l'espace entre les colonnes ; avec des furigana, une hauteur de ligne trop faible écrase les lectures, nous suggérons donc de ne pas descendre sous 1,6.
- **Espacement des paragraphes** : espace supplémentaire entre les paragraphes, 0–3 em, 0 par défaut.
- **Retrait de paragraphe** : de combien de caractères chaque paragraphe est mis en retrait, 0 par défaut (le retrait propre au livre est utilisé).
- **Justification du texte** : aligne chaque ligne sur les deux bords (haut et bas en texte vertical).
- **Marge supérieure / inférieure / gauche / droite** : en pourcentage de l'écran, 2 % à gauche et à droite et 0 en haut et en bas par défaut. Diminuez-les pour faire tenir plus de texte sur un téléphone, augmentez-les pour plus de blanc sur une tablette.
- **Affichage des pages** (sous **Disposition → Fréquemment utilisés**) : mode paginé uniquement, avec « Simple », « Deux pages » et « Auto » ; le réglage par défaut « Auto » place deux pages côte à côte sur les pliables dépliés et dans les fenêtres larges en paysage.

## Furigana (lectures ruby)

La façon d'afficher les petites lectures au-dessus des kanji dans les livres japonais se règle sous **Paramètres du lecteur → Thème et police → Masquer les furigana** (aussi sous **Paramètres → Lecture → Mode et orientation**), avec quatre options :

- **Désactivé** (par défaut) : rien n'est masqué, les furigana sont affichés tels quels ;
- **Basculer** : les furigana sont masqués par défaut mais gardent leur place (l'interligne ne saute pas) ; toucher un mot révèle uniquement sa lecture, et ce toucher ne déclenche pas de recherche — pratique pour deviner la lecture d'abord, puis vérifier ;
- **Masqué** : les furigana ne sont pas affichés du tout ;
- **Atténué** : affichés comme d'habitude mais estompés pour ne pas concurrencer le texte ; fonctionne avec les thèmes clairs comme sombres.

Il existe aussi un raccourci « Afficher/masquer les furigana » (associé par défaut à l'appui sur le stick droit, R3, d'une manette ; il n'y a pas de touche de clavier par défaut, mais vous pouvez en associer une — voir [Raccourcis et manette](/faq/shortcuts-gamepad.fr)) : en « Basculer », il révèle / masque de nouveau toutes les lectures de la page d'un coup, en « Atténué », il rétablit temporairement la pleine luminosité ; en « Désactivé » et « Masqué », il n'a aucun effet. La recherche ne dépend pas des furigana : même avec les lectures masquées, toucher un mot vous donne sa lecture.

## Thèmes, styles du livre et illustrations

- **Papier de lecture** : la page **Thème et police** (ou **Paramètres → Apparence**) propose deux lignes, « Papier de lecture clair » et « Papier de lecture sombre », toutes deux sur « Suivre le thème » par défaut, ce qui reprend les couleurs du thème clair ou sombre actuel de l'app. Vous pouvez aussi en choisir un à la main — Écru, Bleu eau ou Eye Care en mode clair, Gris, Sombre ou Noir en mode sombre (le Noir économise davantage d'énergie sur les écrans OLED). Quand l'app passe du clair au sombre, le lecteur adopte le papier correspondant.
- **Prioriser les styles du livre** : activé par défaut, respecte le CSS propre à l'EPUB (styles de titres, mises en page particulières). Quand les styles du livre se battent avec vos réglages (par exemple une taille de police codée en dur dans le livre), désactivez l'option pour que vos réglages l'emportent. Toujours pas satisfait ? Faites un appui long sur le livre dans Livres et choisissez « Modifier le CSS du livre » pour modifier directement la feuille de style de ce livre ; si vous cassez quelque chose, « Tout réinitialiser » le rétablit.
- **Flouter les images (anti-spoiler)** : les illustrations sont affichées floutées jusqu'à ce que vous touchiez pour les révéler, afin que les planches en couleur ne spoilent rien en tournant les pages.
- **Intégrer les illustrations dans le texte** : activé par défaut ; les chapitres séparés ne contenant qu'une image sont fusionnés avec le texte voisin et affichés en continu au lieu d'occuper une page à eux seuls.

## Situations courantes

- **J'ai changé la police mais rien ne s'est passé** : vérifiez d'abord si « Prioriser les styles du livre » est activé et si le CSS du livre impose une police ; vérifiez ensuite que la police est cochée comme « Police du texte des romans » dans la bibliothèque de polices et qu'elle figure près du haut.
- **Les chiffres du texte vertical sont couchés et font bizarre** : réglez « Orientation du texte » sur « Droit ».
- **Les furigana chevauchent la ligne précédente** : augmentez la hauteur de ligne.
- **Les kanji du texte japonais ressemblent à des glyphes de chinois simplifié** : la langue du contenu du livre a été mal détectée ; faites un appui long sur le livre, choisissez « Langue du contenu » et réglez-la sur le japonais.

Pour le reste du lecteur (toucher pour rechercher, création de cartes, progression), voir [Comment lire des light novels EPUB dans Fushi ?](/faq/epub-reader.fr) ; vous n'avez pas encore Fushi ? Rendez-vous sur la [page de téléchargement](/fr/download).
