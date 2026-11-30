---
title: "Wie streame ich Anime über eine Videoquelle?"
description: "Mit einer installierten Aniyomi-Videoquellen-Erweiterung findest du Serien unter Durchsuchen → Quellen und startest eine Folge per Tippen: Sie läuft im integrierten Fushi-Player und geht automatisch weiter. Enthält der Stream japanische Untertitel, kannst du Wörter antippen, nachschlagen und Karten erstellen (standardmäßig in die Fushi-Wiederholung, auf Wunsch nach Anki). Du kannst Serien auch zur Bibliothek hinzufügen oder herunterladen. Windows, macOS, Linux und Android; nicht unter iOS."
category: "Video"
order: 80
date: 2026-11-30
lang: de
---

Zuerst muss mindestens eine Videoquellen-Erweiterung installiert sein (siehe [Was sind Mihon- / Aniyomi-Erweiterungen?](/faq/mihon.de)). Verfügbar unter Windows, macOS, Linux und Android; aufgrund der App-Store-Regeln hat die iOS-Version keine Online-Videoquellen.

## Finden → Folge antippen → abspielen

Gehe zu **Durchsuchen → Quellen**, wechsle rechts zu „Quellen“ und wähle „Video“ (der Tab „Quellen“ oben in der Videobibliothek ist dieselbe Seite) und öffne dann eine Quelle: Beliebt / Neueste / Suchen. Eine Serienseite zeigt Details und die **Folgenliste**; tippst du eine Folge an, startet sie direkt im integrierten Player:

- Es wird der Stream verwendet, den die Erweiterung an erster Stelle führt (Qualitäts- und Spracheinstellungen findest du in den Quelleneinstellungen der Erweiterung selbst); zum Wechseln wähle im Menü **Qualität** des Players einen anderen Stream – deine Wahl wird für diese Folge gespeichert;
- am Ende startet automatisch die nächste Folge; Wiedergabeposition, Untertitelposition und Synchronisationsversatz werden pro Folge gespeichert;
- „Auf der Website öffnen“ springt zur Quellseite.

## Woher die Untertitel kommen

Enthält der Stream eine Untertitelspur (im Aniyomi-Umfeld meist WebVTT), wird sie als externer Untertitel geladen – **nur bei japanischen Untertiteln kannst du Wörter antippen und Karten erstellen**; welche Sprache du bekommst, hängt von der Seite ab. Bietet die Seite nur englische / chinesische Untertitel, importiere wie bei einem lokalen Video von Hand einen japanischen Untertitel ([Jimaku](https://jimaku.cc) hat die meisten Serien) und [passe das Timing an](/faq/subtitle-sync.de), falls es nicht stimmt.

## Zur Bibliothek hinzufügen, herunterladen

Die Serienseite bietet außerdem:

- **Zur Videobibliothek hinzufügen**: Jede Folge wird als Online-Eintrag in deine Videobibliothek aufgenommen, pro Serie in einer Sammlung gruppiert, sodass du direkt aus der Bibliothek weiterschauen kannst; erneutes Tippen fügt nur neue Folgen hinzu. „Aus der Videobibliothek entfernen“ entfernt nur die Online-Einträge – heruntergeladene Folgen bleiben erhalten.
- **Diese Folge herunterladen / Alle herunterladen**: Speichert das Video lokal, der Fortschritt steht unter **Durchsuchen → Downloads**; danach spielt das Antippen dieser Folge die lokale Datei ab – offline, und auch der Clip-Export funktioniert.

## Karten aus Online-Video erstellen

Beim Erstellen aus einem Stream müssen Audio und Bilder sofort abgerufen werden, was langsamer ist als bei lokalen Dateien. Nach dem Antippen von „Erstellen“ schließt sich daher das Nachschlage-Popup sofort, das Video läuft weiter und die Karte wird im Hintergrund erstellt. „Mining von Online-Videos“ unter **Einstellungen → Kartenerstellung** bestimmt, wohin sie geht:

- **Im Hintergrund** (Standard): Sobald die Medien bereit sind, wird die Karte direkt in dein Mining-Ziel (Fushi-Wiederholung oder Anki) geschrieben; Fehler werden gemeldet und können wiederholt werden;
- **Nach dem Schauen**: Karten warten in einer Liste und werden gemeinsam in dein Mining-Ziel geschrieben, wenn du den Player verlässt oder auf „Alle hinzufügen“ tippst – versehentliche Treffer kannst du vorher löschen.

## Unterschied zu Anime-Downloads

Online-Quellen punkten mit sofortiger Wiedergabe; für automatische japanische Jimaku-Untertitel, Abos pro Folge und die eigene Wahl des Releases nutze die [Anime-Downloads](/faq/anime-download.de).

## Häufige Situationen

- **Kein abspielbarer Stream für diese Folge**: Keiner der Streams der Seite für diese Folge konnte aufgelöst werden – probiere einen anderen Stream, eine andere Quelle oder „Auf der Website öffnen“, um zu sehen, ob die Seite selbst noch läuft.
- **Schlechte Qualität / Ruckeln**: Wechsle im Menü „Qualität“ den Stream; bei nur einem Stream bekommst du, was die Seite liefert.
- **Die Videoquellen-Erweiterung ist nicht installiert oder deaktiviert**: Online-Einträge in deiner Bibliothek hängen von der ursprünglichen Erweiterung ab – installiere oder aktiviere sie unter „Durchsuchen → Quellen → Erweiterungen“.
- **Website-Verifizierung / nichts gefunden**: Siehe [die häufigen Situationen im Erweiterungs-Artikel](/faq/mihon.de).
