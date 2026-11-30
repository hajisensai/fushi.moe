---
title: "Che cos'è BitTorrent e come lo usa Fushi per scaricare anime? Serve un client separato?"
description: "BT è scaricare senza un server centrale: tutti quelli che stanno scaricando un file lo condividono con tutti gli altri; il torrent / link magnet è la carta d'identità del file, e più seeder ci sono, più veloce è il download. Fushi ha un motore libtorrent integrato su Windows, macOS, Linux e Android, quindi non serve un client separato, e può anche pilotare un qBittorrent esterno; le ricerche passano per i siti BT e gli indicizzatori Torznab che aggiungi tu (Fushi non include siti BT), e i download completati ricevono automaticamente sottotitoli, scraping e collocazione in libreria."
category: "Download"
order: 95
date: 2026-11-30
lang: it
---

## Che cos'è il BT

Un download normale è «un server invia, tu ricevi». Il **BT** (BitTorrent) lo ribalta: **non c'è nessun server: tutti quelli che in quel momento stanno scaricando il file inviano a tutti gli altri.** Ogni pezzo che ricevi puoi ripassarlo subito; prendi un po' da decine di persone e assembli il file intero.

Alcuni termini:

- **Torrent (.torrent) / link magnet (magnet:)**: non è il file in sé ma la sua «carta d'identità»: nome, dimensione e un checksum per ogni pezzo. Con essa puoi trovare le persone che hanno il file. Un link magnet comprime queste informazioni in una sola riga di testo, più facile da condividere di un file .torrent.
- **Seeding**: restare online dopo aver finito e continuare a inviare. Più **seeder** = più veloce; una vecchia release con 0 seeder non si muove.
- **Leeching / rapporto di condivisione**: scaricare senza caricare è leeching; rapporto = caricato ÷ scaricato. Il BT vive solo del caricamento reciproco.
- **Tracker**: il server «elenco telefonico» che aiuta a trovare i peer; il **DHT** è il modo senza tracker in cui i peer si interrogano a vicenda; con entrambi attivi trovi più gente.
- **Sito indice / sito BT**: un sito web che elenca quali torrent esistono senza conservare i file. **Torznab** è un'API di indice unificata in cui strumenti come Jackett / Prowlarr traducono centinaia di siti indice.
- **Mappatura delle porte (UPnP / NAT-PMP)**: permette al router di inoltrare le connessioni in ingresso verso di te in modo che gli altri possano collegarsi direttamente; il download funziona anche senza, solo più lento.
- **IPv6**: il sistema di indirizzamento più recente. Su IPv4 la maggior parte delle persone sta dietro a un router e non riesce a raggiungersi senza mappatura delle porte; su IPv6 ogni dispositivo ha un indirizzo pubblico e i seeder si collegano direttamente: attivare IPv6 di solito fa trovare tutta una folla in più di seeder.

Il BT è solo un protocollo di trasporto; ciò che viene trasportato è un'altra faccenda: è la stessa cosa che tu scarichi un'immagine Linux o un episodio di anime.

## Che cosa integra Fushi

Non ti serve un client di download separato; l'intera catena è nell'app:

| Anello | In Fushi |
|---|---|
| Motore di download | **libtorrent integrato** (Windows / macOS / Linux / Android) oppure un **qBittorrent esterno** (tramite la sua WebUI) |
| Fonti di ricerca | I **siti BT** e gli **indicizzatori Torznab** (Jackett / Prowlarr) che aggiungi tu; Fushi non include siti BT |
| Identificazione della serie | AniList per trovare la serie, AniDB per confermarne l'identità; i termini di ricerca sono precompilati da titoli originali / alias |
| Sottotitoli | Scegli «Includi sottotitoli» per abbinare sottotitoli giapponesi su **Jimaku**; sono collegati anche OpenSubtitles e SubDL |
| Collocazione in libreria | Download completato → organizza e rinomina → sottotitoli → [scraping](/faq/scraping.it) → libreria video, tutto automatico |
| Nuovi episodi | **Abbonamenti**: controllati ogni 15 minuti, i nuovi episodi si scaricano da soli |
| Audiolibri | I download dal catalogo audiolibri usano lo stesso motore e vengono poi abbinati ai file di allineamento della libreria materiali |
| Interconnessione | Abbonamenti e download possono «girare sull'host», cioè essere affidati al PC o NAS che esegue fushi_server |

## Come si usa

### Motore integrato: aggiungi una fonte e vai

Il motore in sé non richiede configurazione; devi solo aggiungere prima una fonte di ricerca, come descritto in «Indicizzatori Torznab e siti BT». Poi, nella barra in basso, **Sfoglia → Scopri**, trova l'opera, premi **Cerca risorse** nella sua pagina e scarica una release: viene messa in coda (avanzamento in **Sfoglia → Download**). La prima volta ti viene chiesto se **abilitare upload / seeding**: disattivato per impostazione predefinita; attivo, usa la tua banda in upload ma è più gentile con lo sciame.

- **Riproduci mentre scarichi**: una volta avviato un task, può essere messo in libreria e aperto dalla libreria video.
- Hai un link magnet o un file .torrent? **Aggiungi task** in alto a destra in **Sfoglia → Download**: incolla il link magnet o «Scegli file torrent»; su desktop puoi anche trascinare un `.torrent` nella finestra.
- I dettagli del task mostrano peer, stato del tracker e tempo di seeding.

