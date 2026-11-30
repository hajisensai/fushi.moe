---
title: "Was ist mokuro, und wie liest Fushi Manga im .mokuro-Format?"
description: "mokuro ist ein quelloffenes OCR-Werkzeug für japanische Manga, das .mokuro-Dateien mit den Textfeldern und ihrem Text erzeugt. Fushi importiert .mokuro samt Seitenbildern direkt, sodass du per Tippen nachschlagen und Anki-Karten erstellen kannst, und speichert die Ergebnisse der eigenen Manga-OCR im selben Format. Auf dem Desktop kann es dein installiertes mokuro aufrufen, und außerhalb von iOS bietet ein integrierter Mokuro-Katalog Bände, die bereits mit OCR geliefert werden."
category: "Manga"
order: 72
date: 2026-10-12
lang: de
---

Wenn du in einer Community für Japanischlernende schon einmal nach „Wie schlage ich Wörter in Manga nach?“ gesucht hast, bist du wahrscheinlich auf mokuro gestoßen. Dieser Artikel erklärt, was es ist, was eine `.mokuro`-Datei enthält und welche drei mokuro-bezogenen Dinge es in Fushi gibt: vorhandene `.mokuro`-Dateien importieren, dein eigenes mokuro-Kommandozeilenwerkzeug aufrufen und den integrierten Mokuro-Katalog durchsuchen.

## Was ist mokuro?

