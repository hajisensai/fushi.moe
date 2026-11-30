---
title: "Wie funktioniert das Nachschlage-Popup von Fushi? Antippen zum Nachschlagen, Nachschlagen per Hover, Nachschlagen im Popup, Karten mit dem Plus erstellen"
description: "Tippe beim Anschauen von Anime oder beim Lesen von Light Novels und Manga auf ein Wort, und das Nachschlage-Popup öffnet sich: mehrere Wörterbücher in deiner Reihenfolge, Verben und Adjektive werden auf die Wörterbuchform zurückgeführt, Wörter in einer Definition lassen sich für eine weitere Suche antippen, ein Lautsprecher spielt das Wortaudio ab, und ein Plus legt eine Karte in der Fushi-Wiederholung (oder in Anki) an. Diese Seite erklärt jede Schaltfläche und jede Einstellung."
category: "Nachschlagen & Wörterbücher"
order: 120
date: 2026-11-30
lang: de
---

Jedes Nachschlagen in Fushi endet am selben Ort: im **Nachschlage-Popup**. Der Reader, Videountertitel, Manga-OCR-Text, das Galgame-Overlay, die Nachschlageseite auf dem Startbildschirm, das globale Nachschlagen am Desktop und die Browser-Erweiterung öffnen alle dasselbe Popup, mit derselben Wörterbuch-Reihenfolge, demselben Layout und demselben Plus zum Erstellen von Karten. Wenn du es einmal kennst, kennst du es überall.

Falls du noch keine Wörterbücher installiert hast, lies zuerst [Wie importiere ich Wörterbücher?](/faq/dictionaries.de) oder installiere einfach das [empfohlene Paket](/faq/pack.de). Ein leeres Popup bedeutet fast immer, dass noch kein Wörterbuch geladen ist.

## So löst du das Nachschlagen aus: Tippen, Hover, Shift

| Wo | Wie |
|---|---|
| Reader-Text, Video- / Anime-Untertitel, Manga-OCR-Text, Dialog-Overlay von Galgames | Das Wort **antippen** |
| Desktop (Windows / macOS / Linux) mit aktiviertem „Beim Überfahren nachschlagen“ | Die Maus auf einem Zeichen **ruhen lassen**, ein Klick ist nicht nötig |
| Browser-Erweiterung (beliebige Webseite) | **Shift gedrückt halten** und über das Wort fahren; siehe [Wie schlage ich Wörter im Browser nach?](/faq/browser-lookup.de) |
| Webseiten im integrierten „Browser“-Modul von Fushi | Das Wort **antippen** |
| Die Nachschlageseite auf dem Startbildschirm | Text eingeben oder einfügen und dann ein Wort darin antippen |

Was du antippst, ist eine **Position**, kein Wort: Fushi nimmt einen Textabschnitt ab dem angetippten Zeichen und übergibt ihn der Wörterbuch-Engine für eine Longest-Match-Suche, der längste passende Eintrag steht zuerst. Tippst du bei 食べられなかった auf das 食, erhältst du 食べる; tippst du auf das べ, beginnt der Abgleich ab べ. Am besten funktioniert es, wenn du das erste Zeichen eines Wortes antippst.

Die Einstellungen zum Auslösen findest du unter **Einstellungen → Nachschlagen → Auslöser fürs Nachschlagen**:

- **Beim Überfahren nachschlagen**: schlägt automatisch nach, wenn die Maus über einem Zeichen verweilt; kein Klick und kein Shift nötig. Löst höchstens eine Popup-Ebene aus. Nur am Desktop. Standardmäßig aus.
- **Beim Verlassen des Nachschlagens fortsetzen**: Nach einem Hover-Nachschlagen in einem Video schließt sich das Popup, sobald du den Zeiger vom Untertitel wegbewegst, und die Wiedergabe läuft weiter. Standardmäßig an; gilt nur für Nachschlagen, das per Hover gestartet wurde.
- **Nicht-japanischen Text scannen**: Ist die Option aus, endet die Auswahl bei nicht-japanischen Zeichen, statt benachbarte lateinische Buchstaben oder Ziffern mitzunehmen. Standardmäßig an. Lass sie an, wenn du eine andere Sprache als Japanisch lernst.
- **Maximale Wörterbuch-Stichwörter im Ergebnis**: wie viele Stichwörter ein Nachschlagen auflistet. Weniger bedeutet ein kürzeres Popup, mehr zeigt zusätzliche „könnte auch dieses Wort sein“-Kandidaten.

