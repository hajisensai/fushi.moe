---
title: "MKV, MP4, H.264, HEVC, 1080p… cosa significano questi termini video?"
description: "Il contenitore (mkv / mp4) è la scatola in cui è impacchettato tutto, il codec (H.264 / HEVC / AV1) è il modo in cui l'immagine viene compressa, 1080p è la risoluzione e il bitrate decide nitidezza e dimensione del file. Sapere questo basta per scegliere le release."
category: "Sottotitoli e video: le basi"
order: 220
date: 2026-09-20
lang: it
---

Un file video è in realtà fatto di più cose impacchettate insieme: **immagine**, **audio**, **sottotitoli** e la **scatola** che li contiene. La serie di abbreviazioni nel nome di una release dice quale tipo di ciascuno è stato usato.

## Contenitore: mkv e mp4 sono scatole

L'estensione del file indica il **contenitore**, il formato che raggruppa flussi video, tracce audio, tracce di sottotitoli e capitoli. Non dice nulla sulla qualità dell'immagine.

- **MKV** (Matroska): contiene qualsiasi cosa, un numero qualunque di tracce audio e di sottotitoli, font allegati, capitoli. I BDRip di anime e le release dei fansub sono quasi tutti mkv.
- **MP4**: il più compatibile (telefoni, browser e TV lo riproducono direttamente), ma il supporto ai sottotitoli è debole e al suo interno entrano solo pochi formati di sottotitoli. I video di streaming e dei siti online sono per lo più mp4.
- **WebM**: un mkv alleggerito per il web, che contiene solo codec aperti come VP9 / AV1.

L'mkv e l'mp4 della stessa serie possono avere un'immagine identica: cambia solo la scatola.

## Codec: H.264, HEVC, AV1 sono metodi di compressione

Il video grezzo è troppo grande per essere archiviato; un **codec** è l'algoritmo che lo riduce. I codec più recenti producono file più piccoli a parità di qualità, ma richiedono più CPU / GPU per la decodifica.

| Codec | Noto anche come | Note |
|---|---|---|
| H.264 | AVC, x264 | Vecchio e universale; ogni dispositivo lo decodifica via hardware |
| H.265 | HEVC, x265 | Dal 30 al 40% più piccolo dell'H.264 a parità di qualità; lo standard dei BDRip |
| AV1 | — | Ancora più piccolo, aperto e libero da royalty; i dispositivi più vecchi non riescono a decodificarlo |

**x264 / x265** nel nome di una release sono i nomi degli encoder e indicano H.264 / HEVC. **Hi10P / 10-bit** significa che ogni componente del colore è memorizzata con 10 bit, così i gradienti (cieli, ombre) non mostrano bande: gli encoder di anime lo adorano; i telefoni più vecchi possono non avere la decodifica hardware per l'H.264 a 10 bit e scattare.

## Risoluzione: 1080p, 720p, 4K

Le dimensioni in pixel dell'immagine. **1080p** = 1920×1080, **720p** = 1280×720, **4K / 2160p** = 3840×2160; la p indica progressivo, la i di **1080i** indica interlacciato, comune nelle registrazioni TV.

Tieni presente che la maggior parte degli anime giapponesi viene in realtà prodotta tra 720p e 900p e il «Blu-ray 1080p» è un upscaling: un BDRip a 720p di solito basta e avanza per guardare; il 1080p dà soprattutto un'immagine più stabile e sottotitoli più nitidi.

## Bitrate: nitidezza e dimensione

Il **bitrate** è la quantità di dati al secondo dedicata all'immagine, in Mbps. A parità di 1080p, uno stream a 2 Mbps e un BDRip a 15 Mbps hanno un aspetto visibilmente diverso: scene scure che diventano una poltiglia e movimenti veloci che si spezzano in blocchi sono entrambi segni di bitrate troppo basso.

Dimensione del file ≈ bitrate × durata: un episodio da 24 minuti pesa qualche centinaio di MB come WEB rip di streaming e uno o due GB come BDRip, e tutta la differenza sta nel bitrate.

## Frame rate: 23,976 e 24

Fotogrammi al secondo. Gli anime sono quasi sempre a **23,976 fps** (eredità degli standard TV); alcune release indicano 24. La differenza è dello 0,1%, ma se un sottotitolo è stato creato per l'altro frame rate **va alla deriva di diversi secondi nel corso di un episodio**, una delle cause tipiche dei [sottotitoli fuori sincrono](/faq/subtitle-sync.it).

## Audio: FLAC, AAC, 2.0 / 5.1

- **FLAC**: senza perdita, comune nei BDRip, pesante; **AAC / Opus**: con perdita, usato dallo streaming e dalle codifiche piccole; **AC3 / DTS**: formati surround più datati.
- **2.0** è stereo, **5.1** è surround. Un mkv può contenere sia la traccia giapponese sia il doppiaggio inglese, da scegliere nel lettore.

Per imparare il giapponese conta solo la traccia originale giapponese; il formato è irrilevante.

## Un esempio

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

Contenitore mkv, 1080p, 10 bit (Ma10p), HEVC (x265), audio FLAC senza perdita. Maggiori dettagli sulle altre parti del nome di una release in [come leggere i nomi delle release](/faq/release-names.it).

## Cosa conta per Fushi

Il lettore di Fushi si basa su libmpv e riproduce praticamente tutti i contenitori e i codec sopra elencati. Quando si sceglie una release, ciò a cui badare sono i **sottotitoli**: c'è una traccia di testo giapponese nell'mkv, c'è un `.srt` / `.ass` accanto? Vedi [sottotitoli esterni, incorporati e impressi nell'immagine](/faq/subtitle-types.it).
