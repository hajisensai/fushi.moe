---
title: "Wat is de Fushi-server (fushi_server) en hoe zet ik hem op een NAS of Linux-server?"
description: "fushi_server is een Fushi-host zonder grafische interface en met een webbeheerinterface (WebUI), bedoeld voor een NAS, thuisserver of VPS. Zodra je telefoon en computer via Fushi Interconnect met hem gekoppeld zijn, kunnen ze zijn anime, boeken en manga streamen, woorden opzoeken in zijn woordenboeken en hem manga-OCR, ondertitelherkenning (ASR), anime-downloads en het Fushi-herhalen laten doen. Er is een officiële Docker-image; Linux-installatie en systemd-stappen zijn inbegrepen."
category: "Installatie & instellingen"
order: 56
date: 2026-11-30
lang: nl
---

De gebruikelijke manier om [Fushi Interconnect](/faq/interconnect.nl) te gebruiken is 'computer als host, telefoon als client'. Het probleem is dat de computer aan moet blijven: je bent onderweg, wilt de anime op je thuiscomputer kijken, en hij is in slaapstand gegaan. **fushi_server** is precies daarvoor gemaakt: een Fushi-hostproces zonder grafische interface dat op een NAS, thuisserver of VPS draait en dag en nacht online blijft.

Hij draait **dezelfde** interconnect-hostcode die Fushi voor desktop gebruikt als het als host optreedt, dus Fushi op je telefoon of computer heeft geen extra instellingen nodig: één keer koppelen, en in je bronnenlijsten verschijnt hij net als een computer waarvan de hostservice aanstaat.

## Wat hij kan

| Functie | Beschrijving |
|---|---|
| **Mediabibliotheek-host** | Scant de video-, boeken-, manga- en luisterboekmappen op de server; clients bladeren, streamen en synchroniseren voortgang. Hij kan ook woordenboekpakketten bewaren |
| **OCR voor hele mangadelen** | Een client geeft hem een mangadeel; de server voert detectie en herkenning uit en stuurt mokuro-resultaten terug, zodat de telefoon nooit een model hoeft te downloaden |
| **Ondertitelherkenning (ASR)** | Zet een audiospoor, of een video op de server, om in SRT-ondertitels (met tijden per woord); zie [spraak naar ondertitels](/faq/asr-subtitles.nl) |
| **Downloads op de server** | Ingebouwde BitTorrent-engine (of een externe qBittorrent); anime, romans, manga en luisterboeken komen op de server terecht en worden automatisch aan de bibliotheek toegevoegd |
| **Inhoudsabonnementen** | Abonnementen op lopende series staan op de server en worden door de server gecontroleerd (via BT-sites / Torznab die je zelf toevoegt — Fushi heeft geen ingebouwde BT-sites), zodat nieuwe afleveringen blijven binnenkomen terwijl je telefoon uit staat |
| **Scherm-OCR** | Een client stuurt één schermafbeelding en krijgt de herkende tekst regel voor regel terug |
| **Opzoeken op afstand** | Met de meegeleverde woordenboekengine kunnen woorden die een client lokaal niet vindt op de server worden opgezocht |
| **Fushi-herhalen** | Bewaart de Fushi-herhalingscollectie voor je gekoppelde apparaten: telefoons kunnen 'herhalen op afstand' gebruiken, en RWKV-decks worden ook met RWKV op de server ingepland. Een optioneel AnkiConnect-compatibel eindpunt laat Yomitan en andere tools kaarten aan de herhalingsbibliotheek toevoegen (standaard uit). Kies op de herhaalpagina van de WebUI welke profielen worden aangeboden |
| **Anki-aflevering** | Kaarten die op een telefoon zonder Anki zijn gemaakt, kan de server in Anki schrijven en met een Anki-synchronisatieserver synchroniseren (vereist de meegeleverde Anki-synchronisatiecomponent) |
| **WebUI** | Sinds 3.4.0 opnieuw opgebouwd in M3E. In de browser: status, koppel-PIN, bibliotheekmappen, uploads, taken en downloads, modellen, instellingen, logboeken |

Wat hij **niet** doet: er is geen gamebibliotheek en geen gamestreaming; geen afspelen van woorduitspraak (lokale audiodatabases worden daar alleen opgeslagen zodat andere apparaten ze kunnen ophalen); geen ontdek-interface — abonnementen maak je aan op de ontdekpagina van een client, of in de WebUI via een zoekterm; en nog geen muziekbibliotheek (er is geen `kind` genaamd `music`).

## Downloads en vereisten

De releasepakketten staan in de aparte GitHub-repository [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases):

- `fushi_server-<version>-<seq>-linux-x64.tar.gz`
- `fushi_server-<version>-<seq>-windows-x64.zip`

Het versienummer komt overeen met de Fushi-app, en alle drie de kanalen worden automatisch samen met de app uitgebracht: officiële releases zijn gemarkeerd als Latest, bèta's zijn pre-releases en debugbuilds zijn de doorlopende release `debug-rolling`. **Werk bij de overstap naar 3.4 de server samen met de app bij** — de herhalingsbibliotheek is overgegaan op protocol 4, en een oudere server kan er niet meer mee synchroniseren.

