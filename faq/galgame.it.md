---
title: "Come collego un galgame a Fushi per cercare parole e creare schede (Windows)?"
description: "Su Windows, trascina l'exe del gioco nella libreria dei giochi e premi «Avvia e cattura»: Fushi aggancia i dialoghi dal gioco e li mostra in una finestra flottante. Tocca i caratteri per cercarli, tocca il più per creare una scheda, che porta automaticamente con sé la voce di quella battuta e uno screenshot. I giochi che l'hook non riesce a raggiungere possono usare la modalità OCR per leggere i dialoghi direttamente dallo schermo. Può anche cambiare automaticamente la locale e ingrandire le finestre dei vecchi giochi con Magpie; in via sperimentale puoi inoltre trasmettere i giochi al telefono o ad altri dispositivi per giocare e cercare parole."
category: "Giochi"
order: 86
date: 2026-11-30
lang: it
---

I galgame sono un materiale di immersione quasi perfetto: suono, immagine e testo, con il testo consegnato una battuta alla volta. Prima bisognava mettere in catena Textractor + Yomitan + ShareX / GSM; Fushi riunisce tutta questa catena in un unico modulo (**solo Windows**).

## Passo 1: aggiungere il gioco

Barra inferiore **Gioco** → **Aggiungi gioco**, scegli l'exe del gioco, oppure trascina l'exe direttamente nella libreria dei giochi. I giochi aggiunti ricevono automaticamente una copertina (dalla cartella del gioco o dall'icona del programma), e con **Recupera metadati** puoi importare la trama e la copertina da VNDB, Bangumi o DLsite, oppure incollare il link della pagina di un'opera su uno di questi siti per scegliere la voce esatta (vedi [scraping](/faq/scraping.it)).

## Passo 2: avviare e catturare

Premi **Avvia e cattura**: Fushi avvia il gioco, inietta il suo componente hook e inizia a raccogliere i dialoghi. Se il gioco è già in esecuzione, usa **Aggancia e cattura**.

All'avvio Fushi gestisce in parallelo due cose:

- **Locale giapponese**: valuta se il gioco ha bisogno di un cambio di locale (indizi di Shift-JIS nella cartella / nell'eseguibile) e, in caso, lo avvia in locale giapponese tramite il Locale Emulator integrato — solo giochi a 32 bit. Testo illeggibile o errori di script? Nelle impostazioni del gioco cambia «Locale giapponese» da «Auto» a «Sempre attivo» o «Disattivato»; le versioni con patch in cinese / inglese devono usare «Disattivato», altrimenti il gioco si chiude all'avvio.
- **Ingrandimento della finestra**: i vecchi giochi hanno risoluzioni native basse; imposta «Upscaling finestra del gioco» su **Auto** nelle impostazioni del gioco e Fushi usa il suo Magpie incluso per portare la finestra a schermo intero (se Magpie è già in esecuzione sul tuo computer, viene usato il tuo; per usare solo il tuo Magpie, scegli «Solo se installato»). Se non si attiva da solo, premi **Win+Maiusc+A**. Usa la GPU ed è impostato per singolo gioco.

## Passo 3: scegliere il thread dei dialoghi

La maggior parte dei motori produce più **thread di testo** al primo contatto (dialoghi, nomi dei personaggi, messaggi di sistema, artefatti che ripetono carattere per carattere…); scegli il **thread dei dialoghi pulito** nel pannello della sessione e la cattura inizia davvero. Quello contrassegnato «N lines with audio» è di solito il dialogo; ignora quelli contrassegnati «artifact».

Per i giochi che il motore non riconosce (iniettato ma nessun testo prima del timeout) puoi incollare un **codice speciale** (un codice H in stile Textractor come `/HQN4@4CE90:game.exe`, di solito reperibile nella community; viene associato a quell'exe e riutilizzato la volta successiva). Nemmeno un codice? Il motore non è ancora supportato: attendi un aggiornamento oppure usa la modalità OCR qui sotto.

## Passo 4: leggere, cercare e creare schede nella finestra flottante

I dialoghi compaiono nell'**overlay dei dialoghi** che fluttua sopra la finestra del gioco:

- **tocca un carattere per cercarlo**, con lo stesso popup del lettore;
- **il più per creare la scheda**: la scheda porta con sé la battuta, **la sua voce** e uno screenshot di quel momento, direttamente nel ripasso di Fushi (o in Anki, se usi Anki);
- pulsanti dell'overlay: seguire le nuove battute / bloccare la posizione / tenere in primo piano / far passare i clic al gioco / attivare lo sfondo (trasparente, stile testi sul desktop) / riascoltare la voce di questa battuta / registrare di nuovo la voce (te la sei persa? riproduci la battuta nel gioco) / aprire il **banco di lavoro di cattura** (rivedere tutte le battute di questa sessione e creare schede da lì);
- carattere, dimensione, colore, contorno e opacità dello sfondo si trovano nei gruppi «Overlay didascalie galgame» in **Impostazioni → Gioco**;
- per ascoltare la battuta corrente letta dalla sintesi vocale (comodo per le battute senza voce), assegna la scorciatoia globale «Galgame: leggi ad alta voce la battuta corrente», che funziona mentre il gioco è in primo piano (in **Impostazioni → Scorciatoie → Globale (esterno all'app)**).

Un passo oltre c'è la **ricerca in-game**: si rinuncia all'overlay e si toccano i caratteri direttamente sullo schermo del gioco. È ancora **sperimentale e non ancora verificato su alcun motore**: KiriKiri (krkr), SiglusEngine e altri hanno un'implementazione, CMVS supporta la ricerca tenendo premuto Maiusc, e lo stato effettivo per motore è elencato in [Quali motori supporta l'hook di testo per galgame di Fushi?](/faq/galgame-engines.it). Alcuni giochi richiedono una calibrazione una tantum dell'area di testo (toccare tre glifi di prova nel gioco), e un semplice clic sinistro può anche far avanzare il dialogo o attivare una scelta, quindi tieni presente questo rischio prima di usarla. La sezione «Ricerca in-game» del pannello della sessione mostra lo stato per il motore corrente.

## Giochi che l'hook non raggiunge: modalità OCR

I giochi online, quelli eseguiti negli emulatori e quelli il cui motore non è supportato e senza codice speciale possono usare la **modalità OCR** (dalla 3.4.0): invece di iniettarsi nel gioco, Fushi riconosce di continuo un'area fissa dei dialoghi sullo schermo. Nel banco di lavoro di cattura scegli **Leggi le battute con l'OCR** e trascina un riquadro sulla finestra dei dialoghi (potrai regolarlo in seguito); le battute continuano ad arrivare nell'overlay, dove puoi toccare per cercare e creare schede. Se il testo con contorno o a basso contrasto viene letto male, attiva «Binarizza il testo», che viene ricordato per singolo gioco.

## Da dove viene la voce

L'audio della frase sulle schede viene prelevato prima di tutto dalla voce del gioco stesso (i suoi file di risorse o il buffer di riproduzione del motore: pulito, senza musica di sottofondo); solo se nessuno dei due funziona si ripiega sulla registrazione del mix di sistema. Le battute senza doppiaggio diventano schede come al solito, solo senza audio.

## Giocare ai giochi per PC sul telefono

**Streaming dei giochi** (sperimentale): il gioco e l'hook restano sul PC Windows; immagine e suono vengono trasmessi a un altro dispositivo (Android, iOS / iPadOS, macOS, Linux o un altro PC Windows) insieme ai dialoghi, che puoi toccare per cercare (con i dizionari del PC) e per creare schede (il PC crea la scheda e la mette nel proprio ripasso di Fushi o in Anki), mentre l'input touch e del controller torna al gioco.

1. Associa prima i due dispositivi con [Interconnessione Fushi](/faq/interconnect.it), sulla stessa rete locale;
2. sul PC, usa «Avvia e cattura» come sempre e premi **Avvia streaming** nell'area di lavoro della cattura;
3. sul dispositivo ricevente apri **Gioco** (su tutte le piattaforme tranne Windows è il client di streaming; su Windows è la sezione stream della pagina del gioco): elenca la libreria dei giochi di ogni host e gli stream in corso — tocca **Unisciti**. Se il PC ha attivato «Consenti avvio remoto», puoi anche avviare un gioco dalla vista della libreria sul telefono e trasmetterlo subito.

Risoluzione, frequenza dei fotogrammi, bitrate, codec e tasti del controller si regolano nelle impostazioni dello stream, e funzionano touch, mouse e controller. Per i passaggi completi dell'associazione e per come regolare qualità e input, vedi [Posso giocare ai galgame del mio PC da un telefono o da un iPad?](/faq/game-streaming.it).

## Stato di salute

La sezione **Stato di salute** del pannello della sessione mostra a colpo d'occhio quale anello manca: processo del gioco / finestra del gioco / fonte del testo / fonte audio / helper dell'hook / ingrandimento della finestra / output Anki. Ciò che è rosso, aprilo per vederne il motivo.

## Situazioni comuni

- **Iniezione bloccata / componente che non risponde**: aggiungi Fushi e il gioco alla whitelist dell'antivirus e controlla la quarantena.
- **Il gioco gira con privilegi più alti**: avvia Fushi come amministratore, poi avvia il gioco.
- **Architettura o versione non corrispondente**: chiudi completamente il gioco e riavvialo; se non basta, esegui di nuovo l'installer di Fushi (durante l'ultimo aggiornamento il gioco era aperto, quindi il file del componente non ha potuto essere sostituito).
- **Iniettato ma nessun testo**: il motore non è ancora supportato — prova un codice speciale (passo 3), altrimenti passa alla modalità OCR o attendi il supporto.
- **Testo illeggibile**: imposta la locale giapponese su «Sempre attivo»; i giochi a 64 bit non possono essere commutati — installa una locale giapponese a livello di sistema.
- **Una precedente sessione di cattura è ancora attiva**: riavvia il gioco una volta.
- **«Finestra non ancora trovata, impossibile fare lo screenshot»**: normale; viene associata appena la finestra compare.
