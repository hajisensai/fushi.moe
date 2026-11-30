---
title: "Was ist die Lapis-Kartenvorlage? Was kommt beim Erstellen einer Karte in Fushi in welches Feld, und wie ändere ich das?"
description: "Lapis ist der Anki-Notiztyp, den Fushi mit einem Tipp unter Einstellungen → Kartenerstellung anlegt, wenn dein Ziel Anki ist (enthalten ist Lapis 1.7.0; die Standard-Wiederholung in Fushi nutzt die neuere Version, den Notiztyp Fushi Card): Wort, Lesung, Wortaudio, Quellsatz, Satzaudio, Screenshot oder Animation, Tonhöhenakzent, Frequenz und Quelle bekommen jeweils ein eigenes Feld, der Standard-Kartentyp ist \"Wort + Satz\". Die Feldzuordnungen änderst du unter Einstellungen → Kartenerstellung → Feldzuordnungen, das Aussehen der Karten passt du ohne CSS in \"Lapis-Kartenstil\" an."
category: "Wiederholen & Karten erstellen"
order: 59.5
date: 2026-11-30
lang: de
---

Wenn du in Fushi auf das Plus tippst, ist die Karte kein bloßer Textklumpen: Fushi füllt mehrere getrennte Felder, die ein Anki-Notiztyp (Kartenvorlage) namens **Lapis** festlegt. Wenn du weißt, was in welches Feld kommt, verstehst du, warum die Karte so aussieht, und weißt, wo du etwas ändern kannst. Standardmäßig nutzt Fushi die eingebaute [Fushi-Wiederholung](/faq/srs.de), deren Karten Fushi Card verwenden, die neuere Version von Lapis (siehe das Ende dieses Artikels); dieser Artikel richtet sich vor allem an alle, die sich für Anki entschieden haben. Die Einrichtung (Anki installieren und mit Fushi verbinden) findest du unter [Wie verbinde ich Anki?](/faq/anki.de), die erste Karte unter [Wie erstelle ich beim Anime-Schauen Karten?](/faq/first-card.de).

## Was ist Lapis?

Lapis ist ein quelloffener Anki-Notiztyp von Ruri, itokatsu und kuri (donkuri/lapis auf GitHub) unter der GPL-3.0. Er ist für den Ablauf „nachschlagen und Karte erstellen“ gebaut: Eine einzelne Karte enthält Wort, Lesung, Definitionen, Beispielsatz, Satzaudio und ein Bild; die Vorderseite zeigt so wenig wie möglich, das Gesamtbild gibt es erst auf der Rückseite.

Fushi liefert Vorderseite, Rückseite und Stylesheet von Lapis **1.7.0** unverändert mit, dazu einen kleinen Block zusätzliches CSS, der Darstellungsprobleme behebt (etwa ein zu breites Tag-Kästchen beim Tonhöhenakzent oder zu weit eingerückte Definitionslisten auf älteren Karten). Die Struktur des Originals ändert er nicht.

Zum Anlegen tippst du unter **Einstellungen → Kartenerstellung** auf **„Lapis-Stapel erstellen“**. Dadurch werden in Anki ein Notiztyp namens Lapis und ein Stapel namens Lapis angelegt und als Ziel der Kartenerstellung ausgewählt; der Anki-Schritt des Einrichtungsassistenten führt dich durch dasselbe. Hat Anki bereits Lapis, meldet Fushi „Lapis-Notiztyp und -Stapel sind bereits vorhanden – ausgewählt.“ und legt keine zweite Kopie an.

Ein selbst installiertes Lapis funktioniert ebenfalls: Enthält der Name des Notiztyps „lapis“ oder hat er alle drei Felder `Expression`, `MainDefinition` und `Sentence`, behandelt Fushi ihn als Lapis und wendet die Standardzuordnungen auf **noch nicht zugeordnete Felder** an. Felder, die du schon von Hand zugeordnet hast, bleiben unberührt.

## Was schreibt Fushi in welches Feld?

Das sind die werkseitigen Feldzuordnungen von Fushi für Lapis. Die linke Spalte ist der Anki-Feldname, die mittlere der Platzhalter von Fushi (er wird unter **Einstellungen → Kartenerstellung → Feldzuordnungen** genauso geschrieben):

