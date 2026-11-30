---
title: "Come installo Fushi su iOS? Perché su iPhone non ci sono Scopri e le fonti online?"
description: "Fushi per iPhone / iPad si installa tramite TestFlight e richiede iOS 15.1 o successivo. Per le regole di revisione dell'App Store la versione iOS non ha il modulo Sfoglia: niente pagina Scopri, niente fonti online di manga / video / romanzi e niente centro download. Light novel, manga e anime importati in locale funzionano come al solito, e ricerca e creazione di schede, ripasso Fushi, server multimediali e interconnessione ci sono tutti; la pagina Giochi è un client di streaming."
category: "Installazione e configurazione"
order: 41.4
date: 2026-11-30
lang: it
---

Fushi su iPhone e iPad si installa tramite **TestFlight** e richiede **iOS 15.1 o successivo**. L'interfaccia, il lettore e il player sono gli stessi delle altre piattaforme, ma le regole dell'App Store escludono alcuni tipi di funzioni. Qui sotto: prima come installarlo, poi cosa manca, perché e come aggirare il problema.

## Come lo installo su iPhone / iPad?

1. Installa l'app **TestFlight** di Apple dall'App Store.
2. Su iPhone / iPad, apri il link pubblico d'invito TestFlight di Fushi: [testflight.apple.com/join/j88d69jx](https://testflight.apple.com/join/j88d69jx) (anche la riga iOS della [pagina di download](/it/download) dice «Installa tramite TestFlight»).
3. In TestFlight tocca «Accetta» → «Installa»; poi Fushi compare nella schermata Home.
4. Al primo avvio si apre la procedura guidata: scegli lingua e tema, seleziona le funzioni, installa il pacchetto consigliato e scegli «Come ripassi». L'impostazione predefinita è il **ripasso Fushi**, integrato anche su iOS; le schede che crei vanno direttamente nel ripasso. Vedi [Posso ripassare senza Anki?](/faq/srs.it)
   - **Se preferisci continuare a usare Anki**: tocca «Usa invece Anki…» in quel passaggio; su iOS collega AnkiMobile. Vedi [Come collego Anki?](/faq/anki.it)

