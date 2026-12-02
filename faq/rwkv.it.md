---
title: "Cosa rende migliore la pianificazione RWKV? Perché le schede continuano a tornare e i ripassi si accumulano?"
description: "RWKV è lo scheduler predefinito del ripasso di Fushi. Prevede il ricordo in modo nettamente migliore di FSRS e SM-2 e non richiede alcun addestramento dei parametri. Schede che ripassano in loop tutto il giorno, nessun posto per le schede nuove, migliaia di ripassi subito dopo il passaggio: quasi sempre la ritenzione obiettivo è impostata troppo alta (per esempio copiando il 90% predefinito di Anki). Questo articolo spiega perché e cosa cambiare."
category: "Ripasso e creazione di schede"
order: 55.6
date: 2026-11-30
lang: it
---

I mazzi del [ripasso di Fushi](/faq/srs.it) sono pianificati da **RWKV** per impostazione predefinita. Questo articolo spiega prima perché lo consigliamo a tutti, poi risponde alle domande più frequenti dopo il passaggio.

## Perché RWKV invece di FSRS o SM-2?

**RWKV segue il tuo cervello**: impara da tutta la tua cronologia di ripassi come ricordi e come dimentichi, mentre FSRS e SM-2 calcolano gli intervalli con una formula scritta in anticipo.

Uno scheduler ha un solo compito: **indovinare correttamente se ricordi ancora una scheda in questo momento**. Se indovina bene, le schede di cui hai bisogno non vengono mai perse e quelle che già sai non vengono ripassate inutilmente. Il benchmark pubblico [srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark) confronta gli algoritmi sulle cronologie di ripasso di diecimila utenti Anki reali. Nella tabella che include i ripassi dello stesso giorno (519 milioni di ripassi in totale):

| Algoritmo | Log Loss (più basso è meglio) | AUC (più alto è meglio) |
|---|---|---|
| **RWKV** | **0.2660** | **0.8450** |
| FSRS-7 (ottimizzato sui tuoi dati) | 0.3206 | 0.7475 |
| FSRS-7 (parametri predefiniti) | 0.3399 | 0.7283 |
| FSRS-6 (ottimizzato sui tuoi dati; l'FSRS di Anki, disattivato per impostazione predefinita e da attivare in profondità nelle opzioni del mazzo) | 0.3842 | 0.6830 |
| SM-2 (ciò che Anki usa per impostazione predefinita)¹ | 0.8144 | 0.5605 |

<p class="table-note">¹ Le tabelle del README di srs-benchmark non elencano SM-2. Questa riga è calcolata dai risultati per utente nel suo repository (<code>result/SM2-short-secs.jsonl</code>), pesati per numero di ripassi. Il metodo differisce leggermente da quello delle righe sopra, ma il divario è troppo grande per cambiare la conclusione.</p>

> A meno che tu non attivi FSRS di tua iniziativa, Anki pianifica ancora con SM-2: una formula fissa di oltre 30 anni fa che non impara nulla dalla tua cronologia.

**Non c'è partita.** Passando dalla 6ª alla 7ª generazione, FSRS ha guadagnato 0,065 di AUC; RWKV supera FSRS-7 di 0,098, una volta e mezza il guadagno di un'intera generazione di FSRS, e anche il suo vantaggio nel Log Loss è vicino a un'intera generazione. FSRS continua a ritoccare i parametri di una formula generazione dopo generazione; RWKV prende una strada completamente diversa: invece di adattare una curva dell'oblio per ogni scheda, una rete neurale legge direttamente tutta la tua cronologia di ripassi.

Da dove viene il divario:

- **Legge tutta la tua cronologia, non solo questa scheda.** FSRS conserva due o tre numeri per scheda (stabilità, difficoltà) e guarda solo i ripassi di quella scheda. RWKV è una rete neurale che legge in ordine tutti i ripassi che hai fatto e tiene traccia della scheda, delle sue schede sorelle della stessa nota, del mazzo e di come te la sei cavata di recente nel complesso. Un calo recente, un mazzo difficile in generale, una scheda sorella della stessa parola che hai appena sbagliato: tutto conta.
- **Nessun addestramento, preciso fin dal primo giorno.** FSRS ha bisogno di abbastanza ripassi tuoi prima di poter ottimizzare i parametri e fino ad allora usa i valori predefiniti. I pesi di RWKV sono stati addestrati su migliaia di altri utenti; nel benchmark qui sopra **non ha mai visto gli utenti su cui è stato valutato**, ed è comunque più accurato di FSRS ottimizzato sui dati di quegli stessi utenti.
- **Prevede bene anche i ripassi dello stesso giorno.** Il vantaggio di RWKV è maggiore nella tabella con i ripassi dello stesso giorno: quando torna una scheda sbagliata viene calcolato dalla sua stima del ricordo, non da passi di apprendimento fissi.
- **Si adatta a come stai andando oggi.** Ogni risposta lo aggiorna e il modo in cui rispondi alle altre schede cambia quando una scheda ritorna; le scadenze non sono fissate nel momento in cui rispondi.
- **Guarda anche quanto ci hai messo.** Un «Bene» lento ed esitante e un «Bene» immediato non sono la stessa cosa per lui.

L'impostazione predefinita di Fushi è un modello più piccolo della stessa linea, dimensionato per risparmiare memoria sugli smartphone (i suoi autori hanno misurato un Log Loss di circa 0.277 su utenti esclusi dall'addestramento, lo stesso livello della tabella; i set di test sono diversi, quindi le cifre non sono direttamente confrontabili). Calcola risultati identici bit per bit su tutte e cinque le piattaforme, quindi i dispositivi che sincronizzano la stessa cronologia di ripassi costruiscono la stessa coda.

