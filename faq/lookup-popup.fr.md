---
title: "Comment fonctionne la fenêtre de recherche de Fushi ? Recherche au toucher, recherche au survol, recherches dans la fenêtre, création de cartes avec le plus"
description: "Touchez un mot en regardant un anime ou en lisant un light novel ou un manga, et la fenêtre de recherche s'ouvre : plusieurs dictionnaires dans l'ordre de votre choix, verbes et adjectifs ramenés à leur forme du dictionnaire, mots d'une définition sur lesquels on peut toucher pour poursuivre la recherche, un haut-parleur pour l'audio du mot et un plus qui crée une carte dans la révision Fushi (ou dans Anki). Cette page passe en revue chaque bouton et chaque réglage."
category: "Recherche et dictionnaires"
order: 120
date: 2026-11-30
lang: fr
---

Toute recherche dans Fushi aboutit au même endroit : la **fenêtre de recherche**. Le lecteur, les sous-titres vidéo, le texte OCR des mangas, la surcouche des galgames, la page de recherche de l'écran d'accueil, la recherche globale du bureau et l'extension de navigateur ouvrent tous la même fenêtre, avec le même ordre de dictionnaires, la même disposition et le même bouton plus pour créer des cartes. Apprenez-la une fois et vous la connaissez partout.

Si vous n'avez pas encore installé de dictionnaires, lisez d'abord [Comment importer des dictionnaires ?](/faq/dictionaries.fr) ou installez simplement le [pack recommandé](/faq/pack.fr) ; une fenêtre vide signifie presque toujours qu'aucun dictionnaire n'est encore chargé.

## Comment déclencher une recherche : toucher, survol, Shift

