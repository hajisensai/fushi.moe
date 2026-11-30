---
title: "Wie zeigt Fushi den japanischen Tonhöhenakzent an? Welches Wörterbuch brauche ich?"
description: "Der Tonhöhenakzent stammt aus einem Pitch-Wörterbuch: Installiere ein Pitch-Wörterbuch im Yomitan-Format, und das Nachschlage-Popup zeichnet Hoch/Tief-Linien über die Lesung samt Akzentposition wie [0] oder [1]. Beim Erstellen einer Karte landen die Tonhöhe und ihre Kategorie (Heiban / Atamadaka / Nakadaka / Odaka) auf der Karte, und Lapis-Karten färben das Wort nach Typ ein."
category: "Nachschlagen & Wörterbücher"
order: 121
date: 2026-11-30
lang: de
---

Japanisch ist eine **Tonhöhenakzent-Sprache**: Dieselbe Kana-Folge kann je nach Stelle, an der die Tonhöhe steigt und fällt, ein anderes Wort sein – はし mit tief-hoch gesprochen heißt „Brücke“, mit hoch-tief „Essstäbchen“. Lehrbücher behandeln das selten systematisch, und wer mit Anime und Light Novels lernt, hat nur sein Gehör. Deshalb klingen viele Lernende auch nach Jahren noch „fremd“.

Fushi kann den Tonhöhenakzent jedes Wortes direkt im Nachschlage-Popup zeichnen und beim Erstellen von Karten auf die Karte übernehmen ([Fushi-Wiederholung](/faq/srs.de) oder Anki). Es gibt nur eine Voraussetzung: **Installiere ein Pitch-Wörterbuch.**

## Zuerst ein paar Begriffe: Akzentkern, Heiban, Atamadaka, Nakadaka, Odaka

Der Tonhöhenakzent im Tokioter Japanisch (der Standardsprache) lässt sich mit einer einzigen Zahl beschreiben: der **Mora, nach der die Tonhöhe fällt** (dem Akzentkern).

| Zahl | Name | Muster | Beispiel |
|---|---|---|---|
| `[0]` | Heiban (flach) | Erste Mora tief, dann durchgehend hoch; eine folgende Partikel bleibt hoch | さくら [0] |
| `[1]` | Atamadaka (Kopf-hoch) | Erste Mora hoch, fällt ab der zweiten | いのち [1] |
| `[2]` oder mehr, unterhalb der Morenzahl | Nakadaka (Mitte-hoch) | Erste Mora tief, steigt, fällt nach einer Mora in der Mitte | おかし [2] |
| Gleich der Morenzahl | Odaka (Ende-hoch) | Steigt wie Heiban, aber eine folgende Partikel fällt ab | はな (Blume) [2] |

Verben und Adjektive werden meist nicht in diese vier Typen eingeteilt, sondern sind einfach akzentuiert oder nicht akzentuiert. Akzentuierte heißen **Kifuku**, nicht akzentuierte sind Heiban.

Moren werden in Kana gezählt: Kleine ゃゅょ zählen nicht einzeln, sondern verschmelzen mit dem vorangehenden Kana (きょ ist eine Mora), während der Längenstrich ー, kleines っ und ん je als eine Mora zählen.

Diese Tabelle musst du nicht auswendig lernen – Fushi macht aus den Zahlen sichtbare Linien und Kategorien. Wer aber weiß, dass `[0]` Heiban und `[1]` Atamadaka bedeutet, kann das Popup auf einen Blick lesen.

## Welches Wörterbuch du brauchst

Die Tonhöhendaten stammen aus **Pitch-Wörterbüchern im Yomitan-Format**: Sie speichern `pitch`-Einträge (Stichwort + Lesung + Akzentposition) in der `term_meta_bank` von Yomitan, keinen Block mit Definitionstext. Nach dem Import ordnet Fushi sie in der Gruppe „Tonhöhenwörterbücher“ unter **Einstellungen → Nachschlagen → Wörterbücher** ein.

