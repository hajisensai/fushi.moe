---
title: "Fushi Stabil vs. Beta vs. Debug: Welcher Build bekommt neue Funktionen zuerst?"
description: "Stabile Versionen sind getestet und erscheinen alle paar Wochen – die empfohlene Wahl für den Alltag. Debug-Builds entstehen automatisch nach jedem Code-Merge; neue Funktionen und Fixes landen dort zuerst, sind aber nicht vollständig getestet. Beta ist eine von Hand veröffentlichte Vorabversion vor einem stabilen Release. Auf der Download-Seite stehen Stabil und Debug zur Wahl; nach der Installation wechselst du zwischen allen drei unter Einstellungen → System und Info → App-Updates → „Update-Kanal“."
category: "Einrichtung"
order: 42
date: 2026-11-30
lang: de
---

Für den Alltag installierst du **Stabil**. Wenn du neue Funktionen sofort haben möchtest und auch mal einen Fehler melden magst, installiere **Debug**. Oben auf der [Download-Seite](/de/download) wechselst du zwischen diesen beiden Kanälen.

| | Stabil | Beta | Debug |
|---|---|---|---|
| Herkunft | Ein getestetes Änderungspaket, alle paar Wochen von Hand veröffentlicht | Eine von Hand veröffentlichte Vorabversion vor dem nächsten stabilen Release | Automatisch nach jedem Merge gebaut, fast täglich |
| Neue Funktionen | Kommen mit dem nächsten stabilen Release | Einen Schritt vor Stabil | **Landen hier zuerst** |
| Stabilität | Hat eine Testrunde durchlaufen | Meist final, in der Erprobungsphase | Nicht vollständig getestet; ein Fehler von gestern ist möglich |
| Bezugsquelle | Download-Seite, „Stabil“ | In der App zu „Beta“ wechseln | Download-Seite, „Debug“, oder in der App zu „Debug“ wechseln |
| Für wen | Alle, die in Ruhe schauen und lesen wollen | Alle, die das nächste Release früh haben, aber nicht täglich updaten wollen | Alle, die Neues sofort wollen und Fehler melden |

Debug-Versionsnummern enthalten `debug` (zum Beispiel `3.4.2-debug.33327`), Beta-Nummern `beta`.

## Wechseln

- **Vor der Installation**: Wähle oben auf der [Download-Seite](/de/download) „Stabil“ oder „Debug“ und lade das Paket für deine Plattform herunter. Debug gibt es unter Android nur als arm64-Paket, siehe [Wie installiere ich Fushi unter Android?](/faq/android-install.de); unter iOS laufen beide Kanäle über TestFlight.
- **Nach der Installation**: Gehe zu **Einstellungen → System und Info → App-Updates** und wähle unter „Update-Kanal“ „Stabil“, „Beta“ oder „Debug“; „Nach Updates suchen“ prüft dann auf neue Versionen in diesem Kanal. Das Linux-Flatpak folgt dem installierten Branch – um den Kanal zu wechseln, installierst du den anderen Branch, siehe [Läuft Fushi unter Linux?](/faq/linux.de).

Exportiere vor dem Wechsel unter **Einstellungen → Sync & Backup** ein Backup. Normalerweise bleiben deine Daten erhalten, aber ein Debug-Build hat das Datenbankformat womöglich schon aktualisiert; ältere stabile Builds können eine aktualisierte Datenbank nicht öffnen, und In-App-Updates führen dich nie auf eine solche Version zurück. Nach dem Wechsel von Debug zurück zu Stabil bekommst du deshalb oft erst mit dem nächsten stabilen Release wieder ein Update. Unter Android kannst du außerdem keine ältere Version über eine neuere installieren – der Weg zurück führt über Backup, Deinstallation, Installation der älteren Version und Import des Backups.

## Tipps für Debug-Nutzer

- Wenn die FAQ eine Funktion als „nur Debug“ bezeichnet, ist sie noch nicht im stabilen Release angekommen; das nächste stabile Release übernimmt sie automatisch.
- Problem aufgetreten? Prüfe zuerst, ob du den neuesten Build hast – Debug-Fehler sind oft am nächsten Tag behoben, also aktualisieren und erneut versuchen.
- Gib beim Melden die Version (Einstellungen → System und Info → Über) und die Schritte zur Reproduktion an; am einfachsten geht das über „Feedback geben“ in der App, siehe [Wo melde ich einen Fehler?](/faq/feedback.de).
- Backups schaden nie: Exportiere eines unter Einstellungen → Sync & Backup oder aktiviere die Cloud-Synchronisierung bzw. [Fushi Interconnect](/faq/interconnect.de).
