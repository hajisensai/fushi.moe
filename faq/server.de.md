---
title: "Was ist der Fushi-Server (fushi_server) und wie setze ich ihn auf einem NAS oder Linux-Server ein?"
description: "fushi_server ist ein Fushi-Host ohne grafische Oberfläche, aber mit Web-Verwaltung (WebUI), gedacht für NAS, Heimserver oder VPS. Sobald sich Handy und Computer über Fushi Interconnect mit ihm koppeln, können sie dessen Anime, Bücher und Manga streamen, Wörter in seinen Wörterbüchern nachschlagen und ihm Manga-OCR, Untertitelerkennung (ASR), Anime-Downloads und das Fushi-Wiederholen überlassen. Es gibt ein offizielles Docker-Image; Linux-Installation und systemd-Schritte sind enthalten."
category: "Einrichtung"
order: 56
date: 2026-11-30
lang: de
---

Üblicherweise nutzt man [Fushi Interconnect](/faq/interconnect.de) nach dem Muster „Computer als Host, Handy als Client". Der Haken: Der Computer muss eingeschaltet bleiben. Man ist unterwegs, will den Anime auf dem Computer zu Hause ansehen, und der ist in den Ruhezustand gegangen. **fushi_server** ist genau dafür gedacht: ein Fushi-Host-Prozess ohne grafische Oberfläche, der auf einem NAS, Heimserver oder VPS läuft und rund um die Uhr online bleibt.

Er führt **denselben** Interconnect-Host-Code aus, den das Desktop-Fushi als Host verwendet. Fushi auf Handy oder Computer braucht deshalb keine zusätzliche Einrichtung: einmal koppeln, und in den Quellenlisten erscheint er wie ein Computer mit aktiviertem Host-Dienst.

## Was er kann

| Funktion | Beschreibung |
|---|---|
| **Medienbibliothek als Host** | Durchsucht die Video-, Buch-, Manga- und Hörbuchordner auf dem Server; Clients durchstöbern, streamen und synchronisieren den Fortschritt. Auch Wörterbuchpakete können dort liegen |
| **Manga-OCR für ganze Bände** | Ein Client übergibt einen Manga-Band; der Server führt Erkennung und Texterkennung aus und schickt mokuro-Ergebnisse zurück, sodass das Handy kein Modell herunterladen muss |
| **Untertitelerkennung (ASR)** | Transkribiert eine Tonspur oder ein Video auf dem Server in SRT-Untertitel (mit Zeitangaben pro Wort); siehe [Sprache zu Untertiteln](/faq/asr-subtitles.de) |
| **Downloads auf dem Server** | Eingebaute BitTorrent-Engine (oder ein externes qBittorrent); Anime, Romane, Manga und Hörbücher landen auf dem Server und werden automatisch zur Bibliothek hinzugefügt |
| **Inhalts-Abonnements** | Abos für laufende Serien liegen auf dem Server und werden von ihm geprüft (gegen BT-Seiten / Torznab, die du selbst hinzufügst – Fushi hat keine eingebauten BT-Seiten), sodass neue Folgen auch bei ausgeschaltetem Handy eintreffen |
| **Bildschirm-OCR** | Ein Client schickt einen Screenshot und erhält den erkannten Text zeilenweise zurück |
| **Remote-Nachschlagen** | Mit mitgelieferter Wörterbuch-Engine lassen sich Wörter, die ein Client lokal nicht findet, auf dem Server nachschlagen |
| **Fushi-Wiederholen** | Hält die Fushi-Wiederholungssammlung für deine gekoppelten Geräte vor: Handys können das „Remote-Wiederholen" nutzen, und RWKV-Decks werden ebenfalls mit RWKV auf dem Server geplant. Ein optionaler AnkiConnect-kompatibler Endpunkt erlaubt es Yomitan und anderen, Karten zur Wiederholungsbibliothek hinzuzufügen (standardmäßig aus). Welche Profile bereitgestellt werden, wählst du auf der Wiederholen-Seite der WebUI |
| **Anki-Zustellung** | Karten, die auf einem Handy ohne Anki erstellt wurden, kann der Server in Anki schreiben und mit einem Anki-Sync-Server abgleichen (erfordert die mitgelieferte Anki-Sync-Komponente) |
| **WebUI** | Seit 3.4.0 in M3E neu gebaut. Im Browser: Status, Kopplungs-PIN, Bibliotheksordner, Uploads, Aufgaben und Downloads, Modelle, Einstellungen, Protokolle |

