---
title: "Il mio anime / video non ha sottotitoli in giapponese: il riconoscimento vocale può generarli?"
description: "Sì. Menu dei sottotitoli → \"Banco di lavoro dei sottotitoli\" → \"Genera sottotitoli\" nel lettore di Fushi esegue un modello vocale sul dispositivo sull'intero episodio e produce sottotitoli di testo su cui puoi toccare le parole per cercarle e creare schede Anki. Non viene caricato nulla; la prima volta scarica un modello (circa 625 MB il modello giapponese per i video) e funziona su tutte e cinque le piattaforme: non solo con i video locali, ma anche con stream online, video web, DVD / Blu-ray e file fuori dalla libreria."
category: "Video"
order: 83
date: 2026-11-30
lang: it
---

La combinazione ideale per imparare il giapponese con gli anime è «video originale + sottotitoli in giapponese»: sottotitoli che puoi toccare per cercare le parole e trasformare in schede con l'audio e l'immagine originali della battuta. Ma molti video non hanno sottotitoli in giapponese da nessuna parte: vecchie serie poco note, drama, programmi di varietà, interviste salvate da YouTube, lezioni registrate da te. La risposta di Fushi è lasciare che sia il dispositivo stesso ad «ascoltare»: un modello di riconoscimento vocale (ASR) sul dispositivo trasforma i dialoghi dell'intero episodio in un sottotitolo di testo con i tempi, che poi usi come qualsiasi sottotitolo esterno.

La risposta breve: **funziona, gira interamente sul tuo dispositivo e non viene caricato alcun audio**; il prezzo è il download di un modello la prima volta, un po' di attesa per episodio e una precisione inferiore a quella di un sottotitolo fatto da una persona. Se esiste già un sottotitolo pronto, [cerca prima quello](/faq/subtitle-download.it): è più veloce e più preciso; trascrivi quando non c'è nulla da trovare.

## Generare i sottotitoli dal lettore

