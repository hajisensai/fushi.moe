---
title: "Posso giocare ai galgame del mio PC da telefono o iPad, cercando parole e creando schede mentre gioco?"
description: "Sì, con lo streaming dei giochi di Fushi (sperimentale): il gioco e l'hook del testo restano sul PC Windows, mentre immagine, audio e dialoghi vengono trasmessi a un telefono o tablet abbinato. Tocca il dialogo per cercare le parole (con i dizionari del PC) e creare schede (le crea il PC e le scrive nel proprio ripasso di Fushi o in Anki); l'input touch e del gamepad torna al gioco, e puoi perfino avviare i giochi del PC da remoto dal telefono."
category: "Giochi"
order: 87.5
date: 2026-11-30
lang: it
---

L'hook del testo dei galgame funziona solo su Windows (vedi [Come aggancio un galgame a Fushi?](/faq/galgame.it)), ma molte persone preferiscono giocare sdraiate con un telefono o un iPad. Lo **streaming dei giochi** di Fushi è fatto proprio per questo: il gioco continua a girare sul PC e l'hook continua a catturare i dialoghi sul PC, mentre Fushi invia a un altro dispositivo l'immagine e l'audio della finestra del gioco insieme ai dialoghi catturati. Lì guardi, ascolti, tocchi le parole per cercarle e creare schede, e il tuo input touch e del gamepad viene rimandato al gioco sul PC.

La funzione è attualmente **sperimentale**: audio/video, sincronizzazione dei dialoghi e ricerca sono stati provati con giochi reali su dispositivi Android, ma i controlli end-to-end sull'effettiva efficacia dell'input, sull'avvio remoto e sulla scrittura reale delle schede non sono ancora tutti completati. Le segnalazioni di problemi sono benvenute tramite il [feedback](/faq/feedback.it).

## Come funziona, e chi fa cosa?

Conoscere la suddivisione evita molta confusione:

