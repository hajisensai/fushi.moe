---
title: "Posso imparare il giapponese dalle canzoni con Fushi? Come funzionano la libreria musicale, la ricerca nei testi e i testi animati?"
description: "Sì. Il modulo Musica di Fushi è un lettore pensato attorno ai testi. Puoi aggiungere cartelle di musica locali, collegare un server Jellyfin / Emby / OpenSubsonic oppure riprodurre la libreria di un altro tuo dispositivo tramite l'interconnessione di Fushi. Nella pagina dei testi puoi toccare le parole per cercarle, ripetere una riga in loop e creare schede che contengono quella riga della canzone. Le canzoni senza testo possono avere sottotitoli giapponesi grazie al riconoscimento vocale sul dispositivo. La versione 3.4 aggiunge 18 stili di testi animati a schermo intero, tracce MV, una coda di riproduzione, effetti audio (equalizzatore e altro) e l'importazione / esportazione di playlist .m3u. Disponibile su Windows, macOS, Linux, Android e iOS."
category: "Metodo di studio"
order: 405
date: 2026-11-30
lang: it
---

Sì. I testi delle canzoni sono brevi e ripetitivi, e si riascoltano le stesse canzoni più e più volte: per questo vanno bene per imparare il vocabolario parlato e prendere confidenza con la lingua. Fushi ha un modulo **Musica** nella barra inferiore. Ciò che lo distingue da un normale lettore è che è **costruito attorno ai testi**: ogni parola si può cercare, una riga cercata può diventare una scheda con il frammento della canzone (nel ripasso di Fushi o in Anki), e il tempo di ascolto e i caratteri dei testi contano nelle tue statistiche di studio.

Il modulo Musica è disponibile su Windows, macOS, Linux, Android e iOS. Se non compare nella barra inferiore, attiva «Musica» in **Impostazioni → Navigazione e Home → Moduli funzionalità**.

## Da dove arriva la musica

- **File locali**: nella pagina Musica usa «Aggiungi cartella musicale» e Fushi analizza l'intera cartella e la inserisce nella libreria. Funzionano i formati lossless come FLAC, ALAC e APE, e anche i rip CUE + file singolo. I file di testo accanto all'audio e i testi incorporati vengono rilevati automaticamente.
- **Server multimediali**: sotto «Fonti musicali» nella pagina Musica, scegli «Aggiungi fonte» → «Server Jellyfin / Emby / OpenSubsonic». Dalla 3.4 le librerie dei server hanno album, preferiti, testi del server e **download offline** (scarica sul dispositivo e ascolta senza connessione). Per configurare un server di anime, vedi [riprodurre gli anime di Jellyfin in Fushi](/faq/jellyfin-setup.it).
- **La libreria sul tuo altro dispositivo**: dopo aver abbinato telefono e computer con l'[interconnessione di Fushi](/faq/interconnect.it), il modulo Musica del telefono ottiene automaticamente una fonte chiamata «Dispositivo Fushi (interconnect)». Riproduce direttamente la libreria del computer, ne porta con sé testi, MV e playlist, e può scaricare le tracce sul telefono.

## La pagina dei testi: ricerca, loop, creazione di schede

Mentre qualcosa è in riproduzione, tocca la barra di riproduzione corrente per aprire la pagina del lettore / dei testi:

- **Tocca una parola** del testo per aprire lo stesso popup di ricerca che usi per libri e anime. Attiva «Metti in pausa durante la ricerca delle parole» per fermare la musica mentre cerchi.
- **Ripeti questa riga** quando non l'hai capita, e usa «Aggiungi la riga successiva al loop» per allungare il loop.
- **Crea schede** con il più nel popup. La frase della scheda è la riga del testo da cui hai cercato, l'audio è il frammento di quella riga nella canzone (con un po' di margine ai lati) e l'immagine è la copertina dell'album.
- **«Mostra traduzione», «Mostra romanizzazione» e «Mostra furigana»** funzionano solo se la fonte dei testi li include. Il furigana proviene sempre dalla fonte dei testi; Fushi non lo genera mai.
- **Cerca nei testi** trova una parola nel testo della canzone corrente, e toccando un risultato si salta a quella riga.
- **Fonte dei testi**: quando non ci sono testi locali, Fushi cerca una corrispondenza esatta su «Testi online (LRCLIB)» per titolo, artista, album e durata. Se non funziona (una cover, o un titolo che in realtà è il titolo di un video), apri «Scegli la fonte dei testi» e cerca con il vero titolo della canzone. Se la sincronizzazione è sfasata, correggila con «Testi prima» / «Testi dopo».

Con «Conta l'ascolto come tempo di studio» attivo in **Impostazioni → Generale → Timer di studio**, il tempo di ascolto e i caratteri dei testi (ogni riga conta una volta) entrano nelle tue [statistiche di studio](/faq/stats.it). Se è disattivato, contano solo le parti in cui hai cercato una parola, creato una scheda o ripetuto una riga nella pagina dei testi.

