---
title: "Wie lese ich EPUB-Light-Novels in Fushi, schlage Wörter per Tippen nach und erstelle Karten?"
description: "Importiere eine EPUB-Light-Novel in Bücher, und sie öffnet sich in einem Reader für vertikalen Text: Tippe auf ein beliebiges Wort für ein Wörterbuch-Popup, tippe auf das Plus, um daraus eine Karte mit Satz und Buchcover zu machen (bei Hörbüchern zusätzlich mit Sprechtonspur). Sie landet standardmäßig in der Fushi-Wiederholung, auf Wunsch in Anki. Modi: Seitenweise, Scrollen und Visual Novel; Fortschritt und Lesetempo werden automatisch erfasst."
category: "Bücher"
order: 61
date: 2026-11-30
lang: de
---

Das Lästige beim Lesen japanischer Light Novels ist nicht die Menge unbekannter Wörter, sondern dass **jedes Nachschlagen dich aus dem Buch reißt**: zur Wörterbuch-App wechseln, die Kana eintippen, zurückwechseln und die Stelle wiederfinden. Der Fushi-Reader fasst das zu einem Tippen zusammen: Das Wörterbuch-Popup schwebt über dem Text, du schließt es und liest weiter, und ein Wort, das du behalten willst, wandert mit einem weiteren Tippen in die Fushi-Wiederholung (oder nach Anki). Unten steht der ganze Weg: zu Büchern hinzufügen → öffnen → nachschlagen → Karte erstellen → Fortschritt verfolgen. Die Beispiele sind japanisch, aber Bücher in anderen Sprachen funktionieren genauso.

## Schritt 1: Das Buch in Bücher legen

Gehe in der unteren Leiste zu **Bücher → Importieren**, tippe auf **Buch importieren**, wähle unter **EPUB auswählen** deine `.epub`-Datei, gib den Titel ein und importiere. Mit **Ordner importieren** lässt sich ein ganzer Ordner voller Bücher auf einmal einlesen; am Desktop kannst du Dateien auch direkt ins Fenster ziehen. Neben EPUB kannst du PDF, reinen Text wie TXT und ganze Archive importieren, und wenn du nur etwas Text hast, kannst du ihn mit „Text einfügen“ direkt lesen – Details unter [Welche Buchformate kann Fushi importieren?](/faq/book-import.de).

Fushi kann nur Dateien **ohne DRM** öffnen. Ist ein bei einem E-Book-Shop gekauftes Buch mit DRM geschützt (verschlüsselt), kann der Reader es nicht öffnen, und Fushi kann das auch nicht umgehen; achte beim Kauf auf Shops, die DRM-freie EPUBs verkaufen.

Noch keine Bücher und du möchtest zum Üben kostenlose Web-Novels lesen? Siehe [Wie lese ich Web-Novels online mit LNReader-Plugins?](/faq/novel-online.de).

## Schritt 2: Das Buch öffnen und den Reader kennenlernen

Tippe in Bücher auf ein Buch, um den Reader zu öffnen. Standard ist der **seitenweise** Modus mit aktiviertem „Dem Layout des Buchs folgen“: Japanische Light-Novel-EPUBs deklarieren meist vertikalen Text mit Blättern von rechts nach links und öffnen sich daher wie ein gedrucktes Bunkobon; Bücher ohne Angabe verwenden die Schreibrichtung aus deinen Reader-Einstellungen. Auf breiten Bildschirmen und aufgeklappten Foldables kannst du unter **Seitenansicht** Einzelseite, Doppelseite oder Automatisch wählen.

Am oberen und unteren Bildschirmrand sitzen Steuerleisten. Die „Schwebende Steuerleiste“ ist standardmäßig aktiv: Lässt du sie einige Sekunden in Ruhe, blendet sie sich aus; tippe auf eine leere Stelle im Text, um sie zurückzuholen. Die am häufigsten genutzten Schaltflächen:

