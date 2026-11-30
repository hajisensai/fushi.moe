---
title: "Wie installiere ich Fushi auf Android? Welche APK-Architektur soll ich wählen?"
description: "Lade unter Android die APK „Android (arm64)“ von der Download-Seite herunter – das ist bei fast jedem Smartphone die richtige – ab Android 8.0. Ältere 32-Bit-Geräte nehmen arm32, Emulatoren und x86-Tablets x86_64, und der Debug-Kanal hat nur ein einziges arm64-Paket. Danach prüft die App selbst auf Updates und wählt das passende Paket für dein Gerät, sodass du sofort Anime schauen, Light Novels lesen, Wörter nachschlagen, Karten erstellen und wiederholen kannst."
category: "Einrichtung"
order: 41.2
date: 2026-11-30
lang: de
---

Fushi für Android gibt es in keinem App-Store; du lädst die APK von der [Download-Seite](/de/download) herunter und installierst sie. Voraussetzung ist mindestens **Android 8.0 (API 26)** – ältere Systeme können sie nicht installieren (mit 3.4.1 wurde die Grenze von Android 7.0 angehoben; Geräte mit Android 7.x bleiben bei früheren Versionen).

## Welche APK soll ich herunterladen?

Unter „Stabil“ hat die Download-Seite drei Android-Zeilen. Sie unterscheiden sich nur in der CPU-Architektur:

| Zeile auf der Download-Seite | Dateiname endet auf | Für wen |
|---|---|---|
| Android (arm64) | `-arm64-v8a.apk` | Die meisten Smartphones |
| Android (arm32) | `-armeabi-v7a.apk` | Ältere 32-Bit-Geräte |
| Android (x86_64) | `-x86_64.apk` | Emulatoren / x86-Tablets |

Wenn du unsicher bist, nimm **arm64**: Smartphones, Tablets und die meisten E-Ink-Reader der letzten Jahre sind 64-Bit-ARM. Nur wenn sie sich nicht installieren lässt (das System meldet, sie sei mit deinem Gerät nicht kompatibel, das Paket lasse sich nicht analysieren o. Ä.), probiere arm32. Wenn du Fushi in einem Android-Emulator auf dem PC ausführst, nimm x86_64.

Wechselst du zu „Debug“, gibt es für Android **nur ein einziges arm64-Paket** (Dateiname endet auf `-debug.apk`), du musst also nichts auswählen; ältere 32-Bit-Geräte und x86-Emulatoren können den Debug-Build nicht installieren und sollten das passende stabile Paket verwenden. Den Unterschied zwischen den Kanälen erklärt [Stabile, Beta- und Debug-Builds im Vergleich](/faq/channels.de).

## Installationsschritte

1. Öffne die [Download-Seite](/de/download) im Browser deines Smartphones und klicke in der passenden Zeile auf „Herunterladen“. Die Seite lädt in parallelen Blöcken herunter und prüft die SHA-256-Summe; „SHA-256 geprüft“ bedeutet, dass die Datei vollständig ist. Bei einer langsamen Verbindung nutze stattdessen den danebenstehenden „GitHub-Direktlink“; siehe [Der Download ist langsam oder lässt sich nicht öffnen](/faq/download.de). Du kannst die Datei auch am Computer herunterladen und aufs Smartphone kopieren.
2. Öffne die heruntergeladene APK. Wenn du zum ersten Mal eine App aus einem Browser oder Dateimanager installierst, fordert dich das System auf, „Installation unbekannter Apps“ zu erlauben; aktiviere das nach der Anweisung, komm zurück und tippe auf „Installieren“. Die Formulierungen unterscheiden sich je nach Hersteller, und manche führen eine zusätzliche Sicherheitsprüfung durch – wähle dann, die Installation fortzusetzen.
3. Öffne Fushi. Beim ersten Start beginnt der Einrichtungsassistent: Wähle Oberflächensprache und Design, die gewünschten Funktionen, lade das empfohlene Paket herunter und wähle „Wie du wiederholst“ (Standard ist die **Fushi-Wiederholung**: nichts weiter zu installieren, und die erstellten Karten landen direkt in der Wiederholung; um weiter Anki zu nutzen, tippe auf „Stattdessen Anki verwenden…“ und verbinde AnkiDroid). Siehe [Ich habe den Einrichtungsassistenten zwischendurch geschlossen. Wie öffne ich ihn wieder?](/faq/onboarding.de)

Das empfohlene Paket (japanische Wörterbücher + Aussprache-Audiothek für Japanisch / Englisch) ist etwa 9,5 GB groß. Stelle vor dem Download auf dem Smartphone sicher, dass genug Speicherplatz frei ist, und nutze möglichst WLAN. Wenn du eine andere Sprache lernst, kannst du es überspringen und eigene Wörterbücher importieren; siehe [Ist Fushi nur für Japanisch?](/faq/languages.de)

## Wie funktionieren Updates unter Android?

Du musst nicht jedes Mal zur Download-Seite zurück. Fushi prüft selbst auf neue Versionen; unter **Einstellungen → System und Info → App-Updates** findest du:

- **Update-Kanal**: Stabil / Beta / Debug.
- **Bevorzugte Downloadquelle**: Automatisch (empfohlen) / Cloudflare-Spiegel / GitHub direkt; ist die gewählte Quelle nicht erreichbar, wird automatisch ausgewichen.
- **Nach Updates suchen**: sofort prüfen; „Änderungsprotokoll anzeigen“ zeigt, was sich in jeder Version geändert hat.
- **Updates automatisch installieren**: Wenn aktiviert, wird eine neue Version automatisch heruntergeladen und das Installationsprogramm gestartet.

