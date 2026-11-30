---
title: "MKV, MP4, H.264, HEVC, 1080p … was bedeuten diese Videobegriffe?"
description: "Der Container (mkv / mp4) ist die Kiste, in der alles verpackt ist, der Codec (H.264 / HEVC / AV1) bestimmt, wie das Bild komprimiert wird, 1080p ist die Auflösung, und die Bitrate entscheidet über Schärfe und Dateigröße. Mit diesem Wissen kannst du Releases auswählen."
category: "Untertitel & Video-Grundlagen"
order: 220
date: 2026-09-20
lang: de
---

Eine Videodatei besteht eigentlich aus mehreren Dingen, die zusammengepackt sind: **Bild**, **Ton**, **Untertitel** und die **Kiste**, die alles enthält. Die Abkürzungen in einem Release-Namen verraten, welche Variante jeweils verwendet wurde.

## Container: mkv und mp4 sind Kisten

Die Dateiendung benennt den **Container**, also das Format, das Videostreams, Tonspuren, Untertitelspuren und Kapitel bündelt. Über die Bildqualität sagt sie nichts aus.

- **MKV** (Matroska): nimmt alles auf, beliebig viele Ton- und Untertitelspuren, eingebettete Schriftarten, Kapitel. Anime-BDRips und Fansub-Releases sind fast alle mkv.
- **MP4**: am besten kompatibel (Handys, Browser und Fernseher spielen es direkt ab), aber die Untertitelunterstützung ist schwach, und nur wenige Untertitelformate passen hinein. Streaming- und Online-Videos sind meist mp4.
- **WebM**: ein abgespecktes mkv fürs Web, das nur offene Codecs wie VP9 / AV1 enthält.

Das mkv und das mp4 derselben Serie können exakt dasselbe Bild haben, nur die Kiste ist eine andere.

## Codec: H.264, HEVC, AV1 sind Kompressionsverfahren

Rohes Video ist viel zu groß zum Speichern; ein **Codec** ist der Algorithmus, der es verkleinert. Neuere Codecs liefern bei gleicher Qualität kleinere Dateien, brauchen aber mehr CPU / GPU zum Dekodieren.

| Codec | Auch bekannt als | Hinweise |
|---|---|---|
| H.264 | AVC, x264 | Alt und universell; jedes Gerät dekodiert ihn in Hardware |
| H.265 | HEVC, x265 | Bei gleicher Qualität 30–40 % kleiner als H.264; der BDRip-Standard |
| AV1 | — | Noch kleiner, offen und lizenzfrei; ältere Geräte können ihn nicht dekodieren |

**x264 / x265** in einem Release-Namen sind die Namen der Encoder und stehen für H.264 / HEVC. **Hi10P / 10-bit** bedeutet, dass jede Farbkomponente mit 10 Bit gespeichert wird, sodass Farbverläufe (Himmel, Schatten) keine Streifen bilden. Anime-Encoder lieben das; ältere Handys haben für 10-bit H.264 womöglich keine Hardware-Dekodierung und ruckeln.

## Auflösung: 1080p, 720p, 4K

Die Pixelmaße des Bildes. **1080p** = 1920×1080, **720p** = 1280×720, **4K / 2160p** = 3840×2160; das p steht für progressiv, das i in **1080i** für Zeilensprung (interlaced), wie es bei TV-Aufnahmen häufig ist.

Beachte, dass die meisten japanischen Anime tatsächlich irgendwo zwischen 720p und 900p produziert werden und die „1080p-Blu-ray“ hochskaliert ist. Ein 720p-BDRip reicht zum Anschauen meist völlig aus; 1080p bringt vor allem ein ruhigeres Bild und schärfere Untertitel.

## Bitrate: Schärfe und Größe

Die **Bitrate** gibt an, wie viele Daten pro Sekunde für das Bild aufgewendet werden, in Mbit/s. Bei gleichem 1080p sehen ein 2-Mbit/s-Stream und ein 15-Mbit/s-BDRip sichtbar unterschiedlich aus. Dunkle Szenen, die zu Brei werden, und schnelle Bewegungen, die in Blöcke zerfallen, deuten beide auf zu wenig Bitrate hin.

Dateigröße ≈ Bitrate × Dauer: Eine 24-minütige Folge hat als Streaming-WEB-Rip einige hundert MB und als BDRip ein bis zwei GB, und der ganze Unterschied ist die Bitrate.

## Bildrate: 23,976 und 24

Bilder pro Sekunde. Anime hat fast immer **23,976 fps** (ein Erbe der TV-Standards); manche Releases geben 24 an. Der Unterschied beträgt 0,1 %, aber wenn ein Untertitel für die andere Bildrate erstellt wurde, **driftet er über eine Folge um mehrere Sekunden**, eine der üblichen Ursachen für [asynchrone Untertitel](/faq/subtitle-sync.de).

## Ton: FLAC, AAC, 2.0 / 5.1

- **FLAC**: verlustfrei, in BDRips verbreitet, groß; **AAC / Opus**: verlustbehaftet, bei Streaming und kleinen Encodes üblich; **AC3 / DTS**: ältere Surround-Formate.
- **2.0** ist Stereo, **5.1** ist Surround. Ein mkv kann sowohl japanische als auch englische Synchronspuren enthalten, die im Player umgeschaltet werden.

Zum Japanischlernen zählt nur die japanische Originalspur; das Format ist egal.

## Ein Beispiel

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

mkv-Container, 1080p, 10-bit (Ma10p), HEVC (x265), verlustfreier FLAC-Ton. Mehr zu den übrigen Teilen eines Release-Namens findest du unter [Release-Namen lesen](/faq/release-names.de).

## Was für Fushi wichtig ist

Der Player von Fushi basiert auf libmpv und spielt im Grunde alle oben genannten Container und Codecs ab. Bei der Wahl eines Releases kommt es auf die **Untertitel** an: Gibt es eine japanische Textspur im mkv, liegt daneben eine `.srt` / `.ass`? Siehe [externe, eingebettete und eingebrannte Untertitel](/faq/subtitle-types.de).
