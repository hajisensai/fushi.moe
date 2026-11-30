---
title: "Raw, subbed, BDRip, WEB-DL… comment lire le nom d'une release d'anime ?"
description: "Raw = l'original sans traduction, ce qu'il vous faut pour le japonais ; subbed = avec sous-titres traduits. BDRip vient du Blu-ray, WEB-DL du streaming, TVRip de la diffusion. Ce que dit chaque partie du nom d'une release, pour bien choisir."
category: "Sous-titres et vidéo : les bases"
order: 230
date: 2026-11-30
lang: fr
---

Cherchez une série sur un site BT, ou dans les téléchargements d'anime de Fushi (via les sites BT ou les indexeurs Torznab que vous avez ajoutés vous-même sous « Paramètres → Services en ligne → Indexeurs de ressources »), et vous obtenez une longue liste de titres presque identiques suivis de balises entre crochets. Voici ce qu'elles signifient et lesquelles choisir pour le japonais.

## Raw / subbed

- **Raw** : l'original sans sous-titres traduits. Il peut n'avoir aucun sous-titre, ou des sous-titres japonais (closed captions, sous-titres du Blu-ray).
- **Subbed** : une version avec sous-titres traduits (anglais, chinois…), qui peuvent être [externes, intégrés ou incrustés](/faq/subtitle-types.fr).

Pour apprendre le japonais, **il vous faut des raws** : les sous-titres traduits à l'écran se lisent sans qu'on s'en rende compte et n'apprennent rien. Un raw plus un sous-titre japonais (Fushi peut en associer un automatiquement depuis [Jimaku](https://jimaku.cc)) est la combinaison la plus fluide pour les recherches et la création de cartes. Le filtre « Brut / Traduit en anglais / Non anglais » de la boîte de dialogue « Téléchargement d'anime » de Fushi sépare exactement selon cette ligne.

## Source : BDRip, WEB-DL, TVRip

| Balise | Origine | Caractéristiques |
|---|---|---|
| **BDRip / BDMV / Remux** | Disque Blu-ray | Meilleure image, sans censure, sans logo de chaîne ; sort des mois après la diffusion |
| **WEB-DL / WEBRip** | Streaming (Crunchyroll, Netflix, Bilibili…) | Disponible le jour de la diffusion, qualité moyenne ; porte souvent les sous-titres de la plateforme |
| **TVRip / HDTV** | Enregistrement de la diffusion | Le plus précoce, avec logos de chaîne, bandeaux et censure possible |

- **BDMV** est le dossier brut du Blu-ray, des dizaines de Go ; **Remux** réempaquette les flux du disque dans un mkv sans réencodage : qualité du disque, mais toujours énorme ; **BDRip** est réencodé, un ou deux Go par épisode, et le plus courant.
- **WEB-DL** est le flux pris directement auprès du service ; **WEBRip** est une capture d'écran ou un réencodage, un peu moins bon.
- **CR / NF / AMZN / B-Global** dans un nom indiquent la plateforme source (Crunchyroll, Netflix, Amazon, Bilibili international).

## La partie qualité

`1080p`, `x265`, `Hi10P`, `FLAC` décrivent le codec vidéo et l'audio ; voir [ce que signifient les termes vidéo](/faq/video-basics.fr). En bref :

- **1080p** ou **720p** conviennent tous les deux ; la résolution native de l'anime est souvent inférieure à 1080p ;
- **x265 / HEVC** est plus léger, mais les appareils anciens peuvent ne pas le décoder : choisissez alors x264 ;
- **10 bits** offre des couleurs plus fines ; vérifiez la prise en charge du décodage matériel sur les téléphones.

## Groupes de release

La première balise entre crochets est généralement le groupe de release. Les groupes historiques de BDRip (VCB-Studio, Moozzi2, Beatrice-Raws…) sont réputés pour leur qualité constante ; les groupes de fansub (les divers « Subs ») produisent des releases subbed ; **Erai-raws, SubsPlease** et consorts republient les versions WEB du streaming : les plus rapides, généralement avec des sous-titres externes multilingues.

## Balises de sous-titres

- **CHS / CHT / JPN / ENG** : langue des sous-titres : chinois simplifié / chinois traditionnel / japonais / anglais ;
- **Multi-Subs** : plusieurs langues de sous-titres ; **Dual Audio** : deux pistes audio (généralement japonais + doublage anglais) ;
- **CC** : closed captions, sous-titres dans la même langue conçus pour les sourds et malentendants, avec des indications comme « (la porte s'ouvre) ». Les sous-titres CC japonais des services de streaming japonais sont excellents pour les apprenants.

## Lots et seeders

- **Batch** : une saison entière dans un seul torrent, marqué « Lot » dans les téléchargements d'anime de Fushi. Pour une série terminée, un lot est le plus simple.
- **Seeders** : plus il y en a, plus c'est rapide ; les releases vieilles de plusieurs années peuvent n'en avoir aucun et ne se téléchargeront pas : choisissez-en une autre.
- **Trusted** : certains sites BT marquent les uploaders vérifiés comme fiables ; cochez « Fiables uniquement » dans la boîte de dialogue « Téléchargement d'anime » de Fushi pour ne voir que ceux-là (le site que vous utilisez doit fournir ce marqueur).

## Choisir pour le japonais

Dans cet ordre :

1. **Raw** d'abord ; une version WEB avec sous-titres CC japonais est encore mieux ;
2. séries terminées : **lot BDRip** ; séries en cours de diffusion : **WEB-DL** ;
3. 1080p / 720p au choix ; sur les appareils anciens, évitez x265 et 10 bits ;
4. choisissez « Inclure les sous-titres » de Fushi au téléchargement pour que Jimaku associe des sous-titres japonais : les versions BD et WEB peuvent avoir un minutage différent, et si c'est décalé, voir [sous-titres désynchronisés](/faq/subtitle-sync.fr).

Les étapes concrètes du téléchargement sont dans [Regarder l'anime en streaming ou le télécharger ?](/faq/anime-download.fr).
