---
title: "Come riproduco anime da un server Jellyfin / Emby / Plex in Fushi?"
description: "Impostazioni → Servizi online → Jellyfin · Emby (o Plex): inserisci l'indirizzo del server e accedi. Poi sfoglia le cartelle del server stesso nella sezione «Server multimediali» della libreria video; i video vanno in streaming diretto, le tracce dei sottotitoli restano toccabili per le ricerche e la creazione di schede, e i progressi si sincronizzano in entrambe le direzioni con il server. Funziona su Windows, macOS, Linux, Android e iOS."
category: "Video"
order: 82
date: 2026-11-30
lang: it
---

Se hai Jellyfin, Emby o Plex a casa, non serve copiare di nuovo gli anime in Fushi: accedi una volta e i video del server si riproducono direttamente in Fushi, con parole toccabili e creazione di schede come sempre. Jellyfin ed Emby condividono la stessa API, quindi i passaggi qui sotto valgono per entrambi; Plex è alla fine. (Non sai cosa sono? Comincia da [Che cosa sono Jellyfin, Emby e Plex?](/faq/media-servers.it).)

## Prima di iniziare

- Il server è installato, ha analizzato le sue librerie e vedi i tuoi anime nella sua interfaccia web o nella sua app.
- Conosci l'indirizzo del server: in una LAN di solito `http://192.168.x.x:8096` (Jellyfin ed Emby usano entrambi la porta 8096 per impostazione predefinita; Jellyfin con HTTPS attivo usa la 8920; dietro un reverse proxy è il tuo dominio). Sul telefono usa l'indirizzo IP: Android e iOS non risolvono i nomi `.local` né i nomi dei computer Windows.
- Un account sul server (nome utente + password). Gli utenti Emby che accedono tramite Emby Connect hanno bisogno di una password locale impostata sul server per quell'utente.

## Passaggio 1: accedere

**Impostazioni → Servizi online → Jellyfin · Emby**

1. Premi **Aggiungi un server** e inserisci l'indirizzo qui sopra come **URL server**. Attenzione ai due punti e ai punti a larghezza intera se scrivi con un metodo di input CJK.
2. Inserisci nome utente e password e premi **Accedi**. Se va a buon fine, compare sotto «Server con accesso effettuato». Puoi accedere a più server.

Il token di accesso è salvato sul dispositivo; **Esci** lo elimina insieme alla cache di quel server.

Se un server ha più indirizzi (LAN, pubblico, reverse proxy), aggiungili in **Percorsi** con «Aggiungi percorso» e cambia quando vuoi; l'accesso vale su ogni percorso.

## Passaggio 2: sfogliare nella sezione «Server multimediali»

La libreria video ha in alto una sezione **Server multimediali**: server → libreria → serie → stagione → episodio, sfogliando l'albero di cartelle del server stesso, più «Cerca in questo server». Tocca un episodio:

- **Streaming diretto**: nessuna transcodifica; il server invia il file originale e il lettore di Fushi lo decodifica, quindi HEVC / 10 bit / mkv vanno benissimo.
- **Sottotitoli**: i sottotitoli di testo del server per quel video (`.srt` / `.ass` esterni, o tracce di testo dentro l'mkv) vengono recuperati automaticamente e caricati come sottotitoli esterni — **toccabili e utilizzabili per creare schede**. Le tracce grafiche in stile PGS non contengono testo e richiedono l'OCR, vedi [sottotitoli esterni, incorporati e impressi](/faq/subtitle-types.it). Nessun sottotitolo giapponese sul server? Importane uno a mano o lascia che Jimaku lo abbini, come per un video locale.
- **Progressi sincronizzati in entrambe le direzioni**: il server registra a che punto sei (ogni 10 secondi, come il client web di Jellyfin) e Fushi legge il punto di ripresa del server: fermati a metà nell'app Jellyfin del telefono e Fushi riparte da lì, e viceversa.
- **Scarica su questo dispositivo**: per guardare offline o esportare clip, scarica l'intero file dal menu della scheda; l'esportazione delle clip funziona solo con file locali.
- Creare schede da uno stream è più lento; «Impostazioni → Creazione schede → Mining da video online» permette di crearle in background o dopo la visione, vedi [l'articolo sullo streaming](/faq/anime-online.it).

## Mescolarli ai video locali

Per impostazione predefinita gli elementi dei server multimediali compaiono solo nella sezione «Server multimediali». Perché compaiano accanto ai video locali nelle viste Home, Serie e Tutti i video, attiva **Mostra nella libreria video** nelle impostazioni del server, poi regola se serve due opzioni:

- **Librerie da elencare**: nessuna selezionata = tutte le librerie video. Su un server grande (decine di migliaia di elementi, o uno pubblico) **seleziona solo la libreria o le due librerie che guardi davvero**: mescolare significa scorrere a pagine l'elenco del server, ed enumerare un intero server è lento e può sembrare un abuso al server.
- **Elenca gli elementi all'apertura di Video**: su server molto grandi disattivalo ed elenca solo quando **trascini per aggiornare** nella libreria video.

## Plex

**Impostazioni → Servizi online → Plex**: **Accedi con Plex** (autorizza Fushi nel browser; i server raggiungibili dell'account vengono aggiunti automaticamente), oppure **Connetti manualmente** con l'indirizzo del server e un X-Plex-Token. Poi sfoglialo nella stessa sezione «Server multimediali»; la riproduzione trasmette direttamente il file originale, senza transcodifica Plex. Anche i progressi si sincronizzano con il server Plex: la posizione viene salvata mentre guardi e un episodio viene segnato come visto oltre il 90%.

## Anche la musica

Questo articolo parla di video. Le librerie musicali del tuo server si possono riprodurre anche nel modulo musica di Fushi: i server Jellyfin / Emby a cui hai effettuato l'accesso qui compaiono automaticamente nelle impostazioni dei server musicali, dove un interruttore aggiunge i loro album alla tua libreria; i server OpenSubsonic come Navidrome si aggiungono lì separatamente. Dalla 3.4.0 sono supportati album, download offline, preferiti e testi dal server; vedi [musica](/faq/music.it).

## Situazioni comuni

- **L'accesso non riesce**: apri prima lo stesso indirizzo in un browser del telefono o del desktop per verificare che si carichi; includi la porta; dietro un reverse proxy con HTTPS usa `https://`; per Jellyfin / Emby nome utente e password sono quelli dell'account del server, non di un account cloud come Emby Connect.
- **L'elenco è vuoto**: la libreria non è di tipo video (in Jellyfin il tipo di libreria deve essere Film / Serie / Contenuti misti); in modalità mista può anche essere disattivato l'«elenco automatico»: trascina per aggiornare.
- **La modalità mista elenca solo una parte del server**: i server con centinaia di migliaia di elementi fanno scattare l'interruttore di sicurezza della paginazione e Fushi ti avvisa che l'elenco è incompleto; seleziona meno librerie, oppure sfoglia semplicemente nella sezione «Server multimediali».
- **Il server rifiuta l'app**: alcuni server permettono solo client specifici; chiedi all'amministratore del server.
- **Non vuoi gestire un server**: Fushi sul tuo computer può fare da host, vedi [Interconnessione Fushi](/faq/interconnect.it).
