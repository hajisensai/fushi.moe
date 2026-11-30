---
title: "Come installo l'audio delle parole in Fushi? Come lo ascolto nelle ricerche e lo metto sulle schede?"
description: "La pronuncia delle parole proviene dalle sorgenti audio: la libreria di pronuncia locale del pacchetto consigliato (giapponese + inglese), un database audio nello stesso formato del Local Audio Server di Yomitan, un link online personalizzato oppure la libreria del tuo computer tramite Fushi Interconnect. Una volta configurato, tocca l'altoparlante nel popup di ricerca per ascoltare, e le schede create (ripasso di Fushi o Anki) ricevono automaticamente l'audio della parola."
category: "Ricerca e dizionari"
order: 123
date: 2026-11-30
lang: it
---

Ogni voce del popup di ricerca ha accanto un **altoparlante**: toccalo per sentire la pronuncia standard della parola. Per il giapponese è molto importante: come si legge una parola in kanji, il suo tono, le vocali lunghe e le consonanti doppie sono facili da sbagliare dal solo kana e ovvi dopo un solo ascolto. Quando crei una scheda, quella clip finisce anche sulla scheda, così puoi ascoltarla durante il ripasso nel ripasso di Fushi (o in Anki).

L'altoparlante però non produce suono da solo: cerca l'audio nelle tue **sorgenti audio**. Questa pagina spiega quali tipi esistono, come installarle e come usarle.

Prima di tutto, due cose distinte: l'**audio della parola** è a livello di dizionario, «come si dice questa parola», una breve clip per parola; l'**audio della frase** è la battuta originale dell'anime o dell'audiolibro che stai seguendo, ritagliata dal media stesso. Questa pagina riguarda solo il primo. L'audio della frase non richiede alcuna configurazione: Fushi lo ritaglia da ciò che è in riproduzione quando crei la scheda.

## Il modo semplice: la libreria locale del pacchetto consigliato

Dopo aver installato il [pacchetto consigliato](/faq/pack.it) nella procedura guidata iniziale, hai una **libreria locale di audio di pronuncia** che copre giapponese e inglese. Si trova sul tuo dispositivo, quindi le ricerche non usano la rete né aspettano: tocca l'altoparlante e parte. Se studi solo giapponese o inglese, il pacchetto è tutto ciò che ti serve.

Se studi un'altra lingua, o non vuoi il pacchetto (è grande), continua a leggere per configurare tutto da solo.

## Tipi di sorgente audio

