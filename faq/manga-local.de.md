---
title: "Wie importiere ich lokale Manga (CBZ / ZIP / PDF / Bilderordner) in Fushi, schlage Wörter nach und erstelle Karten?"
description: "Nutze auf der Import-Seite der Manga-Bibliothek „Manga importieren“ oder „Ordner importieren“: CBZ / ZIP / PDF / .mokuro / Bilderordner werden unterstützt, CBR / RAR / CB7 brauchen 7-Zip. Nach dem Import liest die Manga-OCR auf dem Gerät die Sprechblasen, sodass du Text antippen, nachschlagen und Karten erstellen kannst, die den Satz und das Seitenbild enthalten (standardmäßig in die Fushi-Wiederholung, auf Wunsch auch nach Anki)."
category: "Manga"
order: 71
date: 2026-11-30
lang: de
---

Manga ist eines der Materialien, bei denen man beim Japanischlernen am leichtesten dranbleibt: Die Bilder helfen beim Erraten der Bedeutung, die Dialoge sind kurz und umgangssprachlich, und der Wortschatz wächst schon mit einem einzigen Band spürbar. Der Haken: Manga-Seiten sind Bilder, du kannst den Text also nicht markieren. Fushis Antwort ist, zuerst die **Manga-OCR** laufen zu lassen: Sie erkennt den Text in den Sprechblasen und legt eine unsichtbare Textebene über die Seite. Danach kannst du Wörter antippen und Karten erstellen wie in einem E-Book. Dieser Artikel behandelt Manga-Dateien, die du schon hast – wie du sie importierst, erkennen lässt und daraus Karten erstellst. Für Manga, die du online verfolgst, siehe [Wie lese ich Manga online und lasse den Text für das Karten-Erstellen per OCR erkennen?](/faq/manga-online.de).

Lokaler Import und Lesen funktionieren auf allen Plattformen, auch unter iOS (gemäß den App-Store-Regeln fehlen der iOS-Version nur die Online-Manga-Quellen).

## Welche Manga-Formate unterstützt Fushi?

Ein „Band“ in der Manga-Bibliothek kann eines der folgenden sein; Fushi entscheidet anhand des Dateiinhalts, nicht nur anhand der Endung:

- **Bilderordner**: ein Ordner mit den Seiten eines Bandes, als JPG / JPEG / PNG / WebP / GIF / BMP.
- **CBZ / ZIP**: Seitenbilder in einem Archiv. `.zip` ist auch die Endung von Yomitan-Wörterbüchern, deshalb öffnet Fushi das Archiv und prüft, ob es wirklich Seitenbilder enthält, bevor es als Manga importiert wird.
- **CBR / RAR / CB7**: Zum Entpacken wird 7-Zip benötigt. Der Windows-Installer bringt es mit; unter macOS / Linux muss `7z` oder `7za` installiert und im PATH sein. Falls sich diese Formate auf dem Handy nicht importieren lassen, wandle sie vorher am Computer in CBZ um oder entpacke sie in einen Bilderordner.
- **PDF**: Gescannte Manga liegen oft als einzelne PDF vor; die Manga-Bibliothek rendert sie Seite für Seite zu Seitenbildern. Beachte: Dieselbe PDF, aus dem Bücherregal importiert, wird zu einem PDF-Buch im PDF-Reader – um sie als Manga zu lesen, importiere sie aus der Manga-Bibliothek.
- **EPUB (gescannt)**: Ein EPUB, das nur Seitenbilder enthält, lässt sich ebenfalls als Manga importieren; ein normales EPUB mit echtem Text gehört ins Bücherregal, siehe [den E-Book-Reader](/faq/epub-reader.de).
- **.mokuro**: die OCR-Ergebnisdatei des Tools mokuro. Importierst du sie zusammen mit den Seitenbildern, ist der Text schon vorhanden und keine Erkennung nötig – siehe [Was ist mokuro?](/faq/mokuro.de).

Wenn du ein Manga-Archiv versehentlich im Bücherregal importierst, zeigt Fushi „Dies sieht nach Manga aus“; tippe auf **Als Manga importieren**, um in den Manga-Ablauf zu wechseln. Unter Android kannst du eine CBZ / CBR / CB7 auch aus einem Dateimanager oder einer anderen App per „Öffnen mit“ in Fushi öffnen oder an Fushi „Teilen“, um sie direkt zu importieren.

## So importierst du: einen Band, einen Stapel oder einen Ordner, den Fushi weiter überwacht

Gehe in der unteren Leiste zu **Manga** → oben auf den Tab **Import**. Dort gibt es drei Schaltflächen:

