---
title: "Wie unterscheidet sich Fushi von asbplayer, Language Reactor, Migaku, Yomitan und Anki? Kann ich sie zusammen nutzen?"
description: "Yomitan ist eine Browser-Erweiterung zum Nachschlagen, asbplayer und Language Reactor ergänzen vor allem Videos im Browser um Untertitel mit Nachschlagefunktion, Migaku ist ein kostenpflichtiges All-in-one-Abo, und Anki übernimmt das Wiederholen mit Spaced Repetition. Fushi ist eine kostenlose, quelloffene Standalone-App, die Anime schauen, Light Novels lesen, Manga-OCR, Galgame-Lookup, Kartenerstellung und Wiederholung (integriert oder Anki) vereint – und sich mit all diesen Tools kombinieren lässt."
category: "Über Fushi"
order: 25
date: 2026-11-30
lang: de
---

Wenn du eine Sprache durch Immersion lernst (siehe [Was ist Immersionslernen?](/de/immersion)), hast du vermutlich schon ein paar Werkzeuge im Einsatz: Yomitan im Browser, Language Reactor oder asbplayer für Netflix und Anki für deine Karten. Fushi will nicht alle davon ersetzen, sondern füllt die Lücken, die sie lassen. Diese Seite geht jedes Tool durch, erklärt den Unterschied und zeigt, wie sich alles kombinieren lässt.

Zuerst: Was ist Fushi? **Eine eigenständige App, die du installierst** (Windows, macOS, Android, iOS und Linux – siehe [Welche Plattformen werden unterstützt?](/faq/platforms.de)), keine Browser-Erweiterung. Sie vereint einen lokalen Videoplayer, einen EPUB-Reader, einen Manga-Reader, Hörbücher, Musik, einen Galgame-Text-Hook und Wörterbuch-Lookup in einem Programm und macht aus einem nachgeschlagenen Wort mit einem Tipp eine Karte – für die integrierte Fushi-Wiederholung oder für Anki. Fushi ist Open Source unter der GPLv3 und völlig kostenlos (siehe [Ist Fushi kostenlos?](/faq/free.de)).

Die folgenden Angaben zu den anderen Tools beruhen auf deren öffentlichen Materialien. Funktionen und Preise ändern sich, prüfe sie daher auf der jeweiligen Website.

## Die Unterschiede auf einen Blick

| | Form | Hauptzweck | Kosten | Wiederholen (SRS) |
|---|---|---|---|---|
| **Fushi** | Standalone-App (Desktop + Mobil) plus Browser-Erweiterung | Lokale Anime / Videos, Light-Novel-EPUBs, Manga, Hörbücher, Galgames, Webseiten | Kostenlos, Open Source | Integrierte Fushi-Wiederholung oder Übergabe an Anki |
| **Yomitan** | Browser-Erweiterung | Nachschlagen per Mouseover auf Webseiten | Kostenlos, Open Source | Übergabe an Anki |
| **asbplayer** | Browser-Erweiterung + Web-Player | Untertitel und Sentence-Mining auf Streaming-Seiten und bei lokalen Videos | Kostenlos, Open Source | Übergabe an Anki |
| **Language Reactor** | Browser-Erweiterung | Doppelte Untertitel und Nachschlagen auf Netflix und YouTube | Kostenlose Stufe plus kostenpflichtiges Pro | Siehe die Website |
| **Migaku** | Browser-Erweiterung + App | Nachschlagen und Karten erstellen im Web und bei Videos, Vokabel-Tracking | Kostenpflichtiges Abo | Integriert |
| **Anki** | Standalone-App | Wiederholen mit Spaced Repetition | Desktop und AnkiDroid kostenlos, AnkiMobile kostenpflichtig | Ist selbst das SRS |

## Fushi und Yomitan