- Wenn du das [empfohlene Paket](/faq/pack.de) installiert hast, ist ein Pitch-Wörterbuch bereits enthalten.
- Um selbst eines hinzuzufügen, suche ein frei gepflegtes Pitch-Wörterbuch aus der Yomitan-Community (eine zip-Datei) und importiere es in der Wörterbuchverwaltung; die Schritte stehen unter [Wie importiere ich Wörterbücher](/faq/dictionaries.de). Eines genügt; zwei oder drei können sich gegenseitig prüfen.
- **MDX-Wörterbücher können keine strukturierte Tonhöhe liefern**: Manche einsprachigen MDX-Wörterbücher schreiben „［0］“ oder Tonhöhenmarkierungen in ihre Definitionen, aber das ist nur Teil des Definitionstextes. Fushi erkennt das nicht als Pitch-Daten, und es erscheint kein Tonhöhenbereich. Für die Hoch/Tief-Linien installiere ein Pitch-Wörterbuch im Yomitan-Format.
- **IPA-Wörterbücher** gehören zur selben Familie: Yomitan hat einen `ipa`-Modus (üblich für Englisch und andere Sprachen), der Lautschrift speichert. Fushi zeigt sie an derselben Stelle wie den Tonhöhenakzent – als zusätzliches Tag im Stil von `[ˈwɔːtər]` neben der Lesung –, sodass andere Sprachen ihre Aussprache an der gleichen Stelle bekommen.

## So sieht der Tonhöhenakzent im Popup aus

Mit installiertem Pitch-Wörterbuch erhält jeder Eintrag unter seiner Lesung einen Bereich „Tonhöhe“:

- **Die Lesung wird in Moren zerlegt**, jede mit einer Linie darüber oder darunter: Bei hohen Moren liegt die Linie oben, bei tiefen unten, und die Mora, an der die Tonhöhe fällt, erhält einen Knick nach unten. Du siehst die Tonhöhenkontur des Wortes.
- **Danach steht eine Zahl**, z. B. `[0]` oder `[3]` – die oben beschriebene Akzentposition.
- **Wörter mit mehreren zulässigen Tonhöhen** (zum Beispiel ältere und neuere Lesungen) bekommen mehrere Zeilen.
- **Jede Zeile trägt den Namen ihres Quellwörterbuchs.** Wenn mehrere Pitch-Wörterbücher genau dasselbe Ergebnis liefern, werden sie zu einer Zeile mit einem einzigen Tag „Tonhöhe · N“ (N = Anzahl der Wörterbücher) zusammengefasst; fahre mit der Maus darüber, um zu sehen, welche es sind, oder tippe auf einem Touchscreen, um die Namen der einzelnen Wörterbücher aufzuklappen.

„**Tonhöhenakzente deduplizieren**“ unter **Einstellungen → Nachschlagen → Eintragsinhalt** (standardmäßig an) legt fest, wie Wiederholungen behandelt werden: Solange es aktiv ist, wird jedes Tonhöhenmuster nur einmal gezeigt, und ein zweites Wörterbuch, das ebenfalls `[0]` angibt, zeichnet keine weitere Zeile; schaltest du es aus, zeigt jedes Wörterbuch sein eigenes. Bei nur einem Pitch-Wörterbuch macht der Schalter keinen Unterschied.

Schriftart und Farben des Tonhöhenbereichs lassen sich getrennt unter **Einstellungen → Nachschlagen → Wörterbuch-Gestaltung** ändern (der Stileditor hat einen Teil „Tonhöhenakzent“).

## Wie die Tonhöhe beim Erstellen auf die Karte kommt

Wenn du zum Erstellen auf das Plus tippst, liefert die Tonhöhe zwei Feldwerte, die du nutzen kannst:

| Platzhalter | Inhalt |
|---|---|
| `{pitch-accent-positions}` | Die Liste der Akzentpositionen (Zahlen wie `[0]`, `[2]`; Lautschrift aus IPA-Wörterbüchern wird mit eingefügt) |
| `{pitch-accent-categories}` | Die Kategorien: Heiban, Atamadaka, Nakadaka, Odaka, Kifuku |

Dazu gibt es einen eigenen Platzhalter `{phonetic-transcriptions}`, der nur IPA enthält.

Beim **Lapis-Deck**, das Fushi mit einem Fingertipp anlegt, sind diese bereits zugeordnet: `PitchPosition` ← `{pitch-accent-positions}` und `PitchCategories` ← `{pitch-accent-categories}`; es ist nichts einzustellen. Bei einem eigenen Notiztyp ordnest du die passenden Felder unter **Einstellungen → Kartenerstellung → Feldzuordnungen** diesen Platzhaltern zu.

