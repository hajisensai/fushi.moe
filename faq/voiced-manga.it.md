---
title: "Cos'è il manga con voci? Come trasformo un volume di manga in una versione audio multivoce in Fushi e lo ascolto mentre leggo?"
description: "Il manga con voci è una novità di Fushi 3.4: tieni premuto un volume di manga locale sullo scaffale e apri il «Banco di lavoro manga audio». Esegue l'OCR sui dialoghi, fa leggere le pagine all'IA per indicare chi pronuncia ogni battuta, ti permette di assegnare una voce TTS a ogni personaggio e genera l'intero volume, che puoi poi rivedere e rifare battuta per battuta. Le battute possono anche riutilizzare un audiolibro della stessa opera o essere ricavate da un drama CD o dalla traccia audio di un anime. Poi tocca «Leggi ad alta voce» nel lettore manga per ascoltare mentre leggi, e le schede che crei contengono la battuta con la voce. Funziona su tutte e cinque le piattaforme; l'etichettatura con IA richiede un tuo provider di IA con un modello che accetti immagini."
category: "Manga"
order: 74
date: 2026-11-30
lang: it
---

Il manga con voci trasforma un volume di manga in una **versione audio**. La riproduzione procede pagina per pagina ed evidenzia ogni nuvoletta mentre viene letta. Personaggi diversi ricevono voci diverse, e le pagine senza dialoghi restano un momento a schermo così puoi guardare il disegno. Una volta creato, puoi ascoltarlo mentre leggi. Le parole nelle battute si possono ancora cercare toccandole e trasformare in schede, e la scheda contiene l'audio della voce di quella battuta.

È una novità della 3.4. Per aprirlo, vai sullo scaffale e **tieni premuto (o fai clic destro su) un volume di manga → «Banco di lavoro manga audio»**. Su desktop, anche la vista rapida nella barra laterale del manga mostra un pulsante «Aggiungi audio» per i volumi che non hanno ancora l'audio, e apre lo stesso banco di lavoro.

## Cosa serve prima

