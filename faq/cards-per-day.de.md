---
title: "Wie viele neue Karten pro Tag? Wie lange sollte ich wiederholen? Was tun bei einem Rückstand?"
description: "Wer beim Anime-Schauen Karten erstellt, kommt mit 5–20 neuen Karten pro Tag und 15–30 Minuten Wiederholung gut aus, und eine Ziel-Behaltensrate von 70–80 % senkt die Wiederholungslast spürbar. Neue Karten bestimmen die Wiederholungslast zwei bis drei Wochen später, und zu viele davon sind der häufigste Grund, das Wiederholen aufzugeben; bei einem Rückstand pausierst du neue Karten und arbeitest ihn täglich ein Stück ab. Gilt für die integrierte Wiederholung von Fushi und für Anki."
category: "Lernmethode"
order: 403
date: 2026-11-30
lang: de
---

Fast alle, die mit Spaced Repetition anfangen ([Fushi-Wiederholung](/faq/srs.de) oder Anki), machen denselben Fehler: An einem motivierten Tag fügen sie Dutzende oder gar hundert neue Karten hinzu, zwei bis drei Wochen später beginnt jede Sitzung mit Hunderten fälligen Wiederholungen, und eines Tages öffnen sie ihre Wiederholungen einfach nicht mehr. Diese Seite behandelt, wie viele Karten du hinzufügen solltest, wie lange du wiederholen solltest und wie du dich erholst, wenn sich ein Rückstand aufgebaut hat. Die Einstellungen zur Planung stehen in [Was ist die Fushi-Wiederholung?](/faq/srs.de) und [Was macht die RWKV-Planung besser?](/faq/rwkv.de) (für Anki siehe [Wie benutze ich Anki?](/faq/anki-basics.de)); diese Seite geht nur um die Menge.

## Wie viele neue Karten pro Tag?

**Empfohlen sind 5–20 neue Karten pro Tag**, derselbe Bereich wie im [Immersions-Leitfaden](/de/immersion). Wo du landest, hängt davon ab, wie viel Wiederholungszeit du jeden Tag verlässlich aufbringen kannst:

- Wenig Zeit oder gerade erst angefangen: 5–10.
- Etwa eine halbe Stunde Wiederholung pro Tag: 10–20.
- Du willst mehr: Bleib ein bis zwei Monate stabil, sieh dir an, wo sich deine Wiederholungslast einpendelt, und erhöhe dann schrittweise.

In den Deck-Einstellungen der Fushi-Wiederholung heißt das „Neue Karten pro Tag“ (in den Deck-Optionen von Anki: Neue Karten/Tag, Standard 20). Das ist eine Obergrenze, kein Soll, das du erfüllen musst: Heute nur 5 zu lernen ist völlig in Ordnung.

Warum so zurückhaltend? Weil **die Zahl der neuen Karten nicht die Arbeit von heute bestimmt, sondern deine tägliche Arbeit in den folgenden Wochen.** Nachdem du eine Karte gelernt hast, kommt sie in den nächsten Wochen mehrmals in wachsenden Abständen wieder. Jede zusätzliche Karte von heute wird zu einer Reihe von Wiederholungen, die sich über die kommenden Wochen verteilen. Die Wiederholungslast hinkt den neuen Karten deshalb immer zwei bis drei Wochen hinterher; wenn du merkst „das sind viele Wiederholungen“, sind die zusätzlichen Karten längst angekommen – darum sind zu viele neue Karten der Grund, aus dem die meisten das Wiederholen aufgeben.

## Wie lange sollte ich täglich wiederholen?

**15 bis 30 Minuten pro Tag, aber konsequent.** Das schlägt eine gelegentliche Zwei-Stunden-Sitzung, denn Spaced Repetition lebt davon, dass du am Tag der Fälligkeit wiederholst – ein paar Tage auszusetzen schadet viel mehr, als täglich etwas weniger zu machen.

Einige praktische Gewohnheiten:

