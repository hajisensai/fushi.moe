---
title: "Come funziona il popup di ricerca di Fushi? Ricerca al tocco, ricerca al passaggio del mouse, ricerche nel popup, creare schede con il più"
description: "Tocca una parola mentre guardi anime o leggi light novel e manga e si apre il popup di ricerca: più dizionari nell'ordine che scegli, verbi e aggettivi riportati alla forma del dizionario, parole di una definizione su cui toccare per cercare ancora, un altoparlante per l'audio della parola e un più che crea una scheda nel ripasso di Fushi (o in Anki). Questa pagina illustra ogni pulsante e impostazione."
category: "Ricerca e dizionari"
order: 120
date: 2026-11-30
lang: it
---

Ogni ricerca in Fushi finisce nello stesso posto: il **popup di ricerca**. Il lettore, i sottotitoli dei video, il testo OCR dei manga, l'overlay dei galgame, la pagina di ricerca della schermata iniziale, la ricerca globale su desktop e l'estensione del browser aprono tutti lo stesso popup: stesso ordine dei dizionari, stesso layout, stesso pulsante più per creare schede. Lo impari una volta e lo conosci ovunque.

Se non hai ancora installato i dizionari, leggi prima [Come importo i dizionari?](/faq/dictionaries.it) oppure installa subito il [pacchetto consigliato](/faq/pack.it); un popup vuoto quasi sempre significa che non è ancora caricato nessun dizionario.

## Come avviare una ricerca: tocco, passaggio del mouse, Shift

| Dove | Come |
|---|---|
| Testo del lettore, sottotitoli di video / anime, testo OCR dei manga, overlay dei dialoghi dei galgame | **Tocca** la parola |
| Desktop (Windows / macOS / Linux) con «Cerca al passaggio» attivo | **Fermati** con il mouse su un carattere, senza cliccare |
| Estensione del browser (qualsiasi pagina web) | **Tieni premuto Shift** e passa sopra la parola; vedi [Come cerco le parole nel browser?](/faq/browser-lookup.it) |
| Pagine web del modulo «Browser» integrato di Fushi | **Tocca** la parola |
| La pagina di ricerca della schermata iniziale | Scrivi o incolla del testo, poi tocca una parola al suo interno |

Quello che tocchi è una **posizione**, non una parola: Fushi prende un tratto di testo che parte dal carattere toccato e lo passa al motore dei dizionari per una ricerca della corrispondenza più lunga; la voce corrispondente più lunga compare per prima. Tocca il 食 di 食べられなかった e ottieni 食べる; tocca la べ e la corrispondenza parte da べ. Toccare il primo carattere di una parola dà i risultati migliori.

Le impostazioni dell'avvio si trovano in **Impostazioni → Ricerca → Attivatore della ricerca**:

- **Cerca al passaggio**: cerca automaticamente quando il mouse si ferma su un carattere; non serve cliccare né tenere premuto Shift. Attiva al massimo un livello di popup. Solo desktop. Disattivata per impostazione predefinita.
- **Riprendi uscendo dalla ricerca**: dopo una ricerca al passaggio in un video, spostando il puntatore fuori dal sottotitolo il popup si chiude e la riproduzione riprende. Attiva per impostazione predefinita; vale solo per le ricerche avviate col passaggio del mouse.
- **Scansiona testo non giapponese**: quando è disattivata, la selezione si ferma ai caratteri non giapponesi invece di inglobare le lettere latine o le cifre vicine. Attiva per impostazione predefinita. Lasciala attiva se studi una lingua diversa dal giapponese.
- **Numero massimo di lemmi nei risultati**: quanti lemmi elenca una ricerca. Meno significa un popup più corto; di più mostra più candidati del tipo «potrebbe essere anche questa parola».

Inoltre, «Pausa alla ricerca» in **Impostazioni → Ricerca → Pronuncia e feedback** (attiva per impostazione predefinita) mette in pausa il video o l'audiolibro mentre cerchi e riprende quando chiudi il popup.

## Cosa c'è nel popup: più dizionari, note di flessione, accento, frequenza

Una voce si legge più o meno dall'alto in basso così:

1. **Lemma e lettura**, con accanto un **altoparlante** (riproduci l'audio della parola) e un **più** (crea una scheda).
2. **Tag di deflessione**: hai toccato 食べられなかった, la voce è 食べる, e piccoli tag nel mezzo mostrano le trasformazioni attraversate (potenziale, negativo, passato…). I tag con una spiegazione ne mostrano l'anteprima al passaggio e fissano una breve nota di grammatica al clic.
3. **Accento tonale (pitch accent)**: solo con un dizionario di accenti installato; linee alto/basso disegnate sopra la lettura, seguite da numeri come `[0]` o `[2]`; vedi [Come mostro l'accento tonale del giapponese?](/faq/pitch-accent.it)
4. **Frequenza**: solo con un dizionario di frequenza installato; la posizione della parola in ciascuna lista di frequenza; vedi [Che cos'è un dizionario di frequenza?](/faq/frequency.it)
5. **Definizioni** di ogni dizionario di termini, un dizionario dopo l'altro, nell'ordine impostato nella gestione dei dizionari.

Con molti dizionari il popup si allunga. Alcuni interruttori in **Impostazioni → Ricerca → Contenuto voci** sono fatti proprio per questo:

- **Comprimi dizionari** (attivo per impostazione predefinita): ogni dizionario parte compresso; tocca il suo titolo per espanderlo. Insieme a «Espansione automatica righe» puoi tenere espanse la prima riga o le prime due e comprimere il resto.
- **Max colonne dizionario (auto-fill)**: dispone i riquadri dei dizionari su più colonne negli schermi larghi; gli schermi stretti usano automaticamente meno colonne.
- **Glossari compatti**: mostra le voci del glossario su una sola riga, separate da « | », invece di una per riga.
- **Mostra tag delle espressioni**: mostra i tag di categoria grammaticale / uso sui lemmi.

L'ordine dei dizionari, il nasconderli e la compressione per dizionario sono in **Impostazioni → Ricerca → Dizionari**; font e colori sono in «Stile dizionario», dove ogni dizionario può avere il proprio stile.

### Deflessione: perché una parola flessa trova comunque la forma del dizionario

I verbi e gli aggettivi giapponesi si flettono molto e i dizionari riportano solo la forma base. Il motore dei dizionari di Fushi include **regole di deflessione**: ripercorre all'indietro, passo dopo passo, il testo toccato (なかった → ない → il tema prima della negazione → forma base), cerca ogni candidato, mette i risultati trovati nell'esito e mostra il percorso come i tag descritti sopra.

Non vale solo per il giapponese. Fushi ha regole di deflessione per più di una dozzina di lingue, tra cui giapponese, inglese, tedesco, francese, spagnolo, coreano, arabo e latino; l'inglese gestisce inoltre le forme irregolari e i phrasal verb (gave up → give up). Le lingue senza regole si possono comunque cercare, basta indovinare la forma base. Quali lingue puoi cercare dipende dai dizionari che importi; vedi [È solo per il giapponese?](/faq/languages.it)

## Toccare le parole dentro il popup: ricerca ricorsiva (annidata)

Una definizione contiene un'altra parola che non conosci? **Toccala direttamente nel popup.** Fushi sovrappone un nuovo popup a quello attuale e cerca la nuova parola; puoi continuare a toccare dentro quello e scendere livello dopo livello. Gli utenti di Yomitan lo chiamano ricerca ricorsiva.

- Finché è aperto un popup figlio, toccare un punto qualsiasi del popup genitore (compreso il testo della definizione) prima **chiude i popup sopra di esso** e ti riporta a quel livello; solo dopo, toccare una parola nel popup genitore cerca qualcosa di nuovo. Un tocco accidentale su un livello inferiore non scarta mai il livello che stai leggendo.
- I link di rimando che i dizionari MDX inseriscono nelle definizioni («→ vedi …») rieseguono anch'essi la ricerca nel popup invece di portarlo altrove.
- Nelle schermate di ricerca autonome, come la pagina di ricerca iniziale o la ricerca dagli appunti, la barra superiore del popup ha anche i pulsanti «Indietro» e «Avanti» per spostarti tra le parole cercate.
- Anche la ricerca globale su desktop (la scheda di ricerca fuori da Fushi) supporta l'annidamento; vedi [Posso cercare parole in qualsiasi app del mio computer?](/faq/global-lookup.it)

L'unica eccezione è «Cerca al passaggio»: il passaggio del mouse attiva al massimo un livello di popup, altrimenti scorrere il mouse su una definizione scatenerebbe una catena di popup. Per continuare a scendere, tocca.

## Creare schede con il più: un tocco, una scheda

Il **più** accanto a una voce è il pulsante per creare schede. Per impostazione predefinita le schede vanno nel [ripasso di Fushi](/faq/srs.it) integrato, senza bisogno di Anki; se preferisci continuare a usare Anki, imposta la **Destinazione del mining** su **Anki** in **Impostazioni → Creazione schede** e collegalo (vedi [Come collego Anki?](/faq/anki.it)); anche la barra superiore del popup di ricerca può cambiarla temporaneamente. Una scheda riporta automaticamente lemma, lettura, definizione, audio della parola, accento tonale e frequenza, più la **frase** in cui eri, uno screenshot o una clip video e l'audio originale; cosa va in quale campo lo decide **Impostazioni → Creazione schede → Mappatura dei campi**. Il tipo di nota predefinito «Scheda Fushi» del ripasso di Fushi e il mazzo Lapis che Fushi crea per Anki non richiedono alcuna configurazione.

Alcuni dettagli che si perdono facilmente:

- **Usare la definizione di un dizionario specifico come definizione principale**: tieni premuto il titolo di quel dizionario; diventa in grassetto con il colore d'accento per indicare che è selezionato. Crea la scheda adesso e il campo della definizione principale userà quel dizionario invece del primo.
- **La parola è già stata aggiunta**: il più diventa un ✓. Toccandolo puoi scegliere: quale scheda esistente sovrascrivere, visualizzarla / aprirla nel ripasso di Fushi (aprirla in Anki se usi Anki), aggiungere una nuova scheda duplicata o annullare.
- **Frase sbagliata / ne vuoi una in più**: «**Mining avanzato**» nel popup apre un pannello in cui puoi «Aggiungi precedente», «Aggiungi successiva» o «Modifica frase», e ascoltare l'anteprima dell'audio se presente; poi premi «Conferma mining». Puoi anche «Aggiungi questa frase alla carta» per più frasi e farne una sola scheda.
- **Usi Anki e non è in esecuzione**: la scheda non va persa; resta nella coda in sospeso e viene inviata la prossima volta che Anki è raggiungibile.

La guida completa alla prima scheda è in [Come creo la mia prima scheda?](/faq/first-card.it); il ripasso è trattato in [Posso ripassare senza Anki?](/faq/srs.it); se usi Anki, le impostazioni consigliate sono in [Cosa devo impostare in Anki dopo averlo collegato?](/faq/anki-basics.it)

## Tastiera, mouse e gamepad

- La **rotellina del mouse** scorre il popup; **Alt + rotellina** salta alla voce precedente / successiva. La velocità di scorrimento è «Velocità di scorrimento popup» in Impostazioni → Ricerca.
- Il gruppo di scorciatoie «Popup dizionario» (funziona mentre il puntatore è sopra un popup del dizionario) contiene «Riproduci audio della parola», «Crea carta (mining)», «Voce precedente» e «Voce successiva»; puoi riassegnarle in **Impostazioni → Generale → Tastiera e gamepad → Scorciatoie**.
- Sul gamepad, la croce direzionale su/giù cambia voce per impostazione predefinita.
- Sul telefono puoi far scorrere via il popup con uno swipe; se lo swipe lo chiude, la sensibilità dello swipe e l'«Animazione di chiusura del popup» si trovano tutti in Impostazioni → Ricerca → Finestra popup.

## Popup troppo grande, troppo piccolo o che copre il testo

**Impostazioni → Ricerca → Finestra popup**:

- **Larghezza massima popup / Altezza massima del popup**: dimensione del popup; su desktop, trascinare l'angolo in basso a destra del popup cambia anch'esso questi valori. Romanzi, manga e video li condividono.
- **Popup ancorato in basso**: invece di seguire la parola, fissa il popup come pannello a tutta larghezza nella parte bassa dello schermo. Si può attivare per contesto (Ancora nei romanzi / Ancora nei manga / Ancora nei video / Ancora nei giochi); ottimo per leggere romanzi sul telefono in verticale.
- **Scorrimento istantaneo del popup**: per gli schermi e-ink; il popup salta di una distanza fissa senza animazione di scorrimento.
- Nei romanzi verticali il popup viene posizionato a sinistra o a destra della colonna corrente per non coprire la colonna che stai leggendo.

## Problemi comuni

- **Toccare non fa nulla / il popup è vuoto**: controlla che i dizionari siano importati e non nascosti; scrivi una parola comune nella pagina di ricerca iniziale: se anche lì non trova nulla, è un problema di dizionario.
- **Il risultato è sempre un solo carattere**: probabilmente hai toccato il centro o la fine della parola; tocca il suo primo carattere, oppure ti manca un dizionario per quel tipo di parola.
- **Il testo nel popup è troppo piccolo**: la barra superiore del popup ha pulsanti per ingrandire / ridurre il testo del dizionario, e nelle Impostazioni c'è «Dimensione carattere dizionario».
- **Più dizionari ripetono lo stesso contenuto**: sposta più in basso quelli che leggi di rado e comprimili; vedi [Come importo i dizionari?](/faq/dictionaries.it)
