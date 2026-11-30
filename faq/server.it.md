---
title: "Che cos'è il server Fushi (fushi_server) e come lo installo su un NAS o su un server Linux?"
description: "fushi_server è un host Fushi senza interfaccia grafica e con un'interfaccia web di amministrazione (WebUI), pensato per un NAS, un server domestico o un VPS. Dopo che telefono e computer si sono abbinati a lui tramite Fushi Interconnect, possono riprodurre in streaming i suoi anime, libri e manga, cercare parole nei suoi dizionari e affidargli OCR dei manga, riconoscimento dei sottotitoli (ASR), download di anime e il ripasso Fushi. Esiste un'immagine Docker ufficiale; sono inclusi i passaggi per Linux e systemd."
category: "Installazione e configurazione"
order: 56
date: 2026-11-30
lang: it
---

Il modo consueto di usare [Fushi Interconnect](/faq/interconnect.it) è «computer come host, telefono come client». Il problema è che il computer deve restare acceso: sei fuori, vuoi guardare l'anime sul computer di casa e lui è andato in sospensione. **fushi_server** nasce proprio per questo: un processo host di Fushi senza interfaccia grafica che gira su un NAS, un server domestico o un VPS e resta online giorno e notte.

Esegue **lo stesso** codice host di interconnessione che usa Fushi per desktop quando fa da host, quindi Fushi sul telefono o sul computer non richiede alcuna configurazione aggiuntiva: lo abbini una volta e, negli elenchi delle fonti, compare proprio come un computer con il servizio host attivo.

## Che cosa sa fare

| Funzione | Descrizione |
|---|---|
| **Host della libreria multimediale** | Scansiona le cartelle di video, libri, manga e audiolibri sul server; i client sfogliano, riproducono in streaming e sincronizzano i progressi. Può anche contenere pacchetti di dizionari |
| **OCR di interi volumi di manga** | Un client gli passa un volume di manga; il server esegue rilevamento e riconoscimento e restituisce i risultati in formato mokuro, così il telefono non scarica alcun modello |
| **Riconoscimento dei sottotitoli (ASR)** | Trascrive una traccia audio, o un video sul server, in sottotitoli SRT (con i tempi di ogni parola); vedi [dalla voce ai sottotitoli](/faq/asr-subtitles.it) |
| **Download sul server** | Motore BitTorrent integrato (oppure un qBittorrent esterno); anime, romanzi, manga e audiolibri finiscono sul server e vengono aggiunti automaticamente alla libreria |
| **Iscrizioni ai contenuti** | Le iscrizioni alle serie in onda risiedono sul server e vengono controllate da lui (su siti BT / Torznab che aggiungi tu: Fushi non include siti BT), così i nuovi episodi continuano ad arrivare anche a telefono spento |
| **OCR dello schermo** | Un client gli invia uno screenshot e riceve il testo riconosciuto riga per riga |
| **Ricerca remota** | Con il motore dei dizionari incluso, le parole che un client non trova in locale si possono cercare sul server |
| **Ripasso Fushi** | Conserva la raccolta di ripasso Fushi per i tuoi dispositivi abbinati: i telefoni possono usare il «ripasso remoto» e anche i mazzi RWKV vengono pianificati con RWKV sul server. Un endpoint opzionale compatibile con AnkiConnect permette a Yomitan e ad altri di aggiungere schede alla libreria di ripasso (disattivato per impostazione predefinita). Scegli quali profili servire nella pagina di ripasso della WebUI |
| **Consegna ad Anki** | Le schede create su un telefono senza Anki possono essere scritte in Anki dal server e sincronizzate con un server di sincronizzazione di Anki (richiede il componente di sincronizzazione di Anki incluso) |
| **WebUI** | Ricostruita in M3E dalla 3.4.0. Nel browser: stato, PIN di abbinamento, cartelle della libreria, caricamenti, attività e download, modelli, impostazioni, log |

Quello che **non** fa: non ci sono libreria di giochi né streaming di giochi; non c'è la riproduzione della pronuncia delle parole (i database audio locali vengono solo conservati lì perché altri dispositivi li recuperino); non c'è un'interfaccia di scoperta, quindi le iscrizioni si creano dalla pagina di scoperta di un client o nella WebUI tramite un termine di ricerca; e non c'è ancora una libreria musicale (non esiste un `kind` chiamato `music`).

## Download e requisiti

I pacchetti delle versioni si trovano nel repository GitHub separato [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases):

- `fushi_server-<version>-<seq>-linux-x64.tar.gz`
- `fushi_server-<version>-<seq>-windows-x64.zip`

Il numero di versione coincide con quello dell'app Fushi e tutti e tre i canali vengono pubblicati automaticamente insieme all'app: le versioni ufficiali sono marcate Latest, le beta sono pre-release e le build di debug sono la release continua `debug-rolling`. **Passando alla 3.4, aggiorna il server insieme all'app**: la libreria di ripasso è passata al protocollo 4 e un server più vecchio non può più sincronizzarsi con essa.