| Où | Comment |
|---|---|
| Texte du lecteur, sous-titres de vidéos / d'animes, texte OCR des mangas, surcouche de dialogues des galgames | **Touchez** le mot |
| Bureau (Windows / macOS / Linux) avec « Rechercher au survol » activé | **Laissez la souris** sur un caractère, sans cliquer |
| Extension de navigateur (n'importe quelle page web) | **Maintenez Shift** et déplacez la souris sur le mot ; voir [Comment rechercher des mots dans le navigateur ?](/faq/browser-lookup.fr) |
| Pages web du module « Navigateur » intégré à Fushi | **Touchez** le mot |
| La page de recherche de l'écran d'accueil | Saisissez ou collez du texte, puis touchez un mot dedans |

Ce que vous touchez est une **position**, pas un mot : Fushi prend un segment de texte commençant au caractère touché et le transmet au moteur de dictionnaires pour une recherche de la plus longue correspondance ; l'entrée correspondante la plus longue arrive en premier. Touchez le 食 de 食べられなかった et vous obtenez 食べる ; touchez le べ et la recherche commence à べ. Toucher le premier caractère d'un mot donne les meilleurs résultats.

Les réglages du déclenchement se trouvent dans **Paramètres → Recherche → Déclencheur de recherche** :

- **Rechercher au survol** : recherche automatiquement quand la souris survole un caractère ; inutile de cliquer ou de maintenir Shift. Déclenche au plus une couche de fenêtre. Bureau uniquement. Désactivé par défaut.
- **Reprendre en quittant la recherche** : après une recherche au survol dans une vidéo, éloigner le pointeur du sous-titre ferme la fenêtre et reprend la lecture. Activé par défaut ; ne s'applique qu'aux recherches lancées par survol.
- **Scanner le texte non japonais** : désactivé, la sélection s'arrête aux caractères non japonais au lieu d'avaler les lettres latines ou les chiffres voisins. Activé par défaut. Gardez-le activé si vous étudiez une autre langue que le japonais.
- **Nombre maximal d'entrées dans les résultats** : combien d'entrées une recherche liste. Moins, c'est une fenêtre plus courte ; plus, cela montre davantage de candidats du type « ça pourrait aussi être ce mot ».

En outre, « Pause lors de la recherche » dans **Paramètres → Recherche → Prononciation et retour** (activé par défaut) met la vidéo ou le livre audio en pause pendant la recherche et reprend à la fermeture de la fenêtre.

## Ce que contient la fenêtre : plusieurs dictionnaires, notes de flexion, accent de hauteur, fréquence

Une entrée se lit à peu près ainsi, de haut en bas :

1. **Mot-vedette et lecture**, avec à côté un **haut-parleur** (lire l'audio du mot) et un **plus** (créer une carte).
2. **Balises de désinflexion** : vous avez touché 食べられなかった, l'entrée est 食べる, et de petites balises intermédiaires montrent les transformations traversées (potentiel, négatif, passé…). Les balises qui ont une explication l'affichent en aperçu au survol et épinglent une courte note de grammaire au clic.
3. **Accent de hauteur (pitch accent)** : uniquement avec un dictionnaire d'accents installé — des lignes haut/bas tracées au-dessus de la lecture, suivies de nombres comme `[0]` ou `[2]` ; voir [Comment afficher l'accent de hauteur du japonais ?](/faq/pitch-accent.fr)
4. **Fréquence** : uniquement avec un dictionnaire de fréquence installé — le rang du mot dans chaque liste de fréquence ; voir [Qu'est-ce qu'un dictionnaire de fréquence ?](/faq/frequency.fr)
5. **Définitions** de chaque dictionnaire de termes, un dictionnaire après l'autre, dans l'ordre défini dans la gestion des dictionnaires.

Avec beaucoup de dictionnaires, la fenêtre s'allonge. Quelques commutateurs sous **Paramètres → Recherche → Contenu des entrées** sont faits pour cela :

- **Réduire les dictionnaires** (activé par défaut) : chaque dictionnaire démarre réduit ; touchez son titre pour le déplier. Combiné avec « Déplier automatiquement les lignes », vous pouvez garder la première ou les deux premières lignes dépliées et le reste réduit.
- **Colonnes max du dictionnaire (remplissage auto)** : dispose les cadres de dictionnaires en plusieurs colonnes sur les écrans larges ; les écrans étroits utilisent automatiquement moins de colonnes.
- **Glossaires compacts** : affiche les entrées du glossaire à la suite, séparées par « | », au lieu d'une par ligne.
- **Afficher les balises d'expression** : affiche les balises de catégorie grammaticale / d'usage sur les mots-vedettes.

L'ordre des dictionnaires, leur masquage et leur réduction par dictionnaire se trouvent dans **Paramètres → Recherche → Dictionnaires** ; les polices et les couleurs sont dans « Style du dictionnaire », où chaque dictionnaire peut avoir son propre style.

### Désinflexion : pourquoi un mot fléchi retrouve sa forme du dictionnaire

Les verbes et adjectifs japonais se fléchissent beaucoup et les dictionnaires ne listent que la forme de base. Le moteur de dictionnaires de Fushi embarque des **règles de désinflexion** : il remonte pas à pas le texte touché (なかった → ない → le radical avant la négation → forme de base), recherche chaque candidat, place les correspondances dans le résultat et affiche le chemin sous forme des balises décrites plus haut.

Ce n'est pas réservé au japonais. Fushi a des règles de désinflexion pour plus d'une douzaine de langues, dont le japonais, l'anglais, l'allemand, le français, l'espagnol, le coréen, l'arabe et le latin ; l'anglais gère en plus les formes irrégulières et les verbes à particule (gave up → give up). Les langues sans règles peuvent quand même être recherchées, mais il faut tomber sur la forme de base. Les langues que vous pouvez rechercher dépendent des dictionnaires importés ; voir [Est-ce uniquement pour le japonais ?](/faq/languages.fr)

## Toucher des mots dans la fenêtre : recherche récursive (imbriquée)

Une définition contient un autre mot que vous ne connaissez pas ? **Touchez-le directement dans la fenêtre.** Fushi empile une nouvelle fenêtre sur l'actuelle et recherche le nouveau mot ; vous pouvez continuer à toucher dans celle-ci et creuser couche après couche. Les utilisateurs de Yomitan appellent cela la recherche récursive.

- Tant qu'une fenêtre enfant est ouverte, toucher n'importe où dans la fenêtre parente (y compris le texte de la définition) **ferme d'abord les fenêtres au-dessus** et vous ramène à cette couche ; ce n'est qu'ensuite que toucher un mot de la fenêtre parente lance une nouvelle recherche. Un toucher accidentel sur une couche inférieure ne jette jamais la couche que vous lisez.
- Les liens de renvoi que les dictionnaires MDX placent dans leurs définitions (« → voir … ») relancent aussi la recherche dans la fenêtre au lieu de la faire naviguer ailleurs.
- Dans les écrans de recherche autonomes, comme la page de recherche d'accueil ou la recherche depuis le presse-papiers, la barre supérieure de la fenêtre comporte aussi les boutons « Retour » et « Avancer » pour naviguer entre les mots recherchés.
- La recherche globale du bureau (la carte de recherche en dehors de Fushi) prend aussi en charge l'imbrication ; voir [Puis-je rechercher des mots dans n'importe quelle application de mon ordinateur ?](/faq/global-lookup.fr)

La seule exception est « Rechercher au survol » : le survol ne déclenche qu'une seule couche de fenêtre, sinon balayer la souris sur une définition déclencherait une chaîne de fenêtres. Pour continuer à creuser, touchez.

## Créer des cartes avec le plus : un toucher, une carte

Le **plus** à côté d'une entrée est le bouton de création de cartes. Par défaut, les cartes vont dans la [révision Fushi](/faq/srs.fr) intégrée, sans Anki ; si vous préférez continuer avec Anki, réglez la **Destination des cartes** sur **Anki** dans **Paramètres → Création de cartes** et connectez-le (voir [Comment connecter Anki ?](/faq/anki.fr)) ; la barre supérieure de la fenêtre de recherche permet aussi de la changer temporairement. Une carte reçoit automatiquement le mot-vedette, la lecture, la définition, l'audio du mot, l'accent de hauteur et la fréquence, ainsi que la **phrase** où vous étiez, une capture d'écran ou un extrait vidéo et l'audio d'origine ; ce qui va dans quel champ est déterminé par **Paramètres → Création de cartes → Correspondances des champs**. Le type de note par défaut « Carte Fushi » de la révision Fushi et le paquet Lapis que Fushi crée pour Anki ne demandent aucune configuration.

