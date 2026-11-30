---
title: "Welche Buchformate kann Fushi importieren? Wie bekomme ich EPUB, PDF und TXT ins Bücherregal?"
description: "Importieren lassen sich EPUB, PDF und reiner Text wie TXT, HTML und Markdown (wird automatisch in EPUB umgewandelt). Außerdem kannst du eingefügten Text direkt lesen, ganze 7z-/zip-/rar-Archive importieren (auch verschlüsselte und mehrteilige), aus Untertiteln und Audio allein ein Hörbuch bauen, ganze Ordner scannen und aus einem Hoshi-Reader-Backup umziehen. MOBI / AZW3 und E-Books mit DRM werden nicht unterstützt."
category: "Bücher"
order: 65
date: 2026-11-30
lang: de
---

Der erste Schritt, um Light Novels in Fushi zu lesen und Wörter per Tippen nachzuschlagen, ist, die Bücher ins Bücherregal zu bringen. Dieser Artikel behandelt, **was du importieren kannst, was nicht, welche Einstiegspunkte es gibt**, und wie weit dich jedes Format nach dem Import bringt.

## Unterstützte Formate

| Format | Was daraus wird | Antippen zum Nachschlagen | Hinweise |
|---|---|---|---|
| **EPUB** | Das EPUB unverändert | Ja | Bevorzugtes Format: behält das ursprüngliche Layout, Furigana, Inhaltsverzeichnis und Illustrationen |
| **PDF** | Ein PDF-Buch, Seite für Seite dargestellt | Ja, bei PDFs mit Textebene | Fortschritt nach Seitenzahl, Lesezeichen werden unterstützt; gescannte PDFs enthalten keinen Text – siehe unten |
| **TXT, HTML / HTM / XHTML, Markdown (.md)**, außerdem RST, Org, CSV, TSV, LOG, JSON, XML | Wird automatisch in ein EPUB umgewandelt | Ja | Nur Text, kein ursprüngliches Layout |
| **Untertitel (SRT / VTT / ASS / SSA / LRC) + Audio** | Ein aus dem Untertiteltext aufgebautes Hörbuch | Ja | Eine Alternative, wenn du das Buch nicht hast – siehe [Wie nutze ich Hörbücher?](/faq/audiobook.de) |

**Nicht unterstützt**: Kindle-Formate wie MOBI, AZW3 und KFX, FB2, Word-Dokumente (DOCX) und jede Datei mit **DRM** (Kopierschutz). Kindle-Formate müssen zuerst mit einem anderen Werkzeug in EPUB umgewandelt werden; Bücher mit DRM kann Fushi nicht öffnen, und Fushi bietet auch keine Möglichkeit, DRM zu entfernen – bevorzuge beim Kauf Shops, die DRM-freie EPUBs verkaufen.

Wenn dasselbe Buch in mehreren Formaten vorliegt, **wähle EPUB**: Es ist das einzige Format, das das ursprüngliche vertikale Layout, Furigana und Inhaltsverzeichnis erhält und dir trotzdem erlaubt, Schriftgröße und Schriftart frei zu ändern. PDF eignet sich für Bücher, bei denen das Seitenlayout selbst der Inhalt ist (Lehrbücher, Bücher voller Diagramme); TXT eignet sich für Web-Novel-Archive in reinem Text – die schlichteste Darstellung, aber Nachschlagen und Kartenerstellung funktionieren genauso.

Manga läuft hier nicht entlang: Wenn du bei „Buch importieren“ eine Manga-Datei wie ein CBZ-/ZIP-Bildarchiv oder eine `.mokuro`-Datei wählst, sagt Fushi „Dies sieht nach Manga aus“ und übergibt sie nach deiner Bestätigung an den Manga-Import.

## Einstiegspunkt 1: Buch importieren (einzeln)

Gehe in der unteren Leiste zu **Bücher → Importieren** und tippe auf **Buch importieren** (bei leerem Bücherregal führt auch „Zum Import“ hierher; der Schritt „Bücher und Hörbücher importieren“ im Onboarding ist derselbe Dialog):

1. **EPUB auswählen**: Wähle eine EPUB-, PDF- oder Textdatei; der Titel wird aus dem Dateinamen übernommen.
2. **Buchtitel** und **Autor (optional)** lassen sich bearbeiten.
3. Für ein anderes Cover: **Coverbild auswählen**.
4. Wenn du nur lesen willst, kannst du jetzt importieren. Für ein Hörbuch wählst du zusätzlich **Untertiteldateien auswählen** und **Audiodateien auswählen**, und Fushi gleicht die Untertitel mit dem Text ab.