- **Il PC Windows (host)**: esegue il gioco, inietta l'hook, cattura l'immagine della finestra del gioco e il suo audio, ospita i dizionari — e crea le schede, scrivendole nella destinazione del PC (ripasso di Fushi per impostazione predefinita, o l'Anki collegato al PC se usi Anki);
- **Il telefono / tablet (ricevitore)**: mostra soltanto l'immagine, riproduce l'audio, mostra il dialogo e invia l'input. Il ricevitore **non ha bisogno di dizionari installati**: la parola che tocchi viene inviata al PC, cercata con i dizionari del PC, e il risultato viene rimandato indietro;
- **La connessione**: i due dispositivi vengono abbinati con [Fushi Interconnect](/faq/interconnect.it), negoziano su una connessione cifrata e poi trasmettono audio e video direttamente sulla **rete locale**. Lo streaming via internet al momento non è supportato (non c'è un server di inoltro), quindi telefono e PC devono trovarsi sulla stessa LAN.

Ciò che viene trasmesso è **quella singola finestra di gioco**, non l'intero desktop: lo stream continua anche quando altre finestre coprono il gioco (minimizzandola, lo stream si ferma). Uno stream serve un solo dispositivo ricevente alla volta.

## Quali dispositivi possono fare da ricevitore?

Il modulo Giochi ha due forme a seconda della piattaforma:

- **Windows**: la libreria locale dei giochi più l'area di lavoro dell'hook del testo; la pagina del gioco ha anche una sezione **Stream**, quindi un PC Windows può fare da ricevitore per un altro PC Windows;
- **Android, iOS / iPadOS, macOS** (e la build per Linux): il modulo Giochi è il client di streaming, con il sottotitolo «Avvia i giochi sul tuo PC e vedili in streaming qui».

Quindi l'host è sempre un PC Windows, mentre il ricevitore può essere un telefono, un tablet o un Mac. I dispositivi Android con un secondo display (portatili a doppio schermo come l'AYN Thor, o un telefono con un monitor esterno) possono anche impostare «Secondo schermo» su «Auto» in «Configura i controlli»: il gioco riempie questo schermo e la riga corrente con il dizionario passano all'altro. La build iOS non ha alcune funzioni online per la conformità con l'App Store (vedi [Cosa manca nella versione iOS?](/faq/ios-limits.it)), ma il client di streaming dei giochi è mantenuto.

## Come mi collego la prima volta?

1. **Abbina**: abbina telefono e PC come descritto in [Fushi Interconnect](/faq/interconnect.it). Se la pagina dei giochi del ricevitore dice che non c'è ancora un host Windows abbinato, premi **Apri le impostazioni di Interconnect** per farlo.
2. **Attiva la crittografia sull'host**: nelle impostazioni di interconnessione su Windows, attiva **Crittografia interconnect (HTTPS/TLS)**. Senza di essa il ricevitore ti avvisa che sull'host HTTPS è disattivato.
3. **Tieni attivo il modulo Giochi sull'host**: il lato Windows ha bisogno del modulo «Giochi» attivo; altrimenti il ricevitore segnala che l'host non ha una libreria di giochi.
4. **Avvia lo streaming sul PC**: **Avvia e cattura** un gioco come al solito (si può trasmettere solo quando l'hook è connesso — altrimenti ti viene detto di avviare prima un gioco con una sessione Hook attiva), poi premi **Avvia streaming** nell'area di lavoro di cattura; lo stato diventa «Lo streaming è attivo. In attesa di un dispositivo abbinato.»
5. **Unisciti dal telefono**: apri la pagina **Giochi** del ricevitore. Elenca ogni host («Online · N giochi») e le sessioni **In streaming ora**: premi **Unisciti**.

C'è anche una voce «Unisciti allo streaming del gioco» nelle impostazioni di interconnessione di Fushi.

## Avviare i giochi del PC direttamente dal telefono

Se non vuoi andare ogni volta al PC a premere «Avvia e cattura», attiva **Consenti avvio remoto** nelle impostazioni di interconnessione su Windows (disattivato per impostazione predefinita): i dispositivi abbinati potranno scegliere un gioco dalla libreria dell'host e avviarlo e trasmetterlo direttamente. Il telefono mostra in sequenza «Avvio del gioco…», «In attesa della finestra del gioco…» e «Connessione allo streaming…».

Alcuni messaggi comuni:

- «L'avvio remoto è disattivato su questo host»: attiva l'interruttore indicato sopra sul PC; anche senza di esso puoi comunque unirti agli stream avviati sul PC;
- «L'host sta già eseguendo un altro gioco»: si esegue un solo gioco alla volta — chiudilo sul PC, oppure unisciti al suo stream;
- «All'host manca l'helper di cattura»: bisogna reinstallare o aggiornare Fushi sul PC;
- «Il gioco è partito, ma la sua finestra non è comparsa in tempo»: succede con giochi che hanno un launcher, una richiesta di aggiornamento o un caricamento lento; vai a dare un'occhiata al PC.

Una sessione avviata da remoto è riservata al dispositivo che l'ha avviata.

## Come gioco, cerco e creo schede sul telefono?

- **Dialogo**: accanto all'immagine c'è il pannello **Riga corrente** — una barra laterale in orizzontale, un pannello in basso in verticale. Puoi trascinarlo per ridimensionarlo, oppure comprimerlo con «Mostra o nascondi il dizionario» per vedere solo l'immagine.
- **Ricerca**: tocca un carattere nella riga e il testo da quel punto viene passato ai dizionari del PC; il popup è lo stesso usato per i sottotitoli dei video. Con una tastiera collegata puoi anche spostare il cursore lungo la riga e premere Invio per cercare.
- **Creazione di schede**: premi il più nel risultato e la scheda viene creata **dal PC** e scritta nella **destinazione del PC** (ripasso di Fushi o Anki) — vedrai «Carta creata sull'host». La scheda usa lo screenshot catturato per quella riga e la voce di quella riga (se ce l'ha); senza una voce corrispondente, la scheda viene scritta senza audio della frase, mai con la voce di un'altra riga. Se la riga è passata da molto, ti viene detto che è scaduta sull'host e di cercare la riga corrente.
- **Touch**: ci sono due modalità, che si cambiano dal menu — **tocco diretto** (dove tocchi è dove clicchi nel gioco; un tocco con due dita è un clic destro, un trascinamento con due dita scorre) e **trackpad** (muovi il cursore come sul trackpad di un portatile, tocca per il clic sinistro).
- **Gamepad**: si può mostrare un gamepad sullo schermo («Mostra o nascondi i controlli»), e **Configura i controlli** permette di riassegnare i pulsanti solo per questa sessione di streaming; funzionano anche i gamepad fisici e le tastiere hardware, e c'è una tastiera su schermo. Alcuni giochi non accettano i clic touch: in tal caso ti viene detto di usare i pulsanti del pad. Il chip «Gioco / Ricerca» sullo schermo cambia ciò che fa il gamepad: in modalità **Ricerca**, ←→ si sposta lungo la riga, A cerca, ↑↓ cambia voce, Y crea la scheda, X riproduce l'audio e B torna al gioco.
- **Audio**: puoi silenziare o riprodurre l'audio del gioco in qualsiasi momento; le impostazioni dello stream hanno anche **Volume dello stream** (amplifica l'audio basso del gioco solo su questo dispositivo) e **Silenzia il PC host** (silenzia gli altoparlanti del PC mentre lo stream mantiene il suo audio).

