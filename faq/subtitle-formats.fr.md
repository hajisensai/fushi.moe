---
title: "SRT, ASS, VTT : quelle différence entre les formats de sous-titres ?"
description: "Le SRT n'est que des horaires et du texte, le plus simple et le plus universel ; l'ASS ajoute polices, couleurs, positions et effets et est le standard du fansub ; le VTT est la version web du SRT. Fushi les lit tous, et la recherche et les cartes utilisent le texte brut sans mise en forme."
category: "Sous-titres et vidéo : les bases"
order: 210
date: 2026-11-30
lang: fr
---

Tout sous-titre texte est au fond un tableau : **cette ligne s'affiche de cette seconde à cette seconde.** Les formats se distinguent par tout ce que ce tableau peut contenir en plus.

| Format | Extension | Peut contenir | Source typique |
|---|---|---|---|
| SubRip | `.srt` | horaires + texte, au mieux gras / italique | rips de streaming, Jimaku, génération automatique |
| SubStation Alpha | `.ass` / `.ssa` | polices, couleurs, contours, positions, animation, karaoké | groupes de fansub, BDRips |
| WebVTT | `.vtt` | horaires + texte, un peu de mise en forme | lecteurs web, sources en ligne |

## SRT : le plus simple

```
12
00:01:04,520 --> 00:01:07,180
魔法使いといえば、たったひとつ。
```

Numéro, heure de début et de fin, texte : c'est tout. Pas de polices, pas de positions ; l'apparence dépend entièrement du lecteur. Comme il ne contient rien de superflu, il **fonctionne partout et tout le monde peut le modifier** : corriger une faute de frappe ou tout décaler de deux secondes, c'est un travail pour le Bloc-notes.

Les sous-titres japonais de Jimaku et ceux extraits de Netflix et d'autres services de streaming sont le plus souvent en SRT.

## ASS : le standard du fansub

```
[V4+ Styles]
Style: Default,Noto Sans JP,60,&H00FFFFFF,...

[Events]
Dialogue: 0,0:01:04.52,0:01:07.18,Default,,0,0,0,,{\an8}魔法使いといえば、たったひとつ。
```

Un fichier ASS commence par définir des **styles** (police, taille, couleur, contour, ombre) et chaque ligne en référence un ; le texte peut aussi contenir des **balises de remplacement** comme `{\an8}` — placer la ligne en haut de l'écran, changer la couleur, fondu enchaîné, coloration karaoké caractère par caractère. La traduction des panneaux, des SMS et des paroles d'OP/ED repose sur tout cela, donc presque toutes les sorties de fansub sont en ASS. `.ssa` est sa version plus ancienne ; tout lecteur qui lit l'un lit l'autre.

Le prix à payer : il demande davantage au lecteur. Un même fichier ASS peut s'afficher différemment selon les lecteurs, et une police manquante est remplacée par une police par défaut.

## VTT : le SRT du web

```
WEBVTT

00:01:04.520 --> 00:01:07.180
魔法使いといえば、たったひとつ。
```

Presque identique au SRT, conçu pour l'élément `<video>` du navigateur (un point au lieu d'une virgule dans les horaires, un en-tête `WEBVTT`). Les lecteurs web et les pistes de sous-titres fournies avec les sources en ligne d'Aniyomi sont presque toujours en VTT.

## Quelle différence dans Fushi ?

**Aucune qui compte** — Fushi lit les quatre (SRT, ASS, SSA, VTT), qu'il s'agisse de fichiers externes ou de pistes mkv intégrées. Le **LRC** (le format de paroles : juste des horodatages et du texte) est aussi pris en charge, pour les livres audio et la musique plutôt que pour les sous-titres vidéo.

La première chose que Fushi fait d'un sous-titre est de **séparer la mise en forme du texte** : la recherche, la création de cartes et ce qui est écrit sur la carte (dans la révision de Fushi ou dans Anki) sont du texte brut ; des balises comme `{\an8}` ne se glissent jamais dans une phrase. Une partie de la mise en forme ASS est rendue (alignement `\an`, `\pos`, italique et gras, couleur, taille, retours à la ligne) ; le karaoké, l'animation et le dessin vectoriel sont ignorés sans bruit — les sous-titres de Fushi forment une couche de caractères sur lesquels on peut appuyer et ne peuvent pas être peints dans l'image comme le fait mpv, sinon l'appui ne fonctionnerait plus.

Pour le japonais, **ne choisissez donc pas selon le format** mais selon le contenu : un sous-titre japonais dont les lignes correspondent aux dialogues vaut plus que n'importe quel effet. L'ASS anglais joliment stylé d'un groupe de fansub ne sert que de référence ; pour créer des cartes, il vous faut le japonais.

## En marge : les sous-titres graphiques

Les PGS (Blu-ray) et VobSub (DVD) ne sont pas du texte mais des images bitmap et n'ont pas vraiment de « format » : Fushi les affiche et, une fois en pause, leur applique l'OCR pour que vous puissiez appuyer et rechercher, ou convertit toute la piste en sous-titre texte par OCR ; voir [sous-titres externes, intégrés et incrustés](/faq/subtitle-types.fr).
