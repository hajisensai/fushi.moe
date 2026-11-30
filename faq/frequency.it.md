---
title: "Che cos'è un dizionario di frequenza e come mi aiuta a capire se una parola vale la pena di essere imparata?"
description: "Un dizionario di frequenza ti dice quanto è comune una parola in romanzi, anime e testi web. Installane uno e il popup di ricerca di Fushi mostra un rango di frequenza, le carte create lo riportano in un campo e le carte nuove del ripasso di Fushi (o di Anki) possono uscire per frequenza, prima le parole comuni: che tu impari il giapponese con gli anime o con le flashcard, parti dalle parole più utili."
category: "Ricerca e dizionari"
order: 122
date: 2026-11-30
lang: it
---

La risorsa più scarsa nello studio di una lingua è il tempo. Una serie anime o una light novel contiene centinaia o migliaia di parole sconosciute: se ne fai una carta ciascuna, ti seppelliscono i ripassi; se non ne fai nessuna, non le ricordi. Un **dizionario di frequenza** risponde a «quale prima?»: ti dice in che posizione si trova una parola all'interno di un grande insieme di testi reali; più è in alto, più è comune e più vale la pena impararla per prima.

## Che cos'è un dizionario di frequenza

Un dizionario di frequenza non è un dizionario di definizioni. Non spiega nulla; assegna a ogni parola soltanto un **rango** (o un numero di occorrenze): si prende un grande corpus — romanzi, sottotitoli di anime, notizie, articoli web, Wikipedia e così via —, si conta quante volte compare ogni parola e si ordina dalla più alla meno frequente. する, ある e こと stanno in cima; le parole letterarie poco note si trovano centinaia di migliaia di posizioni più in basso.

Per chi studia, i ranghi sono per certi versi più utili delle definizioni:

- **Le parole in alto sono quelle che continuerai a incontrare.** Le prime migliaia di parole coprono la maggior parte dei testi quotidiani; una volta consolidate, la densità di parole sconosciute scende in fretta.
- **Le parole molto in basso possono aspettare.** Una parola oltre il 100.000° posto può non ricomparire per un anno; farne una carta aumenta solo il carico di ripasso.
- **Corpus diversi danno frequenze diverse.** I corpus di romanzi, anime e notizie hanno ciascuno la propria inclinazione: se guardi soprattutto anime, consulta le frequenze di anime / sottotitoli; se leggi light novel, quelle dei romanzi. Confrontare due dizionari di frequenza basati su corpus diversi è più accurato che affidarsi a uno solo.

Fushi usa dizionari di frequenza in **formato Yomitan** (uno zip con record `freq` in `term_meta_bank`). La community di Yomitan mantiene molte liste di frequenza gratuite create da romanzi, anime, Wikipedia, testi web e altri corpus. Importale come qualsiasi altro dizionario (vedi [Come importo i dizionari?](/faq/dictionaries.it)) e compariranno nel gruppo «Frequenza» in **Impostazioni → Ricerca → Dizionari**. Il [pacchetto consigliato](/faq/pack.it) include già dizionari di frequenza.

## Leggere la frequenza nel popup di ricerca

Con un dizionario di frequenza installato, ogni voce del popup ha una riga di frequenza:

- **Per impostazione predefinita è una singola etichetta «avg»** seguita da un numero. È «**Aggrega frequenze delle parole**»: Fushi combina i ranghi dei tuoi dizionari di frequenza in un unico numero tramite la **media armonica**. La media armonica tende verso i numeri più piccoli: se un dizionario dice che la parola è molto comune, il valore combinato non viene trascinato lontano da un numero grande di un altro.
- **Tocca l'etichetta** per espanderla nei valori dei singoli dizionari di frequenza (ciascuno preceduto dal nome del dizionario); tocca di nuovo per comprimerla.
- Se non vuoi il valore combinato, disattiva «**Aggrega frequenze delle parole**» (attivo per impostazione predefinita) in **Impostazioni → Ricerca → Contenuto voci** e il popup elenca direttamente il valore di ciascun dizionario.