[Yomitan](https://yomitan.wiki/) (der Nachfolger von Yomichan) ist ein Pop-up-Wörterbuch für den Browser: Halte Umschalt gedrückt, fahre mit der Maus über ein Wort auf einer Webseite, und die Definition erscheint – bereit, eine Anki-Karte zu werden. Es ist der De-facto-Standard für Lookup im Web, und sein Wörterbuchformat ist zum gemeinsamen Format der Community geworden.

So hängt es mit Fushi zusammen:

- **Dieselben Wörterbücher**: Fushi importiert Yomitan-Wörterbuch-ZIPs direkt (außerdem MDict `.mdx` / `.mdd`, `.dsl` und StarDict) und nutzt Yomitans Transformationstabellen zur Grundformbildung. Die Wörterbücher, die du für Yomitan gesammelt hast, funktionieren unverändert; siehe [Wie importiere ich Wörterbücher?](/faq/dictionaries.de)
- **Dieselbe Audiodatenbank**: Die Datenbank hinter Yomitans „lokalem Audioserver“ lässt sich direkt verwenden – verweise in Fushis „Lokaler Audiodatenbank“ auf deren `entries.db`.
- **Andere Orte**: Yomitan lebt im Browser; in Fushi tippst du Wörter in der App an. Das deckt ab, was außerhalb des Browsers liegt – Untertitel lokaler Videos, EPUBs, Text in Manga-Bildern, Galgame-Dialoge – und funktioniert auch auf dem Handy.
- **Sie arbeiten zusammen**: Fushi bringt eine eigene Browser-Erweiterung mit, ebenfalls mit Umschalt-zum-Nachschlagen, die die Wörterbücher in Fushi nutzt. Sind beide Erweiterungen installiert, öffnet jede ihr eigenes Fenster – behalte daher nur eine für das Nachschlagen im Web (siehe [Wie schlage ich Wörter im Browser nach?](/faq/browser-lookup.de)). Fushi kann außerdem einen „Fushi-API-Server“ betreiben, der das yomitan-api-Protokoll spricht, sodass für Yomitan gebaute Tools stattdessen Fushis Wörterbücher abfragen können.

## Fushi, asbplayer und Language Reactor

[asbplayer](https://github.com/asbplayer/asbplayer) ist eine quelloffene Browser-Erweiterung und ein Web-Player, der auswählbare Untertitel auf Streaming-Seiten und bei lokalen Videos zeigt, zum Nachschlagen mit Yomitan zusammenarbeitet und die aktuelle Zeile (mit Screenshot und Audio) in eine Anki-Karte verwandelt. Der Streaming-Untertitel-Teil von Fushis Browser-Erweiterung hat sich daran orientiert.

[Language Reactor](https://www.languagereactor.com/) ist eine Browser-Erweiterung für Netflix und YouTube, bekannt für doppelte Untertitel, ein Pop-up-Wörterbuch und automatische Pause. Es gibt eine kostenlose Stufe und ein kostenpflichtiges Pro mit mehr Funktionen.

Der größte Unterschied zu Fushi ist, **wo du schaust**:

- Sie arbeiten hauptsächlich in einem Desktop-Browser, rund um Streaming-Seiten;
- Fushis Videoplayer ist ein lokaler Player (auf Basis von mpv). Er spielt Anime von deiner Festplatte, einem NAS, einem Jellyfin- / Emby- / Plex-Medienserver (siehe [Medienserver](/faq/media-servers.de)) oder einem gekoppelten Computer ab und funktioniert auch auf Handys. Tippe in den Untertiteln auf ein Wort, um es nachzuschlagen; es gibt [doppelte / zweite Untertitel](/faq/secondary-subtitle.de), eine Untertitelliste, Wiederholung der aktuellen Zeile und Angleichung des Untertitel-Timings, und erstellte Karten erhalten automatisch den Screenshot oder Clip der Zeile samt Originalaudio.
- Für Web-Videos kann Fushis Browser-Erweiterung auch Fushi-Untertitel mit Nachschlagefunktion über Seiten wie Netflix und YouTube legen und die Untertitel in ein Seitenpanel holen.

**Kann ich sie zusammen nutzen?** Ja. Eine übliche Aufteilung: asbplayer oder Language Reactor weiter fürs Streaming im Browser nutzen und Fushi für heruntergeladene Anime und zum Schauen auf dem Handy. Beachte nur: Läuft auf derselben Seite mehr als ein Untertitel-Overlay oder mehr als eine Umschalt-Lookup-Erweiterung, kommen sie sich in die Quere – wähle daher pro Seite eine.

## Fushi und Migaku

[Migaku](https://migaku.com/) ist ein kommerzielles All-in-one-Lernwerkzeug im Abo: Die Browser-Erweiterung übernimmt Nachschlagen und Kartenerstellung auf Webseiten und bei Videos, es hat ein eigenes Karteikarten-Wiederholungssystem, verfolgt, welche Wörter du kennst, und schätzt, wie viel eines Inhalts du verstehen wirst.

So unterscheidet sich Fushi:

- **Kosten und Offenheit**: Migaku ist ein kostenpflichtiges, kommerzielles Abo; Fushi ist kostenlos, der Quellcode ist öffentlich, und es gibt keine In-App-Käufe.
- **Wo wiederholt wird**: Migaku hat ein eigenes Wiederholungssystem; auch Fushi hat eine integrierte [Fushi-Wiederholung](/faq/srs.de) (Scheduling mit RWKV / FSRS-7, Import und Export von Anki-.apkg), oder jede Karte kann an Anki gehen – mit deinen eigenen Decks, Vorlagen und FSRS.
- **Inhaltsschwerpunkt**: Fushi setzt auf lokale Inhalte – lokale Anime, EPUB-Light-Novels, Manga-OCR, Hörbücher und einen Galgame-Text-Hook unter Windows.
- **Daten**: Fushi braucht kein Konto, und deine Daten bleiben standardmäßig auf deinen Geräten (siehe [Wo werden meine Daten gespeichert?](/faq/data.de)).

Wenn du in Migaku bereits Wiederholungen aufgebaut hast, musst du sie nicht für Fushi umziehen; die beiden Kartensysteme sind getrennt, und die von Fushi erstellten Karten gehen an die Fushi-Wiederholung oder an Anki.

## Fushi und Anki selbst

Anki ist eine Software zum Wiederholen mit Spaced Repetition. Fushi hat eine eigene Wiederholung eingebaut ([Fushi-Wiederholung](/faq/srs.de)); sie ist der Standardweg zum Wiederholen und braucht keine Anki-Installation. Wenn du lieber bei Anki bleiben möchtest – weil du es gewohnt bist oder gezielt AnkiDroid / AnkiMobile / Desktop-Anki nutzen willst –, versorgt Fushi es weiterhin mit Karten:

- Auf dem Desktop verbindet sich Fushi über das AnkiConnect-Add-on mit Anki, unter Android mit AnkiDroid und unter iOS mit AnkiMobile; du kannst Anki sogar gar nicht installieren und direkt mit einem Anki-Sync-Server synchronisieren (siehe [Wie verbinde ich Anki?](/faq/anki.de)).
- Tippe im Nachschlage-Popup auf das Plus, und du hast eine Karte mit Originalsatz, Screenshot / Videoclip, Originalaudio und der Aussprache des Wortes; die integrierte Lapis-Vorlage lässt sich mit einem Tipp einrichten.
- Beim Nachschlagen werden Wörter erkannt, die schon in Anki sind, sodass keine Duplikate entstehen.
- Ist Anki das Ziel für die Kartenerstellung, finden Wiederholen, Scheduling und FSRS in Anki statt; Fushis Einführung erinnert dich daran, dort FSRS einzuschalten.

„Fushi oder Anki“ ist also keine Entscheidung: Fushi übernimmt Eingabe und Kartenerstellung, und die Wiederholung läuft standardmäßig in der Fushi-Wiederholung oder, wenn du es vorziehst, in Anki (du wählst eines als Ziel für die Kartenerstellung, und per .apkg lassen sich Karten zwischen beiden verschieben).

## Wann Fushi nicht die beste Wahl ist

Ehrlicherweise passen in manchen Situationen andere Tools besser:

- **Du liest nur Artikel im Browser**: Yomitan reicht; eine ganze App zu installieren ist nicht nötig.
- **Du schaust hauptsächlich Netflix im Desktop-Browser**: Das gewohnte Setup aus asbplayer / Language Reactor funktioniert weiterhin gut; Fushis Browser-Erweiterung ist einen Versuch wert, aber nicht erforderlich.

Besteht dein Material dagegen überwiegend aus lokalen Anime, Light Novels, Manga oder Galgames, oder willst du auf dem Handy dasselbe Nachschlagen und Karten-Mining wie am Computer, dann ist Fushi genau dafür gebaut. Installiere es von der [Download-Seite](/de/download) und folge der [Einführung](/faq/onboarding.de) – deine erste Karte ist wenige Minuten entfernt.