[mokuro](https://github.com/kha-white/mokuro) ist ein quelloffenes Kommandozeilenwerkzeug: Du gibst ihm einen Ordner mit Manga-Seitenbildern, und es erkennt auf deinem Computer Seite für Seite die Sprechblasen, liest das darin stehende Japanisch aus und schreibt die Ergebnisse heraus. Öffnest du sie im zugehörigen Reader im Browser, kannst du Text auf den Manga-Seiten markieren und mit einem Browser-Wörterbuch wie Yomitan nachschlagen.

Es beseitigt die Hürde „Manga sind nur Bilder, den Text kann man nicht markieren“. Der Preis: Du musst auf einem Computer eine Python-Umgebung und Modelle installieren, die Erkennung über jeden ganzen Band laufen lassen, und Erkennung, Nachschlagen und Kartenerstellung verteilen sich auf getrennte Werkzeuge.

Neuere mokuro-Versionen (ab v0.2) schreiben die Ergebnisse eines Bandes in eine einzige `.mokuro`-Datei, die im Kern JSON ist: die Größe jeder Seite, die Position jedes Textfeldes, ob es vertikal ist, und der Text jeder Zeile im Feld. Die Seitenbilder selbst sind nicht darin enthalten – sie liegen meist in einem Ordner mit demselben Namen wie die `.mokuro`-Datei, und erst beides zusammen ergibt einen vollständigen Band.

## Wie liest Fushi .mokuro?

Der Manga-Reader von Fushi verwendet intern das Datenformat von mokuro: Ob der Text von mokuro oder von Fushis eigener Manga-OCR erkannt wurde, die Ergebnisse landen in derselben Struktur, und der Reader legt damit eine unsichtbare Textebene über die Seite – **tippe auf den Text, um nachzuschlagen**, tippe auf das Plus, um eine Karte zu erstellen (die Karte enthält den ganzen Satz aus dieser Blase und das Seitenbild; siehe [Lokale Manga importieren](/faq/manga-local.de)).

So importierst du einen vorhandenen mokuro-Band: untere Leiste **Manga** → **Importieren** → **Manga importieren**, dann eine dieser Möglichkeiten:

- **Die `.mokuro`-Datei wählen**: Fushi sucht die Seitenbilder neben der Datei anhand der in der `.mokuro` gespeicherten Pfade.
- **Den Ordner wählen, der die `.mokuro` und ihren Seitenbilder-Ordner enthält**: Enthält der Ordner genau eine `.mokuro`, wird er als dieser Band samt OCR importiert – er wird nicht mit einem einfachen Bilderordner verwechselt, sodass der Text nicht verloren geht.
- **Einen Ordner mit mehreren Bänden wählen**: Enthält er direkt mehrere `.mokuro`-Dateien, wird er stapelweise importiert, ein Buch pro Band, jeweils mit eigener OCR.
- **CBZ / ZIP plus eine gleichnamige `.mokuro`**: Eine `book.cbz` mit einer `book.mokuro` daneben wird ebenfalls erkannt.

**Hinweis für iOS**: Wählst du unter iOS eine einzelne `.mokuro`-Datei, können die Seitenbilder daneben nicht mitgenommen werden (das System gibt nur Zugriff auf diese eine Datei). Wähle den ganzen Bandordner (die .mokuro und ihren Seitenbilder-Ordner) oder packe den Band in eine .zip / .cbz und importiere diese.

Passen die Seitenbilder nicht, importiert Fushi keinen Band ohne Text oder mit fehlenden Seiten stillschweigend, sondern meldet genau, welche Seite kein Bild hat, damit du die Ordnerstruktur prüfen kannst. Startest du nach dem Import die Erkennung für einen solchen Band, weist der OCR-Assistent darauf hin, dass jede Seite bereits OCR-Daten hat und ein erneuter Lauf unnötig ist (ein erneuter Lauf überschreibt die vorhandenen Daten).

## Für den Text brauchst du mokuro nicht: Fushis integrierte Manga-OCR

Viele nehmen an, Manga müsse erst mit mokuro verarbeitet werden, bevor Fushi sie lesen kann. Das stimmt nicht. Fushi hat eine eigene **Manga-OCR**: Lade unter **Einstellungen → Manga-OCR** ein lokales Modell herunter, dann kann jedes importierte CBZ / ZIP / PDF / jeder Bilderordner direkt im Reader erkannt werden, und die Ergebnisse werden im mokuro-Format gespeichert, sodass beim nächsten Mal nichts neu laufen muss. Die Erkennung läuft auf dem Gerät, das lokale Standardmodell läuft auf allen fünf Plattformen, und wenn ein Handy zu langsam ist, kannst du die Erkennung an einen gekoppelten Fushi-Interconnect-Server abgeben (siehe [Fushi Interconnect](/faq/interconnect.de)). Die Unterschiede zwischen den Engines und wie du sie abstimmst, stehen in [Die Manga-OCR erkennt den Text falsch – was kann ich tun?](/faq/manga-ocr-tips.de).

Innerhalb von Fushi ist mokuro also eher eine „optionale externe Engine“ und eine „Quelle fertiger Daten“: Eine Manga-Bibliothek, die du früher mit mokuro verarbeitet hast, lässt sich unverändert übernehmen und funktioniert weiter.

So wählst du zwischen beiden:

- **Du liest nur auf Handy oder Tablet**: Fushis integrierte Erkennung genügt – kein Computer nötig, und du musst auch keinen ganzen Band vorab fertig verarbeiten: „Beim Öffnen“ beginnt die Erkennung auf der Seite, die du gerade ansiehst, sodass der Text beim Lesen erscheint.
- **Du hast schon eine ganze Bibliothek mit mokuro verarbeitet**: Importiere die `.mokuro`-Dateien direkt; Hunderte Bände müssen nicht erneut erkannt werden.
- **Du bevorzugst eine bestimmte Erkennung**: Auf dem Desktop kannst du zwischen den integrierten Modellen und externem mokuro wechseln und vergleichen; erkennst du einen Band neu, ersetzt das Ergebnis der neuen Engine das alte.
- **Du willst nicht immer wieder erkennen lassen**: Egal welche Engine, die Ergebnisse werden in den eigenen Daten des Manga (im mokuro-Format) gespeichert, er öffnet sich also fortan mit Text und läuft nur erneut, wenn du „OCR für diesen Band neu ausführen…“ wählst.

## Dein installiertes mokuro aus Fushi aufrufen (nur Desktop)

Wenn du mokuro schon auf deinem Computer installiert hast und die Ergebnisse magst, kann Fushi es direkt aufrufen:

1. Trage unter **Einstellungen → Manga-OCR** in der Gruppe „Externe Werkzeuge“ den **Externen Mokuro-CLI-Pfad** ein; lässt du ihn leer, wird automatisch gesucht (zuerst die Umgebungsvariable `FUSHI_MOKURO`, dann `mokuro` im PATH).
2. Tippe auf **Erkennen** – erscheint „Erkannt: `<version>`“, wurde es gefunden.
3. Setze **Standard-OCR-Engine** auf **Externes Mokuro** („Ruft eine selbst installierte Mokuro-Befehlszeile auf. Nur Desktop.“).

Wenn du danach den OCR-Importassistenten oder im Reader „Diesen Band erkennen“ verwendest, führt Fushi mokuro über den Bilderordner aus und importiert die entstandene `.mokuro`. Die häufigen Fehler haben jeweils eine klare Meldung – mokuro-Programm nicht gefunden, mokuro hat lange nichts ausgegeben und wurde beendet, mokuro wurde mit einem Code ungleich null beendet, mokuro ist fertig, aber es wurde keine .mokuro-Ausgabe gefunden –, prüfe dann den Pfad und ob mokuro selbst auf der Kommandozeile läuft.

## Der integrierte Mokuro-Katalog: Bände mit vorhandener OCR herunterladen

Unter den Manga-Quellen gibt es einen **Integrierten Mokuro-Katalog** (standardmäßig der Katalog auf mokuro.moe) mit von der Community aufbereiteten Manga, die bereits `.mokuro`-OCR-Daten mitbringen:

1. **Durchsuchen → Quellen** (der Reiter „Quellen“ der Manga-Bibliothek funktioniert genauso), wähle „Manga“ und öffne den **Integrierten Mokuro-Katalog**.
2. Finde einen Titel mit „Serie suchen“, hake die gewünschten Bände an und tippe auf **Ausgewählte herunterladen**.
3. Jeder Band durchläuft drei Phasen – OCR-Daten herunterladen, Band-Archiv herunterladen, entpacken –, große Archive werden nach Unterbrechungen fortgesetzt, und vorübergehende Serverfehler werden automatisch wiederholt; den Fortschritt siehst du unter „Manga-Katalog-Downloads“ in der Download-Warteschlange, fertige Bände erscheinen als „Importiert“.

Nach dem Download kannst du sofort lesen und tippen – ohne Erkennungsschritt. Dieser Eintrag steht in derselben Liste wie die von Erweiterungen bereitgestellten Manga-Quellen; schaltest du den Schalter links davon aus, verschwindet er aus „Durchsuchen“. Die Adresse der Katalogseite kannst du unter **Einstellungen → Manga** in der Gruppe „Online-Katalog“ ändern („Online-Katalog-URL“; leer bedeutet die Standardseite).

**Plattformgrenzen**: Der integrierte Mokuro-Katalog zählt als Online-Manga-Quelle, daher **gibt es ihn in der iOS-Version wegen der App-Store-Regeln nicht** (genau wie Mihon-Erweiterungsquellen); verfügbar ist er unter Android, Windows, macOS und Linux. iOS-Nutzer können weiterhin `.mokuro`-Dateien samt Seitenbildern auf einem Computer vorbereiten, als CBZ / ZIP packen und auf dem iPhone / iPad importieren, siehe [Was fehlt in der iOS-Version?](/faq/ios-limits.de).

Weitere Online-Manga-Quellen findest du unter [Was sind Mihon- / Aniyomi-Erweiterungen?](/faq/mihon.de) und [Manga online lesen](/faq/manga-online.de).