Was er **nicht** kann: Es gibt keine Spielebibliothek und kein Game-Streaming, keine Wiedergabe der Wortaussprache (lokale Audiodatenbanken werden dort nur abgelegt, damit andere Geräte sie abrufen können), keine Entdecken-Oberfläche – Abos legst du auf der Entdecken-Seite eines Clients an oder in der WebUI über einen Suchbegriff – und noch keine Musikbibliothek (es gibt kein `kind` namens `music`).

## Downloads und Voraussetzungen

Die Release-Pakete liegen im separaten GitHub-Repository [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases):

- `fushi_server-<version>-<seq>-linux-x64.tar.gz`
- `fushi_server-<version>-<seq>-windows-x64.zip`

Die Versionsnummer entspricht der Fushi-App, und alle drei Kanäle werden automatisch zusammen mit der App veröffentlicht: Stabile Versionen sind als Latest markiert, Betas sind Vorabversionen, und Debug-Builds sind das fortlaufende Release `debug-rolling`. **Aktualisiere beim Umstieg auf 3.4 den Server zusammen mit der App** – die Wiederholungsbibliothek ist auf Protokoll 4 umgezogen, und ein älterer Server kann sich nicht mehr mit ihr synchronisieren.

Anforderungen an den Zielrechner:

- **Linux x86-64 mit glibc ≥ 2.35** (Debian 12 / Ubuntu 22.04 oder neuer). Die eingebaute BitTorrent-Engine und das für OCR / ASR verwendete onnxruntime (CPU-Build) sind im Paket enthalten, du musst also weder libtorrent noch libssl installieren.
- **ffmpeg / ffprobe**: werden für Video-Titelbilder, das Dekodieren von Audio für ASR und das Remuxen nach Downloads verwendet. Sind sie nicht im PATH, gib in der Konfigurationsdatei die Pfade bei `ffmpeg:` / `ffprobe:` an.
- **Optional** `avahi-utils`: Ist `avahi-publish` verfügbar, kündigt sich der Server im LAN an, sodass Handys ihn automatisch finden; ohne es kannst du trotzdem koppeln, indem du die Adresse eingibst.

Läuft er auf meinem NAS? Ein x86-64-NAS genügt, sofern es eine Linux-Umgebung mit glibc ≥ 2.35 bereitstellen kann – entweder das System selbst oder eine Debian-12- / Ubuntu-22.04+-VM bzw. ein Container, den du auf dem NAS einrichtest und in den du das Paket entpackst. Du kannst auch das offizielle Docker-Image verwenden (siehe nächster Abschnitt). **Für ARM-NAS und Raspberry Pi gibt es kein vorgefertigtes Paket, und das Docker-Image gibt es nur für amd64**; baue es selbst mit dem Dart SDK (≥ 3.8), indem du im Quellbaum in `packages/fushi_server` `dart pub get` und `dart build cli` ausführst (nicht `dart compile exe` – das kann sqlite3 nicht bündeln).

## Einsatz mit Docker

Mit jedem Release wird das offizielle Image `ghcr.io/hajisensai/fushi-server` veröffentlicht (nur linux/amd64, Debian-basiert, mit ffmpeg / ffprobe / 7z). Die Tags folgen den Kanälen: Stabile Versionen `latest` (plus `x.y.z` / `x.y` / `x`), Betas `beta`, Debug-Builds `debug`.

Im Quellbaum liegt unter `packages/fushi_server/docker/` ein Compose-Setup: Kopiere `.env.example` nach `.env`, trage `PUID` / `PGID`, Ports sowie Konfigurations- und Medienordner ein, setze `FUSHI_IMAGE` auf `ghcr.io/hajisensai/fushi-server:latest` und führe `docker compose up -d` aus. Die wichtigsten Punkte:

- Alle Daten liegen im Volume `/config` (die Konfigurationsdatei und `data/`); dieser eine Ordner ist also alles, was du sichern musst. Binde deine Medien unter `/media` ein und füge Bibliotheken in der WebUI über ihre Pfade im Container hinzu (etwa `/media/anime`).
- Das `admin_token` beim ersten Start und die Kopplungs-PIN werden in `docker compose logs fushi-server` ausgegeben.
- Der Container kündigt sich nicht im LAN an; koppeln kannst du, indem du in Fushi `<Host-Adresse>:38765` eingibst.
- Zum Aktualisieren ziehst du das neue Image und erstellst den Container neu; Remote-Updates aus der App werden im Container abgelehnt. Sobald eine neuere Version die Datenbank aktualisiert hat, kannst du nicht mehr zu einem älteren Image zurück – sichere daher `/config`, bevor du die Version wechselst.

