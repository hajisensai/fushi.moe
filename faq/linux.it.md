---
title: "Fushi funziona su Linux? Esiste un pacchetto per Linux?"
description: "Sì: le versioni ufficiali includono l'app desktop per Linux dalla 3.4.1, soprattutto come Flatpak ufficiale (x86_64) con WPE WebKit, mpv e le altre dipendenze al suo interno, che si aggiorna dall'app stessa ed è disponibile nella pagina di download, più un tar.gz portatile su GitHub Releases; puoi anche compilarla dai sorgenti. Per usare Fushi su un server Linux o un NAS, usa fushi_server, il server headless, che offre anch'esso pacchetti Linux ufficiali."
category: "Installazione e configurazione"
order: 41.5
date: 2026-11-30
lang: it
---

Ci sono due risposte, a seconda di cosa intendi:

- **L'app desktop per Linux**: esistono pacchetti ufficiali, soprattutto un **Flatpak (x86_64)** nella riga Linux della [pagina di download](/it/download), più un **tar.gz** portatile per le distribuzioni senza Flatpak, disponibile solo su [GitHub Releases](https://github.com/hajisensai/Fushi/releases). Le versioni ufficiali lo includono dalla 3.4.1, e ogni build di debug ne fornisce uno. Se preferisci, puoi comunque compilarla tu stesso dai sorgenti (vedi sotto).
- **Server Linux / NAS**: esiste un pacchetto ufficiale. Il server headless **fushi_server** include una build Linux x64 da installare su un home server, un NAS o un VPS come host della libreria multimediale per Fushi sui tuoi telefoni e computer; vedi [Che cos'è il server Fushi (fushi_server)?](/faq/server.it)

## Come installo il Flatpak?

1. Ti serve Flatpak sul sistema (la maggior parte delle distribuzioni lo include o lo installa con un solo comando; la modalità desktop dello Steam Deck lo ha integrato).
2. Scarica `fushi-<version>-linux-x86_64.flatpak` dalla pagina di download ed esegui `flatpak install --user fushi-<version>-linux-x86_64.flatpak`. Il runtime GNOME necessario viene scaricato automaticamente da Flathub.
3. Oppure salta il file e installa direttamente dal repository Flatpak di Fushi: `flatpak install --user https://hajisensai.github.io/Fushi/app.fushi.reader.flatpakref` (build beta e di debug: `app.fushi.reader.beta.flatpakref` e `app.fushi.reader.debug.flatpakref`).

Poi apri Fushi dal menu delle applicazioni. Aggiornamenti: «Controlla aggiornamenti» nell'app scarica la nuova versione tramite il portale Flatpak e si riavvia, oppure esegui semplicemente `flatpak update`. Il canale di aggiornamento segue il branch che hai installato (`stable` per le versioni ufficiali, `beta` per le beta, `debug` per le build di debug); per cambiare canale, installa l'altro branch.

Il Flatpak contiene già **WPE WebKit** (la WebView dietro il lettore, il popup di ricerca e le fonti di romanzi) e **mpv** (riproduzione video), quindi non devi installare tu quei pacchetti della distribuzione.

## Senza Flatpak: il tar.gz portatile

`fushi-<version>-linux-x64.tar.gz` su [GitHub Releases](https://github.com/hajisensai/Fushi/releases) (non nella pagina di download) è l'intera cartella del programma; decomprimilo ed esegui `fushi` al suo interno. Non ha un installatore nell'app: quando «Controlla aggiornamenti» trova una nuova versione, si limita ad aprire la pagina della release, e sei tu a sostituire la cartella con il nuovo pacchetto. È compilato su Debian 13 (trixie), quindi il sistema di destinazione richiede almeno quella glibc — Debian 13, Ubuntu 25.04, Fedora 42 o successive, oppure una distribuzione rolling come Arch / SteamOS — e le librerie di runtime le installi tu, proprio come per una build dai sorgenti (vedi «Altre dipendenze di runtime» e la sezione su WPE WebKit più sotto).

## In cosa differisce dagli altri desktop?

Come funzioni è sostanzialmente uguale alle app desktop per Windows / macOS: light novel EPUB, manga, anime in locale, ricerca e creazione di schede (il ripasso integrato di Fushi, oppure Anki desktop + AnkiConnect), ricerca fuori dall'app e OCR dello schermo, estensioni Mihon, interconnessione e backup nel cloud ci sono tutti. **L'acquisizione di testo / voce dei galgame è solo per Windows**; su Linux la pagina «Giochi» è un client di streaming che può avviare giochi su un PC Windows associato e trasmetterteli. Le versioni non vengono testate una per una su ogni distribuzione Linux; se qualcosa si rompe solo su Linux, segnalazioni e correzioni sono benvenute.

## Compilare dai sorgenti: da cosa dipendono il lettore e il popup di ricerca? (WPE WebKit)

Le prossime sezioni valgono per una build che **compili tu stesso dai sorgenti**, e anche il tar.gz richiede le stesse librerie di runtime; il Flatpak include già queste dipendenze.

Il lettore EPUB di Fushi, il popup di ricerca, le fonti di romanzi LNReader e schermate simili girano all'interno di una WebView. Su Linux quella WebView è **WPE WebKit**, ed è una dipendenza di runtime **facoltativa**:

- **Con WPE installato**: tutto funziona. Su Debian / Ubuntu 25.04 e successive installa `libwpewebkit-2.0-1 libwpebackend-fdo-1.0-1`; su Fedora / Arch installa `wpewebkit`.
- **Senza WPE**: l'app si avvia comunque e tutto ciò che non richiede una WebView funziona; al posto del lettore / popup di ricerca / fonti di romanzi mostra il motivo e un suggerimento di installazione invece di andare in crash.
- **Attenzione su Ubuntu 24.04**: i repository ufficiali **non hanno** WPE. Inoltre, da Ubuntu 24.04 AppArmor limita per impostazione predefinita gli user namespace non privilegiati, di cui il sandbox di WPE ha bisogno: quando sono limitati, anche la WebView non è disponibile (Fushi mostra il motivo). Nemmeno i container Docker hanno gli user namespace per impostazione predefinita.

Lo stesso vale per la compilazione: la libreria che implementa la WebView viene compilata solo se la macchina di build ha i pacchetti di sviluppo di WPE; senza di essi ottieni comunque una build che si avvia, ma senza WebView.

## Altre dipendenze di runtime (build dai sorgenti)

La macchina che esegue una build compilata da te richiede questi pacchetti della distribuzione:

- **GTK 3**, **libmpv2** (riproduzione video), **libkeybinder-3.0** (scorciatoie globali);
- **ffmpeg / ffprobe** nel PATH (la build Linux non include la versione ridotta di ffmpeg; usa quella di sistema);
- **parecord** (registrazione; fornito da PulseAudio o PipeWire-pulse);
- facoltativo: **Open JTalk** (ultima risorsa per l'audio delle parole sulle schede, sa leggere i kanji; su Debian / Ubuntu: `open-jtalk open-jtalk-mecab-naist-jdic hts-voice-nitech-jp-atr503-m001`) oppure **espeak-ng** (solo kana).

La libreria del motore BitTorrent integrato viene inclusa solo se presente: se la tua build non la contiene, i download ripiegano su un qBittorrent esterno; vedi [Che cos'è BitTorrent?](/faq/bittorrent.it)

## Come la compilo dai sorgenti?

I passaggi completi sono nella [sezione Building del repository GitHub](https://github.com/hajisensai/Fushi#building); le specificità di Linux (elenco delle dipendenze, note sul packaging, come verificare in Docker) sono in `docs/agent/build.md` del repository, sezione «Linux 桌面（源码构建）» (desktop Linux, build dai sorgenti). A grandi linee:

1. Installa **Flutter 3.50.0** (il repository è bloccato su questa versione; con la 3.44 e precedenti non si compila).
2. Installa le dipendenze di build. Su Debian trixie, per esempio: `clang cmake ninja-build make pkg-config g++` (g++ 14 o successivo), `libgtk-3-dev liblzma-dev libmpv-dev libsecret-1-dev libkeybinder-3.0-dev`; per la WebView aggiungi `libwpewebkit-2.0-dev libwpebackend-fdo-1.0-dev libwpe-1.0-dev libepoxy-dev libwayland-dev`.
3. Esegui `bash tool/bootstrap.sh` nella radice del repository (scarica le dipendenze e applica le patch in un colpo solo), poi in `fushi/` esegui `flutter build linux --release`.
4. Il risultato si trova in `build/linux/x64/release/bundle/`. Per eseguirlo copia l'intera directory bundle, non solo l'eseguibile.

Il repository non include un file `.desktop`, quindi per le associazioni dei file e i link `fushi://` devi scriverne e registrarne uno tu. Fushi è a istanza singola all'interno di una sessione: avviarlo di nuovo passa il file da aprire alla finestra già in esecuzione.

## La mia build non si avvia su un'altra macchina: che fare?

Quando funziona bene sulla macchina di build ma non su un'altra, quasi sempre manca una libreria di runtime. Controlla in quest'ordine:

1. Nella directory bundle della macchina di destinazione, esegui `ldd ./fushi | grep "not found"`; ciò che viene elencato manca. Normalmente dovrebbero mancare solo i pacchetti della distribuzione di «Altre dipendenze di runtime» qui sopra: installali.
2. Esegui `find lib -xtype l` per assicurarti che sotto `lib/` non ci siano link spezzati che puntano alla macchina di build. Quando copi, mantieni l'intera struttura della directory bundle: il motore dei dizionari di Fushi, il motore BitTorrent, pdfium e altre librerie native vengono caricati tramite percorso assoluto dalla `lib/` accanto all'eseguibile.
3. Tieni presente che i controlli sulla macchina di build sono sempre verdi: i plugin registrano in fase di build percorsi di ricerca delle librerie che puntano alla directory di build. Per essere certo che un pacchetto sia davvero distribuibile, verificalo su una macchina o un container puliti.
4. Se si avvia ma il lettore o il popup di ricerca sono vuoti, leggi il motivo mostrato in quell'area: di solito WPE non è installato, oppure il sistema vieta gli user namespace non privilegiati (vedi sopra).

Se lo impacchetti per la community (per esempio in un repository di distribuzione), dichiara queste dipendenze di runtime nel pacchetto e includi un file `.desktop` così gli utenti possono aprirlo dal menu subito dopo l'installazione.

## Lo vuoi solo su un server Linux? Usa fushi_server

Se la tua macchina Linux è un NAS o un server in un angolo e non ti serve l'app desktop, usa direttamente **fushi_server**:

- Scarica `fushi_server-…-linux-x64.tar.gz` da [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases) (i canali ufficiale, beta e debug vengono tutti rilasciati automaticamente insieme all'app) e decomprimilo; c'è anche un'immagine Docker ufficiale; il motore BitTorrent integrato e l'onnxruntime usato per OCR / riconoscimento dei sottotitoli sono inclusi;
- richiede glibc 2.35 o successiva (Debian 12 / Ubuntu 22.04 e successive), e ffmpeg / ffprobe nel PATH oppure i loro percorsi nella configurazione;
- ha una WebUI e può scansionare le tue cartelle di video / libri / manga per creare una libreria, fare l'OCR di interi volumi di manga, riconoscere i sottotitoli e scaricare per tuo conto; Fushi sui tuoi telefoni e computer si associa a esso tramite l'[interconnessione di Fushi](/faq/interconnect.it) e lo sfoglia e ne riproduce i contenuti direttamente.

Per i passaggi di installazione, vedi [Che cos'è il server Fushi (fushi_server)?](/faq/server.it) Per le altre piattaforme, vedi [Quali piattaforme sono supportate?](/faq/platforms.it) e [Come installo Fushi su Windows?](/faq/windows-install.it)
