---
title: "Come installo Fushi su macOS? Funziona sui Mac Intel?"
description: "Fushi per macOS supporta solo Apple Silicon (serie M) e richiede macOS 13.4 o successivo; i Mac Intel non sono più supportati. Decomprimi il download, trascinalo in Applicazioni e, se Gatekeeper blocca il primo avvio, fai clic su «Apri comunque» in Privacy e sicurezza. Dopo si aggiorna da solo, e guardare anime, leggere, cercare parole, creare schede e ripassarle funzionano come sulle altre piattaforme."
category: "Installazione e configurazione"
order: 41.3
date: 2026-11-30
lang: it
---

Controlla prima il tuo chip: Fushi per macOS **supporta solo Apple Silicon** (M1 / M2 / M3 / M4 e altri chip della serie M) — **i Mac Intel non sono più supportati**. Richiede **macOS 13.4 o successivo**.

Non sai che Mac hai? Apri il menu Apple in alto a sinistra → «Informazioni su questo Mac». Se la riga «Chip» dice Apple M…, è Apple Silicon; se dice «Processore Intel …», è un Mac Intel.

## Posso ancora installarlo su un Mac Intel?

Da ottobre 2026, l'app macOS stessa e tutti i componenti nativi inclusi (il P2P di interconnessione, il motore BitTorrent integrato, la sincronizzazione con Anki, il ffmpeg ridotto, il runtime delle estensioni Mihon e così via) sono compilati solo per arm64, e la pipeline di rilascio ha un controllo che garantisce che nessun'altra architettura finisca nell'app. Le versioni precedenti erano pacchetti universali con codice Intel e Apple Silicon; quella linea è stata interrotta. Le nuove versioni non si aprono su un Mac Intel, e gli script di compilazione terminano con un errore su un host Intel, quindi nemmeno compilarla da sé funziona.

L'alternativa per chi ha un Mac Intel è usare un altro dispositivo come principale: sia gli smartphone sia i tablet ([Android](/faq/android-install.it) o [iOS](/faq/ios-limits.it)) vanno bene. Per una libreria grande, tienila su un PC Windows o nel [server Fushi](/faq/server.it) su un NAS e usa [Fushi Interconnect](/faq/interconnect.it) per sfogliarla, trasmetterla in streaming e sincronizzare i progressi da smartphone o tablet. Nota che l'estensione del browser di Fushi funziona insieme all'app Fushi desktop in esecuzione sullo stesso computer (le ricerche usano i dizionari dell'app), quindi non aiuta nemmeno su un Mac Intel; vedi [Come cerco le parole nel browser?](/faq/browser-lookup.it)

## Passaggi di installazione

1. Nella [pagina di download](/it/download), scegli «Stabile» o «Debug» (vedi [Build stabili, beta e di debug](/faq/channels.it)) e fai clic su «Scarica» nella riga macOS. Quella riga dice «Solo Apple Silicon (serie M)»; ottieni uno `.zip`, il cui SHA-256 viene verificato al termine del download.
2. Fai doppio clic sullo zip per estrarre `fushi.app`. **Trascinala nella cartella Applicazioni** prima di aprirla, invece di eseguirla da Download: gli aggiornamenti nell'app la sostituiscono ovunque si trovi, e Applicazioni è il posto più semplice per questo.
3. Il primo avvio apre la procedura guidata di benvenuto: scegli lingua e tema, seleziona le funzioni, installa il pacchetto consigliato e scegli «Come ripassi». L'impostazione predefinita è **Ripasso di Fushi**: non c'è altro da installare e le schede che crei entrano direttamente nel ripasso; vedi [Posso ripassare senza Anki?](/faq/srs.it)
   - **Se preferisci continuare a usare Anki**: fai clic su «Usa invece Anki…» in quel passaggio, e il passaggio successivo collega Anki e sceglie un mazzo e un tipo di nota (su Mac significa Anki desktop + il componente aggiuntivo AnkiConnect; vedi [Come collego Anki?](/faq/anki.it)).

