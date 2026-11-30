---
title: "Quali formati di libro può importare Fushi? Come porto EPUB, PDF e TXT nella mia libreria?"
description: "Si possono importare EPUB, PDF e testo semplice come TXT, HTML e Markdown (convertito automaticamente in EPUB). Puoi anche leggere direttamente del testo incollato, importare interi archivi 7z / zip / rar (compresi quelli cifrati e in più parti), creare un audiolibro solo con sottotitoli + audio, scansionare intere cartelle e migrare da un backup di Hoshi Reader. MOBI / AZW3 e gli e-book protetti da DRM non sono supportati."
category: "Libri"
order: 65
date: 2026-11-30
lang: it
---

Il primo passo per leggere light novel in Fushi e cercare le parole con un tocco è portare i libri nella tua libreria. Questo articolo spiega **cosa puoi importare, cosa no, quali punti d'ingresso usare** e fin dove arriva ogni formato una volta importato.

## Formati supportati

| Formato | Cosa diventa | Tocco per cercare | Note |
|---|---|---|---|
| **EPUB** | L'EPUB così com'è | Sì | Formato preferito: mantiene l'impaginazione originale, il furigana, l'indice e le illustrazioni |
| **PDF** | Un libro PDF, mostrato pagina per pagina | Sì, per i PDF con livello di testo | Avanzamento per numero di pagina, segnalibri supportati; i PDF scansionati non hanno testo — vedi sotto |
| **TXT, HTML / HTM / XHTML, Markdown (.md)**, più RST, Org, CSV, TSV, LOG, JSON, XML | Convertito automaticamente in EPUB | Sì | Solo testo, senza l'impaginazione originale |
| **Sottotitoli (SRT / VTT / ASS / SSA / LRC) + audio** | Un audiolibro ricostruito dal testo dei sottotitoli | Sì | Un'alternativa quando non hai il libro — vedi [Come uso gli audiolibri?](/faq/audiobook.it) |

**Non supportati**: i formati Kindle come MOBI, AZW3 e KFX, FB2, i documenti Word (DOCX) e qualsiasi file con **DRM** (protezione dalla copia). I formati Kindle vanno prima convertiti in EPUB con un altro strumento; Fushi non può aprire i libri protetti da DRM e non offre alcun modo per rimuovere il DRM — quando acquisti, preferisci i negozi che vendono EPUB senza DRM.

Quando lo stesso libro è disponibile in più formati, **scegli EPUB**: è l'unico formato che mantiene l'impaginazione verticale originale, il furigana e l'indice, permettendoti comunque di cambiare liberamente dimensione e tipo di carattere. Il PDF è adatto ai libri in cui l'impaginazione è il contenuto (libri di testo, libri pieni di grafici); il TXT è adatto agli archivi di web novel in testo semplice — il più sobrio da leggere, ma ricerche e creazione di schede funzionano allo stesso modo.

I manga non passano da qui: se in «Importa libro» scegli un file di manga come un archivio di immagini CBZ / ZIP o un file `.mokuro`, Fushi mostra «Questo sembra manga» e, dopo la tua conferma, lo passa all'importatore di manga.

## Punto d'ingresso 1: Importa libro (uno alla volta)