Für Unraid, Synology und TrueNAS SCALE siehe `docker/README.md` im Quellbaum.

## Einsatz unter Linux

### 1. Entpacken und initialisieren

```bash
tar -xzf fushi_server-*-linux-x64.tar.gz -C /opt
cd /opt/fushi_server
bin/fushi_server init                # writes fushi_server.yaml (with a random admin_token)
```

### 2. Konfigurationsdatei bearbeiten

Öffne `fushi_server.yaml`. Der wichtigste Teil ist `libraries` – dort liegen deine Anime, Bücher und Manga:

```yaml
data_dir: "data"              # database, interconnect identity, jobs, logs, downloads
port: 38765                   # interconnect port that clients connect to
tls: true                     # self-signed certificate + fingerprint check; leave it on
device_name: "nas"
lan_requires_pin: true        # pairing PIN; leave it on
admin_port: 38780             # WebUI port; 0 = off
metadata_locale: "en"         # language for scraped metadata
libraries:
  - id: "anime"
    path: "/srv/media/anime"
    kind: "video"
    enabled: true
  - id: "manga"
    path: "/srv/media/manga"
    kind: "manga"
    enabled: true
```

`kind` ist `video`, `book`, `manga` oder `audiobook`. Manga-Ordner erkennen `.mokuro`-Bände, Einzeldatei-Bände (cbz / zip / cbr / rar / cb7; für die rar-Familie wird 7-Zip benötigt) und einfache Bildordner – PDF wird noch nicht unterstützt. Eine Hörbuchbibliothek behandelt jeden Ordner mit Audiodateien als ein Buch, optional mit EPUB / Untertiteln.

Das Anime-Scraping (Cover, Inhaltsangaben, Folgeninfos) nutzt dieselben Metadatenquellen wie die App (AniDB als Standard-Hauptquelle, TMDB als Ergänzung), aber der Server **hat nicht den in die App eingebauten TMDB-Schlüssel** – um TMDB zu nutzen, trage deinen eigenen `tmdb_api_key` in die Konfiguration ein. Was Scraping ist, steht unter [Anime-Scraping](/faq/scraping.de).

### 3. Starten und den ersten Scan ausführen

```bash
bin/fushi_server serve --scan
```

Das Terminal gibt den Interconnect-Port, den TLS-Fingerabdruck und die WebUI-Adresse aus. Öffne `https://<Serveradresse>:38780/` im Browser (das Zertifikat ist selbstsigniert, der Browser warnt also einmal) und melde dich mit dem `admin_token` aus der Konfigurationsdatei an der WebUI an. Token vergessen? Führe `fushi_server admin reset-token` aus.

### 4. Beim Systemstart starten (systemd)

Lege `/etc/systemd/system/fushi_server.service` an:

```ini
[Unit]
Description=Fushi headless server
After=network-online.target

[Service]
User=fushi
WorkingDirectory=/opt/fushi_server
ExecStart=/opt/fushi_server/bin/fushi_server serve --config /opt/fushi_server/fushi_server.yaml
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Dann `systemctl enable --now fushi_server`.

## Handy und Computer verbinden

In Fushi auf Handy oder Computer: **Einstellungen → Fushi Interconnect → Interconnect aktivieren → Kopplung & Geräte**. Erscheint der Server im LAN, tippe ihn an; falls nicht, füge die Adresse `https://<Serveradresse>:38765` von Hand hinzu. Auf dem Server gibt es kein Pop-up, in dem man „Zulassen" antippen könnte, daher läuft die Kopplung über eine PIN: Die 6-stellige PIN erscheint im Terminal des Servers und auf der Seite „Kopplung" der WebUI – gib sie in Fushi ein, und ihr seid gekoppelt.

Danach funktioniert der Client genau wie bei einem Computer als Host: Die Video- / Buch- / Manga-Quellen erhalten eine Fushi-Interconnect-Quelle; stellst du in den Download-Einstellungen „Auf Gerät herunterladen" auf den Server, landen Anime-Downloads auf dem NAS; wählst du als Manga-OCR-Engine die Option „Interconnect-Server", erledigt der gekoppelte Server die Arbeit, ohne dass auf dem Handy etwas heruntergeladen wird.