Ist bereits ein Buch mit demselben Namen im Bücherregal, erscheint die Meldung „Doppeltes Buch“: „Ja, Suffix hinzufügen“ importiert eine weitere Kopie mit nummeriertem Suffix, „Nein, abbrechen“ überspringt dieses Buch. (Seit 3.4.2 gilt: Wenn die Dateien eines Buchs in deinem Regal verloren gegangen sind, füllt ein erneuter Import der Originaldatei es an Ort und Stelle wieder auf und behält Lesefortschritt, Statistiken und Sammlungen.)

**Ganze Archive**: Seit 3.4.0 kannst du unter „EPUB auswählen“ ein 7z-/zip-/rar-Archiv wählen; Fushi entpackt es, importiert alle darin enthaltenen EPUB / PDF / TXT in einem Rutsch und zeigt am Ende eine Zusammenfassung (wie viele importiert wurden, bereits im Regal waren, fehlgeschlagen sind). Bei verschlüsselten Archiven wird das Passwort abgefragt (du kannst „Passwort merken“ ankreuzen); bei mehrteiligen Archiven wählst du den ersten Teil (`.001`), die übrigen Teile liegen im selben Ordner. Ein Archiv, das sich als reine Seitenbilder entpuppt, wird an den Manga-Import weitergereicht. zip und 7z werden auf allen fünf Plattformen entpackt; für rar wird 7-Zip benötigt (im Windows-Installer enthalten; unter macOS / Linux müssen `7z` oder `7za` im PATH liegen).

Auf dem Desktop (Windows, macOS, Linux) kannst du Dateien auch **direkt in das Bücherregal-Fenster ziehen**; das öffnet denselben Importdialog mit vorausgefüllter Datei. Auch auf Smartphones gibt es Abkürzungen:

- **Android**: In einem Dateimanager, Browser, Chat-Programm oder einer anderen App wählst du bei einem EPUB / PDF / TXT (oder einem CBZ- / CBR- / CB7-Manga) „Öffnen mit“ Fushi oder „Teilen“ an Fushi, und die Datei wird sofort importiert und geöffnet.
- **iOS**: Lege die Bücher in der Dateien-App unter Auf meinem iPhone (oder iPad) › Fushi › Books ab und tippe dann in Fushi auf „Aus der Dateien-App importieren“; siehe [Wie installiere ich Fushi auf iOS?](/faq/ios-limits.de).

## Gar keine Datei: eingefügten Text lesen

Wenn du nur Text hast (einen Webartikel, einen Chatverlauf, einen Liedtext), gehe zu **Bücher → Importieren → Text einfügen**: Füge den Text ein oder tippe ihn, gib einen Titel an und tippe auf „Lesen“. Der Text wird als Buch mit gemerkter Leseposition in deiner Bibliothek gespeichert, und Nachschlagen und Kartenerstellung funktionieren wie in jedem anderen Buch.

## Einstiegspunkt 2: Ordner importieren (in großen Mengen)

Für ein ganzes Verzeichnis voller Bücher nutze **Bücher → Importieren → Ordner importieren**, wähle das Verzeichnis und dann eine von zwei Optionen:

- **Als Bibliotheksquelle hinzufügen**: Fushi merkt sich das Verzeichnis und scannt es weiter, sodass neu abgelegte Bücher automatisch hinzugefügt werden.
- **Nur einmal importieren**: scannt und importiert, ohne den Scan-Ort zu behalten.

Der Ordner-Scan erfasst nur **EPUB und PDF** (TXT und andere Textdateien importierst du einzeln über „Buch importieren“). Untertitel- und Audiodateien mit demselben Namen wie ein Buch werden ihm als Hörbuchmaterial zugeordnet. Wenn du ein Buch aus dem Verzeichnis einer Bibliotheksquelle löschst, entfernt Fushi es beim nächsten Scan auch aus dem Bücherregal (nur der Bibliothekseintrag wird angefasst – keine deiner Quelldateien wird jemals gelöscht); legst du die Datei wieder hin, wird sie beim nächsten Scan erneut importiert.

Eine Bibliotheksquelle kann auch ein entferntes Verzeichnis sein: Wähle unter **Quelle hinzufügen** die Option **Netzwerk** (entfernte SFTP-/FTP-/WebDAV-Bibliothek), und Fushi lädt die entfernten Bücher aufs Gerät herunter, bevor es sie importiert – praktisch, wenn deine Bücher auf einem NAS liegen.

## Einstiegspunkt 3: Umzug von einem anderen Reader

Wenn du Hoshi Reader benutzt hast, können Bücher, Leseposition und Lesestatistiken gemeinsam umziehen: Sichere in Hoshi Reader deine Bibliothek unter „Einstellungen › Backup“, um eine Datei `Books_….hoshi` zu erhalten; öffne dann in Fushi **Einstellungen → Sync & Backup → Lokales Backup → Import von Drittanbietern** und tippe auf **Backup-Datei wählen**. Vor dem Import siehst du eine Vorschau, wie viele Bücher neu sind und wie viele bereits in deiner Bibliothek liegen; vorhandene Bücher werden nicht doppelt importiert, und derselbe Backup erneut zu importieren zählt nichts doppelt.