Außerdem pausiert „Bei Nachschlagen pausieren“ unter **Einstellungen → Nachschlagen → Aussprache & Feedback** (standardmäßig an) das Video bzw. Hörbuch, während du nachschlägst, und setzt es fort, wenn du das Popup schließt.

## Was im Popup steht: mehrere Wörterbücher, Flexionshinweise, Tonhöhe, Häufigkeit

Ein Eintrag liest sich grob von oben nach unten so:

1. **Stichwort und Lesung**, daneben ein **Lautsprecher** (Wortaudio abspielen) und ein **Plus** (Karte erstellen).
2. **Deflexions-Tags**: Du hast 食べられなかった angetippt, der Eintrag lautet 食べる, und kleine Tags dazwischen zeigen, welche Umwandlungen durchlaufen wurden (Potenzial, Verneinung, Vergangenheit …). Tags mit Erklärung zeigen beim Überfahren eine Vorschau und heften beim Klicken eine kurze Grammatiknotiz an.
3. **Tonhöhenakzent (Pitch Accent)**: nur mit installiertem Tonhöhen-Wörterbuch. Hoch-/Tief-Linien über der Lesung, gefolgt von Zahlen wie `[0]` oder `[2]`; siehe [Wie zeige ich den japanischen Tonhöhenakzent an?](/faq/pitch-accent.de)
4. **Häufigkeit**: nur mit installiertem Häufigkeitswörterbuch. Der Rang des Wortes in jeder Häufigkeitsliste; siehe [Was ist ein Häufigkeitswörterbuch?](/faq/frequency.de)
5. **Definitionen** aus jedem Wortwörterbuch, ein Wörterbuch nach dem anderen, in der Reihenfolge, die du in der Wörterbuchverwaltung festgelegt hast.

Mit vielen Wörterbüchern wird das Popup lang. Dafür gibt es unter **Einstellungen → Nachschlagen → Eintragsinhalt** ein paar Schalter:

- **Wörterbücher einklappen** (standardmäßig an): Jedes Wörterbuch startet eingeklappt; tippe auf seinen Titel, um es aufzuklappen. In Kombination mit „Zeilen automatisch aufklappen“ kannst du die erste Zeile oder die ersten beiden aufgeklappt lassen und den Rest eingeklappt.
- **Max. Wörterbuchspalten (auto-fill)**: ordnet die Wörterbuchfelder auf breiten Bildschirmen in mehreren Spalten an; schmale Bildschirme verwenden automatisch weniger Spalten.
- **Kompakte Glossare**: zeigt Glossar-Einträge fortlaufend in einer Zeile, getrennt durch „ | “, statt einen pro Zeile.
- **Ausdrucks-Tags anzeigen**: zeigt Wortart- bzw. Verwendungs-Tags an den Stichwörtern an.

Reihenfolge, Ausblenden und das Einklappen pro Wörterbuch findest du unter **Einstellungen → Nachschlagen → Wörterbücher**; Schriften und Farben stehen unter „Wörterbuch-Gestaltung“, wo sich jedes Wörterbuch einzeln gestalten lässt.

### Deflexion: warum ein flektiertes Wort trotzdem seine Wörterbuchform findet

Japanische Verben und Adjektive werden stark flektiert, und Wörterbücher führen nur die Grundform. Die Wörterbuch-Engine von Fushi bringt **Deflexionsregeln** mit: Sie geht den angetippten Text Schritt für Schritt rückwärts durch (なかった → ない → der Stamm vor der Verneinung → Grundform), schlägt jeden Kandidaten nach, übernimmt die Treffer ins Ergebnis und zeigt den Weg als die oben beschriebenen Tags.

Das gilt nicht nur für Japanisch. Fushi hat Deflexionsregeln für mehr als ein Dutzend Sprachen, darunter Japanisch, Englisch, Deutsch, Französisch, Spanisch, Koreanisch, Arabisch und Latein; Englisch behandelt zusätzlich unregelmäßige Formen und Phrasal Verbs (gave up → give up). Sprachen ohne Regeln lassen sich trotzdem nachschlagen, du musst nur die Grundform treffen. Welche Sprachen du nachschlagen kannst, hängt von den importierten Wörterbüchern ab; siehe [Nur für Japanisch?](/faq/languages.de)