| Lapis-Feld | Platzhalter | Was hineinkommt |
|---|---|---|
| Expression | `{expression}` | Das Stichwort selbst (Wörterbuchform, z. B. 食べる) |
| ExpressionFurigana | `{furigana-plain}` | Das Stichwort mit Furigana |
| ExpressionReading | `{reading}` | Die Lesung |
| ExpressionAudio | `{audio}` | **Wortaudio** aus der installierten Wortaudio-Bibliothek |
| SelectionText | `{popup-selection-html}` | Der Teil einer Definition, den du im Nachschlage-Popup markiert hast, mit den Farben und dem Layout des Wörterbuchs |
| MainDefinition | `{glossary-first}` | **Hauptdefinition**: das Wörterbuch, das du im Popup lange gedrückt hast, sonst das erste |
| Sentence | `{sentence}` | **Quellsatz**: die Zeile, in der das Wort vorkam, mit fett gesetztem Zielwort |
| SentenceAudio | `{sentence-audio}` | **Satzaudio**: das Originalaudio dieser Zeile im Video oder dieser Satz eines Hörbuchs |
| Picture | `{card-image}` | **Kartenbild**: Screenshot oder Animation bei Videos, das Cover bei Büchern |
| Glossary | `{glossary}` | Definitionen aus allen Wörterbüchern |
| PitchPosition | `{pitch-accent-positions}` | Position des Tonhöhenakzents (braucht ein Tonhöhenakzent-Wörterbuch) |
| PitchCategories | `{pitch-accent-categories}` | Muster des Tonhöhenakzents (Heiban, Atamadaka, …) |
| Frequency | `{frequencies}` | Die Frequenzen, die die einzelnen Frequenzwörterbücher melden |
| FreqSort | `{frequency-harmonic-rank}` | Ein aggregierter Frequenzrang, den „Neue Karten nach Frequenz ordnen“ verwendet |
| MiscInfo | `{source-link} {clip-timestamp}` | **Quelle**: der Titel des Werks (ein Link zurück zur Stelle in Fushi) + die Zeit des Clips |
| IsWordAndSentenceCard | `x` | Schalter für den Kartentyp, siehe nächster Abschnitt |

**Absichtlich leer gelassene Felder**: DefinitionPicture, SentenceFurigana, Hint, IsClickCard, IsSentenceCard und IsAudioCard. SentenceFurigana leer zu lassen, empfiehlt Lapis selbst (Furigana im Satz würden dir die Lesungen auf der Vorderseite zeigen); die anderen drei `Is…`-Felder sind Kartentyp-Schalter, von denen immer nur einer gefüllt sein soll.

Noch ein paar Details:

- **Screenshot oder Animation**: Wähle unter **Einstellungen → Kartenerstellung → Kartenmedien** bei „Videokartenbild“ zwischen „Screenshot beim Mining“, „Screenshot bei Untertitelbeginn“, „Animiertes GIF (Untertitelclip)“ und „Videoclip mit Ton“. Das Animationsformat kann AVIF, WebP oder GIF sein; „Bild- / GIF-Qualität“ und „Audioqualität“ stehen auf derselben Seite.
- **Videoclip mit Ton** braucht einen Notiztyp, der Video abspielen kann: Passe Lapis auf derselben Seite unter „Anpassung der Videowiedergabe“ an. Ohne die Anpassung weicht Fushi auf GIF + Audio aus und meldet „Dieser Notiztyp ist nicht für Video angepasst…“. Wiederholst du mit AnkiMobile auf dem iPhone, stelle „Format des Videoclips“ auf MP4 (AnkiMobile kann kein WebM abspielen).
- **Satzaudio am Anfang oder Ende abgeschnitten**: Passe „Audio-Puffer vor dem Satz“ und „Audio-Puffer nach dem Satz“ an. Der Puffer reicht nie in die vorige oder nächste Zeile.
- **Eine Zeile über mehrere Untertitel verteilt**: Markiere sie vor dem Erstellen in der Untertitelliste mehrfach, dann umfassen Satz und Audio die gesamte Spanne.
- **Leere Felder für Tonhöhenakzent oder Frequenz**: Meist ist das passende Wörterbuch nicht installiert. Das [empfohlene Paket](/faq/pack.de) im Einrichtungsassistenten enthält japanische Tonhöhenakzent- und Frequenzwörterbücher.

## Wie wechsle ich zwischen den fünf Kartentypen von Lapis?

Lapis entscheidet über ein paar Schalterfelder, was die Vorderseite zeigt. Die Regel: **Trage in höchstens eines davon etwas ein (üblicherweise `x`) und lass die übrigen leer.**

| Gefüllter Schalter | Vorderseite zeigt |
|---|---|
| Keiner | **Wortkarte**: nur das Wort |
| IsWordAndSentenceCard (Standard in Fushi) | **Wort-+-Satz-Karte**: das Wort, darunter als Hinweis der Quellsatz |
| IsSentenceCard | **Satzkarte**: den ganzen Satz – verstehst du ihn? |
| IsClickCard | **Klickkarte**: zuerst das Wort; tippe darauf (oder drücke C), um zum Satz zu wechseln |
| IsAudioCard | **Audiokarte**: den Satz mit Audio, das fett gesetzte Zielwort durch [...] ersetzt |

Der Standard in Fushi ist Wort + Satz: kein Audio auf der Vorderseite, nur das Wort und der Satz, aus dem es stammt. Eine Wiederholung prüft also: „Wenn ich dieses Wort im echten Kontext sehe, fallen mir Lesung und Bedeutung ein?“ Warum das Audio nicht auf die Vorderseite kommt, steht in [Wie benutze ich Anki?](/faq/anki-basics.de)