Tutto si trova in **Impostazioni → Ricerca → Pronuncia e feedback → Gestisci sorgenti audio** (anche «Configura l'audio di pronuncia» della procedura guidata apre la stessa finestra). Puoi aggiungere più sorgenti; vengono provate nell'ordine della lista:

| Sorgente | Cos'è | Adatta a |
|---|---|---|
| **Audio locale** | Un file di database audio su questo dispositivo | Offline, veloce, ricerche frequenti |
| **Audio remoto** | Un modello di link http(s) che restituisce un file audio | Un servizio di pronuncia online già esistente |
| **Fushi Interconnect** | La libreria di pronuncia su un altro dispositivo associato (di solito il computer) | Telefoni dove non vuoi un file grande |

### Database audio locale

Tocca «**Aggiungi database audio locale**» e scegli un file di database audio. Il formato è **lo stesso** usato dal Local Audio Server di Yomitan: se hai già scaricato quei dati per Yomitan (registrazioni di NHK, dizionari, jpod, forvo e altri), scegli semplicemente il suo file di database (`entries.db`; la build Android usa spesso `android.db`) e funziona senza conversione.

Il selettore ha l'opzione «**Riferisci al file originale (non copiare)**»: il database resta dov'è e viene letto dal percorso originale; la sorgente smette di funzionare se il file viene spostato o eliminato. Questi database spesso pesano diversi GB, quindi riferirsi all'originale ti evita una seconda copia. Su Android, se il sistema consegna a Fushi solo una copia temporanea (senza percorso reale), vedrai «Il file selezionato è una copia temporanea. Verrà importata invece una copia persistente.»: copiare è allora l'unica possibilità.

Un database di solito contiene più sorgenti di registrazione (dizionari diversi, voci diverse). Dopo averlo aggiunto, usa «**Modifica sorgenti**» su quella sorgente per spuntare quali sottosorgenti usare e impostare la «**Priorità delle sorgenti**»: ad esempio, metti NHK prima di forvo così prevale la lettura standard dello speaker.

Se vedi «Database audio non disponibile. Seleziona di nuovo il file DB originale.», molto probabilmente hai spostato o eliminato un file referenziato; usa «Seleziona di nuovo il database audio» per puntarlo di nuovo: le impostazioni delle sottosorgenti vengono mantenute.

### Audio remoto (link personalizzato)

Inserisci un indirizzo http(s) che usi `{term}` (lemma) e `{reading}` come segnaposto; vengono sostituiti con la parola corrente al momento della ricerca. Il link deve essere http(s) e contenere un segnaposto term o reading, altrimenti non può essere salvato. Il link può restituire il file audio stesso oppure un JSON con l'elenco delle sorgenti audio in stile Yomitan (quello restituito dal server audio locale di Yomitan); funzionano entrambi.

I link che puntano a questo dispositivo (`127.0.0.1`, `localhost` e così via) mostrano un avviso: ripuntali quando cambi macchina. Potresti, per esempio, collegare in questo modo un Yomitan Local Audio Server che gestisci tu; ma poiché Fushi può leggere direttamente quel database, l'«Audio locale» qui sopra è più semplice.

### Fushi Interconnect

Non vuoi diversi GB di audio sul telefono? Quando il tuo computer esegue un host [Fushi Interconnect](/faq/interconnect.it) e il telefono è associato, aggiungi sul telefono una sorgente «**Fushi Interconnect**» e le ricerche preleveranno l'audio dalla libreria del computer. Finché il computer è spento, quella sorgente non può rispondere, quindi conviene mettere dopo di essa una sorgente remota come ripiego.

## Ascoltare durante le ricerche

- **Toccare l'altoparlante**: riproduce la sorgente predefinita, cioè la prima della lista che ha la parola.
- **Pressione prolungata sull'altoparlante (touch) / clic destro (desktop)**: apre un menu «Scegli sorgente audio» che elenca ogni registrazione trovata per questa parola da ciascuna sorgente attiva (nome della sorgente + voce / variante); tocca una voce per riprodurla. Con il focus della tastiera sull'altoparlante, lo aprono anche Maiusc+F10 o il tasto menu. La scelta **vale solo per quella riproduzione**.
- **Scorciatoia**: «Riproduci audio parola» nel gruppo «Popup dizionario» funziona mentre il puntatore è sul popup; riassegnala in Impostazioni → Generali → Tastiera e gamepad → Scorciatoie.
- **Leggi automaticamente la parola durante la ricerca** (Impostazioni → Ricerca → Pronuncia e feedback, attivo per impostazione predefinita): riproduce l'audio della prima sorgente non appena si apre il popup. Disattivalo se è troppo rumoroso.
- **Volume audio della ricerca**: un cursore nello stesso gruppo che imposta solo il volume dell'audio delle parole, indipendente da video e audiolibri.

Quando non si trova nulla, accanto all'altoparlante compare «Nessun audio disponibile». Non è un malfunzionamento: il database non contiene la parola, oppure il lemma / la lettura non corrispondono (frequente con nomi propri, parole nuove e letture insolite).

### Sintesi vocale come ultima risorsa

Quando né l'audio locale né quello online hanno la parola, Fushi ripiega sulla sintesi vocale (TTS) per generare la pronuncia, e la usano anche le schede. Per impostazione predefinita usa la **Voce di sistema** (il motore vocale integrato di ciascuna piattaforma); nel gruppo «Ripiego per la pronuncia» in **Impostazioni → Modelli → Sintesi vocale (TTS)** puoi scegliere un'altra voce configurata in «Voci di lettura», oppure «Non usare il TTS», e impostare una «Velocità della voce di riserva» separata. Con una voce online, il testo della voce viene inviato a quel servizio. Le letture sintetizzate non reggono il confronto con le registrazioni reali (in particolare l'accento tonale può essere sbagliato), quindi consideralo solo un ripiego.

## Come l'audio della parola arriva sulle schede

Quando crei con il più, l'audio della parola va automaticamente sulla scheda. Il [ripasso di Fushi](/faq/srs.it) predefinito usa il tipo di nota già pronto «Fushi Card»: l'audio entra direttamente e viene salvato nella libreria di ripasso, senza nulla da configurare.

### Se preferisci continuare a usare Anki

L'audio della parola riempie il campo associato a `{audio}` e il file audio viene salvato nella raccolta multimediale di Anki: la scheda lo riproduce anche fuori da Fushi.

- Con il **mazzo Lapis** che Fushi crea con un tocco, `ExpressionAudio` è già associato a `{audio}`; non c'è nulla da configurare.
- Con un tuo tipo di nota, associa il campo audio a `{audio}` in **Impostazioni → Creazione schede → Mappatura dei campi**.
- La creazione usa la **sorgente predefinita** (la stessa clip che riproduce l'altoparlante), non una scelta temporaneamente dal menu della pressione prolungata. Per far usare sempre alle schede una certa sorgente di registrazione, spostala in cima in «Gestisci sorgenti audio» / «Modifica sorgenti».
- La scheda riceve anche l'**audio della frase** (`{sentence-audio}`, la battuta originale): non confondere i due.

Se l'audio della parola debba stare sul fronte della scheda è una questione di metodo di studio; consigliamo di non metterlo sul fronte e di ascoltarlo sul retro: i motivi sono in [Cosa devo configurare in Anki dopo la connessione?](/faq/anki-basics.it) (lo stesso ragionamento vale per il ripasso di Fushi).

## Piattaforme e problemi comuni

- **Poco spazio sul telefono**: usa «Riferisci al file originale» per evitare la copia, oppure usa semplicemente una sorgente «Fushi Interconnect» e lascia che il telefono interroghi il computer.
- **Scegliere un database grande su Android è lento / fallisce**: assicurati di aver scelto il file del database stesso, non un archivio; con «Riferisci al file originale (non copiare)» spuntato e un percorso di file reale disponibile, Fushi non fa un'altra copia di diversi GB.
- **Questo file non è un database audio utilizzabile**: file sbagliato (non è un database di Local Audio Server, oppure non contiene audio).
- **La sorgente remota va in timeout / non risolve l'host**: il link è sbagliato, il servizio non è in esecuzione o la rete non lo raggiunge; elimina le sorgenti remote che non usi così le ricerche non le aspettano.
- **Solo alcune parole hanno l'audio**: nessuna libreria copre ogni parola. Aggiungere un'altra sorgente (un altro database o una online) colma alcune lacune, ma non inseguire il 100%.
- Accento tonale e audio funzionano meglio insieme; vedi [Come mostro l'accento tonale del giapponese](/faq/pitch-accent.it). Gli altri pulsanti del popup sono spiegati in [Come funziona il popup di ricerca?](/faq/lookup-popup.it)
