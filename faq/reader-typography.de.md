---
title: "Wie stelle ich im Fushi-Reader vertikalen / horizontalen Text, Schriften, Schriftgröße, Zeilenabstand und Furigana ein?"
description: "Das gesamte Layout zum Lesen japanischer Light Novels steckt in den Reader-Einstellungen: Vertikal und Horizontal wechselst du mit einem Tipp, deine Lieblings-Mincho- oder Gothic-Schrift importierst du als Fließtextschrift, und Größe, Zeilenhöhe, Ränder sowie Einzel- und Doppelseiten stellst du mit Live-Vorschau ein. Furigana lassen sich unverändert anzeigen, per Tipp einblenden, abdunkeln oder ganz ausblenden, um Lesungen zu üben."
category: "Bücher"
order: 63
date: 2026-11-30
lang: de
---

Bei derselben EPUB macht eine andere Schrift oder etwas mehr Zeilenabstand einen großen Unterschied, wie anstrengend das Lesen ist. Jede Layout-Option im Fushi-Reader lässt sich während des Lesens ändern; der Text wird sofort im neuen Stil umgebrochen, ohne dass du das Buch verlässt. Dieser Artikel geht Richtung → Schriften → Abstände → Furigana → Designs und Buchstile durch und verwendet dieselben Einstellungsnamen wie die App.

## Wo du es änderst

- **Beim Lesen**: Tippe auf eine freie Stelle, um die Steuerleisten einzublenden, und tippe auf **Reader-Einstellungen**. Das Panel hat mehrere Seiten: **Design & Schrift** (Lesepapier, Fließtextschrift, Schriftgröße, Schriftstärke, Furigana-Anzeige), **Layout** (Modus, Richtung, Zeilenhöhe, Ränder, erweiterte Optionen), **Blättern & Gesten**, **Hörbuch** und **Nachschlagen**. Ein kurzer japanischer Beispieltext im Panel zeigt deine Änderungen gleich in der Vorschau.
- **Außerhalb eines Buchs**: Unter **Einstellungen → Lesen** gibt es dieselben Einstellungen, gegliedert in Gruppen wie „Modus & Ausrichtung“, „Seiten und Doppelseiten“, „Typografie“ und „Ränder“.

Das sind globale Reader-Einstellungen; ein Satz gilt für alle Bücher.

## Vertikal oder horizontal

**Reader-Einstellungen → Layout → Häufig verwendet → Schreibrichtung**: „Vertikal“ oder „Horizontal“. Standard ist vertikal, von rechts nach links gelesen wie ein japanisches Bunkobon; wechsle auf horizontal für horizontale Web-Novels, englische Bücher oder wenn dir vertikaler Text einfach nicht liegt. Beim Umschalten geht deine Leseposition nicht verloren.

Vertikaler Text hat unter **Layout → Erweitert** noch ein paar Feineinstellungen (beim Wechsel auf horizontal ausgeblendet):

- **Textausrichtung**: Wie lateinische Buchstaben und Ziffern im vertikalen Text gesetzt werden. „Gemischt“ (Standard) legt halbbreite Buchstaben auf die Seite, sodass sie entlang der Zeile laufen; „Aufrecht“ stellt jeden Buchstaben aufrecht, sodass er wie Kanji nach unten gestapelt wird.
- **Zeichenabstand (vertikal)**: Schaltet das eigene vertikale Kerning der Schrift ein, damit Satzzeichen und kleine Kana enger sitzen.
- **VPAL (Vertikale Alt.)**: Schaltet die proportionalen vertikalen Glyphen der Schrift ein, was einen natürlicheren Kana-Abstand ergibt. Einen Unterschied siehst du nur, wenn die Schrift diese OpenType-Funktionen tatsächlich enthält.

Jeder der drei Modi – Seitenweise, Scrollen, Visual Novel – lässt sich mit beiden Richtungen kombinieren; siehe [Welchen Lesemodus soll ich verwenden?](/faq/reader-modes.de).

## Schrift, Größe und Stärke