Quelques détails faciles à manquer :

- **Utiliser la définition d'un dictionnaire précis comme définition principale** : appuyez longuement sur le titre de ce dictionnaire ; il passe en gras dans la couleur d'accent pour indiquer qu'il est sélectionné. Créez la carte maintenant et le champ de définition principale utilisera ce dictionnaire à la place du premier.
- **Le mot est déjà dans une carte** : le plus devient un ✓. Un toucher propose un choix : quelle carte existante écraser, l'afficher / l'ouvrir dans la révision Fushi (l'ouvrir dans Anki si vous utilisez Anki), ajouter une nouvelle carte en double, ou annuler.
- **Mauvaise phrase / envie d'en ajouter une** : « **Création avancée** » dans la fenêtre ouvre un panneau où vous pouvez « Ajouter la précédente », « Ajouter la suivante » ou « Modifier la phrase », et écouter un aperçu de l'audio s'il y en a un ; appuyez ensuite sur « Confirmer la création ». Vous pouvez aussi d'abord « Ajouter cette phrase à la carte » pour plusieurs phrases et en faire une seule carte.
- **Vous utilisez Anki et il n'est pas lancé** : la carte n'est pas perdue ; elle attend dans la file d'attente et est envoyée la prochaine fois qu'Anki est joignable.

Le pas-à-pas complet de la première carte est dans [Comment créer ma première carte ?](/faq/first-card.fr) ; la révision est traitée dans [Puis-je réviser sans Anki ?](/faq/srs.fr) ; si vous utilisez Anki, les réglages recommandés sont dans [Que régler dans Anki après la connexion ?](/faq/anki-basics.fr)

## Clavier, souris et manette

- La **molette de la souris** fait défiler la fenêtre ; **Alt + molette** saute à l'entrée précédente / suivante. La vitesse de défilement est « Vitesse de défilement du pop-up » dans Paramètres → Recherche.
- Le groupe de raccourcis « Pop-up du dictionnaire » (actif tant que le pointeur est sur une fenêtre de dictionnaire) contient « Lire l'audio du mot », « Créer une carte », « Entrée précédente » et « Entrée suivante » ; vous pouvez les réassigner dans **Paramètres → Général → Clavier et manette → Raccourcis**.
- Sur une manette, la croix directionnelle haut/bas change d'entrée par défaut.
- Sur téléphone, vous pouvez balayer la fenêtre pour la faire disparaître ; le fait que le balayage la ferme, la sensibilité du balayage et l'« Animation de fermeture du pop-up » se trouvent tous dans Paramètres → Recherche → Fenêtre pop-up.

## Fenêtre trop grande, trop petite ou qui cache le texte

**Paramètres → Recherche → Fenêtre pop-up** :

- **Largeur max du popup / Hauteur max. de la fenêtre de recherche** : taille de la fenêtre ; sur le bureau, faire glisser le coin inférieur droit de la fenêtre modifie aussi ces valeurs. Romans, mangas et vidéos les partagent.
- **Fenêtre ancrée en bas** : au lieu de suivre le mot, épingle la fenêtre sous forme de panneau pleine largeur en bas de l'écran. Elle peut être activée par contexte (Ancrer dans les romans / Ancrer dans les manga / Ancrer dans les vidéos / Ancrer dans les jeux) — idéal pour lire des romans sur téléphone en portrait.
- **Défilement instantané de la fenêtre** : pour les écrans à encre électronique ; la fenêtre saute d'une distance fixe sans animation de défilement.
- Dans les romans verticaux, la fenêtre est placée à gauche ou à droite de la colonne actuelle pour ne pas cacher la colonne que vous lisez.

## Problèmes courants

- **Toucher ne fait rien / la fenêtre est vide** : vérifiez que des dictionnaires sont importés et non masqués ; saisissez un mot courant dans la page de recherche d'accueil — si rien n'est trouvé là non plus, c'est un problème de dictionnaire.
- **Le résultat est toujours un seul caractère** : vous avez probablement touché le milieu ou la fin du mot — touchez son premier caractère ; ou il vous manque un dictionnaire pour ce type de mot.
- **Le texte de la fenêtre est trop petit** : la barre supérieure de la fenêtre a des boutons pour agrandir / réduire le texte du dictionnaire, et les paramètres comportent « Taille de police du dictionnaire ».
- **Plusieurs dictionnaires répètent le même contenu** : descendez ceux que vous lisez rarement et réduisez-les ; voir [Comment importer des dictionnaires ?](/faq/dictionaries.fr)
