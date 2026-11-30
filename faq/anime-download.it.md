---
title: "Anime in streaming o scaricato in Fushi? Quale scegliere e come ottengo i sottotitoli in giapponese?"
description: "Streaming: installa un'estensione di sorgente video e premi riproduci. Download: prima aggiungi un tuo sito BT o indicizzatore Torznab, poi trova l'opera in Sfoglia → Scopri, premi \"Cerca risorse\" e scegli una uscita (oppure chiedi semplicemente all'IA di scaricarla); riproduci mentre scarichi, abbina automaticamente i sottotitoli giapponesi di Jimaku, iscriviti per i nuovi episodi. Per le ricerche di parole e la creazione di schede, scaricare è meglio. Disponibile su Windows, macOS, Linux e Android, non su iOS."
category: "Download"
order: 90
date: 2026-11-30
lang: it
---

In Fushi ci sono due modi di guardare anime, ciascuno con il suo scopo:

| | Streaming (estensioni di sorgente video) | Download |
|---|---|---|
| Come | Installa un'estensione di sorgente video di Aniyomi e premi riproduci | Trova l'opera → scegli un'uscita (BitTorrent) → scarica → viene aggiunta alla libreria |
| Sottotitoli | Quelli inclusi nello stream, non necessariamente in giapponese | Sottotitoli giapponesi di [Jimaku](https://jimaku.cc) abbinati automaticamente, episodio per episodio |
| Libreria / offline | Si può aggiungere alla libreria o scaricare | Nella libreria, raggruppato per serie, con metadati recuperati automaticamente |
| Nuovi episodi | Da controllare a mano | Iscriviti: i nuovi episodi si scaricano e finiscono sullo scaffale da soli |
| Ideale per | Dare un'occhiata veloce | Immersione seria + creazione di schede |

Se studi giapponese e vuoi toccare le parole e creare schede, **scarica per primo**: video originale + sottotitoli Jimaku è la combinazione più fluida per ricerche e schede. Lo streaming è trattato in [Come guardo anime in streaming tramite una sorgente video?](/faq/anime-online.it); il resto riguarda il download.

**Windows, macOS, Linux e Android; la versione iOS non ha ricerca né download per le regole dell'App Store.**

## Prima, aggiungi una sorgente di risorse

Fushi **non include siti BT**, quindi prima di scaricare gli dici dove cercare: **Impostazioni → Servizi online → Indicizzatori di risorse**, poi in «Siti BT» tocca «Aggiungi sito BT» con l'indirizzo di un sito che usi (Fushi capisce come cercarvi quando lo aggiungi; per i siti che non riconosce puoi incollare una regola di parsing), oppure collega Jackett / Prowlarr in «Indexer Torznab». Se hai aggiornato da una versione precedente, le vecchie sorgenti integrate sono state convertite automaticamente in tuoi siti BT. I dettagli sono nell'[articolo su BitTorrent](/faq/bittorrent.it).

## Trovare l'opera

Barra in basso **Sfoglia → Scopri** (la scheda «Scopri» della libreria video funziona allo stesso modo): cerca film, serie e anime, oppure scegli tra i più popolari, gli anime di questa stagione o il calendario delle uscite. Nella pagina di un'opera:

- **Cerca risorse**: Fushi cerca nei siti BT e negli indicizzatori Torznab che hai aggiunto usando il titolo originale / gli alias dell'opera (ogni sito BT può essere impostato per coprire anime, film, serie e così via). I risultati sono raggruppati in «versioni» per gruppo di rilascio e risoluzione; passa a «Tutte le uscite» per l'elenco grezzo.
- **Iscriviti**: per una serie in corso, segui i nuovi episodi dal gruppo di rilascio e dalla risoluzione che scegli.
- **Cerca sottotitoli**: cerca separatamente i sottotitoli di questa opera.
- **⋯ → Chiedi all'IA di scaricare un'opera**: con una frase l'IA trova l'opera e sceglie un'uscita; vedi [Che cos'è il download con IA?](/faq/ai-download.it).

Quando completi gli episodi mancanti di una raccolta già nella tua libreria, o vai a scaricare dalle «opere correlate», si apre la finestra **Download anime**: scegli l'opera su AniList e i «Termini di ricerca BT» vengono compilati con il titolo originale; i risultati si possono filtrare per **Grezzo / Tradotto in inglese / Non inglese** (per il giapponese scegli grezzo), limitare a **Solo affidabili** e ordinare per **Seed / Pubblicazione / Dimensione**; i pacchetti di stagione sono contrassegnati come «Lotto».

Se non esce nulla, di solito dipende dai termini di ricerca: vedi [Non riesci a trovare un anime?](/faq/search-tips.it).

## Scaricare

Scegli un'uscita e scaricala; l'attività entra in coda, con l'avanzamento in **Sfoglia → Download**. libtorrent è integrato, non serve un client separato; puoi anche collegare qBittorrent e usare «Invia download» per passargli le attività.

- **Riproduci durante il download**: una volta avviata un'attività, può essere messa sullo scaffale e riprodotta dalla libreria video.
- I download completati vengono aggiunti automaticamente, raggruppati per serie / cartella, con i metadati abbinati.
- L'upload (seeding) è disattivato per impostazione predefinita; per restituire qualcosa allo swarm, attiva «Abilita upload / seeding» nelle impostazioni di download.
- Hai un link magnet o un file torrent? Tocca **Aggiungi task** in alto a destra in **Sfoglia → Download**: incolla il link magnet oppure «Scegli file torrent»; su desktop puoi anche trascinare un file `.torrent` nella finestra.
- Con l'[Interconnessione Fushi](/faq/interconnect.it) configurata, «Scarica su» può puntare all'host dell'interconnessione, così il tuo computer o server Fushi scarica al posto del telefono.

## Sottotitoli

Scegli **Includi sottotitoli** (o «Sottotitoli richiesti») e Fushi abbina i sottotitoli giapponesi della serie su Jimaku, associando i file agli episodi al termine del download; se il video contiene già una traccia di sottotitoli incorporata, anche la sincronizzazione viene corretta automaticamente rispetto ad essa. Prima ti serve una chiave API di Jimaku in **Impostazioni → Servizi online → Fonti dei sottotitoli** (gratuita sul sito di Jimaku). Gli episodi non abbinati si possono completare a mano.

Con i sottotitoli a posto, durante la riproduzione tocca le parole per cercarle e il più per creare una scheda; la scheda riporta l'immagine e l'audio di quella battuta.

## Iscrizioni

**Iscriviti** dalla pagina dell'opera o dai risultati di ricerca: «In corso» controlla periodicamente i nuovi episodi e, se ne trova, li mette in coda, li scarica e li sistema sullo scaffale; «Una tantum» recupera solo il lotto attuale. Lo stato di ogni episodio è in **Sfoglia → Download → Abbonamenti**.

Hai già file video? Non serve cercare: importali nella libreria video da una cartella locale o da una sorgente remota come WebDAV.
