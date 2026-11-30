---
title: "Les sous-titres ne collent pas à l'image (en avance ou en retard) : que faire ?"
description: "Si les sous-titres sont décalés d'un nombre fixe de secondes du début à la fin, sous-titres et vidéo sont de versions différentes (BD ou WEB, avec ou sans l'OP) ; si le décalage grandit au fil de l'épisode, les fréquences d'images diffèrent. Le lecteur de Fushi propose « Synchronisation des sous-titres » avec un curseur, l'alignement automatique et l'alignement par forme d'onde, mémorisés par épisode ; le menu des sous-titres permet aussi d'aligner sur les sous-titres intégrés ou de resynchroniser ligne par ligne avec un modèle vocal."
category: "Sous-titres et vidéo : les bases"
order: 240
date: 2026-11-30
lang: fr
---

Un sous-titre externe n'a pas été fait pour votre fichier vidéo exact, les décalages sont donc normaux. Commencez par identifier de quel type de décalage il s'agit, puis corrigez en conséquence.

## Deux types de décalage

**Un décalage constant** : du début à la fin, le sous-titre est en avance (ou en retard) sur le son du même nombre de secondes. La cause : des **versions différentes** du sous-titre et de la vidéo :

- les éditions Blu-ray et TV / WEB diffèrent : la version BD peut ajouter quelques secondes de noir, supprimer les transitions de coupures publicitaires, ou commencer avec ou sans une scène d'introduction avant l'OP ;
- une version a coupé l'OP / l'ED alors que le sous-titre a été fait pour la version complète.

**Une dérive croissante** : correct au début, mais en retard de deux ou trois secondes au bout de vingt minutes. C'est la **fréquence d'images** : le sous-titre a été fait pour une version PAL à 25 ips et la vidéo est à 23,976 ips, ou l'inverse ; quelques images par minute s'accumulent en secondes à la fin. Un décalage fixe ne peut pas y remédier ; il faut étirer le sous-titre.

Il existe un troisième cas : **seules certaines lignes sont décalées** : le sous-titre lui-même est mal minuté, procurez-vous-en un autre.

## Ajuster dans Fushi

Les réglages rapides du lecteur contiennent « Synchronisation des sous-titres » :

- **Curseur / pas** : faites-le glisser, ou ajustez par pas de ±100 ms et similaires. Sous-titre en avance → déplacez vers le positif (retarder) ; en retard → négatif. Faites coïncider l'instant où une réplique commence avec l'instant où le sous-titre apparaît, et c'est réglé.
- **Aligner les sous-titres** : laissez Fushi calculer un décalage.
- **Alignement de forme d'onde** (vidéos locales) : ouvre toute la forme d'onde audio avec le début de chaque réplique tracé sous forme de ligne ; faites glisser latéralement et placez les lignes sur les pics de parole. Le faire à l'œil une fois vaut mieux que tâtonner avec le curseur ; sur téléphone, la forme d'onde peut ne pas pouvoir être construite — utilisez alors le curseur.

Le décalage est **mémorisé par épisode** : changer d'épisode ou rouvrir le conserve. La création de cartes découpe aussi l'audio et l'image avec le décalage appliqué, de sorte que les cartes ne capturent jamais la ligne voisine.

L'**Atelier de sous-titres** du menu des sous-titres du lecteur (une page plein écran depuis la 3.4.0) offre deux autres outils d'alignement :

- **Aligner sur les sous-titres intégrés** (vidéos locales) : lorsque la vidéo contient sa propre piste de sous-titres texte (même en anglais), le début de ses lignes sert de référence pour caler votre sous-titre externe. S'ils ne correspondent pas (mauvais épisode, autre montage), rien ne change. Quand les téléchargements d'animes associent des sous-titres à une vidéo possédant une piste intégrée, ils ont déjà été alignés ainsi une première fois.
- **Resynchroniser avec le modèle vocal** : la reconnaissance vocale sur l'appareil écoute l'épisode et resynchronise chaque ligne, produisant un nouveau fichier de sous-titres ; elle corrige les décalages fixes ainsi que la dérive de fréquence d'images et les décalages par segments évoqués plus bas, sans changer un seul caractère du texte ni son ordre. Il faut d'abord télécharger un modèle vocal et choisir la bonne langue parlée, et un épisode complet prend un certain temps.

## Ça dérive encore après l'alignement

Alors c'est la fréquence d'images et un décalage fixe n'y changera rien. Options :

- essayez d'abord **Resynchroniser avec le modèle vocal** dans l'atelier de sous-titres : il minute chaque ligne au lieu de s'appuyer sur un seul décalage ;
- récupérez un sous-titre sur [Jimaku](https://jimaku.cc) **pour la version de votre vidéo** : les entrées indiquent souvent les versions BD et WEB, et le nom du fichier précise laquelle ;
- ou procurez-vous la version de la vidéo qui correspond au sous-titre ;
- pour corriger vous-même, utilisez [Aegisub](https://aegisub.org/) ou [Subtitle Edit](https://www.nikse.dk/subtitleedit) : la « conversion de fréquence d'images » ou la « synchronisation en deux points » étire le sous-titre à la bonne longueur ; puis réimportez-le.

## Choisir d'emblée la bonne version évite les ennuis

Si le sous-titre associé par les téléchargements d'animes de Fushi avec « Inclure les sous-titres » ne convient pas, ajoutez-en un à la main : vérifiez si le nom de la release indique **BDRip** ou **WEB-DL** ([lire les noms de release](/faq/release-names.fr)) et importez la version correspondante depuis Jimaku.
