---
title: "Wie installiere ich Fushi unter iOS? Warum gibt es auf dem iPhone kein Entdecken und keine Online-Quellen?"
description: "Fushi für iPhone / iPad wird über TestFlight installiert und braucht iOS 15.1 oder neuer. Wegen der App-Store-Richtlinien hat die iOS-Version kein Durchsuchen-Modul: keine Entdecken-Seite, keine Online-Quellen für Manga / Video / Romane und kein Download-Center. Lokal importierte Light Novels, Manga und Anime funktionieren wie gewohnt, auch Nachschlagen und Kartenerstellung, die Fushi-Wiederholung, Medienserver und die Verbindung mit anderen Geräten sind dabei. Die Seite „Spiele“ ist ein Streaming-Client."
category: "Einrichtung"
order: 41.4
date: 2026-11-30
lang: de
---

Fushi auf iPhone und iPad wird über **TestFlight** installiert und braucht **iOS 15.1 oder neuer**. Oberfläche, Reader und Player sind dieselben wie auf den anderen Plattformen, aber die App-Store-Regeln lassen einige Arten von Funktionen weg. Im Folgenden: zuerst die Installation, dann was fehlt, warum, und wie du es umgehen kannst.

## Wie installiere ich es auf iPhone / iPad?

1. Installiere Apples **TestFlight**-App aus dem App Store.
2. Öffne auf deinem iPhone / iPad den öffentlichen TestFlight-Einladungslink von Fushi: [testflight.apple.com/join/j88d69jx](https://testflight.apple.com/join/j88d69jx) (auch in der iOS-Zeile auf der [Download-Seite](/de/download) steht „Über TestFlight installieren“).
3. Tippe in TestFlight auf „Akzeptieren“ → „Installieren“; danach erscheint Fushi auf deinem Home-Bildschirm.
4. Beim ersten Start öffnet sich der Einrichtungsassistent: Sprache und Design wählen, Funktionen auswählen, das empfohlene Paket installieren und „Wie du wiederholst“ festlegen. Standard ist die **Fushi-Wiederholung**, die auch unter iOS eingebaut ist; die Karten, die du erstellst, landen direkt in der Wiederholung. Siehe [Kann ich ohne Anki wiederholen?](/faq/srs.de)
   - **Wenn du lieber bei Anki bleiben willst**: Tippe in diesem Schritt auf „Stattdessen Anki verwenden…“; unter iOS wird dann AnkiMobile verbunden. Siehe [Wie verbinde ich Anki?](/faq/anki.de)

**Updates**: Neue Versionen kommen über TestFlight, meist ein paar Tage später als auf den anderen Plattformen (sie durchlaufen zuerst die Verarbeitung durch Apple). Gehe in Fushi zu **Einstellungen → System und Info** und tippe auf „Nach Updates suchen“; bei einer neuen Version erscheint die Schaltfläche „TestFlight öffnen“, über die du das Update einspielst. iOS erlaubt keine Installation aus der App heraus, deshalb gibt es keinen Schalter „Updates automatisch installieren“.

Auf GitHub Releases gibt es außerdem eine `fushi-<version>-ios.ipa`. Dieses Paket ist **nicht signiert** und nur für Leute gedacht, die Apps selbst signieren und sideloaden; alle anderen nehmen TestFlight. Eine per Sideload installierte Version hat denselben Funktionsumfang wie die TestFlight-Version, die Einschränkungen unten gelten also auch für sie.

## Welche Funktionen fehlen unter iOS?

Die iOS-Version hat kein **Durchsuchen**-Modul. Konkret ist auf iPhone / iPad Folgendes nicht verfügbar:

| Fehlt | Was es auf anderen Plattformen ist |
|---|---|
| **Entdecken** | Der Tab „Entdecken“ des Durchsuchen-Moduls sowie der Unter-Tab „Entdecken“ jeder Bibliotheksseite (Bücher, Manga, Video, Spiele); die eingebauten externen Entdeckungsquellen und Video-Ressourcen-Indexer (Server, deren Adresse du selbst eingibst – OPDS, AList / OpenList, Kavita, Audiobookshelf – sind nicht betroffen und können weiter durchsucht, gelesen und auf das Gerät heruntergeladen werden) |
| **Online-Manga-Quellen** | Mihon-Erweiterungen und mokuro.moe-Band-Downloads; siehe [Wie lese ich Manga online und erfasse den Text per OCR für Karten?](/faq/manga-online.de) |
| **Online-Videoquellen** | Aniyomi-Erweiterungen; siehe [Wie streame ich Anime über eine Videoquelle?](/faq/anime-online.de) |
| **Online-Romanquellen** | LNReader-Plugins |
| **Download-Center** | Die Download-Warteschlange für BitTorrent / Magnet / Direktlinks, einschließlich eines externen qBittorrent |
| **Online-Musikquellen** | Plugin-Quellen im Musikmodul, die sich mit Musikplattformen von Drittanbietern verbinden, und die eingebaute YouTube-Quelle (deine lokale Bibliothek und deine eigenen Jellyfin- / Subsonic-Server funktionieren wie gewohnt) |
| **Blu-ray-AACS-Entschlüsselung** | Verschlüsselte Blu-ray-Discs lassen sich nicht direkt abspielen (entschlüsselte Kopien und unverschlüsselte Discs laufen wie gewohnt) |

Auch der „KI-Download“ auf der Entdecken-Seite entfällt; siehe [Was ist der KI-Download?](/faq/ai-download.de)

## Warum fehlen sie? Nicht, weil iOS es nicht kann

Nichts davon ist technisch unmöglich – derselbe Code läuft auf Android, Windows und macOS. Der Grund ist, dass die **App-Store-Richtlinien** solche Funktionen **nicht erlauben**: eingebaute Inhaltsindizes und Torrent-Quellen von Drittanbietern, Inhaltsquellen-Hosts, die zur Laufzeit beliebige Erweiterungs-Repositories von Drittanbietern laden (Mihon- / Aniyomi-Erweiterungen, LNReader-Plugins – die Plugins selbst sind Code von Drittanbietern), universelle BitTorrent- / Magnet-Downloader und das Aufheben von Kopierschutz auf Discs führen zur Ablehnung von Apps.

Fushi entfernt deshalb genau diese Fähigkeiten aus der iOS-Version und sonst nichts; die anderen vier Plattformen werden nicht über einen Store verteilt und sind überhaupt nicht betroffen. Entscheidend ist „Ist das iOS?“, nicht, ob du über TestFlight installiert oder per Sideload geladen hast.

## Was bleibt unter iOS erhalten?

Abgesehen von dieser Tabelle funktioniert alles wie auf den anderen Plattformen:

- **Lokaler Import, Lesen und Wiedergabe**: EPUB-Light-Novels, Manga, lokale Videos und Anime sowie Hörbücher lassen sich importieren; Reader, Videoplayer, Nachschlagen per Tippen und zweisprachige Untertitel sind alle da.
- **Import aus der Dateien-App** (seit 3.4.0): Lege in der Dateien-App unter Auf meinem iPhone (bzw. iPad) › Fushi die Dateien in den Ordner Books / Manga / Video, tippe dann in Fushi auf der Importseite auf „Aus der Dateien-App importieren“, und alles wird in einem Rutsch importiert; Dateien, die du am Computer per iTunes-Dateifreigabe in die oberste Ebene des Fushi-Ordners kopierst, werden importiert, nachdem Fushi dich gefragt hat.
- **Wörterbücher und Kartenerstellung**: Wörterbuchimport, das empfohlene Paket, das Nachschlage-Popup und Karten mit einem Tipp (mit Satz, Screenshot und Originalton); siehe [Es ist installiert – wie erstelle ich beim Anime-Schauen Karten?](/faq/first-card.de)
- **Fushi-Wiederholung**: Die Standardmethode zum Wiederholen; die eingebaute Spaced Repetition funktioniert auch unter iOS, und die Karten, die du erstellst, landen direkt in der Wiederholung; siehe [Kann ich ohne Anki wiederholen?](/faq/srs.de). Wenn du lieber bei Anki bleiben willst, stelle unter **Einstellungen → Kartenerstellung** das „Mining-Ziel“ auf Anki um und erstelle Karten in AnkiMobile.
- **Medienserver**: Jellyfin / Emby / Plex verbinden, durchsuchen und abspielen wie gewohnt; siehe [Was sind Jellyfin, Emby und Plex?](/faq/media-servers.de)
- **Fushi-Verbindung (Interconnect)**: Koppele das Gerät mit einem Computer oder dem [Fushi-Server](/faq/server.de), um dessen Medienbibliothek zu durchsuchen, davon zu streamen und Fortschritt sowie Backups zu synchronisieren.
- **Die Seite „Spiele“ ist ein Streaming-Client**: Das Erfassen von Galgame-Text / -Sprache gibt es nur unter Windows; auf iPhone / iPad listet die Seite „Spiele“ die Spielebibliotheken gekoppelter Windows-PCs auf, startet ein Spiel auf Wunsch aus der Ferne und streamt es zu dir; die Karten entstehen auf dem PC.

## Wie schaue ich dann Online-Inhalte auf dem iPhone?

Am reibungslosesten ist es, wenn ein anderes Gerät die „Quelle“ ist und das iPhone nur zuschaut:

1. Nutze die Online-Quellen oder Download-Funktionen von Fushi auf einem Windows- / Mac-Computer, um Bücher, Manga und Anime in eine lokale Bibliothek zu holen; wenn du ein NAS hast, kann auch der [Fushi-Server](/faq/server.de) darauf für dich herunterladen und importieren.
2. Mache diesen Computer oder Server zum Host und koppele das iPhone über die [Fushi-Verbindung](/faq/interconnect.de) damit (das iPhone ist der Client); dann kannst du direkt auf dem iPhone die Bibliothek durchsuchen, streamen und den Fortschritt synchronisieren.
3. Oder lege die Inhalte in dein eigenes Jellyfin / Emby / Plex und schaue sie auf dem iPhone als Medienserver.

So ist alles auf dem iPhone „deine eigene Bibliothek“, außerhalb dessen, was die Review-Regeln einschränken, und Nachschlagen und Kartenerstellung funktionieren genau gleich. Einen Überblick über alle Plattformen findest du unter [Welche Plattformen werden unterstützt?](/faq/platforms.de); für die Installation auf anderen Plattformen siehe [Wie installiere ich Fushi unter Android?](/faq/android-install.de) und [Wie installiere ich Fushi unter macOS?](/faq/macos-install.de)
