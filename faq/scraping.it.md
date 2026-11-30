---
title: "Che cos'è lo scraping e come funziona quello di Fushi?"
description: "Scraping = capire da che serie proviene un file dal suo nome e recuperare da un database online locandina, trama, voto ed elenco degli episodi. Le fonti video impostate su «Per opera» vengono elaborate in automatico — di default con AniDB come fonte principale (seguendo l'approccio di Shoko) e TMDB a integrare, oppure con MAL / TMDB come principale se preferisci — e tutto ciò che è incerto resta in «In attesa di conferma» finché non scegli tu. Anche libri, manga e giochi possono recuperare copertine e dettagli da Bangumi, MangaBaka, VNDB, DLsite e altre fonti."
category: "Video"
order: 85
date: 2026-11-30
lang: it
---

## Che cos'è lo scraping

Hai sul disco un file chiamato

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

Per un computer è solo una stringa. Lo **scraping** consiste nel riconoscere prima dal nome del file che si tratta di *Frieren: Beyond Journey's End*, episodio 1, e poi nel recuperare da un database online **locandina, trama, voto, elenchi di stagioni ed episodi e date di messa in onda** della serie, salvandoli in locale. Dopo, la tua libreria video passa da un mucchio di nomi di file a un muro di copertine, e aprendo una serie vedi titolo e miniatura di ogni episodio.

