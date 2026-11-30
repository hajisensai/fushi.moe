---
title: "Come leggo i romanzi web online in Fushi con i plugin LNReader e li scarico come EPUB nella mia libreria?"
description: "Fushi supporta i plugin per romanzi di LNReader: aggiungi tu stesso un repository di plugin, installa le fonti di romanzi, poi cerca e leggi romanzi web online con consultazione al tocco e creazione di schede; oppure scarica un intervallo di capitoli come EPUB con indice e illustrazioni per leggerlo offline dalla tua libreria. Disponibile su Windows, macOS, Android e Linux; iOS non ha questa funzione."
category: "Libri"
order: 64
date: 2026-11-30
lang: it
---

Vuoi esercitarti a leggere con i romanzi web giapponesi senza copiare le pagine web a mano? Fushi ha un runtime integrato per i plugin [LNReader](https://github.com/LNReader/lnreader-plugins): ogni plugin corrisponde a un sito di romanzi e, una volta installato, puoi cercare, sfogliare gli elenchi dei capitoli e leggere online direttamente in Fushi. Mentre leggi, **tocchi le parole per consultarle e tocchi il più per creare schede**, proprio come con un normale EPUB, e posizione di lettura e statistiche vengono registrate come al solito. Per leggere offline, scarica un intervallo di capitoli come un unico EPUB nella tua libreria.

## Prima di tutto, controlla la tua piattaforma

- **Windows, macOS, Android**: disponibile.
- **Linux**: disponibile; i plugin girano su WPE WebKit (incluso nel Flatpak; la build tar.gz usa il WPE installato nel tuo sistema e, se manca questo componente, la pagina delle fonti di romanzi ti dice cosa manca e cosa installare).
- **iOS**: **non disponibile**. Secondo le regole di revisione dell'App Store, la versione iOS non include alcuna fonte online (né manga, né video, né romanzi); la libreria, la lettura di libri locali, le consultazioni e la creazione di schede non ne risentono. Per leggere romanzi web su iOS, scaricali come EPUB su un computer e importali, oppure leggili dal computer tramite l'[interconnessione Fushi](/faq/interconnect.it).

## Passo 1: aggiungi un repository di plugin (Fushi non ne include nessuno)

I plugin LNReader sono script di terze parti che recuperano contenuti dai siti web; Fushi non li mantiene. **Fushi non include alcun repository di plugin per romanzi**: la prima volta che lo apri l'elenco è vuoto e devi aggiungere tu un repository di cui ti fidi.

1. Apri «Sfoglia → Estensioni» nella barra in basso e scegli «Romanzi» come tipo di contenuto in alto. La sotto-scheda «Estensioni» di Libri è la stessa pagina.
2. Tocca «Repository» nell'intestazione, poi «Aggiungi store estensioni».
3. Incolla l'URL dell'indice del repository. L'indice di un repository LNReader è un file JSON (di solito chiamato `plugins.min.json`) fornito dall'autore del repository; se l'indirizzo è sbagliato o il contenuto non è un indice di plugin LNReader, compare un errore e non viene aggiunto nulla. Prima dell'aggiunta, Fushi ti avverte di «aggiungere solo repository di cui ti fidi»: i plugin sono script che girano sul tuo dispositivo e visitano siti web per tuo conto, quindi non aggiungere repository di origine sconosciuta.

In seguito, tocca «Aggiorna store» quando un repository ha aggiornamenti; se il suo indirizzo cambia, usa «Modifica URL del repository»; quando non ti serve più, «Rimuovi store estensioni».

Una nota per gli utenti di lunga data: le versioni precedenti includevano integrato il repository ufficiale di LNReader. Se allora avevi installato plugin da lì, dopo l'aggiornamento resta come una normale voce di repository che puoi eliminare come qualsiasi altra aggiunta da te; se non l'hai mai usato, non comparirà più.

Manca «Sfoglia» nella barra in basso? «Sfoglia» è un modulo funzionalità che puoi attivare e disattivare; abilitalo in **Impostazioni → Navigazione e Home → Moduli funzionalità**. Le sotto-schede «Fonti» ed «Estensioni» della pagina Libri non dipendono da questo interruttore.

## Passo 2: installa le fonti di romanzi

Aggiunto un repository, l'elenco delle estensioni mostra i plugin che offre. Puoi filtrare per «Lingua» (scegli giapponese se stai studiando giapponese) e cercare per nome del plugin.

- Tocca «Installa» per un singolo plugin, oppure «Installazione in blocco» per più plugin insieme;
- Quando il repository ha una versione più recente, tocca «Aggiorna» oppure «Aggiorna tutto».

I plugin installati compaiono in «Sfoglia → Fonti» (scegli «Romanzi») e nella sotto-scheda «Fonti» di Libri. Fissa in alto quelli che usi spesso con «Fissa in alto»; se un plugin conserva dati come token di accesso e vuoi eliminarli, usa «Cancella dati fonte» (il plugin resta installato).

## Passo 3: cerca e leggi online

Apri una fonte:

- «Popolari» / «Ultimi» sfogliano le classifiche del sito, e «Cerca romanzi» in alto trova opere per parola chiave; se il plugin lo supporta ci sono anche i «Filtri» (genere, stato, ecc.).
- Toccando un'opera si apre la sua pagina di dettaglio: copertina, autore, stato (In corso, Completato, In pausa…), trama e l'elenco completo «Capitoli (N)».

Tocca «Leggi online» per aprirla nel lettore di Fushi. La prima volta che apri un'opera online, Fushi crea il libro nella tua libreria con indice e copertina e recupera il testo di un capitolo dal sito solo quando arrivi a quel capitolo, quindi non devi aspettare l'intero libro. I capitoli letti vengono messi in cache; se sei offline e apri un capitolo non ancora caricato, vedrai «Questo capitolo non è ancora stato caricato»: riapri il capitolo quando sei di nuovo online.

Un libro letto online è semplicemente un libro normale nella tua libreria: le modalità a pagine / scorrimento / visual novel, il testo verticale e orizzontale, i caratteri e le dimensioni funzionano tutti (vedi [Quale modalità di lettura devo usare?](/faq/reader-modes.it) e [Impostazioni tipografiche](/faq/reader-typography.it)), e consultazioni, creazione di schede e statistiche di lettura sono identiche a quelle di un normale EPUB — vedi [Come leggo le light novel EPUB in Fushi?](/faq/epub-reader.it).

Per seguire un'opera a lungo, tocca «Aggiungi alla libreria» nella sua pagina di dettaglio; per le opere già in libreria il pulsante principale diventa «Continua a leggere». Non la vuoi più? Tocca «Rimuovi dalla libreria»: vengono eliminati anche i capitoli in cache e i tuoi progressi di lettura.

## Passo 4: scarica un intervallo di capitoli come EPUB

La lettura online dipende dal sito web. Per andare completamente offline o leggere su un altro dispositivo, scarica:

1. Tocca «Scarica» nella pagina di dettaglio per aprire la finestra «Scarica capitoli»;
2. Trascina il cursore dell'intervallo per scegliere il primo e l'ultimo capitolo; la finestra mostra «I capitoli X–Y (N) verranno salvati nella tua libreria come un unico EPUB»; per l'intera opera tocca «Tutti i capitoli»;
3. Tocca «Scarica»; l'avanzamento mostra quale capitolo viene recuperato, poi «Creazione EPUB…»; al termine ti viene detto che è stato aggiunto alla libreria.

Puoi anche toccare «Scarica da questo capitolo» accanto a un capitolo dell'elenco per far partire l'intervallo proprio da lì.

Il risultato è un EPUB standard: **ogni titolo di capitolo entra nell'indice**, e la copertina e le illustrazioni dei capitoli sono incluse. Da quel momento è esattamente come un libro che hai importato tu: non dipende più dal sito web e puoi persino abbinarlo a un audiolibro. Se un capitolo fallisce durante il download, ti viene detto quale, così puoi riscaricare da lì; annullare a metà non lascia mezzo libro.

## Situazioni comuni

- **Richiesta di verifica del sito**: il sito web usa una verifica umana come Cloudflare e le richieste del plugin sono state bloccate. Tocca il pulsante «Verifica del sito» che compare e supera il controllo nella pagina che si apre; le richieste successive riportano automaticamente il risultato. Fushi non mostra mai pagine di verifica in background, solo quando tocchi il pulsante.
- **Il sito richiede l'accesso**: tocca «Accedi» nel menu «⋯» dell'elenco delle fonti o nel menu della pagina dell'opera ed effettua l'accesso nella pagina che si apre; le richieste successive del plugin riportano automaticamente il tuo accesso. Su desktop puoi anche usare «Importa dal browser» per portare una sessione dal browser di sistema tramite l'estensione del browser di Fushi.
- **La pagina Fonti dice che non ci sono ancora fonti di romanzi**: non è installato alcun plugin; installane prima uno in «Estensioni».
- **L'elenco delle estensioni è vuoto**: non è stato ancora aggiunto alcun repository — vedi il passo 1.
- **Non si trova nulla / i capitoli non si caricano**: di solito il sito è cambiato e il plugin non si è ancora aggiornato; attendi che il repository aggiorni il plugin e tocca «Aggiorna». Puoi anche usare «Apri sul sito web» nel menu della pagina di dettaglio per verificare se il sito stesso funziona.
- **Diritto d'autore**: i plugin aiutano solo ad accedere ai siti web; i contenuti provengono dai siti di origine. Rispetta i termini d'uso di ciascun sito e preferisci le piattaforme dove gli autori pubblicano le proprie opere.

Per manga e video esistono estensioni di fonti online simili; per come funzionano, vedi [Cosa sono le estensioni Mihon / Aniyomi?](/faq/mihon.it). Non hai ancora installato Fushi? Scegli la tua piattaforma nella [pagina di download](/it/download).