- **Erst Wiederholungen, dann neue Karten.** Arbeite ab, was fällig ist, und füge neue Karten nur hinzu, wenn du noch Energie hast.
- **An schlechten Tagen nur fünf Minuten.** Fünf Minuten zählen. Langsam ist in Ordnung, solange du nicht abbrichst – ist die Gewohnheit einmal gerissen, kostet der Neustart weit mehr, als man denkt.
- **Grübele nicht bei der Wiederholung.** „Nochmal“ und „Gut“ sind alle Tasten, die du brauchst; wenn dir eine Karte nicht einfällt, drück Nochmal, statt eine halbe Minute draufzustarren.
- **Behalte die Zeit pro Karte im Blick.** Braucht eine Karte regelmäßig ewig, liegt das Problem meist an der Karte selbst (Satz zu schwer, Definition zu lang), nicht an deinem Gedächtnis.

## Die Last über die Ziel-Behaltensrate steuern

Planer haben eine Einstellung für die Behaltensrate: den Anteil der Karten, an die du dich erinnern willst, wenn sie auftauchen. Je höher du sie setzt, desto öfter kommen Karten wieder und desto größer ist die Last; setzt du sie etwas niedriger, werden die Abstände länger und die Wiederholungen weniger – dafür fallen dir mehr Karten nicht ein, wenn sie erscheinen.

Der Immersions-Leitfaden empfiehlt, sie auf **70–80 %** zu setzen. Die Begründung: Wenn du beim Schauen lernst, bekommst du außerhalb deiner Wiederholungen enorm viel Input und begegnest vielen dieser Wörter immer wieder in Serien und Büchern, sodass die Wiederholungen nicht allein jede Karte mit sehr hoher Abrufrate halten müssen. Überlass diesen Teil dem Input, und das Wiederholen wird viel leichter. Sobald der Planer übernimmt, hör auf, den Zeitplan von Hand zu ändern, und vertraue den berechneten Abständen.

**Fushi-Wiederholung** ([Was ist die Fushi-Wiederholung?](/faq/srs.de)): „Ziel-Behaltensrate“ in den Deck-Einstellungen ist dieser Parameter, und sowohl das standardmäßige RWKV als auch das optionale FSRS-7 planen danach; „Neue Karten pro Tag“ steht auf derselben Seite. Bei FSRS-7-Decks kannst du „Neue Karten an Wiederholungslast anpassen“ einschalten, sodass weniger neue Karten kommen, wenn viel fällig ist; RWKV-Decks passen sich nicht an die Last an und zeigen immer das volle Limit neuer Karten, und eine Ziel-Behaltensrate über deiner tatsächlichen Erfolgsquote lässt die Wiederholungen explodieren – siehe [Was macht die RWKV-Planung besser?](/faq/rwkv.de).

**Wenn du lieber bei Anki bleibst**: Wenn du noch den alten Standardalgorithmus von Anki nutzt, stell zuerst auf **FSRS** um (Schritte in [Wie benutze ich Anki?](/faq/anki-basics.de)). FSRS sagt anhand deines eigenen Wiederholungsverlaufs voraus, wann du etwas vergisst, und erreicht dieselbe Behaltensrate mit weniger Wiederholungen; in Anki heißt die obige Einstellung „Gewünschte Behaltensrate“ (desired retention).

## Fushi-Funktionen, mit denen du die Menge steuerst

- **Häufige Wörter zuerst**: Stellst du bei der Fushi-Wiederholung die „Reihenfolge neuer Karten“ des Decks auf „Nach Frequenz“, kommen neue Karten nach dem Frequenzrang, der beim Erstellen auf jeder Karte gespeichert wurde, häufige Wörter zuerst. So sind die gut zehn Karten, die du täglich lernst, immer die häufigsten Wörter, und seltene rücken nach hinten – sie später oder nie zu lernen kostet wenig. Bei Anki schreibt „Neue Karten nach Frequenz ordnen“ unter **Einstellungen → Kartenerstellung** die Lernreihenfolge der neuen Karten eines Decks neu, sodass häufige Wörter zuerst kommen; Wiederholungskarten werden nie angerührt. Als Frequenzquelle dienen deine installierten Frequenzwörterbücher oder das FreqSort-Feld von Lapis; du kannst vorher eine Vorschau ansehen und bei Bedarf „Letzte Neuordnung rückgängig machen“, und ist „Nach dem Mining automatisch neu positionieren“ aktiv, ordnet Fushi das Deck etwa 30 Sekunden nach deiner zuletzt erstellten Karte neu. Auf der Anki-Seite funktionieren beide nur mit AnkiConnect (Anki für den Desktop); außerdem hat die Neuordnung keine Wirkung, wenn die Deck-Optionen in Anki eine zufällige Reihenfolge neuer Karten nutzen – stell die Sammel-/Sortierreihenfolge neuer Karten auf fortlaufend.
- **Batch-Mining** (Anki): Wenn aktiv, werden Karten zuerst auf dem Gerät gespeichert und später gesammelt an Anki geschickt. Praktisch, um beim Schauen auf dem Handy Karten zu erstellen und sie später am Computer zu bearbeiten – und um spontan erstellte Karten zu löschen, bevor sie gesendet werden.
- **Mehrere Zeilen in einer Karte**: Erstreckt sich eine Zeile über mehrere Untertitel, wähle sie in der Untertitelliste gemeinsam aus und erstelle einmal eine Karte statt mehrerer.
- **Weniger minen**: Die wirksamste Mengensteuerung passiert im Moment des Minings. Erstelle nur Sätze, in denen genau ein Wort unbekannt ist, und überspring Sätze, die du gar nicht verstehst – siehe [Was ist Sentence Mining?](/faq/sentence-mining.de)

