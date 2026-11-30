---
title: "Wie binde ich ein Galgame in Fushi ein, um Wörter nachzuschlagen und Karten zu erstellen (Windows)?"
description: "Ziehe unter Windows die exe des Spiels in die Spielebibliothek und drücke „Starten und aufnehmen“: Fushi hakt sich in das Spiel ein, holt die Dialoge heraus und zeigt sie in einem schwebenden Fenster an. Tippe auf Zeichen zum Nachschlagen, tippe auf das Plus zum Erstellen einer Karte – die Karte enthält automatisch die Sprachausgabe dieser Zeile und einen Screenshot. Spiele, die der Hook nicht erreicht, können den OCR-Modus nutzen, der die Dialoge vom Bildschirm abliest. Außerdem kann Fushi die Locale automatisch umschalten und die Fenster alter Spiele mit Magpie hochskalieren; experimentell lassen sich Spiele auch auf dein Smartphone oder andere Geräte streamen, um dort zu spielen und nachzuschlagen."
category: "Spiele"
order: 86
date: 2026-11-30
lang: de
---

Galgames sind nahezu perfektes Immersionsmaterial: Ton, Bild und Text, wobei der Text Zeile für Zeile geliefert wird. Früher musste man dafür Textractor + Yomitan + ShareX / GSM aneinanderketten; Fushi fasst diese Kette in einem Modul zusammen (**nur Windows**).

## Schritt 1: Das Spiel hinzufügen

Untere Leiste **Spiel** → **Spiel hinzufügen**, wähle die exe des Spiels aus – oder ziehe die exe direkt in die Spielebibliothek. Hinzugefügte Spiele bekommen automatisch ein Cover (aus dem Spielordner oder dem Programmsymbol), und mit **Metadaten abrufen** kannst du Handlung und Cover von VNDB, Bangumi oder DLsite laden oder den Link zu einer Werkseite einer dieser Seiten einfügen, um genau den richtigen Eintrag zu wählen (siehe [Scraping](/faq/scraping.de)).

## Schritt 2: Starten und aufnehmen

Drücke **Starten und aufnehmen**: Fushi startet das Spiel, injiziert seine Hook-Komponente und beginnt, Dialoge zu sammeln. Läuft das Spiel bereits, nutze **Anhängen und aufnehmen**.

Beim Start erledigt Fushi nebenbei zwei Dinge:

- **Japanische Locale**: Fushi beurteilt, ob das Spiel einen Locale-Wechsel braucht (Shift-JIS-Hinweise im Ordner / in der ausführbaren Datei), und startet es dann über den integrierten Locale Emulator in einer japanischen Locale – nur bei 32-Bit-Spielen. Kaputte Zeichen oder Skriptfehler? Stelle in den Einstellungen des Spiels „Japanische Locale“ von „Automatisch“ auf „Immer aktiv“ oder „Aus“. Chinesisch- / englischsprachig gepatchte Versionen müssen auf „Aus“ stehen, sonst stürzt das Spiel beim Start ab.
- **Fenster-Hochskalierung**: Alte Spiele haben eine niedrige native Auflösung. Stelle in den Einstellungen des Spiels „Spielfenster-Hochskalierung“ auf **Automatisch**, dann skaliert Fushi das Fenster mit dem mitgelieferten Magpie auf Vollbild (läuft auf deinem Rechner bereits Magpie, wird dieses verwendet; wenn nur dein eigenes Magpie genutzt werden soll, wähle „Nur installiert“). Greift es nicht automatisch, drücke **Win+Shift+A**. Es nutzt die GPU und wird pro Spiel eingestellt.

## Schritt 3: Den Dialog-Thread auswählen

Die meisten Engines liefern beim ersten Kontakt mehrere **Text-Threads** (Dialog, Charakternamen, Systemmeldungen, Zeichen-für-Zeichen-Wiederholungsartefakte …); wähle im Sitzungsfenster den **sauberen Dialog-Thread**, dann beginnt die Aufnahme richtig. Der mit „N lines with audio“ markierte ist in der Regel der Dialog; ignoriere die mit „artifact“ markierten.