1. Apri il video, vai nel menu **sottotitoli** del lettore (il gruppo delle tracce dei sottotitoli) e tocca **Banco di lavoro dei sottotitoli**. Dalla 3.4.0 è una pagina a schermo intero su tutte e cinque le piattaforme: da un lato il materiale di riferimento (il fotogramma attuale, una tabella riga per riga dell'intero sottotitolo, i sottotitoli in altre lingue nello stesso istante), dall'altro gli strumenti.
2. In cima agli strumenti c'è **Genera sottotitoli**, con le sue opzioni integrate direttamente nel banco di lavoro:
   - **Destinazione**: l'episodio corrente;
   - **Salva file dei sottotitoli**: attivo per impostazione predefinita; scrive `<nome del video>.<lingua>.srt` accanto al video, così lo possono usare anche altri lettori (per stream online, dischi e altre fonti accanto alle quali non può scrivere, finisce nella cartella dei sottotitoli di Fushi);
   - **Lingua**: solo **Giapponese** e **Mandarino**; Fushi ne preseleziona una in base alla lingua del contenuto del video, ai tag della traccia audio o ai metadati recuperati;
   - **Modello vocale**: indica se il modello vocale per video di questa lingua è scaricato; se non lo è, tocca **Scarica modello**;
   - **Segmentazione**: vedi «Cosa fa MOSS in "Sottotitoli video giapponesi"?» più sotto;
   - **Correzione AI**: vedi più sotto.
3. Tocca **Avvia**. Il pannello mostra l'avanzamento fase per fase; puoi **Annulla** a metà, e **Continua** in seguito riparte dai passaggi già completati.
4. Al termine, il sottotitolo viene allegato e selezionato come sottotitolo esterno, e nell'elenco delle tracce dei sottotitoli compare una nuova voce. Tocca una parola del sottotitolo per cercarla e il segno più per [creare una scheda](/faq/first-card.it).

In alcuni casi (per esempio quando l'audio del titolo Blu-ray corrente non può essere letto) il banco di lavoro non mostra opzioni integrate, ma solo una riga **Genera sottotitoli**; toccandola ne spiega il motivo oppure apre direttamente il pannello di trascrizione descritto qui sotto.

### Non è giapponese né mandarino? Disattiva «Salva file dei sottotitoli»

Con **Salva file dei sottotitoli** disattivato, Genera sottotitoli mantiene solo **Destinazione**, **Salva file dei sottotitoli** e **Correzione AI**, e **Avvia** apre il pannello **Trascrizione sul dispositivo**. Questo percorso serve per l'uso all'interno di Fushi e supporta più lingue parlate e motori; in seguito puoi comunque salvare un file con **Esporta file dei sottotitoli** nel pannello di trascrizione:

- **Lingua parlata**: la lingua parlata nel video. Scegliere la lingua sbagliata produce un guazzabuglio di caratteri ed è la causa più comune di fallimento;
- **Modello**: ogni lingua ha un modello predefinito; il menu a tendina indica se è «Dedicato — il più accurato per questa lingua» o multilingue, se è adatto a telefoni o desktop e quanto pesa il download;
- **Accelerazione**: «Automatico» per impostazione predefinita, oppure «Solo CPU».

Se il modello non è ancora stato scaricato, tocca **Scarica modello** e poi **Avvia trascrizione**. Il pannello mostra l'avanzamento, il tempo trascorso, il tempo rimanente stimato e la velocità rispetto al tempo reale. Puoi mettere in **Pausa** a metà; l'avanzamento viene salvato in punti di controllo e **Riprendi trascrizione** ripartirà in seguito da dove si era fermata invece di ricominciare. Il sottotitolo generato viene salvato per episodio, quindi alla prossima apertura è ancora lì.

L'elenco dei modelli del pannello di trascrizione include anche **Cloud (API Whisper)**: carica l'audio sul provider che hai assegnato a «Trascrizione cloud» in «Impostazioni › AI», che te lo fattura; se non lo scegli, non viene caricato alcun audio.

La **Correzione AI** è facoltativa. Con Salva file dei sottotitoli attivo, prima costruisce un glossario dei nomi propri dell'opera, poi corregge nomi e parole capite male e aggiunge la punteggiatura; con il salvataggio disattivato, l'AI corregge refusi e punteggiatura dopo la trascrizione. Nessuna delle due modifica il numero di righe o i tempi; entrambe inviano il testo riconosciuto al provider che hai assegnato a «Revisione sottotitoli» in «Impostazioni › AI» e spiegano cosa inviano la prima volta che le attivi; lasciandola disattivata non viene caricato nulla.

Quali video funzionano: ogni file video locale; dalla 3.4.0 anche stream online, video riprodotti in pagine web, dischi DVD / Blu-ray e file non presenti nella libreria: Fushi recupera l'audio completo dell'episodio e genera il sottotitolo in locale.

Quando guardi un video da un altro dispositivo tramite l'[interconnessione di Fushi](/faq/interconnect.it), ci sono due casi:

- **Salva file dei sottotitoli attivo** (il predefinito): l'intera generazione gira sull'host che ha il video, e il pannello dice «Eseguito su `<host>`». Il modello vocale, MOSS e la correzione AI sono quelli dell'host (la correzione AI usa il provider assegnato a «Revisione sottotitoli» sull'host); il sottotitolo viene scritto accanto al video sull'host, poi recuperato e allegato come sottotitolo esterno sul tuo dispositivo. Se il Fushi dell'host è troppo vecchio, il pannello ti chiede di aggiornare prima l'host.
- **Salva file dei sottotitoli disattivato**: l'host estrae l'intera traccia audio corrente dell'episodio e te la invia, e viene trascritta nel pannello di trascrizione su questo dispositivo.

Inoltre, ovunque si trovi il video, quando un host di interconnessione associato offre la trascrizione, il pannello di trascrizione aggiunge una scelta **Esegui su**: **Questo dispositivo** oppure «`<host>` (host interconnect)», che affida l'audio a quell'host per la trascrizione.

## Altri strumenti nel banco di lavoro dei sottotitoli

- **Estrai il giapponese dai sottotitoli bilingui**: se hai solo un sottotitolo bilingue cinese-giapponese, salva soltanto le righe in giapponese come nuovo sottotitolo e passa a quello, lasciando intatto l'originale;
- **Risincronizza con il modello vocale**: sincronizza ogni riga con il suo audio, vedi «Risincronizzare» più sotto;
- **Allinea ai sottotitoli incorporati**: allinea un sottotitolo esterno alla traccia di sottotitoli di testo del video stesso.

Se ti danno fastidio sottotitoli cinesi impressi nell'immagine, la «Maschera sottotitoli» nel gruppo «Sottotitoli impressi» in **Impostazioni → Video → Sottotitoli** può coprirli; con la modalità di posizionamento **Intelligente** usa l'OCR sul dispositivo per trovare il testo impresso e lo copre solo finché c'è testo sullo schermo, e i sottotitoli di Fushi restano visibili sopra la maschera.

## Quanto sono grandi i modelli e dove stanno

I modelli sono divisi per lingua; scarichi solo quelli che usi:

- **Il giapponese** per i video usa NVIDIA Parakeet TDT-CTC 0.6B ja, un modello dedicato al giapponese: su anime e altro audio mescolato a musica ed effetti sonori, il suo tasso di errore di lettura è circa la metà di quello di ReazonSpeech. Telefoni e computer senza una GPU utilizzabile eseguono la versione quantizzata int8, di circa 625 MB; su Windows con una GPU da almeno 4 GB di memoria video si usa la versione fp32, di circa 2,5 GB. Il k2-v2 di ReazonSpeech (circa 160 MB in int8) è il modello giapponese per il parlato pulito, come gli audiolibri.
- **Inglese, mandarino, cantonese, coreano, russo, vietnamita e thailandese** hanno ciascuno un modello dedicato.
- **Tedesco, spagnolo, francese, italiano, olandese, portoghese, turco, indonesiano e arabo** condividono un unico modello multilingue (Omnilingual, dell'ordine di 1 GB): ampia copertura, ma meno accurato per lingua rispetto a un modello dedicato; il pannello di trascrizione lo indica come «Grande · ideale su una GPU desktop».

I modelli scaricati si gestiscono in **Impostazioni → Modelli → Modelli di riconoscimento vocale**: per ogni lingua si vede se è scaricata e quanto spazio occupa, quanto ne richiede o se è scaricata solo in parte. Elimina quelli che non usi per liberare spazio; alla prossima trascrizione in quella lingua ti verrà chiesto di scaricarla di nuovo. Se un file del modello è danneggiato e illeggibile, Fushi lo rimuove automaticamente e ti chiede di scaricarlo di nuovo. Se un download non riesce o non finisce mai, vedi [un modello non si scarica](/faq/model-download.it).

Se ti piace smanettare con i modelli, il pannello di trascrizione offre anche **Aggiungi un modello locale…**: scegli una cartella contenente un'esportazione sherpa-onnx (il trio encoder / decoder / joiner, oppure un singolo modello CTC, più tokens.txt). I file restano dove sono e non vengono copiati.

## Quanto ci vuole per un episodio

Dipende dal dispositivo e dall'accelerazione. Indicativamente:

- **Windows con GPU dedicata**: Automatica esegue il modello fp32 sulla GPU (DirectML), la combinazione più veloce. Il pannello di trascrizione dice «In esecuzione su …» così vedi se sta lavorando la GPU o la CPU, e ti avvisa quando la GPU non era disponibile ed è stata usata la CPU;
- **macOS / Windows senza GPU / Linux**: Automatica usa int8 sulla CPU, abbastanza veloce. macOS offre anche l'opzione di accelerazione **CoreML (FP32)**, ma nei test con il modello giapponese non è risultata necessariamente più veloce della CPU, quindi non è quella predefinita;
- **Android / iOS**: il modello giapponese leggero gira anche sui telefoni, ma in modo sensibilmente più lento e con più consumo di batteria e calore: collega il caricabatterie e lascialo lavorare. Il grande modello multilingue è indicato come «Grande · funziona sui telefoni, ma lentamente».

Il valore «velocità ×N» nel pannello di trascrizione è la velocità attuale rispetto alla durata dell'audio; con un'occhiata capisci quanto dovrai aspettare.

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

## Che cosa fa MOSS sotto «Sottotitoli video giapponesi»?

Prima che il modello vocale possa trascrivere un episodio, l'audio va tagliato in pezzi brevi. Questo passaggio si chiama **segmentazione**. Scegli come avviene in **Impostazioni → Modelli → Sottotitoli video giapponesi**, e il pannello di generazione ha la stessa scelta **Segmentazione**:

- **Finestra scorrevole**: taglia l'audio in finestre fisse da 15 secondi. Funziona su ogni dispositivo, ma i tagli ignorano chi sta parlando e dove finisce una frase;
- **MOSS**: un modello a parte, MOSS-Transcribe-Diarize (eseguito tramite audio.cpp), ascolta prima l'intero episodio e lo divide in frasi etichettate per parlante; il modello giapponese per i video, Parakeet, le trascrive poi una per una. Il testo che MOSS ha sentito da sé viene conservato come seconda bozza, con cui la correzione AI si confronta quando è attiva;
- **Automatica** (predefinita): usa MOSS quando questo computer può eseguirlo e i file di MOSS sono già scaricati, altrimenti la finestra scorrevole, e il pannello dice perché MOSS non è stato usato (per esempio «MOSS non disponibile: il modello MOSS non è scaricato»). Se scegli **MOSS** esplicitamente e non può girare, la generazione si interrompe con un errore invece di ripiegare in silenzio.

MOSS non è limitato al giapponese: segmenta entrambe le scelte di **Lingua** nel pannello di generazione, **Giapponese** e **Mandarino**. Per il mandarino, le frasi tagliate da MOSS vengono trascritte dal modello X-ASR zipformer invece che da Parakeet.

Perché conviene: nei test su 12 episodi di anime, passare dalla finestra scorrevole alla segmentazione MOSS è stato il singolo maggiore miglioramento di accuratezza (il tasso di errore di lettura prima della correzione AI è sceso da circa il 14% a circa l'11%), e le righe si spezzano dove si spezza il dialogo.

Quali dispositivi possono usarlo:

- **Windows con scheda grafica NVIDIA**: serie RTX 20 o successiva con driver R580 o successivo; Automatica lo esegue su CUDA;
- **Linux (x64)**: quando viene rilevata una GPU, Automatica lo esegue su Vulkan;
- Su Windows con scheda grafica AMD o Intel puoi scegliere manualmente Vulkan (non testato) o CPU in **Backend MOSS**;
- **macOS, Android e iOS** non hanno MOSS e usano sempre la finestra scorrevole. Quando la generazione gira su un host associato (il pannello dice «Eseguito su …»), l'uso di MOSS dipende dalla scheda grafica di quell'host.

MOSS è un download a parte e non è incluso nel modello di riconoscimento vocale: tocca **Scarica MOSS** in **Impostazioni → Modelli → Sottotitoli video giapponesi**, oppure sotto **Segmentazione** nel pannello di generazione. Su Windows con CUDA sono circa 2 GB, runtime CUDA incluso; con Vulkan o CPU circa 1,2 GB. Se smetti di usarlo, **Elimina file MOSS** libera lo spazio.

## Hai già un sottotitolo che è solo sfasato? Usa «Risincronizza»

Se hai un sottotitolo in giapponese i cui tempi non corrispondono a questa versione del video (montaggi BD o WEB, oppure una differenza di frame rate che si sfasa sempre di più), non serve trascrivere da zero. **Risincronizza con il modello vocale** nel banco di lavoro dei sottotitoli ascolta l'episodio e usa il riconoscimento come riferimento per correggere i tempi di ogni riga, **senza cambiare un solo carattere del testo né il suo ordine**, e salva il risultato come nuovo sottotitolo, lasciando intatto il file originale. Se corrispondono solo poche righe, ti dice di controllare la lingua parlata e se questo sottotitolo appartiene a questo episodio. Altri modi per correggere i tempi: [i sottotitoli non coincidono con l'immagine](/faq/subtitle-sync.it).

## Gli audiolibri usano la stessa trascrizione

La stessa trascrizione sul dispositivo alimenta anche gli audiolibri: quando importi un audiolibro puoi generare i sottotitoli sul dispositivo, che vengono poi allineati con il testo per l'evidenziazione riga per riga; vedi [come funzionano gli audiolibri](/faq/audiobook.it).

Se non hai ancora Fushi, scaricalo dalla [pagina di download](/it/download); la trascrizione sul dispositivo funziona su Android, iOS, Windows, macOS (Apple Silicon) e Linux.
