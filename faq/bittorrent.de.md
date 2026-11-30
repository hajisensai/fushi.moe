---
title: "Was ist BitTorrent, und wie nutzt Fushi es für Anime-Downloads? Brauche ich einen separaten Client?"
description: "BT ist Herunterladen ohne zentralen Server: Alle, die eine Datei laden, teilen sie mit allen anderen. Die Torrent- bzw. Magnet-Verknüpfung ist der Ausweis der Datei, und mehr Seeder bedeuten schnellere Downloads. Fushi hat unter Windows, macOS, Linux und Android eine eingebaute libtorrent-Engine, ein separater Client ist also nicht nötig; außerdem kann es ein externes qBittorrent steuern. Gesucht wird über BT-Seiten und Torznab-Indexer, die du selbst hinzufügst (Fushi liefert keine BT-Seiten mit), und fertige Downloads bekommen automatisch Untertitel, Scraping und einen Platz im Regal."
category: "Downloads"
order: 95
date: 2026-11-30
lang: de
---

## Was BT ist

Ein normaler Download funktioniert nach dem Prinzip „ein Server sendet, du empfängst“. **BT** (BitTorrent) dreht das um: **Es gibt keinen Server – jeder, der die Datei gerade lädt, sendet an alle anderen.** Jedes empfangene Stück kannst du sofort weitergeben; du holst dir von Dutzenden Leuten ein kleines Stück und setzt die ganze Datei zusammen.

Ein paar Begriffe:

- **Torrent (.torrent) / Magnet-Link (magnet:)**: nicht die Datei selbst, sondern ihr „Ausweis“ – Dateiname, Größe und eine Prüfsumme für jedes Stück. Damit findest du die Leute, die die Datei haben. Ein Magnet-Link presst diese Informationen in eine einzige Textzeile und lässt sich leichter weitergeben als eine .torrent-Datei.
- **Seeding**: nach dem Download online bleiben und weiter senden. Mehr **Seeder** = schneller; ein altes Release mit 0 Seedern bewegt sich nicht.
- **Leeching / Share-Ratio**: Herunterladen ohne Hochladen ist Leeching; Share-Ratio = hochgeladen ÷ heruntergeladen. BT lebt nur vom gegenseitigen Hochladen.
- **Tracker**: der „Telefonbuch“-Server, der dir hilft, Peers zu finden; **DHT** ist die Variante ohne Tracker, bei der sich Peers gegenseitig fragen – mit beidem findest du die meisten Leute.
- **Index-Seite / BT-Seite**: eine Website, die auflistet, welche Torrents es gibt, ohne die Dateien zu speichern. **Torznab** ist eine einheitliche Index-API, in die Tools wie Jackett / Prowlarr Hunderte von Index-Seiten übersetzen.
- **Portweiterleitung (UPnP / NAT-PMP)**: lässt den Router eingehende Verbindungen an dich weiterreichen, damit andere dich direkt erreichen; Herunterladen geht auch ohne, nur langsamer.
- **IPv6**: das neuere Adressierungsverfahren. Unter IPv4 sitzen die meisten hinter einem Router und können einander ohne Portweiterleitung nicht erreichen; unter IPv6 hat jedes Gerät eine öffentliche Adresse und Seeder verbinden sich direkt – mit IPv6 findest du meist eine ganze Menge zusätzlicher Seeder.

BT ist nur ein Transportprotokoll; was transportiert wird, ist eine andere Frage – es ist dasselbe, ob du ein Linux-Image oder eine Anime-Folge holst.

## Was Fushi integriert

Du brauchst keinen separaten Download-Client; die ganze Kette steckt in der App:

| Schritt | In Fushi |
|---|---|
| Download-Engine | **Eingebautes libtorrent** (Windows / macOS / Linux / Android) oder ein **externes qBittorrent** (über dessen WebUI) |
| Suchquellen | Die **BT-Seiten** und **Torznab-Indexer** (Jackett / Prowlarr), die du selbst hinzufügst; Fushi liefert keine BT-Seiten mit |
| Serienerkennung | AniList zum Finden der Serie, AniDB zur Bestätigung; Suchbegriffe werden aus Originaltiteln / Aliasen vorausgefüllt |
| Untertitel | Mit „Untertitel einschließen“ werden japanische Untertitel auf **Jimaku** zugeordnet; OpenSubtitles und SubDL sind ebenfalls angebunden |
| Ins Regal | Download fertig → ordnen und umbenennen → Untertitel → [Scraping](/faq/scraping.de) → Videobibliothek, alles automatisch |
| Neue Folgen | **Abonnements**: alle 15 Minuten geprüft, neue Folgen laden sich von selbst |
| Hörbücher | Downloads aus dem Hörbuchkatalog nutzen dieselbe Engine und werden danach mit Alignment-Dateien aus der Materialbibliothek gepaart |
| Verbund | Abonnements und Downloads können „auf dem Host laufen“ – übergeben an den PC oder das NAS, auf dem fushi_server läuft |

## So benutzt du es

### Eingebaute Engine: eine Quelle hinzufügen und los

Die Engine selbst braucht keine Einrichtung; du musst nur zuerst eine Suchquelle hinzufügen, wie unter „Torznab-Indexer und BT-Seiten“ beschrieben. Dann in der unteren Leiste **Durchsuchen → Entdecken** das Werk suchen, auf dessen Seite **Ressourcen suchen** drücken und ein Release herunterladen – es wird in die Warteschlange gestellt (Fortschritt unter **Durchsuchen → Downloads**). Beim ersten Mal wirst du gefragt, ob du **Upload / Seeding aktivieren** möchtest – standardmäßig aus; eingeschaltet belegt es deine Upload-Bandbreite, ist aber fairer gegenüber dem Schwarm.

- **Abspielen während des Ladens**: Sobald eine Aufgabe läuft, kann sie ins Regal gestellt und aus der Videobibliothek geöffnet werden.
- Du hast einen Magnet-Link oder eine .torrent-Datei? Oben rechts unter **Durchsuchen → Downloads** auf **Aufgabe hinzufügen** – Magnet-Link einfügen oder „Torrent-Datei auswählen“; am Desktop kannst du auch eine `.torrent`-Datei ins Fenster ziehen.
- Die Aufgabendetails zeigen Peers, Tracker-Status und Seeding-Zeit.

Einzelheiten zur Nutzung (Rohfilter, Nur vertrauenswürdige, Stapel, Abonnements): [Anime streamen oder herunterladen?](/faq/anime-download.de)

### Externes qBittorrent

Wenn du schon einen dauerhaft laufenden Rechner mit qBittorrent hast (typisch bei einem NAS) und der das Herunterladen übernehmen soll:

Unter **Einstellungen → Downloads → Engine und Seeding** die Download-Engine auf **Externes qBittorrent** stellen, die **qBittorrent WebUI-URL** (z. B. `http://192.168.1.10:8080`), Benutzernamen und Passwort eingeben und optional eine **qBittorrent-Kategorie** festlegen (Fushis Aufgaben werden damit markiert, sodass du sie in qB auseinanderhalten kannst).

Läuft qBittorrent auf einem anderen Rechner, unterscheiden sich die Pfade, die es sieht, von denen dieses Geräts. Richte deshalb **qBittorrent-Pfadzuordnungen** ein: Ordne das Download-Stammverzeichnis von qB (etwa `/downloads`) einem Ort zu, den dieses Gerät erreicht (`\\nas\downloads` oder ein eingebundenes Laufwerk), damit Fushi die Dateien findet und nach Abschluss ins Regal stellen kann.

In den Suchergebnissen gibt es außerdem **Download übertragen**, um eine Aufgabe direkt an qB zu übergeben; der Rest des Ablaufs ist identisch.

### Einstellungen für Engine und Seeding

Alles unter **Einstellungen → Downloads → Engine und Seeding**:

- **Upload / Seeding**: Schalter, Upload-Limit, Share-Ratio-Limit, Seeding-Zeitlimit – einschalten, um etwas zurückzugeben; bei Erreichen des Limits stoppt es von selbst.
- **Geschwindigkeitslimits**: Download / Upload in KB/s; standardmäßig **gelten sie nicht im LAN** (Peers im Verbund laufen mit voller Geschwindigkeit).
- **Lausch-Port** (Standard 6881), **UPnP / NAT-PMP**-Portweiterleitung, **DHT**, **Lokale Peer-Erkennung (LSD)**: Die Standardwerte sind sinnvoll; wenn du nur wenige Verbindungen siehst, prüfe, ob der Router den Port blockiert.
- **Anti-Leech**: sperrt Clients, die nur herunterladen oder ihren Fortschritt vortäuschen.
- **Tracker-Abonnement**: Gib die URL einer Tracker-Liste an, und neue Aufgaben bekommen diese Tracker hinzugefügt – hilft bei alten Releases mit wenigen Seedern.
- **Speicherlimit**, **max. aktive Downloads / Seeds**: auf Smartphones niedriger einstellen.

### Torznab-Indexer und BT-Seiten

Fushi liefert keine BT-Seiten mit; jede Suchquelle fügst du selbst unter **Einstellungen → Onlinedienste → Ressourcen-Indexer** hinzu:

- **BT-Seiten**: „BT-Seite hinzufügen“ drücken und die Adresse der Seite eingeben; Fushi findet beim Hinzufügen heraus, wie sie durchsucht wird. Unter „Verwenden für“ ankreuzen, was die Seite abdeckt (Anime, Filme, Serien, Manga, Romane, Hörbücher, Spiele), und „Testsuche“ ausprobieren. Seiten mit Login können ein Login-Cookie bekommen; für Seiten, die Fushi nicht erkennt, fügst du eine „Parser-Regel“ ein („Wie schreibe ich eine Regel?“ enthält eine Vorlage).
- **Torznab-Indexer**: „Indexer hinzufügen“, dann Endpunkt und API-Schlüssel von Jackett / Prowlarr eintragen, optional Kategorie-IDs und eine Priorität. Schlüssel werden nie in Backups exportiert und über den Verbund mit gekoppelten Geräten synchronisiert (abschaltbar).

Wenn du von einer älteren Version aktualisiert hast, wurden die früheren eingebauten Quellen einmalig in deine eigenen BT-Seiten umgewandelt (mit ihrem Ein/Aus-Status), und die Abonnements laufen weiter. Ganz ohne Quelle steht auf der Seite eines Werks: „Für diesen Titel gibt es noch keine BT-Quellen. Füge eine BT-Quelle hinzu, um nach Ressourcen zu suchen.“

## Häufige Situationen

- **Lädt nicht / Geschwindigkeit 0**: Prüfe zuerst die Seeder – bei 0 such ein anderes Release; dann, ob der Router den Lausch-Port blockiert und ob UPnP an ist; probiere auch das Tracker-Abonnement. Leicht zu übersehen: **IPv6 ist aus**. Viele Seeder sind heute nur über IPv6 erreichbar; sobald IPv6 an Router und System aktiviert ist (die meisten Provider bieten es), springt die Zahl der erreichbaren Seeder oft um ein Mehrfaches – und IPv6-Peers können dich ganz ohne Portweiterleitung erreichen.
- **Nichts gefunden**: Prüfe zuerst, ob du eine BT-Seite / einen Torznab-Indexer hinzugefügt hast und ob „Verwenden für“ der Seite die richtige Kategorie enthält (eine Seite, bei der nur Anime angekreuzt ist, nimmt an Filmsuchen nicht teil); zur Formulierung der Suche siehe [Du findest einen Anime nicht?](/faq/search-tips.de).
- **Übertragung an qBittorrent fehlgeschlagen**: WebUI-Adresse, Zugangsdaten und ob in qB die „Web-Benutzeroberfläche“ aktiviert ist; ohne Pfadzuordnungen zwischen Rechnern können fertige Dateien nicht gefunden werden.
- **Seeding nach Umbenennen gestoppt**: Umbenennen / Verschieben innerhalb von Fushi läuft über die Engine und behält das Seeding bei; Umbenennen im Dateimanager bricht es ab.
- **iOS**: Gemäß den App-Store-Regeln keine Suche und kein Download (das gesamte Modul „Durchsuchen“ fehlt).
- **„Dieser Installation fehlt die Laufzeit der eingebauten Engine“**: ein unvollständiges Paket – installiere mit dem vollständigen Installer neu oder wechsle zu einem externen qB.
