---
title: "Die Manga-OCR von Fushi erkennt Text falsch oder übersieht ihn – was kann ich tun? Wie funktionieren vertikaler/horizontaler Text, Modelle und Engines?"
description: "Wenn die Manga-OCR ungenau ist, finde zuerst heraus, um welche Art von Problem es sich handelt: Fushi sortiert vertikalen und horizontalen Text automatisch pro Textfeld. Wechsle das lokale Modell (Manga-CTC, Charspot und mehr, oder importiere ein eigenes PaddleOCR-Modell) oder die Engine (lokal / Gerät / Google Lens / externes mokuro / Interconnect-Server), lass unsichere Texte per „KI-Erkennung“ neu lesen und führe dann die OCR für den Band erneut aus."
category: "Manga"
order: 73
date: 2026-11-30
lang: de
---

Manga-OCR errät Text aus Bildern: unregelmäßige Sprechblasen, gemischter vertikaler und horizontaler Text, daneben gequetschte Furigana, Handschrift und Soundeffekte auf der ganzen Seite – keine Texterkennung liegt jemals zu 100 % richtig. Dieser Artikel zeigt, was du in Fushi einstellen kannst, wenn die Erkennung danebenliegt, und nennt nur Optionen, die es in der App tatsächlich gibt. Wenn du Manga-OCR noch nie benutzt hast, beginne mit [Lokale Manga importieren](/faq/manga-local.de) oder [Manga online lesen](/faq/manga-online.de).

## Zuerst: Übersehen oder falsch gelesen?

Öffne im Reader **Reader-Einstellungen → OCR** (die Symbolleiste hat eine gleichnamige Schaltfläche) und aktiviere **Erkannte Textbereiche anzeigen**. Jedes erkannte Textfeld bekommt einen Umriss:

- **Kein Rahmen über einer Sprechblase**: Der Text wurde nicht erkannt (übersehenes Feld). Das passiert oft bei sehr kleinem Text, Text am Seitenrand und stark stilisierten Titelschriften.
- **Ein Rahmen, aber die Suche zeigt das falsche Wort**: Der Text wurde erkannt, aber die Zeichen wurden falsch gelesen.
- **Ein Rahmen mit dem richtigen Text, aber Tippen trifft nicht**: Du tippst vermutlich außerhalb des Rahmens, oder du versuchst am Desktop, per Überfahren nachzuschlagen, ohne Shift zu halten (oder aktiviere „OCR-Text beim Überfahren nachschlagen“).

Hat eine ganze Seite keine Rahmen, wurde sie schlicht noch nicht erkannt. Steht „OCR-Auslöser“ auf **Manuell**, drücke in der Symbolleiste **Diesen Band erkennen**; bei **Beim Öffnen** läuft die Erkennung ab der aktuellen Seite im Hintergrund, der Fortschritt erscheint oben rechts.

## Muss ich zwischen vertikalem und horizontalem Text umschalten?

Nein – und einen solchen Schalter gibt es auch nicht. Fushi entscheidet die Richtung **für jedes Textfeld** automatisch:

- Ein Feld, das höher als breit ist (die typische vertikale Sprechblase), geht als Ganzes an die Haupterkennung.
- Ein Feld, das mindestens so breit wie hoch ist (horizontale Absätze wie Klappentexte, Figurenvorstellungen, Autorenkommentare), wird zuerst in Zeilen zerlegt, jede Zeile wird einzeln erkannt, und Furigana werden herausgefiltert.
- Eine breite Blase, die eigentlich aus zwei oder drei Spalten vertikalen Dialogs besteht, wird per Abstimmung über die erkannten Zeilen entschieden: Gewinnen die vertikalen Zeilen, wird sie trotzdem als Ganzes als vertikaler Text erkannt, statt zerstückelt zu werden.

Probleme wie „ein horizontaler Absatz kommt als Kauderwelsch heraus“ oder „eine vertikale Zeile wird in der Mitte durchgeschnitten“ löst man daher meist durch den Wechsel der Texterkennung, nicht durch die Suche nach einer Richtungseinstellung.

## Lokale Modelle wechseln: Manga-CTC, Charspot und andere

**Einstellungen → Manga → Manga-OCR** (dieselbe Seite wie **Einstellungen → Modelle → OCR**) bietet unter „Lokales OCR-Modell“ Folgendes:

- **Manga-CTC (schnell)**: das Standardmodell. Ein auf Manga abgestimmtes PP-OCRv6-Modell (in 3.4.0 auf Kellenok v0.3 aktualisiert), das jede Textspalte einzeln liest; kleiner Download, schnell und **auch auf furigana-lastigen Seiten genau**.
- **Charspot small (Japanisch, genau)**: liest einen ganzen Block auf einmal und ist bei japanischen Manga deutlich genauer als das Standardmodell, aber etwa ein Drittel langsamer und schwächer bei horizontalem Text und sehr langen Blöcken.
- **Charspot nano (Japanisch, am schnellsten)**: ein Mini-Charspot-small – 7 MB Download, etwa viermal schneller, etwas weniger genau.
- **NAR small (Japanisch, großer Download)**: ungefähr so genau wie Charspot small, aber langsamer und mit 213 MB Download; das Antippen von Wörtern ist weniger präzise als bei den anderen Modellen.
- **PP-OCRv6 medium (Chinesisch)** und **PP-OCRv5 Koreanisch**: für chinesische und koreanische Manga; bei japanischen Manga schlechter als der Standard.
- **Eigenes Modell**: „Modell hinzufügen…“ importiert ein heruntergeladenes ONNX-PaddleOCR-Texterkennungsmodell samt Wörterbuch (.yml oder .txt); Fushi prüft zuerst, ob beide zusammenpassen.

Die Charspot- und NAR-Modelle stehen unter einer nichtkommerziellen Lizenz (CC BY-NC-SA 4.0). Wenn immer wieder Furigana in den Text rutschen, aktiviere **Furigana ignorieren** (wirkt nur bei PaddleOCR-basierten Modellen wie Manga-CTC; Charspot überspringt Furigana von selbst). Ein Wechsel gilt für neu gestartete OCR-Aufgaben.

Derselbe Band kann mit verschiedenen Modellen unterschiedlich ausfallen, es lohnt sich also, mehrere auszuprobieren. Bereits erkannte Bände werden nach einem Modellwechsel nicht automatisch neu verarbeitet; nutze im Reader **OCR für diesen Band neu ausführen…**, um sie mit dem neuen Modell zu wiederholen.

Wenn sich ein Modell nicht herunterladen lässt, gibt es **Lokales Modell importieren**: „Download-Links kopieren“ drücken, die Dateien selbst im Browser herunterladen (oder zu einem ZIP packen) und dann mit „Dateien wählen“ / „Ordner wählen“ importieren; eine Datei mit falscher Größe wird ausdrücklich mit erwarteter und tatsächlicher Größe gemeldet. Nicht benötigte Modelle lassen sich mit **Modelle löschen** entfernen, um Speicher freizugeben.

## Engines wechseln: Vor- und Nachteile

**Standard-OCR-Engine** bestimmt, wer die Erkennung übernimmt:

- **Lokales ONNX** (angezeigt als „Lokal · Modellname“): die Werkseinstellung. Vollständig offline, mit dem oben gewählten lokalen Modell – das Arbeitspferd für vertikale Manga.
- **Automatisch (lädt nie zu Lens hoch)**: bevorzugt eine bereits eingerichtete Offline-Engine und lädt von sich aus nie zu Lens hoch.
- **Geräte-OCR**: die im System eingebaute Texterkennung (ML Kit unter Android, Apple Vision unter iOS / macOS, die System-OCR unter Windows). Kein Download, vollständig offline, nichts wird hochgeladen – aber bei vertikalen Sprechblasen und Handschrift spürbar schwächer als das lokale Modell, also eher ein Ersatz. Unter Android hängt sie von den Google-Play-Diensten ab und funktioniert nicht, wenn diese fehlen oder deaktiviert sind.
- **Google Lens**: braucht Internet und lädt verkleinerte Seitenbilder zu Google hoch; vor der Erkennung fragt Fushi nach deiner Zustimmung, und ohne sie wird nichts hochgeladen. Schnell und ohne Download, aber die Qualität liegt unter dem lokalen Modell, und es ist keine offizielle öffentliche API, kann also jederzeit ausfallen. Es gibt eine Einstellung „Erkennungssprache“.
- **Externes Mokuro**: führt dein selbst installiertes mokuro über die Kommandozeile aus, nur am Desktop, siehe [Was ist mokuro?](/faq/mokuro.de).
- **Fushi-Interconnect-Server**: Ist ein [Fushi Interconnect](/faq/interconnect.de)-Host eingerichtet, übernimmt der gekoppelte Server die Arbeit, und dieses Gerät lädt gar kein Modell herunter – vorausgesetzt, der Server hat das Modell geladen; andernfalls wirst du aufgefordert, es zuerst auf dem Server herunterzuladen.

