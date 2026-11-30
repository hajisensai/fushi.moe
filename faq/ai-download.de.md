---
title: "Was ist der KI-Download in Fushi? Wie lasse ich die KI Anime für mich herunterladen, und brauche ich eine eigene KI?"
description: "Nenne der KI einen Titel: Sie findet das Werk, wählt eine Veröffentlichung aus und lädt sie herunter oder abonniert sie, die Untertitel werden automatisch zugeordnet. Zuerst richtest du unter „Einstellungen → KI“ deinen eigenen KI-Anbieter ein (Abrechnung zu den Preisen dieses Anbieters; ein lokales Modell funktioniert ebenfalls). Ohne Anbieter funktioniert alles andere weiterhin. Nicht für iOS verfügbar."
category: "Downloads"
order: 92
date: 2026-11-30
lang: de
---

Der **KI-Download** übergibt „Werk finden → Veröffentlichung auswählen → herunterladen / abonnieren → Untertitel zuordnen“ an eine KI: Sag „Spy x Family Staffel 2“, und sie findet das Werk, wählt eine passende Veröffentlichung aus und lädt sie nach deiner Bestätigung herunter oder abonniert sie – die Untertitel werden automatisch zugeordnet. Auch ganze Serien funktionieren: Die KI listet alle Staffeln und Filme auf, „Gesamte Reihe“ holt sie gemeinsam, und was noch läuft, wird abonniert.

Fushi bietet keinen KI-Dienst an, sondern nutzt **einen KI-Anbieter, den du selbst einrichtest**; du musst also einmalig einen konfigurieren. Die iOS-Version hat gemäß den App-Store-Richtlinien keine Download-Funktionen und daher auch keinen KI-Download.

## Schritt 1: einen KI-Anbieter einrichten

**Einstellungen → KI** (fehlt diese Zeile, schalte zuerst unter **Einstellungen → Navigation und Start → Funktionsmodule** „KI“ ein – das Ausschalten blendet alle KI-Einstiege aus und stoppt alle KI-Anfragen):

1. **Anbieterkonfiguration** → **Anbieter hinzufügen**: Es gibt mehrere eingebaute Vorlagen, oder du gibst einen beliebigen Chat-Completions-kompatiblen API-Endpunkt ein. Trage den API-Schlüssel ein, tippe auf „Modelle abrufen“, wähle ein Modell und führe „Verbindung testen“ aus. Für einen Modellserver auf deinem eigenen Rechner (`http://localhost`) aktivierst du „Unverschlüsseltes HTTP erlauben“.
2. **Anbieter für Funktionen** → lege ihn als **Standardanbieter** fest. Jede KI-Funktion nutzt ihn, sofern nichts anderes zugewiesen ist; willst du für eine Funktion einen anderen Anbieter oder gar keine KI, ändere nur diese Funktion.

Der gewählte Anbieter rechnet zu seinen eigenen Preisen mit dir ab; Fushi ist daran nicht beteiligt. Ist kein Anbieter eingerichtet, führt dich das Antippen eines KI-Einstiegs zuerst hierher.

## Schritt 2: der KI sagen, was du willst

Die KI wählt Veröffentlichungen aus den Ressourcenquellen, die du selbst eingerichtet hast: Fushi liefert keine BT-Seiten mit. Füge daher vor dem Herunterladen von Videos unter **Einstellungen → Onlinedienste → Ressourcen-Indexer** eine BT-Seite oder einen Torznab-Indexer hinzu (siehe [den BitTorrent-Artikel](/faq/bittorrent.de)); andernfalls findet die KI zwar das Werk, hat aber keine Veröffentlichungen zur Auswahl.


- **Video**: die ✨-Schaltfläche neben dem Suchfeld unter **Durchsuchen → Entdecken** (der Tab „Entdecken“ der Videobibliothek funktioniert genauso) oder **KI bitten, ein Werk herunterzuladen** im „⋯“-Menü der Detailseite eines Werks.
- **Romane, Manga, Spiele**: die ✨-Schaltfläche **KI-Download** am Ende der Suchzeile auf den jeweiligen Entdecken-Seiten. Sie empfiehlt bis zu drei Ergebnisse, die du jeweils mit „Herunterladen“ bestätigst.

Ein Videodialog läuft ungefähr so ab:

1. Nenne den Titel. Bei genau einem Treffer wird dieser direkt gewählt; bei mehreren wählt die KI einen aus, wenn sie sich sicher ist, und sagt dir das, andernfalls listet sie die Kandidaten zum Antippen auf.
2. Sie fragt nur nach dem, was fehlt: bei einer noch laufenden Serie „Jetzt herunterladen“ oder „Abonnieren“; abgeschlossene Serien werden einfach heruntergeladen. Qualität und Untertitelsprache werden beim ersten Mal erfragt – setze ein Häkchen bei „Ab jetzt als Standard verwenden“, dann wirst du nicht mehr gefragt.
3. Sie zeigt eine Zusammenfassung der gewählten Veröffentlichung; „Diese verwenden“ startet den Vorgang, „Andere Version“ zeigt die nächste Veröffentlichung.

Zur Identifizierung der Werke ruft Fushi selbst Artikel aus „Webwissen“-Quellen wie Wikipedia, Moegirlpedia und Anime News Network ab und übergibt sie der KI (der Anbieter braucht keinen Webzugriff); jedes aufgelistete Werk wird zudem mit den Metadatenquellen abgeglichen.

## Standardqualität, Quelle und Untertitel

Alles unter **Einstellungen → KI → KI-Video-Download**: Standardqualität („höchste verfügbare“ oder „jedes Mal fragen“ stehen ebenfalls zur Wahl), bevorzugte Quelle (z. B. Blu-ray zuerst), Bitrate, Untertitelsprache (standardmäßig die Originalsprache des Werks) und Extras überspringen (PVs, CMs, NCOP/NCED und Ähnliches werden nicht heruntergeladen).

## Den Computer das Herunterladen übernehmen lassen

Sobald dein Smartphone über die [Fushi-Verbindung](/faq/interconnect.de) gekoppelt ist, wähle unter **Einstellungen → KI** bei „Auf einem gekoppelten Computer ausführen“ (dieselbe Einstellung wie „Auf Gerät herunterladen“ in den Download-Einstellungen) einen gekoppelten Computer oder Fushi-Server aus, und der KI-Download läuft dort: Es gelten die KI-Zuweisung und die Downloads dieses Geräts, die Dateien landen dort, und das Smartphone hält nur die Unterhaltung.

## Weitere KI-Funktionen

Derselbe Anbieter kann außerdem: beim Nachschlagen den zum Satz passenden Wörterbucheintrag auswählen (das ✨ in der oberen Leiste des Popups), Textfelder in Manga mit einem Vision-Modell erneut lesen, bei der Werkwahl helfen, wenn das Scraping unsicher ist, Untertitel-Suchergebnisse für das Auffüllen von Untertiteln im Hintergrund neu ordnen, aus einer Beschreibung Wörterbuch-Popup-Stile / Lapis-Kartenstile / eigene Designs erzeugen und Bereinigungsregeln für Galgame-Hook-Texte schreiben. Jede dieser Funktionen lässt sich unter „Anbieter für Funktionen“ einzeln abschalten.