In-App-Updates **wählen das Paket passend zur Architektur deines Geräts**: Hast du arm64 installiert, bekommst du weiterhin arm64 – nie ein falsches Paket. Beim ersten Update aus der App heraus zeigt das System „Updates-Installation erlauben“ – Android verlangt, dass jede App, die APKs installiert, einzeln berechtigt wird. Erlaube Fushi in den Systemeinstellungen, Apps zu installieren, komm zurück und tippe auf „Installation wiederholen“.

## Läuft es auf Tablets und E-Ink-Readern?

Ja. Android-Tablets verwenden dieselbe APK; das Layout passt sich der Bildschirmbreite an, sodass Anime im Querformat und zweispaltiges Lesen funktionieren. Mit angeschlossener Tastatur oder einem Gamepad kommst du mit Pfeiltasten und Bestätigen durch die meisten Seiten.

Auf Android-basierten E-Ink-Readern (Boox, iReader und Ähnliche) schaltest du für Light Novels und Manga unter **Einstellungen → Erscheinungsbild → Oberfläche** den „E-Ink-Modus“ ein: ein rein schwarz-weißes Design ohne Animationen und mit linienförmigen Hervorhebungen, das Geisterbilder beim Aktualisieren des E-Ink-Displays verringert. In den Nachschlage-Einstellungen gibt es außerdem „Sofortiges Popup-Scrollen“; zusammen reduzieren sie die Bildschirmaktualisierungen deutlich. Auch diese Geräte sind meist 64-Bit-ARM, nimm also das arm64-Paket; einige ältere Modelle sind 32-Bit – wechsle zu arm32, wenn sich die Installation verweigert.

## Häufige Fragen und Stolperfallen

- **Stabil und Debug lassen sich nicht nebeneinander installieren.** Es ist dieselbe App (derselbe Paketname): Die Installation von Debug ersetzt Stabil und behält deine Daten, und umgekehrt.
- **Das Zurückgehen auf eine ältere Version lässt sich nicht installieren.** Android erlaubt es nicht, ein Paket mit niedrigerem Versionscode über ein höheres zu installieren; der Wechsel von einem neueren Debug-Build zurück auf eine ältere stabile Version wird also abgelehnt. Der einzige Weg: unter **Einstellungen → Sync & Backup** ein Backup exportieren, deinstallieren, die ältere Version installieren und das Backup importieren. Genau deshalb solltest du vor einem Kanalwechsel ein Backup exportieren.
- **Beim Deinstallieren werden deine Daten gelöscht.** Unter Android liegen Fushis Datenbank (Lesefortschritt, Lernverlauf, Einstellungen) sowie die importierten Wörterbücher und Bücher im eigenen Speicher der App und werden bei der Deinstallation gelöscht; nur Originaldateien, die du direkt aus dem Gerätespeicher eingebunden hast, etwa Videos, bleiben an ihrem Ort. Sichere also immer vor dem Deinstallieren oder richte ein Cloud-Backup bzw. ein [Interconnect-Backup](/faq/interconnect.de) ein.
- **Wo die Bibliothek liegt**: standardmäßig im internen Speicher der App, außer Reichweite von Dateimanagern und Reinigungs-Apps (die Datenbank lag schon immer intern). Version 3.4.0 legte die Bibliothek neuer Installationen im externen Ordner `Android/data/…/files/data` ab, den Dateimanager, Computer und Reinigungs-Apps versehentlich löschen können; seit 3.4.1 ist sie wieder intern, und Installationen, deren Bibliothek noch extern liegt, erhalten auf der Startseite einmalig den Hinweis, sie zurück in den internen Speicher zu verschieben – alternativ später unter **Einstellungen → Speicher**. Bei Büchern, deren Dateien bereits verloren gegangen sind, stellt der erneute Import der Originaldateien sie seit 3.4.2 an Ort und Stelle wieder her, samt Fortschritt und Statistik.
- **Aus anderen Apps öffnen**: Wähle in einem Dateimanager, Browser oder Chat-Programm „Öffnen mit“ Fushi oder „Teilen“ eine EPUB- / PDF- / TXT- / CBZ-Datei mit Fushi, und sie wird sofort importiert und geöffnet.
- **Welche Wiederholung nutzen**: Standard ist die integrierte Fushi-Wiederholung; siehe [Kann ich ohne Anki wiederholen?](/faq/srs.de) **Wenn du lieber bei Anki bleiben möchtest**: Unter Android ist das AnkiDroid. Installiere zuerst AnkiDroid aus deinem App-Store, tippe dann im Einrichtungsassistenten auf „Stattdessen Anki verwenden…“ oder stelle unter **Einstellungen → Kartenerstellung** das „Mining-Ziel“ auf Anki um und verbinde es; siehe [Wie verbinde ich Anki?](/faq/anki.de)
- **Funktionen nur für den Desktop**: Das Erfassen von Galgame-Text / -Sprache gibt es nur unter Windows; auf dem Smartphone kannst du die Spiele deines PCs per [Game-Streaming](/faq/game-streaming.de) spielen. Ist deine Bibliothek groß und du willst sie nicht noch einmal aufs Smartphone importieren, mach den Computer zum [Fushi-Interconnect](/faq/interconnect.de)-Host und stöbere und streame vom Smartphone aus.

Für andere Plattformen siehe [Wie installiere ich Fushi unter Windows?](/faq/windows-install.de) und [Wie installiere ich die iOS-Version, und warum fehlen einige Funktionen?](/faq/ios-limits.de); einen Vergleich aller Plattformen findest du unter [Welche Plattformen werden unterstützt?](/faq/platforms.de)