Requisiti della macchina di destinazione:

- **Linux x86-64 con glibc ≥ 2.35** (Debian 12 / Ubuntu 22.04 o successivi). Il motore BitTorrent integrato e onnxruntime (build CPU) usato per OCR / ASR sono inclusi nel pacchetto, quindi non c'è da installare né libtorrent né libssl.
- **ffmpeg / ffprobe**: usati per i fotogrammi di copertina dei video, per decodificare l'audio per l'ASR e per il remux dopo i download. Se non sono nel PATH, imposta i percorsi `ffmpeg:` / `ffprobe:` nel file di configurazione.
- **Facoltativo** `avahi-utils`: con `avahi-publish` disponibile il server si annuncia sulla rete locale e i telefoni lo trovano automaticamente; senza, puoi comunque abbinare digitando l'indirizzo.

Funzionerà sul mio NAS? Un NAS x86-64 va bene se riesce a offrire un ambiente Linux con glibc ≥ 2.35: il sistema stesso, oppure una macchina virtuale o un container Debian 12 / Ubuntu 22.04+ che prepari sul NAS e in cui decomprimi il pacchetto. Puoi anche usare l'immagine Docker ufficiale (vedi la sezione successiva). **I NAS ARM e i Raspberry Pi non hanno un pacchetto precompilato e l'immagine Docker è solo amd64**; compilalo tu con il Dart SDK (≥ 3.8) eseguendo `dart pub get` e `dart build cli` in `packages/fushi_server` dell'albero dei sorgenti (non `dart compile exe`: non può includere sqlite3).

## Installazione con Docker

Ogni release pubblica l'immagine ufficiale `ghcr.io/hajisensai/fushi-server` (solo linux/amd64, basata su Debian, con ffmpeg / ffprobe / 7z inclusi). I tag seguono i canali: versioni ufficiali `latest` (più `x.y.z` / `x.y` / `x`), beta `beta`, build di debug `debug`.

`packages/fushi_server/docker/` nell'albero dei sorgenti contiene una configurazione Compose: copia `.env.example` in `.env`, compila `PUID` / `PGID`, le porte e le cartelle di configurazione e dei contenuti multimediali, imposta `FUSHI_IMAGE` su `ghcr.io/hajisensai/fushi-server:latest`, poi esegui `docker compose up -d`. Punti chiave:

- Tutti i dati risiedono nel volume `/config` (il file di configurazione e `data/`), quindi quella cartella è l'unica di cui fare il backup; monta i tuoi contenuti in `/media` e aggiungi le librerie nella WebUI con i loro percorsi nel container (come `/media/anime`).
- Il `admin_token` del primo avvio e il PIN di abbinamento vengono stampati in `docker compose logs fushi-server`.
- Il container non si annuncia sulla rete locale; abbina inserendo `<indirizzo dell'host>:38765` in Fushi.
- Per aggiornare, scarica la nuova immagine e ricrea il container; gli aggiornamenti remoti dall'app vengono rifiutati dentro il container. Una volta che una versione più recente ha aggiornato il database, non si può tornare a un'immagine più vecchia: fai il backup di `/config` prima di cambiare versione.

Per Unraid, Synology e TrueNAS SCALE, vedi `docker/README.md` nell'albero dei sorgenti.

## Installazione su Linux

### 1. Decomprimere e inizializzare

```bash
tar -xzf fushi_server-*-linux-x64.tar.gz -C /opt
cd /opt/fushi_server
bin/fushi_server init                # writes fushi_server.yaml (with a random admin_token)
```

### 2. Modificare il file di configurazione

Apri `fushi_server.yaml`. La parte fondamentale è `libraries`, cioè dove si trovano i tuoi anime, libri e manga:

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

`kind` è `video`, `book`, `manga` oppure `audiobook`. Le cartelle di manga riconoscono i volumi `.mokuro`, i volumi in un unico file (cbz / zip / cbr / rar / cb7; la famiglia rar richiede 7-Zip) e le semplici cartelle di immagini; il PDF non è ancora supportato. Una libreria di audiolibri considera ogni cartella che contiene audio come un libro, eventualmente con un EPUB / sottotitoli.

Lo scraping degli anime (copertine, trame, informazioni sugli episodi) usa le stesse fonti di metadati dell'app (AniDB come fonte principale predefinita, TMDB come integrazione), ma il server **non ha la chiave TMDB integrata dell'app**: per usare TMDB, inserisci nella configurazione la tua `tmdb_api_key`. Per capire che cos'è lo scraping, vedi [scraping degli anime](/faq/scraping.it).

### 3. Avviarlo ed eseguire la prima scansione

```bash
bin/fushi_server serve --scan
```

Il terminale stampa la porta di interconnessione, l'impronta TLS e l'indirizzo della WebUI. Apri `https://<indirizzo del server>:38780/` in un browser (il certificato è autofirmato, quindi il browser avvisa una volta) e accedi alla WebUI con il `admin_token` del file di configurazione. Hai dimenticato il token? Esegui `fushi_server admin reset-token`.

