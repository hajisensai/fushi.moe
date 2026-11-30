---
title: "Comment Fushi affiche-t-il l'accent de hauteur du japonais ? De quel dictionnaire ai-je besoin ?"
description: "L'accent de hauteur provient d'un dictionnaire d'accent : installez un dictionnaire d'accent au format Yomitan et la fenêtre de recherche trace des lignes haut/bas au-dessus de la lecture, avec la position de l'accent comme [0] ou [1]. Quand vous créez une carte, l'accent et sa catégorie (heiban / atamadaka / nakadaka / odaka) sont ajoutés à la carte, et les cartes Lapis colorent le mot selon son type."
category: "Recherche et dictionnaires"
order: 121
date: 2026-11-30
lang: fr
---

Le japonais est une langue à **accent de hauteur** : la même suite de kana peut former des mots différents selon l'endroit où la hauteur monte et descend. はし prononcé bas-haut signifie « pont », haut-bas signifie « baguettes ». Les manuels l'enseignent rarement de façon systématique, et quand on apprend avec des animes et des light novels, on n'a que son oreille, ce qui explique pourquoi beaucoup d'apprenants gardent un accent « étranger » après des années.

Fushi peut tracer l'accent de hauteur de chaque mot directement dans la fenêtre de recherche et le reporter sur la carte quand vous la créez ([révision Fushi](/faq/srs.fr) ou Anki). Il n'y a qu'un seul prérequis : **installer un dictionnaire d'accent**.

## D'abord quelques termes : noyau d'accent, heiban, atamadaka, nakadaka, odaka

L'accent de hauteur du japonais de Tokyo (la langue standard) peut se décrire avec un seul nombre : la **mora après laquelle la hauteur descend** (le noyau d'accent).

| Nombre | Nom | Schéma | Exemple |
|---|---|---|---|
| `[0]` | Heiban (plat) | Première mora basse, puis haut jusqu'au bout ; une particule suivante reste haute | さくら [0] |
| `[1]` | Atamadaka (tête haute) | Première mora haute, descente dès la deuxième | いのち [1] |
| `[2]` ou plus, inférieur au nombre de moras | Nakadaka (milieu haut) | Première mora basse, montée, puis descente après une mora du milieu | おかし [2] |
| Égal au nombre de moras | Odaka (fin haute) | Monte comme le heiban, mais une particule suivante descend | はな (fleur) [2] |

Les verbes et les adjectifs ne se répartissent généralement pas entre ces quatre types ; ils sont simplement accentués ou non accentués. Les accentués s'appellent **kifuku**, les non accentués sont heiban.

Les moras se comptent en kana : les petits ゃゅょ ne comptent pas seuls et fusionnent avec le kana précédent (きょ est une mora), tandis que la marque de voyelle longue ー, le petit っ et le ん comptent chacun pour une mora.

Inutile de mémoriser ce tableau : Fushi transforme les nombres en lignes et en catégories visibles. Mais savoir que `[0]` est heiban et `[1]` atamadaka vous permet de lire la fenêtre d'un coup d'œil.

## Le dictionnaire dont vous avez besoin

Les données d'accent proviennent de **dictionnaires d'accent au format Yomitan** : ils stockent des enregistrements `pitch` (mot vedette + lecture + position de l'accent) dans le `term_meta_bank` de Yomitan, et non un bloc de texte de définitions. Une fois importés, Fushi les range dans le groupe « Dictionnaires d'accent tonal » de **Paramètres → Recherche → Dictionnaires**.

- Si vous avez installé le [pack recommandé](/faq/pack.fr), il inclut déjà un dictionnaire d'accent.
- Pour en ajouter un vous-même, trouvez un dictionnaire d'accent maintenu librement par la communauté Yomitan (un zip) et importez-le dans la gestion des dictionnaires ; les étapes sont décrites dans [Comment importer des dictionnaires](/faq/dictionaries.fr). Un seul suffit ; deux ou trois peuvent se recouper.
- **Les dictionnaires MDX ne peuvent pas fournir d'accent structuré** : certains dictionnaires monolingues MDX écrivent « ［0］ » ou des marques d'accent dans leurs définitions, mais cela ne fait que partie du texte de la définition. Fushi ne le reconnaît pas comme des données d'accent et aucune section d'accent n'apparaît. Pour avoir les lignes haut/bas, installez un dictionnaire d'accent au format Yomitan.
- **Les dictionnaires IPA** appartiennent à la même famille : Yomitan possède un mode `ipa` (courant pour l'anglais et d'autres langues) qui stocke des transcriptions phonétiques. Fushi les affiche au même endroit que l'accent de hauteur, sous forme d'une étiquette supplémentaire du type `[ˈwɔːtər]` à côté de la lecture, de sorte que les autres langues obtiennent leur prononciation au même emplacement.

## À quoi ressemble l'accent de hauteur dans la fenêtre

Avec un dictionnaire d'accent installé, chaque entrée reçoit une section « accent » sous sa lecture :

- **La lecture est découpée en moras**, chacune avec une ligne au-dessus ou en dessous : pour les moras hautes la ligne est au-dessus, pour les basses elle est en bas, et la mora où la hauteur descend reçoit un coude vers le bas. Ce que vous voyez est le contour mélodique du mot.
- **Un nombre suit**, par exemple `[0]` ou `[3]` : la position de l'accent décrite plus haut.
- **Les mots admettant plusieurs accents** (lectures anciennes et récentes, par exemple) obtiennent plusieurs lignes.
- **Chaque ligne porte le nom de son dictionnaire source.** Quand plusieurs dictionnaires d'accent donnent exactement le même résultat, ils fusionnent en une seule ligne avec une seule étiquette « Accent · N » (N = nombre de dictionnaires) ; survolez-la pour voir lesquels, ou touchez-la sur un écran tactile pour déplier le nom de chaque dictionnaire.

« **Dédupliquer les accents tonaux** » dans **Paramètres → Recherche → Contenu des entrées** (activé par défaut) détermine le traitement des répétitions : tant qu'il est activé, chaque schéma d'accent n'est affiché qu'une fois, et un deuxième dictionnaire qui indique aussi `[0]` ne trace pas de ligne supplémentaire ; désactivez-le et chaque dictionnaire affiche le sien. Avec un seul dictionnaire d'accent, ce réglage ne change rien.

La police et les couleurs de la section d'accent se modifient séparément dans **Paramètres → Recherche → Style du dictionnaire** (l'éditeur de style comporte une partie « Accent tonal »).