I costi, detti chiaramente:

- Le schede di ripasso **non hanno una scadenza fissa**; quando compaiono cambia con il tuo stato generale, quindi «quante domani» è meno evidente che con FSRS.
- **La ritenzione obiettivo ha un significato diverso che in FSRS, e copiare la tua impostazione FSRS può far esplodere i ripassi in brevissimo tempo**: la maggior parte delle domande qui sotto nasce da questo.
- **Previsioni accurate non significano meno ripassi.** Il benchmark misura solo quanto bene ogni algoritmo indovina, quindi RWKV non può alzare il proprio punteggio pianificando ripassi in più. Non promette nemmeno meno ripassi di FSRS, e non esiste una conversione del tipo «RWKV all'80% equivale a FSRS all'80%».

## Come decide RWKV quali schede mostrare?

Capisci questo e il resto della pagina ne segue:

1. Ogni volta che costruisce la coda, RWKV calcola per ogni scheda di ripasso **la probabilità che tu risponda correttamente adesso** (il suo ricordo).
2. Le schede il cui ricordo è **pari o inferiore alla ritenzione obiettivo** vengono mostrate, la più bassa per prima; le altre no. **Ignora le scadenze.**
3. Una scheda a cui hai già risposto oggi torna solo dopo **5 altre risposte nello stesso gruppo di mazzi e 30 secondi** (i valori predefiniti di «Ripetizioni nello stesso giorno»).
4. Per impostazione predefinita vengono **prima i ripassi, poi le schede nuove**: le schede nuove arrivano solo quando i ripassi finiscono.
5. «Ripassi al giorno» è il punto di arresto di oggi, contato per impostazione predefinita in risposte.

La chiave è il punto 1: la stima del ricordo di RWKV **non parte dal 100% per poi decadere.** Anche subito dopo una risposta corretta, stima un ricordo vicino alla tua percentuale reale di successo su schede come questa.

## Le stesse dodici schede tornano tutto il giorno e non arrivo mai alle nuove. Perché?

Quasi sempre perché **la tua ritenzione obiettivo è più alta della tua percentuale reale di successo su quelle schede**.

Cosa fare:

1. **Imposta la ritenzione obiettivo al 60–80%.** Il vantaggio del 90% è per lo più psicologico: incontri raramente una scheda che non ricordi, quindi ti chiedi meno se ci sia qualcosa che non va nella tua memoria o nell'app. Ma non ricordare da due a quattro schede su dieci durante il ripasso è normale e deve succedere: è esattamente il momento giusto per ripassare. Se ricordi ogni singola scheda, stai ripassando troppo presto e spendendo più tempo del necessario.
2. **Imposta «Carte nuove e ripassi» su «Mista» o «Prima le nuove»** (impostazioni del mazzo) in modo che le schede nuove escano anche nei giorni di molti ripassi. I mazzi RWKV non tagliano le schede nuove per il carico di ripassi; mostrano sempre il totale di «Carte nuove al giorno».
3. **Considera «Ripassi al giorno» come il punto di arresto di oggi**: fermati quando lo raggiungi e lascia il resto a domani.
4. Per la scheda che proprio non riesci a ricordare, **Sospendila** o **Eliminala**. Ogni mazzo ha qualche scheda che non si fissa mai; è normale e capita a tutti.