### 4. Avvio all'accensione (systemd)

Crea `/etc/systemd/system/fushi_server.service`:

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

Poi esegui `systemctl enable --now fushi_server`.

## Collegare telefono e computer

In Fushi sul telefono o sul computer: **Impostazioni → Fushi Interconnect → Abilita interconnect → Abbinamento e dispositivi**. Se il server compare sulla rete locale, toccalo; altrimenti aggiungi a mano l'indirizzo `https://<indirizzo del server>:38765`. Il server non ha nessuna finestra in cui toccare «Consenti», quindi l'abbinamento avviene con un PIN: il PIN di 6 cifre compare nel terminale del server e nella pagina «Abbinamento» della WebUI; inseriscilo in Fushi e il gioco è fatto.

Da quel momento il client funziona esattamente come con un computer host: le fonti di video / libri / manga ottengono una fonte Fushi Interconnect; se nelle impostazioni di download imposti «Scarica sul dispositivo» sul server, i download degli anime finiscono sul NAS; se come motore OCR dei manga scegli l'opzione «Server Interconnect», il lavoro lo fa il server abbinato, senza scaricare nulla sul telefono.

Per raggiungere casa quando sei fuori: nella scheda «Accesso remoto» della pagina delle impostazioni della WebUI, inserisci un indirizzo pubblico / di reverse proxy / DDNS (`public_urls`) oppure attiva il tunnel P2P (`p2p`). I dispositivi abbinati apprendono questi indirizzi automaticamente; il salvataggio ha effetto subito, senza riavvio.

## Gestione quotidiana

- **WebUI**: stato, abbinamento, radici della libreria, caricamenti (a blocchi e riprendibili, con una quota cumulativa predefinita di 50 GB perché non venga usata come cloud storage), attività, download, iscrizioni, modelli, impostazioni e log sono tutti qui. Le modifiche a porta, TLS, indirizzo di binding o impostazioni torrent richiedono il riavvio di `serve`.
- **Riga di comando**: `fushi_server status` riassume librerie e abbinamenti, `fushi_server pair ls` / `pair revoke <peerId>` gestiscono i dispositivi abbinati e `fushi_server models pull <language|ocr>` scarica in anticipo i modelli ASR / OCR. Per usare un server in esecuzione, usa `fushi_server ctl …` (per esempio `ctl scan` per riscansionare, `ctl dl` per la coda dei download, `ctl logs -f` per seguire i log); i comandi offline che aprono direttamente il database vengono rifiutati mentre `serve` è in esecuzione, così scritture simultanee non possono danneggiarlo.
- **Backup e ripristino**: a servizio fermo, `fushi_server backup create -o <file>` scrive uno zip di backup dell'intero server (database, libreria di ripasso, configurazione, abbinamenti e identità TLS; per impostazione predefinita anche libri e download, mentre `--no-documents` conserva solo impostazioni e stato); mentre è in esecuzione usa `fushi_server ctl backup create`. Per ripristinare, ferma il servizio ed esegui `fushi_server backup restore <file> --yes`; i dati attuali vengono messi da parte, non cancellati. Il backup contiene credenziali come il `admin_token`, quindi custodiscilo con la stessa cura di una chiave.
- **Accelerazione GPU**: il pacchetto include la build CPU di onnxruntime. Con una scheda NVIDIA puoi passare alla build GPU (≥ 1.22, con CUDA 12.x + cuDNN 9), indicarla in `onnxruntime_library` nella configurazione e, dopo il riavvio, `fushi_server models status` mostra `cuda`; se il rilevamento fallisce, torna automaticamente alla CPU.

## Domande frequenti

- **Il mio telefono non trova il server**: di solito avahi non è installato, oppure il router ha l'isolamento AP / una rete ospiti. Inserisci a mano `https://<IP>:38765`.
- **TMDB risulta sempre non disponibile**: il server non ha una chiave integrata; imposta `tmdb_api_key` nella configurazione e riavvia.
- **Funziona su Windows?** Sì, c'è un pacchetto `windows-x64`; ma un server domestico sempre acceso di solito è Linux / un NAS, quindi questa pagina usa Linux.
- **Che differenza c'è rispetto a Fushi per desktop come host?** Le funzioni di host (libreria multimediale, interconnessione, download) sono lo stesso codice; il server aggiunge una WebUI e una riga di comando ed è pensato per restare acceso, ma non ha interfaccia grafica, libreria di giochi né streaming di giochi.
- Per l'elenco completo delle opzioni di configurazione e dei comandi, vedi il [README di fushi_server](https://github.com/hajisensai/Fushi/blob/develop/packages/fushi_server/README.md) nell'albero dei sorgenti. Per spostare e fare il backup dei dati, vedi [Come faccio il backup e la migrazione dei miei dati?](/faq/backup.it)