**Fließtextschrift** öffnet die appweite **Schriftbibliothek**, in der du Folgendes tun kannst:

- **Schriftdatei importieren**: eine TTF-/OTF- oder ähnliche Schriftdatei von deinem Gerät wählen;
- **Von URL importieren**: die Download-Adresse einer Schriftdatei einfügen;
- **Systemschrift hinzufügen**: eine bereits auf deinem Computer installierte Schrift verwenden;
- **Empfohlene Schriften**: einige gängige chinesische / japanische Schriften, per Tipp heruntergeladen.

Für jede Schrift kannst du ihre „Schriftartrollen“ ankreuzen – „Romantext-Schrift“, „Wörterbuch-Schrift“, „Video Subtitle Font“ und so weiter sind voneinander unabhängig. Ziehe Schriften, um ihre Priorität festzulegen: Die obersten werden zuerst verwendet, spätere füllen nur fehlende Zeichen auf. Standard ist „Standard (Buch-/Systemschrift)“: Es wird nichts erzwungen, die in der EPUB deklarierten Schriften kommen zum Einsatz, und ohne solche die Systemschrift.

Die Schriftkette hängt auch von der **Inhaltssprache** ab: Dasselbe Kanji hat im Japanischen, im vereinfachten und im traditionellen Chinesisch unterschiedliche Standardglyphen, und Fushi wählt Schriften nach der Sprache des Buchs. Deklariert die EPUB ihre Sprache, wird diese automatisch verwendet; ist sie falsch oder fehlt sie, halte das Buch unter Bücher gedrückt und wähle „Inhaltssprache“, um sie von Hand zu setzen. Der globale Standard steht unter **Einstellungen → Allgemein → Standard-Inhaltssprache**.

**Schriftgröße**: 8–128, Standard 22. Auf dem Handy sind 18–24 meist angenehm; Tablets und Computer vertragen mehr. **Schriftstärke**: 100–900, Standard 400 (normal); nimm 500–600, wenn der Bildschirm blass wirkt oder die Schrift zu dünn ist.

## Zeilenhöhe, Absätze und Ränder

- **Zeilenhöhe**: 1–3×, Standard 1,65. Bei vertikalem Text ist das der Abstand zwischen den Spalten; mit Furigana quetscht eine zu kleine Zeilenhöhe die Lesungen, daher empfehlen wir, nicht unter 1,6 zu gehen.
- **Absatzabstand**: zusätzlicher Abstand zwischen Absätzen, 0–3 em, Standard 0.
- **Absatzeinzug**: um wie viele Zeichen jeder Absatz eingerückt wird, Standard 0 (der Einzug des Buchs wird übernommen).
- **Blocksatz**: richtet jede Zeile an beiden Rändern aus (oben und unten bei vertikalem Text).
- **Oberer / unterer / linker / rechter Rand**: als Prozentsatz des Bildschirms, Standard links und rechts 2 % sowie oben und unten 0. Verringere sie, um auf dem Handy mehr Text unterzubringen, erhöhe sie für mehr Weißraum auf dem Tablet.
- **Seitenansicht** (unter **Layout → Häufig verwendet**): nur im seitenweisen Modus, mit „Einzelseite“, „Doppelseite“ und „Automatisch“; der Standard „Automatisch“ setzt zwei Seiten nebeneinander auf aufgeklappten Foldables und in breiten Querformat-Fenstern.

## Furigana (Ruby-Lesungen)

Wie die kleinen Lesungen über den Kanji in japanischen Büchern angezeigt werden, stellst du unter **Reader-Einstellungen → Design & Schrift → Furigana ausblenden** ein (auch unter **Einstellungen → Lesen → Modus & Ausrichtung**), mit vier Optionen:

- **Aus** (Standard): Nichts wird ausgeblendet, Furigana werden unverändert angezeigt;
- **Umschalten**: Furigana sind standardmäßig ausgeblendet, behalten aber ihren Platz (der Zeilenabstand springt nicht); ein Tipp auf ein Wort blendet nur dessen Lesung ein, und dieser Tipp löst keine Suche aus – gut, um die Lesung erst zu raten und dann nachzusehen;
- **Ausgeblendet**: Furigana werden gar nicht angezeigt;
- **Gedimmt**: wie üblich angezeigt, aber abgeblendet, damit sie nicht mit dem Text konkurrieren; funktioniert in hellen und dunklen Designs.

