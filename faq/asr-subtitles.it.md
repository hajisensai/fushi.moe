---
title: "Il mio anime / video non ha sottotitoli in giapponese: il riconoscimento vocale può generarli?"
description: "Sì. Menu dei sottotitoli → \"Banco di lavoro dei sottotitoli\" → \"Genera sottotitoli\" nel lettore di Fushi esegue un modello vocale sul dispositivo sull'intero episodio e produce sottotitoli di testo su cui puoi toccare le parole per cercarle e creare schede Anki. Non viene caricato nulla; la prima volta scarica un modello (circa 160 MB quello giapponese leggero) e funziona su tutte e cinque le piattaforme: non solo con i video locali, ma anche con stream online, video web, DVD / Blu-ray e file fuori dalla libreria."
category: "Video"
order: 83
date: 2026-11-30
lang: it
---

La combinazione ideale per imparare il giapponese con gli anime è «video originale + sottotitoli in giapponese»: sottotitoli che puoi toccare per cercare le parole e trasformare in schede con l'audio e l'immagine originali della battuta. Ma molti video non hanno sottotitoli in giapponese da nessuna parte: vecchie serie poco note, drama, programmi di varietà, interviste salvate da YouTube, lezioni registrate da te. La risposta di Fushi è lasciare che sia il dispositivo stesso ad «ascoltare»: un modello di riconoscimento vocale (ASR) sul dispositivo trasforma i dialoghi dell'intero episodio in un sottotitolo di testo con i tempi, che poi usi come qualsiasi sottotitolo esterno.

La risposta breve: **funziona, gira interamente sul tuo dispositivo e non viene caricato alcun audio**; il prezzo è il download di un modello la prima volta, un po' di attesa per episodio e una precisione inferiore a quella di un sottotitolo fatto da una persona. Se esiste già un sottotitolo pronto, [cerca prima quello](/faq/subtitle-download.it): è più veloce e più preciso; trascrivi quando non c'è nulla da trovare.

## Generare i sottotitoli dal lettore