Il termine viene da software per librerie multimediali come Jellyfin / Plex / Kodi (uno «scraper» raschia informazioni dalle pagine web); i database sono siti come [TMDB](https://www.themoviedb.org/), [MAL](https://myanimelist.net/), [AniDB](https://anidb.net/), [Bangumi](https://bgm.tv/) e [VNDB](https://vndb.org/).

## Che cosa recupera Fushi

| Tipo | Fonte dei dati | Che cosa ottieni |
|---|---|---|
| **Video** (anime, serie, film) | Di default prima AniDB (titoli più riconoscimento opzionale tramite hash del file), TMDB aggiunge locandine e trame; in alternativa la fonte principale può essere MAL o TMDB | locandina, trama, voto, elenchi di stagioni / episodi, info di messa in onda |
| **Libri, manga** | Bangumi, MangaBaka, AniList, DLsite, openBD, NDL, Rakuten Books (serve il tuo ID applicazione) | copertina (copertine per volume per i manga) |
| **Giochi** (galgame) | VNDB, Bangumi, DLsite | copertina, trama, data di uscita e altro |

Lo scraping conta soprattutto per i video; il resto di questo articolo parla principalmente di loro.

## Video: automatico di default

Quando importi una cartella locale ci sono due modi di organizzarla:

- **Per opera** (predefinito): riconosce serie ed episodi dai nomi dei file, poi abbina i dati della serie — **questo fa scraping**.
- **Per cartella**: una raccolta per ogni sottocartella di primo livello, solo organizzazione. Per cartelle ordinate per difficoltà, corso o argomento.

Con «Per opera», Fushi avvia lo scraping appena finisce la scansione («Scrape dopo la scansione» della fonte e l'impostazione globale «Recupero automatico info serie» sono entrambi attivi di default); anche i video provenienti dai download di anime vengono elaborati prima di entrare in libreria (`download → organizzazione → sottotitoli → scraping → libreria`). Segue un altro passaggio: **Recupero automatico sottotitoli dopo lo scraping** scarica un sottotitolo dalle fonti online configurate per i video che ancora non ne hanno.

Lo scraping funziona per **confidenza**: viene applicata in automatico solo una **singola corrispondenza esatta** per il titolo analizzato; se ci sono più candidati con lo stesso nome, o nessun risultato da entrambe le parti, non tira a indovinare — l'elemento passa in **In attesa di conferma** perché decida tu. La libreria video mostra un banner «N opere richiedono ancora la conferma dell'identità» con un pulsante «Conferma».

## In attesa di conferma: scegli tu la serie

Il pannello **Attività in background** nella pagina della fonte video ha tre schede: **Task corrente / In attesa di conferma / Task recenti**. In «In attesa di conferma» apri una serie:

- **Per titolo**: i risultati arrivano con copertine e anni; selezionandone uno lo si associa;
- **Per ID**: scegli MAL, film TMDB o serie TMDB, inserisci l'ID, oppure incolla semplicemente l'URL della pagina ufficiale dell'opera.

Si può correggere anche una serie elaborata male: menu della raccolta → **Rifai lo scraping di metadati e copertina** → scegli la voce giusta. Un'associazione manuale è protetta — le esecuzioni automatiche successive non la cambiano — e le copertine che hai impostato tu (un'immagine locale scelta, una locandina arrivata con la cartella) non vengono mai sovrascritte.

Se un singolo episodio finisce nella stagione / nell'episodio sbagliato, usa **Fissa a stagione/episodio…** nel menu di quell'episodio; il blocco viene mantenuto a ogni scraping successivo. Più stagioni mescolate in una sola raccolta? Il menu della raccolta ha **Dividi per stagione**.

## Come chiamare i file perché vengano riconosciuti

Il parser dei nomi file di Fushi segue la linea di Jellyfin / anitomy: elimina i tag dei fansub, la qualità e il codec, e capisce `S01E01`, `第2季`, `2nd Season`, `Season 2`. Una struttura affidabile:

```
Anime/
  Sousou no Frieren/
    [VCB-Studio] Sousou no Frieren [01][Ma10p_1080p].mkv
    [VCB-Studio] Sousou no Frieren [02][Ma10p_1080p].mkv
  Hibike! Euphonium/
    Season 2/
      Hibike! Euphonium - 01.mkv
```

Qualche regola pratica:

- **una cartella per serie**; il numero di stagione può stare solo nella sottocartella (`Season 2` / `S02` / `第2季`);
- **numeri di episodio con lo zero iniziale** (`01`, non `1`) — se `Show 2.mkv` sia la stagione 2 o l'episodio 2 è un testa o croce, anche se per un blocco come `Show 1 … Show 12` in una cartella Fushi ricava i numeri degli episodi confrontando i file affiancati;
- **usa il titolo originale o il titolo inglese ufficiale** invece di un soprannome inventato;
- se un nome file non viene interpretato e non vuoi rinominarlo, usa le **Regole di identificazione** (sotto) oppure attiva il riconoscimento dei file di AniDB.

## Impostazioni avanzate

Fonte principale, parole identificative e lingua dei metadati si trovano in **Impostazioni → Video → Libreria**; l'account AniDB e la chiave API TMDB in **Impostazioni → Servizi online → Scraping dei metadati**; e ogni fonte ha le proprie **Impostazioni scrape fonte**:

- **Fonte principale dei metadati**: di default AniDB (identificazione tramite hash + XML anime), con stagioni ed episodi organizzati alla maniera di AniDB e TMDB sempre a integrare; si può scegliere invece MAL (tramite Jikan) o TMDB. Quando la fonte principale non ha una singola corrispondenza esatta o non è disponibile, un'altra fonte completa in automatico. Cambiare la fonte principale non rifà l'identificazione delle opere già riconosciute. La lingua dei metadati (trama, lingua delle locandine TMDB) si può impostare per fonte.
- **Regole di identificazione**: riscrivono i nomi dei file prima del riconoscimento, una regola per riga — il blocco è una semplice espressione regolare; la sostituzione `A => B`; lo scostamento degli episodi `prima <> dopo >> EP+1` (per esempio per riportare a 1 una seconda stagione che numera da 13).
- **Identifica i file con AniDB ED2K**: identifica serie ed episodio dall'hash del file su AniDB — funziona per quanto malridotto sia il nome del file. L'interruttore è attivo di default, ma entra in funzione solo quando hai inserito nome utente e password AniDB e la **chiave API UDP di AniDB** (da impostare tu stesso nel tuo profilo AniDB → Impostazioni → Account). Vengono inviati solo dimensione e hash del file, l'accesso UDP è cifrato end-to-end e la chiave non lascia mai il tuo dispositivo. «Prova accesso AniDB» verifica la configurazione.
- **Chiave API TMDB**: ne è integrata una; inserisci la tua solo se lo scraping smette di funzionare o vuoi usare la tua quota.
- **Politica di scrittura NFO e immagini**: i dati recuperati possono essere scritti come file `.nfo` e `poster.jpg` accanto ai video — Jellyfin / Kodi leggono lo stesso formato. Di default «Solo quando mancanti»; i file di terze parti e quelli che hai modificato sono protetti e non vengono mai sovrascritti.
- **Campi bloccati**: blocca titolo, copertina e altri campi nei dettagli dell'opera, così un nuovo scraping mantiene i tuoi valori.
- **Cancella tutti i record di scrape**: elimina dettagli, associazioni e gli NFO / le copertine generati da Fushi; file video, progressi di visione e sottotitoli restano.

## Libri, manga, giochi

- **Libri / manga**: **Abbina copertina online** nella finestra di modifica: scegli una fonte e cerca per titolo / autore (openBD richiede un ISBN), poi «Usa» il risultato giusto; per i manga, MangaBaka offre anche copertine per volume.
- **Giochi**: **Recupera metadati** nel menu della scheda cerca su VNDB / Bangumi / DLsite con il nome attuale appena si apre; la casella di ricerca accetta anche l'ID di una fonte (come un numero RJ di DLsite) per indicare la voce esatta, e i giochi il cui nome cartella contiene un numero RJ vengono recuperati direttamente con quel numero. I candidati mostrano le copertine, e «Usa» scrive insieme copertina e trama.
- **Curatore della libreria** (dalla 3.4.0): «Riordina ora l'intera libreria» completa metadati e copertine mancanti, mette in ordine le raccolte e collega la stessa opera tra i vari media, raccogliendo le corrispondenze incerte in un unico elenco in sospeso. Alcuni passaggi usano il provider assegnato in «Impostazioni › AI» e gli inviano titoli, autori, anni e dati simili; senza AI vengono eseguiti solo i passaggi che non la usano.
- **Scrape tutto** nel menu della libreria funziona in blocco: i video ricevono un punteggio su titolo, anno e altro; libri e giochi richiedono una corrispondenza di titolo unica ed esatta per essere applicati automaticamente; il resto va in attesa di conferma.

## Con l'interconnessione

Quando un telefono guarda video remoti da un host PC, i dati recuperati dall'host fanno fede e si sincronizzano automaticamente sul telefono; per una serie non ancora elaborata, il telefono può scegliere **Scraping sull'host** oppure **Scraping in locale e riscrittura sull'host**. Vedi [Fushi Interconnect](/faq/interconnect.it).

## Situazioni comuni

- **Serie riconosciuta sbagliata**: sceglila a mano in attesa di conferma / rifai lo scraping; per un nome file che continua a fallire, aggiungi una regola di identificazione.
- **Una serie divisa in più**: di solito è una notazione incoerente di stagione / episodio nei nomi dei file (`S02E01` qui, `- 13` là) — uniformala o usa la regola di scostamento degli episodi; fissa i singoli episodi con «Fissa a stagione/episodio…».
- **Locandina nella lingua sbagliata**: cambia la «Lingua metadati» della fonte.
- **La ricerca fallisce / limite di richieste**: AniDB e MAL (tramite Jikan) hanno entrambi un limite di richieste, e AniDB blocca temporaneamente i client che chiedono troppo spesso, quindi è normale che lo scraping in blocco sia un po' lento; se per ora non riesce a connettersi, riprova più tardi.
- **Scraping e «sincronizzazione Bangumi»**: lo scraping porta dentro i dati; la sincronizzazione Bangumi invia i tuoi progressi di visione / lettura al tuo account Bangumi.