- **Navigation**: drei Seiten – **Inhalt** (zu einem Kapitel springen), **Favoriten** (gespeicherte Sätze), **Suchen** (das ganze Buch durchsuchen oder direkt zu einer Zeichenposition springen);
- **Illustrationen durchblättern**: alle Illustrationen des Buchs als Übersicht; tippe auf eine, um dorthin zu springen;
- **Lesestatistik**: wie viel du in dieser Sitzung, in diesem Kapitel und in diesem Buch gelesen hast, plus die **Zeit bis zum Ende** bei deinem aktuellen Tempo;
- **Hörbuch**: öffnet das Wiedergabefeld, wenn das Buch eine Sprechtonspur hat – siehe [Wie nutze ich Hörbücher?](/faq/audiobook.de);
- **Reader-Einstellungen**: Schriftgröße, Zeilenhöhe, vertikaler / horizontaler Text, Design und Blättern liegen hier und wirken sofort – siehe [Typografie-Einstellungen des Readers](/faq/reader-typography.de).

Es gibt mehrere Wege zu blättern: nach links oder rechts wischen (am Computer geht auch horizontales Ziehen mit der Maus), das Mausrad, die Pfeiltasten oder Bild auf / Bild ab; ein Tippen auf eine leere Stelle im Text blendet die Steuerleisten ein / aus. Unter Android kannst du außerdem unter **Reader-Einstellungen → Blättern & Gesten** „Seitenblättern mit Lautstärketasten“ aktivieren. Wenn dir seitenweiser vertikaler Text nicht liegt, wechsle in den Scroll- oder Visual-Novel-Modus – die Unterschiede erklärt [Seitenweise, Scrollen oder Visual Novel: Welchen Lesemodus soll ich nutzen?](/faq/reader-modes.de).

## Schritt 3: Ein Wort antippen und nachschlagen

Das ist das Herzstück des Readers. Du brauchst mindestens ein installiertes Wörterbuch (für Japanisch genügt das empfohlene Paket – siehe [Was ist das empfohlene Paket?](/faq/pack.de)).

- **Handy / Tablet**: Tippe auf ein Wort. Fushi nimmt eine Zeichenfolge ab dem angetippten Zeichen und lässt das Wörterbuch den längsten Treffer finden, du musst also nie von Hand markieren – tippe auf das erste Zeichen von 「食べられなかった」, und das Wörterbuch löst es zu 「食べる」 auf und erklärt die Konjugation.
- **Computer**: Klicken funktioniert genauso; du kannst auch **Umschalt** gedrückt halten und die Maus über den Text bewegen, um das Popup direkt zu bekommen. Wenn dir das Halten der Umschalttaste lästig ist, aktiviere unter **Reader-Einstellungen → Nachschlagen** „Beim Überfahren nachschlagen“: Dann genügt es, die Maus auf einem Zeichen ruhen zu lassen (nur Desktop).
- **Tastatur / Gamepad**: Die Tastenkombination „Nachschlage-Cursor aktivieren“ setzt einen Cursor in den Text; bewege ihn mit den Pfeiltasten Zeichen für Zeichen und bestätige zum Nachschlagen – so liest du ein ganzes Buch, ohne die Maus anzufassen.

Unbekannte Wörter in einer Definition? **Tippe im Popup einfach weiter** und schlage sie Ebene für Ebene nach; wenn du fertig bist, tippe außerhalb des Popups oder wische es weg. Verdeckt das schwebende Popup beim Lesen von Romanen den Text, aktiviere in den Nachschlage-Einstellungen „In Romanen andocken“: Das Popup wird zu einem Panel in voller Breite am unteren Bildschirmrand. Dieser Schalter betrifft nur Romane; Manga und Spiele haben eigene Schalter. Ist „Wort bei Nachschlagen automatisch vorlesen“ aktiv, wird bei jedem Nachschlagen auch die Aussprache des Wortes abgespielt.

