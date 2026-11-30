---
title: "Was ist ein Frequenzwörterbuch, und woran erkenne ich damit, ob sich ein Wort zu lernen lohnt?"
description: "Ein Frequenzwörterbuch sagt dir, wie häufig ein Wort in Romanen, Anime und Webtexten vorkommt. Installierst du eines, zeigt Fushis Nachschlage-Popup einen Frequenzrang, erstellte Karten tragen ihn in einem Feld, und neue Karten in der Fushi-Wiederholung (oder in Anki) können nach Frequenz kommen, häufige Wörter zuerst – ob du Japanisch mit Anime oder mit Karteikarten lernst, du beginnst mit den nützlichsten Wörtern."
category: "Nachschlagen & Wörterbücher"
order: 122
date: 2026-11-30
lang: de
---

Die knappste Ressource beim Sprachenlernen ist Zeit. Eine Anime-Serie oder ein Light Novel enthält Hunderte oder Tausende unbekannter Wörter. Machst du aus jedem eine Karte, begräbt dich der Wiederholungsberg; machst du keine, merkst du dir nichts. Ein **Frequenzwörterbuch** beantwortet die Frage „Welches zuerst?“: Es zeigt, welchen Rang ein Wort in einer großen Menge echter Texte einnimmt – je höher der Rang, desto häufiger das Wort und desto eher lohnt es sich, es zuerst zu lernen.

## Was ein Frequenzwörterbuch ist

Ein Frequenzwörterbuch ist kein Wörterbuch mit Definitionen. Es erklärt nichts, sondern gibt jedem Wort nur einen **Rang** (oder eine Häufigkeitszahl): Man nimmt ein großes Korpus – Romane, Anime-Untertitel, Nachrichten, Webartikel, Wikipedia und so weiter –, zählt, wie oft jedes Wort vorkommt, und sortiert von häufig nach selten. する, ある und こと stehen ganz oben; obskure literarische Wörter liegen Hunderttausende Ränge weiter unten.

Für Lernende sind Ränge in mancher Hinsicht nützlicher als Definitionen:

- **Wörter weit oben begegnen dir immer wieder.** Die ersten paar tausend Wörter decken den Großteil alltäglicher Texte ab; sitzen sie, sinkt die Dichte unbekannter Wörter schnell.
- **Wörter weit unten können warten.** Ein Wort jenseits von Rang 100.000 taucht vielleicht ein Jahr lang nicht wieder auf; eine Karte dafür erhöht nur die Wiederholungslast.
- **Verschiedene Korpora ergeben verschiedene Frequenzen.** Roman-, Anime- und Nachrichtenkorpora haben jeweils ihre eigene Schlagseite: Wenn du hauptsächlich Anime schaust, sieh dir Anime-/Untertitelfrequenzen an; liest du Light Novels, die Romanfrequenzen. Zwei Frequenzwörterbücher aus unterschiedlichen Korpora zu vergleichen ist genauer, als sich auf eines zu verlassen.

Fushi nutzt Frequenzwörterbücher im **Yomitan-Format** (eine Zip-Datei mit `freq`-Einträgen in `term_meta_bank`). Die Yomitan-Community pflegt viele kostenlose Frequenzlisten, die aus Romanen, Anime, Wikipedia, Webtexten und anderen Korpora erstellt wurden. Importiere sie wie jedes andere Wörterbuch – siehe [Wie importiere ich Wörterbücher?](/faq/dictionaries.de) –, dann erscheinen sie in der Gruppe „Häufigkeit“ unter **Einstellungen → Nachschlagen → Wörterbücher**. Das [empfohlene Paket](/faq/pack.de) enthält bereits Frequenzwörterbücher.

## Die Frequenz im Nachschlage-Popup lesen

Ist ein Frequenzwörterbuch installiert, bekommt jeder Eintrag im Popup eine Frequenzzeile:

- **Standardmäßig ist es ein einzelnes „avg“-Tag** mit einer Zahl dahinter. Das ist „**Worthäufigkeiten aggregieren**“: Fushi fasst die Ränge deiner Frequenzwörterbücher mit dem **harmonischen Mittel** zu einer Zahl zusammen. Das harmonische Mittel neigt zu den kleineren Zahlen – sagt ein Wörterbuch, das Wort sei sehr häufig, wird der kombinierte Wert von einer großen Zahl aus einem anderen nicht weit weggezogen.
- **Tippe auf das Tag**, um es in die Werte der einzelnen Frequenzwörterbücher aufzuklappen (jeweils mit dem Namen des Wörterbuchs davor); noch einmal tippen klappt es wieder zu.
- Willst du den kombinierten Wert nicht, schalte „**Worthäufigkeiten aggregieren**“ (standardmäßig an) unter **Einstellungen → Nachschlagen → Eintragsinhalt** aus, dann listet das Popup die Werte jedes Wörterbuchs direkt auf.

Manche Frequenzwörterbücher zeigen mehr als eine bloße Zahl – ein Suffix oder besondere Formatierung wie lesungsspezifische Markierungen. Für den kombinierten Wert verwendet Fushi nur die führenden Ziffern.