1. Apri il video, vai nel menu **sottotitoli** del lettore (il gruppo delle tracce dei sottotitoli) e tocca **Banco di lavoro dei sottotitoli**. Dalla 3.4.0 è una pagina a schermo intero su tutte e cinque le piattaforme: da un lato il materiale di riferimento (il fotogramma attuale, una tabella riga per riga dell'intero sottotitolo, i sottotitoli in altre lingue nello stesso istante), dall'altro gli strumenti.
2. Tra gli strumenti tocca **Genera sottotitoli** (la descrizione dice che usa il riconoscimento vocale per creare sottotitoli per la ricerca e la creazione di schede, con correzione AI facoltativa e salvataggio accanto al video).
3. Nel pannello di generazione che si apre:
   - **Lingua parlata**: la lingua parlata nel video, per un anime il giapponese. Scegliere la lingua sbagliata produce un guazzabuglio di caratteri ed è la causa più comune di fallimento;
   - **Modello**: ogni lingua ha un modello predefinito; il menu a tendina indica se è «Dedicato — il più accurato per questa lingua» o multilingue, se è adatto a telefoni o desktop e quanto pesa il download;
   - **Accelerazione**: «Automatica (GPU se disponibile)» per impostazione predefinita, oppure «Solo CPU».
4. Se il modello non è ancora stato scaricato, tocca **Scarica modello** e poi **Avvia trascrizione**. Il pannello mostra l'avanzamento, il tempo trascorso, il tempo rimanente stimato e la velocità rispetto al tempo reale.
5. Al termine, il sottotitolo viene allegato e selezionato come sottotitolo esterno, e nell'elenco delle tracce dei sottotitoli compare una nuova voce. Tocca una parola del sottotitolo per cercarla e il segno più per [creare una scheda](/faq/first-card.it).

Puoi **mettere in pausa** a metà; l'avanzamento viene salvato in punti di controllo e **Riprendi trascrizione** ripartirà in seguito da dove si era fermata invece di ricominciare. Il sottotitolo generato viene salvato per episodio, quindi alla prossima apertura è ancora lì.

Il pannello ha anche una **Correzione AI** facoltativa: prima costruisce un glossario dei nomi propri dell'opera, poi corregge le parole capite male e aggiunge la punteggiatura, mantenendo il numero di righe e i tempi. Invia il testo riconosciuto al provider che hai assegnato a «Revisione sottotitoli» in «Impostazioni › AI» e spiega cosa invia la prima volta che la attivi; lasciandola disattivata non viene caricato nulla.

Quali video funzionano: ogni file video locale; dalla 3.4.0 anche stream online, video riprodotti in pagine web, dischi DVD / Blu-ray e file non presenti nella libreria: Fushi recupera l'audio completo dell'episodio e lo trascrive in locale. Quando guardi un video da un altro dispositivo tramite l'[interconnessione di Fushi](/faq/interconnect.it), quell'host estrae l'intera traccia audio dell'episodio e te la invia, e la trascrizione viene eseguita in locale.

## Altri strumenti nel banco di lavoro dei sottotitoli

- **Estrai il giapponese dai sottotitoli bilingui**: se hai solo un sottotitolo bilingue cinese-giapponese, salva soltanto le righe in giapponese come nuovo sottotitolo e passa a quello, lasciando intatto l'originale;
- **Risincronizza con il modello vocale**: sincronizza ogni riga con il suo audio, vedi «Risincronizzare» più sotto;
- **Allinea ai sottotitoli incorporati**: allinea un sottotitolo esterno alla traccia di sottotitoli di testo del video stesso.

Se ti danno fastidio sottotitoli cinesi impressi nell'immagine, la «Maschera sottotitoli» nel gruppo «Sottotitoli impressi» in **Impostazioni → Video → Sottotitoli** può coprirli; con la modalità di posizionamento **Intelligente** usa l'OCR sul dispositivo per trovare il testo impresso e lo copre solo finché c'è testo sullo schermo, e i sottotitoli di Fushi restano visibili sopra la maschera.

## Quanto sono grandi i modelli e dove stanno

I modelli sono divisi per lingua; scarichi solo quelli che usi:

- **Il giapponese** usa il modello k2-v2 di ReazonSpeech, un modello dedicato al giapponese. Telefoni e computer senza una GPU utilizzabile eseguono la versione quantizzata int8, di circa 160 MB in totale; su Windows con una GPU utilizzabile si usa la versione fp32, il cui solo encoder pesa circa 590 MB.
- **Inglese, mandarino, cantonese, coreano, russo, vietnamita e thailandese** hanno ciascuno un modello dedicato.
- **Tedesco, spagnolo, francese, italiano, olandese, portoghese, turco, indonesiano e arabo** condividono un unico modello multilingue (Omnilingual, dell'ordine di 1 GB): ampia copertura, ma meno accurato per lingua rispetto a un modello dedicato; il pannello lo indica come «Grande · ideale su una GPU desktop».

I modelli scaricati si gestiscono in **Impostazioni → Modelli → Modelli di riconoscimento vocale**: per ogni lingua si vede se è scaricata e quanto spazio occupa, quanto ne richiede o se è scaricata solo in parte. Elimina quelli che non usi per liberare spazio; alla prossima trascrizione in quella lingua ti verrà chiesto di scaricarla di nuovo. Se un file del modello è danneggiato e illeggibile, Fushi lo rimuove automaticamente e ti chiede di scaricarlo di nuovo.

Se ti piace smanettare con i modelli, il pannello offre anche **Aggiungi un modello locale…**: scegli una cartella contenente un'esportazione sherpa-onnx (il trio encoder / decoder / joiner, oppure un singolo modello CTC, più tokens.txt). I file restano dove sono e non vengono copiati.

## Quanto ci vuole per un episodio

Dipende dal dispositivo e dall'accelerazione. Indicativamente:

- **Windows con GPU dedicata**: Automatica esegue il modello fp32 sulla GPU (DirectML), la combinazione più veloce. Il pannello dice «In esecuzione su …» così vedi se sta lavorando la GPU o la CPU, e ti avvisa quando la GPU non era disponibile ed è stata usata la CPU;
- **macOS / Windows senza GPU / Linux**: Automatica usa int8 sulla CPU, abbastanza veloce. macOS offre anche l'opzione di accelerazione **CoreML (FP32)**, ma nei test con il modello giapponese non è risultata necessariamente più veloce della CPU, quindi non è quella predefinita;
- **Android / iOS**: il modello giapponese leggero gira anche sui telefoni, ma in modo sensibilmente più lento e con più consumo di batteria e calore: collega il caricabatterie e lascialo lavorare. Il grande modello multilingue è indicato come «Grande · funziona sui telefoni, ma lentamente».

Il valore «velocità ×N» nel pannello è la velocità attuale rispetto alla durata dell'audio; con un'occhiata capisci quanto dovrai aspettare.

Su iOS 26 / macOS 26 l'elenco dei modelli include anche **Voce di sistema (Apple)**: usa il modello vocale del sistema invece di scaricare quello di Fushi, anche se la prima volta che usi una lingua il sistema scarica comunque le proprie risorse linguistiche (conservate dal sistema e condivise tra le app). Questo motore non può mettere in pausa a metà file; fermandolo si scarta l'avanzamento del file corrente.

## Quanto è accurato e quando peggiora

Il riconoscimento vocale non è una trascrizione umana: regola le tue aspettative di conseguenza:

- Le scene con **dialoghi chiari e musica tranquilla** (anime slice-of-life, drama, interviste, contenuti in stile podcast) vengono accurate; il vocabolario quotidiano è sostanzialmente corretto e più che sufficiente per cercare e creare schede;
- Le scene con **molta musica ed effetti sonori** (combattimenti, OP / ED, canzoni inserite) tendono a perdere righe o a sbagliare i caratteri;
- **Voci sovrapposte, urla, dialetti e borbottii** ne risentono;
- Nomi, nomi propri e parole inventate vengono spesso scritti con un omofono; comunque non potresti cercarli, quindi conta poco;
- Dalle canzoni non aspettarti molto.

Consigli pratici:

- **Scegli la lingua giusta**: quella sbagliata è la ragione abituale di «è uscito un guazzabuglio»;
- Per Blu-ray / film con più tracce audio, passa prima il lettore alla traccia giapponese; Fushi trascrive la traccia audio attualmente selezionata;
- Prima di creare una scheda, controlla che la riga corrisponda a ciò che hai sentito; se c'è un carattere sbagliato, correggilo nell'editor delle schede prima di salvare invece di memorizzare un errore di riconoscimento;
- Le righe di un sottotitolo generato sono tagliate dalle pause del parlato, quindi la loro lunghezza differisce da quella di un sottotitolo fatto da una persona: è normale.

## Hai già un sottotitolo che è solo sfasato? Usa «Risincronizza»

Se hai un sottotitolo in giapponese i cui tempi non corrispondono a questa versione del video (montaggi BD o WEB, oppure una differenza di frame rate che si sfasa sempre di più), non serve trascrivere da zero. **Risincronizza con il modello vocale** nel banco di lavoro dei sottotitoli ascolta l'episodio e usa il riconoscimento come riferimento per correggere i tempi di ogni riga, **senza cambiare un solo carattere del testo né il suo ordine**, e salva il risultato come nuovo sottotitolo, lasciando intatto il file originale. Se corrispondono solo poche righe, ti dice di controllare la lingua parlata e se questo sottotitolo appartiene a questo episodio. Altri modi per correggere i tempi: [i sottotitoli non coincidono con l'immagine](/faq/subtitle-sync.it).

## Gli audiolibri usano la stessa trascrizione

La stessa trascrizione sul dispositivo alimenta anche gli audiolibri: quando importi un audiolibro puoi generare i sottotitoli sul dispositivo, che vengono poi allineati con il testo per l'evidenziazione riga per riga; vedi [come funzionano gli audiolibri](/faq/audiobook.it).

Se non hai ancora Fushi, scaricalo dalla [pagina di download](/it/download); la trascrizione sul dispositivo funziona su Android, iOS, Windows, macOS (Apple Silicon) e Linux.
