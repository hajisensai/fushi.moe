---
title: "L'OCR manga di Fushi sbaglia o salta il testo: cosa posso fare? Come funzionano testo verticale/orizzontale, modelli e motori?"
description: "Quando l'OCR manga è impreciso, capisci prima che tipo di problema è: Fushi smista automaticamente testo verticale e orizzontale per ogni riquadro di testo. Cambia il modello locale (Manga CTC, Charspot e altri, oppure importa un tuo modello PaddleOCR) o il motore (locale / dispositivo / Google Lens / mokuro esterno / server di interconnessione), lascia che «Riconoscimento con IA» rilegga il testo incerto, poi rilancia l'OCR sul volume."
category: "Manga"
order: 73
date: 2026-11-30
lang: it
---

L'OCR manga indovina il testo a partire dalle immagini: nuvolette irregolari, testo verticale e orizzontale mescolati, furigana schiacciato di fianco, scrittura a mano ed effetti sonori sparsi per la pagina: nessun riconoscitore è mai giusto al 100%. Questo articolo spiega cosa puoi regolare in Fushi quando il riconoscimento sbaglia e cita solo opzioni che esistono davvero nell'app. Se non hai ancora usato l'OCR manga, parti da [importare manga locali](/faq/manga-local.it) o [leggere manga online](/faq/manga-online.it).

## Prima di tutto: saltato o letto male?

Apri nel lettore **Impostazioni del lettore → OCR** (anche la barra degli strumenti ha un pulsante con lo stesso nome) e attiva **Mostra le aree di testo riconosciute**. Ogni riquadro di testo riconosciuto riceve un contorno:

- **Nessun riquadro su una nuvoletta**: quel testo non è stato rilevato (riquadro mancato). È comune con testo molto piccolo, testo a ridosso del bordo della pagina e titoli molto stilizzati;
- **Un riquadro, ma la ricerca mostra la parola sbagliata**: è stato rilevato, ma i caratteri sono stati letti male;
- **Un riquadro con il testo giusto, ma il tocco non lo prende**: probabilmente tocchi fuori dal riquadro oppure, su desktop, provi a cercare al passaggio del mouse senza tenere premuto Maiusc (o attiva «Cerca il testo OCR al passaggio del mouse»).

Se un'intera pagina non ha riquadri, semplicemente non è ancora stata riconosciuta. Con «Attivazione OCR» su **Manuale**, premi **Riconosci questo volume** nella barra degli strumenti; con **All'apertura**, il riconoscimento parte in background dalla pagina corrente, con l'avanzamento in alto a destra.

## Devo passare dal testo verticale a quello orizzontale?

No, e non esiste nemmeno un interruttore. Fushi decide la direzione **per ogni riquadro di testo** in automatico:

- un riquadro più alto che largo (la tipica nuvoletta verticale) va intero al riconoscitore principale;
- un riquadro largo almeno quanto alto (paragrafi orizzontali come le presentazioni in frontespizio, le schede dei personaggi, le note dell'autore) viene prima diviso in righe, ogni riga è riconosciuta a sé e il furigana è filtrato;
- una nuvoletta larga che in realtà è fatta di due o tre colonne di dialogo verticale viene decisa con un voto sulle righe rilevate: se vincono le righe verticali, viene comunque riconosciuta intera come testo verticale invece di essere spezzettata.

Quindi problemi come «un paragrafo orizzontale esce come spazzatura» o «una riga verticale viene tagliata a metà» di solito si risolvono cambiando riconoscitore, non cercando un'impostazione di direzione.

## Cambiare modello locale: Manga CTC, Charspot e altri

**Impostazioni → Manga → OCR manga** (la stessa pagina di **Impostazioni → Modelli → OCR**) offre queste voci in «Modello OCR locale»:

- **Manga CTC (veloce)**: il modello predefinito. Un modello PP-OCRv6 ottimizzato per i manga (aggiornato a Kellenok v0.3 nella 3.4.0) che legge ogni colonna di testo separatamente; download piccolo, veloce e **accurato anche nelle pagine piene di furigana**;
- **Charspot small (giapponese, preciso)**: legge un intero blocco in una volta ed è molto più accurato del predefinito sui manga giapponesi, ma circa un terzo più lento e più debole con il testo orizzontale e i blocchi molto lunghi;
- **Charspot nano (giapponese, il più veloce)**: un Charspot small in miniatura: download di 7 MB, circa quattro volte più veloce, leggermente meno accurato;
- **NAR small (giapponese, download pesante)**: accurato più o meno quanto Charspot small, ma più lento e con un download di 213 MB; toccare le parole è meno preciso che con gli altri modelli;
- **PP-OCRv6 medium (cinese)** e **PP-OCRv5 coreano**: per manga cinesi e coreani; peggiori del predefinito sui manga giapponesi;
- **Modello personalizzato**: «Aggiungi modello…» importa un modello ONNX di riconoscimento testo PaddleOCR che hai scaricato, insieme al suo dizionario (.yml o .txt); Fushi controlla prima che i due corrispondano.

I modelli Charspot e NAR hanno una licenza non commerciale (CC BY-NC-SA 4.0). Se il furigana continua a finire nel testo, attiva **Ignora furigana** (agisce solo sui modelli basati su PaddleOCR come Manga CTC; Charspot salta il furigana da solo). Un cambio vale per le attività OCR avviate dopo.

Lo stesso volume può uscire diverso con modelli diversi, quindi vale la pena provarne alcuni. I volumi già riconosciuti non vengono rieseguiti automaticamente dopo il cambio di modello; usa **Riesegui l'OCR di questo volume…** nel lettore per rifarlo con il nuovo modello.

Se un modello non si scarica, c'è **Importa modello locale**: premi «Copia link di download», scarica i file tu stesso con un browser (o impacchettali in uno zip), poi «Scegli file» / «Scegli cartella» per importarli; un file con la dimensione sbagliata viene segnalato esplicitamente con la dimensione attesa e quella reale. I modelli che non usi si possono rimuovere con **Elimina modelli** per liberare spazio.

## Cambiare motore: pro e contro di ciascuno

**Motore OCR predefinito** decide chi esegue il riconoscimento:

- **ONNX locale** (mostrato come «Locale · nome del modello»): l'impostazione di fabbrica. Completamente offline, con il modello locale scelto sopra: il cavallo di battaglia per i manga verticali;
- **Automatico (non carica mai su Lens)**: preferisce un motore offline già configurato e non carica mai nulla su Lens di sua iniziativa;
- **OCR del dispositivo**: il riconoscimento del testo integrato nel sistema (ML Kit su Android, Apple Vision su iOS / macOS, l'OCR di sistema su Windows). Nessun download, completamente offline, non viene caricato nulla, ma nettamente più debole del modello locale con nuvolette verticali e scrittura a mano, quindi da considerare un ripiego. Su Android si appoggia ai servizi Google Play e non funziona se mancano o sono disattivati;
- **Google Lens**: richiede internet e carica su Google immagini di pagina ridotte; prima di riconoscere chiede il tuo consenso e non viene caricato nulla se non accetti. Veloce e senza download, ma la qualità è inferiore al modello locale e non è un'API pubblica ufficiale, quindi può smettere di funzionare in qualsiasi momento. Ha un'impostazione «Lingua di riconoscimento»;
- **mokuro esterno**: esegue la tua riga di comando mokuro installata, solo desktop, vedi [Che cos'è mokuro?](/faq/mokuro.it);
- **Server Fushi Interconnect**: con un host [Fushi Interconnect](/faq/interconnect.it) configurato, il server accoppiato fa il lavoro e questo dispositivo non scarica alcun modello, a patto che il server abbia scaricato il modello; altrimenti ti viene chiesto di scaricarlo prima sul server.

Per la massima precisione preferisci un modello locale; se il collo di bottiglia è il dispositivo, usa il server di interconnessione; per un'occhiata veloce, l'OCR del dispositivo o Google Lens è la via meno faticosa.

## Far rileggere il testo incerto a un modello IA

Il gruppo «Miglioramento con IA» ha **Riconoscimento con IA** con tre impostazioni:

- **Disattivato** (predefinito);
- **Solo testo incerto**: i riquadri di testo vengono comunque rilevati e riconosciuti sul dispositivo, e solo quelli con bassa confidenza vengono ritagliati e inviati a un modello di visione per essere riletti. Questa impostazione richiede un modello locale, perché gli altri motori non riportano la confidenza;
- **Tutto il testo**: il testo di ogni riquadro va al modello IA.

I riquadri ritagliati vengono caricati sul provider assegnato all'OCR manga in «Impostazioni › IA», che te li addebita; senza un provider assegnato non viene inviato nulla (un pulsante «Apri impostazioni IA» ti ci porta). La risposta del modello deve superare controlli locali prima di sostituire il testo originale; se fallisce, resta il risultato del dispositivo. I volumi riconosciuti prima di attivare questa opzione non hanno registri di confidenza, quindi «Solo testo incerto» li lascia stare: riconosci prima quel volume con un modello locale.

## Velocità, memoria e altri controlli

- **Attività OCR**: **Attività OCR** nella barra superiore della scheda Manga elenca i riconoscimenti in corso e in coda; puoi mettere in pausa, riprendere o annullare per opera, oppure «Pausa per tutti».
- **Attività OCR in parallelo**: predefinito «Automatico (1-2 attività)»; libri diversi vengono riconosciuti contemporaneamente, mentre i capitoli di uno stesso libro sono elaborati in ordine. Più attività usano più memoria; con la «Modalità memoria ridotta» attiva, gira al massimo un'attività.
- **Stato della GPU**: su Windows mostra «Accelerazione OCR: …» e, se la GPU non è utilizzabile, ti dice su cosa è ripiegato e perché.
- **Capitoli letti online**: vengono riconosciuti mentre leggi, ma i risultati non vengono conservati; per risultati stabili sull'intero volume, scarica prima e poi riconosci.
- **Qualità della scansione**: le pagine a bassa risoluzione o molto compresse sono difficili per qualunque motore. Se esiste un'edizione più nitida dello stesso titolo, cambiare versione aiuta più che ritoccare le impostazioni; i volumi che arrivano con buoni dati OCR in formato `.mokuro` si possono anche importare direttamente.
- **Effetti sonori scritti a mano, caratteri decorativi**: un punto debole comune a tutti i riconoscitori, quindi qualche errore qui è prevedibile.

Il lettore manga attualmente **non permette di disegnare un riquadro su un'area e riconoscere solo quella parte**; migliorare il riconoscimento si riduce ai passaggi sopra: cambiare modello, cambiare motore, rilettura con IA e riesecuzione dell'OCR. Una volta riconosciuto il testo, si segue il flusso normale di tocco, ricerca e creazione di schede, vedi [la tua prima scheda](/faq/first-card.it).