Zwei weitere Wege, die ohne Dateiimport auskommen:

- **Online-Web-Novels**: Lies sie online mit LNReader-Plugins oder lade einen Kapitelbereich als EPUB direkt ins Bücherregal herunter – siehe [Wie lese ich Web-Novels online mit LNReader-Plugins?](/faq/novel-online.de) (unter iOS nicht verfügbar).
- **Bücher auf einem anderen Gerät**: Sobald die [Fushi-Verbindung](/faq/interconnect.de) eingerichtet ist, lassen sich Bücher aus der Bibliothek eines Computers oder Servers direkt auf dem Smartphone lesen.

## Wie sich die Formate nach dem Import unterscheiden

**EPUB** bietet das vollständigste Erlebnis: Vertikaltext, Furigana, das CSS des Buchs, Illustrationen und Inhaltsverzeichnis bleiben erhalten, und alle drei Lesemodi sowie jede Typografie-Einstellung stehen zur Verfügung – siehe [Wie lese ich EPUB-Light-Novels in Fushi?](/faq/epub-reader.de).

**PDF** wird Seite für Seite in einem eigenen PDF-Reader angezeigt, mit demselben Layout wie die gedruckte Ausgabe, aber du kannst weder die Schriftgröße ändern noch zwischen vertikalem und horizontalem Text wechseln. Hat das PDF eine Textebene (direkt aus Text exportiert), schlägt Tippen auf Text Wörter nach und erstellt Karten; ein **gescanntes PDF** (jede Seite ist ein Bild) enthält keinen Text, also gibt es nichts zum Antippen – halte das Buch unter Bücher gedrückt und wähle „In Manga umwandeln“, um es Seite für Seite in Manga umzuwandeln; sobald die Manga-OCR es erkannt hat, wird der Text antippbar; um zum PDF zurückzukehren, wähle „Zurück in Buch umwandeln“. Bildbasierte EPUBs lassen sich genauso umwandeln.

**TXT und anderer reiner Text** wird zu einem einfachen EPUB: Absätze werden an Leerzeilen getrennt, und etwa alle 30.000 Zeichen beginnt ein neues Kapitel (die Kapitel heißen „Chapter 1“, „Chapter 2“ … – Überschriften wie 「第一章」 im Original werden nicht erkannt); Markdown-`#`-Überschriften werden zu Überschriften im Text. Nach dem Import bestimmen allein deine Reader-Einstellungen das Layout – siehe [Typografie-Einstellungen](/faq/reader-typography.de).

Du musst keine Kodierung auswählen: Neben UTF-8 / UTF-16 werden **ältere Kodierungen wie Shift-JIS, EUC-JP, GBK, Big5 und EUC-KR auf allen fünf Plattformen automatisch erkannt** (Android und iOS versuchen zuerst die Zeichensatzerkennung des Systems und greifen, wenn diese nicht entscheiden kann, wie die Desktop-Builds auf Fushis eingebaute Erkennung zurück). Die seltene Datei, die trotzdem nicht erkannt wird, wird als UTF-8 dekodiert und erscheint verstümmelt; speichere sie in einem Texteditor erneut als UTF-8 und importiere sie noch einmal.

## Häufige Situationen

- **„Nicht unterstütztes Dateiformat“**: Die Dateiendung steht nicht in der Tabelle oben – zum Beispiel MOBI, AZW3 oder DOCX.
- **Ein importiertes Buch lässt sich nicht öffnen**: Höchstwahrscheinlich hat es DRM, oder das EPUB selbst ist defekt.
- **Ein importiertes TXT ist verstümmelt**: Seine Kodierung wurde nicht erkannt; speichere es in einem Texteditor erneut als UTF-8 und importiere es noch einmal.
- **TXT-Dateien in einem Ordner wurden nicht erfasst**: Der Ordner-Scan erkennt nur EPUB und PDF; nutze für TXT „Buch importieren“.
- **Ein Hörbuch zu einem bereits importierten Buch hinzufügen**: Halte das Buch unter Bücher gedrückt und wähle „Hörbuch importieren“ – siehe [Wie nutze ich Hörbücher?](/faq/audiobook.de).
- **Wo Bücher und Daten gespeichert werden**: Beim Import wird der Inhalt des Buchs in Fushis eigenen Ordner kopiert, sodass ein einzeln importiertes Buch weiter funktioniert, auch wenn du die Originaldatei löschst; Details unter [Wo werden meine Daten gespeichert?](/faq/data.de).

Fushi noch nicht installiert? Wähle deine Plattform auf der [Download-Seite](/de/download).
