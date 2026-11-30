---
title: "Come cerco le parole nel browser? Cos'è la ricerca con Shift?"
description: "Con l'estensione del browser di Fushi installata, tieni premuto Shift e muovi il mouse su una parola di qualsiasi pagina web: compare il dizionario di Fushi, con creazione di schede in un clic verso il ripasso di Fushi (o Anki) — la stessa abitudine di Yomitan. L'estensione funziona nei browser Chromium come Chrome / Edge su Windows, macOS e Linux, e in Vivaldi su Android; oppure usa il Browser integrato di Fushi, dove tocchi le parole delle pagine web per cercarle. Passaggi di installazione inclusi."
category: "Estensione del browser"
order: 110
date: 2026-11-30
lang: it
---

## Prima di tutto, la «ricerca con Shift»

Nel lettore e nel video player di Fushi si cerca una parola **toccandola**. In una pagina web, però, il clic segue i link, preme i pulsanti e seleziona il testo, quindi non può essere il gesto di ricerca. Gli strumenti di ricerca per browser ([Yomitan](https://yomitan.wiki/), già Yomichan) si sono assestati su un'altra abitudine:

> **Tieni premuto Shift e muovi il mouse su una parola** — compare il dizionario; rilascia Shift o sposta il mouse e si chiude. Niente clic, niente selezione.

Chi usa Yomitan ce l'ha nelle dita; chi la incontra per la prima volta pensa che l'estensione sia rotta — in realtà aspetta Shift.

Tre posti in Fushi, tre modi di attivarla:

| Dove | Come |
|---|---|
| Lettore dell'app, sottotitoli di video / anime, manga | **Tocca** la parola (su desktop puoi anche attivare «Cerca al passaggio» in Impostazioni → Ricerca: lasciando il mouse su una parola la si cerca) |
| Pagine web nel modulo «Browser» integrato di Fushi | **Tocca** la parola (l'interruttore «Tocca per cercare» nella barra degli strumenti) |
| I **sottotitoli Fushi** che l'estensione sovrappone ai video dei siti di streaming | Funzionano sia il **tocco** sia il **passaggio con Shift** (attivando nelle impostazioni dell'estensione la ricerca automatica per i sottotitoli in sovrimpressione, Shift non serve) |
| Estensione del browser (testo di qualsiasi pagina web) | **Passaggio con Shift** |

## Estensione del browser: ricerche su qualsiasi pagina web

Fushi include una propria estensione del browser che ti permette di cercare parole e creare schede su qualsiasi pagina web con i dizionari dell'app. Sui computer (Windows / macOS / Linux) si installa nei browser Chromium come Chrome / Edge; su Android in Vivaldi (Chrome per Android non supporta le estensioni); iOS non ha un'estensione — usa il Browser integrato nell'app.

### Installazione

**Impostazioni → Servizi locali → Estensione**, e segui la guida all'installazione nella pagina (i passaggi seguenti valgono per i computer):

1. Premi **Prepara file estensione**. Fushi attiva il servizio di ricerca (il server Fushi API), decomprime l'estensione in locale e copia il percorso della cartella negli appunti.
2. Apri `chrome://extensions` nella barra degli indirizzi (`edge://extensions` su Edge).
3. Attiva la **Modalità sviluppatore** in alto a destra.
4. Premi **Carica estensione non pacchettizzata**, incolla il percorso copiato e seleziona quella cartella.
5. Tornato in Fushi premi **Controlla connessione**; «Estensione connessa» significa che hai finito. Non c'è altro da configurare — i dati di connessione vengono scritti automaticamente.

**Android**: i primi due passaggi diventano «Installa Vivaldi» e «In Vivaldi, tocca il pulsante delle estensioni nella barra degli indirizzi, scegli Gestisci estensioni e attiva la Modalità sviluppatore»; i file dell'estensione vanno in Download › Fushi (Fushi richiede l'accesso a tutti i file). L'estensione comunica con il Fushi di quel telefono, quindi tieni Fushi in esecuzione in background mentre cerchi.

Per verificare, premi **Apri la pagina di prova**: una pagina servita da Fushi stesso; l'icona dell'estensione in alto a destra dovrebbe aprire un pannello e, tenendo premuto Shift su una parola della frase di esempio, dovrebbe comparire il dizionario.

### Uso

- **Tieni premuto Shift e muovi il mouse su una parola** → lo stesso popup del dizionario dell'app (stessi dizionari, stesso layout).
- Premi il **più** nel popup per creare la scheda; viene catturata l'intera frase e la scheda va al [ripasso di Fushi](/faq/srs.it) (predefinito) o all'Anki che hai collegato, secondo la **Destinazione del mining** in **Impostazioni → Creazione schede**.
- Un'altra parola sconosciuta nella definizione? Shift su di essa — le ricerche si annidano.
- La dimensione del popup si trova in **Impostazioni → Ricerca** («Larghezza / Altezza max popup estensione») e può essere diversa da quella del popup nell'app.

### Non si installa / nessuna reazione

- **«Server di ricerca spento»**: attiva «Server Fushi API» nella pagina dell'estensione, oppure premi di nuovo «Prepara file estensione».
- **Porta 19633 occupata**: molto probabilmente è il componente yomitan-api (un processo Python) avviato da un Yomitan installato in precedenza. Fushi te lo segnala; termina direttamente quel processo, oppure disattiva l'API di Yomitan nelle impostazioni avanzate di Yomitan e riavvia il server di Fushi.
- **«L'estensione caricata nel browser non è l'ultima versione»**: un aggiornamento di Fushi ha rinnovato i file dell'estensione; premi «Ricarica» sull'estensione in `chrome://extensions`.
- **Alcune pagine non restituiscono parole**: il testo disegnato su canvas o incorporato nelle immagini (alcuni siti di manga, anteprime PDF) non può essere letto dall'estensione — è previsto.
- Chiudere Fushi scollega l'estensione — essa interroga i dizionari del tuo Fushi locale.

## Video sul web: i sottotitoli Fushi dell'estensione

Sui siti di streaming, su YouTube e simili, l'estensione ti permette di guardare e cercare direttamente nel browser:

- **Mostra i sottotitoli Fushi sul video**: la traccia di sottotitoli attuale viene sovrapposta al video; tocca una parola o passaci sopra con Shift per cercarla. Puoi trascinare i sottotitoli dove vuoi e ridimensionarli; per i sottotitoli parola per parola come quelli automatici di YouTube, «sostituisci i sottotitoli nativi del sito» mostra frasi intere. L'aspetto (carattere, colore, sfondo) si imposta nelle impostazioni dell'estensione, compresi i caratteri della libreria di caratteri di Fushi.
- **Barra laterale dei sottotitoli**: su Netflix, YouTube, TVer, Bilibili.tv, Hulu (Giappone) e Prime Video i sottotitoli dell'intero episodio vengono catturati automaticamente nell'elenco dei sottotitoli — aprilo dal menu della barra degli strumenti e clicca una riga per saltare lì; gli altri siti usano una cattura generica. C'è anche un pulsante Fushi nei controlli del player del sito.
- **Il sito non ha sottotitoli giapponesi?** Cerca sottotitoli online (Jimaku / OpenSubtitles / AJATT) nel pannello sottotitoli dell'estensione, oppure trascina un file SRT / ASS / VTT sul video.
- **Creazione di schede**: crea la scheda dal popup di ricerca e si aggiunge alla coda; poi genera le schede in coda dal menu dell'estensione (con immagine e audio di quella riga).
- Guardare video sul web conta nel tuo tempo di immersione in Fushi.

Se preferisci non installare l'estensione, apri il sito video nel **Browser** di Fushi (barra in basso): la pagina di riproduzione viene passata al player di Fushi, con sottotitoli Fushi, ricerche e avanzamento della visione; vedi [posso imparare il giapponese da YouTube con Fushi](/faq/youtube.it).

## Usi già Yomitan?

I due possono convivere, oppure puoi tenerne uno solo:

- **Tieni Yomitan per le pagine web** se vuoi — l'estensione di Fushi è semplicemente un'alternativa; entrambe usano Shift, quindi con tutte e due installate compariranno due popup; tienine una sola per le ricerche sul web.
- Per far sì che **gli strumenti che parlano il protocollo yomitan-api** (GameSentenceMiner e simili) interroghino i dizionari di Fushi: attiva il server Fushi API in **Impostazioni → Servizi locali** (porta 19633, chiave facoltativa) e punta lo strumento lì.
- Gli strumenti di cattura del testo come Textractor / LunaTranslator / mpv possono inviare il testo direttamente al «Texthooker (ricevi testo)» di Fushi (connettiti al loro WebSocket nel gruppo «Integrazioni esterne» di Impostazioni → Ricerca) per cercare parola per parola e creare schede dentro Fushi — senza pagina texthooker né Yomitan.

## Fuori dal browser

- **Ricerca globale su Windows / macOS / Linux**: seleziona una parola in qualsiasi applicazione e premi la «scorciatoia di ricerca fuori dall'app» (**Impostazioni → Generale → Tastiera e gamepad → Scorciatoie → Globale (esterno all'app)**); la scheda di ricerca si apre accanto al mouse. Su macOS, concedi a Fushi il permesso di Accessibilità la prima volta. Nello stesso gruppo c'è anche «Porta in primo piano e apri la pagina di ricerca».
- **Ricerca globale su Android**: tieni premuto per selezionare il testo in un'altra app, scegli Fushi nel menu del testo (o tramite Condividi); il popup compare sopra l'app originale. Funziona anche la sfera fluttuante a livello di sistema.