Wenn mehrere Wörterbücher dieselbe Tonhöhe angeben, verwendet das Erstellen dasselbe zusammengeführte Ergebnis, das auch das Popup zeigt – fünf Pitch-Wörterbücher bringen also keine fünf identischen `[0]` auf deine Karte.

## So erscheint es auf der Karte: Lapis-Tonhöhengrafiken und Farben

Die Lapis-Kartenvorlage liest das Feld `PitchPosition`, **zeichnet die Lesung als Tonhöhengrafik** auf die Karte (dieselben Hoch/Tief-Linien und derselbe Knick nach unten wie im Popup) und **färbt das Wort nach Tonhöhentyp ein** – sowohl das Wort oben auf der Karte als auch das fett gesetzte Zielwort im Beispielsatz:

| Typ | Farbe |
|---|---|
| Heiban | Blau |
| Atamadaka | Rot |
| Nakadaka | Orange |
| Odaka | Grün |
| Kifuku | Violett |

Beim Wiederholen brauchst du die Zahl nicht; ein Blick auf die Farbe verrät, wie das Wort ausgesprochen wird, und mit der Zeit verschmelzen Farbe und Tonhöhe in deinem Kopf. Für viele ist das der mühelosesten Weg, Tonhöhe zu lernen: **nicht auswendig lernen, sondern einfach jeden Tag beim Wiederholen passiv sehen**.

Lapis versteht außerdem Tonhöhenschreibweisen im Kana-Stil, die ins Feld geschrieben werden (Lesungen mit dem Abfallzeichen „＼“), und einige Formate, die Wörterbücher in ihre Definitionen setzen; der zuverlässigste Weg bleibt aber, `{pitch-accent-positions}` von Fushi füllen zu lassen.

## Tonhöhe üben: mit Audio und Shadowing kombinieren

Linien allein reichen nicht – Tonhöhe lernt man mit dem Ohr:

- Tippe beim Nachschlagen auf den **Lautsprecher**, um das Wort zu hören, und höre es dir ein paar Mal an, während du die Linien betrachtest (das empfohlene Paket enthält eine lokale Aussprachebibliothek); siehe [Wie installiere ich Wortaudio](/faq/word-audio.de).
- Lege Wort- und Satzaudio auf die Kartenrückseite; sprich beim Wiederholen zuerst selbst und vergleiche dann mit dem Original.
- Lohnt sich eine Zeile im Anime zum Üben, spiele sie mit dem Satzaudio von Fushi erneut ab und sprich sie im Shadowing nach. Erstelle die Karte aus dem ganzen Satz, dann kommt das Originalaudio auf die Karte.
- Pitch-Wörterbücher beschreiben ein Wort, das **für sich allein gesprochen** wird. In fließender Rede verändern Partikeln, Komposita und Intonation die tatsächliche Tonhöhe, erwarte also nicht, dass jedes Wort im Satz genau dem Wörterbuch entspricht.

## Häufige Probleme

- **Kein Tonhöhenbereich im Popup**: Es ist kein Pitch-Wörterbuch installiert oder es ist ausgeblendet; prüfe die Gruppe „Tonhöhenwörterbücher“ in der Wörterbuchverwaltung.
- **Manche Wörter haben keine Tonhöhe**: Das Pitch-Wörterbuch führt das Wort nicht auf (häufig bei Lehnwörtern, Eigennamen und seltenen Wörtern), oder die Lesung passt nicht – die Tonhöhe wird über Stichwort + Lesung zugeordnet; führt das Wörterbuch eine andere Lesung, wird nichts angezeigt.
- **Keine Farben auf der Karte**: Prüfe, ob das Feld `PitchPosition` leer ist; bei einem eigenen Notiztyp ist die Einfärbung eine Funktion der Lapis-Vorlage, die andere Vorlagen eventuell nicht haben.
- **Dieselbe Tonhöhe wird doppelt angezeigt**: Schalte „Tonhöhenakzente deduplizieren“ ein.
- **Ich will nur die Zahl, nicht die Linien**: Die Linien im Popup gehören zu dessen Darstellung; ob die Karte eine Grafik zeigt, hängt von der Vorlage ab. Der Lapis-Stil lässt sich unter **Einstellungen → Kartenerstellung → Lapis-Kartenstil** in der Vorschau ansehen und ändern.