### Wie man die Zahl liest

Die Zahl ist ein **Rang**: Kleiner heißt häufiger. Eine grobe Orientierung (sie variiert je nach Korpus und Wörterbuch):

| Rang | Bedeutet ungefähr |
|---|---|
| Top 1.000–2.000 | Zentrale Hochfrequenzwörter, die dir fast täglich begegnen; lerne sie auf Sicht |
| Top 5.000–10.000 | Der Arbeitswortschatz von Romanen und Anime; erstelle zuerst diese Karten |
| 10.000–30.000 | Mittlere Frequenz, oft an bestimmte Genres gebunden; es ist in Ordnung zu warten, bis du sie zwei- oder dreimal gesehen hast |
| Über 30.000 | Niedrige Frequenz, Fachwörter, seltene Schreibweisen; nachschlagen, aber nicht lernen, es sei denn, du willst es wirklich |

Das sind Faustregeln, keine Gesetze. Ein Wort auf Rang 40.000, das in jeder Folge deiner Serie auftaucht, ist für dich ein Hochfrequenzwort – eine Frequenzliste beschreibt den Durchschnittsfall, und dein eigener Input hat das letzte Wort.

## Mit der Frequenz entscheiden, ob du ein Wort als Karte anlegst

Ein praktischer Ablauf:

1. Schlage beim Schauen und Lesen Wörter wie gewohnt nach – **nicht jedes nachgeschlagene Wort wird zur Karte**.
2. Wirf einen Blick auf die avg-Zahl im Popup: Ist der Rang hoch und du kennst das Wort nicht, tippe auf das Plus und erstelle die Karte.
3. Lass die niedrig platzierten Wörter vorerst ziehen. Läufst du ihnen immer wieder über den Weg, erstelle die Karte dann – dass etwas in deinem Input wiederkehrt, ist selbst der Beweis, dass es dir wichtig ist.
4. Wie du die Zahl neuer Karten pro Tag im Griff behältst, steht in [Wie viele Karten pro Tag sollte ich erstellen?](/faq/cards-per-day.de)

Satzkarten bleiben besser hängen als reine Wortkarten, weil du dich daran erinnerst: „Das habe ich in dieser Szene gesehen.“ Fushis Plus übernimmt standardmäßig den Originalsatz und das Audio – siehe [Wie erstelle ich meine erste Karte?](/faq/first-card.de)

## Frequenz auf Karten: zwei Platzhalter

Wenn du mit dem Plus eine Karte erstellst, ergibt die Frequenz zwei Feldwerte:

| Platzhalter | Inhalt |
|---|---|
| `{frequencies}` | Der Wert jedes Frequenzwörterbuchs (HTML, gut für die Kartenrückseite) |
| `{frequency-harmonic-rank}` | Der **einzelne Rang** nach dem harmonischen Mittel; 9999999, wenn keine Frequenz gefunden wurde |

Bei der Fushi-Wiederholung ist der Standard-Notiztyp „Fushi Card“ bereits zugeordnet: Das Feld `Frequency` erhält `{frequencies}` und `FrequencyRank` erhält `{frequency-harmonic-rank}` – nichts einzurichten.

Wenn du Anki nutzt: Im **Lapis-Stapel**, den Fushi mit einem Tipp anlegt, ist das Feld `Frequency` mit `{frequencies}` und `FreqSort` mit `{frequency-harmonic-rank}` verknüpft. `FreqSort` dient zum Sortieren: eine reine Zahl, die die unten beschriebene Funktion „Neue Karten nach Frequenz ordnen“ direkt lesen kann, ohne erneut nachzuschlagen. In beiden Fällen gilt: Mit einem eigenen Notiztyp ordnest du die Felder unter **Einstellungen → Kartenerstellung → Feldzuordnungen** diesen Platzhaltern zu.

## Neue Karten nach Frequenz: häufige Wörter zuerst

Nach einer Mining-Sitzung kommen neue Karten in der Reihenfolge, in der sie hinzugefügt wurden – ein seltenes Wort, das du heute aus einem Anime gemint hast, kann vor einem häufigen kommen, das du morgen aus einem Buch mintest. Fushi kann sie stattdessen nach Frequenz einreihen.

Mit der **Fushi-Wiederholung** ist es am einfachsten: Stelle bei „**Reihenfolge neuer Karten**“ des Wiederholungsstapels „**Nach Frequenz**“ ein, und neue Karten kommen nach dem Frequenzrang, der beim Mining auf jeder Karte gespeichert wurde (FreqSort), häufige Wörter zuerst, ganz ohne manuelles Umsortieren; „Nach Position“ nutzt die Positionen, die „Neue Karten nach Frequenz ordnen“ weiter unten schreibt.

### Von Hand umsortieren: „Neue Karten nach Frequenz ordnen“ (worauf sich Anki-Nutzer verlassen)

