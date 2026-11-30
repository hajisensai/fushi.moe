---
title: "Externe, eingebettete, eingebrannte Untertitel: Bei welchen kann Fushi nachschlagen?"
description: "Extern = eine separate Untertiteldatei neben dem Video; eingebettet = eine umschaltbare Untertitelspur im mkv / mp4; eingebrannt = ins Bild gemalter Text. Externe Dateien und eingebettete Textspuren lassen sich in Fushi sofort antippen, um nachzuschlagen und Karten zu erstellen; Grafikspuren und eingebrannte Untertitel sind nur Pixel – dafür muss „Bildschirmtext beim Pausieren erkennen“ (OCR) aktiviert sein, bevor du Wörter antippen kannst."
category: "Untertitel & Video-Grundlagen"
order: 200
date: 2026-11-30
lang: de
---

Wo ein Untertitel steckt, entscheidet, ob er „Text“ oder „Bild“ ist – und davon hängt ab, ob Fushi darin Wörter nachschlagen und Karten erstellen kann.

| | Wo | Umschaltbar | Ist es Text | Nachschlagen in Fushi |
|---|---|---|---|---|
| **Extern** | Eine separate Datei neben dem Video (`.srt` / `.ass`…) | Ja | Ja | ✅ |
| **Eingebettet** | Eine Untertitelspur im mkv- / mp4-Container | Ja | Meistens | ✅ (Textspur) / OCR-Nachschlagen beim Pausieren (Grafikspur) |
| **Eingebrannt** | In die Videobilder gemalt | Nein | Nein – Pixel | Nicht direkt; nach Aktivierung OCR-Nachschlagen beim Pausieren |

## Externe Untertitel

Eine **separate Untertiteldatei** neben dem Video, mit demselben Namen und anderer Endung:

```
[Sub] Frieren - 01.mkv
[Sub] Frieren - 01.srt
[Sub] Frieren - 01.ja.ass
```

Beim Öffnen eines Videos sucht Fushi automatisch im selben Ordner nach einer gleichnamigen `.srt` / `.ass` / `.ssa` / `.vtt`. Dateien mit Sprachkürzel haben Vorrang (beim Japanischlernen zuerst `.ja.srt`), danach die ohne. Du kannst auch jede beliebige Untertiteldatei manuell im Player importieren oder [von Jimaku zuordnen lassen](/faq/anime-download.de) – auf beiden Wegen importierte Untertitel werden in Fushis eigenen Ordner kopiert und über Folgen und Neustarts hinweg gemerkt.

Extern ist die flexibelste Variante: Austauschen, Zeitverschieben oder Korrigieren betrifft nur die kleine Datei, nie das Video.

## Eingebettete Untertitel

Der Untertitel ist **eine Spur im Container**, neben den Video- und Audiostreams; der Player kann sie umschalten oder abschalten. Ein mkv enthält oft mehrere: vollständig Japanisch, „Signs & Songs“ nur für Bildschirmtext und Songtexte, Englisch, Chinesisch …

Es gibt zwei Arten eingebetteter Spuren, und der Unterschied ist groß:

- **Textspuren** (ASS / SRT / WebVTT / mov_text): im Kern weiterhin Text. Beim Öffnen eines Videos listet Fushi alle Untertitelspuren des Containers auf; wählst du eine aus, wird sie mit ffmpeg extrahiert und verhält sich genau wie eine externe Datei, inklusive Nachschlagen.
- **Grafikspuren** (PGS, VobSub): Blu-ray- und DVD-Untertitel sind **Bitmap-Bilder**, eines pro Zeile, ohne Text. Fushi zeigt sie als Bildschirm-Untertitel an, und das Untertitelmenü bezeichnet solche Spuren als „Grafikuntertitel · im Bild angezeigt · Nachschlagen nach Pause (OCR)“: **Pausiere**, und Fushi erkennt den Text auf dem Bildschirm per OCR, sodass du ihn zum Nachschlagen antippen kannst. Diese Erkennung ist standardmäßig aus: Beim ersten Pausieren auf einem Grafikuntertitel bietet Fushi „Aktivieren“ an, oder du stellst unter **Einstellungen → Video → Untertitel** in der Gruppe „Eingebrannte Untertitel“ „Bildschirmtext beim Pausieren erkennen“ auf „Nur Bilduntertitel“. Zum Nachschlagen während der Wiedergabe erkennt „In Textuntertitel umwandeln (OCR)“ die ganze Spur einmalig, danach funktioniert sie wie eine Textspur. Auch „Untertitel erzeugen“ in der „Untertitel-Werkbank“ des Untertitelmenüs kann aus dem Audio einen Textuntertitel erstellen.

Selbst erstellte BDRips und Fansub-mkvs enthalten meist Textspuren; direkt von einer Blu-ray remuxte Dateien haben oft nur PGS.

## Eingebrannt (Hardsubs)

Der Untertitel wurde **beim Encodieren in die Bilder gemalt** und ist so sehr Teil des Bildes wie Figuren und Hintergründe: Er lässt sich nicht abschalten, austauschen oder extrahieren, und es gibt keinen Text, den man erhalten könnte. Streaming-Rips mit Übersetzungsuntertiteln und die Videos vieler Online-Seiten sind so.

Für Fushi ist ein eingebrannter Untertitel nur ein Bild, du kannst ihn also nicht wie einen Textuntertitel antippen. Für gelegentliche Zeilen stellst du **Einstellungen → Video → Untertitel → „Bildschirmtext beim Pausieren erkennen“** auf „Alle Videos“: Beim Pausieren erkennt Fushi den Text im Bild per OCR, und du kannst ihn zum Nachschlagen antippen (die Schaltfläche „Text auf dem Bildschirm erkennen“ im Player oder die Taste **O** löst es bei Bedarf einmalig aus). Um während der Wiedergabe nachzuschlagen, brauchst du einen separaten Textuntertitel: einen externen ([Jimaku](https://jimaku.cc) hat japanische Untertitel für die meisten Animes) oder einen aus dem Audio erzeugten über „Untertitel erzeugen“ in der „Untertitel-Werkbank“ des Untertitelmenüs. Der Originaltext bleibt im Bild; stört er, kann ihn die „Untertitelmaske“ in derselben Gruppe verdecken, und ihre „Intelligent“-Positionierung deckt nur dann ab, wenn dort Text ist. Mehr dazu unter [Lassen sich Grafikuntertitel nachschlagen](/faq/graphic-subtitles.de).

## Warum die Begriffe durcheinandergehen

„Eingebettet“ und „eingebrannt“ (auf Chinesisch 内封 und 内嵌) werden online ständig verwechselt – wer von „eingebetteten Untertiteln“ spricht, meint oft die umschaltbare mkv-Art. Ein Test klärt es: **Kann der Player ihn abschalten, ist er eingebettet; kann er es nicht, ist er eingebrannt.**

## Auswahl in Fushi

Das Untertitelmenü des Players listet externe Dateien aus dem Ordner und eingebettete Spuren aus dem Container gemeinsam auf; wähle beliebig. Wenn du Japanisch lernst, nimm bevorzugt die japanische Textspur. Wenn Untertitel und Bild nicht zusammenpassen, siehe [Untertitel asynchron](/faq/subtitle-sync.de).