1. **Manga importieren**: öffnet den Importdialog, in dem du „Manga-Datei auswählen“ oder „Manga-Ordner auswählen“ kannst oder Dateien einfach auf den Dialog ziehst (Desktop). Für einen einzelnen Band kannst du einen Titel eintragen; bleibt das Feld leer, wird der Dateiname verwendet.
2. **Ordner importieren**: Nach der Ordnerauswahl wirst du gefragt, was damit geschehen soll – **Als Bibliotheksquelle hinzufügen** (den Ordner weiter nach neuen Manga durchsuchen, gut für einen Ordner, dem du laufend Bände hinzufügst) oder **Nur einmal importieren**.
3. **Netzwerk**: fügt eine SFTP- / FTP- / WebDAV-Remote-Bibliothek als Quelle hinzu, für Manga auf einem NAS.

Regel für den Stapelimport: Enthält der gewählte Ordner selbst keine Seitenbilder, aber direkt eine Reihe ganzer Bandsdateien (CBZ / ZIP / EPUB / .mokuro usw.), meldet Fushi, dass es N Banddateien gefunden hat, und importiert jede als eigenes Buch mit dem Dateinamen als Titel; anschließend zeigt es, wie viele erfolgreich waren, übersprungen wurden oder fehlschlugen. Ein Ordner mit Seitenbildern und Banddateien wird als Bilderordner behandelt.

## Beim Import erkennen: der OCR-Import-Assistent

Unten im Importdialog findest du die Schaltfläche **Manga per OCR importieren**, die den OCR-Assistenten öffnet: Wähle einen Bilderordner, trage optional einen Titel ein und entscheide dich dann für:

- **OCR starten**: den ganzen Band zuerst erkennen und dann zur Bibliothek hinzufügen; der Fortschritt wird als „Seite x / y“ angezeigt;
- **Ohne OCR importieren**: jetzt hinzufügen und später im Reader erkennen.

Der Assistent hat eine Schaltfläche **OCR-Einstellungen**, die direkt zu den Engine-Einstellungen springt, damit ein gerade heruntergeladenes Modell nach der Rückkehr auswählbar ist. Liegt im Ordner bereits eine `.mokuro`-Datei, rät dir der Assistent, den normalen Import zu nutzen; den Assistenten auf ein Buch anzuwenden, das schon in der Bibliothek ist, heißt „Text des Bandes erkennen“. Haben bereits alle Seiten OCR-Daten, sagt er dir, dass ein erneuter Lauf nicht nötig ist (ein erneuter Lauf überschreibt die Daten).

## Text erkennen und zum Nachschlagen antippen

Die lokale Erkennung braucht beim ersten Mal ein Modell: **Einstellungen → Manga → Manga-OCR** (dieselbe Seite wie **Einstellungen → Modelle → OCR**), ein „Lokales OCR-Modell“ auswählen und **Modelle herunterladen** drücken. Klappt der Download in der App nicht, bringst du mit **Lokales Modell importieren** selbst heruntergeladene Dateien (oder ein ZIP damit) ein. Wie du Modelle und Engines auswählst, steht in [Die Manga-OCR erkennt den Text falsch – was kann ich tun?](/faq/manga-ocr-tips.de). Die werkseitige „Standard-OCR-Engine“ ist das lokale Modell – vollständig offline, nichts wird hochgeladen; du kannst auch auf „Geräte-OCR“ wechseln oder auf Google Lens, das eine Netzwerkverbindung braucht und Seitenbilder an Google hochlädt (vor der Erkennung wird deine Zustimmung eingeholt). Die Erkennung ganzer Bände läuft in einer Hintergrundwarteschlange; unter **OCR-Aufgaben** in der oberen Leiste des Manga-Regals siehst du den Fortschritt und kannst pausieren oder fortsetzen.

Die Erkennung lässt sich auf zwei Arten auslösen, unter **Reader-Einstellungen → OCR** im Reader bei „OCR-Auslöser“:

- **Beim Öffnen**: Beim Öffnen eines Bandes beginnt im Hintergrund die Erkennung des ganzen Bandes ab der aktuellen Seite, der Fortschritt erscheint oben rechts;
- **Manuell**: Die Symbolleiste erhält eine Schaltfläche **Diesen Band erkennen**, wenn du es willst.

Die Ergebnisse werden in die Manga-Daten zurückgeschrieben (im selben Format wie bei mokuro), sodass beim nächsten Öffnen nichts neu laufen muss. Nach der Erkennung gilt:

- **Tippe auf den Text in einer Blase**, um das Wörterbuch aufzurufen, genau wie in einem E-Book;
- am Desktop kannst du mit gedrückter **Umschalttaste** (Shift) die Maus bewegen, um per Überfahren nachzuschlagen; ist „OCR-Text beim Überfahren nachschlagen“ eingeschaltet, brauchst du Shift nicht;
- mit „Erkannte Textbereiche anzeigen“ siehst du die Umrisse jedes Textfelds – das hilft, „nicht erkannt“ von „Tippen verfehlt“ zu unterscheiden.

## Karten erstellen: Was kommt auf die Karte?

