---
title: "Kann ich in Bilduntertiteln wie Blu-ray-PGS oder DVD-VobSub Wörter nachschlagen?"
description: "Ja. Sobald „Bildschirmtext beim Pausieren erkennen“ aktiviert ist, führt Fushi beim Pausieren auf dem Untertitelbild eine OCR aus und legt den erkannten Text an die richtige Stelle zurück. So kannst du ein Wort antippen, es nachschlagen und eine Anki-Karte erstellen, die das Audio und den Clip der Zeile enthält. „In Textuntertitel umwandeln (OCR)“ erkennt die ganze Spur einmal, sodass du schon während der Wiedergabe nachschlagen kannst. PGS, VobSub und DVB werden unterstützt, bei lokaler und entfernter Wiedergabe."
category: "Video"
order: 87
date: 2026-11-30
lang: de
---

Die Untertitel auf Blu-ray-Discs, BDRips und DVDs sind oft kein Text, sondern **Bilder**: Blu-ray verwendet PGS (`.sup`), DVD verwendet VobSub (`dvd_subtitle`), und europäische Fernsehübertragungen nutzen DVB-Untertitel. Der Player zeichnet diese Bilder direkt auf das Videobild, sodass sie wie Textuntertitel aussehen – die Spur enthält aber überhaupt keine Textdaten. Gewöhnliche Player können sie anzeigen, aber weder markieren noch nachschlagen.

Fushis Ansatz ist **OCR (optische Zeichenerkennung)**: Die Zeichen werden vom Untertitelbild abgelesen und in antippbaren Text umgewandelt. Es gibt zwei Möglichkeiten – nimm die, die dir besser passt. Zum Unterschied zwischen den Formaten selbst siehe [Untertitelformate](/faq/subtitle-formats.de) und [eingebettete, externe und fest eingebrannte Untertitel](/faq/subtitle-types.de).

## So erkennst du einen Bilduntertitel

Im Untertitelmenü des Players haben Bilduntertitel-Spuren ein Bildsymbol, und der Untertitel wird als „Grafikuntertitel · im Bild angezeigt · Nachschlagen nach Pause (OCR)“ bzw. „Bilduntertitel werden bei Pause per OCR erkannt; tippe auf ein Wort, um es nachzuschlagen. Mit „In Textuntertitel umwandeln“ unten kannst du auch während der Wiedergabe nachschlagen.“ beschrieben. Nach der Auswahl zeichnet der Player den Untertitel weiterhin wie gewohnt auf das Bild.

Textuntertitel (SRT / ASS / WebVTT, Textspuren in einer mkv) brauchen das alles nicht – ihre Wörter kannst du direkt antippen.

## Möglichkeit 1: Pausieren und ein Wort antippen

Die Erkennung beim Pausieren ist standardmäßig aus (jede Pause startet eine OCR, und bei der Engine Google Lens wird das Bild hochgeladen). Schalte sie deshalb einmal ein: Wenn du zum ersten Mal auf einem Bilduntertitel pausierst, zeigt Fushi „Bilduntertitel benötigen OCR zum Nachschlagen per Tippen“ – tippe auf **Aktivieren**. Oder stelle „**Bildschirmtext beim Pausieren erkennen**“ in der Gruppe „Eingebrannte Untertitel“ unter **Einstellungen → Video → Untertitel** auf „Nur Bilduntertitel“ („Alle Videos“ erlaubt es zusätzlich, eingebrannten Text und Schilder auf diese Weise nachzuschlagen). Dann gehst du so vor:

1. Wähle die Bilduntertitel-Spur und schau ganz normal weiter.
2. Wenn du etwas nachschlagen willst, **pausiere**. Fushi nimmt das aktuelle Bild zusammen mit dem Untertitelbild auf und führt OCR darauf aus; unter der oberen Leiste erscheint „Untertitel wird gelesen…“.
3. Danach zeigt Fushi „Untertitel erkannt · tippe auf ein Wort“, und der erkannte Text liegt an der ursprünglichen Position über dem Untertitelbild. **Tippe auf ein beliebiges Zeichen, um dort die Suche zu starten** – es erscheint dasselbe Nachschlag-Popup wie bei gewöhnlichen Untertiteln.
4. Tippe im Popup auf das Plus, um eine [Karte zu erstellen](/faq/first-card.de). Die Karte ist dieselbe wie bei einem Textuntertitel: Das **Satz-Audio** der Zeile, der synchronisierte Videoclip bzw. das animierte Bild und der Screenshot stammen alle aus den tatsächlichen Start- und Endzeiten dieses Untertitels auf dem Bildschirm.