Es gibt außerdem die Tastenkombination „Furigana umschalten“ (standardmäßig auf das Drücken des rechten Sticks, R3, am Gamepad gelegt; es gibt keine Standardtaste auf der Tastatur, aber du kannst eine zuweisen – siehe [Tastenkürzel und Gamepad](/faq/shortcuts-gamepad.de)): Bei „Umschalten“ blendet sie alle Lesungen der Seite auf einmal ein bzw. wieder aus, bei „Gedimmt“ stellt sie vorübergehend die volle Helligkeit her; bei „Aus“ und „Ausgeblendet“ hat sie keine Wirkung. Das Nachschlagen hängt nicht von Furigana ab – auch bei ausgeblendeten Lesungen liefert ein Tipp auf ein Wort dessen Lesung.

## Designs, Buchstile und Illustrationen

- **Lesepapier**: Auf der Seite **Design & Schrift** (oder unter **Einstellungen → Erscheinungsbild**) gibt es zwei Zeilen, „Helles Lesepapier“ und „Dunkles Lesepapier“, beide standardmäßig „Design folgen“, was die Farben vom aktuellen hellen oder dunklen Design der App übernimmt. Du kannst auch von Hand wählen – Ecru, Wasserblau oder Eye Care im hellen Modus, Grau, Dunkel oder Schwarz im dunklen Modus (Schwarz spart auf OLED-Bildschirmen mehr Strom). Wenn die App zwischen hell und dunkel wechselt, wechselt der Reader auf das passende Papier.
- **Buchstile bevorzugen**: standardmäßig an und respektiert das eigene CSS der EPUB (Überschriftenstile, besondere Layouts). Wenn die Stile des Buchs mit deinen Einstellungen kollidieren (zum Beispiel eine im Buch fest vorgegebene Schriftgröße), schalte die Option aus, damit deine Einstellungen gewinnen. Immer noch nicht zufrieden? Halte das Buch unter Bücher gedrückt und wähle „Buch-CSS bearbeiten“, um das Stylesheet dieses Buchs direkt zu bearbeiten; wenn du etwas kaputt machst, stellt „Alle zurücksetzen“ es wieder her.
- **Bilder unscharf (Spoiler-Schutz)**: Illustrationen werden unscharf angezeigt, bis du zum Aufdecken tippst, sodass Farbtafeln beim Umblättern nichts verraten.
- **Illustrationsseiten in Text einfügen**: standardmäßig an; separate Kapitel, die nur ein Bild enthalten, werden in den benachbarten Text eingefügt und fortlaufend angezeigt, statt eine eigene Seite zu belegen.

## Häufige Situationen

- **Schrift geändert, aber nichts passiert**: Prüfe zuerst, ob „Buchstile bevorzugen“ an ist und ob das CSS des Buchs eine Schrift fest vorgibt; prüfe dann, ob die Schrift in der Schriftbibliothek als „Romantext-Schrift“ angekreuzt ist und weit oben steht.
- **Ziffern im vertikalen Text liegen auf der Seite und sehen merkwürdig aus**: Setze „Textausrichtung“ auf „Aufrecht“.
- **Furigana überlappen die vorherige Zeile**: Erhöhe die Zeilenhöhe.
- **Kanji im japanischen Text sehen wie vereinfachte chinesische Glyphen aus**: Die Inhaltssprache des Buchs wurde falsch erkannt; halte das Buch gedrückt, wähle „Inhaltssprache“ und stelle sie auf Japanisch.

Für den Rest des Readers (Antippen zum Nachschlagen, Karten erstellen, Fortschritt) siehe [Wie lese ich EPUB-Light-Novels in Fushi?](/faq/epub-reader.de); du hast Fushi noch nicht? Dann geh zur [Download-Seite](/de/download).