Anki selbst zeigt neue Karten nur in der Reihenfolge, in der sie hinzugefügt wurden; mit Anki ist dies also die Funktion der Wahl. Du findest „**Neue Karten nach Frequenz ordnen**“ unter **Einstellungen → Kartenerstellung**:

1. Wähle einen Stapel (Unterstapel eingeschlossen; Karten in gefilterten Stapeln werden übersprungen).
2. Wähle die „**Frequenzquelle**“:
   - **Frequenzwörterbücher**: Das Wort jeder Karte wird in deinen Frequenzwörterbüchern nachgeschlagen. Du kannst ankreuzen, welche verwendet werden; ausgeblendete Frequenzwörterbücher werden nicht geladen, blende sie also zuerst in der Wörterbuchverwaltung ein. Ohne Auswahl werden alle geladenen Wörterbücher verwendet.
   - **Notizfeld**: Das Feld, das `{frequency-harmonic-rank}` zugeordnet ist (FreqSort in Lapis), wird direkt gelesen – kein Wörterbuch-Nachschlagen, die schnellste Option.
3. Bei mehreren Wörterbüchern wählst du bei „**Mehrere Wörterbücher kombinieren**“: „Harmonisches Mittel“ oder „Niedrigster Rang“ (der beste Rang unter ihnen).
4. Um die Reihenfolge umzukehren, sodass seltene Wörter zuerst kommen, setze das Häkchen bei „**Seltene Wörter zuerst**“.
5. Klicke zuerst auf „**Vorschau**“: Sie zeigt dir, wie viele neue Karten es gibt, wie viele eine Frequenz haben, wie viele nicht (diese bleiben am Ende) und wie viele Positionen sich ändern. Dann klicke auf „**Anwenden**“.

Einige Regeln:

- **Nur neue Karten werden angefasst; Wiederholungskarten nie.** Eine Karte, die während des Umsortierens aufhört, neu zu sein, wird übersprungen.
- **Fehler lassen sich rückgängig machen**: „Letzte Neuordnung rückgängig machen“ stellt die vor der letzten Neuordnung gespeicherten Positionen wieder her; Karten, die du seitdem gelernt hast, bleiben, wo sie sind.
- **Die Reihenfolge neuer Karten im Stapel muss sequenziell sein**: Wenn die Stapeloptionen neue Karten zufällig sammeln / sortieren, werden die geschriebenen Positionen ignoriert. Stelle in Ankis Stapeloptionen die Sammel- / Sortierreihenfolge für neue Karten auf sequenziell.
- Schalte „**Nach dem Mining automatisch neu positionieren**“ ein, und die neuen Karten des Stapels werden etwa 30 Sekunden nach der zuletzt gemineden Karte nach Frequenz umsortiert, sodass du es nicht von Hand ausführen musst.
- **Unterstützte Backends**: AnkiConnect auf einem Computer, der mit Desktop-Anki verbunden ist (die AnkiConnect-Version muss die native API `scheduling.repositionNewCards` bieten; ältere Versionen zeigen „Diese AnkiConnect-Version kann neue Karten nicht neu positionieren“ – aktualisiere AnkiConnect), und die [Fushi-Wiederholung](/faq/srs.de), wenn sie dein Mining-Ziel ist. Bei einer Verbindung mit AnkiDroid / AnkiMobile ist die Funktion nicht verfügbar; sortiere am Computer um, nachdem die Karten synchronisiert wurden.

Die Wiederholungseinstellungen selbst stehen in [Was ist die Fushi-Wiederholung?](/faq/srs.de); für Anki finden sich die empfohlenen Einstellungen (FSRS, Umgang mit den Schaltflächen) in [Was sollte ich in Anki nach der Verbindung einrichten?](/faq/anki-basics.de)

## Häufige Probleme

- **Keine Frequenz im Popup**: Es ist kein Frequenzwörterbuch installiert oder es ist ausgeblendet; prüfe die Gruppe „Häufigkeit“ in der Wörterbuchverwaltung.
- **Manche Wörter haben keine Frequenz**: Die Liste enthält das Wort nicht oder führt eine andere Schreibweise / Lesung als die, die du gefunden hast (häufig bei Kana-Schreibweisen und Variantenkanji). Karten ohne Frequenz kommen beim Umsortieren ans Ende.
- **Die avg-Zahl weicht stark vom Wert eines Wörterbuchs ab**: Das harmonische Mittel neigt zum kleineren (häufigeren) Rang; tippe auf das Tag, um jedes Wörterbuch zu sehen, oder schalte „Worthäufigkeiten aggregieren“ aus.
- **Die Reihenfolge in Anki hat sich nach dem Umsortieren nicht geändert**: Prüfe, ob die Stapeloptionen eine zufällige Reihenfolge neuer Karten verwenden.
- **„Nur mit AnkiConnect verfügbar.“**: Du bist mit AnkiDroid / AnkiMobile verbunden; mache es an einem Computer mit Verbindung zu Desktop-Anki oder nutze bei der Fushi-Wiederholung „Reihenfolge neuer Karten → Nach Frequenz“.