**Aggiornamenti**: le nuove versioni arrivano tramite TestFlight, di solito qualche giorno dopo le altre piattaforme (passano prima dall'elaborazione di Apple). In Fushi vai su **Impostazioni → Sistema e informazioni** e tocca «Controlla aggiornamenti»; se c'è una nuova versione compare il pulsante «Apri TestFlight», che ti porta lì per aggiornare. iOS non consente l'installazione dall'interno dell'app, quindi non esiste l'interruttore «Installa automaticamente gli aggiornamenti».

Su GitHub Releases c'è anche un `fushi-<version>-ios.ipa`. Quel pacchetto è **non firmato** ed è pensato solo per chi firma e installa le app da sé (sideload); tutti gli altri dovrebbero usare TestFlight. Un'installazione in sideload ha le stesse funzioni di quella TestFlight, quindi le limitazioni qui sotto valgono anche per essa.

## Quali funzioni mancano su iOS?

La versione iOS non ha il modulo **Sfoglia**. In concreto, su iPhone / iPad non è disponibile nulla di quanto segue:

| Cosa manca | Cos'è sulle altre piattaforme |
|---|---|
| **Scopri** | La scheda «Scopri» del modulo Sfoglia, più la sotto-scheda «Scopri» di ogni pagina della libreria (libri, manga, video, giochi); le fonti di scoperta esterne integrate e gli indicizzatori di risorse video (i server il cui indirizzo inserisci tu — OPDS, AList / OpenList, Kavita, Audiobookshelf — non sono interessati e si possono ancora sfogliare, leggere e scaricare sul dispositivo) |
| **Fonti manga online** | Estensioni Mihon e download dei volumi da mokuro.moe; vedi [Come leggo manga online e faccio l'OCR del testo per creare schede?](/faq/manga-online.it) |
| **Fonti video online** | Estensioni Aniyomi; vedi [Come guardo anime in streaming da una fonte video?](/faq/anime-online.it) |
| **Fonti di romanzi online** | Plugin LNReader |
| **Centro download** | La coda di download BitTorrent / magnet / link diretti, compreso un qBittorrent esterno |
| **Fonti musicali online** | Le fonti a plugin del modulo musica che si collegano a piattaforme musicali di terze parti e la fonte YouTube integrata (la libreria locale e i tuoi server Jellyfin / Subsonic funzionano come al solito) |
| **Decrittazione AACS dei Blu-ray** | I dischi Blu-ray cifrati non si possono riprodurre direttamente (le copie decifrate e i dischi non cifrati si riproducono come al solito) |

Manca anche il «download con IA», che si trova nella pagina Scopri; vedi [Cos'è il download con IA?](/faq/ai-download.it)

## Perché mancano? Non perché iOS non possa

Niente di tutto questo è tecnicamente impossibile: lo stesso codice gira su Android, Windows e macOS. Il motivo è che le **linee guida di revisione dell'App Store non consentono** questo tipo di funzioni: indici di contenuti e fonti torrent di terze parti integrati, host di fonti di contenuti che caricano a runtime repository arbitrari di estensioni di terze parti (estensioni Mihon / Aniyomi, plugin LNReader — i plugin stessi sono codice di terze parti), downloader BitTorrent / magnet generici e la rimozione della protezione anticopia dei dischi fanno respingere le app.

Per questo Fushi rimuove dalla versione iOS esattamente queste capacità e nient'altro; le altre quattro piattaforme non sono distribuite tramite store e non sono toccate affatto. Ciò che decide è «è iOS?», non se hai installato tramite TestFlight o in sideload.

## Cosa mantiene iOS?

A parte quella tabella, tutto funziona come sulle altre piattaforme:

- **Importazione, lettura e riproduzione locali**: si possono importare light novel EPUB, manga, video e anime locali e audiolibri; il lettore, il player video, la ricerca al tocco e i sottotitoli bilingue ci sono tutti.
- **Importazione dall'app File** (dalla 3.4.0): nell'app File, metti i file nella cartella Books / Manga / Video sotto Su iPhone (o iPad) › Fushi, poi tocca «Importa dall'app File» nella pagina di importazione in Fushi per importarli in blocco; i file copiati nel livello principale della cartella Fushi con la condivisione file di iTunes da un computer vengono importati dopo che Fushi te lo ha chiesto.
- **Dizionari e creazione di schede**: importazione dizionari, pacchetto consigliato, popup di ricerca e schede con un tocco (con frase, screenshot e audio originale); vedi [L'ho installato: come creo schede mentre guardo anime?](/faq/first-card.it)
- **Ripasso Fushi**: il modo predefinito di ripassare; la ripetizione dilazionata integrata funziona anche su iOS e le schede che crei vanno direttamente nel ripasso; vedi [Posso ripassare senza Anki?](/faq/srs.it). Se preferisci continuare a usare Anki, in **Impostazioni → Creazione schede** cambia la «Destinazione del mining» su Anki e crea le schede in AnkiMobile.
- **Server multimediali**: connessione, navigazione e riproduzione da Jellyfin / Emby / Plex come al solito; vedi [Cosa sono Jellyfin, Emby e Plex?](/faq/media-servers.it)
- **Interconnessione Fushi**: associa il dispositivo a un computer o al [server Fushi](/faq/server.it) per sfogliarne la libreria multimediale, riprodurla in streaming e sincronizzare progressi e backup.
- **La pagina Giochi è un client di streaming**: la cattura di testo / voce dei galgame è solo per Windows; su iPhone / iPad la pagina «Giochi» elenca le librerie di giochi dei PC Windows associati, ti permette di avviare un gioco da remoto e te lo trasmette in streaming; le schede vengono create sul PC.

## Allora come guardo i contenuti online su iPhone?

Il modo più fluido è lasciare che un altro dispositivo faccia da «fonte» mentre l'iPhone si limita a guardare:

1. Usa le fonti online o le funzioni di download di Fushi su un computer Windows / Mac per portare libri, manga e anime in una libreria locale; se hai un NAS, anche il [server Fushi](/faq/server.it) installato su di esso può scaricare e importare per te.
2. Fai di quel computer o server l'host e associa l'iPhone ad esso tramite l'[interconnessione Fushi](/faq/interconnect.it) (l'iPhone è il client); poi puoi sfogliare la libreria, riprodurla in streaming e sincronizzare i progressi direttamente sull'iPhone.
3. Oppure metti i contenuti nel tuo Jellyfin / Emby / Plex e guardali sull'iPhone come server multimediale.

In questo modo tutto ciò che c'è sull'iPhone è «la tua libreria», al di fuori di ciò che le regole di revisione limitano, e ricerca e creazione di schede funzionano esattamente allo stesso modo. Per una panoramica di tutte le piattaforme, vedi [Quali piattaforme sono supportate?](/faq/platforms.it); per l'installazione su altre piattaforme, vedi [Come installo Fushi su Android?](/faq/android-install.it) e [Come installo Fushi su macOS?](/faq/macos-install.it)
