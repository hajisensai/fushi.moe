---
title: "Come importo manga locali (CBZ / ZIP / PDF / cartelle di immagini) in Fushi, cerco parole e creo schede?"
description: "Nella pagina Importa della libreria manga usa «Importa manga» o «Importa cartella»: sono supportati CBZ / ZIP / PDF / .mokuro / cartelle di immagini, mentre CBR / RAR / CB7 richiedono 7-Zip. Dopo l'importazione, l'OCR manga sul dispositivo legge i fumetti, così puoi toccare il testo per cercarlo e creare schede con la frase e l'immagine della pagina (per impostazione predefinita nel ripasso di Fushi, oppure in Anki)."
category: "Manga"
order: 71
date: 2026-11-30
lang: it
---

Il manga è uno dei materiali con cui è più facile non mollare lo studio del giapponese: le immagini aiutano a intuire il significato, i dialoghi sono brevi e colloquiali e il vocabolario cresce in modo evidente già con un solo volume. Il problema è che le pagine dei manga sono immagini, quindi non puoi selezionare il testo. La risposta di Fushi è eseguire prima l'**OCR manga**: riconosce il testo nei fumetti e sovrappone alla pagina un livello di testo invisibile, dopodiché puoi toccare le parole e creare schede proprio come in un e-book. Questo articolo riguarda i file manga che hai già: come importarli, riconoscerli e creare schede da essi. Per i manga che segui online, vedi [Come leggo i manga online e li passo all'OCR per creare schede?](/faq/manga-online.it).

L'importazione e la lettura locali funzionano su tutte le piattaforme, iOS compreso (per le regole dell'App Store alla versione iOS mancano soltanto le fonti manga online).

## Quali formati manga supporta Fushi?

Un «volume» nella libreria manga può essere uno dei seguenti; Fushi decide in base al contenuto del file, non solo all'estensione:

