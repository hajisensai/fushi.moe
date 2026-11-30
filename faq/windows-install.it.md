---
title: "Come installo Fushi su Windows? Installer o versione portatile?"
description: "Su Windows, scarica l'installer fushi-…-windows-setup.exe. Non richiede permessi di amministratore, si installa per l'utente corrente, include l'estrazione audio dei Galgame e la ricerca di testo sul desktop, e si aggiorna da solo dall'interno dell'app. Qui trovi i passaggi di installazione, dove si trovano i tuoi dati, cosa fare con SmartScreen e che fine ha fatto la versione portatile."
category: "Installazione e configurazione"
order: 41.1
date: 2026-11-30
lang: it
---

Esiste un solo modo consigliato per installare Fushi su Windows: nella [pagina di download](/it/download), fai clic su «Scarica» nella riga di Windows, ottieni `fushi-<version>-windows-setup.exe` e fai doppio clic. La pagina di download descrive quella riga come «Include l'estrazione audio dei Galgame e la ricerca di testo sul desktop»: l'acquisizione di testo e voce dei Galgame esiste solo su Windows.

## Installer o zip portatile?

**Ora viene pubblicato solo l'installer.** La pagina di download aveva una riga «Windows (portatile)» per un `-windows-x64.zip` da decomprimere e avviare (nessun collegamento, nessuna associazione di file, nessun aggiornamento automatico). Quella riga è stata rimossa e le versioni attuali su GitHub Releases includono solo `-windows-setup.exe`. Quindi non c'è nulla da scegliere: usa l'installer.

L'installer è già leggero ed evita le cose che di solito preoccupano:

- **Nessun permesso di amministratore necessario.** Si installa per utente (nessuna richiesta UAC), mette il programma per impostazione predefinita in `%LOCALAPPDATA%\Fushi` e scrive solo nella parte del registro dell'utente corrente.
- **Non prende il posto del tuo player predefinito.** Il passaggio «Associazione dei file» ha due caselle facoltative: aggiungere Fushi all'elenco «Apri con» del clic destro per i video mkv / mp4 e altri, e per i file di libri e manga epub / pdf / txt / cbz e altri. Con le parole dell'installer stesso: «queste opzioni non cambieranno il tuo player predefinito».
- **Il collegamento sul desktop è facoltativo.** «Crea un collegamento sul desktop» è selezionato per impostazione predefinita; deselezionalo se non lo vuoi. Gli aggiornamenti automatici successivi non lo ricreeranno e non sposteranno un'icona che hai già posizionato.

Se aggiorni da Hibiki (il nome di Fushi prima del cambio di nome), esegui semplicemente il nuovo installer: aggiorna sul posto e migra i tuoi dati automaticamente.

## Passaggi di installazione