Ist im aktuellen Bild kein Untertitel zu sehen, erscheint „Hier kein Untertiteltext“.

Dieser Modus erkennt **nur die Zeile, die du brauchst, genau dann, wenn du sie brauchst** – du musst also vorab nicht warten. Der Nachteil: Nachschlagen geht nur im pausierten Zustand, und Funktionen, die eine vollständige Text-Zeitleiste voraussetzen – die Untertitelliste, die automatische Pause –, stehen nicht zur Verfügung.

## Möglichkeit 2: Die ganze Spur in Text umwandeln und während der Wiedergabe nachschlagen

Für genau dasselbe Erlebnis wie bei einem Textuntertitel – Wörter während der Wiedergabe antippen, in der Untertitelliste zwischen Zeilen springen, nach jeder Zeile automatisch pausieren – wandelst du die Spur einmal um:

1. Im Untertitelmenü steht unter der Bilduntertitel-Spur **In Textuntertitel umwandeln (OCR)** („Die ganze Spur einmal erkennen, danach während der Wiedergabe Wörter antippen und nachschlagen“).
2. Ein Dialog erklärt, dass jede Zeile der Spur mit deinen OCR-Einstellungen erkannt wird (gemeinsam mit der Manga-OCR) und dass große Dateien einige Zeit zum Einlesen brauchen. Tippe auf **Starten**; um vorher die Erkennungs-Engine zu wechseln, tippe auf **OCR-Einstellungen**.
3. Oben links erscheint eine Fortschrittskarte: zuerst „OCR-Engine wird vorbereitet…“, dann wird erkannt, während die Untertitelspur gelesen wird („Wird gelesen x % · n Zeilen bereit, läuft mit“), danach „Erkennung x/y“. **Zeilen nahe der Abspielposition werden zuerst erkannt**, und jede erkannte Zeile wird sofort zu einem antippbaren Untertitel – du kannst also schon nachschlagen, bevor die ganze Spur fertig ist.
4. Die Fortschrittskarte lässt sich zu einem kleinen Symbol mit Fortschrittsring **einklappen**, damit sie das Bild nicht verdeckt; zum Abbrechen tippst du auf „Abbrechen“.
5. Am Ende wird das Ergebnis als externer Textuntertitel angehängt und ausgewählt. Ab da ist es ein gewöhnlicher externer Untertitel: Du kannst Wörter antippen und nachschlagen, die [Untertitelliste](/faq/video-shortcuts.de), die automatische Pause, die Timing-Anpassung und zweite Untertitel nutzen.

Die Erkennung ist schnell: Jedes Untertitelbild ist bereits eine zugeschnittene Textzeile, deshalb erkennt Fushi es als „eine Textzeile“, statt es wie eine ganze Manga-Seite zu behandeln, führt mehrere Erkennungssitzungen parallel aus und erkennt jedes verschiedene Untertitelbild nur einmal. Das Lesen der Untertitelspur bedeutet, die gesamte Videodatei einmal zu durchlaufen – bei großen Dateien, langsamen Laufwerken oder einem NAS dauert dieser Schritt etwas.

## Genauigkeit und Erkennungs-Engines

Die OCR-Einstellungen werden mit der Manga-OCR geteilt (**Einstellungen → Modelle → OCR**, oder tippe auf der Fortschrittskarte bzw. im Startdialog auf **OCR-Einstellungen**, um dorthin zu springen). Zur Auswahl stehen:

- **Automatisch (lädt nie zu Lens hoch)**: bevorzugt eine Offline-Engine, die du bereits eingerichtet hast;
- **Lokales ONNX**: vollständig offline; das gewählte Modell wird bei der ersten Nutzung heruntergeladen, Geschwindigkeit und Genauigkeit hängen von Modell und Hardware ab;
- **Geräte-OCR**: die im System eingebaute Texterkennung – kein Download, vollständig offline, nichts wird hochgeladen;
- **Google Lens**: benötigt eine Verbindung und lädt das Bild zu Google hoch, kein Modell-Download;
- Mit der [Fushi-Verbindung](/faq/interconnect.de) kannst du die Arbeit auch an einen gekoppelten Verbindungsserver übergeben.