Alcuni dizionari di frequenza mostrano più di un semplice numero: un suffisso o una formattazione speciale, come indicazioni specifiche di una lettura. Per il valore combinato Fushi usa solo le cifre iniziali.

### Come leggere il numero

Il numero è un **rango**: più è piccolo, più la parola è comune. Un'indicazione approssimativa (varia con il corpus e il dizionario):

| Rango | Significa all'incirca |
|---|---|
| Top 1.000–2.000 | Parole di base ad alta frequenza che incontri quasi ogni giorno; impara-le a vista |
| Top 5.000–10.000 | Il vocabolario di lavoro di romanzi e anime; crea prima queste carte |
| 10.000–30.000 | Frequenza media, spesso legata a generi particolari; va bene aspettare di averle incontrate due o tre volte |
| Oltre 30.000 | Bassa frequenza, termini tecnici, grafie rare; cercale senza impararle, a meno che tu non lo voglia davvero |

Sono regole pratiche, non regole fisse. Una parola al 40.000° posto che compare in ogni episodio della serie che guardi è, per te, una parola ad alta frequenza: una lista di frequenza descrive il caso medio, e l'ultima parola spetta a ciò che tu stesso consumi.

## Usare la frequenza per decidere se creare una carta

Una routine pratica:

1. Cerca le parole come al solito mentre guardi e leggi: **non ogni parola cercata diventa una carta**.
2. Dai un'occhiata al numero avg nel popup: se il rango è alto e non la conosci, tocca il più e creala.
3. Per ora lascia perdere quelle in basso. Se continui a incontrarle, creane la carta allora: il fatto che si ripetano in ciò che consumi è già di per sé la prova che per te contano.
4. Per tenere sotto controllo il numero di carte nuove al giorno, vedi [Quante carte al giorno dovrei creare?](/faq/cards-per-day.it)

Le carte con frase restano meglio impresse delle carte di sola parola, perché ricordi «l'ho vista in questa scena»; il più di Fushi porta con sé per impostazione predefinita la frase originale e l'audio: vedi [Come creo la mia prima carta?](/faq/first-card.it)

## La frequenza sulle carte: due segnaposto

Quando crei una carta con il più, la frequenza produce due valori di campo:

| Segnaposto | Contenuto |
|---|---|
| `{frequencies}` | Il valore di ciascun dizionario di frequenza (HTML, adatto al retro della carta) |
| `{frequency-harmonic-rank}` | Il **rango singolo** dopo la media armonica; 9999999 se non è stata trovata alcuna frequenza |

Con il ripasso di Fushi, il tipo di nota predefinito «Fushi Card» è già mappato: il campo `Frequency` riceve `{frequencies}` e `FrequencyRank` riceve `{frequency-harmonic-rank}`, senza nulla da configurare.

Se usi Anki: nel **mazzo Lapis** che Fushi crea con un tocco, il campo `Frequency` è mappato su `{frequencies}` e `FreqSort` su `{frequency-harmonic-rank}`. `FreqSort` serve per ordinare: un semplice numero che la funzione «Riordina le carte nuove per frequenza» descritta sotto può leggere direttamente, senza cercare di nuovo. In entrambi i casi, con un tuo tipo di nota, mappa i campi su questi segnaposto in **Impostazioni → Creazione schede → Mappatura dei campi**.

## Carte nuove per frequenza: prima le parole comuni

Dopo una sessione di creazione, le carte nuove escono nell'ordine in cui sono state aggiunte: una parola rara creata oggi da un anime può venire prima di una comune creata domani da un libro. Fushi può metterle in coda per frequenza.

Con il **ripasso di Fushi** è la via più semplice: imposta l'«**Ordine delle carte nuove**» del mazzo di ripasso su «**Per frequenza**» e le carte nuove escono secondo il rango di frequenza salvato su ciascuna carta al momento della creazione (FreqSort), prima le parole comuni, senza riordinare a mano; «Per posizione» usa le posizioni scritte da «Riordina le carte nuove per frequenza», descritto sotto.

### Riordinare a mano: «Riordina le carte nuove per frequenza» (su cui si basano gli utenti di Anki)