## Senza testo? Generalo sul dispositivo

Canzoni di anime, drama CD e ASMR spesso non hanno testi da nessuna parte. Puoi far **trascrivere a Fushi sottotitoli giapponesi sul dispositivo** da vari punti: la pagina dei testi (c'è un pulsante quando una canzone non ha testo, ed è anche nel menu delle fonti), i dettagli della traccia, «Genera sottotitoli per questo album» di un album, o «Genera sottotitoli per questa fonte» di una fonte musicale. Il risultato diventa la fonte «Sottotitoli generati (ASR sul dispositivo)», e puoi passare in qualsiasi momento da essa ai testi online. Usa gli stessi modelli della [generazione di sottotitoli video](/faq/asr-subtitles.it) e della trascrizione degli audiolibri, e nulla viene caricato online. Si possono trascrivere anche le canzoni sui server Jellyfin / Subsonic.

Se hai solo **testi semplici senza temporizzazione**, usa «Sincronizza automaticamente i testi con l'audio». Fushi separa la voce, la trascrive, allinea i testi semplici riga per riga e salva il risultato come LRC locale.

## Testi animati a schermo intero (novità della 3.4)

Premi «**Testi animati**» nella barra degli strumenti della pagina dei testi per passare ai testi animati a schermo intero, con **18 stili**: Luminous, Mindscape, Metaphor, Lumiere, Hanabi, Nebbia, Diorama, Monet e altri. Sceglilo nel selettore oppure attiva «Stile casuale per ogni brano». L'animazione segue il ritmo, la batteria e la voce del brano. Questa analisi viene eseguita sul tuo dispositivo: senza i modelli di analisi usa un'analisi leggera, e diventa più precisa dopo aver scaricato i modelli in **Impostazioni → Musica**. «Intensità dell'animazione» va da Calma a Normale a Caotica, e un «Tema IA» può generare i colori per ogni brano (assegna prima un provider IA a questa funzione in Impostazioni → IA).

Due cose da sapere:

- I testi animati **richiedono testi sincronizzati nel tempo**. Con testi semplici non si aprono.
- L'animazione a schermo intero è **solo da guardare**, quindi lì non si possono cercare parole. Un tocco, Esc o il tasto indietro ti riporta alla normale pagina dei testi, dove si fanno le ricerche.

## Tracce MV

Dalla 3.4 i file video nelle cartelle di musica entrano nella libreria come **tracce MV** (contrassegnate con «MV» negli elenchi), quindi sposta prima fuori da quelle cartelle i video che non sono video musicali. In «Video musicale», nei dettagli della traccia, puoi «Trova MV locale», «Associa» un MV a mano e «Riproduci MV». Con «Mostra il MV dietro i testi» attivo, la pagina dei testi e i testi animati riproducono in silenzio sullo sfondo il MV della canzone, allineato all'audio della libreria.

Nella libreria video puoi anche usare «Ascolta (solo audio)» sui video locali. Vengono riprodotti come audio nel lettore musicale, anche in background, ed entrano nella libreria Musica come MV. Aggiungili a una playlist per tenere un elenco di ascolto.

## Coda di riproduzione, effetti audio, playlist

- **Coda di riproduzione**: aprila dalla barra di riproduzione corrente o dalla pagina dei testi per riordinare ciò che verrà riprodotto dopo.
- **Effetti audio**: equalizzatore (EQ), bassi / alti, bilanciamento dei canali, ampiezza stereo, mono e un limitatore anti-clipping. Con tutto a zero, o con «Attiva effetti audio» disattivato, non viene inserito alcun filtro e la riproduzione resta bit-perfect.
- **Playlist**: usa «Nuova playlist». «Importa file playlist» accetta .m3u / .m3u8, e «Esporta come .m3u8» porta una playlist su altri lettori.

## Non è la stessa cosa della «Modalità testi» degli audiolibri

Gli audiolibri sullo scaffale hanno una modalità di lettura chiamata «**Modalità testi**» (dalla 3.4 è una modalità di lettura a sé). Dispone il testo frase per frase, tiene al centro la frase corrente e scorre insieme alla narrazione, e anche lì puoi toccare le parole per cercarle. Appartiene agli [audiolibri](/faq/audiobook.it) ed è separata dalla pagina dei testi del modulo Musica.

## Differenze tra piattaforme

- Riproduzione, testi, ricerca, creazione di schede, testi animati, server multimediali e condivisione tramite interconnect sono disponibili su tutte e cinque le piattaforme.
- I **plugin per fonti musicali online** (fonti di terze parti installate da file .fushiplug) non sono disponibili su iOS. Per il motivo, vedi [i limiti di iOS](/faq/ios-limits.it).
- La generazione dei testi richiede il riconoscimento vocale sul dispositivo, e i relativi pulsanti compaiono solo sui dispositivi che lo supportano.
