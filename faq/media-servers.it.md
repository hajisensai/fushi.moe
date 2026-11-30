---
title: "Cosa sono Jellyfin, Emby e Plex e che rapporto hanno con Fushi?"
description: "Jellyfin, Emby e Plex sono «media server»: installati su un NAS o su un PC sempre acceso, organizzano i video dei tuoi dischi in una libreria con locandine che telefoni, TV e altri computer possono riprodurre in streaming. Fushi funziona come client per tutti e tre (i sottotitoli restano toccabili per le ricerche e le schede, l'avanzamento si sincronizza con il server) e si collega anche a SFTP / WebDAV / AList, Kavita, Audiobookshelf e OPDS, oppure a un altro Fushi tramite l'interconnessione."
category: "Sottotitoli e video: le basi"
order: 250
date: 2026-11-30
lang: it
---

## Cos'è un media server

Quando hai raccolto abbastanza anime, nasce un problema: i file stanno sul PC di studio (o su un NAS) e vuoi guardarli sulla TV del salotto, sul telefono a letto, sul portatile al lavoro, senza copiarli ogni volta.

Un **media server** risolve il problema: è un programma che gira sulla macchina che contiene i file e fa tre cose:

1. **analizza** le tue cartelle di video, riconosce le serie dai nomi dei file, [recupera](/faq/scraping.it) dal web locandine, trame ed elenchi degli episodi e organizza tutto in un muro di copertine;
2. **li serve**: gli altri dispositivi si collegano in rete, sfogliano il muro, toccano una serie e parte la riproduzione, senza copie, in streaming mentre guardi;
3. **ricorda l'avanzamento per dispositivo**: metà episodio sul telefono, lo riprendi sulla TV.

La macchina che esegue il server è il **lato server**; i dispositivi che si collegano sono i **client**: le app del progetto, una pagina web, un box per TV oppure Fushi.

## I tre nomi

| | Jellyfin | Emby | Plex |
|---|---|---|---|
| Prezzo | Completamente gratuito, open source | Funzioni base gratuite, quelle premium richiedono Emby Premiere | Funzioni base gratuite, molte funzioni richiedono Plex Pass |
| Account | Solo account locali, non contatta mai l'esterno | Account locali + Emby Connect opzionale | Richiede un account Plex, l'accesso passa dai server di Plex |
| Copertura dei client | Tutte le piattaforme principali, molti client di terze parti | Tutte le piattaforme principali | La più ampia, miglior supporto per TV / set-top box |
| Anime / release dei fansub | Tramite plugin (AniDB / AniList) e scraper della community | Ha plugin per anime | Poco adatto ai nomi in stile fansub |
| Porta predefinita | 8096 | 8096 | 32400 |

**Jellyfin** è nato nel 2018 da un fork del codice open source di Emby, dopo di che Emby è passato al codice chiuso. Le loro API sono ancora in gran parte compatibili, ed è per questo che molti client (Fushi compreso) supportano entrambi con un'unica base di codice. **Plex** è una linea a parte: più commerciale e meno impegnativa, ma account e alcune funzioni dipendono dai servizi di Plex e l'API è diversa.

Per guardare anime e imparare il giapponese, di solito **Jellyfin** è la scelta migliore: gratuito, senza account, buona gestione di tracce dei sottotitoli e sottotitoli esterni e molti plugin di scraping per anime.

## Termini che incontrerai

- **NAS**: storage collegato alla rete, in sostanza un piccolo computer sempre acceso pieno di dischi (Synology, QNAP, autocostruito). La casa abituale di un media server.
- **Riproduzione diretta e transcodifica**: se il client riesce a decodificare il file, il server lo trasmette così com'è (riproduzione diretta) con un costo di CPU quasi nullo; se non ci riesce (una TV senza HEVC a 10 bit), il server lo ricodifica in tempo reale in un formato supportato, con un forte carico su CPU / GPU. Fushi usa libmpv, decodifica tutto e di norma riproduce in modo diretto da Jellyfin / Emby / Plex.
- **Scraper / metadati**: la parte che riconosce le serie e recupera le locandine, vedi [cos'è lo scraping](/faq/scraping.it).
- **SMB / WebDAV / SFTP**: non sono media server ma protocolli di **condivisione di file in rete**: espongono una cartella senza muro di locandine né avanzamento, ma sono semplici. Server come Jellyfin spesso leggono i file da una condivisione SMB. Le sorgenti di rete di Fushi supportano **SFTP, WebDAV e AList / OpenList** (video e musica vanno in streaming sul posto; libri e manga supportano anche FTP e vengono scaricati e poi importati). Le condivisioni SMB non si possono aggiungere direttamente.
- **OPDS**: lo standard equivalente per i libri. Server di biblioteche come Calibre-Web, Komga e Kavita pubblicano il catalogo via OPDS e i lettori si collegano per scaricare.
- **DLNA**: un vecchio protocollo di casting in rete locale supportato da TV e altoparlanti; poche funzioni, mantenuto per lo più per compatibilità.

## Che rapporto ha con Fushi

Fushi non è un media server; è un player più uno strumento di studio: **toccare le parole nei sottotitoli per cercarle e creare schede** è il cuore. Ma può prendere i video da tutto quanto sopra:

- **Jellyfin / Emby / Plex**: accedi al tuo server in Fushi e sfoglia le sue cartelle nella sezione «Server multimediali» della libreria video; i video partono in streaming al tocco, le tracce dei sottotitoli restano toccabili e l'avanzamento si sincronizza in entrambe le direzioni con il server. Configurazione: [Come riproduco anime da un server Jellyfin / Emby / Plex in Fushi?](/faq/jellyfin-setup.it) Le librerie musicali sul server si possono riprodurre anche nel modulo musica di Fushi, vedi [musica](/faq/music.it).
- **SFTP / WebDAV / AList**: aggiungi una sorgente di rete dalla pagina di importazione di video, musica, libri o manga («Aggiungi sorgente › Rete»); video e musica vanno in streaming sul posto, libri e manga vengono scaricati e importati (supportano anche FTP).
- **AList / OpenList**: puoi anche aggiungere siti in **Impostazioni → Servizi online → Siti AList / OpenList** per sfogliare e scaricare i loro file nella pagina «Scopri».
- **Kavita**: aggiungilo in **Impostazioni → Servizi online → Server Kavita** per leggere online i manga e i libri del server, scaricarli e sincronizzare l'avanzamento di lettura in entrambe le direzioni.
- **Audiobookshelf**: un server di audiolibri self-hosted, aggiunto in **Impostazioni → Servizi online → Server Audiobookshelf**; riproduci in streaming i suoi audiolibri e podcast nella scheda Audiobookshelf della libreria.
- **OPDS**: aggiungi Calibre-Web, Komga, Kavita e server simili in **Impostazioni → Servizi online → Cataloghi OPDS**, poi sfoglia e scarica libri e manga nella pagina «Scopri».
- **Interconnessione di Fushi**: nessun server necessario; il Fushi sul tuo PC diventa l'«host» con un interruttore, e il Fushi sul telefono vi si collega per guardare gli anime, i libri e i manga del PC e usarne i dizionari e Anki; i server a cui l'host ha effettuato l'accesso (Jellyfin, Plex, Kavita e così via) si possono anche condividere con gli altri tuoi dispositivi, così non devi accedere di nuovo. Vedi [Interconnessione di Fushi](/faq/interconnect.it).

Plex accede in modo diverso dagli altri due: autorizza con il tuo account Plex nel browser, oppure inserisci a mano l'indirizzo del server e un X-Plex-Token; vedi [l'articolo di configurazione](/faq/jellyfin-setup.it).