Anki di per sé mostra le carte nuove solo nell'ordine in cui sono state aggiunte, quindi con Anki questa è la funzione da usare. Cerca «**Riordina le carte nuove per frequenza**» in **Impostazioni → Creazione schede**:

1. Scegli un mazzo (sottomazzi inclusi; le carte nei mazzi filtrati vengono saltate).
2. Scegli la «**Fonte della frequenza**»:
   - **Dizionari di frequenza**: cerca la parola di ogni carta nei tuoi dizionari di frequenza. Puoi spuntare quali usare; i dizionari di frequenza nascosti non vengono caricati, quindi mostrali prima nella gestione dei dizionari. Se non selezioni nulla, si usano tutti i dizionari caricati.
   - **Campo della nota**: legge direttamente il campo mappato su `{frequency-harmonic-rank}` (FreqSort in Lapis), senza ricerca nei dizionari: è l'opzione più veloce.
3. Con più dizionari, scegli come «**Combina più dizionari**»: «Media armonica» o «Posizione più bassa» (il miglior rango tra quelli).
4. Per invertire l'ordine e far venire prima le parole rare, spunta «**Prima le parole rare**».
5. Premi prima «**Anteprima**»: ti dice quante sono le carte nuove, quante hanno una frequenza, quante no (restano in fondo) e quante posizioni cambieranno. Poi premi «**Applica**».

Alcune regole:

- **Vengono toccate solo le carte nuove; quelle in ripasso mai.** Una carta che smette di essere nuova durante il riordino viene saltata.
- **Gli errori si possono annullare**: «Annulla ultimo riordino» ripristina le posizioni salvate prima dell'ultimo riordino; le carte che hai studiato da allora restano dove sono.
- **L'ordine delle carte nuove del mazzo deve essere sequenziale**: se le opzioni del mazzo raccolgono / ordinano le carte nuove in modo casuale, le posizioni scritte vengono ignorate. Imposta nelle opzioni del mazzo di Anki l'ordine di raccolta / ordinamento delle carte nuove su sequenziale.
- Attiva «**Riposiziona automaticamente dopo il mining**» e le carte nuove del mazzo vengono riordinate per frequenza circa 30 secondi dopo l'ultima carta creata, così non devi eseguirlo a mano.
- **Backend supportati**: AnkiConnect su un computer collegato ad Anki desktop (la versione di AnkiConnect deve offrire l'API nativa `scheduling.repositionNewCards`; le versioni più vecchie mostrano «Questa versione di AnkiConnect non può riposizionare le carte nuove»: aggiorna AnkiConnect) e il [ripasso di Fushi](/faq/srs.it) quando è la tua destinazione di creazione. Non è disponibile se sei collegato ad AnkiDroid / AnkiMobile; riordina sul computer dopo la sincronizzazione delle carte.

Le impostazioni del ripasso sono in [Che cos'è il ripasso di Fushi?](/faq/srs.it); per Anki, le impostazioni consigliate (FSRS, come usare i pulsanti) sono in [Cosa devo impostare in Anki dopo la connessione?](/faq/anki-basics.it)

## Problemi comuni

- **Nessuna frequenza nel popup**: non è installato alcun dizionario di frequenza, oppure è nascosto; controlla il gruppo «Frequenza» nella gestione dei dizionari.
- **Alcune parole non hanno frequenza**: la lista non include la parola, oppure riporta una grafia / lettura diversa da quella trovata (frequente con le grafie in kana e i kanji varianti). Le carte senza frequenza vanno in fondo al riordino.
- **Il numero avg è molto distante dal valore di un dizionario**: la media armonica tende al rango più piccolo (più comune); tocca l'etichetta per vedere ciascun dizionario, oppure disattiva «Aggrega frequenze delle parole».
- **L'ordine in Anki non è cambiato dopo il riordino**: controlla se le opzioni del mazzo usano un ordine casuale delle carte nuove.
- **«Disponibile solo con AnkiConnect.»**: sei collegato ad AnkiDroid / AnkiMobile; fallo su un computer collegato ad Anki desktop oppure, con il ripasso di Fushi, usa «Ordine delle carte nuove → Per frequenza».