Um den Kartentyp zu ändern, gehe zu **Einstellungen → Kartenerstellung → Feldzuordnungen**, tippe auf das Feld und gib `x` in das Eingabefeld ein oder leere es. (In diesem Dialog kannst du entweder einen Platzhalter aus der Liste wählen oder Text direkt eingeben – auch Kombinationen wie die beiden Platzhalter von MiscInfo schreibst du dort.) Feldzuordnungen wirken sich nur auf Karten aus, die du **ab jetzt** erstellst; Karten, die schon in Anki sind, musst du im Anki-Browser bearbeiten.

## Wie ändere ich das Aussehen der Lapis-Karten in Fushi?

**Einstellungen → Kartenerstellung → Lapis-Kartenstil** ist ein Editor, für den du kein CSS schreiben musst. (Er erscheint nur mit AnkiConnect und AnkiDroid; AnkiMobile erlaubt das Bearbeiten von Notiztypen nicht, deshalb gibt es auf dem iPhone keinen solchen Eintrag.)

- **Visueller Editor**: oben eine Live-Vorschau der Lapis-Karte, umschaltbar zwischen Vorder- und Rückseite. Tippe auf einen beliebigen Teil der Vorschau (Wort, Lesung, Satz, Definitionsbox, Hauptdefinition, …), um ihn auszuwählen, und passe darunter Schriftgröße, Textfarbe, Hintergrundhervorhebung, Fettdruck, Ausrichtung, Zeilenhöhe, Außen- und Innenabstand, Rahmen und Eckenradius an.
- **Layout**: nutzt die eigenen Layout-Schalter von Lapis, sodass sowohl Desktop- als auch Mobil-Anki ihm folgen – „Bildposition“ (links vom Wort / rechts vom Wort / im Satz), „Satzposition“ (über / unter den Definitionen) und „Audio-Schaltflächen“ (neben der Lesung / im Satz / unten fixiert).
- **Eigene Bereiche**: zeigen vorhandene Felder an anderer Stelle der Karte (oben auf der Karte, unter dem Wort, unter dem Satz, unter den Definitionen, unten auf der Karte). Nur Anzeige: Es wird kein Anki-Feld hinzugefügt oder gelöscht.
- **Kartenschriftgröße**, **Benutzerdefiniertes CSS**, **Erweitertes CSS**: skaliere alle Schriftgrößen auf einmal oder hänge dein eigenes CSS an (es landet in einem geschützten Benutzerabschnitt des Stylesheets).

Nichts erreicht Anki, bevor du auf **„Stil auf Anki anwenden“** tippst, und Fushi legt vorher eine Sicherung an. Bemerkt Fushi, dass die Lapis-Vorlage in Anki von Hand bearbeitet wurde, fragt es vor dem Überschreiben nach („Vorlage in Anki geändert“). Wenn etwas kaputtgeht, gibt es drei Wege zurück: **„Lapis-Vorlage sichern“**, um selbst eine Kopie zu speichern, **„Aus Sicherung wiederherstellen“** und **„Lapis auf Werkseinstellungen zurücksetzen“** (überschreibt Stil und Vorder-/Rückseitenvorlagen mit der eingebauten Version und setzt Schriftgröße, eigenes CSS und eigene Bereiche zurück; deine Kartendaten bleiben unberührt).

## Muss ich Lapis verwenden?

Nein. Wähle unter **Einstellungen → Kartenerstellung** einen anderen Stapel und Notiztyp und weise dann in den „Feldzuordnungen“ jedem Feld einen Platzhalter zu. Jeder Platzhalter aus der Tabelle oben funktioniert mit jedem Notiztyp, und es gibt weitere, etwa „Dokumenttitel“ und „Untertitel-Satz“. Beachte:

- Das **erste Feld** des Notiztyps muss zugeordnet sein, sonst lehnt Anki die Karte ab („The first field of the selected note type is empty…“);
- gehört nach einem Wechsel des Notiztyps keine der alten Zuordnungen zum neuen, lehnt Anki die Karte ebenfalls ab – ordne die Felder neu zu;
- der Editor „Lapis-Kartenstil“ versteht nur Lapis; andere Vorlagen gestaltest du in Anki selbst um.

Im Zweifel nimm bei Anki Lapis: Es ist die Standardvorlage von Fushi für Anki, die werkseitigen Zuordnungen funktionieren sofort, „Neue Karten nach Frequenz ordnen“ kann direkt sein Feld FreqSort nutzen, und Stil-Editor sowie Sichern/Wiederherstellen gibt es nur dafür.

## Und die Fushi-Wiederholung?

Bei der Standardeinstellung, der eingebauten Fushi-Wiederholung ([Kann ich ohne Anki wiederholen?](/faq/srs.de)), verwenden die Karten den Notiztyp **Fushi Card** – die neuere Version der Lapis-Vorlage, deren Felder inhaltlich Lapis entsprechen und deren Wiederholungsverlauf mit der Karte mitwandert. Beim Übernehmen eines alten Lapis-Stapels aus Anki in die Fushi-Wiederholung kannst du „Alte Lapis-Notizen in Fushi Card umwandeln“ ankreuzen.