Dettagli d'uso (filtro grezzo, Solo affidabili, batch, abbonamenti): [Anime in streaming o scaricato?](/faq/anime-download.it)

### qBittorrent esterno

Se hai già una macchina sempre accesa con qBittorrent (tipico di un NAS) e vuoi che scarichi lei:

In **Impostazioni → Download → Motore e seeding**, imposta il motore di download su **qBittorrent esterno**, inserisci l'**URL WebUI qBittorrent** (ad es. `http://192.168.1.10:8080`), nome utente e password, e facoltativamente una **categoria qBittorrent** (i task di Fushi vengono etichettati con essa così puoi distinguerli in qB).

Quando qBittorrent gira su un'altra macchina, i percorsi che vede sono diversi da quelli di questo dispositivo, quindi configura le **mappature percorsi qBittorrent**: associa la radice di download di qB (ad esempio `/downloads`) a una posizione raggiungibile da questo dispositivo (`\\nas\downloads` o un'unità montata) in modo che Fushi trovi i file e li metta in libreria a download finito.

I risultati di ricerca offrono anche **Invia download** per passare un task direttamente a qB; il resto del flusso è identico.

### Impostazioni di motore e seeding

Tutto in **Impostazioni → Download → Motore e seeding**:

- **Upload / seeding**: interruttore, limite di upload, limite del rapporto di condivisione, limite del tempo di seeding: attivalo per ricambiare; si ferma da solo al limite.
- **Limiti di velocità**: download / upload in KB/s; per impostazione predefinita **non si applicano sulla LAN** (i peer dell'interconnessione vanno a piena velocità).
- **Porta di ascolto** (6881 predefinita), mappatura porte **UPnP / NAT-PMP**, **DHT**, **Scoperta peer locali (LSD)**: i valori predefiniti sono ragionevoli; se vedi poche connessioni, controlla se il router blocca la porta.
- **Anti-leech**: blocca i client che fanno solo download o falsificano il proprio avanzamento.
- **Abbonamento ai tracker**: indica l'URL di una lista di tracker e i nuovi task ricevono quei tracker; utile per le vecchie release con pochi seeder.
- **Limite memoria**, **max download / seed attivi**: abbassali sugli smartphone.

### Indicizzatori Torznab e siti BT

Fushi non include siti BT; ogni fonte di ricerca la aggiungi tu in **Impostazioni → Servizi online → Indicizzatori di risorse**:

- **Siti BT**: premi «Aggiungi sito BT» e inserisci l'indirizzo del sito; Fushi capisce come cercarvi al momento dell'aggiunta. Sotto «Usa per», spunta ciò che il sito copre (anime, film, serie, manga, romanzi, audiolibri, giochi) e prova «Prova ricerca». I siti che richiedono il login possono usare un cookie di accesso; per i siti che Fushi non riconosce, incolla una «Regola di analisi» («Come scrivere una regola» include un modello).
- **Indicizzatori Torznab**: «Aggiungi indexer», poi inserisci endpoint e chiave API di Jackett / Prowlarr, facoltativamente ID di categoria e una priorità. Le chiavi non vengono mai esportate con i backup e sono sincronizzate con i dispositivi associati tramite l'interconnessione (disattivabile).

Se hai aggiornato da una versione precedente, le ex fonti integrate sono state convertite una sola volta nei tuoi siti BT (mantenendo lo stato attivo / disattivo) e gli abbonamenti proseguono. Senza alcuna fonte, la pagina di un'opera dice «Nessuna fonte BT per questo titolo. Aggiungi una fonte BT per cercare risorse.»

## Situazioni comuni

- **Non scarica / velocità 0**: controlla prima i seeder: se sono 0, cerca un'altra release; poi se il router blocca la porta di ascolto e se UPnP è attivo; prova ad attivare un abbonamento ai tracker. Una cosa facile da trascurare: **IPv6 è disattivato**. Oggi molti seeder sono raggiungibili solo via IPv6; una volta attivato IPv6 su router e sistema (la maggior parte dei provider lo offre), il numero di seeder a cui puoi collegarti spesso aumenta di più volte, e i peer IPv6 possono raggiungerti senza alcuna mappatura delle porte.
- **Non trova nulla**: controlla prima di aver aggiunto un sito BT / indicizzatore Torznab e che «Usa per» del sito includa la categoria giusta (un sito spuntato solo per gli anime non partecipa alle ricerche di film); per come formulare la ricerca, vedi [Non trovi un anime?](/faq/search-tips.it).
- **Invio a qBittorrent non riuscito**: indirizzo WebUI, credenziali e se in qB è abilitata l'«Interfaccia utente web»; senza mappature dei percorsi tra macchine i file completati non si trovano.
- **Seeding interrotto dopo la rinomina**: rinominare / spostare dentro Fushi passa dal motore e mantiene il seeding; rinominare in un file manager lo rompe.
- **iOS**: niente ricerca né download secondo le regole dell'App Store (manca l'intero modulo Sfoglia).
- **«In questa installazione manca il runtime del motore integrato»**: pacchetto incompleto; reinstalla con l'installer completo o passa a un qB esterno.
