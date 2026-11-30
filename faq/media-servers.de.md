---
title: "Was sind Jellyfin, Emby und Plex, und was haben sie mit Fushi zu tun?"
description: "Jellyfin, Emby und Plex sind „Medienserver“: Auf einem NAS oder einem dauerhaft laufenden PC installiert, ordnen sie die Videos auf Ihren Laufwerken zu einer Bibliothek mit Postern, die Smartphones, Fernseher und andere Computer streamen können. Fushi funktioniert als Client für alle drei (Untertitel bleiben antippbar für Nachschlagen und Karten, der Fortschritt wird mit dem Server synchronisiert) und verbindet sich auch mit SFTP / WebDAV / AList, Kavita, Audiobookshelf und OPDS oder per Verbindung mit einem anderen Fushi."
category: "Untertitel & Video-Grundlagen"
order: 250
date: 2026-11-30
lang: de
---

## Was ein Medienserver ist

Hat man erst einmal genug Anime gesammelt, entsteht ein Problem: Die Dateien liegen auf dem Lern-PC (oder einem NAS), man möchte aber auf dem Fernseher im Wohnzimmer, dem Smartphone im Bett oder dem Laptop bei der Arbeit schauen – ohne sie jedes Mal herumzukopieren.

Ein **Medienserver** löst das: ein Programm, das auf dem Rechner mit den Dateien läuft und drei Dinge tut:

1. Er **durchsucht** Ihre Videoordner, erkennt Serien anhand der Dateinamen, [scrapt](/faq/scraping.de) Poster, Inhaltsangaben und Episodenlisten aus dem Web und ordnet alles zu einer Wand aus Covern an.
2. Er **liefert** das aus: Andere Geräte verbinden sich übers Netzwerk, stöbern in der Wand, tippen auf eine Serie, und sie wird abgespielt – ohne Kopieren, gestreamt während der Wiedergabe.
3. Er **merkt sich den Fortschritt pro Gerät** – eine halbe Folge auf dem Smartphone, auf dem Fernseher geht es dort weiter.

Der Rechner, auf dem der Server läuft, ist die **Serverseite**; die Geräte, die sich verbinden, sind **Clients** – die eigenen Apps des Projekts, eine Webseite, eine TV-Box oder Fushi.

## Die drei Namen

| | Jellyfin | Emby | Plex |
|---|---|---|---|
| Preis | Völlig kostenlos, Open Source | Grundfunktionen kostenlos, Premium-Funktionen erfordern Emby Premiere | Grundfunktionen kostenlos, viele Funktionen erfordern Plex Pass |
| Konten | Nur lokale Konten, keine Verbindung nach außen | Lokale Konten + optional Emby Connect | Plex-Konto erforderlich, Anmeldung läuft über die Server von Plex |
| Client-Abdeckung | Alle wichtigen Plattformen, viele Clients von Drittanbietern | Alle wichtigen Plattformen | Am breitesten, beste TV- / Set-Top-Unterstützung |
| Anime / Fansub-Releases | Über Plugins (AniDB / AniList) und Community-Scraper | Hat Anime-Plugins | Nicht freundlich zu Fansub-Benennung |
| Standardport | 8096 | 8096 | 32400 |

**Jellyfin** spaltete sich 2018 vom Open-Source-Code von Emby ab, woraufhin Emby Closed Source wurde. Ihre APIs sind bis heute weitgehend kompatibel, weshalb viele Clients (Fushi eingeschlossen) beide mit einer Codebasis unterstützen. **Plex** ist eine eigene Linie – kommerzieller und wartungsärmer, aber Konten und einige Funktionen hängen von Plex' eigenen Diensten ab, und die API unterscheidet sich.

Zum Anime-Schauen, um Japanisch zu lernen, passt **Jellyfin** meist am besten: kostenlos, kein Konto, gute Handhabung von Untertitelspuren und externen Untertiteln und viele Anime-Scraping-Plugins.

## Begriffe, denen Sie begegnen werden