Untertitel sind gedruckt und sauber angeordnet, daher meist leichter zu lesen als Manga-Sprechblasen; stilisierte Schrift mit kräftigen Konturen und Schatten, Effekt-Untertitel und Untertitel über unruhigen Hintergründen können aber falsche Zeichen liefern, und Untertitel mit viel Furigana verdienen einen genaueren Blick. Du kannst auch die **KI-Erkennung** einschalten (ebenfalls in den OCR-Einstellungen, standardmäßig aus): Nach der lokalen Erkennung werden die Zeichen, bei denen sie unsicher war (oder alle), zum erneuten Lesen an das Vision-Modell geschickt, das du unter „Einstellungen › KI“ zugewiesen hast. Das erneute Lesen hält das lokale Ergebnis nie auf – der lokale Text erscheint zuerst und wird ersetzt, sobald die zweite Lesung zurückkommt. Dabei werden die zugeschnittenen Untertitelbilder an den von dir zugewiesenen Anbieter hochgeladen und von ihm abgerechnet; ist kein Anbieter zugewiesen, wird nichts gesendet.

Prüfe vor dem Erstellen einer Karte, ob die erkannte Zeile zum Bild passt; falsche Zeichen korrigierst du vor dem Speichern im Karteneditor.

## Entfernte Wiedergabe, Untertitel verbergen und weitere Details

- **Unterstützte Formate**: Alle drei Bilduntertitel-Formate – PGS, VobSub und DVB – funktionieren sowohl beim Nachschlagen nach der Pause als auch bei der Umwandlung der ganzen Spur.
- **Auch die entfernte Wiedergabe funktioniert**: Wenn du auf einem anderen Gerät über die Fushi-Verbindung ein Video schaust, extrahiert dieser Host die gesamte Untertitelspur und schickt sie zurück, sodass dein Smartphone nicht den ganzen Film einlesen muss; bei der Wiedergabe von einem [Medienserver](/faq/media-servers.de) oder einer Netzwerkadresse wird die Spur aus dem Stream extrahiert. Jede Zeile hat echte Start- und Endzeiten, daher enthalten Karten weiterhin Satz-Audio. Sehr alte Verbindungs-Hosts können keine ganzen Spuren senden; die Umwandlung der ganzen Spur meldet dann einen Fehler, während das Nachschlagen nach der Pause mit den während der Wiedergabe aufgezeichneten Zeiten weiter funktioniert.
- **Untertitel verbergen**: Die Option „Untertitel verbergen“ für Hörübungen (unscharf / ausblenden) macht Bilduntertitel genau dort unscharf, wo das Untertitelbild liegt, statt den ganzen unteren Bildrand zu verwischen – siehe [zweiten Untertitel als Brücke nutzen](/faq/secondary-subtitle.de).
- **Die Erkennung läuft auf der CPU**: In Tests brachte GPU-Beschleunigung bei Untertitelbildern, deren Breite von Zeile zu Zeile schwankt, keinen Vorteil, deshalb läuft die Untertitel-OCR bewusst auf der CPU; die Zeile „Engine: …“ auf der Fortschrittskarte zeigt die tatsächlich verwendete Engine.
- **Frühere Umwandlungen enthalten doppelte Zeilen**: Frühe Versionen der Umwandlung ganzer Spuren konnten dieselbe Zeile mehrfach wiederholen, vermischt mit Furigana-Fragmenten. Das ist behoben, aber ein alter umgewandelter Untertitel behält das alte Ergebnis – führe einfach „In Textuntertitel umwandeln“ erneut aus.

## Ein Textuntertitel ist besser, wenn es einen gibt

So genau OCR auch ist, es bleibt eine Erkennung. Wenn du für dasselbe Werk einen japanischen Textuntertitel findest (die meisten Anime haben einen auf Jimaku), ist dessen Nutzung einfacher – siehe [japanische Untertitel für Anime finden](/faq/subtitle-download.de).

Wenn du Fushi noch nicht hast, lade es von der [Download-Seite](/de/download) herunter.