- **Cartella di immagini**: una cartella con le pagine di un volume, in JPG / JPEG / PNG / WebP / GIF / BMP.
- **CBZ / ZIP**: immagini delle pagine in un archivio. `.zip` è anche l'estensione dei dizionari Yomitan, quindi Fushi apre l'archivio per verificare che contenga davvero immagini di pagine prima di importarlo come manga.
- **CBR / RAR / CB7**: per estrarli serve 7-Zip. Il programma di installazione per Windows lo include; su macOS / Linux `7z` o `7za` deve essere installato e presente nel PATH. Se non si importano sul telefono, convertili prima in CBZ o estraili in una cartella di immagini da un computer.
- **PDF**: i manga scansionati spesso arrivano come un unico PDF; la libreria manga lo converte pagina per pagina in immagini. Nota che lo stesso PDF importato dallo scaffale diventa un libro PDF nel lettore PDF; per leggerlo come manga, importalo dalla libreria manga.
- **EPUB (scansionato)**: anche un EPUB che contiene solo immagini di pagine può essere importato come manga; un EPUB normale con testo vero va nello scaffale, vedi [il lettore di e-book](/faq/epub-reader.it).
- **.mokuro**: il file dei risultati OCR prodotto dallo strumento mokuro. Importalo insieme alle sue immagini di pagina e il testo è già presente, senza bisogno di riconoscimento; vedi [Che cos'è mokuro?](/faq/mokuro.it).

Se importi per errore un archivio manga dallo scaffale, Fushi mostra «Questo sembra manga»; premi **Importa come manga** per passare al flusso manga. Su Android puoi anche usare «Apri con» Fushi o «Condividere» un CBZ / CBR / CB7 con Fushi da un file manager o da un'altra app per importarlo direttamente.

## Come importare: un volume, un gruppo o una cartella che Fushi continua a scansionare

Vai su **Manga** nella barra inferiore → la scheda **Importa** in alto. Ci sono tre pulsanti:

1. **Importa manga**: apre la finestra di importazione, dove puoi «Scegli file manga» o «Scegli cartella manga», oppure trascinare i file sulla finestra (desktop). Per un singolo volume puoi inserire un titolo; se lo lasci vuoto si usa il nome del file.
2. **Importa cartella**: dopo aver scelto una cartella ti viene chiesto cosa farne: **Aggiungi come fonte libreria** (continuare a scansionare questa cartella in cerca di nuovi manga, adatto a una cartella a cui aggiungi volumi di continuo) oppure **Importa solo una volta**.
3. **Rete**: aggiunge come fonte una libreria remota SFTP / FTP / WebDAV, per i manga conservati su un NAS.

Regola per l'importazione in blocco: se la cartella scelta non contiene direttamente immagini di pagine ma contiene direttamente un insieme di file di volumi interi (CBZ / ZIP / EPUB / .mokuro e così via), Fushi ti avvisa di aver trovato N file di volumi e importa ciascuno come libro a sé, con il nome del file come titolo, e riporta quanti sono riusciti, quanti sono stati saltati e quanti sono falliti. Una cartella che contiene sia immagini di pagine sia file di volumi viene trattata come cartella di immagini.

## Riconoscere durante l'importazione: la procedura guidata di importazione OCR

In fondo alla finestra di importazione c'è il pulsante **Importazione manga OCR** che apre la procedura guidata OCR: scegli una cartella di immagini, inserisci facoltativamente un titolo e poi scegli:

- **Esegui OCR**: riconoscere prima l'intero volume e poi aggiungerlo alla libreria, con l'avanzamento mostrato come «Pagina x / y»;
- **Importa senza OCR**: aggiungerlo subito e riconoscerlo più tardi nel lettore.

La procedura guidata ha un pulsante **Impostazioni OCR** che porta direttamente alle impostazioni del motore, così un modello appena scaricato è selezionabile quando torni. Se la cartella contiene già un file `.mokuro`, la procedura ti dice di usare l'importazione normale; eseguirla su un libro già presente nella libreria si chiama «Riconosci il testo del volume» e, se tutte le pagine hanno già dati OCR, ti avvisa che non serve rieseguirla (rieseguirla sovrascrive i dati).

## Riconoscere il testo e toccare per cercare

Il riconoscimento locale richiede un modello la prima volta: **Impostazioni → Manga → OCR manga** (la stessa pagina di **Impostazioni → Modelli → OCR**), scegli un «Modello OCR locale» e premi **Scarica modelli**; se il download nell'app non va a buon fine, usa **Importa modello locale** per portare file scaricati da te (o uno zip che li contiene). Come scegliere modelli e motori è spiegato in [L'OCR manga sbaglia il testo: cosa posso fare?](/faq/manga-ocr-tips.it). Il «Motore OCR predefinito» di fabbrica è il modello locale: completamente offline, nulla viene caricato; puoi anche passare a «OCR del dispositivo» o a Google Lens, che richiede una connessione di rete e carica le immagini delle pagine su Google (chiede il tuo consenso prima di riconoscere). Il riconoscimento di interi volumi viene messo in coda in background; **Attività OCR** nella barra superiore dello scaffale manga mostra l'avanzamento e permette di mettere in pausa o riprendere.

Ci sono due modi per avviare il riconoscimento, in **Impostazioni del lettore → OCR** nel lettore, alla voce «Attivazione OCR»:

- **All'apertura**: aprendo un volume parte in background il riconoscimento dell'intero volume dalla pagina corrente, con l'avanzamento in alto a destra;
- **Manuale**: la barra degli strumenti ottiene un pulsante **Riconosci questo volume** per quando lo vuoi.

I risultati vengono riscritti nei dati del manga (nello stesso formato usato da mokuro), quindi alla prossima apertura non c'è nulla da rieseguire. Una volta riconosciuto:

- **tocca il testo in un fumetto** per aprire il dizionario, come in un e-book;
- su desktop, tieni premuto **Maiusc** (Shift) mentre muovi il mouse per cercare al passaggio; con «Cerca il testo OCR al passaggio del mouse» attivo, Maiusc non serve;
- attiva «Mostra le aree di testo riconosciute» per vedere il contorno di ogni riquadro di testo, utile per distinguere «non riconosciuto» da «tocco mancato».

## Creare schede: cosa c'è sulla scheda?

Premi il più nel popup di ricerca per creare una scheda. Usa le stesse impostazioni di creazione schede di ogni altro tipo di contenuto: per impostazione predefinita le schede vanno nel [ripasso di Fushi](/faq/srs.it); se preferisci continuare con Anki, imposta **Impostazioni → Creazione schede → Destinazione del mining** su Anki (se Anki non è ancora collegato, leggi [Come collego Anki?](/faq/anki.it)). Per una guida da zero, vedi [la tua prima scheda](/faq/first-card.it):

