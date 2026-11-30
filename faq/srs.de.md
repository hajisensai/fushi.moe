---
title: "Was ist die Fushi-Wiederholung? Kann ich ohne Anki wiederholen?"
description: "Die integrierte Spaced Repetition von Fushi (der Tab „Wiederholen“) ist die empfohlene Standardmethode zum Wiederholen: Decks, Planung mit RWKV / FSRS-7 und Synchronisierung zwischen Geräten. Karten, die du erstellst, landen direkt in der Wiederholung, ohne dass Anki installiert sein muss. Anki-Pakete (.apkg / .colpkg) sowie CSV- / TSV- / TXT-Dateien lassen sich importieren. In stabilen Versionen seit 3.4.0 enthalten; Anki bleibt als Alternative verfügbar."
category: "Wiederholen & Karten erstellen"
order: 55.5
date: 2026-11-30
lang: de
---

Ja. Fushi hat eine eigene Spaced Repetition, den Tab **Wiederholen** in der Navigationsleiste: Karten, die du beim Nachschlagen von Wörtern erstellst, landen direkt in den Decks und werden standardmäßig mit RWKV geplant (in den Deck-Einstellungen kannst du auf FSRS-7 umstellen). Du brauchst weder Anki zu installieren noch etwas einzurichten.

**Die Fushi-Wiederholung ist die empfohlene Standardmethode.** Anki funktioniert weiterhin, für alle, die es schon nutzen oder ausdrücklich in AnkiDroid / AnkiMobile / Anki auf dem Desktop wiederholen möchten – siehe „Wenn du lieber bei Anki bleiben möchtest“ am Ende.

## In welchen Versionen ist sie enthalten?

**Stabile Versionen enthalten sie seit 3.4.0**, auf allen fünf Plattformen (einschließlich iOS).

- **Neuinstallation**: Das Onboarding enthält den Schritt „Wie du wiederholst“, und **Fushi-Wiederholung** ist die erste Option. Wenn du sie wählst, wird das Modul eingeschaltet und zu deinem Mining-Ziel; nur „Stattdessen Anki verwenden…“ wechselt zu Anki, und der nächste Schritt verbindet dann Anki und wählt ein Deck und einen Notiztyp (siehe [Wie verbinde ich Anki?](/faq/anki.de)).
- **Update von einer älteren Version**: Das Wiederholungsmodul ist zunächst ausgeschaltet; schalte „Wiederholen“ unter **Einstellungen → Navigation und Start → Funktionsmodule** ein.

## Was ändert sich beim Wechsel von 3.3 auf 3.4?

- **Upgrade der Wiederholungsbibliothek (Protokoll 4)**: Beim ersten Start wird deine Wiederholungsbibliothek einmalig in das neue Format umgewandelt; Karten, Verlauf und Einstellungen bleiben erhalten. Sobald ein 3.4-Gerät mit einem Sync-Ort synchronisiert, synchronisieren ältere Versionen dort nicht mehr und können die umgewandelte Bibliothek nicht öffnen – **aktualisiere alle Geräte und den Fushi-Server gemeinsam**.
- **Geänderte Wiederholungsgesten**: Nach unten wischen macht rückgängig; auf der Antwortseite ist Wischen nach links „Gut“ und Wischen nach rechts „Nochmal“; Tippen dreht die Karte nicht mehr um. Eigene Belegungen bleiben erhalten.
- **Tageslimits zählen jetzt standardmäßig Wiederholungen**: Decks, die Karten gezählt haben, erhalten einmalig eine Abfrage; mit „Weiter Karten zählen“ bleibt das bisherige Verhalten erhalten.
- **Neues RWKV-Modell**: Das Standardmodell ist jetzt sm98; RWKV-Decks laden die neuen Gewichte herunter und spielen deinen Verlauf einmal neu ein.

## Was kann sie?

