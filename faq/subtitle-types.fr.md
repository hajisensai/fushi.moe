---
title: "Sous-titres externes, intégrés, incrustés : lesquels Fushi peut-il interroger ?"
description: "Externe = un fichier de sous-titres séparé à côté de la vidéo ; intégré = une piste de sous-titres commutable dans le mkv / mp4 ; incrusté = du texte peint dans l'image. Les fichiers externes et les pistes texte intégrées peuvent être touchés tout de suite dans Fushi pour chercher des mots et créer des cartes ; les pistes graphiques et les sous-titres incrustés ne sont que des pixels et demandent d'activer « Reconnaître le texte à l'écran en pause » (OCR) avant de pouvoir toucher les mots."
category: "Sous-titres et vidéo : les bases"
order: 200
date: 2026-11-30
lang: fr
---

L'endroit où vit un sous-titre décide s'il est du « texte » ou de l'« image », et c'est ce qui décide si Fushi peut y chercher des mots et créer des cartes.

| | Où | Commutable | Est-ce du texte | Recherche dans Fushi |
|---|---|---|---|---|
| **Externe** | Un fichier séparé à côté de la vidéo (`.srt` / `.ass`…) | Oui | Oui | ✅ |
| **Intégré** | Une piste de sous-titres dans le conteneur mkv / mp4 | Oui | Généralement | ✅ (piste texte) / recherche par OCR en pause (piste graphique) |
| **Incrusté** | Peint dans les images de la vidéo | Non | Non : des pixels | Pas directement ; recherche par OCR en pause une fois activée |

## Sous-titres externes

Un **fichier de sous-titres séparé** à côté de la vidéo, avec le même nom et une autre extension :

```
[Sub] Frieren - 01.mkv
[Sub] Frieren - 01.srt
[Sub] Frieren - 01.ja.ass
```

À l'ouverture d'une vidéo, Fushi cherche automatiquement dans le même dossier un `.srt` / `.ass` / `.ssa` / `.vtt` de même nom. Les fichiers avec un code de langue sont prioritaires (si vous apprenez le japonais, `.ja.srt` d'abord), puis ceux sans code. Vous pouvez aussi importer manuellement n'importe quel fichier de sous-titres dans le lecteur, ou [laisser Jimaku en trouver un](/faq/anime-download.fr) : les sous-titres importés de l'une ou l'autre façon sont copiés dans le dossier propre de Fushi et mémorisés d'un épisode à l'autre et après redémarrage.

L'externe est le type le plus souple : remplacer, resynchroniser ou corriger des sous-titres ne touche que le petit fichier, jamais la vidéo.

## Sous-titres intégrés

Le sous-titre est **une piste empaquetée dans le conteneur**, à côté des flux vidéo et audio ; le lecteur peut la changer ou la désactiver. Un même mkv en contient souvent plusieurs : japonais complet, « Signs & Songs » pour le seul texte à l'écran et les paroles, anglais, chinois…

Il existe deux sortes de pistes intégrées, et la différence est grande :

- **Pistes texte** (ASS / SRT / WebVTT / mov_text) : du texte en dessous. À l'ouverture d'une vidéo, Fushi énumère toutes les pistes de sous-titres du conteneur ; sélectionnez-en une, elle est extraite avec ffmpeg et se comporte exactement comme un fichier externe, recherches comprises.
- **Pistes graphiques** (PGS, VobSub) : les sous-titres Blu-ray et DVD sont des **images bitmap**, une par ligne, sans texte. Fushi les affiche comme sous-titres à l'écran, et le menu des sous-titres étiquette ces pistes « Sous-titre graphique · affiché sur la vidéo · recherche après pause (OCR) » : **mettez en pause** et Fushi applique l'OCR au texte à l'écran pour que vous puissiez le toucher et le chercher. Cette reconnaissance est désactivée par défaut : la première fois que vous mettez en pause sur un sous-titre graphique, Fushi propose « Activer », ou bien réglez « Reconnaître le texte à l'écran en pause » sur « Sous-titres image uniquement » dans le groupe « Sous-titres incrustés » de **Paramètres → Vidéo → Sous-titres**. Pour chercher pendant la lecture, « Convertir en sous-titres texte (OCR) » reconnaît toute la piste une fois, après quoi elle fonctionne comme une piste texte. « Générer des sous-titres » dans l'« Atelier de sous-titres » du menu des sous-titres peut aussi créer un sous-titre texte à partir de l'audio.

Les BDRip faits maison et les mkv de fansub portent surtout des pistes texte ; les fichiers remuxés directement depuis un Blu-ray n'ont souvent que du PGS.

## Sous-titres incrustés (hardsubs)

Le sous-titre a été **peint dans les images pendant l'encodage** et fait autant partie de l'image que les personnages et les décors : impossible de le désactiver, de le remplacer ou de l'extraire, et il n'y a aucun texte à récupérer. Les rips de streaming avec sous-titres de traduction et les vidéos de nombreux sites en ligne sont ainsi.

Pour Fushi, un sous-titre incrusté n'est qu'une image, donc vous ne pouvez pas le toucher comme un sous-titre texte. Pour une ligne occasionnelle, réglez **Paramètres → Vidéo → Sous-titres → « Reconnaître le texte à l'écran en pause »** sur « Toutes les vidéos » : à la mise en pause, Fushi applique l'OCR au texte de l'image et vous pouvez le toucher pour chercher (le bouton « Reconnaître le texte à l'écran » du lecteur ou la touche **O** le lance une fois à la demande). Pour chercher des mots pendant la lecture, il vous faut un sous-titre texte séparé : un sous-titre externe ([Jimaku](https://jimaku.cc) propose des sous-titres japonais pour la plupart des animes), ou un sous-titre généré à partir de l'audio avec « Générer des sous-titres » dans l'« Atelier de sous-titres » du menu des sous-titres. Le texte d'origine reste dans l'image ; s'il gêne, le « Masque de sous-titres » du même groupe peut le recouvrir, et son positionnement « Intelligent » ne le recouvre que lorsqu'il y a du texte. Plus de détails dans [peut-on chercher dans les sous-titres graphiques](/faq/graphic-subtitles.fr).

## Pourquoi les noms se mélangent

« Intégré » et « incrusté » (en chinois, 内封 et 内嵌) sont sans cesse confondus en ligne : les « sous-titres intégrés » de quelqu'un désignent souvent le type mkv commutable. Un test tranche : **si le lecteur peut le désactiver, il est intégré ; sinon, il est incrusté.**

## Choisir dans Fushi

Le menu des sous-titres du lecteur liste ensemble les fichiers externes du dossier et les pistes intégrées du conteneur ; choisissez-en une. Si vous apprenez le japonais, préférez la piste texte japonaise. Si sous-titres et image ne concordent pas, voir [sous-titres désynchronisés](/faq/subtitle-sync.fr).