Tippe im Nachschlage-Popup auf das Plus, um eine Karte zu erstellen. Es gelten dieselben Einstellungen zur Kartenerstellung wie bei jedem anderen Medientyp: Karten landen standardmäßig in der [Fushi-Wiederholung](/faq/srs.de); wenn du lieber bei Anki bleiben willst, stelle **Einstellungen → Kartenerstellung → Mining-Ziel** auf Anki (ist Anki noch nicht verbunden, lies [Wie verbinde ich Anki?](/faq/anki.de)). Eine Anleitung von Grund auf findest du unter [deine erste Karte](/faq/first-card.de):

- **Satz**: der aus der OCR-Geometrie rekonstruierte ganze Satz – die angetippte Blase, nicht nur das einzelne Wort;
- **Bild**: die Seite, auf der der angetippte Text tatsächlich steht. Werden zwei Seiten nebeneinander gezeigt, nimmt es die Seite mit dem Text, nicht einfach die erste der beiden;
- Wort, Lesung, Definitionen und die übrigen Felder kommen wie gewohnt aus dem Wörterbuch.

Manga hat keine Tonspur, daher ist auf der Karte meist kein Satzaudio (außer bei Bänden, die zu [vertontem Manga](/faq/voiced-manga.de) gemacht wurden, wo die Zeilen eine Stimme haben); die Aussprache des Wortes selbst lässt sich wie üblich hinzufügen, siehe [Wortaudio](/faq/word-audio.de).

## Bequemer lesen: Panel für Panel, Blasen-Zoom, Hochskalieren, Vorlesen

Erkannte Bände bieten im Reader diese Lesehilfen (seit 3.4.0):

- **Panel für Panel lesen**: Gehe die Seite Sprechblase für Sprechblase durch, während der Rest abgedunkelt ist (die Stärke der Abdunklung ist einstellbar); zusammen mit der **Sprechtext-Leiste**, die die erkannten Zeilen der Seite als Text ausgibt, werden kleine oder handgeschriebene Schriften leicht les- und antippbar. Ist die **KI-Panel-Navigation** an, werden erkannte Panels nacheinander fokussiert, bevor die Seite umgeblättert wird.
- **Sprechblasen an Ort und Stelle vergrößern**: Verweile auf einer Blase (am Desktop wahlweise mit gedrückter Strg-Taste oder durch Verweilen), um nur diese Blase zu vergrößern, ohne die ganze Seite zu zoomen.
- **KI-Hochskalieren für niedrig aufgelöste Seiten**: Scans mit niedriger Auflösung werden auf deinem Gerät hochskaliert, mit einem schnellen leichten Modus und einem Modus für hohe Qualität, der eine Windows-GPU braucht.
- **Vorlesen**: „Vorlesen“ in der Symbolleiste spricht die erkannten Zeilen per Sprachsynthese nacheinander, mit Steuerung für vorherige / nächste Zeile.

## Reader-Einstellungen und häufige Probleme

Die Reader-Einstellungen sind in die Seiten „Modus / Filter / OCR“ aufgeteilt. Häufig genutzt: **Leserichtung** (für japanische Manga „Rechts nach links“ wählen), **Lesemodus** (Doppelseite / Webtoon / Vertikal usw.), **Doppelseiten-Versatz** (stimmen die Seitenpaare nicht, auf „Cover einzeln“ oder „Ab Seite 1 paaren“ wechseln), **Breite Seiten einzeln**, **Ränder zuschneiden**, **Breite Seiten teilen** sowie Filter wie Helligkeit, Kontrast, Farben invertieren und Graustufen. Einstellungen können global oder nur für den aktuellen Titel gelten.

- **Nach dem Import keine Seiten**: Prüfe, ob die Bilder in einem der oben genannten Formate vorliegen; auch die falsche Ebene (ein übergeordneter Ordner voller Unterordner) führt dazu – wähle den Ordner des konkreten Bandes oder nutze den Stapelimport.
- **CBR / RAR lässt sich nicht importieren**: Installiere am Desktop 7-Zip (unter Windows ist es schon dabei), auf dem Handy wandle in CBZ um.
- **Keine Seitenbilder bei der Auswahl einer .mokuro unter iOS**: Wählst du unter iOS eine einzelne .mokuro-Datei, lassen sich die danebenliegenden Seitenbilder nicht mitnehmen. Wähle den ganzen Bandordner (die .mokuro samt Ordner mit den Seitenbildern) oder packe den Band in eine .zip / .cbz und importiere diese.
- **Tippen bewirkt nichts**: Stelle zuerst sicher, dass die Seite erkannt wurde („Erkannte Textbereiche anzeigen“ zeigt Rahmen). Keine Rahmen heißt, sie wurde nicht erkannt oder die Engine ist nicht eingerichtet; meldet die App, dass keine OCR-Engine verfügbar ist, lade in den Manga-OCR-Einstellungen ein Modell herunter oder wechsle die Engine.

Wenn du Fushi noch nicht hast, geh zur [Download-Seite](/de/download); weitere Lernwege findest du unter [Immersion](/de/immersion).