| Cosa | Note |
|---|---|
| **Un volume di manga locale** | Funzionano solo i **volumi locali** (vedi [importare manga locali](/faq/manga-local.it)). I capitoli online non scaricati non possono essere doppiati. |
| **Il testo dei dialoghi (OCR)** | Il primo passo del banco di lavoro esegue l'OCR sull'intero volume e salta le pagine già elaborate. Se il riconoscimento è scarso, vedi [quando l'OCR del manga sbaglia a leggere](/faq/manga-ocr-tips.it). |
| **Un provider di IA** (solo per il percorso «Etichettatura IA + sintesi») | Configura un provider in **Impostazioni → IA** e assegnalo alla funzione «Regia audio manga». Il modello deve accettare immagini. Quando etichetta un volume, Fushi invia a quel provider ogni pagina che contiene testo come JPEG ridimensionato, insieme al testo dell'OCR, e il provider ti addebita le sue tariffe. Fushi chiede il tuo consenso la prima volta e mostra un numero approssimativo di richieste prima di ogni esecuzione. Se rifiuti, non viene caricato nulla. |
| **Voci TTS** (solo per la sintesi) | Sono le stesse voci usate dalla lettura ad alta voce degli audiolibri: la voce di sistema, servizi online come Microsoft Edge e servizi in esecuzione sul tuo computer o sulla tua rete locale come VOICEVOX, GPT-SoVITS o Irodori-TTS. Su computer, Fushi può anche installare Irodori-TTS per te in un solo passaggio (Windows a 64 bit, Mac con Apple silicon o Linux a 64 bit). Come si differenziano i motori e come installarli: [voci di lettura e motori TTS locali](/faq/tts-voices.it). |

Il banco di lavoro in sé funziona su Windows, macOS, Linux, Android e iOS. Le voci utilizzabili dipendono dalla piattaforma. Irodori-TTS locale è solo per desktop, quindi i telefoni di solito si affidano alla voce di sistema, alle voci online o a un servizio in esecuzione su un altro computer della rete locale.

## Tre modi per dare una voce a un volume

Puoi scegliere un percorso diverso per ogni opera:

1. **Etichettatura IA + sintesi**: il percorso generale, descritto nel dettaglio nella sezione successiva.
2. **Riutilizzare un audiolibro**: se l'audiolibro del romanzo originale è nella tua libreria e allineato, aggiungilo in «Fonte audiolibro» → «Aggiungi audiolibro». Fushi cerca ogni battuta del manga nel romanzo e usa quel tratto della registrazione per ogni battuta trovata. Il «Criterio della fonte audio» ha tre impostazioni: **Prima l'audiolibro** (usa la registrazione dove la trova e sintetizza il resto), **Solo audiolibro** (le battute non trovate restano mute) e **Solo sintesi**. Con il motore Irodori locale installato, le battute sintetizzate usano la voce del narratore dell'audiolibro. Questo percorso richiede anche un copione di interpretazione, quindi etichetta prima il volume.
3. **Traccia audio di drama / anime**: in «Traccia audio drama / anime», aggiungi tracce di drama CD o video di anime in ordine di riproduzione e tocca «Trascrivi e abbina». Fushi trascrive il parlato sul tuo dispositivo e lo abbina al volume pagina per pagina, così le pagine girano da sole durante la riproduzione. Le parti che non corrispondono vengono comunque riprodotte, solo senza evidenziazione. Questo percorso richiede il modello di riconoscimento vocale sul dispositivo (scaricato nelle Impostazioni la prima volta) e FFmpeg, ma **nessun provider di IA**.

«Importa audio manga», nel banco di lavoro e nel menu della scheda del libro, registra un manifest audio già completato che hai a disposizione.

## Etichettatura IA + sintesi, passo per passo

Il banco di lavoro mostra quattro passi, in una barra laterale sugli schermi larghi o in alto su quelli stretti, ciascuno con il suo avanzamento attuale:

1. **Riconosci le battute**: OCR dell'intero volume. Continua in background se esci dalla pagina.
2. **Copione di interpretazione**: tocca «Annota questo volume». L'IA guarda le immagini delle pagine e indica per ogni battuta il **parlante**, il **tipo** (narrazione, pensiero, parlato, grido, borbottio, salta…), il **tono** e l'**ordine di lettura**. L'OCR spesso restituisce i blocchi di testo fuori ordine di lettura, e questo passo li rimette in ordine. Gli effetti sonori e le note a mano sono contrassegnati come da saltare. Per una serie di più volumi, «Annota l'intera serie» riporta i personaggi da un volume all'altro. Poi usa «Rivedi le battute della pagina», che elenca per prime le battute con parlante «sconosciuto» e quelle che l'IA ha contrassegnato con «Bassa affidabilità»; correggi i parlanti confrontandoti con la pagina originale. **Le battute che modifichi vengono mantenute quando il volume viene annotato di nuovo.**
3. **Personaggi e voci**: tocca «Assegna voci» e scegli una voce per ogni personaggio, narrazione compresa. Per impostazione predefinita le scelte vengono salvate per l'**intera serie**, quindi i volumi successivi le recepiscono automaticamente. Attiva «Solo questo volume» per cambiare solo il volume corrente.
4. **Anteprima ed esportazione**: tocca «Genera questo volume» per sintetizzare tutto, oppure «Elabora l'intera serie». Poi riproduci le battute una per una nello studio.

### Rivedere e rifare le singole battute

- **Una battuta suona male**: apri «Modifica la voce di questa battuta» per cambiare parlante, tipo, tono e intensità. Puoi anche scrivere una «Nota di interpretazione» (ad esempio 「おずおずと」), che le voci in grado di seguire istruzioni metteranno in scena, oppure usare «Scrivi cosa leggere» per correggere un errore di battitura dell'OCR. Viene rigenerata solo quella battuta, non l'intero volume.
- **Vuoi un'altra versione**: «Nuovo seed» genera una versione nuova, che puoi poi «Mantieni» oppure «Ripristina».
- **Le battute la cui sintesi non è riuscita** sono elencate in «Battute non doppiate» e per ora sono mute nell'audio finito. Usa «Riprova con un'altra voce» (che scorre in ordine le tue «Voci di riserva»), «Scegli una voce» oppure «Digita il testo».

L'emozione viene usata anche durante la sintesi. Le voci con controllo dell'emozione la usano direttamente, mentre le altre la esprimono modificando velocità, tono e volume.

## Ascoltare e creare schede

- Quando l'audio è pronto, apri il volume e tocca «**Leggi ad alta voce**» nella barra degli strumenti del lettore. Riproduce l'audio completo partendo dalla pagina in cui ti trovi. La barra di riproduzione ha un cursore di scorrimento e un interruttore «Segui le pagine»: disattivalo per girare le pagine da solo senza che l'audio salti.
- L'audio completo usa lo stesso canale di riproduzione degli audiolibri, quindi continua a suonare in background.
- Cerca e crea schede come al solito durante la riproduzione. L'audio della frase della scheda proviene da quella battuta con la voce, quando disponibile.

Senza audio completo, «Leggi ad alta voce» funziona come prima: sintesi a voce singola al volo, senza bisogno del banco di lavoro.

## Passare a un altro dispositivo: pacchetti audio manga

«Esporta pacchetto audio manga» nel banco di lavoro raggruppa in un unico file le immagini delle pagine, l'OCR, il copione di interpretazione, l'audio completo e il cast della serie. Esegui «Importa pacchetto audio manga» su un altro dispositivo (dal banco di lavoro o dalla finestra di importazione dei manga) e si riproduce subito, senza nulla da rigenerare. Questi pacchetti servono solo a spostare l'audio tra **i tuoi dispositivi**.

## Situazioni comuni

- **«Assegna prima un provider di IA alla regia audio manga in Impostazioni › IA»**: alla funzione non è ancora assegnata nessuna IA. Vedi la tabella sopra.
- **«L'OCR è stato eseguito di nuovo; il copione va annotato ancora»**: il copione è ancorato ai blocchi di testo dell'OCR. Dopo aver rieseguito il riconoscimento, i numeri dei blocchi cambiano, quindi annota di nuovo e poi rigenera (le battute modificate a mano vengono mantenute).
- **La generazione è lenta**: la velocità dipende interamente dal motore TTS. Le voci online e di sistema sono rapide. Il modello grande di Irodori locale suona meglio ma richiede una GPU dedicata con molta VRAM, e un volume intero può richiedere ore. La generazione viene eseguita in una coda in background, quindi nel frattempo puoi fare altro.
- **Fushi non include voci dei personaggi**: tutte le voci provengono da motori TTS o pacchetti di voci che configuri tu.
