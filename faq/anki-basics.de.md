---
title: "Wie benutze ich Anki? FSRS, die vier Buttons und Audio auf der Vorderseite"
description: "Für alle, die in Anki wiederholen (Fushis Standard ist die eingebaute Fushi-Wiederholung, deren Planung von Anfang an eingerichtet ist). Drei Dinge, die du nach dem Verbinden von Anki einmal erledigst: den Scheduler auf FSRS umstellen (standardmäßig aus; die Schritte stehen im Einführungsassistenten), beim Wiederholen nur „Again“ und „Good“ benutzen und auf der Kartenvorderseite nur das Wort und seinen Satz lassen, niemals Audio. Fushi kann außerdem neue Anki-Karten nach Häufigkeit umsortieren (AnkiConnect) und mehrere Untertitelzeilen zu einer Karte zusammenfassen."
category: "Wiederholen & Karten erstellen"
order: 59
date: 2026-11-30
lang: de
---

Standardmäßig nutzt Fushi die eingebaute [Fushi-Wiederholung](/faq/srs.de). Ihre Planung verwendet standardmäßig RWKV, FSRS-7 ist als Option wählbar, und es ist keine weitere Einrichtung nötig. Dieser Artikel ist für alle, die sich für Anki entschieden haben. Nachdem du [Anki verbunden](/faq/anki.de) und [deine erste Karte erstellt](/faq/first-card.de) hast, lohnt es sich, ein paar Dinge in Anki selbst von Anfang an richtig einzustellen. Das sind Einstellungen von Anki, nicht von Fushi.

## 1. Den Algorithmus auf FSRS umstellen

Anki bringt **FSRS** mit, einen der besten Algorithmen für verteilte Wiederholung, aber er ist **standardmäßig ausgeschaltet**. Solange du ihn nicht aktivierst, wirst du nach SM-2 geplant, einem Algorithmus von vor über dreißig Jahren. FSRS sagt anhand deines tatsächlichen Wiederholungsverlaufs voraus, wann du etwas vergisst, und erreicht dieselbe Behaltensrate mit weniger Wiederholungen.

Fushis Einführungsassistent hat genau dafür einen Schritt (**Einstellungen → Allgemein → Erste-Schritte-Anleitung**, der Schritt „Anki einrichten“, nachdem du unter „Wie du wiederholst“ Anki gewählt hast):

1. In Anki am Desktop klickst du auf das Zahnrad neben dem Stapel → **Optionen** (AnkiDroid 2.17+ / AnkiMobile: Stapel lange drücken → Optionen);
2. scrolle ganz nach unten zum Block **FSRS** und schalte ihn ein. Das gilt für die gesamte Sammlung, einmal reicht;
3. klicke auf **Optimieren** und speichere. Mit weniger als etwa tausend Wiederholungen schlagen die Standardparameter SM-2 bereits; optimiere erneut, sobald du mehr hast.

Wenn FSRS aktiv ist, **lass die Finger vom Zeitplan**: Eine Karte, die um mehrere Wochen nach hinten geschoben wurde, ist das Ergebnis der Berechnung des Algorithmus. Wenn du ihm nicht traust, benutze ihn nicht. Beeinflussen dich die Zeiten für die „nächste Wiederholung“ auf den Buttons, blende sie in Ankis Einstellungen aus.

## 2. Nur zwei der vier Buttons benutzen

Erinnere dich an die Rückseite, während du die Vorderseite ansiehst, dreh die Karte um, prüfe und drücke dann:

| Erinnerung | Drücke |
|---|---|
| Nicht erinnert oder falsch erinnert | **Again** (Button 1) |
| Gewusst, aber nur mit großer Mühe | Hard (Button 2) – nie drücken, wenn du es falsch hattest |
| Ziemlich leicht gewusst | **Good** (Button 3), der, den du am häufigsten brauchst |
| Absolut sicher gewusst | Easy (Button 4), selten |

Unsicher? Nimm einfach **1 und 3**. Ein versehentliches „Hard“ oder „Easy“ kostet mehr, als sie nicht zu benutzen. Die Fushi-Wiederholung hat dieselben vier Buttons, und in ihren Stapeleinstellungen lässt sich „Schaltflächen ‚Schwer‘ und ‚Einfach‘ ausblenden“ aktivieren.

## 3. Kein Audio auf der Vorderseite

Die Vorderseite enthält **das Wort** und den **Satz**, aus dem es stammt, aber kein Audio. Das ist der Standard des Lapis-Stapels, den Fushi anlegt: oben das Wort, darunter der Satz als Hinweis (Kartentypen werden in [der Lapis-Vorlage](/faq/lapis-template.de) erklärt). Mit Audio auf der Vorderseite würdest du üben, ob du die Bedeutung aus dem Klang abrufen kannst, und nicht, ob du Lesung und Bedeutung beim Anblick des Wortes abrufen kannst – und genau Letzteres passiert in Untertiteln und Büchern. Audio gehört auf die Rückseite; hör es dir nach dem Umdrehen an.

## 4. Was Fushi hier für dich tun kann

- **Neue Karten nach Häufigkeit umsortieren**: Unter **Einstellungen → Kartenerstellung** gibt es „Neue Karten nach Frequenz ordnen“. Die Funktion sortiert neue Karten danach, wie häufig das Wort ist, anhand deiner Frequenzwörterbücher (oder des FreqSort-Felds von Lapis): häufige Wörter zuerst, seltene später. Führe sie nach einer Mining-Sitzung aus und nutze „Letzte Neuordnung rückgängig machen“, falls etwas schiefging. Ist „Nach dem Mining automatisch neu positionieren“ aktiv, läuft sie etwa 30 Sekunden nach deiner letzten Karte von selbst. Auf Anki-Seite brauchen beide AnkiConnect (Desktop-Anki); bei der Fushi-Wiederholung stellst du einfach die „Reihenfolge neuer Karten“ des Stapels auf „Nach Frequenz“.
- **Mehrere Zeilen, eine Karte**: Erstreckt sich eine Dialogzeile über zwei oder drei Untertitel-Cues, wähle sie vor dem Mining in der Untertitelliste per **Mehrfachauswahl** aus; Satz und Audio decken dann die gesamte Spanne ab. Auch beim Nachschlagen werden benachbarte Cues zusammengeführt.
- **Wie viele pro Tag**: Weniger ist besser. Täglich zehn oder so neue Karten, während du weiterschaust, sind besser als hundert an einem Tag und am nächsten keine Wiederholungen. Welche Wörter eine Karte verdienen, steht in [der ersten Karte](/faq/first-card.de).
- **Die Vorlage**: Der von Fushi angelegte Stapel nutzt Lapis. Die Feldzuordnung findest du unter **Einstellungen → Kartenerstellung**, und auch dein eigener Notiztyp lässt sich zuordnen.

## Häufige Situationen

- **Fehler beim Stapelimport**: Höchstwahrscheinlich ein veraltetes Anki von einer Drittanbieter-Seite. Installiere die offizielle Version von [apps.ankiweb.net](https://apps.ankiweb.net/).
- **Karten landen im falschen Stapel / Felder sind leer**: Prüfe die Stapel- und Feldzuordnung unter **Einstellungen → Kartenerstellung**; bei einem Wechsel des Notiztyps muss neu zugeordnet werden.
- **Am Handy erstellte Karten sollen ins Desktop-Anki**: Nutze „An gekoppeltes Gerät senden“ aus [Fushi Interconnect](/faq/interconnect.de); weitere Möglichkeiten (ausstehende Karten, Synchronisieren ohne installiertes Anki) findest du unter [Wie verbinde ich Anki?](/faq/anki.de).
