---
title: "Wie schlage ich Wörter im Browser nach? Was ist das Shift-Nachschlagen?"
description: "Mit der installierten Fushi-Browser-Erweiterung hältst du Shift gedrückt und fährst mit der Maus über ein Wort auf einer beliebigen Webseite – schon erscheint das Fushi-Wörterbuch, mit Ein-Klick-Mining in die Fushi-Wiederholung (oder Anki) – dieselbe Gewohnheit wie bei Yomitan. Die Erweiterung läuft in Chromium-Browsern wie Chrome / Edge unter Windows, macOS und Linux sowie in Vivaldi auf Android; alternativ nutzt du Fushis eigenen integrierten Browser, in dem du Wörter auf Webseiten antippst, um sie nachzuschlagen. Mit Installationsanleitung."
category: "Browser-Erweiterung"
order: 110
date: 2026-11-30
lang: de
---

## Zuerst: das „Shift-Nachschlagen"

Im Reader und im Videoplayer von Fushi schlägst du ein Wort nach, indem du es **antippst**. Auf einer Webseite ist das nicht möglich, denn ein Klick folgt Links, drückt Schaltflächen und markiert Text. Wörterbuch-Tools für den Browser ([Yomitan](https://yomitan.wiki/), früher Yomichan) haben sich deshalb auf eine andere Gewohnheit geeinigt:

> **Halte Shift gedrückt und fahre mit der Maus über ein Wort** – das Wörterbuch erscheint; lässt du Shift los oder bewegst die Maus weg, schließt es sich. Kein Klicken, kein Markieren.

Yomitan-Nutzer haben das im Muskelgedächtnis; wer es zum ersten Mal sieht, hält die Erweiterung für defekt – sie wartet nur auf Shift.

Drei Orte in Fushi, drei Auslöser:

| Wo | Wie |
|---|---|
| Reader in der App, Video- / Anime-Untertitel, Manga | Wort **antippen** (am Desktop kannst du unter Einstellungen → Nachschlagen auch „Beim Überfahren nachschlagen" aktivieren – ruht die Maus auf einem Wort, wird es nachgeschlagen) |
| Webseiten im integrierten Fushi-Modul „Browser" | Wort **antippen** (der Schalter „Nachschlagen per Tippen" in der Symbolleiste) |
| Die **Fushi-Untertitel**, die die Erweiterung auf Streaming-Seiten über Videos legt | **Antippen** und **Shift-Hover** funktionieren beide (aktivierst du in den Erweiterungseinstellungen das automatische Nachschlagen für die Overlay-Untertitel, brauchst du Shift nicht) |
| Browser-Erweiterung (Text auf beliebigen Webseiten) | **Shift-Hover** |

## Browser-Erweiterung: Nachschlagen auf jeder Webseite

Fushi bringt eine eigene Browser-Erweiterung mit, mit der du auf jeder Webseite Wörter mit den Wörterbüchern der App nachschlagen und Karten erstellen kannst. Auf Computern (Windows / macOS / Linux) wird sie in Chromium-Browsern wie Chrome / Edge installiert, auf Android in Vivaldi (Chrome für Android unterstützt keine Erweiterungen); iOS hat keine Erweiterung – nutze dort den integrierten Browser der App.

### Installation

**Einstellungen → Lokale Dienste → Erweiterung**, dort der Installationsanleitung folgen (die folgenden Schritte gelten für Computer):

1. Tippe auf **Erweiterungsdateien vorbereiten**. Fushi schaltet den Nachschlagedienst (den Fushi-API-Server) ein, entpackt die Erweiterung lokal und kopiert den Ordnerpfad in die Zwischenablage.
2. Öffne `chrome://extensions` in der Adressleiste (bei Edge `edge://extensions`).
3. Schalte oben rechts den **Entwicklermodus** ein.
4. Klicke auf **Entpackte Erweiterung laden**, füge den kopierten Pfad ein und wähle den Ordner aus.
5. Zurück in Fushi tippst du auf **Verbindung prüfen**; „Erweiterung verbunden" bedeutet, dass du fertig bist. Mehr ist nicht einzustellen – die Verbindungsdaten werden automatisch eingetragen.

**Android**: Die ersten beiden Schritte lauten stattdessen „Vivaldi installieren" und „Tippe in Vivaldi in der Adressleiste auf die Erweiterungen-Schaltfläche, wähle Erweiterungen verwalten und schalte dann den Entwicklermodus ein"; die Erweiterungsdateien landen in Download › Fushi (Fushi braucht Zugriff auf alle Dateien). Die Erweiterung spricht mit dem Fushi auf diesem Handy, lass Fushi also beim Nachschlagen im Hintergrund laufen.

Zur Kontrolle tippst du auf **Testseite öffnen**: eine von Fushi selbst ausgelieferte Seite; das Erweiterungssymbol oben rechts sollte ein Panel öffnen, und hältst du Shift über einem Wort im Beispielsatz, sollte das Wörterbuch erscheinen.

### Benutzung

- **Shift halten, Maus über ein Wort bewegen** → dasselbe Wörterbuch-Popup wie in der App (dieselben Wörterbücher, dasselbe Layout).
- Tippe im Popup auf das **Plus**, um zu minen; der ganze Satz wird erfasst, und die Karte landet je nach **Mining-Ziel** unter **Einstellungen → Kartenerstellung** in der [Fushi-Wiederholung](/faq/srs.de) (Standard) oder in dem Anki, das du verbunden hast.
- Noch ein unbekanntes Wort in der Definition? Shift darüber – Nachschlagen lässt sich verschachteln.
- Die Popup-Größe findest du unter **Einstellungen → Nachschlagen** („Erweiterungs-Popup max. Breite / Höhe"); sie kann vom Popup in der App abweichen.

### Lässt sich nicht installieren / keine Reaktion

- **„Nachschlage-Server aus"**: Schalte auf der Erweiterungsseite „Fushi-API-Server" ein oder tippe erneut auf „Erweiterungsdateien vorbereiten".
- **Port 19633 belegt**: Sehr wahrscheinlich die yomitan-api-Komponente (ein Python-Prozess), die von einem früher installierten Yomitan gestartet wurde. Fushi weist darauf hin; beende diesen Prozess direkt oder deaktiviere die Yomitan-API in den erweiterten Einstellungen von Yomitan und starte Fushis Server neu.
- **„Die im Browser geladene Erweiterung ist nicht die neueste Version"**: Ein Fushi-Update hat die Erweiterungsdateien erneuert; klicke unter `chrome://extensions` bei der Erweiterung auf „Neu laden".
- **Auf manchen Seiten werden keine Wörter erkannt**: Text, der auf ein Canvas gezeichnet oder in Bilder eingebrannt ist (manche Manga-Seiten, PDF-Vorschauen), kann die Erweiterung nicht lesen – das ist normal.
- Schließt du Fushi, bricht die Verbindung der Erweiterung ab – sie fragt die Wörterbücher in deinem lokalen Fushi ab.

## Web-Video: die Fushi-Untertitel der Erweiterung

Auf Streaming-Seiten, YouTube und Ähnlichem kannst du mit der Erweiterung direkt im Browser schauen und nachschlagen:

- **Fushi-Untertitel über dem Video anzeigen**: Die aktuelle Untertitelspur wird über das Video gelegt; tippe ein Wort an oder fahre mit Shift darüber, um es nachzuschlagen. Du kannst die Untertitel beliebig verschieben und in der Größe ändern; bei wortweisen Untertiteln wie den automatischen von YouTube zeigt „Native Untertitel der Seite ersetzen" ganze Sätze. Das Aussehen (Schrift, Farbe, Hintergrund) stellst du in den Einstellungen der Erweiterung ein, auch mit Schriften aus Fushis Schriftbibliothek.
- **Untertitel-Seitenleiste**: Auf Netflix, YouTube, TVer, Bilibili.tv, Hulu (Japan) und Prime Video werden die Untertitel der ganzen Folge automatisch in die Untertitelliste übernommen – öffne sie über das Menü der Symbolleiste und klicke auf eine Zeile, um dorthin zu springen; andere Seiten nutzen eine generische Erfassung. Es gibt auch eine Fushi-Schaltfläche in den Player-Steuerelementen der Seite.
- **Keine japanischen Untertitel von der Seite?** Suche im Untertitel-Panel der Erweiterung nach Online-Untertiteln (Jimaku / OpenSubtitles / AJATT) oder ziehe eine SRT-, ASS- oder VTT-Datei auf das Video.
- **Mining**: Mine aus dem Nachschlage-Popup, und die Karte kommt in die Mining-Warteschlange; die wartenden Karten erzeugst du anschließend über das Erweiterungsmenü (mit Bild und Audio der jeweiligen Zeile).
- Videos im Web schauen zählt zu deiner Immersionszeit in Fushi.

Möchtest du die Erweiterung lieber nicht installieren, öffne die Videoseite in Fushis eigenem **Browser** (untere Leiste): Die Wiedergabeseite wird an Fushis Player übergeben – mit Fushi-Untertiteln, Nachschlagen und Wiedergabefortschritt; siehe [Kann ich mit Fushi Japanisch über YouTube lernen](/faq/youtube.de).

## Du nutzt schon Yomitan?

Beide können nebeneinander laufen, oder du behältst nur eines:

- **Behalte Yomitan für Webseiten**, wenn du magst – Fushis Erweiterung ist lediglich eine Alternative; beide nutzen Shift, mit beiden installiert erscheinen also zwei Popups; behalte für das Nachschlagen im Web nur eines.
- Damit **Tools, die das yomitan-api-Protokoll sprechen** (GameSentenceMiner und Ähnliche), Fushis Wörterbücher abfragen: Aktiviere unter **Einstellungen → Lokale Dienste** den Fushi-API-Server (Port 19633, optionaler Schlüssel) und richte das Tool darauf aus.
- Textaufnahme-Tools wie Textractor / LunaTranslator / mpv können Text direkt an Fushis „Texthooker (Text empfangen)" schicken (verbinde dich in der Gruppe „Externe Integrationen" unter Einstellungen → Nachschlagen mit deren WebSocket), um in Fushi Wort für Wort nachzuschlagen und zu minen – ohne Texthooker-Seite und Yomitan.

## Außerhalb des Browsers

- **Globales Nachschlagen unter Windows / macOS / Linux**: Markiere ein Wort in einer beliebigen Anwendung und drücke das „Tastenkürzel für Nachschlagen außerhalb der App" (**Einstellungen → Allgemein → Tastatur und Gamepad → Tastenkürzel → Global (app-extern)**); die Nachschlagekarte öffnet sich neben der Maus. Unter macOS erteilst du Fushi beim ersten Mal die Bedienungshilfen-Berechtigung. In derselben Gruppe gibt es auch „In den Vordergrund holen und Nachschlageseite öffnen".
- **Globales Nachschlagen unter Android**: Markiere in einer anderen App Text per Langdruck, wähle im Textmenü Fushi (oder über Teilen); das Popup erscheint über der ursprünglichen App. Der systemweite schwebende Ball funktioniert ebenfalls.
