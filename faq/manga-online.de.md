---
title: "Wie lese ich japanische Manga in Fushi online und schlage mit OCR Wörter nach, um Karten zu erstellen?"
description: "Sobald eine Manga-Quellen-Erweiterung installiert ist, suchst du unter „Durchsuchen“ eine Serie und tippst auf ein Kapitel, um es online zu lesen, oder du fügst sie deinem Regal hinzu und lädst Kapitel herunter. Hat die OCR auf dem Gerät die Sprechblasen erkannt, tippst du auf den Text, um Wörter nachzuschlagen und Anki-Karten zu erstellen. Verfügbar unter Windows, macOS, Android und Linux (iOS hat keine Online-Manga-Quellen); wenn du dich nicht mit Erweiterungen aufhalten willst, bringt der integrierte Mokuro-Katalog die OCR-Daten bereits mit."
category: "Manga"
order: 70
date: 2026-11-30
lang: de
---

Du brauchst zuerst mindestens eine Manga-Quellen-Erweiterung (siehe [Was sind Mihon- / Aniyomi-Erweiterungen?](/faq/mihon.de)). Verfügbar unter Windows, macOS, Android und Linux; wegen der App-Store-Regeln hat die iOS-Version keine Online-Manga-Quellen.

## Finden → online lesen oder ins Regal legen

Öffne **Durchsuchen → Quellen** (der Tab „Quellen“ in der Manga-Bibliothek funktioniert genauso), wähle „Manga“ und öffne eine Quelle: Dort gibt es **Beliebt / Neueste / Suchen**; die Seite „Entdecken“ listet außerdem beliebte, hoch bewertete und angesagte Serien auf und gleicht sie mit deinen aktivierten Quellen ab.

Öffne eine Serie und **tippe auf ein Kapitel, um es online zu lesen**, ganz ohne vorherigen Download. Für Serien, die du verfolgst, wähle **Zum Manga-Regal hinzufügen**: Sie steht dann wie lokale Manga im Regal, und die Kapitelliste folgt der Quellseite.

## Kapitel herunterladen

Zum Offline-Lesen oder damit ganze Kapitel erkannt werden, lädst du sie herunter: „Herunterladen“ neben einem Kapitel oder „Alle herunterladen“. Ist „Neue Kapitel automatisch herunterladen“ aktiv, werden neue Kapitel geholt, sobald die Seite sie veröffentlicht. Den Fortschritt siehst du unter **Durchsuchen → Downloads**; die Download-Warteschlange lässt sich pausieren und fortsetzen.

## Text erkennen (OCR)

Manga-Seiten sind Bilder, deshalb muss der Text in den Sprechblasen erst erkannt werden, bevor du ihn antippen kannst. Die Erkennung läuft auf dem Gerät; beim ersten Mal tippst du in den Einstellungen unter **Manga-OCR** auf „Modelle herunterladen“ (falls der Download nicht klappt, gibt es auch „Lokale Modelle importieren“).

- **Heruntergeladene Kapitel**: Tippe auf **Dieses Kapitel erkennen** oder auf „Alle heruntergeladenen erkennen“; ist „Nach dem Download erkennen“ angehakt, werden Kapitel erkannt, sobald ihr Download fertig ist.
- **Beim Lesen erkennen**: Stellst du den „OCR-Auslöser“ des Readers auf **Beim Öffnen**, startet beim Öffnen eines Bandes oder Kapitels die Erkennung im Hintergrund ab der aktuellen Seite; der Fortschritt erscheint oben rechts. Online gelesene Kapitel werden ebenfalls Seite für Seite ab deiner Position erkannt, nur werden die Ergebnisse nicht gespeichert; lade das Kapitel herunter, wenn du den ganzen Band durchlaufen lassen willst.
- **Andere Engines**: Unter „Standard-OCR-Engine“ kannst du auch die OCR des Geräts wählen (kein Modell nötig, aber bei vertikalen Sprechblasen und Handschrift deutlich schlechter; unter iOS / macOS übernimmt Apple Vision vertikalen Text) oder Google Lens (online, die Seitenbilder werden zu Google hochgeladen). Ist ein [Fushi-Verbund](/faq/interconnect.de)-Host eingerichtet, kannst du die Arbeit an den gekoppelten Fushi-Verbund-Server übergeben, sodass das Handy gar kein Modell herunterladen muss. Unter Windows können die lokalen Modelle die GPU nutzen.

Sobald erkannt wurde, öffnest du das Kapitel und **tippst auf den Text in einer Sprechblase, um ihn nachzuschlagen**; über das Plus erstellst du eine Karte mit dem Bild dieser Seite. Panel-weises Lesen, die Sprechtext-Leiste, Zoom direkt an der Sprechblase, KI-Hochskalierung und Vorlesen funktionieren genauso wie bei lokalen Manga, siehe [den Artikel zu lokalen Manga](/faq/manga-local.de); den Fortschritt der OCR für ganze Bände findest du unter **OCR-Aufgaben** in der oberen Leiste des Manga-Regals.

## Ohne Erweiterungen: der integrierte Mokuro-Katalog

Unter den Manga-Quellen gibt es einen **integrierten Mokuro-Katalog**: von der Community aufbereitete Manga, die bereits OCR-Daten (`.mokuro`) mitbringen. Wähle einen Band, lade ihn herunter und lies und tippe sofort, ganz ohne Erkennungsschritt.

## Häufige Situationen

- **Die Seite verlangt eine Anmeldung**: Im Menü der Quelle gibt es „Anmelden“; melde dich auf der Seite an und tippe dann auf „Fertig“, um die Sitzung zu behalten. Am Desktop kannst du außerdem „Aus Browser importieren“ nutzen, das die Sitzung deines System-Browsers über die Fushi-Browser-Erweiterung übernimmt.
- **Kapitel gesperrt**: Kapitel, die die Seite verkauft oder verleiht, lassen sich durch eine Anmeldung in der App bisher nicht freischalten.
- **Erkennung unsauber / Sprechblasen übersehen**: Vertikale Handschrift und Zierschriften werden nur begrenzt genau erkannt; probiere eine Quelle mit besseren Scans oder prüfe, ob der Mokuro-Katalog denselben Titel hat.
- **Seitenverifizierung / nichts gefunden**: Siehe [die häufigen Situationen im Artikel zu den Erweiterungen](/faq/mihon.de).
