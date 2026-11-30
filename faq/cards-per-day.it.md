---
title: "Quante carte nuove al giorno? Quanto tempo dedicare al ripasso? Che fare con un arretrato?"
description: "Se crei schede mentre guardi anime, bastano 5–20 carte nuove al giorno e 15–30 minuti di ripasso, e una ritenzione obiettivo del 70–80% riduce sensibilmente il carico di ripasso. Le carte nuove decidono il tuo carico di ripasso due o tre settimane dopo, e averne troppe è il motivo principale per cui si smette di ripassare; con un arretrato, metti in pausa le carte nuove e smaltiscilo un po' ogni giorno. Vale per il ripasso integrato di Fushi e per Anki."
category: "Metodo di studio"
order: 403
date: 2026-11-30
lang: it
---

Quasi tutti quelli che iniziano con la ripetizione dilazionata ([ripasso di Fushi](/faq/srs.it) o Anki) fanno lo stesso errore: in una giornata motivata aggiungono decine o un centinaio di carte nuove, due o tre settimane dopo ogni sessione si apre con centinaia di ripassi in scadenza, e un giorno smettono semplicemente di aprire i ripassi. Questa pagina spiega quante carte aggiungere, quanto ripassare e come riprendersi quando si è accumulato un arretrato. Le impostazioni di pianificazione sono in [Che cos'è il ripasso di Fushi?](/faq/srs.it) e [Perché la pianificazione RWKV è migliore?](/faq/rwkv.it) (per Anki, vedi [Come si usa Anki?](/faq/anki-basics.it)); questa pagina riguarda solo il volume.

## Quante carte nuove al giorno?

**Si consigliano 5–20 carte nuove al giorno**, lo stesso intervallo indicato dalla [guida all'immersione](/it/immersion). Dove ti collochi dipende da quanto tempo di ripasso riesci a ritagliarti in modo affidabile ogni giorno:

- Poco tempo o appena iniziato: 5–10.
- Circa mezz'ora di ripasso al giorno: 10–20.
- Se vuoi di più: mantieni il ritmo per uno o due mesi, osserva dove si assesta il carico di ripasso e poi aumenta gradualmente.

Nelle impostazioni del mazzo del ripasso di Fushi si chiama «Carte nuove al giorno» (nelle opzioni del mazzo di Anki è Nuove carte/giorno, predefinito 20). È un tetto, non una quota da raggiungere: studiarne solo 5 oggi va benissimo.

Perché tanta moderazione? Perché **il numero di carte nuove non decide il lavoro di oggi, ma il tuo lavoro quotidiano nelle settimane seguenti.** Dopo aver imparato una carta, questa ritorna più volte nelle settimane successive, a intervalli crescenti. Ogni carta in più che aggiungi oggi diventa una serie di ripassi distribuiti nelle prossime settimane. Il carico di ripasso resta quindi sempre indietro di due o tre settimane rispetto alle carte nuove; quando senti che «sono tanti ripassi», le carte in eccesso sono arrivate da un pezzo, ed è per questo che troppe carte nuove sono il motivo per cui la maggior parte delle persone smette di ripassare.

## Quanto devo ripassare ogni giorno?

**Da 15 a 30 minuti al giorno, fatti bene.** Vale più di una sessione occasionale di due ore, perché la ripetizione dilazionata dipende dal ripasso nel giorno di scadenza: saltare qualche giorno fa molto più male che fare un po' meno ogni giorno.

Alcune abitudini pratiche:

- **Prima i ripassi, poi le carte nuove.** Smaltisci ciò che è in scadenza e aggiungi carte nuove solo se hai ancora energia.
- **Nei giorni no, solo cinque minuti.** Cinque minuti contano. Andare piano va benissimo purché non ti fermi: una volta rotta l'abitudine, ripartire costa molto più di quanto si pensi.
- **Non angosciarti durante il ripasso.** «Ancora» e «Buono» sono gli unici pulsanti che ti servono; se una carta non ti viene, premi Ancora invece di fissarla per mezzo minuto.
- **Tieni d'occhio il tempo per carta.** Se una carta richiede regolarmente un'eternità, di solito il problema è la carta stessa (frase troppo difficile, definizione troppo lunga), non la tua memoria.

## Controllare il carico con la ritenzione obiettivo

I pianificatori hanno un'impostazione di ritenzione: la percentuale di carte che vuoi ricordare quando compaiono. Più la alzi, più spesso tornano le carte e più grande è il carico; se la abbassi un po', gli intervalli si allungano e i ripassi diminuiscono, a costo di più carte che non ricordi quando si presentano.

La guida all'immersione suggerisce di **impostarla al 70–80%**. Il ragionamento: se impari mentre guardi, ricevi moltissimo input al di fuori dei ripassi e incontrerai di continuo molte di queste parole in serie e libri, quindi i ripassi non devono mantenere da soli ogni carta con un tasso di richiamo altissimo. Affida quella parte del lavoro all'input e ripassare diventa molto più leggero. Una volta che se ne occupa il pianificatore, smetti di modificare il calendario a mano e fidati degli intervalli calcolati.

**Ripasso di Fushi** ([Che cos'è il ripasso di Fushi?](/faq/srs.it)): «Ritenzione obiettivo» nelle impostazioni del mazzo è questo parametro, e sia RWKV (predefinito) sia FSRS-7 (opzionale) pianificano in base a esso; «Carte nuove al giorno» è nella stessa pagina. Nei mazzi FSRS-7 puoi attivare «Adatta le carte nuove al carico di ripasso» così escono meno carte nuove quando ce ne sono molte in scadenza; i mazzi RWKV non si adattano al carico e mostrano sempre l'intero limite di carte nuove, e una ritenzione obiettivo superiore al tuo tasso reale di risposte corrette fa esplodere i ripassi: vedi [Perché la pianificazione RWKV è migliore?](/faq/rwkv.it).

**Se preferisci continuare con Anki**: se usi ancora il vecchio algoritmo predefinito di Anki, la prima cosa da fare è passare a **FSRS** (procedura in [Come si usa Anki?](/faq/anki-basics.it)). FSRS prevede quando dimenticherai in base alla tua cronologia di ripasso e ottiene la stessa ritenzione con meno ripassi; in Anki l'impostazione sopra si chiama «ritenzione desiderata» (desired retention).

## Funzioni di Fushi che aiutano a controllare il volume

- **Prima le parole comuni**: con il ripasso di Fushi, imposta l'«Ordine delle carte nuove» del mazzo su «Per frequenza» e le carte nuove usciranno secondo il rango di frequenza salvato su ogni carta al momento della creazione, con le parole comuni per prime. Così la decina di carte che impari ogni giorno sono sempre le parole più comuni, e quelle rare passano in fondo: impararle più tardi, o mai, costa poco. Con Anki, «Riordina le carte nuove per frequenza» in **Impostazioni → Creazione schede** riscrive l'ordine di apprendimento delle carte nuove di un mazzo in modo che le parole comuni vengano prima; le carte di ripasso non vengono mai toccate. La fonte della frequenza possono essere i tuoi dizionari di frequenza installati o il campo FreqSort di Lapis; puoi vedere prima un'anteprima e, se serve, «Annulla ultimo riordino», e con «Riposiziona automaticamente dopo il mining» attivo Fushi riordina il mazzo circa 30 secondi dopo l'ultima carta creata. Lato Anki entrambe le funzioni richiedono AnkiConnect (Anki desktop); inoltre, se le opzioni del mazzo di Anki usano un ordine casuale delle carte nuove, il riordino non ha effetto: imposta l'ordine di raccolta/ordinamento delle carte nuove su sequenziale.
- **Mining in blocco** (Anki): quando è attivo, le carte vengono salvate prima sul dispositivo e inviate insieme ad Anki più tardi. Comodo per creare carte dal telefono mentre guardi e occuparsene poi al computer, e per eliminare le carte create d'impulso prima che vengano inviate.
- **Più righe in una carta**: quando una battuta si estende su più sottotitoli, selezionali insieme nell'elenco dei sottotitoli e crea una sola carta invece di più.
- **Crea meno**: il controllo del volume più efficace avviene nel momento in cui crei la carta. Crea solo frasi con esattamente una parola sconosciuta e salta quelle che non capisci affatto; vedi [Che cos'è il sentence mining?](/faq/sentence-mining.it)

## Che fare con un arretrato?

Si sono accumulati centinaia o migliaia di ripassi? Niente panico, e non eliminare il mazzo per ricominciare da capo. Procedi in quest'ordine:

1. **Ferma prima le carte nuove.** Imposta per ora a 0 il limite di carte nuove al giorno del mazzo, oppure smetti per un po' di creare carte in Fushi. Finché arrivano carte nuove, l'arretrato non fa che crescere.
2. **Stabilisci una quantità giornaliera di ripasso** e smaltiscila in alcuni giorni o in una o due settimane. Smaltire centinaia di carte in un giorno stanca e invita a rispondere con superficialità; il tuo tempo di ripasso abituale basta.
3. **Fai per prime le carte scadute più di recente.** Le carte in ritardo da molto sono probabilmente già dimenticate e un giorno o due in più cambiano poco; quelle appena scadute traggono il massimo vantaggio da un ripasso puntuale. I mazzi RWKV del ripasso di Fushi ignorano le date di scadenza e mostrano già per prime le carte che hai più probabilità di dimenticare, quindi lì puoi saltare questo passaggio.
4. **Premi Ancora quando non ricordavi.** Dopo un arretrato molte carte non torneranno alla mente: è normale. Non premere Buono solo per non vederle più. Il pianificatore (RWKV, FSRS) ripianifica in base alle tue risposte reali.
5. **Occupati delle carte inutili.** Se una carta non sembra più valerne la pena (troppo rara, frase troppo difficile, creata per sbaglio), sospendila o eliminala nel ripasso di Fushi (o in Anki) invece di spenderci tempo di ripasso.
6. **Reintroduci le carte nuove quando l'arretrato è sparito**, partendo più in basso di prima: se eri a 20, comincia da 10 e aumenta quando tutto è stabile.

Un arretrato nasce quasi sempre da troppe carte nuove o da una pausa di qualche giorno. Una volta smaltito, punta a un po' ogni giorno anziché riempire di nuovo il limite.

## Domande frequenti

- **I mazzi già pronti e le mie carte vanno contati separatamente?** Contali insieme. Che le carte vengano da un mazzo per principianti come Kaishi o dal mining di anime, mantieni il totale di carte nuove al giorno nell'intervallo 5–20. All'inizio il mazzo già pronto può occupare la maggior parte dei posti; quando il vocabolario di base è a posto, cedili gradualmente alle tue carte.
- **Posso studiare di più nel fine settimana?** Guarda di più e ricevi più input, certo, ma evita di raddoppiare di colpo le carte nuove: torneranno tutte insieme in pochi giorni due o tre settimane dopo.
- **È normale che il tempo di ripasso continui a crescere?** Per un po' all'inizio il carico di ripasso sale insieme alle carte nuove, poi si stabilizza gradualmente. Se continua a salire oltre quello che riesci a sostenere, abbassa il limite di carte nuove.