## Was tun bei einem Rückstand?

Hunderte oder Tausende Wiederholungen aufgelaufen? Keine Panik, und lösch das Deck nicht, um neu anzufangen. Geh in dieser Reihenfolge vor:

1. **Stopp zuerst neue Karten.** Setz das Limit für neue Karten pro Tag im Deck vorerst auf 0 oder hör in Fushi eine Weile auf zu minen. Solange neue Karten nachkommen, wächst der Rückstand nur weiter.
2. **Leg eine tägliche Wiederholungsmenge fest** und arbeite sie über mehrere Tage bis ein, zwei Wochen ab. Hunderte Karten an einem Tag abzuarbeiten ist erschöpfend und verleitet zu unachtsamen Antworten; deine normale Wiederholungszeit reicht.
3. **Mach zuerst die zuletzt fälligen Karten.** Karten, die lange überfällig sind, sind vermutlich schon vergessen, und ein, zwei Tage mehr machen kaum einen Unterschied; frisch fällige Karten profitieren am meisten von einer rechtzeitigen Wiederholung. RWKV-Decks der Fushi-Wiederholung ignorieren Fälligkeitsdaten und zeigen die Karten, die du am ehesten vergisst, ohnehin zuerst, dort kannst du diesen Schritt auslassen.
4. **Drück Nochmal, wenn du es nicht wusstest.** Nach einem Rückstand kommen viele Karten nicht zurück – das ist normal. Drück nicht Gut, nur um die Karte nicht mehr zu sehen. Der Planer (RWKV, FSRS) plant anhand deiner echten Antworten neu.
5. **Räum nutzlose Karten auf.** Wenn sich eine Karte nicht mehr lohnt (zu selten, Satz zu schwer, aus Versehen erstellt), setz sie in der Fushi-Wiederholung (oder in Anki) aus oder lösch sie, statt Wiederholungszeit darauf zu verwenden.
6. **Hol neue Karten zurück, wenn der Rückstand weg ist**, und fang niedriger an als vorher – warst du bei 20, beginn mit 10 und erhöhe, sobald alles stabil ist.

Ein Rückstand entsteht fast immer durch zu viele neue Karten oder eine Pause von ein paar Tagen. Ist er abgebaut, mach lieber täglich ein bisschen, statt das Limit wieder voll auszuschöpfen.

## Häufige Fragen

- **Zählen fertige Decks und meine eigenen Karten getrennt?** Zähl sie zusammen. Ob die Karten aus einem Einsteigerdeck wie Kaishi oder aus dem Mining von Anime stammen: Halte die Gesamtzahl neuer Karten pro Tag im Bereich 5–20. Anfangs darf das fertige Deck die meisten Plätze belegen; sobald dein Grundwortschatz steht, gib sie nach und nach an deine selbst erstellten Karten ab.
- **Kann ich am Wochenende mehr lernen?** Schau gern mehr und sammle mehr Input – aber verdopple nicht schubweise die neuen Karten: Sie kommen zwei bis drei Wochen später an ein paar Tagen alle gemeinsam wieder.
- **Ist es normal, dass die Wiederholungszeit immer weiter wächst?** Eine Weile am Anfang steigt die Wiederholungslast mit den neuen Karten und flacht dann allmählich ab. Steigt sie darüber hinaus weiter, als du verkraften kannst, senk das Limit für neue Karten.
