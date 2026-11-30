---
title: "Posso cercare parole nei sottotitoli in immagine come i PGS dei Blu-ray o i VobSub dei DVD?"
description: "Sì. Con «Riconosci il testo sullo schermo in pausa» attivo, Fushi esegue l'OCR quando metti in pausa sull'immagine del sottotitolo e rimette il testo al suo posto, così puoi toccare una parola per cercarla e creare una scheda Anki che conserva l'audio e la clip della riga. «Converti in sottotitoli di testo (OCR)» riconosce l'intera traccia una volta, così puoi cercare durante la riproduzione. Sono supportati PGS, VobSub e DVB, sia in riproduzione locale sia remota."
category: "Video"
order: 87
date: 2026-11-30
lang: it
---

I sottotitoli di dischi Blu-ray, BDRip e DVD spesso non sono testo ma **immagini**: il Blu-ray usa PGS (`.sup`), il DVD usa VobSub (`dvd_subtitle`) e le trasmissioni televisive europee usano i sottotitoli DVB. Il lettore disegna queste immagini direttamente sul video, quindi sembrano sottotitoli di testo, ma la traccia non contiene alcun dato testuale: i lettori comuni possono mostrarle, ma non selezionarle né cercarvi nulla.

L'approccio di Fushi è l'**OCR (riconoscimento ottico dei caratteri)**: legge i caratteri dall'immagine del sottotitolo e li trasforma in testo toccabile. Ci sono due modi di usarlo; scegli quello che preferisci. Per la differenza tra i formati stessi vedi [formati dei sottotitoli](/faq/subtitle-formats.it) e [sottotitoli incorporati, esterni e impressi](/faq/subtitle-types.it).

## Come capire che è un sottotitolo in immagine

Nel menu dei sottotitoli del lettore, le tracce di sottotitoli in immagine hanno un'icona a forma di immagine e il sottotitolo è indicato come «Sottotitolo grafico · mostrato sul video · ricerca in pausa (OCR)» oppure «I sottotitoli immagine vengono riconosciuti con OCR in pausa; tocca una parola per cercarla. Usa «Converti in sottotitoli di testo» qui sotto per cercare durante la riproduzione.» Una volta selezionata la traccia, il lettore continua a disegnare il sottotitolo sull'immagine come al solito.

I sottotitoli di testo (SRT / ASS / WebVTT, tracce di testo dentro un mkv) non richiedono nulla di tutto questo: puoi toccare direttamente le loro parole.

## Opzione 1: metti in pausa e tocca una parola

Il riconoscimento in pausa è disattivato per impostazione predefinita (ogni pausa esegue un OCR e, con il motore Google Lens, il fotogramma viene caricato), quindi attivalo una volta: la prima volta che metti in pausa su un sottotitolo in immagine, Fushi mostra «I sottotitoli in immagine richiedono l'OCR per la ricerca al tocco»; tocca **Attiva**. Oppure imposta «**Riconosci il testo sullo schermo in pausa**» su «Solo sottotitoli in immagine» nel gruppo «Sottotitoli impressi» di **Impostazioni → Video → Sottotitoli** («Tutti i video» permette di cercare in questo modo anche il testo impresso e i cartelli). Poi:

1. Seleziona la traccia di sottotitoli in immagine e guarda normalmente;
2. Quando vuoi cercare qualcosa, **metti in pausa**. Fushi cattura il fotogramma corrente insieme all'immagine del sottotitolo e vi esegue l'OCR; sotto la barra superiore compare «Lettura del sottotitolo…»;
3. Al termine mostra «Sottotitolo riconosciuto · tocca una parola» e il testo riconosciuto viene sovrapposto all'immagine del sottotitolo nella posizione originale. **Tocca un carattere qualsiasi per avviare la ricerca da lì** e appare lo stesso popup di ricerca dei sottotitoli normali;
4. Tocca il più nel popup per [creare una scheda](/faq/first-card.it). La scheda è identica a quella creata da un sottotitolo di testo: l'**audio della frase** della riga, la clip video / immagine animata sincronizzata e lo screenshot sono presi dagli orari reali di inizio e fine di quel sottotitolo sullo schermo.

Se nel fotogramma corrente non c'è alcun sottotitolo, compare «Nessun testo di sottotitolo qui».

Questa modalità riconosce **solo la riga che ti serve, quando ti serve**, quindi non c'è attesa iniziale; lo svantaggio è che puoi cercare solo in pausa e le funzioni che dipendono da una linea temporale di testo completa, come l'elenco dei sottotitoli e la pausa automatica, non sono disponibili.

## Opzione 2: converti l'intera traccia in testo e cerca durante la riproduzione

Per avere esattamente la stessa esperienza di un sottotitolo di testo (toccare le parole durante la riproduzione, passare da una riga all'altra nell'elenco dei sottotitoli, pausa automatica dopo ogni riga), converti la traccia una volta:

1. Nel menu dei sottotitoli, sotto la traccia di sottotitoli in immagine, trovi **Converti in sottotitoli di testo (OCR)** («Riconosci l'intera traccia una volta, poi tocca le parole per cercarle durante la riproduzione»);
2. Una finestra spiega che ogni riga della traccia verrà riconosciuta con le tue impostazioni OCR (condivise con l'OCR dei manga) e che i file grandi richiedono tempo per essere letti. Tocca **Avvia**; per cambiare prima il motore di riconoscimento, tocca **Impostazioni OCR**;
3. In alto a sinistra compare una scheda di avanzamento: prima «Preparazione del motore OCR…», poi riconosce mentre legge la traccia dei sottotitoli («Lettura x% · n battute pronte, in riproduzione»), quindi «Riconoscimento x/y». **Le righe vicine al punto di riproduzione vengono riconosciute per prime** e ogni riga riconosciuta diventa subito un sottotitolo toccabile, così puoi iniziare a cercare prima che l'intera traccia sia finita;
4. La scheda di avanzamento può essere **ridotta** a una piccola icona con un anello di avanzamento per non coprire l'immagine; tocca annulla se vuoi interrompere;
5. Al termine, il risultato viene collegato e selezionato come sottotitolo esterno di testo. Da quel momento è un normale sottotitolo esterno: tocca le parole per cercarle e usa l'[elenco dei sottotitoli](/faq/video-shortcuts.it), la pausa automatica, la regolazione dei tempi e i sottotitoli secondari.

Il riconoscimento è veloce: ogni immagine di sottotitolo è già una riga di testo ritagliata, quindi Fushi la riconosce come «una riga di testo» invece di trattarla come un'intera pagina di manga, esegue più sessioni di riconoscimento in parallelo e riconosce una sola volta ogni immagine di sottotitolo distinta. Leggere la traccia dei sottotitoli significa scorrere una volta l'intero file video, quindi con file grandi, dischi lenti o un NAS questo passaggio richiede un po' di tempo.

## Precisione e motori di riconoscimento

Le impostazioni OCR sono condivise con l'OCR dei manga (**Impostazioni → Modelli → OCR**, oppure tocca **Impostazioni OCR** sulla scheda di avanzamento o nella finestra di avvio per andarci direttamente). Opzioni:

- **Automatico (non carica mai su Lens)**: preferisce un motore offline che hai già configurato;
- **ONNX locale**: completamente offline; il modello scelto viene scaricato al primo utilizzo e velocità e precisione dipendono dal modello e dall'hardware;
- **OCR del dispositivo**: il riconoscimento del testo integrato nel sistema, senza download, completamente offline e senza caricare nulla;
- **Google Lens**: richiede una connessione e carica l'immagine su Google, senza download di modelli;
- Con l'[interconnessione di Fushi](/faq/interconnect.it) puoi anche affidare il lavoro a un server di interconnessione associato.

I sottotitoli sono stampati e ben impaginati, quindi di solito sono più facili da leggere dei fumetti dei manga; ma lettere stilizzate con contorni e ombre marcati, sottotitoli con effetti e sottotitoli sovrapposti a sfondi complessi possono produrre caratteri errati, e i sottotitoli con molto furigana meritano un controllo più attento. Puoi anche attivare il **riconoscimento con IA** (sempre nelle impostazioni OCR, disattivato per impostazione predefinita): dopo il riconoscimento locale, i caratteri di cui non era sicuro (o tutti) vengono inviati al modello di visione assegnato in «Impostazioni › IA» per una nuova lettura. La nuova lettura non ritarda mai il risultato locale: il testo locale appare per primo e la nuova lettura lo sostituisce quando arriva. In questo caso le immagini ritagliate dei sottotitoli vengono caricate sul fornitore che hai assegnato, che ne addebita il costo; se non è assegnato alcun fornitore, non viene inviato nulla.

Prima di creare una scheda, controlla che la riga riconosciuta corrisponda all'immagine; correggi i caratteri errati nell'editor di schede prima di salvare.

## Riproduzione remota, oscuramento dei sottotitoli e altri dettagli

- **Formati supportati**: tutti e tre i formati di sottotitoli in immagine (PGS, VobSub e DVB) funzionano sia per la ricerca in pausa sia per la conversione dell'intera traccia.
- **Funziona anche la riproduzione remota**: quando guardi un video su un altro dispositivo tramite l'interconnessione di Fushi, quell'host estrae l'intera traccia dei sottotitoli e te la rimanda, così il telefono non deve leggere tutto il film; quando riproduci da un [server multimediale](/faq/media-servers.it) o da un indirizzo di rete, la traccia viene estratta dal flusso. Ogni riga ha orari reali di inizio e fine, quindi le schede portano comunque l'audio della frase. Gli host di interconnessione molto vecchi non possono inviare tracce intere; in tal caso la conversione dell'intera traccia segnala un errore, mentre la ricerca in pausa continua a funzionare con i tempi registrati durante la riproduzione.
- **Oscuramento dei sottotitoli**: l'opzione «Oscura sottotitoli» per l'allenamento all'ascolto (sfocatura / nascondi) sfoca i sottotitoli in immagine esattamente dove si trova l'immagine del sottotitolo, anziché sfocare tutta la parte bassa dell'immagine; vedi [usare i sottotitoli secondari come ponte](/faq/secondary-subtitle.it).
- **Il riconoscimento gira sulla CPU**: nei test l'accelerazione GPU non ha portato alcun vantaggio con immagini di sottotitoli la cui larghezza varia da riga a riga, quindi l'OCR dei sottotitoli gira deliberatamente sulla CPU; la riga «Motore: …» sulla scheda di avanzamento mostra il motore effettivamente in uso.
- **Le conversioni precedenti hanno righe duplicate**: le prime versioni della conversione dell'intera traccia potevano ripetere più volte la stessa riga mescolata a frammenti di furigana. Ora è risolto, ma un vecchio sottotitolo convertito conserva il vecchio risultato: basta eseguire di nuovo «Converti in sottotitoli di testo».

## Se esiste un sottotitolo di testo, preferiscilo

Per quanto accurato, l'OCR resta comunque un riconoscimento. Se riesci a trovare un sottotitolo di testo in giapponese per la stessa opera (la maggior parte degli anime ne ha uno su Jimaku), usarlo è più semplice; vedi [come trovare sottotitoli giapponesi per gli anime](/faq/subtitle-download.it).

Se non hai ancora Fushi, scaricalo dalla [pagina di download](/it/download).
