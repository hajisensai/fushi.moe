---
title: "Quali motori supporta l'hook di testo dei galgame di Fushi? Come funziona e come compare la scheda di ricerca sullo schermo del gioco?"
description: "Su Windows, Fushi cattura i dialoghi dei galgame con un helper di iniezione isolato e LunaHook incluso, poi usa adattatori per motore per la voce di ogni riga e le schede di ricerca in-game. Lo stato del supporto segue il manifesto di supporto dei motori: SiglusEngine e Unity IL2CPP sono verificati, KiriKiri, TyranoScript e altri sono parziali, il resto è implementato ma non verificato."
category: "Giochi"
order: 87.6
date: 2026-11-30
lang: it
---

[Come collego un galgame a Fushi?](/faq/galgame.it) spiega come usarlo; questo articolo risponde alle domande di livello più basso: come Fushi estrae i dialoghi da un gioco, perché funziona solo su Windows, quali motori sono supportati e in che misura, e come funziona il «toccare il testo direttamente sullo schermo del gioco per cercarlo».

In breve: **l'hook di testo è solo per Windows**, e «supportato» ha più gradi. L'elenco dei motori qui sotto è copiato dal manifesto di supporto dei motori nel repository di Fushi (`native/galgame_hook/engine-support.yaml`), e tutto ciò che non è stato verificato su un gioco reale è indicato come «non verificato».

## Come funziona: helper di iniezione + LunaHook + adattatori per motore

Quando premi **Avvia e cattura** (o **Aggancia e cattura** per un gioco già in esecuzione), Fushi fa più o meno questo:

1. **Avvia un iniettore isolato**: i componenti di iniezione sono helper x86 e x64 compilati separatamente (un exe iniettore più una DLL di hook) che **non sono collegati al programma Fushi**: il programma principale si limita ad avviare l'iniettore come processo figlio. Entrambi gli helper vengono messi nella cartella del programma con il programma di installazione di Windows in fase di build, e a runtime non si scarica nulla. I giochi a 32 bit usano il set x86 e quelli a 64 bit il set x64; Fushi sceglie per ogni gioco.
2. **Inietta l'hook nel processo del gioco**: l'helper include il LunaHook open source (preso da una release di [LunaTranslator](https://github.com/HIllya51/LunaTranslator), GPLv3 come Fushi) per la cattura generale del testo. Conosce le funzioni di testo di moltissimi motori e divide ciò che cattura in «thread di testo», ed è per questo che la prima volta scegli il thread del dialogo pulito nel pannello della sessione.
3. **Completa il resto con adattatori per motore**: LunaHook si occupa solo del testo. La voce di ogni riga e la ricerca in-game dipendono da adattatori che Fushi scrive per ogni motore: prendere la voce originale di **questa riga** dagli archivi vocali del gioco o dal suo decoder, oppure catturare PCM all'uscita audio del motore (XAudio2 / DirectSound). Solo quando nulla di tutto ciò funziona ripiega sulla registrazione del mix di sistema (loopback, che include musica di sottofondo ed effetti sonori).
4. **Restituisce tutto tramite memoria condivisa**: l'helper scrive dialogo, voce e stato nella memoria condivisa; il programma principale di Fushi la legge, abbina «questa riga + la voce di questa riga + uno screenshot di quel momento» e ti lascia toccare le parole e creare schede nell'overlay del dialogo.

I motori vengono riconosciuti dalle **loro caratteristiche strutturali** (funzioni esportate, interfacce di plugin, moduli di runtime, formati di archivio e così via), non dal nome del file o dal titolo di un gioco. Ciò significa che di solito ne beneficiano anche altri giochi dello stesso motore e, al contrario, una build più recente o compressa dello stesso motore che ne cambia la struttura può richiedere un adattamento proprio.

## Perché solo Windows?

La stragrande maggioranza dei galgame sono programmi Windows, e l'hook di testo consiste fondamentalmente nell'iniettare codice nel processo del gioco e intercettarne le chiamate di funzione, cosa che può avvenire solo sul PC Windows su cui gira il gioco. L'hook, gli helper e gli adattatori per motore di Fushi sono solo per Windows (x86 / x64); Android, iOS, macOS e Linux non hanno un hook di testo e lì non si dichiara alcun supporto.

Per giocare su telefono o iPad, tieni il gioco e l'hook sul PC Windows e usa lo **streaming del gioco** per inviare immagine, audio e dialogo al telefono, dove cercare e creare schede. Vedi [Posso giocare ai galgame del mio PC da telefono o iPad?](/faq/game-streaming.it).

## Quali motori sono supportati? Lo stato effettivo del manifesto

Il manifesto classifica ogni motore su quattro livelli:

- **Verificato**: le capacità elencate sono state verificate sul percorso di avvio originale di un gioco reale; copre solo le versioni e le capacità registrate.
- **Parziale**: almeno un percorso di cattura è stato verificato su un gioco reale, ma capacità chiave restano limitate o non verificate.
- **Implementato, non verificato**: il codice esiste, ma non ci sono prove sufficienti da giochi reali, quindi **non conta come supportato**.
- **Non disponibile**: non è ancora implementato nulla.

**Verificato** («verified» nel manifesto):

- **SiglusEngine**: su anemoi (versione completa, x86) sono state verificate la voce di ogni riga (voci Ogg originali negli archivi vocali OVK sotto koe, identiche byte per byte alla fonte) e la cattura DirectSound; la cattura del testo e la ricerca in-game in sé sono ancora segnate come non verificate.
- **Unity IL2CPP**: su manosaba (x64) sono stati verificati la cattura generica del testo di LunaHook, gli eventi di testo TextMeshPro e l'abbinamento delle risorse vocali AudioClip. Unity Mono è una voce a parte, vedi sotto.
- **Cattura generica XAudio2 / DirectSound**: non è un motore ma il livello generico di cattura audio; ha catturato PCM non silenzioso sui campioni KiriKiriZ e Siglus. Nota che ciò che cattura può essere l'intera uscita mixata via software, non necessariamente voce pulita.

**Parziale** («partial»):

- **KiriKiri2 / KiriKiri Z**: la cattura generica ha ottenuto PCM, ma il campione verificato mescola voce, musica di sottofondo ed effetti sonori in un'unica uscita; gli hook di archivio e decoder si sono installati su una demo ufficiale, ma non è ancora stata riprodotta nessuna riga doppiata, quindi **non si dichiara voce pulita per riga**.
- **TyranoScript / NW.js**: sul gioco gratuito completamente doppiato «かえりみち» (x64), la voce esportata per riga coincideva byte per byte con la risorsa del gioco; viene riconosciuta solo la convenzione `data/sound/v_*` con file OGG / M4A, non cartelle vocali personalizzate né archivi cifrati.
- **Artemis Engine (PF8)**: sulla demo di «アマナツ» (x64) è stata verificata la voce Ogg in `sound/vo` dell'archivio PF8; l'analisi di PF6 è implementata ma non è stata eseguita su un campione reale.
- **CatSystem2 (KIF / INT)**: verificato con Ogg in `pcm_*.int` non cifrati, usando il «CatSystem2 入門セット» ufficiale e una voce generata in locale; gli archivi commerciali cifrati con `__key__.dat` sono rifiutati di proposito, e non si dichiara supporto vocale per i titoli commerciali.
- **QLIE (FilePack)**: sulla demo di «美少女万華鏡 -理と迷宮の少女-» (x86) è stato verificato PCM decodificato e separato per sorgente audio; copre solo quella versione misurata.

**Implementato, non verificato** («implemented_unverified»: il codice esiste ma le prove no, quindi non è supporto): elf AI6, RealLive / vecchio VisualArt's, CMVS (Purple Software), Ren'Py / FFmpeg, BGI / Ethornell, Malie System (LIBP), Leaf / AQUAPLUS (un solo profilo esatto di WHITE ALBUM2, non l'intero marchio), HUNEX GGE, smash / fzmedia (TYPE-MOON), M2 wind3d11 (STEINS;GATE RE:BOOT), Unreal Engine (IoStore), AOS / SFA, Unity (Mono), YU-RIS, FVP, il motore Hy di Kogado, SoftPal ADV System, AliceSoft System 4 (nuovo nella 3.4.0; solo la generazione SACT2 a 32 bit, senza abbinamento vocale), Nitroplus N2System (nuovo nella 3.4.0; è stato misurato solo Kikokugai del 2011, senza ricerca in-game), LucaSystem, knife (il port per PC di Tsukihime -A piece of blue glass moon-), EntisGLS (solo testo). Anche l'adattatore TyranoScript è arrivato nelle versioni stabili con la 3.4.0 (stato sotto «Parziale» qui sopra).

**Quando l'hook non riesce a entrare**: i giochi online, gli emulatori e i giochi fuori dal manifesto che non producono testo possono usare la **modalità OCR** (dalla 3.4.0): senza iniezione, riconosce di continuo l'area del dialogo che hai segnato sullo schermo; vedi [Come collego un galgame a Fushi?](/faq/galgame.it).

**Motori non presenti nel manifesto**: la cattura generica del testo di LunaHook ci prova comunque, e molti giochi producono testo in questo modo; semplicemente non hanno un adattatore dedicato per voce o ricerca, quindi la voce ripiega sulla cattura generica o sul mix di sistema. Se non esce testo, prova un **codice speciale** (H-code); vedi [Come collego un galgame a Fushi?](/faq/galgame.it).

## Come compare la scheda di ricerca sullo schermo del gioco?

Oltre all'overlay del dialogo, Fushi lavora sulla **ricerca in-game**: invece di guardare l'overlay, tocchi il testo nel gioco stesso e la scheda di ricerca compare sopra il gioco. Ci sono due parti difficili:

1. **Sapere dove si trova ogni carattere sullo schermo** (geometria). Ci sono tre fonti: le informazioni di layout a runtime del motore, l'esatto layout interno del testo del motore e la **calibrazione manuale**: in «Ricerca in-game» del pannello della sessione, premi **Calibra** e segui le indicazioni per cliccare nel gioco sul primo carattere, su uno intermedio e sull'ultimo; Fushi registra il riquadro di testo e la griglia dei caratteri. La ricerca in-game **non usa l'OCR** e per ora gestisce solo il testo orizzontale. Le modalità sono «Automatica / Solo livello calibrato / Solo nativo / Disattivata».
2. **Non far avanzare il gioco quando tocchi per cercare**. Cliccare sullo schermo del gioco normalmente significa «riga successiva», quindi lo «scudo di input» di Fushi deve assorbire quel clic quando stai cercando qualcosa; nei giochi in cui non riesce a intercettare tutto, un semplice clic sinistro può far avanzare il dialogo o attivare una scelta contemporaneamente, e il pannello segnala il rischio di clic.

La scheda in sé è renderizzata da Fushi: per alcuni motori (come KiriKiri) l'hook disegna la scheda nello strato del gioco stesso; altrimenti è una finestra di Fushi posta sopra la finestra del gioco che non gli toglie il primo piano. Anche tocchi, pressioni lunghe e scorrimenti touch non devono far avanzare il gioco né rubare il primo piano: è una parte obbligatoria dei test di adattamento.

**Lo stato reale**: per ogni motore del manifesto, la ricerca in-game (geometria, scudo di input, rischio di clic) è ancora «implementata, non verificata». Puoi provarla, ma nessun motore garantisce che la storia non vada avanti quando tocchi una parola. La scelta più sicura resta cercare nell'overlay del dialogo, oppure salvare prima di sperimentare.

## Che cosa conta come adattamento riuscito?

Fushi ha una definizione chiara di gioco «adattato con successo»: **tutte e quattro queste condizioni valgono insieme** sul percorso di avvio reale dell'utente, e se ne manca anche solo una l'adattamento è solo parziale:

1. **Testo**: il testo della riga corrente viene catturato e il thread selezionato è dialogo pulito;
2. **Audio**: si ottiene la voce corrispondente a quella riga (da risorse del motore o da PCM del motore; il solo mix di sistema non conta);
3. **Ricerca in-game**: una scheda di ricerca di Fushi compare dentro l'immagine del gioco;
4. **Toccare per cercare non fa avanzare**: toccare una parola con il mouse o con il touch di Windows non fa avanzare il gioco.

L'adattamento si fa inoltre **solo a livello di motore**: quando un gioco ha un problema, la correzione va nei criteri generali del suo motore, mai in un caso speciale scritto a mano per quel solo gioco. Quindi, quando il tuo gioco non funziona, le informazioni più utili sono **il nome del motore, la versione del gioco, 32/64 bit e come lo avvii**; inviale tramite il [feedback nell'app](/faq/feedback.it).

Per i problemi comuni (iniezione bloccata dall'antivirus, permessi, bitness non corrispondente, testo illeggibile), vedi la sezione «Situazioni comuni» di [Come collego un galgame a Fushi?](/faq/galgame.it); la build per Windows è nella [pagina di download](/it/download).