Für Spiele, die die Engine nicht erkennt (injiziert, aber vor dem Timeout kein Text), kannst du einen **Spezialcode** einfügen (ein H-Code im Textractor-Stil wie `/HQN4@4CE90:game.exe`, meist in der Community zu finden; er wird an diese exe gebunden und beim nächsten Mal wiederverwendet). Auch kein Code? Dann wird die Engine noch nicht unterstützt – warte auf ein Update oder nutze den OCR-Modus unten.

## Schritt 4: Im schwebenden Fenster lesen, nachschlagen und Karten erstellen

Der Dialog erscheint im **Dialog-Overlay**, das über dem Spielfenster schwebt:

- **Tippe auf ein Zeichen zum Nachschlagen** – dasselbe Popup wie im Reader;
- **Plus zum Erstellen einer Karte**: Die Karte enthält die Zeile, **ihre Sprachausgabe** und einen Screenshot aus diesem Moment und landet direkt in der Fushi-Wiederholung (oder in Anki, falls du Anki nutzt);
- Overlay-Schaltflächen: neuen Zeilen folgen / Position sperren / im Vordergrund halten / Klicks zum Spiel durchlassen / Hintergrund umschalten (transparent, im Stil von Desktop-Lyrics) / Sprachausgabe dieser Zeile wiederholen / Sprachausgabe neu aufnehmen (verpasst? Spiele die Zeile im Spiel noch einmal ab) / die **Aufnahme-Werkbank** öffnen (alle Zeilen dieser Sitzung durchsehen und daraus Karten erstellen);
- Schrift, Größe, Farbe, Umriss und Hintergrunddeckkraft findest du in den Gruppen „Galgame-Untertitel-Overlay“ unter **Einstellungen → Spiel**;
- Um die aktuelle Zeile per Sprachsynthese vorlesen zu lassen (praktisch bei nicht vertonten Zeilen), lege das globale Tastenkürzel „Galgame: Aktuelle Zeile vorlesen“ fest; es funktioniert, während das Spiel im Vordergrund ist (unter **Einstellungen → Tastenkürzel → Global (app-extern)**).

Einen Schritt weiter geht das **Nachschlagen im Spiel**: Das Overlay entfällt, und du tippst direkt im Spielbild auf Zeichen. Das ist noch **experimentell und bei keiner Engine verifiziert**: Für KiriKiri (krkr), SiglusEngine und andere gibt es eine Implementierung, CMVS unterstützt das Nachschlagen bei gehaltener Umschalttaste, und den tatsächlichen Stand je Engine findest du unter [Welche Engines unterstützt der Galgame-Text-Hook von Fushi?](/faq/galgame-engines.de). Manche Spiele brauchen eine einmalige Kalibrierung des Textbereichs (im Spiel auf drei Testzeichen tippen), und ein bloßer Linksklick kann auch den Dialog weiterschalten oder eine Auswahl auslösen – sei dir dieses Risikos bewusst, bevor du es nutzt. Der Abschnitt „Nachschlagen im Spiel“ im Sitzungsfenster zeigt den Status für die aktuelle Engine.

## Spiele, die der Hook nicht erreicht: OCR-Modus

Online-Spiele, Spiele im Emulator und Spiele, deren Engine nicht unterstützt wird und für die es keinen Spezialcode gibt, können den **OCR-Modus** nutzen (seit 3.4.0): Statt sich in das Spiel einzuklinken, erkennt Fushi laufend einen festen Dialogbereich auf dem Bildschirm. Wähle in der Aufnahme-Werkbank **Zeilen per OCR lesen** und ziehe einen Rahmen über das Dialogfenster (du kannst ihn später anpassen); die Zeilen kommen weiterhin im Overlay an, wo du zum Nachschlagen und Erstellen von Karten tippen kannst. Werden umrandete oder kontrastarme Schriften falsch gelesen, aktiviere „Text binarisieren“ – das wird pro Spiel gespeichert.

