---
title: "MKV, MP4, H.264, HEVC, 1080p… wat betekenen deze videotermen?"
description: "De container (mkv / mp4) is de doos waarin alles zit, de codec (H.264 / HEVC / AV1) is hoe het beeld wordt gecomprimeerd, 1080p is de resolutie en de bitrate bepaalt scherpte en bestandsgrootte. Als je dit weet, kun je releases kiezen."
category: "Ondertitels & videobasis"
order: 220
date: 2026-09-20
lang: nl
---

Een videobestand bestaat eigenlijk uit meerdere dingen die samen zijn ingepakt: **beeld**, **geluid**, **ondertitels** en de **doos** waarin ze zitten. De reeks afkortingen in een releasenaam geeft aan welke soort van elk is gebruikt.

## Container: mkv en mp4 zijn dozen

De bestandsextensie noemt de **container**, het formaat dat videostreams, audiosporen, ondertitelsporen en hoofdstukken bundelt. Over de beeldkwaliteit zegt het niets.

- **MKV** (Matroska): kan alles bevatten, een willekeurig aantal audio- en ondertitelsporen, bijgevoegde lettertypen, hoofdstukken. Anime-BDRips en fansub-releases zijn bijna allemaal mkv.
- **MP4**: het best compatibel (telefoons, browsers en tv's spelen het rechtstreeks af), maar de ondertitelondersteuning is zwak en er passen maar een paar ondertitelformaten in. Streaming- en onlinevideo's zijn meestal mp4.
- **WebM**: een afgeslankte mkv voor het web, met alleen open codecs zoals VP9 / AV1.

De mkv en mp4 van dezelfde serie kunnen precies hetzelfde beeld hebben; alleen de doos verschilt.

## Codec: H.264, HEVC, AV1 zijn compressiemethoden

Ruwe video is veel te groot om op te slaan; een **codec** is het algoritme dat het verkleint. Nieuwere codecs geven bij dezelfde kwaliteit kleinere bestanden, maar hebben meer CPU / GPU nodig om te decoderen.

| Codec | Ook bekend als | Opmerkingen |
|---|---|---|
| H.264 | AVC, x264 | Oud en universeel; elk apparaat decodeert het in hardware |
| H.265 | HEVC, x265 | 30–40% kleiner dan H.264 bij dezelfde kwaliteit; de BDRip-standaard |
| AV1 | — | Nog kleiner, open en royaltyvrij; oudere apparaten kunnen het niet decoderen |

**x264 / x265** in een releasenaam zijn de namen van de encoders en betekenen H.264 / HEVC. **Hi10P / 10-bit** betekent dat elke kleurcomponent met 10 bits wordt opgeslagen, zodat kleurverlopen (luchten, schaduwen) geen banding vertonen; anime-encoders zijn er dol op, maar oudere telefoons hebben mogelijk geen hardwaredecodering voor 10-bit H.264 en haperen.

## Resolutie: 1080p, 720p, 4K

De afmetingen van het beeld in pixels. **1080p** = 1920×1080, **720p** = 1280×720, **4K / 2160p** = 3840×2160; de p staat voor progressief, de i in **1080i** voor interlaced, gebruikelijk bij tv-opnames.

Let op dat de meeste Japanse anime in werkelijkheid ergens tussen 720p en 900p wordt gemaakt en dat de "1080p Blu-ray" is opgeschaald. Een 720p-BDRip is meestal ruim voldoende om te kijken; 1080p levert vooral een rustiger beeld en scherpere ondertitels op.

## Bitrate: scherpte en grootte

De **bitrate** is hoeveel data per seconde aan het beeld wordt besteed, in Mbps. Bij dezelfde 1080p zien een stream van 2 Mbps en een BDRip van 15 Mbps er zichtbaar anders uit: donkere scènes die in brij veranderen en snelle bewegingen die in blokken uiteenvallen zijn allebei tekenen van te weinig bitrate.

Bestandsgrootte ≈ bitrate × duur: een aflevering van 24 minuten is als streaming-WEB-rip enkele honderden MB en als BDRip een of twee GB, en het hele verschil is bitrate.

## Framerate: 23,976 en 24

Beelden per seconde. Anime is bijna altijd **23,976 fps** (een erfenis van tv-standaarden); sommige releases vermelden 24. Het verschil is 0,1%, maar als een ondertitel voor de andere framerate is gemaakt, **loopt hij over een aflevering enkele seconden uit de pas**, een van de gebruikelijke oorzaken van [ondertitels die niet synchroon lopen](/faq/subtitle-sync.nl).

## Audio: FLAC, AAC, 2.0 / 5.1

- **FLAC**: verliesvrij, gebruikelijk in BDRips, groot; **AAC / Opus**: met verlies, gebruikt door streaming en kleine encodes; **AC3 / DTS**: oudere surroundformaten.
- **2.0** is stereo, **5.1** is surround. Eén mkv kan zowel een Japanse als een Engelse nasynchronisatiespoor bevatten, die je in de speler wisselt.

Om Japans te leren telt alleen het originele Japanse spoor; het formaat maakt niet uit.

## Een voorbeeld

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

mkv-container, 1080p, 10-bit (Ma10p), HEVC (x265), verliesvrije FLAC-audio. Meer over de andere onderdelen van een releasenaam vind je in [releasenamen lezen](/faq/release-names.nl).

## Wat telt voor Fushi

De speler van Fushi is gebouwd op libmpv en speelt vrijwel alle bovenstaande containers en codecs af. Waar je bij het kiezen van een release op moet letten, zijn de **ondertitels**: zit er een Japans tekstspoor in de mkv, staat er een `.srt` / `.ass` naast? Zie [externe, ingebedde en ingebrande ondertitels](/faq/subtitle-types.nl).