- **Frase**: l'intera frase ricostruita dalla geometria OCR: il fumetto che hai toccato, non solo la singola parola;
- **Immagine**: la pagina in cui si trova davvero il testo toccato. Con due pagine mostrate affiancate, prende la pagina su cui si trova il testo, non semplicemente la prima delle due;
- parola, lettura, definizioni e gli altri campi arrivano dal dizionario come al solito.

Il manga non ha una traccia vocale, quindi di solito sulla scheda non c'è l'audio della frase (tranne per i volumi trasformati in [manga con voce](/faq/voiced-manga.it), dove le battute hanno una voce); la pronuncia della parola stessa si può comunque aggiungere come al solito, vedi [audio delle parole](/faq/word-audio.it).

## Leggere più comodamente: vignetta per vignetta, zoom dei fumetti, upscaling, lettura ad alta voce

I volumi riconosciuti offrono questi aiuti alla lettura nel lettore (dalla 3.4.0):

- **Leggi vignetta per vignetta**: scorri la pagina un fumetto alla volta con il resto oscurato (l'intensità dell'oscuramento è regolabile); insieme alla **Striscia del testo dei fumetti**, che dispone come testo le righe riconosciute della pagina, i caratteri piccoli o scritti a mano diventano facili da leggere e toccare. Con la **Navigazione per vignette con IA** attiva, le vignette rilevate vengono messe a fuoco una per una prima di girare pagina.
- **Ingrandisci i fumetti sul posto**: fermati su un fumetto (su desktop, tieni premuto Ctrl o attendi, a scelta) per ingrandire solo quel fumetto, senza fare zoom sull'intera pagina.
- **Upscaling con IA per pagine a bassa risoluzione**: le scansioni a bassa risoluzione vengono ingrandite sul tuo dispositivo, con una modalità leggera e veloce e una modalità ad alta qualità che richiede una GPU Windows.
- **Lettura ad alta voce**: «Leggi ad alta voce» nella barra degli strumenti pronuncia le righe riconosciute una a una con la sintesi vocale, con controlli per riga precedente / successiva.

## Impostazioni del lettore e problemi comuni

Le impostazioni del lettore sono divise nelle pagine «Modalità / Filtri / OCR». Quelle più usate: **Direzione di lettura** (scegli «Da destra a sinistra» per i manga giapponesi), **Modalità di lettura** (Doppia pagina / Webtoon / Verticale e così via), **Scostamento delle doppie pagine** (se le coppie di pagine sono sbagliate, passa a «Copertina da sola» o «Abbina dalla pagina 1»), **Pagine larghe da sole**, **Ritaglia i bordi**, **Dividi le pagine larghe**, oltre a filtri come luminosità, contrasto, Inverti i colori e Scala di grigi. Le impostazioni possono essere globali o valere solo per il titolo corrente.

- **Nessuna pagina dopo l'importazione**: controlla che le immagini siano in uno dei formati elencati sopra; anche scegliere il livello sbagliato (una cartella madre piena di sottocartelle) causa questo problema: scegli la cartella del volume specifico oppure usa l'importazione in blocco.
- **CBR / RAR non si importa**: installa 7-Zip su desktop (Windows lo ha già), converti in CBZ sul telefono.
- **Nessuna immagine di pagina scegliendo un .mokuro su iOS**: scegliendo un singolo file .mokuro su iOS non è possibile portare con sé le immagini di pagina accanto ad esso. Scegli l'intera cartella del volume (il .mokuro con la sua cartella di immagini di pagina) oppure impacchetta il volume in un .zip / .cbz e importa quello.
- **Toccando non succede nulla**: assicurati prima che la pagina sia stata riconosciuta («Mostra le aree di testo riconosciute» mostra dei riquadri). Se non ci sono riquadri, non è stata riconosciuta o il motore non è configurato; se dice che non c'è alcun motore OCR disponibile, scarica un modello o cambia motore nelle impostazioni OCR manga.

Se non hai ancora Fushi, vai alla [pagina di download](/it/download); per altri modi di imparare, vedi [immersione](/it/immersion).