Le versioni più recenti su GitHub Releases includono anche, accanto allo zip, un `.dmg` con lo stesso nome: aprilo e trascina fushi.app sull'icona Applicazioni accanto. Installa la stessa app.

## «Apple non può verificare…» al primo avvio: che fare?

La build per macOS non è ancora notarizzata da Apple (è firmata ad hoc), quindi Gatekeeper blocca il primo avvio con «Apple non può verificare che “fushi.app” sia privo di malware che potrebbe danneggiare il Mac o compromettere la privacy». Il pacchetto non è danneggiato; basta consentirlo una volta, in uno di questi due modi:

1. Trascina fushi.app in Applicazioni e fai doppio clic una volta (verrà bloccata). Poi apri **Impostazioni di Sistema → Privacy e sicurezza**, scorri verso il basso, trova fushi, fai clic su «Apri comunque» e conferma.
2. Oppure esegui questo nel Terminale:

   ```bash
   xattr -dr com.apple.quarantine /Applications/fushi.app
   ```

   Dopo, fai doppio clic come al solito.

Basta farlo una volta; i successivi aggiornamenti nell'app non lo richiedono più. Il dmg include un file «打开说明 How to open.txt» con gli stessi passaggi.

## Di quali autorizzazioni di sistema ha bisogno?

Fushi le richiede solo quando usi la funzione che ne ha bisogno; se non la usi, non devi concederne nessuna:

- **Accessibilità**: la ricerca fuori dall'app (selezionare del testo in un'altra app e premere la scorciatoia per cercarlo) deve leggere il testo selezionato in altre app, quindi abilita Fushi in «Privacy e sicurezza → Accessibilità». Senza, la scorciatoia cerca solo il testo negli appunti. Vedi la [ricerca globale](/faq/global-lookup.it) per l'uso.
- **Registrazione schermo**: l'OCR dello schermo della sfera flottante richiede che Fushi sia consentito in «Impostazioni di Sistema → Privacy e sicurezza → Registrazione schermo».

Queste autorizzazioni restano valide dopo gli aggiornamenti nell'app, quindi non devi riattivarle a ogni aggiornamento.

## Aggiornamenti e altre note

- **Aggiornamenti nell'app**: **Impostazioni → Sistema e informazioni → Aggiornamenti dell'app** permette di cambiare il «Canale di aggiornamento», scegliere una «Fonte di download preferita» e «Controlla aggiornamenti». Con «Installa automaticamente gli aggiornamenti» attivo, una nuova versione viene scaricata, sostituisce fushi.app in `/Applications` e si riapre; se la sostituzione fallisce, torna alla versione precedente, così non ti ritrovi mai con un'app installata a metà che non si apre.
- **Passare da una versione vecchia richiede un passaggio manuale**: quando le build sono diventate solo per Apple Silicon, il nome del pacchetto è passato da `-macos.zip` a `-macos-arm64.zip`. L'aggiornatore delle versioni vecchie riconosce solo il vecchio nome, quindi può dire «Hai l'ultima versione». In tal caso, scarica la nuova versione una volta dalla pagina di download e mettila in Applicazioni sopra la vecchia; da quel momento gli aggiornamenti automatici funzionano normalmente.
- **Posizione di archiviazione dei dati**: sul desktop, **Impostazioni → Archiviazione → Posizione archiviazione dati** sposta libri, manga, dizionari e database su un'unità esterna o in un'altra cartella, e Fushi migra insieme anche i percorsi salvati nel database. Il pacchetto consigliato pesa circa 9,5 GB, quindi vale la pena pensarci se l'unità interna del tuo Mac è piccola.
- **L'acquisizione dei galgame è solo per Windows**: su Mac la pagina «Giochi» è un client di streaming: può avviare giochi su un PC Windows associato e trasmetterli; vedi [streaming dei giochi](/faq/game-streaming.it).

Per le altre piattaforme, vedi [Come installo Fushi su Windows?](/faq/windows-install.it) e [Come installo la versione iOS e perché mancano alcune funzioni?](/faq/ios-limits.it); per tutte le differenze tra piattaforme, vedi [Quali piattaforme sono supportate?](/faq/platforms.it)