## Woher die Sprachausgabe stammt

Das Satz-Audio auf Karten stammt zuerst aus der eigenen Sprachausgabe des Spiels (seinen Ressourcendateien oder dem Wiedergabepuffer der Engine – sauber, ohne BGM); nur wenn beides nicht klappt, wird auf die Aufnahme des Systemmixes zurückgegriffen. Zeilen ohne Sprachausgabe werden wie gewohnt als Karte erstellt, nur ohne Audio.

## PC-Spiele auf dem Smartphone spielen

**Spiele-Streaming** (experimentell): Spiel und Hook bleiben auf dem Windows-PC; Bild und Ton werden zusammen mit dem Dialog auf ein anderes Gerät gestreamt (Android, iOS / iPadOS, macOS, Linux oder einen anderen Windows-PC). Den Dialog kannst du dort antippen, um nachzuschlagen (mit den Wörterbüchern des PCs) und Karten zu erstellen (der PC erzeugt die Karte und legt sie in seiner Fushi-Wiederholung oder in Anki ab), während Touch- und Gamepad-Eingaben ans Spiel zurückgehen.

1. Koppele die beiden zuerst über [Fushi Interconnect](/faq/interconnect.de), im selben lokalen Netzwerk;
2. starte am PC wie gewohnt „Starten und aufnehmen“ und drücke im Aufnahme-Arbeitsbereich **Streaming starten**;
3. öffne auf dem empfangenden Gerät **Spiel** (auf allen Plattformen außer Windows ist das der Streaming-Client; unter Windows ist es der Stream-Bereich der Spielseite): Dort werden die Spielebibliothek jedes Hosts und die laufenden Streams aufgelistet – tippe auf **Beitreten**. Hat der PC „Remote-Start erlauben“ aktiviert, kannst du ein Spiel auch aus der Bibliotheksansicht auf dem Smartphone starten und sofort streamen.

Auflösung, Bildrate, Bitrate, Codec und Gamepad-Tasten lassen sich in den Stream-Einstellungen anpassen; Touch, Maus und Gamepad funktionieren alle. Die vollständigen Schritte zum Koppeln und zur Feinabstimmung von Qualität und Eingabe findest du unter [Kann ich die Galgames auf meinem PC auf dem Smartphone oder iPad spielen?](/faq/game-streaming.de).

## Status

Der Abschnitt **Statusbericht** im Sitzungsfenster zeigt auf einen Blick, welches Glied fehlt: Spielprozess / Spielfenster / Textquelle / Audioquelle / Hook-Helfer / Fenster-Hochskalierung / Anki-Ausgabe. Wo etwas rot ist, öffne es für den Grund.

## Häufige Situationen

- **Injektion blockiert / Komponente reagiert nicht**: Setze Fushi und das Spiel auf die Whitelist deines Virenschutzes und prüfe die Quarantäne.
- **Das Spiel läuft mit höheren Rechten**: Starte Fushi als Administrator und starte dann das Spiel.
- **Bit-Breite oder Version passt nicht**: Beende das Spiel vollständig und starte es neu; hilft das nicht, führe den Fushi-Installer erneut aus (beim letzten Update war das Spiel geöffnet, sodass die Komponentendatei nicht ersetzt werden konnte).
- **Injiziert, aber kein Text**: Die Engine wird noch nicht unterstützt – versuche einen Spezialcode (Schritt 3), wechsle sonst in den OCR-Modus oder warte auf Unterstützung.
- **Kaputte Zeichen**: Stelle die japanische Locale auf „Immer aktiv“; 64-Bit-Spiele lassen sich nicht umschalten – installiere eine systemweite japanische Locale.
- **Eine frühere Aufnahmesitzung hängt noch**: Starte das Spiel einmal neu.
- **„Fenster noch nicht gefunden, Screenshot nicht möglich“**: Normal; sobald das Fenster erscheint, wird es gebunden.