Nella barra in basso vai su **Libri → Importa** e tocca **Importa libro** (con la libreria vuota porta qui anche «Vai a importa»; il passaggio «Importa libri e audiolibri» dell'introduzione è la stessa finestra):

1. **Scegli EPUB**: scegli un file EPUB, PDF o di testo; il titolo viene compilato dal nome del file;
2. **Titolo del libro** e **Autore (opzionale)** si possono modificare;
3. Per usare un'altra copertina, **Scegli immagine di copertina**;
4. Se vuoi solo leggere, puoi importare subito. Per un audiolibro scegli anche **Scegli file sottotitoli** e **Scegli file audio**, e Fushi allinea i sottotitoli al testo.

Se nella libreria c'è già un libro con lo stesso nome, compare l'avviso «Libro duplicato»: «Sì, aggiungi suffisso» importa un'altra copia con un suffisso numerato, «No, annulla» salta questo libro. (Dalla 3.4.2, se i file del libro già nella libreria sono andati persi, reimportare il file originale lo riempie sul posto e mantiene progresso di lettura, statistiche e raccolte.)

**Interi archivi**: dalla 3.4.0 puoi scegliere un archivio 7z / zip / rar sotto «Scegli EPUB»; Fushi lo decomprime, importa in blocco tutti gli EPUB / PDF / TXT che contiene e chiude con un unico riepilogo (quanti importati, quanti già in libreria, quanti falliti). Gli archivi cifrati chiedono la password (puoi spuntare «Ricorda password»), e per quelli in più parti scegli la prima (`.001`) con le altre parti nella stessa cartella. Un archivio che risulta contenere solo immagini di pagine viene passato all'importazione manga. zip e 7z si decomprimono su tutte e cinque le piattaforme; rar richiede 7-Zip (incluso nell'installer per Windows; su macOS / Linux `7z` o `7za` devono essere nel PATH).

Su desktop (Windows, macOS, Linux) puoi anche **trascinare i file direttamente nella finestra della libreria**, e si apre la stessa finestra di importazione con il file già inserito. Anche i telefoni hanno scorciatoie:

- **Android**: in un file manager, nel browser, in un'app di chat o in qualsiasi altra app, usa «Apri con» Fushi o «Condividi» con Fushi su un EPUB / PDF / TXT (o un manga CBZ / CBR / CB7), e viene importato e aperto subito;
- **iOS**: metti i libri nell'app File sotto Su iPhone (o iPad) › Fushi › Books, poi in Fushi tocca «Importa dall'app File»; vedi [Come installo Fushi su iOS?](/faq/ios-limits.it).

## Nessun file: leggere testo incollato

Quando hai solo del testo (un articolo web, una chat, un testo di canzone), vai su **Libri → Importa → Incolla testo**: incolla o digita il testo, dagli un titolo e tocca «Leggi». Il testo viene salvato nella tua libreria come un libro con la posizione di lettura memorizzata, e ricerche e creazione di schede funzionano come in qualsiasi altro libro.

## Punto d'ingresso 2: Importa cartella (in blocco)

Per un'intera directory di libri usa **Libri → Importa → Importa cartella**, scegli la directory, poi una delle due opzioni:

- **Aggiungi come fonte libreria**: Fushi ricorda la directory e continua a scansionarla, così i nuovi libri che ci metti vengono aggiunti automaticamente;
- **Importa solo una volta**: scansiona e importa, senza conservare il percorso di scansione.

La scansione delle cartelle riconosce solo **EPUB e PDF** (importa TXT e altri file di testo uno alla volta con «Importa libro»). I file di sottotitoli e audio con lo stesso nome di un libro vengono abbinati a esso come materiale per l'audiolibro. Se elimini un libro dalla directory di una fonte libreria, alla scansione successiva Fushi lo rimuove dalla libreria (viene toccata solo la voce della libreria — nessuno dei tuoi file di origine viene mai eliminato); rimetti il file e la scansione successiva lo importa di nuovo.

Una fonte libreria può essere anche una directory remota: sotto **Aggiungi fonte** scegli **Rete** (libreria remota SFTP / FTP / WebDAV), e Fushi scarica i libri remoti sul dispositivo prima di importarli — comodo se tieni i libri su un NAS.

## Punto d'ingresso 3: migrare da un altro lettore

Se hai usato Hoshi Reader, libri, posizioni di lettura e statistiche di lettura possono passare insieme: in Hoshi Reader fai il backup della libreria sotto «Impostazioni › Backup» per ottenere un file `Books_….hoshi`; poi in Fushi apri **Impostazioni → Sincronizzazione e backup → Backup locale → Importazione da terze parti** e tocca **Scegli il file di backup**. Prima dell'importazione vedi un'anteprima di quanti libri sono nuovi e quanti sono già nella tua libreria; i libri già presenti non vengono importati due volte, e reimportare lo stesso backup non raddoppia nessun conteggio.