## È perché premo solo «Bene» e mai «Facile»?

**Sostanzialmente no.** RWKV impara dalle tue abitudini con i pulsanti: se usi solo «Ancora» e «Bene», ti legge attraverso quei due pulsanti. Per questo Fushi offre «Nascondi i pulsanti «Difficile» e «Facile»»: usare solo due pulsanti va benissimo. La regola è **premi «Bene» se l'hai ricordata, «Ancora» se no**. Non premere «Facile» solo per far sparire una scheda; così ti sopravvaluta. Allo stesso modo, **non usare «Difficile» al posto di «Ancora»**: «Difficile» significa che l'hai ricordata con fatica. Se premi «Difficile» quando in realtà non ricordavi la scheda, il modello penserà che tu l'abbia ricordata.

Il vero motivo per cui le schede continuano a tornare è nella sezione precedente.

## Premo spesso «Ancora». RWKV pensa che io sia scarso e mi sommerge di ripassi?

A metà vero. Oltre a ogni scheda, RWKV tiene traccia anche dell'intero mazzo e del tuo rendimento complessivo recente. Molti «Ancora» in un mazzo gli dicono che il mazzo è difficile in generale, quindi **anche il ricordo delle altre schede di quel mazzo viene stimato più basso**, più schede scendono sotto l'obiettivo e i ripassi aumentano.

Non ti sta punendo; sta stimando onestamente che la tua probabilità di rispondere bene a queste schede è bassa in questo momento. Premi «Ancora» quando sbagli. Premere «Bene» per ridurre il carico rende le sue stime sbagliate e ti sfuggiranno schede proprio quando hanno bisogno di ripasso. Per il carico di lavoro in sé, vedi la sezione precedente.

## Con FSRS due «Bene» chiudono una scheda per la giornata. Perché RWKV la mostra ancora dopo quattro o cinque?

Con FSRS una scheda finisce per la giornata a causa dei **passi di apprendimento**: qualche «Bene» la fa passare attraverso i passi, si diploma e viene programmata a giorni di distanza. È una regola fissa, che non ha a che fare con il fatto che tu la sappia davvero.

Nel momento in cui si diploma, la curva dell'oblio di FSRS parte dal 100%: non considera se la scheda è difficile o se l'hai davvero imparata. Qualche giorno dopo potresti benissimo sbagliarla comunque; semplicemente oggi non lo vedi.

RWKV non usa i passi. Stima onestamente quanto è probabile che tu risponda ancora bene alla scheda poco più tardi. Finché quella stima è sotto l'obiettivo, la scheda può tornare lo stesso giorno (ogni volta con almeno 5 altre risposte e 30 secondi di distanza). Vederla ancora dopo quattro o cinque «Bene» significa che, per quanto può capire, non l'hai ancora davvero acquisita.

Quindi la radice del problema non è l'algoritmo, ma quelle poche schede: troppo difficili, troppo simili ad altre o con una frase d'esempio debole. Invece di abbassare ancora e ancora la ritenzione obiettivo, occupati delle schede: **Sospendile**, **Eliminale** o rifalle con un esempio migliore. Mantieni la ritenzione obiettivo al 60–80%.

Inoltre, per i mazzi RWKV si consiglia di lasciare vuoti i **Passi di apprendimento** e i **Passi di riapprendimento** e lasciare che sia RWKV a decidere quando torna una scheda sbagliata; i mazzi che hanno portato con sé dei passi da un preset di Anki mostrano un avviso nelle impostazioni.

## Sono appena passato a RWKV (o ho aperto l'app per la prima volta oggi) e sono comparsi centinaia o migliaia di ripassi. Cos'è successo?

RWKV **ignora le vecchie scadenze**. Nel momento in cui passi, tutte le schede di ripasso con ricordo sotto l'obiettivo diventano idonee insieme, comprese quelle che FSRS aveva programmato a giorni o settimane di distanza. Più alta è la ritenzione obiettivo, più ne compaiono tutte insieme. Per questo chi è passato con l'80% è rimasto scioccato dal numero di ripassi.

Cosa fare:

- Prima abbassa la ritenzione obiettivo al 60–80%; il numero scende subito.
- Mantieni il limite giornaliero di ripassi (200 risposte per impostazione predefinita) e fermati ogni giorno quando lo raggiungi. L'arretrato si smaltisce in pochi giorni e le schede in testa sono sempre quelle che hai più probabilità di dimenticare.
- «Ripassi minimi al giorno» (40 per impostazione predefinita per i mazzi nuovi) integra i ripassi quando RWKV pensa che tu ricordi tutto; non ha nulla a che fare con un'ondata improvvisa.

## Il numero da ripassare cambia dopo ogni risposta, e a volte sale. Perché?

È normale. Il numero da ripassare è **un'istantanea del momento**: dopo ogni risposta, RWKV rivaluta il richiamo delle altre schede in base a come è andata quella risposta («Aggiorna la coda RWKV ogni N risposte» nelle impostazioni del mazzo vale 1 per impostazione predefinita, quindi ricalcola in background dopo ogni risposta e le nuove stime valgono dalla scheda successiva). Se rispondi meglio del previsto, alcune schede salgono sopra l'obiettivo ed escono da sole dalla coda; se rispondi peggio, più schede scendono sotto l'obiettivo e vi entrano.

Quindi 3.000 da ripassare non significa che devi rispondere 3.000 volte per svuotarle: il numero può scendere molto più in fretta di uno per risposta, oppure salire. Un salto da 1.000 a 3.000 non vuol dire nemmeno che il tuo carico reale si sia triplicato.

Considera il numero una guida, non un valore da portare a zero oggi: fermati quando raggiungi «Ripassi al giorno» e lascia il resto a domani. Ripassare meno può voler dire ricordare una quota minore delle tue schede; come bilanciare tempo di ripasso e ritenzione sta a te.

## Ricordo tutto, perché vengono comunque mostrate delle schede?

Controlla **Ripassi minimi al giorno** nelle impostazioni del mazzo: finché oggi non hai ripassato quel numero, integra con le schede dal ricordo più basso anche se tutte sono sopra l'obiettivo. I mazzi nuovi hanno 40 per impostazione predefinita (un quinto del limite giornaliero di ripassi); imposta 0 se non lo vuoi.

## Il richiamo di una scheda è sotto la ritenzione obiettivo, ma non viene mostrata. È normale?

Di solito sì. Controlla prima questi casi:

- **Non stai guardando il richiamo di RWKV.** La «Ritenzione» in «Sfoglia» è calcolata dalla curva dell'oblio di FSRS (lo stato di memoria FSRS-7 tenuto aggiornato in background), non da RWKV. I mazzi RWKV si ordinano solo in base alla stima di RWKV stesso, e le due possono essere molto diverse: FSRS può dire 60% mentre RWKV stima 85%. I numeri di RWKV sono nel pannello RWKV della pagina iniziale, alla voce «Richiamo attuale» e «Sotto l'obiettivo».
- **Ci hai già risposto oggi.** «Ripetizioni nello stesso giorno» trattiene la scheda finché non ci sono state 5 risposte ad altre schede nei mazzi con le stesse impostazioni e non sono passati 30 secondi. Se manca solo il tempo, arriva da sola; se mancano ancora risposte, rispondi prima ad altre schede.
- **I «Ripassi al giorno» di oggi sono esauriti** (conta anche il limite di un mazzo superiore). Le schede idonee escono dal richiamo più basso, e quelle oltre il limite aspettano domani.
- **La scheda è sospesa o accantonata** («Sospendi» / «Accantona fino a domani»): non viene mostrata, per quanto basso sia il suo richiamo.
- **Stai ripassando un altro mazzo.** Un ripasso avviato da un sottomazzo mostra solo le schede di quel sottomazzo.

## «Sotto l'obiettivo» nella pagina iniziale non corrisponde al numero da ripassare del mazzo, e due dispositivi differiscono di una o due schede?

«Sotto l'obiettivo» nel pannello RWKV della pagina iniziale è **quante schede sono sotto l'obiettivo in questo momento**: una misurazione. Il numero da ripassare del mazzo è **ciò che è effettivamente in coda oggi**: aggiunge le schede integrate da «Ripassi minimi al giorno» e sottrae le schede a cui hai appena risposto e che sono in attesa e quelle tagliate dal limite giornaliero. I due numeri sono fatti per differire.