Vereisten voor de doelmachine:

- **Linux x86-64 met glibc ≥ 2.35** (Debian 12 / Ubuntu 22.04 of nieuwer). De ingebouwde BitTorrent-engine en onnxruntime (CPU-build) voor OCR / ASR zitten in het pakket, dus je hoeft geen libtorrent of libssl te installeren.
- **ffmpeg / ffprobe**: gebruikt voor omslagframes van video's, het decoderen van audio voor ASR en remuxen na downloads. Als ze niet in het PATH staan, stel dan in het configuratiebestand de paden `ffmpeg:` / `ffprobe:` in.
- **Optioneel** `avahi-utils`: met `avahi-publish` beschikbaar kondigt de server zichzelf op het lokale netwerk aan, zodat telefoons hem automatisch vinden; zonder kun je nog steeds koppelen door het adres in te typen.

Draait hij op mijn NAS? Een x86-64-NAS werkt zolang hij een Linux-omgeving met glibc ≥ 2.35 kan bieden — het systeem zelf, of een Debian 12- / Ubuntu 22.04+-virtuele machine of -container die je op de NAS opzet en waarin je het pakket uitpakt. Je kunt ook de officiële Docker-image gebruiken (zie de volgende sectie). **Voor ARM-NAS'en en Raspberry Pi's is er geen kant-en-klaar pakket, en de Docker-image is alleen voor amd64**; bouw hem zelf met de Dart SDK (≥ 3.8) door `dart pub get` en `dart build cli` uit te voeren in `packages/fushi_server` van de broncodeboom (niet `dart compile exe` — dat kan sqlite3 niet bundelen).

## Implementeren met Docker

Elke release publiceert de officiële image `ghcr.io/hajisensai/fushi-server` (alleen linux/amd64, op Debian gebaseerd, met ffmpeg / ffprobe / 7z erbij). De tags volgen de kanalen: officiële releases `latest` (plus `x.y.z` / `x.y` / `x`), bèta's `beta`, debugbuilds `debug`.

`packages/fushi_server/docker/` in de broncodeboom bevat een Compose-opzet: kopieer `.env.example` naar `.env`, vul `PUID` / `PGID`, poorten en de configuratie- en mediamappen in, zet `FUSHI_IMAGE` op `ghcr.io/hajisensai/fushi-server:latest` en voer `docker compose up -d` uit. Belangrijkste punten:

- Alle gegevens staan in het volume `/config` (het configuratiebestand en `data/`), dus die ene map is alles wat je hoeft te back-uppen; mount je media op `/media` en voeg bibliotheken in de WebUI toe met hun paden in de container (zoals `/media/anime`).
- Het `admin_token` bij de eerste start en de koppel-PIN worden afgedrukt in `docker compose logs fushi-server`.
- De container kondigt zichzelf niet op het lokale netwerk aan; koppel door in Fushi `<hostadres>:38765` in te voeren.
- Om bij te werken haal je de nieuwe image op en maak je de container opnieuw aan; updates op afstand vanuit de app worden binnen de container geweigerd. Zodra een nieuwere versie de database heeft geüpgraded, kun je niet meer terug naar een oudere image, dus maak een back-up van `/config` voordat je van versie wisselt.

Voor Unraid, Synology en TrueNAS SCALE: zie `docker/README.md` in de broncodeboom.

## Implementeren op Linux

### 1. Uitpakken en initialiseren

```bash
tar -xzf fushi_server-*-linux-x64.tar.gz -C /opt
cd /opt/fushi_server
bin/fushi_server init                # writes fushi_server.yaml (with a random admin_token)
```

### 2. Het configuratiebestand bewerken

Open `fushi_server.yaml`. Het belangrijkste deel is `libraries` — waar je anime, boeken en manga staan:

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

`kind` is `video`, `book`, `manga` of `audiobook`. Mangamappen herkennen `.mokuro`-delen, delen uit één bestand (cbz / zip / cbr / rar / cb7; voor de rar-familie is 7-Zip nodig) en gewone afbeeldingsmappen — PDF wordt nog niet ondersteund. Een luisterboekbibliotheek behandelt elke map met audio als één boek, eventueel met een EPUB / ondertitels.

Anime-scraping (covers, samenvattingen, afleveringsinfo) gebruikt dezelfde metadatabronnen als de app (AniDB als standaard hoofdbron, TMDB als aanvulling), maar de server **heeft niet de ingebouwde TMDB-sleutel van de app** — om TMDB te gebruiken, zet je je eigen `tmdb_api_key` in de configuratie. Wat scraping is, lees je bij [anime-scraping](/faq/scraping.nl).

### 3. Starten en de eerste scan uitvoeren

```bash
bin/fushi_server serve --scan
```

De terminal toont de interconnect-poort, de TLS-vingerafdruk en het WebUI-adres. Open `https://<serveradres>:38780/` in een browser (het certificaat is zelfondertekend, dus de browser waarschuwt één keer) en meld je bij de WebUI aan met het `admin_token` uit het configuratiebestand. Token vergeten? Voer `fushi_server admin reset-token` uit.