## Wörter im Popup antippen: rekursives (verschachteltes) Nachschlagen

In einer Definition steht ein weiteres Wort, das du nicht kennst? **Tippe es direkt im Popup an.** Fushi legt ein neues Popup über das aktuelle und schlägt das neue Wort nach; im neuen Popup kannst du weiter antippen und dich Ebene für Ebene vorarbeiten. Yomitan-Nutzer nennen das rekursives Nachschlagen.

- Solange ein untergeordnetes Popup offen ist, **schließt** ein Tippen irgendwo im übergeordneten Popup (auch auf den Definitionstext) zuerst **die darüberliegenden Popups** und bringt dich zu dieser Ebene zurück; erst danach schlägt ein Tippen auf ein Wort im übergeordneten Popup etwas Neues nach. Ein versehentlicher Tipp auf eine tiefere Ebene wirft also nie die Ebene weg, die du gerade liest.
- Querverweise, die MDX-Wörterbücher in ihre Definitionen einbauen („→ siehe …“), führen die Suche ebenfalls im Popup erneut aus, statt es wegzunavigieren.
- In eigenständigen Nachschlage-Ansichten wie der Nachschlageseite auf dem Startbildschirm oder dem Nachschlagen aus der Zwischenablage hat die obere Leiste des Popups außerdem die Schaltflächen „Zurück“ und „Vor“, um zwischen den nachgeschlagenen Wörtern zu wechseln.
- Das globale Nachschlagen am Desktop (die Nachschlagekarte außerhalb von Fushi) unterstützt ebenfalls Verschachtelung; siehe [Kann ich in jeder App auf meinem Computer Wörter nachschlagen?](/faq/global-lookup.de)

Die einzige Ausnahme ist „Beim Überfahren nachschlagen“: Hovern löst höchstens eine Popup-Ebene aus, sonst würde schon das Wischen mit der Maus über eine Definition eine Kette von Popups auslösen. Um weiter vorzudringen, tippe.

## Karten mit dem Plus erstellen: ein Tipp, eine Karte

Das **Plus** neben einem Eintrag ist die Schaltfläche zum Erstellen von Karten. Karten landen standardmäßig in der integrierten [Fushi-Wiederholung](/faq/srs.de), Anki ist nicht nötig. Wenn du lieber bei Anki bleiben möchtest, stelle unter **Einstellungen → Kartenerstellung** das **Mining-Ziel** auf **Anki** und verbinde es (siehe [Wie verbinde ich Anki?](/faq/anki.de)); auch die obere Leiste des Nachschlage-Popups kann es vorübergehend umschalten. Eine Karte enthält automatisch Stichwort, Lesung, Definition, Wortaudio, Tonhöhenakzent und Häufigkeit sowie den **Satz**, in dem du warst, einen Screenshot oder Videoclip und das Original-Audio. Welche Angabe in welches Feld kommt, bestimmt **Einstellungen → Kartenerstellung → Feldzuordnungen**. Der Standard-Notiztyp „Fushi-Karte“ der Fushi-Wiederholung und das Lapis-Deck, das Fushi für Anki anlegt, brauchen keine Konfiguration.

Ein paar leicht zu übersehende Details:

- **Die Definition eines bestimmten Wörterbuchs als Hauptdefinition verwenden**: Halte den Titel dieses Wörterbuchs gedrückt; er wird fett in der Akzentfarbe, um die Auswahl anzuzeigen. Wenn du jetzt eine Karte erstellst, nutzt das Feld für die Hauptdefinition dieses Wörterbuch statt des ersten.
- **Das Wort ist schon als Karte vorhanden**: Das Plus wird zu einem ✓. Beim Antippen kannst du wählen: welche vorhandene Karte überschrieben werden soll, sie in der Fushi-Wiederholung ansehen / öffnen (bei Anki in Anki öffnen), eine neue doppelte Karte hinzufügen oder abbrechen.
- **Falscher Satz / noch einen Satz dazu**: „**Erweitertes Mining**“ im Popup öffnet ein Panel, in dem du „Vorherigen hinzufügen“, „Nächsten hinzufügen“ oder „Satz bearbeiten“ kannst, und, falls Audio vorhanden ist, eine Vorschau davon; danach drückst du „Mining bestätigen“. Du kannst auch zuerst mehrere Sätze mit „Diesen Satz zur Karte hinzufügen“ sammeln und daraus eine einzige Karte machen.
- **Du nutzt Anki und es läuft nicht**: Die Karte geht nicht verloren; sie wartet in der Warteschlange und wird gesendet, sobald Anki wieder erreichbar ist.