## Immagine a scatti o input che non risponde: cosa posso regolare?

Le **Impostazioni dello streaming** (con un pulsante «Consigliato» per ripristinare tutto) permettono di regolare:

- **Limite di risoluzione**: da 360p a 4K, predefinito 1080p, mai ingrandita oltre la dimensione della finestra del gioco sull'host;
- **Frequenza fotogrammi**: 30 / 60 / 90 / 120, predefinita 60; le schermate dei galgame sono per lo più statiche, quindi di solito 30 basta;
- **Bitrate**: 0,5–150 Mbps, predefinito 20 Mbps; il **Bitrate adattivo** è attivo per impostazione predefinita e parte dalla metà del bitrate per poi salire;
- **Quando la banda è scarsa**: Bilanciato / Mantieni la frequenza fotogrammi / Mantieni la risoluzione, predefinito Mantieni la risoluzione — nei giochi ricchi di testo, mantenere la risoluzione conserva la nitidezza del testo;
- **Codec video**: Auto / H.264 / VP8 / VP9 / AV1, applicato dalla connessione successiva e con ripiego automatico se il dispositivo non riesce a decodificarlo;
- **Input della finestra del gioco**: predefinito **Solo finestra** (il gioco può restare in secondo piano e l'input va direttamente alla sua finestra); alcuni motori ignorano l'input in secondo piano, quindi se il touch non fa nulla passa a **Porta in primo piano**.

Attiva «Mostra statistiche prestazioni» per vedere risoluzione, frequenza fotogrammi, bitrate, perdita di pacchetti e fotogrammi scartati effettivi. Quando vedi «L'input non è stato consegnato», guarda il motivo che segue: la finestra del gioco è minimizzata o nascosta, oppure va portata in primo piano. Lo stream si ferma automaticamente quando la finestra viene minimizzata sul PC, il gioco si chiude, la sessione dell'hook termina o nessun ricevitore è stato attivo per 10 minuti.

Non hai ancora Fushi? Sia l'host Windows sia le app per telefono sono nella [pagina di download](/it/download). Se preferisci che la scheda di ricerca compaia direttamente sullo schermo del gioco sul PC, vedi [Quali motori supporta l'hook del testo dei galgame di Fushi?](/faq/galgame-engines.it).
