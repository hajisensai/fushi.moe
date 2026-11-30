---
title: "Was ist Anki? Welche Version installiere ich? Wie sieht eine Karte aus und wie wiederhole ich?"
description: "Fushi nutzt standardmäßig die eingebaute Fushi-Wiederholung; Anki ist die Alternative. Anki ist eine kostenlose Software für verteiltes Wiederholen (SRS): Wenn du dich dafür entscheidest, macht Fushi aus nachgeschlagenen Wörtern Karten und Anki plant die Wiederholungen nach deiner Vergessenskurve. Auf dem Desktop installierst du die offizielle Version von apps.ankiweb.net (veraltete Downloads von Drittseiten brechen den Import), auf Android AnkiDroid, auf iOS das kostenpflichtige AnkiMobile. Mit Vorder- und Rückseite der Lapis-Karte und dem täglichen Ablauf."
category: "Wiederholen & Karten erstellen"
order: 56.7
date: 2026-11-30
lang: de
---

## Was Anki ist

**Anki** (vom japanischen 暗記, „Auswendiglernen") ist eine kostenlose Software für **verteiltes Wiederholen** (SRS): Du machst aus Dingen, die du dir merken willst, Karten, und Anki zeigt dir jede Karte kurz vor dem Vergessen wieder – Karten, die du gut kennst, kommen immer seltener, Karten, die du oft verfehlst, kommen häufig zurück. Maximales Behalten bei minimaler Wiederholungszeit: Verteiltes Wiederholen ist das eine Stück „aktives Lernen", auf das Immersion nicht verzichten kann, und genau das leistet die Fushi-Wiederholung (oder Anki).

Wie es mit Fushi zusammenhängt: Wenn du Anki nutzt, **erstellt Fushi die Karten und Anki wiederholt sie.** Beim Schauen oder Lesen wird ein nachgeschlagenes Wort mit einem Tipp auf das Plus zu einer Karte mit Satz, Audio und Screenshot und an Anki gesendet; jeden Tag öffnest du Anki und arbeitest durch, was fällig ist.

**Fushis Standard ist nicht Anki, sondern die eingebaute Fushi-Wiederholung**: Seit 3.4 gehört sie auf allen fünf Plattformen zu Fushi (Tab „Wiederholen"), und wenn „Mining-Ziel" auf „Fushi-Wiederholung" steht, brauchst du Anki gar nicht; siehe [Kann ich ohne Anki wiederholen?](/faq/srs.de). Anki ist die Alternative, und dieser Artikel richtet sich an alle, die sie wählen: Wenn du Anki gewohnt bist, AnkiWeb und geteilte Decks nutzen oder einfach in AnkiDroid / AnkiMobile / Desktop-Anki wiederholen willst, installiere es wie unten beschrieben.

## Welche Version installieren

| Gerät | Installieren | Hinweise |
|---|---|---|
| Windows / macOS / Linux | **Anki Desktop** | Von der offiziellen Seite [apps.ankiweb.net](https://apps.ankiweb.net/), kostenlos; danach das Add-on [AnkiConnect](https://ankiweb.net/shared/info/2055492159) hinzufügen, über das Fushi Karten sendet |
| Android | **AnkiDroid** | Google Play oder [GitHub](https://github.com/ankidroid/Anki-Android/releases), kostenlos |
| iOS / iPadOS | **AnkiMobile** | App Store, einmaliger Kaufpreis (einige zehn Dollar) – so finanziert das offizielle Projekt die Entwicklung |

**Lade nur von der offiziellen Seite und den oben genannten Stellen herunter.** Suchergebnisse führen oft zu Drittanbieter-Spiegeln mit **jahrealten** Versionen – die klassischen Folgen: Ein geteiltes Deck (`.apkg`) lässt sich nicht importieren, das von Fushi erstellte Lapis-Deck wird nicht erkannt, der FSRS-Schalter ist nirgends zu finden. Ist das passiert, deinstalliere und installiere neu von der offiziellen Seite; deine Daten bleiben erhalten (sie liegen in `collection.anki2`, das eine Neuinstallation behält – zur Sicherheit vorher in Anki über Datei → Exportieren ein Backup anlegen).

Mehrere Geräte: Lege ein kostenloses **AnkiWeb**-Konto an, melde dich auf Desktop und Handy an und synchronisiere nach jeder Sitzung. Karten, die Fushi am PC erstellt hat, kannst du dann auch am Handy wiederholen.

Nach der Installation verbindest du es mit Fushi: [Wie verbinde ich Anki?](/faq/anki.de)

## Wie eine Karte aussieht

Das Deck, das Fushi mit einem Tipp erstellt, nutzt den Notiztyp **Lapis** (eine der gängigsten japanischen Kartenvorlagen in der Immersions-Community). Eine Karte hat zwei Seiten:

**Vorderseite**: ein Wort, darunter als Hinweis der Satz, aus dem du es übernommen hast (Fushis Standard-Kartentyp „Wort + Satz").

```
   気配
 （ふと誰かの気配を感じた。）
```

Deine Aufgabe: das Wort ansehen und sich an Lesung und Bedeutung erinnern; der Satz erinnert dich nur daran, wo du es getroffen hast. **Die Vorderseite hat bewusst weder Audio noch Definition** – wenn du dem Wort in Untertiteln oder einem Buch begegnest, bekommst du auch nur das Wort und seinen Satz. Für eine Vorderseite nur mit dem Wort siehe die Kartentypen in [der Lapis-Vorlage](/faq/lapis-template.de).

**Rückseite** (nach dem Umdrehen, von oben nach unten):

- das Wort + Furigana + **Tonhöhenakzent** (Pitch Accent; wo die Tonhöhe steigt und fällt);
- **Aussprache**: das Audio des Wortes aus deiner Aussprachebibliothek;
- **der Satz**: die Dialogzeile oder der Text, aus dem du es übernommen hast, mit hervorgehobenem Wort, neben dem **Screenshot** dieses Moments und dem **Audio** dieser Zeile;
- **Definition**: der Eintrag aus dem Wörterbuch, das du im Nachschlage-Popup gewählt hast, oder aus dem ersten, wenn du keins gewählt hast;
- Häufigkeit und weitere Zusatzinfos.

Wo Satz, Bild und Audio auf der Rückseite stehen und wie sie hervorgehoben werden, stellst du in Fushis **Einstellungen → Kartenerstellung** unter „Lapis-Kartenstil" ein – du musst den Vorlagencode von Anki nicht anfassen. Lapis unterstützt auch „Satzkarten" (ganzer Satz auf der Vorderseite, das fettgedruckte Wort erraten); das ist ein Feldschalter in der Vorlage für später.

## Die tägliche Wiederholung

1. Öffne Anki und tippe auf das von Fushi erstellte Deck.
2. Es zeigt **die heute fälligen Karten** und **eine festgelegte Zahl neuer Karten** (standardmäßig 20 neue pro Tag, in den Deck-Optionen änderbar; 10–20 sind ein guter Bereich – Regelmäßigkeit schlägt Menge).
3. Pro Karte: Vorderseite ansehen und erinnern → umdrehen → „Nochmal" oder „Gut" drücken (welche Taste wann: [Wie benutze ich Anki?](/faq/anki-basics.de)).
4. Zeigt das Deck 0, bist du fertig – meist 15–30 Minuten. Zu viele Karten gemacht? Senke die Zahl der neuen Karten; hör nur nicht auf.

**Karten stammen immer aus dem, was du selbst schaust und liest.** Lade nicht das „N1-Vokabeldeck" von jemand anderem als Hauptnahrung herunter – diese Wörter kommen ohne deinen Kontext und sind langsame, öde Arbeit; die einzige Ausnahme ist ein Starterdeck für absolute Anfänger wie [Kaishi 1.5k](/de/immersion).

## Häufige Situationen

- **Fehler beim Deck-Import / „nicht unterstütztes Dateiformat"**: ein veraltetes Anki von einer Drittseite; installiere die neueste Version von der offiziellen Seite neu.
- **Fushi meldet, dass es Anki nicht erreicht**: Auf dem Desktop muss Anki laufen und AnkiConnect installiert sein; für Handys siehe [Anki verbinden](/faq/anki.de).
- **Karten kommen leer an / Felder verschoben**: Ordne die Felder in Fushis **Einstellungen → Kartenerstellung** neu zu oder lass Fushi das Lapis-Deck neu erstellen.
- **Wiederholungen haben sich zu Hunderten gestaut**: Senke die neuen Karten, aktiviere [FSRS](/faq/anki-basics.de) und mach dann normal weiter – ein Rückstau ist das Bild einer abgebrochenen Gewohnheit, kein Softwareproblem.
