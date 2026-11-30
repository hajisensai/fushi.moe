---
title: "SRT, ASS, VTT – worin unterscheiden sich Untertitelformate?"
description: "SRT besteht nur aus Zeiten und Text und ist das einfachste und universellste Format; ASS bringt Schriftarten, Farben, Positionen und Effekte mit und ist der Fansub-Standard; VTT ist die Web-Variante von SRT. Fushi liest alle, und Nachschlagen und Karten verwenden den reinen Text ohne Formatierung."
category: "Untertitel & Video-Grundlagen"
order: 210
date: 2026-11-30
lang: de
---

Jeder Text-Untertitel ist im Kern eine Tabelle: **Diese Zeile wird von dieser Sekunde bis zu jener Sekunde angezeigt.** Die Formate unterscheiden sich darin, was die Tabelle sonst noch aufnehmen kann.

| Format | Endung | Kann enthalten | Typische Quelle |
|---|---|---|---|
| SubRip | `.srt` | Zeiten + Text, allenfalls fett / kursiv | Streaming-Rips, Jimaku, automatisch erzeugt |
| SubStation Alpha | `.ass` / `.ssa` | Schriftarten, Farben, Umrandungen, Positionen, Animation, Karaoke | Fansub-Gruppen, BDRips |
| WebVTT | `.vtt` | Zeiten + Text, etwas Formatierung | Web-Player, Online-Quellen |

## SRT: das Einfachste

```
12
00:01:04,520 --> 00:01:07,180
魔法使いといえば、たったひとつ。
```

Nummer, Start- und Endzeit, Text – mehr ist es nicht. Keine Schriftarten, keine Positionen; wie es aussieht, entscheidet allein der Player. Weil nichts Zusätzliches drinsteckt, **funktioniert es überall und jeder kann es bearbeiten** – einen Tippfehler korrigieren oder alles um zwei Sekunden verschieben, das erledigt der Editor.

Japanische Untertitel von Jimaku und aus Netflix und anderen Streaming-Diensten extrahierte Untertitel sind meist SRT.

## ASS: der Fansub-Standard

```
[V4+ Styles]
Style: Default,Noto Sans JP,60,&H00FFFFFF,...

[Events]
Dialogue: 0,0:01:04.52,0:01:07.18,Default,,0,0,0,,{\an8}魔法使いといえば、たったひとつ。
```

Eine ASS-Datei definiert zuerst **Stile** (Schriftart, Größe, Farbe, Umrandung, Schatten), und jede Zeile verweist auf einen davon; im Text können außerdem **Override-Tags** wie `{\an8}` stehen – die Zeile oben auf dem Bildschirm platzieren, die Farbe ändern, ein- und ausblenden, Karaoke-Färbung Zeichen für Zeichen. Übersetzte Schilder, Textnachrichten und OP/ED-Liedtexte beruhen alle darauf, deshalb ist fast jede Fansub-Veröffentlichung ASS. `.ssa` ist die ältere Version; jeder Player, der eines liest, liest auch das andere.

Der Preis: Es verlangt mehr vom Player. Dieselbe ASS-Datei kann in verschiedenen Playern unterschiedlich aussehen, und eine fehlende Schriftart wird durch eine Standardschrift ersetzt.

## VTT: SRT fürs Web

```
WEBVTT

00:01:04.520 --> 00:01:07.180
魔法使いといえば、たったひとつ。
```

Fast identisch mit SRT, entworfen für das `<video>`-Element im Browser (ein Punkt statt eines Kommas in den Zeitangaben, dazu die Kopfzeile `WEBVTT`). Web-Player und die Untertitelspuren, die Aniyomi-Online-Quellen mitbringen, sind fast immer VTT.

## Was ist in Fushi anders?

**Nichts, was ins Gewicht fällt** – Fushi liest alle vier (SRT, ASS, SSA, VTT), egal ob als externe Datei oder als eingebettete mkv-Spur. Auch **LRC** (das Liedtext-Format: nur Zeitstempel und Text) wird unterstützt, allerdings für Hörbücher und Musik, nicht für Video-Untertitel.

Das Erste, was Fushi mit einem Untertitel macht, ist, **Formatierung und Text zu trennen**: Nachschlagen, Karten erstellen und das, was auf die Karte geschrieben wird (in der Fushi-Wiederholung oder in Anki), ist reiner Text; Tags wie `{\an8}` landen nie in einem Satz. Ein Teil der ASS-Formatierung wird dargestellt (Ausrichtung `\an`, `\pos`, kursiv und fett, Farbe, Größe, Zeilenumbrüche); Karaoke, Animation und Vektorzeichnungen werden stillschweigend verworfen – Fushis Untertitel sind eine Ebene antippbarer Zeichen und lassen sich nicht wie bei mpv ins Bild malen, sonst ginge das Antippen nicht mehr.

Wähle deshalb für Japanisch **nicht nach dem Format**, sondern nach dem Inhalt: Ein japanischer Untertitel, dessen Zeilen zum Dialog passen, ist mehr wert als jeder Effekt. Das schön gestaltete englische ASS einer Fansub-Gruppe ist immer nur eine Referenz; fürs Mining brauchst du den japanischen.

## Exkurs: Grafik-Untertitel

PGS (Blu-ray) und VobSub (DVD) sind kein Text, sondern Bitmaps und haben kein eigentliches „Format“ – Fushi zeigt sie an und erkennt sie per OCR, sobald du pausierst, sodass du zum Nachschlagen tippen kannst, oder wandelt die ganze Spur per OCR in einen Text-Untertitel um; siehe [externe, eingebettete und fest eingebrannte Untertitel](/faq/subtitle-types.de).