- **NAS**: Network Attached Storage – im Grunde ein kleiner, dauerhaft laufender Computer voller Laufwerke (Synology, QNAP, Eigenbau). Das übliche Zuhause eines Medienservers.
- **Direct Play vs. Transkodierung**: Kann der Client die Datei dekodieren, streamt der Server sie unverändert (Direct Play) – fast ohne CPU-Last. Kann er es nicht (ein Fernseher ohne HEVC-10-Bit-Unterstützung), kodiert der Server in Echtzeit in ein passendes Format um, was CPU / GPU stark belastet. Fushi nutzt libmpv, dekodiert alles und spielt von Jellyfin / Emby / Plex normalerweise per Direct Play ab.
- **Scraper / Metadaten**: der Teil, der Serien erkennt und Poster holt, siehe [Was Scraping ist](/faq/scraping.de).
- **SMB / WebDAV / SFTP**: keine Medienserver, sondern Protokolle für **Netzwerk-Dateifreigabe** – sie geben einen Ordner frei, ohne Posterwand oder Fortschritt, sind aber einfach. Server wie Jellyfin lesen ihre Dateien oft selbst von einer SMB-Freigabe. Die Netzwerkquellen von Fushi unterstützen **SFTP, WebDAV und AList / OpenList** (Video und Musik werden direkt gestreamt; Bücher und Manga unterstützen zusätzlich FTP und werden heruntergeladen und dann importiert). SMB-Freigaben lassen sich nicht direkt hinzufügen.
- **OPDS**: der entsprechende Standard für Bücher. Bibliotheksserver wie Calibre-Web, Komga und Kavita veröffentlichen ihren Katalog über OPDS, und Reader verbinden sich zum Herunterladen.
- **DLNA**: ein älteres LAN-Übertragungsprotokoll, das Fernseher und Lautsprecher unterstützen; wenige Funktionen, meist aus Kompatibilitätsgründen erhalten.

## Wie das mit Fushi zusammenhängt

Fushi ist kein Medienserver, sondern Player plus Lernwerkzeug – **Wörter in Untertiteln antippen, nachschlagen und Karten erstellen** ist der Kern. Aber es kann Videos aus all dem beziehen:

- **Jellyfin / Emby / Plex**: Melden Sie sich in Fushi bei Ihrem Server an und durchsuchen Sie dessen Ordner im Abschnitt „Medienserver“ der Videobibliothek; Videos werden beim Antippen gestreamt, Untertitelspuren bleiben antippbar, und der Wiedergabefortschritt wird in beide Richtungen mit dem Server synchronisiert. Einrichtung: [Wie spiele ich Anime von einem Jellyfin- / Emby- / Plex-Server in Fushi ab?](/faq/jellyfin-setup.de) Musikbibliotheken auf dem Server lassen sich auch im Musikmodul von Fushi abspielen, siehe [Musik](/faq/music.de).
- **SFTP / WebDAV / AList**: Fügen Sie auf der Importseite für Video, Musik, Bücher oder Manga eine Netzwerkquelle hinzu („Quelle hinzufügen › Netzwerk“); Video und Musik werden direkt gestreamt, Bücher und Manga werden heruntergeladen und importiert (sie unterstützen auch FTP).
- **AList / OpenList**: Sie können unter **Einstellungen → Onlinedienste → AList-/OpenList-Seiten** auch Seiten hinzufügen, um deren Dateien auf der Seite „Entdecken“ zu durchsuchen und herunterzuladen.
- **Kavita**: Fügen Sie es unter **Einstellungen → Onlinedienste → Kavita-Server** hinzu, um die Manga und Bücher des Servers online zu lesen, herunterzuladen und den Lesefortschritt in beide Richtungen zu synchronisieren.
- **Audiobookshelf**: ein selbst gehosteter Hörbuchserver, hinzugefügt unter **Einstellungen → Onlinedienste → Audiobookshelf-Server**; streamen Sie seine Hörbücher und Podcasts im Audiobookshelf-Tab der Bibliothek.
- **OPDS**: Fügen Sie Calibre-Web, Komga, Kavita und ähnliche Server unter **Einstellungen → Onlinedienste → OPDS-Kataloge** hinzu und durchsuchen und laden Sie dann Bücher und Manga auf der Seite „Entdecken“ herunter.
- **Fushi-Verbindung**: gar kein Server nötig – das Fushi auf Ihrem PC wird mit einem Schalter zum „Host“, und das Fushi auf Ihrem Smartphone verbindet sich damit, um die Anime, Bücher und Manga des PCs anzusehen und dessen Wörterbücher und Anki zu nutzen; Server, bei denen der Host angemeldet ist (Jellyfin, Plex, Kavita usw.), lassen sich außerdem mit Ihren eigenen anderen Geräten teilen, sodass Sie sich nicht erneut anmelden müssen. Siehe [Fushi-Verbindung](/faq/interconnect.de).

Plex meldet sich anders an als die anderen beiden: Autorisieren Sie sich im Browser mit Ihrem Plex-Konto oder geben Sie die Serveradresse und ein X-Plex-Token von Hand ein – siehe [den Einrichtungsartikel](/faq/jellyfin-setup.de).
