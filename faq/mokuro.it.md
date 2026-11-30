---
title: "Che cos'è mokuro e come legge Fushi i manga in formato .mokuro?"
description: "mokuro è uno strumento OCR open source per i manga giapponesi che produce file .mokuro con le caselle di testo e il loro contenuto. Fushi importa direttamente i .mokuro insieme alle immagini delle pagine per la ricerca con un tocco e la creazione di schede Anki, e salva nello stesso formato i risultati del proprio OCR per manga; su desktop può richiamare il mokuro che hai installato e, fuori da iOS, un catalogo Mokuro integrato offre volumi che includono già l'OCR."
category: "Manga"
order: 72
date: 2026-10-12
lang: it
---

Se hai mai cercato in una community di studio del giapponese «come faccio a cercare le parole nei manga», probabilmente hai sentito parlare di mokuro. Questo articolo spiega che cos'è, che cosa contiene un file `.mokuro` e le tre cose legate a mokuro in Fushi: importare file `.mokuro` esistenti, richiamare il tuo strumento a riga di comando mokuro e sfogliare il catalogo Mokuro integrato.

## Che cos'è mokuro?

[mokuro](https://github.com/kha-white/mokuro) è uno strumento a riga di comando open source: gli dai una cartella di immagini di pagine di manga e, sul tuo computer, rileva i balloon pagina per pagina, riconosce il giapponese al loro interno e scrive i risultati. Aprendoli nel lettore che lo accompagna in un browser, puoi selezionare il testo sulle pagine del manga e cercarlo con un dizionario da browser come Yomitan.

Quello che fa è eliminare la barriera «il manga è solo un'immagine, non si può selezionare il testo». Il prezzo è installare un ambiente Python e dei modelli su un computer, eseguire il riconoscimento su ogni volume intero e avere riconoscimento, ricerca e creazione delle schede distribuiti su strumenti separati.

Le versioni più recenti di mokuro (dalla v0.2 in poi) scrivono i risultati di un volume in un unico file `.mokuro`, che è sostanzialmente JSON: la dimensione di ogni pagina, la posizione di ogni casella di testo, se è verticale e il testo di ogni riga nella casella. Le immagini delle pagine non sono al suo interno: di solito si trovano in una cartella con lo stesso nome del file `.mokuro`, e solo i due insieme formano un volume completo.

## Come legge Fushi i .mokuro?

Il lettore di manga di Fushi usa internamente il formato dati di mokuro: sia che il testo sia stato riconosciuto da mokuro sia dall'OCR per manga di Fushi, i risultati finiscono nella stessa struttura, e il lettore la usa per sovrapporre alla pagina un livello di testo invisibile: **tocca il testo per cercarlo**, tocca il più per creare una scheda (la scheda contiene l'intera frase di quel balloon e l'immagine della pagina; vedi [Importare manga locali](/faq/manga-local.it)).

Per importare un volume mokuro esistente: barra in basso **Manga** → **Importa** → **Importa manga**, poi una di queste opzioni:

- **Scegliere il file `.mokuro`**: Fushi cerca le immagini delle pagine accanto ad esso usando i percorsi registrati nel `.mokuro`.
- **Scegliere la cartella che contiene il `.mokuro` e la sua cartella di immagini delle pagine**: quando la cartella contiene esattamente un `.mokuro`, viene importata come quel volume con il suo OCR; non verrà scambiata per una semplice cartella di immagini e il testo non andrà perso.
- **Scegliere una cartella con più volumi**: quando contiene direttamente più file `.mokuro`, viene importata in blocco, un libro per volume, ciascuno con il proprio OCR.
- **CBZ / ZIP più un `.mokuro` con lo stesso nome**: viene riconosciuto anche un `book.cbz` con accanto un `book.mokuro`.

**Una nota per iOS**: su iOS, scegliere un singolo file `.mokuro` non permette di portare con sé le immagini delle pagine accanto ad esso (il sistema concede l'accesso solo a quel file). Scegli l'intera cartella del volume (il .mokuro e la sua cartella di immagini delle pagine) oppure comprimi il volume in un .zip / .cbz e importa quello.

Quando le immagini delle pagine non corrispondono, Fushi non importa in silenzio un volume senza testo o con pagine mancanti; segnala esattamente quale pagina non ha un'immagine, così puoi controllare la struttura delle cartelle. Se dopo l'importazione avvii il riconoscimento su un volume del genere, la procedura guidata OCR ti ricorda che ogni pagina ha già dati OCR e non serve rieseguirlo (rieseguirlo sovrascrive i dati esistenti).

## Per ottenere il testo non serve mokuro: l'OCR per manga integrato di Fushi

Molti pensano che il manga debba essere elaborato con mokuro prima che Fushi possa leggerlo. Non è così. Fushi ha il proprio **OCR per manga**: scarica un modello locale in **Impostazioni → OCR manga** e qualsiasi CBZ / ZIP / PDF / cartella di immagini importata può essere riconosciuta direttamente nel lettore, con i risultati salvati nel formato mokuro, così la volta successiva non serve rieseguire nulla. Il riconoscimento viene eseguito sul dispositivo, il modello locale predefinito funziona su tutte e cinque le piattaforme e, se un telefono è troppo lento, puoi affidare il riconoscimento a un server Fushi Interconnect associato (vedi [Fushi Interconnect](/faq/interconnect.it)). Le differenze tra i motori e come regolarli sono in [L'OCR per manga sbaglia il testo: cosa posso fare?](/faq/manga-ocr-tips.it).

Quindi, all'interno di Fushi, mokuro è più un «motore esterno opzionale» e una «fonte di dati già pronti»: una libreria di manga elaborata in passato con mokuro può essere portata così com'è e continuare a funzionare.

Come scegliere tra i due:

- **Leggi solo su telefono o tablet**: il riconoscimento integrato di Fushi basta: nessun computer necessario, e non serve nemmeno finire prima un intero volume: «All'apertura» avvia il riconoscimento dalla pagina che stai guardando, così il testo compare mentre leggi.
- **Hai già un'intera libreria elaborata con mokuro**: importa direttamente i file `.mokuro`; centinaia di volumi non hanno bisogno di essere riconosciuti di nuovo.
- **Preferisci un particolare riconoscitore**: su desktop puoi passare dai modelli integrati a mokuro esterno per confrontarli; riconoscere di nuovo un volume ne sostituisce i risultati con quelli del nuovo motore.
- **Non vuoi riconoscere continuamente**: qualunque motore usi, i risultati vengono salvati nei dati propri di quel manga (nel formato mokuro), che da quel momento si apre con il testo e viene rieseguito solo quando scegli «Riesegui l’OCR di questo volume…».

## Richiamare da Fushi il tuo mokuro installato (solo desktop)

Se hai già mokuro installato sul computer e ti piacciono i suoi risultati, Fushi può richiamarlo direttamente:

1. In **Impostazioni → OCR manga**, nel gruppo «Strumenti esterni», compila **Percorso CLI mokuro esterno**; lascialo vuoto per il rilevamento automatico (prima la variabile d'ambiente `FUSHI_MOKURO`, poi `mokuro` nel tuo PATH).
2. Premi **Rileva**: se compare «Rilevato: `<version>`», è stato trovato.
3. Imposta **Motore OCR predefinito** su **mokuro esterno** («Chiama una riga di comando mokuro installata dall'utente. Solo desktop.»).

Da quel momento, quando usi la procedura guidata di importazione OCR o «Riconosci questo volume» del lettore, Fushi esegue mokuro sulla cartella di immagini e importa il `.mokuro` risultante. I guasti più comuni hanno ciascuno un messaggio chiaro: eseguibile mokuro non trovato, mokuro non ha prodotto output per molto tempo ed è stato fermato, mokuro è terminato con un codice diverso da zero, mokuro ha finito ma non è stato trovato alcun output .mokuro; controlla quindi il percorso e se mokuro stesso funziona dalla riga di comando.

## Il catalogo Mokuro integrato: scarica volumi che hanno già l'OCR

Tra le fonti di manga c'è un **Catalogo Mokuro integrato** (per impostazione predefinita il catalogo di mokuro.moe), con manga preparati dalla community che includono già i dati OCR `.mokuro`:

1. **Sfoglia → Fonti** (la scheda «Fonti» della libreria manga funziona allo stesso modo), scegli «Manga» e apri il **Catalogo Mokuro integrato**.
2. Trova un titolo con «Cerca serie», spunta i volumi che vuoi e premi **Scarica selezionati**.
3. Ogni volume passa per tre fasi (download dei dati OCR, download dell'archivio del volume, decompressione); gli archivi grandi riprendono dopo le interruzioni e i guasti temporanei del server vengono ritentati automaticamente. L'avanzamento si trova in «Download catalogo manga» nella coda dei download, e i volumi completati compaiono come «Importato».

Una volta scaricato, leggi e tocca subito, senza alcun passaggio di riconoscimento. Questa voce si trova nella stessa lista delle fonti manga fornite dalle estensioni; disattiva l'interruttore alla sua sinistra e sparisce da Sfoglia. L'indirizzo del sito del catalogo si può cambiare in **Impostazioni → Manga**, nel gruppo «Catalogo online» («URL catalogo online»; vuoto significa il sito predefinito).

**Limiti di piattaforma**: il catalogo Mokuro integrato conta come fonte manga online, quindi **la versione iOS non lo ha, per le regole dell'App Store** (come le fonti delle estensioni Mihon); è disponibile su Android, Windows, macOS e Linux. Gli utenti iOS possono comunque preparare su un computer file `.mokuro` con le immagini delle pagine, comprimerli come CBZ / ZIP e importarli su un iPhone / iPad; vedi [Cosa manca nella versione iOS?](/faq/ios-limits.it).

Per altre fonti di manga online, vedi [Cosa sono le estensioni Mihon / Aniyomi?](/faq/mihon.it) e [leggere manga online](/faq/manga-online.it).