Für die beste Genauigkeit nimm ein lokales Modell; ist dein Gerät der Engpass, nimm den Interconnect-Server; für einen schnellen Blick ist Geräte-OCR oder Google Lens am unkompliziertesten.

## Unsicheren Text von einem KI-Modell neu lesen lassen

Die Gruppe „KI-Verbesserung“ enthält **KI-Erkennung** mit drei Einstellungen:

- **Aus** (Standard).
- **Nur unsicherer Text**: Textfelder werden weiterhin auf dem Gerät erkannt, und nur Felder mit niedriger Konfidenz werden ausgeschnitten und an ein Vision-Modell zum erneuten Lesen geschickt. Diese Einstellung braucht ein lokales Modell, weil die anderen Engines keine Konfidenz melden.
- **Gesamter Text**: Der Text jedes Felds geht an das KI-Modell.

Die ausgeschnittenen Textfelder werden an den Anbieter hochgeladen, der unter „Einstellungen › KI“ der Manga-OCR zugewiesen ist, und dieser berechnet sie dir; ist kein Anbieter zugewiesen, wird nichts gesendet (eine Schaltfläche „KI-Einstellungen öffnen“ führt dich dorthin). Die Antwort des Modells muss lokale Prüfungen bestehen, bevor sie den Originaltext ersetzt; fällt sie durch, bleibt das Ergebnis vom Gerät. Bände, die vor dem Einschalten erkannt wurden, haben keine Konfidenzdaten, daher lässt „Nur unsicherer Text“ sie in Ruhe – erkenne einen solchen Band zuerst mit einem lokalen Modell neu.

## Geschwindigkeit, Speicher und weitere Prüfpunkte

- **OCR-Aufgaben**: **OCR-Aufgaben** in der oberen Leiste des Manga-Tabs listet laufende und wartende Erkennungen; du kannst pro Werk pausieren, fortsetzen oder abbrechen, oder „Alle pausieren“.
- **Parallele OCR-Aufgaben**: Standard ist „Automatisch (1–2 Aufgaben)“; verschiedene Bücher werden gleichzeitig erkannt, Kapitel eines Buchs der Reihe nach. Mehr Aufgaben brauchen mehr Speicher; bei aktivem „Speichersparmodus“ läuft höchstens eine Aufgabe.
- **GPU-Status**: Unter Windows steht dort „OCR-Beschleunigung: …“, und wenn die GPU nicht nutzbar ist, siehst du, worauf zurückgegriffen wurde und warum.
- **Online gelesene Kapitel**: Sie werden beim Lesen erkannt, die Ergebnisse bleiben aber nicht erhalten; für stabile Ergebnisse über den ganzen Band lade zuerst herunter und erkenne dann.
- **Scanqualität**: Niedrig aufgelöste oder stark komprimierte Seiten sind für jede Engine schwer. Gibt es eine klarere Ausgabe desselben Titels, bringt der Wechsel der Version mehr als Einstellungen; Bände mit guten OCR-Daten als `.mokuro` lassen sich auch direkt importieren.
- **Handgeschriebene Soundeffekte, Zierschriften**: eine Schwäche aller Texterkennungen, ein paar Aussetzer sind hier zu erwarten.

Der Manga-Reader hat derzeit **keine Möglichkeit, einen Bereich aufzuziehen und nur diesen zu erkennen**; Verbesserungen laufen über die obigen Schritte – Modell wechseln, Engine wechseln, KI neu lesen lassen und OCR erneut ausführen. Sobald der Text erkannt ist, folgt der übliche Ablauf aus Antippen, Nachschlagen und Kartenerstellung, siehe [Deine erste Karte](/faq/first-card.de).
