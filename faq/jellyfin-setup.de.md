---
title: "Wie spiele ich Anime von einem Jellyfin- / Emby- / Plex-Server in Fushi ab?"
description: "Einstellungen → Onlinedienste → Jellyfin · Emby (oder Plex): Serveradresse eingeben und anmelden. Danach durchsuchst du die eigenen Ordner des Servers im Abschnitt „Medienserver“ der Videobibliothek. Videos werden direkt gestreamt, Untertitelspuren bleiben antippbar für Nachschlagen und Karten-Mining, und der Wiedergabefortschritt wird in beide Richtungen mit dem Server synchronisiert. Funktioniert unter Windows, macOS, Linux, Android und iOS."
category: "Video"
order: 82
date: 2026-11-30
lang: de
---

Wenn du zu Hause Jellyfin, Emby oder Plex betreibst, musst du Anime nicht noch einmal in Fushi kopieren: Einmal anmelden, und die Videos des Servers laufen direkt in Fushi – Wörter antippen und Karten erstellen wie gewohnt. Jellyfin und Emby teilen sich eine API, daher gelten die folgenden Schritte für beide; Plex steht am Ende. (Du weißt nicht, was das ist? Beginne mit [Was sind Jellyfin, Emby und Plex?](/faq/media-servers.de).)

## Bevor du anfängst

- Der Server ist installiert, hat seine Bibliotheken gescannt, und du siehst deine Anime in seiner eigenen Weboberfläche oder App.
- Du kennst die Serveradresse: im LAN typischerweise `http://192.168.x.x:8096` (Jellyfin und Emby verwenden beide standardmäßig Port 8096; Jellyfin mit aktiviertem HTTPS nutzt 8920; hinter einem Reverse-Proxy ist es deine eigene Domain). Verwende auf dem Handy die IP-Adresse – Android und iOS können keine `.local`-Namen oder Windows-Computernamen auflösen.
- Ein Konto auf dem Server (Benutzername + Passwort). Emby-Nutzer, die sich über Emby Connect anmelden, brauchen auf dem Server ein lokales Passwort für diesen Benutzer.

## Schritt 1: Anmelden

**Einstellungen → Onlinedienste → Jellyfin · Emby**

1. Wähle **Server hinzufügen** und gib die obige Adresse als **Server-URL** ein. Achte auf Doppelpunkte und Punkte in Vollbreite, wenn du mit einer CJK-Eingabemethode tippst.
2. Gib Benutzername und Passwort ein und drücke **Anmelden**. Bei Erfolg erscheint der Server unter „Angemeldete Server“. Du kannst dich bei mehreren Servern anmelden.

Das Anmelde-Token wird auf dem Gerät gespeichert; **Abmelden** löscht es zusammen mit dem Cache dieses Servers.

Hat ein Server mehrere Adressen (LAN, öffentlich, Reverse-Proxy), füge sie unter seinen **Routen** mit „Route hinzufügen“ hinzu und wechsle jederzeit; die Anmeldung gilt auf jeder Route.

## Schritt 2: Im Abschnitt „Medienserver“ stöbern

Die Videobibliothek hat oben einen Abschnitt **Medienserver**: Server → Bibliothek → Serie → Staffel → Folge, du durchsuchst also den eigenen Ordnerbaum des Servers, dazu „Diesen Server durchsuchen“. Tippe auf eine Folge:

- **Direktes Streaming**: kein Transcoding; der Server streamt die Originaldatei und Fushis eigener Player dekodiert sie, daher sind HEVC / 10 Bit / mkv kein Problem.
- **Untertitel**: Die Textuntertitel des Servers für dieses Video (externe `.srt` / `.ass` oder Textspuren in der mkv) werden automatisch abgerufen und als externe Untertitel geladen – **antippbar und für Karten nutzbar**. Grafische Spuren wie PGS enthalten keinen Text und brauchen OCR, siehe [externe, eingebettete und eingebrannte Untertitel](/faq/subtitle-types.de). Kein japanischer Untertitel auf dem Server? Importiere einen von Hand oder lass Jimaku ihn zuordnen, genau wie bei einem lokalen Video.
- **Fortschritt in beide Richtungen synchronisiert**: Der Server merkt sich, wo du bist (alle 10 Sekunden, wie im Jellyfin-Webclient), und Fushi liest den Fortsetzungspunkt des Servers – hörst du in der Jellyfin-Handy-App mittendrin auf, macht Fushi dort weiter, und umgekehrt.
- **Auf dieses Gerät herunterladen**: Zum Offline-Ansehen oder zum Exportieren von Clips lädst du die ganze Datei über das Kartenmenü herunter; der Clip-Export funktioniert nur mit lokalen Dateien.
- Das Erstellen von Karten aus einem Stream ist langsamer; unter „Einstellungen → Kartenerstellung → Mining von Online-Videos“ kannst du im Hintergrund oder nach dem Ansehen Karten erstellen, siehe [den Streaming-Artikel](/faq/anime-online.de).