Um von unterwegs auf dein Zuhause zuzugreifen, gib auf der Einstellungen-Seite der WebUI in der Karte „Fernzugriff" eine öffentliche Adresse bzw. Reverse-Proxy- / DDNS-Adresse (`public_urls`) ein oder aktiviere den P2P-Tunnel (`p2p`). Gekoppelte Geräte erfahren diese Adressen automatisch; das Speichern wirkt sofort, ohne Neustart.

## Alltägliche Verwaltung

- **WebUI**: Status, Kopplung, Bibliothekswurzeln, Uploads (in Teilen und fortsetzbar, mit einem Standard-Gesamtkontingent von 50 GB, damit sie nicht als Cloud-Speicher missbraucht wird), Aufgaben, Downloads, Abos, Modelle, Einstellungen und Protokolle findest du alle hier. Änderungen an Port, TLS, Bind-Adresse oder Torrent-Einstellungen erfordern einen Neustart von `serve`.
- **Kommandozeile**: `fushi_server status` fasst Bibliotheken und Kopplungen zusammen, `fushi_server pair ls` / `pair revoke <peerId>` verwalten gekoppelte Geräte, und `fushi_server models pull <language|ocr>` holt ASR- / OCR-Modelle vorab. Einen laufenden Server steuerst du mit `fushi_server ctl …` (zum Beispiel `ctl scan` zum erneuten Scannen, `ctl dl` für die Download-Warteschlange, `ctl logs -f`, um den Protokollen zu folgen); Offline-Befehle, die die Datenbank direkt öffnen, werden abgelehnt, solange `serve` läuft, damit gleichzeitiges Schreiben nichts beschädigt.
- **Sichern und Wiederherstellen**: Bei gestopptem Dienst schreibt `fushi_server backup create -o <file>` ein Backup-Zip des gesamten Servers (Datenbank, Wiederholungsbibliothek, Konfiguration, Kopplungen und TLS-Identität; standardmäßig auch Bücher und Downloads, mit `--no-documents` nur Einstellungen und Zustand); im laufenden Betrieb nutzt du `fushi_server ctl backup create`. Zum Wiederherstellen stoppst du den Dienst und führst `fushi_server backup restore <file> --yes` aus; die aktuellen Daten werden beiseitegeschoben, nicht gelöscht. Das Backup enthält Zugangsdaten wie das `admin_token`, bewahre es also so sicher auf wie einen Schlüssel.
- **GPU-Beschleunigung**: Das Paket enthält den CPU-Build von onnxruntime. Mit einer NVIDIA-Karte kannst du auf den GPU-Build wechseln (≥ 1.22, mit CUDA 12.x + cuDNN 9), in der Konfiguration `onnxruntime_library` darauf zeigen lassen, und nach einem Neustart zeigt `fushi_server models status` `cuda` an; schlägt die Erkennung fehl, wird automatisch auf die CPU zurückgegriffen.

## Häufige Fragen

- **Mein Handy findet den Server nicht**: Meist ist avahi nicht installiert, oder der Router hat AP-Isolation / ein Gastnetzwerk aktiv. Gib einfach `https://<IP>:38765` von Hand ein.
- **TMDB ist immer nicht verfügbar**: Der Server hat keinen eingebauten Schlüssel; trage `tmdb_api_key` selbst in die Konfiguration ein und starte neu.
- **Läuft er unter Windows?** Ja, es gibt ein `windows-x64`-Paket; ein dauerhaft laufender Heimserver ist aber meist Linux bzw. ein NAS, deshalb nutzt diese Seite Linux.
- **Worin unterscheidet er sich vom Desktop-Fushi als Host?** Die Host-Funktionen – Medienbibliothek, Interconnect, Downloads – sind derselbe Code; der Server ergänzt eine WebUI und eine Kommandozeile und ist für den Dauerbetrieb gedacht, hat aber keine grafische Oberfläche, keine Spielebibliothek und kein Game-Streaming.
- Die vollständige Liste der Konfigurationsoptionen und Befehle findest du in der [fushi_server-README](https://github.com/hajisensai/Fushi/blob/develop/packages/fushi_server/README.md) im Quellbaum. Zum Umziehen und Sichern von Daten siehe [Wie sichere ich meine Daten und ziehe sie um?](/faq/backup.de)