## Comment l'accent arrive sur la carte à la création

Quand vous touchez le plus pour créer une carte, l'accent produit deux valeurs de champ utilisables :

| Marqueur | Contenu |
|---|---|
| `{pitch-accent-positions}` | La liste des positions d'accent (nombres comme `[0]`, `[2]` ; les transcriptions des dictionnaires IPA y sont aussi fusionnées) |
| `{pitch-accent-categories}` | Les catégories : heiban, atamadaka, nakadaka, odaka, kifuku |

Il existe aussi un `{phonetic-transcriptions}` distinct qui ne contient que de l'IPA.

Avec le **paquet Lapis** que Fushi crée en une touche, tout est déjà associé : `PitchPosition` ← `{pitch-accent-positions}` et `PitchCategories` ← `{pitch-accent-categories}` ; rien à configurer. Avec votre propre type de note, associez les champs correspondants à ces marqueurs dans **Paramètres → Création de cartes → Correspondances des champs**.

Quand plusieurs dictionnaires donnent le même accent, la création utilise le même résultat fusionné que celui de la fenêtre, si bien que cinq dictionnaires d'accent ne mettent pas cinq `[0]` identiques sur votre carte.

## Ce que ça donne sur la carte : graphiques d'accent et couleurs Lapis

Le modèle de carte Lapis lit le champ `PitchPosition`, **dessine la lecture sous forme de graphique d'accent** sur la carte (les mêmes lignes haut/bas et le même coude vers le bas que dans la fenêtre) et **colore le mot selon le type d'accent**, aussi bien le mot en haut de la carte que le mot cible en gras dans la phrase d'exemple :

| Type | Couleur |
|---|---|
| Heiban | Bleu |
| Atamadaka | Rouge |
| Nakadaka | Orange |
| Odaka | Vert |
| Kifuku | Violet |

Pendant les révisions, vous n'avez pas besoin du nombre ; un coup d'œil à la couleur vous dit comment le mot se prononce, et avec le temps couleur et accent se fondent dans votre esprit. Pour beaucoup de gens, c'est la façon la moins laborieuse d'apprendre l'accent : **ne le mémorisez pas, regardez-le simplement passivement chaque jour en révision**.

Lapis comprend aussi la notation d'accent de style kana écrite dans le champ (lectures avec la marque de chute « ＼ ») et certains formats que les dictionnaires placent dans leurs définitions ; la voie la plus fiable reste toutefois de laisser Fushi remplir `{pitch-accent-positions}`.

## S'entraîner à l'accent : audio et shadowing

Les lignes seules ne suffisent pas : l'accent s'apprend à l'oreille :

- Touchez le **haut-parleur** pendant une recherche pour entendre le mot (le pack recommandé comprend une bibliothèque de prononciation locale) et écoutez-le plusieurs fois en regardant les lignes ; voir [Comment installer l'audio des mots](/faq/word-audio.fr).
- Mettez l'audio du mot et celui de la phrase au verso de la carte ; en révision, lisez d'abord vous-même, puis comparez avec l'original.
- Quand une réplique d'anime mérite d'être travaillée, rejouez-la et faites du shadowing avec l'audio de phrase de Fushi. Créez la carte avec la phrase entière et l'audio original est ajouté à la carte.
- Les dictionnaires d'accent décrivent un mot **prononcé isolément**. Dans la parole continue, les particules, les composés et l'intonation modifient tous l'accent réel ; n'attendez donc pas que chaque mot d'une phrase corresponde exactement au dictionnaire.

## Problèmes courants

- **Pas de section d'accent dans la fenêtre** : aucun dictionnaire d'accent n'est installé, ou il est masqué ; vérifiez le groupe « Dictionnaires d'accent tonal » dans la gestion des dictionnaires.
- **Certains mots n'ont pas d'accent** : le dictionnaire d'accent ne contient pas le mot (fréquent pour les emprunts, les noms propres et les mots rares), ou la lecture ne correspond pas ; l'accent est associé par mot vedette + lecture, donc si le dictionnaire donne une autre lecture, rien ne s'affiche.
- **Pas de couleurs sur la carte** : vérifiez si le champ `PitchPosition` est vide ; avec un type de note personnalisé, la coloration est une fonction du modèle Lapis que d'autres modèles peuvent ne pas avoir.
- **Le même accent s'affiche deux fois** : activez « Dédupliquer les accents tonaux ».
- **Je veux seulement le nombre, pas les lignes** : les lignes de la fenêtre font partie de son rendu ; l'affichage d'un graphique sur la carte dépend du modèle. Le style Lapis peut être prévisualisé et modifié dans **Paramètres → Création de cartes → Style de carte Lapis**.
