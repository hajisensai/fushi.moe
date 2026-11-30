---
title: "Wie verbinde ich Fushi mit Anki? Was installiere ich auf PC, Android und iPhone?"
description: "Fushi nutzt standardmäßig die integrierte Fushi-Wiederholung, Anki ist nicht nötig. Wenn du lieber bei Anki bleibst: Installiere unter Windows / macOS / Linux Anki Desktop plus das AnkiConnect-Add-on, unter Android AnkiDroid, unter iOS AnkiMobile und tippe dann in Fushi unter Einstellungen → Kartenerstellung auf „Lapis-Stapel erstellen“. Karten, die bei geschlossenem Anki entstehen, warten unter „Ausstehende Karten“. Du kannst auch direkt mit einem Anki-Server synchronisieren, ohne Anki zu installieren."
category: "Wiederholen & Karten erstellen"
order: 57
date: 2026-11-30
lang: de
---

Standardmäßig nutzt Fushi die integrierte [Fushi-Wiederholung](/faq/srs.de): Karten, die du erstellst, landen direkt in den Stapeln von Fushi, ohne dass du Anki installieren oder etwas verbinden musst. Dieser Artikel richtet sich an alle, die lieber weiter mit Anki arbeiten (AnkiDroid, AnkiMobile oder Anki Desktop).

## Wenn du lieber bei Anki bleibst

Fushi sendet Karten an drei Anki-Clients. Installiere den passenden für dein Gerät:

- **Windows / macOS / Linux**: Installiere Anki und dann das Add-on [AnkiConnect](https://ankiweb.net/shared/info/2055492159) (bei laufendem Anki lädt „AnkiConnect installieren“ in den Kartenerstellungs-Einstellungen von Fushi es herunter und übergibt es an Anki – bestätige und starte neu, wenn Anki danach fragt). Lass Anki beim Erstellen von Karten geöffnet oder aktiviere in den Kartenerstellungs-Einstellungen „Anki beim Start von Fushi öffnen“, dann musst du dich nicht darum kümmern.
- **Android**: Installiere AnkiDroid.
- **iOS**: Installiere AnkiMobile.

Tippe im Einrichtungsassistenten beim Schritt „Wie du wiederholst“ auf „Stattdessen Anki verwenden…“ oder stelle unter **Einstellungen → Kartenerstellung** das „Mining-Ziel“ auf **Anki**. Sobald die Verbindung steht, richtet „Lapis-Stapel erstellen“ mit einem Tipp einen Stapel mit dem integrierten Lapis-Notiztyp ein.

Von da an erstellt das Plus neben der Definition beim Nachschlagen eines Worts – egal ob beim Schauen, Lesen oder Spielen – eine Karte mit dem Originalsatz, einem Screenshot / Videoclip und dem Originalton.

Karten mit Videoclip brauchen einen Notiztyp, der Video abspielen kann: Wenn du eine eigene Vorlage (Kiku und Ähnliches) statt des von Fushi erstellten Lapis-Stapels verwendest, tippe unter **Einstellungen → Kartenerstellung** bei „Anpassung der Videowiedergabe“ auf „Aktivieren / aktualisieren“, um sie anzupassen (vorher wird ein Backup angelegt, und die ursprüngliche Vorlage lässt sich wiederherstellen). Nicht angepasste Notiztypen fallen auf GIF + Audio zurück.

## Was, wenn Anki geschlossen oder nicht erreichbar ist?

Karten, die entstehen, während Anki nicht erreichbar ist, gehen nicht verloren: Sie landen unter **Ausstehende Karten** auf dem Gerät und werden automatisch gesendet, sobald Anki das nächste Mal erreichbar ist. Du kannst auch unter **Einstellungen → Kartenerstellung → Ausstehende Karten** auf „Alle senden“ tippen. Wenn du einen Stapel sammeln und in einem Rutsch senden möchtest, aktiviere „Batch-Mining“.

Zwei weitere Wege, auf einem Gerät ohne Anki Karten zu erstellen:

- **Karten an ein anderes Gerät übergeben**: Sobald dein Handy über die [Fushi-Verbindung](/faq/interconnect.de) gekoppelt ist, schalte „Karten an den Fushi-Verbindungsserver senden“ ein, und die Karten landen im Anki deines Computers. Ist der Computer aus, warten sie auf dem Handy und werden zugestellt, sobald er erreichbar ist. Mit Cloud-Sync (Google Drive, WebDAV usw.) kannst du stattdessen auf dem Gerät mit Anki „Karten anderer Geräte empfangen“ aktivieren, dann werden anderswo erstellte Karten per Sync an dieses Gerät übergeben.
- **Direkt mit einem Anki-Server synchronisieren**: Unter **Einstellungen → Kartenerstellung → Anki-Sync (Anki nicht nötig)** aktivierst du „Karten direkt mit Anki synchronisieren“, trägst deinen selbst gehosteten Sync-Server und dein Konto ein und tippst auf „Anmelden und Sammlung herunterladen“. Bleibt der Server leer, wird AnkiWeb verwendet – doch die Nutzungsbedingungen von AnkiWeb erlauben die Synchronisierung nur mit offiziellen Clients. Fushi gibt sich ehrlich zu erkennen, daher kann AnkiWeb die Verbindung ablehnen oder gegen dein Konto vorgehen. Ein selbst gehosteter Sync-Server unterliegt keiner solchen Einschränkung.

## Wie wechsle ich zurück zur Fushi-Wiederholung?

Fushi hat eine eigene Wiederholung mit Spaced Repetition (der Tab **Wiederholung**). Wähle unter **Einstellungen → Kartenerstellung** als „Mining-Ziel“ die **Fushi-Wiederholung**, dann landen Karten direkt in den eigenen Stapeln von Fushi. Sie funktioniert auf allen fünf Plattformen, importiert Anki-Dateien (`.apkg` / `.colpkg`) und exportiert `.apkg`; siehe [Kann ich ohne Anki wiederholen?](/faq/srs.de).