- **Funktioniert sofort**: Ein Standard-Deck und der Notiztyp „Fushi Card“ sind bereits eingerichtet, und Satz, Screenshot und Audio aus dem Mining landen wie gewohnt auf der Karte.
- **RWKV-Planung (Standard)**: Ein neuronales Netz schätzt anhand deines gesamten Wiederholungsverlaufs, wie gut du dich gerade an jede Karte erinnerst; ein kleines Modell wird bei der ersten Nutzung heruntergeladen. Der **Planungsalgorithmus** eines Decks lässt sich auf **FSRS-7** umstellen, das seine Parameter aus deinem eigenen Wiederholungsverlauf optimiert. Wenn du keine vier Schaltflächen möchtest, aktiviere „Schaltflächen ‚Schwer‘ und ‚Einfach‘ ausblenden“.
- **Anzeigereihenfolge und Tageslimits**: Die **Anzeigereihenfolge** eines Decks ist anpassbar und kann Wiederholungen und neue Karten mischen; die **Limit-Einheit** von **Wiederholungen pro Tag** kann Wiederholungen, Karten oder Minuten sein.
- **Neue Karten nach Frequenz**: Stelle die **Reihenfolge neuer Karten** eines Decks auf „Nach Frequenz“, dann kommen häufige Wörter zuerst (anhand des Frequenzrangs, der beim Mining auf der Karte gespeichert wurde).
- **„Mit TTS erzeugen“ für Audiofelder**: Hat eine Karte kein Audio, kannst du es beim Bearbeiten der Notiz synthetisieren.
- **Wörter direkt auf der Wiederholungskarte nachschlagen**; die Karte folgt deinem aktuellen Designsystem.
- **Synchronisierung zwischen Geräten**: Decks und Wiederholungsfortschritt wandern mit der Synchronisierung, du kannst also auf dem Handy wiederholen und am Computer Karten erstellen; wurde dieselbe Karte auf beiden Seiten geändert, kannst du auf einer Konfliktseite entscheiden. Die Wiederholungs-Startseite listet außerdem Deck-Bäume gekoppelter Geräte, und auch der [Fushi-Server](/faq/server.de) kann die Fushi-Wiederholung ausführen (Wiederholen aus der Ferne, RWKV-Planung).
- **Statistiken**: Die Statistikzentrale hat einen Tab „Wiederholen“, einschließlich Modellkalibrierung und UM+-Diagrammen.
- **Sicherungen**: Wiederholungsdaten werden nach Änderungen **automatisch gesichert**, und du kannst „Auf diesen Punkt wiederherstellen“. Sicherungen bleiben auf dem Gerät, speichere wichtige also zusätzlich an anderer Stelle.

## Wohin gehen erstellte Karten?

**Einstellungen → Kartenerstellung → Mining-Ziel** ist entweder-oder: **Fushi-Wiederholung** (empfohlen) oder **Anki**. Eine Karte geht nur an eines von beiden; in der oberen Leiste des Nachschlage-Popups lässt sich direkt umschalten.

## Ich habe schon viele Karten in Anki oder eine Wortliste

Nutze **Importieren** in der Deck-Liste des Tabs „Wiederholen“ und wähle eine aus Anki exportierte `.apkg` oder eine komplette Sammlung als `.colpkg`:

- Du wählst, ob die Planung (Wiederholungsverlauf, Fälligkeitstermine) und die Deck-Voreinstellungen importiert werden;
- Anki würde bei einer `.colpkg` seine gesamte Sammlung ersetzen; **Fushi führt sie stattdessen zusammen** und löscht oder ersetzt nie Karten, die du schon hast;
- auch der Wiederholungsverlauf von Karten, die du in Anki bereits gelöscht hast, bleibt erhalten;
- eigene Wortlisten lassen sich aus **CSV / TSV / TXT** importieren, wobei jede Spalte einem Notizfeld zugeordnet wird;
- umgekehrt bringt **Exportieren (.apkg)** deine Karten zurück zu Anki.

## Wenn du lieber bei Anki bleiben möchtest

Das geht; Anki ist jetzt die Alternative. Stelle das Mining-Ziel auf **Anki** (oder lass es so) oder schalte das Wiederholungsmodul einfach nicht ein, dann funktioniert alles wie bisher. Du kannst deine Karten außerdem jederzeit in die Fushi-Wiederholung importieren, wie im vorigen Abschnitt beschrieben. Siehe [Wie verbinde ich Anki?](/faq/anki.de) und [Wie benutze ich Anki?](/faq/anki-basics.de).
