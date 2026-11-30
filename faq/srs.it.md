---
title: "Che cos'è il ripasso di Fushi? Posso ripassare senza Anki?"
description: "La ripetizione spaziata integrata di Fushi (la scheda «Ripasso») è il modo consigliato per ripassare di default: mazzi, pianificazione con RWKV / FSRS-7 e sincronizzazione tra dispositivi. Le carte che crei entrano direttamente nel ripasso senza installare Anki, e puoi importare pacchetti Anki .apkg / .colpkg e file CSV / TSV / TXT. Incluso nelle versioni stabili dalla 3.4.0; Anki resta disponibile come alternativa."
category: "Ripasso e creazione di schede"
order: 55.5
date: 2026-11-30
lang: it
---

Sì. Fushi ha una propria ripetizione spaziata, la scheda **Ripasso** nella barra di navigazione: le carte che crei mentre cerchi le parole finiscono direttamente nei suoi mazzi e vengono pianificate di default con RWKV (puoi passare un mazzo a FSRS-7 nelle sue impostazioni). Non serve installare Anki né configurare nulla.

**Il ripasso di Fushi è la scelta consigliata di default.** Anki continua a funzionare, per chi lo usa già o vuole ripassare proprio in AnkiDroid / AnkiMobile / Anki desktop — vedi «Se preferisci continuare a usare Anki» alla fine.

## Quali versioni lo includono?

**Le versioni stabili lo includono dalla 3.4.0**, su tutte e cinque le piattaforme (iOS compreso).

- **Nuova installazione**: l'introduzione ha un passaggio «Come ripassi», e **Ripasso di Fushi** è la prima opzione. Sceglierla attiva il modulo e ne fa la tua destinazione per la creazione delle carte; solo «Usa invece Anki…» passa ad Anki, e il passaggio successivo collega Anki e sceglie un mazzo e un tipo di nota (vedi [Come collego Anki?](/faq/anki.it)).
- **Aggiornamento da una versione precedente**: il modulo Ripasso parte disattivato; attiva «Ripasso» in **Impostazioni → Navigazione e Home → Moduli funzionalità**.

## Cosa cambia passando dalla 3.3 alla 3.4?

- **Aggiornamento della libreria di ripasso (protocollo 4)**: al primo avvio la tua libreria di ripasso viene convertita una volta sola nel nuovo formato; carte, cronologia e impostazioni vengono conservate. Non appena un dispositivo con la 3.4 si sincronizza con una posizione di sincronizzazione, le versioni precedenti smettono di sincronizzarsi lì e non possono aprire la libreria convertita — **aggiorna tutti i dispositivi e il server Fushi insieme**.
- **Gesti di ripasso cambiati**: scorrere verso il basso annulla; sul lato della risposta, scorrere a sinistra è Bene e scorrere a destra è Ancora; toccare non gira più la carta. Le associazioni personalizzate vengono conservate.
- **I limiti giornalieri ora contano i ripassi di default**: i mazzi che contavano le carte ricevono un avviso una tantum, in cui «Continua a contare le carte» mantiene il comportamento precedente.
- **Cambio del modello RWKV**: il modello predefinito ora è sm98; i mazzi RWKV scaricano i nuovi pesi e rielaborano una volta la tua cronologia.

## Cosa offre?

- **Funziona subito**: un mazzo predefinito e il tipo di nota «Fushi Card» sono pronti, e la frase, lo screenshot e l'audio della creazione delle carte vanno sulla carta come sempre.
- **Pianificazione con RWKV (predefinita)**: una rete neurale stima, in base a tutta la tua cronologia di ripasso, quanto ricordi ancora ogni carta in questo momento; un piccolo modello viene scaricato al primo utilizzo. L'**Algoritmo di pianificazione** di un mazzo può essere cambiato in **FSRS-7**, che ottimizza i propri parametri dalla tua cronologia. Se non vuoi quattro pulsanti, attiva «Nascondi i pulsanti «Difficile» e «Facile»».
- **Ordine di visualizzazione e limiti giornalieri**: l'**Ordine di visualizzazione** di un mazzo è personalizzabile e può mescolare ripassi e carte nuove; l'**Unità del limite** di **Ripassi al giorno** può essere Ripassi, Carte o Minuti.
- **Carte nuove per frequenza**: imposta l'**Ordine delle carte nuove** di un mazzo su «Per frequenza» e le parole comuni vengono per prime (usando il rango di frequenza salvato sulla carta al momento della creazione).
- **«Genera con TTS» per i campi audio**: quando una carta non ha audio, puoi sintetizzarlo mentre modifichi la nota.
- **Cerca le parole direttamente sulla carta di ripasso**; la carta segue il tuo sistema di design attuale.
- **Sincronizzazione tra dispositivi**: mazzi e progressi di ripasso viaggiano con la sincronizzazione, così puoi ripassare sul telefono e creare carte sul computer; se entrambe le parti hanno modificato la stessa carta, una pagina dei conflitti ti lascia scegliere. La home del ripasso elenca anche gli alberi dei mazzi dei dispositivi associati, e anche il [server Fushi](/faq/server.it) può eseguire il ripasso di Fushi (ripasso da remoto, pianificazione RWKV).
- **Statistiche**: il centro statistiche ha una scheda «Ripasso», con calibrazione del modello e grafici UM+.
- **Backup**: i dati di ripasso vengono **salvati automaticamente** dopo le modifiche, e puoi «Ripristinare a questo punto». I backup restano sul dispositivo, quindi conserva altrove una copia di quelli importanti.

## Dove vanno le carte create?

**Impostazioni → Creazione schede → Destinazione del mining** è una scelta esclusiva: **Ripasso di Fushi** (consigliato) oppure **Anki**. Una carta va solo in uno dei due; la barra superiore del popup di ricerca permette di cambiare al volo.

## Ho già molte carte in Anki, o un elenco di parole

Usa **Importa** nell'elenco dei mazzi della scheda Ripasso e scegli un `.apkg` esportato da Anki, oppure una collezione intera `.colpkg`:

- scegli se importare la pianificazione (cronologia di ripasso, scadenze) e la configurazione dei preset dei mazzi;
- Anki sostituirebbe l'intera collezione con un `.colpkg`; **Fushi invece la unisce** e non elimina né sostituisce mai le carte che hai già;
- viene conservata anche la cronologia di ripasso delle carte che hai già eliminato in Anki;
- i tuoi elenchi di parole possono essere importati da **CSV / TSV / TXT**, associando ogni colonna a un campo della nota;
- al contrario, **Esporta (.apkg)** riporta le tue carte in Anki.

## Se preferisci continuare a usare Anki

Puoi; Anki ora è l'alternativa. Imposta (o lascia) la destinazione su **Anki**, oppure semplicemente non attivare il modulo Ripasso, e tutto funziona come prima. Puoi anche importare le tue carte nel ripasso di Fushi in qualsiasi momento, come nella sezione precedente. Vedi [Come collego Anki?](/faq/anki.it) e [Come uso Anki?](/faq/anki-basics.it).