Die vollständige Anleitung zur ersten Karte steht in [Wie erstelle ich meine erste Karte?](/faq/first-card.de), das Wiederholen behandelt [Kann ich ohne Anki wiederholen?](/faq/srs.de); wenn du Anki nutzt, stehen die empfohlenen Einstellungen in [Was sollte ich nach dem Verbinden in Anki einrichten?](/faq/anki-basics.de)

## Tastatur, Maus und Gamepad

- Das **Mausrad** scrollt das Popup; **Alt + Mausrad** springt zum vorherigen / nächsten Eintrag. Die Scrollgeschwindigkeit ist „Popup-Scrollgeschwindigkeit“ unter Einstellungen → Nachschlagen.
- Die Tastenkürzel-Gruppe „Wörterbuch-Popup“ (wirkt, solange der Zeiger über einem Wörterbuch-Popup steht) enthält „Wortaudio abspielen“, „Karte erstellen (Mining)“, „Vorheriger Worteintrag“ und „Nächster Worteintrag“; du kannst sie unter **Einstellungen → Allgemein → Tastatur und Gamepad → Tastenkürzel** neu belegen.
- Am Gamepad wechseln standardmäßig das Steuerkreuz oben/unten die Einträge.
- Auf dem Smartphone kannst du das Popup wegwischen; ob Wischen es schließt, die Wisch-Empfindlichkeit und die „Popup-Schließanimation“ findest du alle unter Einstellungen → Nachschlagen → Popup-Fenster.

## Popup zu groß, zu klein oder verdeckt den Text

**Einstellungen → Nachschlagen → Popup-Fenster**:

- **Maximale Popup-Breite / Maximale Popup-Höhe**: Größe des Popups; am Desktop ändert auch das Ziehen der unteren rechten Ecke des Popups diese Werte. Romane, Manga und Videos teilen sie sich.
- **Am unteren Rand angedocktes Popup**: Statt dem Wort zu folgen, wird das Popup als Panel in voller Breite am unteren Bildschirmrand fixiert. Es lässt sich je Kontext aktivieren (In Romanen andocken / In Manga andocken / In Videos andocken / In Spielen andocken), ideal zum Lesen von Romanen im Hochformat auf dem Smartphone.
- **Sofortiges Popup-Scrollen**: für E-Ink-Displays; das Popup springt um eine feste Strecke, ohne Scroll-Animation.
- In vertikalen Romanen wird das Popup links oder rechts der aktuellen Spalte platziert, damit es die Spalte, die du liest, nicht verdeckt.

## Häufige Probleme

- **Antippen bewirkt nichts / das Popup ist leer**: Prüfe, ob Wörterbücher importiert und nicht ausgeblendet sind; gib ein häufiges Wort auf der Nachschlageseite des Startbildschirms ein. Findet sich dort nichts, liegt es am Wörterbuch.
- **Das Ergebnis ist immer nur ein einzelnes Zeichen**: Wahrscheinlich hast du die Mitte oder das Ende des Wortes angetippt; tippe auf sein erstes Zeichen. Oder dir fehlt ein Wörterbuch für diese Art von Wörtern.
- **Der Text im Popup ist zu klein**: Die obere Leiste des Popups hat Schaltflächen für größeren / kleineren Wörterbuchtext, und die Einstellungen enthalten „Wörterbuch-Schriftgröße“.
- **Mehrere Wörterbücher wiederholen denselben Inhalt**: Schiebe die, die du selten liest, weiter nach unten und klappe sie ein; siehe [Wie importiere ich Wörterbücher?](/faq/dictionaries.de)