## Gemeinsam mit lokalen Videos anzeigen

Standardmäßig erscheinen Medienserver-Einträge nur im Abschnitt „Medienserver“. Damit sie in Start-, Serien- und Alle-Videos-Ansicht neben lokalen Videos auftauchen, aktiviere in den Servereinstellungen **In der Videobibliothek anzeigen** und passe bei Bedarf zwei Optionen an:

- **Aufzulistende Bibliotheken**: nichts angehakt = alle Videobibliotheken. Bei einem großen Server (zehntausende Einträge oder ein öffentlicher) **hake nur die ein oder zwei Bibliotheken an, die du wirklich schaust** – das Mischen bedeutet, die Listen des Servers seitenweise abzurufen, und einen ganzen Server aufzulisten ist langsam und kann für den Server wie Missbrauch aussehen.
- **Beim Öffnen von Video automatisch auflisten**: Schalte es bei sehr großen Servern aus und liste nur beim **Herunterziehen zum Aktualisieren** in der Videobibliothek auf.

## Plex

**Einstellungen → Onlinedienste → Plex**: **Mit Plex anmelden** (Fushi im Browser autorisieren; erreichbare Server des Kontos werden automatisch hinzugefügt) oder **Manuell verbinden** mit Serveradresse und einem X-Plex-Token. Danach durchsuchst du ihn im selben Abschnitt „Medienserver“; die Wiedergabe streamt die Originaldatei direkt, ohne Plex-Transcoding. Auch der Fortschritt wird mit dem Plex-Server synchronisiert: Deine Position wird beim Ansehen gespeichert, und eine Folge gilt ab 90 % als gesehen.

## Auch Musik

Dieser Artikel handelt von Video. Musikbibliotheken deines Servers lassen sich auch im Musikmodul von Fushi abspielen: Hier angemeldete Jellyfin- / Emby-Server werden automatisch in den Musikserver-Einstellungen aufgelistet, wo ein Schalter ihre Alben zu deiner Bibliothek hinzufügt; OpenSubsonic-Server wie Navidrome fügst du dort separat hinzu. Seit 3.4.0 werden Alben, Offline-Downloads, Favoriten und Server-Liedtexte unterstützt; siehe [Musik](/faq/music.de).

## Häufige Situationen

- **Anmeldung schlägt fehl**: Öffne zuerst dieselbe Adresse in einem Browser auf dem Handy oder Desktop, um sicherzugehen, dass sie lädt; gib den Port an; hinter einem Reverse-Proxy mit HTTPS verwende `https://`; bei Jellyfin / Emby sind Benutzername und Passwort das Serverkonto, nicht ein Cloud-Konto wie Emby Connect.
- **Die Liste ist leer**: Die Bibliothek ist kein Videotyp (in Jellyfin muss der Bibliothekstyp Filme / Serien / Gemischte Inhalte sein); im gemischten Modus kann auch „Automatisch auflisten“ ausgeschaltet sein – ziehe zum Aktualisieren herunter.
- **Der gemischte Modus listet nur einen Teil des Servers auf**: Server mit hunderttausenden Einträgen lösen die Seitenabruf-Sicherung aus, und Fushi teilt dir mit, dass die Liste unvollständig ist; hake weniger Bibliotheken an oder durchsuche einfach den Abschnitt „Medienserver“.
- **Der Server lehnt die App ab**: Manche Server erlauben nur bestimmte Clients; frage den Administrator des Servers.
- **Du willst gar keinen Server betreiben**: Fushi auf deinem Computer kann selbst der Host sein, siehe [Fushi-Verbindung](/faq/interconnect.de).