Altre due strade che non prevedono l'importazione di file:

- **Web novel online**: leggile online con i plugin di LNReader, oppure scarica un intervallo di capitoli come EPUB direttamente nella libreria — vedi [Come leggo le web novel online con i plugin di LNReader?](/faq/novel-online.it) (non disponibile su iOS);
- **Libri su un altro dispositivo**: una volta configurata l'[interconnessione Fushi](/faq/interconnect.it), i libri nella libreria di un computer o di un server si possono leggere direttamente sul telefono.

## Come differiscono i formati una volta importati

**EPUB** offre l'esperienza più completa: testo verticale, furigana, CSS del libro, illustrazioni e indice vengono tutti mantenuti, e sono disponibili tutte e tre le modalità di lettura e ogni impostazione tipografica — vedi [Come leggo le light novel EPUB in Fushi?](/faq/epub-reader.it).

**PDF** viene mostrato pagina per pagina in un lettore PDF separato, con la stessa impaginazione dell'edizione stampata, ma non puoi cambiare la dimensione del carattere né passare dal testo verticale a quello orizzontale. Se il PDF ha un livello di testo (esportato direttamente da testo), toccare il testo cerca le parole e crea schede; un **PDF scansionato** (ogni pagina è un'immagine) non contiene testo, quindi non c'è nulla da toccare — tieni premuto il libro in Libri e scegli «Converti in manga» per trasformarlo in manga pagina per pagina, e una volta che l'OCR dei manga lo ha riconosciuto il testo diventa toccabile; per tornare al PDF, scegli «Riconverti in libro». Gli EPUB basati su immagini si possono convertire allo stesso modo.

**TXT e altro testo semplice** viene trasformato in un EPUB semplice: i paragrafi sono divisi alle righe vuote e un nuovo capitolo inizia circa ogni 30.000 caratteri (i capitoli si chiamano «Chapter 1», «Chapter 2»… — le intestazioni come 「第一章」 dell'originale non vengono rilevate); le intestazioni Markdown `#` diventano intestazioni nel testo. Una volta importato, l'impaginazione dipende interamente dalle impostazioni del lettore — vedi [Impostazioni tipografiche](/faq/reader-typography.it).

Non devi scegliere una codifica: oltre a UTF-8 / UTF-16, **le codifiche legacy come Shift-JIS, EUC-JP, GBK, Big5 ed EUC-KR vengono rilevate automaticamente su tutte e cinque le piattaforme** (Android e iOS provano prima il rilevamento del set di caratteri del sistema e, se non riesce a decidere, ripiegano sul rilevamento integrato di Fushi come le versioni desktop). Il raro file che resta comunque non identificato viene decodificato come UTF-8 e appare illeggibile; salvalo di nuovo come UTF-8 in un editor di testo e importalo ancora.

## Situazioni comuni

- **«Formato file non supportato»**: l'estensione non è nella tabella qui sopra — per esempio MOBI, AZW3 o DOCX.
- **Un libro importato non si apre**: molto probabilmente ha il DRM, oppure l'EPUB stesso è danneggiato.
- **Un TXT importato è illeggibile**: la sua codifica non è stata riconosciuta; salvalo di nuovo come UTF-8 in un editor di testo e importalo ancora.
- **I file TXT in una cartella non sono stati riconosciuti**: la scansione delle cartelle riconosce solo EPUB e PDF; usa «Importa libro» per i TXT.
- **Aggiungere un audiolibro a un libro già importato**: tieni premuto il libro in Libri e scegli «Importa audiolibro» — vedi [Come uso gli audiolibri?](/faq/audiobook.it).
- **Dove sono archiviati libri e dati**: all'importazione il contenuto del libro viene copiato nella cartella di Fushi, quindi un libro importato da solo continua a funzionare anche se elimini il file originale; dettagli in [Dove sono archiviati i miei dati?](/faq/data.it).

Non hai ancora installato Fushi? Scegli la tua piattaforma nella [pagina di download](/it/download).
