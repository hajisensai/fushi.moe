---
title: "Fushi ist installiert – wie erstelle ich beim Anime-Schauen Karten? Vom Einrichtungsassistenten bis zur ersten Karte"
description: "Folge dem Einrichtungsassistenten, installiere Wörterbücher (das empfohlene Paket) und wähle, wie du wiederholst (standardmäßig die integrierte Fushi-Wiederholung, auf Wunsch Anki). Importiere oder lade Anime in die Videobibliothek, tippe in den Untertiteln auf Wörter zum Nachschlagen und tippe neben der Definition auf das Plus, um eine Karte mit Satz, Screenshot und Originalton zu erstellen. Der Ablauf ist unter Windows, macOS, Linux, Android und iOS derselbe."
category: "Wiederholen & Karten erstellen"
order: 58
date: 2026-11-30
lang: de
---

Viele bleiben nach dem Download von Fushi an derselben Stelle hängen: Es ist installiert, aber wie hängen Wörterbücher, Wiederholung und Anime zusammen? Hier der Weg von null bis zur ersten Karte, am Beispiel Japanisch.

## Schritt 0: den Einrichtungsassistenten abschließen

Der Assistent öffnet sich beim ersten Start automatisch und richtet der Reihe nach einiges ein:

1. **Wofür möchtest du Fushi nutzen** – Haken bei Modulen entfernen, die du nicht brauchst; sie verschwinden aus der Navigationsleiste. Du lernst mit Anime? Video und Wiederholen reichen; du kannst es jederzeit ändern.
2. **Empfohlenes Paket** – japanische Vokabel-, Tonhöhenakzent- und Frequenzwörterbücher plus lokale Aussprachebibliotheken für Japanisch / Englisch, etwa 9,5 GB. Installiere es, wenn du Japanisch lernst, und spare dir die Auswahl einzelner Wörterbücher.
3. **Wie du wiederholst** – wohin die erstellten Karten gehen:
   - **Fushi-Wiederholung** (empfohlen, die erste Option): die integrierte Spaced Repetition. Kein Anki, keine Einrichtung; Karten landen direkt im Tab „Wiederholen“ und werden standardmäßig mit RWKV geplant. Siehe [Was ist die Fushi-Wiederholung?](/faq/srs.de).
   - **Wenn du lieber bei Anki bleibst**: Tippe auf „Stattdessen Anki verwenden…“, dann geht es weiter mit dem Schritt „Anki einrichten“. Auf dem Desktop installierst du Anki mit dem Add-on [AnkiConnect](https://ankiweb.net/shared/info/2055492159) und lässt Anki geöffnet; Android nutzt AnkiDroid, iOS AnkiMobile. Sobald die Verbindung steht, richtet „Lapis-Stapel erstellen“ den Stapel mit einem Tippen ein; siehe [Wie verbinde ich Fushi mit Anki?](/faq/anki.de).

Später änderst du das unter „Mining-Ziel“ in **Einstellungen → Kartenerstellung**. Assistent zwischendurch geschlossen und willst ihn wiederholen? **Einstellungen → Allgemein → Erste-Schritte-Anleitung**.

## Schritt 1: Anime in Fushi bekommen

Drei Wege:

- **Lokale Dateien**: Du hast schon Video- und Untertiteldateien? Importiere sie einfach in die Videobibliothek (funktioniert auf allen fünf Plattformen).
- **Medienserver**: Betreibst du zu Hause Jellyfin / Emby / Plex, verbinde dich und spiele von dort ab; siehe [Medienserver](/faq/media-servers.de).
- **Download in der App** (Windows, macOS, Linux, Android): Füge zuerst unter **Einstellungen → Onlinedienste → Ressourcen-Indexer** deine eigene BT-Seite oder deinen Torznab-Indexer hinzu (Fushi liefert keine BT-Seiten mit). Dann findest du den Titel unter **Durchsuchen → Entdecken**, tippst auf „Ressourcen suchen“ und lädst eine ganze Staffel auf einmal herunter; sie wird automatisch zur Bibliothek hinzugefügt und lässt sich schon während des Downloads abspielen; abonniere sie, und neue Folgen kommen von selbst. libtorrent ist eingebaut, ein separater Download-Client ist nicht nötig; siehe [Anime streamen oder herunterladen?](/faq/anime-download.de). Ist KI eingerichtet, kannst du dem [KI-Download](/faq/ai-download.de) auch einfach den Titel nennen.

## Schritt 2: Anschauen und auf jedes unbekannte Wort tippen

Untertitel sind während der Wiedergabe antippbar. Tippe auf ein Wort, und der Wörterbucheintrag erscheint; kennst du ein Wort in der Definition auch nicht? Tippe einfach weiter – Nachschlagen lässt sich verschachteln. Schließe das Popup und schau weiter – in dieser Phase keine Notizen, und was du nicht verstehst, darfst du ruhig überspringen. Immersion funktioniert nur, wenn du etwas schaust, das du wirklich magst.

## Schritt 3: Lohnt es sich zu merken? Tippe auf das Plus

Neben der Definition steht ein Plus. Ein Tippen, und die Karte ist erstellt – samt dem Ort, an dem sie entstanden ist:

- **der Satz**: die Dialogzeile, aus der das Wort stammt;
- **das Bild**: ein Screenshot oder ein Videoclip der Zeile;
- **der Ton**: diese Dialogzeile sowie die Aussprache des Wortes selbst.

Mit der Fushi-Wiederholung landen Karten im Standardstapel (Notiztyp „Fushi Card“); wenn du zu Anki gewechselt hast, verwenden sie den Notiztyp Lapis und gehen in das Anki, das du in Schritt 0 verbunden hast. Beim späteren Wiederholen siehst du kein einzelnes Wort, sondern die Szene, in der du es gesehen hast.

## Welche Wörter verdienen eine Karte?

Eine grobe, aber nützliche Regel: **nur ein unbekanntes Wort im Satz.** Ein Satz, den du gar nicht verstehst, bleibt auch als Karte nicht hängen – überspring ihn; ein Satz, in dem genau ein Wort fehlt, ist die beste Karte, weil der Kontext das meiste schon erklärt.

Weniger ist besser. Zehn Karten am Tag, während du weiterschaust, schlagen hundert an einem Tag und dann keine Lust mehr auf die Wiederholung am nächsten; siehe [Wie viele neue Karten pro Tag?](/faq/cards-per-day.de).

## Weiter

- Warum Karten Satz, Bild und Ton enthalten: [Was ist Sentence Mining?](/faq/sentence-mining.de)
- Wie Wiederholungen geplant werden und welche Ziel-Behaltensrate sinnvoll ist: [Was ist die Fushi-Wiederholung?](/faq/srs.de), [Was macht die RWKV-Planung besser?](/faq/rwkv.de)
- Wenn du Anki nutzt, was in welches Kartenfeld kommt und wie du Karten umgestaltest: [die Lapis-Vorlage](/faq/lapis-template.de)
- Der vollständige Immersionsweg (warum Immersion, Kana, Kaishi 1.5k): [Immersionsleitfaden](/de/immersion)