1. Nella [pagina di download](/it/download), scegli «Stabile» (consigliata per l'uso quotidiano) o «Debug» (le novità arrivano prima qui; vedi [Build stabile, beta e debug](/faq/channels.it)), poi fai clic su «Scarica» nella riga di Windows. La pagina scarica il file a blocchi in parallelo da più fonti all'interno del browser e poi ne verifica lo SHA-256; «SHA-256 verified» significa che il file è completo. Se il download è lento o fallisce, vedi [Il download è lento o non si apre](/faq/download.it).
2. Fai doppio clic su `setup.exe`. La procedura guidata segue la lingua di visualizzazione di Windows; le pagine sono, in ordine: posizione di installazione → (solo nelle nuove installazioni) **posizione di archiviazione dei dati** → collegamenti e associazioni dei file → installazione.
3. Lascia selezionata «Avvia Fushi» nell'ultima pagina. Il primo avvio apre la procedura guidata iniziale: scegli le funzioni, installa il pacchetto consigliato, scegli «Come ripassi» e sei pronto (l'impostazione predefinita è **Ripasso di Fushi**, nient'altro da installare; per continuare a usare Anki, fai clic su «Usa invece Anki…» e collega Anki, vedi [Come collego Anki?](/faq/anki.it)). Vedi anche [Ho chiuso a metà la procedura guidata iniziale. Come la riapro?](/faq/onboarding.it)

## Dove va il programma e dove vanno i miei dati?

Sono due cose diverse e l'installer le chiede separatamente:

- La **posizione di installazione** contiene il programma vero e proprio, che è piccolo.
- La **posizione di archiviazione dei dati** contiene libri, manga, copertine, sottotitoli, dizionari e il database. L'installer avverte che «questi dati possono essere molto più grandi del programma stesso: scegli una posizione con molto spazio». Per impostazione predefinita è una cartella `Fushi` in Documenti. Il solo pacchetto consigliato (dizionari di giapponese + libreria audio di pronuncia) occupa circa 9,5 GB, quindi se l'unità C: è piena, scegli un'altra unità proprio qui.

Quella pagina **compare solo in una nuova installazione**. Aggiornamenti, reinstallazioni e aggiornamenti automatici dall'app non la chiedono più e non toccano mai la tua libreria esistente. Per spostare i dati in seguito, usa **Impostazioni → Archiviazione → Posizione archiviazione dati**: Fushi li migra e riscrive i percorsi memorizzati nel database. Non tagliare e incollare la cartella a mano. Se i tuoi dati restano sul tuo dispositivo è spiegato in [Dove vengono archiviati i miei dati? Viene caricato qualcosa?](/faq/data.it)

Disinstallare Fushi (da «Impostazioni → App» di Windows) rimuove la cartella del programma. La tua posizione di archiviazione dei dati non si trova al suo interno, quindi per rimuovere tutto devi eliminare tu stesso quella cartella: controlla prima di avere i backup che ti servono.

## «Il PC è stato protetto da Windows» (SmartScreen): cosa faccio?

L'installer Windows e i file del programma di Fushi sono firmati digitalmente dalla pipeline di rilascio. SmartScreen però non guarda solo le firme, ma anche quante persone hanno scaricato un file. Un rilascio nuovo di zecca parte da zero download, quindi la schermata blu «Il PC è stato protetto da Windows» può comparire ancora di tanto in tanto. Non significa che ci sia qualcosa che non va nel file:

1. Assicurati di averlo ottenuto dalla pagina di download di fushi.moe o da [GitHub Releases](https://github.com/hajisensai/Fushi/releases) e che la pagina di download abbia mostrato «SHA-256 verified».
2. Fai clic su «Ulteriori informazioni» nella finestra, poi su «Esegui comunque».

I falsi positivi dell'antivirus funzionano allo stesso modo: il componente di acquisizione dei Galgame (installato con il programma, sotto `voice_hook` nella cartella di installazione) inietta una DLL nel processo del gioco, e il software di sicurezza a volte segnala questo comportamento. Viene eseguito solo quando usi l'acquisizione dei Galgame; se viene bloccato, aggiungi la cartella di installazione di Fushi all'elenco delle eccezioni dell'antivirus.

## Requisiti di sistema e problemi comuni

- **Windows a 64 bit**: l'installer è x64; si consiglia Windows 10 / 11. Il lettore, il popup di ricerca e schermate simili usano il componente Edge WebView2 del sistema, che Windows 10 / 11 di solito hanno già.
- **Aggiornamento automatico**: Fushi controlla da solo gli aggiornamenti. In **Impostazioni → Sistema e informazioni → Aggiornamenti dell'app** puoi cambiare il «Canale di aggiornamento», scegliere una «Fonte di download preferita» e «Controlla aggiornamenti» manualmente. Con «Installa automaticamente gli aggiornamenti» attivo, una nuova versione viene scaricata, installata in modo silenzioso e Fushi si riapre (il computer non si riavvia). Per scegliere un canale, vedi [Build stabile, beta e debug](/faq/channels.it).
- **«Componente in uso» durante l'aggiornamento**: se è in esecuzione un gioco con l'acquisizione dei Galgame collegata, l'aggiornamento segnala che il componente di acquisizione dei Galgame è in uso: chiudi il gioco, poi aggiorna. Se il componente del player `libmpv-2.dll` è bloccato, chiudi i processi Fushi residui elencati; se non basta, riavvia Windows una volta e installa di nuovo.
- **Dati su un'unità di rete o rimovibile**: puoi mettere la posizione di archiviazione dei dati su un'unità esterna, ma se quell'unità non è collegata all'avvio, Fushi mostra «Posizione dati non risponde»: quando l'unità è pronta, «Riprova» torna ai tuoi dati, oppure «Inizia con posizione predefinita» avvia solo questa sessione nella posizione predefinita; i dati nella posizione originale non vengono toccati. Usa solo un'unità sempre collegata.
- **Nuovo computer**: sul vecchio, esporta un backup in **Impostazioni → Sincronizzazione e backup**, installa Fushi sul nuovo e importalo; oppure attiva il backup cloud o il [backup tramite interconnessione](/faq/interconnect.it) così non devi copiare i file a mano.
- **Telefoni e tablet**: per leggere la stessa libreria sul telefono, fai del PC Windows un host con l'[interconnessione di Fushi](/faq/interconnect.it) invece di reimportare tutto su ogni dispositivo.

Per le altre piattaforme, vedi [Come installo Fushi su Android?](/faq/android-install.it) e [Come installo Fushi su macOS?](/faq/macos-install.it); per una panoramica delle differenze tra le piattaforme, vedi [Quali piattaforme sono supportate?](/faq/platforms.it)
