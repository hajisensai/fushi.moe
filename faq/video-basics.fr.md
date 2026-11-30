---
title: "MKV, MP4, H.264, HEVC, 1080p… que signifient ces termes vidéo ?"
description: "Le conteneur (mkv / mp4) est la boîte dans laquelle tout est emballé, le codec (H.264 / HEVC / AV1) est la façon dont l'image est compressée, 1080p est la résolution, et le débit détermine la netteté et la taille du fichier. Savoir cela suffit pour choisir des releases."
category: "Sous-titres et vidéo : les bases"
order: 220
date: 2026-09-20
lang: fr
---

Un fichier vidéo est en réalité plusieurs choses emballées ensemble : l'**image**, le **son**, les **sous-titres** et la **boîte** qui les contient. La suite d'abréviations dans le nom d'une release indique lequel de chaque type a été utilisé.

## Conteneur : mkv et mp4 sont des boîtes

L'extension du fichier désigne le **conteneur**, le format qui regroupe les flux vidéo, les pistes audio, les pistes de sous-titres et les chapitres. Elle ne dit rien de la qualité de l'image.

- **MKV** (Matroska) : accepte tout, un nombre quelconque de pistes audio et de sous-titres, des polices jointes, des chapitres. Les BDRip d'anime et les releases de fansubs sont presque tous en mkv.
- **MP4** : le plus compatible (téléphones, navigateurs et téléviseurs le lisent directement), mais la prise en charge des sous-titres est faible et seuls quelques formats de sous-titres y tiennent. Les vidéos de streaming et des sites en ligne sont surtout en mp4.
- **WebM** : un mkv allégé pour le web, qui ne contient que des codecs ouverts comme VP9 / AV1.

Le mkv et le mp4 d'une même série peuvent avoir exactement la même image ; seule la boîte change.

## Codec : H.264, HEVC, AV1 sont des méthodes de compression

La vidéo brute est beaucoup trop volumineuse pour être stockée ; un **codec** est l'algorithme qui la réduit. Les codecs récents donnent des fichiers plus petits à qualité égale, mais demandent plus de CPU / GPU pour décoder.

| Codec | Aussi appelé | Remarques |
|---|---|---|
| H.264 | AVC, x264 | Ancien et universel ; tous les appareils le décodent en matériel |
| H.265 | HEVC, x265 | 30 à 40 % plus petit que H.264 à qualité égale ; le standard des BDRip |
| AV1 | — | Plus petit encore, ouvert et libre de redevances ; les appareils anciens ne peuvent pas le décoder |

**x264 / x265** dans le nom d'une release sont les noms des encodeurs et signifient H.264 / HEVC. **Hi10P / 10-bit** signifie que chaque composante de couleur est stockée sur 10 bits, ce qui évite le banding dans les dégradés (ciels, ombres) ; les encodeurs d'anime adorent cela, mais les téléphones anciens peuvent ne pas avoir de décodage matériel pour le H.264 10 bits et saccader.

## Résolution : 1080p, 720p, 4K

Les dimensions en pixels de l'image. **1080p** = 1920×1080, **720p** = 1280×720, **4K / 2160p** = 3840×2160 ; le p signifie progressif, le i de **1080i** signifie entrelacé, fréquent dans les enregistrements télé.

Notez que la plupart des animes japonais sont en réalité produits quelque part entre 720p et 900p, et que le « Blu-ray 1080p » est suréchantillonné : un BDRip en 720p suffit généralement amplement pour regarder ; le 1080p apporte surtout une image plus stable et des sous-titres plus nets.

## Débit : netteté et taille

Le **débit** (bitrate) est la quantité de données par seconde consacrée à l'image, en Mb/s. À 1080p égal, un flux à 2 Mb/s et un BDRip à 15 Mb/s se distinguent nettement : des scènes sombres qui virent à la bouillie et des mouvements rapides qui se brisent en blocs sont deux signes d'un débit trop faible.

Taille du fichier ≈ débit × durée : un épisode de 24 minutes fait quelques centaines de Mo en WEB rip de streaming et un ou deux Go en BDRip, et toute la différence vient du débit.

## Fréquence d'images : 23,976 et 24

Images par seconde. L'anime est presque toujours à **23,976 ips** (héritage des normes télé) ; certaines releases indiquent 24. L'écart est de 0,1 %, mais si un sous-titre a été conçu pour l'autre fréquence, il **dérive de plusieurs secondes au fil d'un épisode**, l'une des causes habituelles de [sous-titres désynchronisés](/faq/subtitle-sync.fr).

## Audio : FLAC, AAC, 2.0 / 5.1

- **FLAC** : sans perte, courant dans les BDRip, volumineux ; **AAC / Opus** : avec perte, utilisé par le streaming et les petits encodages ; **AC3 / DTS** : anciens formats surround.
- **2.0** est stéréo, **5.1** est surround. Un même mkv peut contenir à la fois la piste japonaise et un doublage anglais, que l'on change dans le lecteur.

Pour apprendre le japonais, seule la piste originale en japonais compte ; le format n'a pas d'importance.

## Un exemple

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

Conteneur mkv, 1080p, 10 bits (Ma10p), HEVC (x265), audio FLAC sans perte. Pour en savoir plus sur les autres parties du nom d'une release, voir [lire les noms de releases](/faq/release-names.fr).

## Ce qui compte pour Fushi

Le lecteur de Fushi repose sur libmpv et lit pratiquement tous les conteneurs et codecs ci-dessus. Ce qui importe quand on choisit une release, ce sont les **sous-titres** : y a-t-il une piste de texte japonaise dans le mkv, y a-t-il un `.srt` / `.ass` à côté ? Voir [sous-titres externes, intégrés et incrustés](/faq/subtitle-types.fr).