### 4. Starten bij het opstarten (systemd)

Maak `/etc/systemd/system/fushi_server.service` aan:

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

Voer daarna `systemctl enable --now fushi_server` uit.

## Je telefoon en computer verbinden

In Fushi op je telefoon of computer: **Instellingen → Fushi Interconnect → Interconnect inschakelen → Koppelen en apparaten**. Als de server op het lokale netwerk verschijnt, tik je erop; zo niet, voeg het adres `https://<serveradres>:38765` dan handmatig toe. De server heeft geen pop-up waarop je 'Toestaan' kunt tikken, dus het koppelen gaat met een PIN: de PIN van 6 cijfers verschijnt in de terminal van de server en op de pagina 'Koppelen' van de WebUI — voer hem in Fushi in en je bent gekoppeld.

Daarna werkt de client precies zoals met een computer als host: de video- / boeken- / mangabronnen krijgen een Fushi Interconnect-bron; zet je 'Downloaden op apparaat' in de downloadinstellingen op de server, dan komen anime-downloads op de NAS terecht; kies je de optie 'Interconnect-server' als manga-OCR-engine, dan doet de gekoppelde server het werk, zonder dat er iets op de telefoon wordt gedownload.

Om je thuis te bereiken als je onderweg bent: voer in de kaart 'Toegang op afstand' op de instellingenpagina van de WebUI een openbaar / reverse-proxy- / DDNS-adres in (`public_urls`) of zet de P2P-tunnel (`p2p`) aan. Gekoppelde apparaten leren deze adressen automatisch kennen; opslaan werkt direct, zonder herstart.

## Dagelijks beheer

- **WebUI**: status, koppelen, bibliotheekroots, uploads (in delen en hervatbaar, met een standaard cumulatieve limiet van 50 GB zodat het niet als cloudopslag wordt misbruikt), taken, downloads, abonnementen, modellen, instellingen en logboeken staan hier allemaal. Wijzigingen aan poort, TLS, bind-adres of torrentinstellingen vereisen een herstart van `serve`.
- **Opdrachtregel**: `fushi_server status` vat bibliotheken en koppelingen samen, `fushi_server pair ls` / `pair revoke <peerId>` beheren gekoppelde apparaten, en `fushi_server models pull <language|ocr>` haalt ASR- / OCR-modellen vooraf op. Om een draaiende server te bedienen gebruik je `fushi_server ctl …` (bijvoorbeeld `ctl scan` om opnieuw te scannen, `ctl dl` voor de downloadwachtrij, `ctl logs -f` om logboeken te volgen); offline-opdrachten die de database rechtstreeks openen worden geweigerd zolang `serve` draait, zodat gelijktijdig schrijven hem niet kan beschadigen.
- **Back-up en herstel**: met de service gestopt schrijft `fushi_server backup create -o <file>` een back-up-zip van de hele server (database, herhalingsbibliotheek, configuratie, koppelingen en TLS-identiteit; standaard ook boeken en downloads, met `--no-documents` alleen instellingen en status); terwijl hij draait gebruik je `fushi_server ctl backup create`. Om te herstellen stop je de service en voer je `fushi_server backup restore <file> --yes` uit; de huidige gegevens worden opzijgezet, niet verwijderd. De back-up bevat inloggegevens zoals het `admin_token`, dus bewaar hem net zo veilig als een sleutel.
- **GPU-versnelling**: het pakket bevat de CPU-build van onnxruntime. Met een NVIDIA-kaart kun je overstappen op de GPU-build (≥ 1.22, met CUDA 12.x + cuDNN 9), `onnxruntime_library` in de configuratie ernaar laten wijzen, en na een herstart toont `fushi_server models status` `cuda`; mislukt de detectie, dan valt hij automatisch terug op de CPU.

## Veelgestelde vragen

- **Mijn telefoon vindt de server niet**: meestal is avahi niet geïnstalleerd, of de router heeft AP-isolatie / een gastnetwerk. Voer gewoon handmatig `https://<IP>:38765` in.
- **TMDB is altijd niet beschikbaar**: de server heeft geen ingebouwde sleutel; zet zelf `tmdb_api_key` in de configuratie en start opnieuw.
- **Draait hij op Windows?** Ja, er is een `windows-x64`-pakket; maar een thuisserver die altijd aanstaat is meestal Linux / een NAS, daarom gebruikt deze pagina Linux.
- **Wat is het verschil met Fushi voor desktop als host?** De hostfuncties — mediabibliotheek, interconnect, downloads — zijn dezelfde code; de server voegt een WebUI en een opdrachtregel toe en is bedoeld om aan te blijven staan, maar heeft geen grafische interface, gamebibliotheek of gamestreaming.
- Voor de volledige lijst met configuratieopties en opdrachten zie je de [README van fushi_server](https://github.com/hajisensai/Fushi/blob/develop/packages/fushi_server/README.md) in de broncodeboom. Voor het verplaatsen en back-uppen van gegevens zie je [Hoe maak ik een back-up van mijn gegevens en migreer ik ze?](/faq/backup.nl)