Quando due dispositivi differiscono di una o due schede, di solito c'è una scheda proprio sulla linea dell'obiettivo che una minima differenza di tempo fa passare dall'altra parte. Controlla anche che entrambi i dispositivi usino la stessa **Dimensione del modello** nelle impostazioni del mazzo.

## RWKV legge il contenuto delle mie schede?

No. Legge solo i tuoi registri di ripasso: quale pulsante hai premuto, quanto tempo era passato dall'ultimo ripasso, quanto hai impiegato a rispondere, se la scheda era in apprendimento o in ripasso, e a quale scheda, nota, mazzo e preset appartiene ogni risposta. Il testo, le immagini e l'audio delle tue schede non gli vengono mai passati.

Non «si addestra» nemmeno sul tuo dispositivo. I pesi del modello sono stati addestrati in anticipo; Fushi si limita a leggere in ordine la tua cronologia di ripassi per aggiornare la sua immagine della tua memoria. Quindi non c'è da aspettare che raccolga abbastanza dati o che prima ti «impari».

## I ripassi di un mazzo influenzano gli altri mazzi?

Sì. RWKV legge ogni ripasso di ogni mazzo dello stesso profilo e sa da quale mazzo e da quale preset proviene. Così può usare il tuo stato generale (per esempio un calo recente su tutta la linea) continuando a distinguere un mazzo difficile da uno facile. È anche il motivo per cui premere spesso «Ancora» abbassa il richiamo delle altre schede dello stesso mazzo, come descritto sopra.

Fa parte di ciò che lo rende accurato e di norma non serve separare nulla. Se vuoi davvero che due insiemi di schede non si influenzino affatto, mettili in profili diversi: ogni profilo ha le sue schede, la sua cronologia di ripassi e il suo stato RWKV.

## Se per ora torno a FSRS-7, perdo qualcosa?

No. I mazzi RWKV mantengono aggiornati in background lo stato di memoria FSRS-7 e la scadenza di ogni scheda, quindi dopo aver impostato l'**Algoritmo di pianificazione** del mazzo su FSRS-7 la pianificazione parte da quelle scadenze. La tua cronologia di ripassi viene conservata per intero e, se torni a RWKV, ricalcola tutto da essa.

## Impostazioni consigliate in sintesi

| Impostazione (impostazioni del mazzo) | Consiglio | Perché |
|---|---|---|
| Ritenzione obiettivo | 60–80%; non usare il 90% predefinito di Anki | Il richiamo di RWKV non parte dal 100% per poi calare; anche subito dopo una risposta corretta si colloca vicino al tuo tasso di successo reale. Se imposti l'obiettivo più in alto, le schede appena risposte restano sotto l'obiettivo, lo stesso gruppo ritorna di continuo e i ripassi esplodono. Dimenticare da due a quattro schede su dieci al ripasso è il ritmo normale |
| Ripassi al giorno | 200 risposte per impostazione predefinita, 10 volte le carte nuove al giorno predefinite (20); se cambi il limite delle carte nuove, scala questo valore nella stessa proporzione | Il numero di schede da ripassare di RWKV cambia a ogni risposta e le schede continuano a scendere sotto l'obiettivo, quindi senza un tetto potresti andare avanti senza mai fermarti. Il limite è il punto di arresto di oggi: le schede escono dal richiamo più basso al più alto; fermati quando lo raggiungi e lascia il resto a domani |
| Passi di apprendimento / Passi di riapprendimento | Lasciare vuoti | I passi sono una regola fissa: rispondi abbastanza volte e la scheda si laurea. In genere servono solo ai pianificatori basati sulla scadenza come FSRS. RWKV stima da sé quando una scheda sbagliata deve tornare; lasciare i passi vuoti gli affida del tutto questo momento |
| Ripassi minimi al giorno | Predefinito 40, un quinto del limite giornaliero di ripassi. Finché oggi non hai fatto questo numero di ripassi, integra con le schede a richiamo più basso anche se tutte sono sopra l'obiettivo; imposta `0` se non lo vuoi | RWKV aggiorna le sue stime solo in base a nuove risposte. Subito dopo aver smaltito un arretrato, per esempio, può mostrare solo una dozzina o due di schede al giorno; se rispondi a troppo poche, non riceve informazioni nuove e anche le schede successive non emergono. Rispondere ogni giorno ad almeno 25–50 schede a richiamo più basso gli dà un campione fresco, e le schede da ripassare iniziano a uscire |