Hat das Buch Furigana (Ruby-Lesungen) und hast du Furigana auf „Umschalten“ gestellt, zeigt ein Tippen auf eine ausgeblendete Lesung nur die Lesung dieses Wortes an, ohne ein Nachschlagen auszulösen – praktisch, um die Lesung erst zu raten und dann zu prüfen.

## Schritt 4: Aufs Plus tippen und ein Wort für später sichern

Neben jedem Eintrag im Popup befindet sich ein Plus. Tippe darauf, und das Wort wird zur Karte. Standardmäßig landet die Karte in der integrierten Fushi-Wiederholung, ohne dass du etwas anderes installieren musst – siehe [Was ist die Fushi-Wiederholung? Kann ich ohne Anki wiederholen?](/faq/srs.de).

Wenn du lieber weiter Anki nutzt: Stelle **Einstellungen → Kartenerstellung → Mining-Ziel** auf **Anki**; falls du Anki noch nicht verbunden hast, lies zuerst [Wie verbinde ich Anki?](/faq/anki.de).

Eine aus einem Buch erstellte Karte enthält:

- **Den Satz**: den Satz, in dem du das Wort nachgeschlagen hast, mit dem Wort in Fettschrift;
- **Ein Bild**: das Buchcover, damit du bei der Wiederholung auf einen Blick erkennst, aus welchem Buch die Karte stammt;
- **Satz-Audio**: Hat das Buch ein Hörbuch und ist dieser Satz dem Audio zugeordnet, enthält die Karte die Sprechtonspur dieses Satzes;
- **Wort-Audio**: wird automatisch ergänzt, wenn eine Aussprache-Audiobibliothek installiert ist.

Karten in der Fushi-Wiederholung verwenden den integrierten Notiztyp „Fushi Card“; an Anki gesendete Karten nutzen standardmäßig die integrierte Lapis-Vorlage. Welche Wörter sich lohnen und wie viele pro Tag, steht in den Tipps unter [Es ist installiert – wie erstelle ich Karten beim Anime-Schauen?](/faq/first-card.de).

## Schritt 5: Fortschritt, Statistik und Gerätewechsel

- **Die Leseposition wird automatisch gespeichert**, bis auf das Zeichen genau; schließe die App, öffne sie wieder, und du bist beim selben Satz.
- **Lesestatistik**: Lesezeit und Lesetempo (Zeichen/h) werden pro Buch und pro Tag erfasst; die „Lesestatistik“ im Reader zeigt dieses Buch, die Statistikseite die langfristigen Trends.
- **Mehrere Geräte**: Mit [Fushi-Verbund](/faq/interconnect.de) oder eingerichteter Synchronisierung machst du am Computer da weiter, wo du am Handy aufgehört hast.

## Häufige Situationen

- **Tippen auf ein Wort bewirkt nichts / das Popup ist leer**: Wahrscheinlich ist noch kein Wörterbuch installiert, oder die Sprache des Wörterbuchs passt nicht zur Sprache des Buchs.
- **Sofort „Buch konnte nicht geöffnet werden“**: Die Datei hat vielleicht DRM, oder das EPUB selbst ist defekt; lässt es sich auch in anderen Readern nicht öffnen, liegt es an der Datei.
- **Das ganze Buch besteht aus Bildern, nichts ist antippbar**: Es ist ein eingescanntes Buch (jede Seite ein Bild) ohne Text darin. Halte das Buch in Bücher gedrückt und wähle „In Manga umwandeln“; sobald die Manga-OCR es erkannt hat, wird der Text antippbar – siehe [Wie lese ich Manga online und erkenne den Text per OCR zum Mining?](/faq/manga-online.de).
- **Schrift, Größe oder vertikales / horizontales Layout gefallen dir nicht**: Alles steht in den **Reader-Einstellungen** – siehe [Typografie-Einstellungen des Readers](/faq/reader-typography.de).

Fushi ist kostenlos und Open Source; der Reader läuft unter Windows, macOS (Apple Silicon), Android, iOS und Linux. Wähle deine Plattform auf der [Download-Seite](/de/download).
