---
title: "Che cos'è il template di carta Lapis? Cosa va in ogni campo quando Fushi crea una carta e come lo cambio?"
description: "Lapis è il tipo di nota Anki che Fushi crea con un tocco in Impostazioni → Creazione schede quando il tuo obiettivo è Anki (include Lapis 1.7.0; il ripasso predefinito di Fushi usa la sua versione più recente, il tipo di nota Fushi Card): la parola, la lettura, l'audio della parola, la frase di origine, l'audio della frase, lo screenshot o l'animazione, l'accento tonale, la frequenza e la fonte hanno ciascuno il proprio campo, e il tipo di carta predefinito è \"parola + frase\". Cambia le associazioni dei campi in Impostazioni → Creazione schede → Mappatura dei campi e cambia l'aspetto delle carte in \"Stile della carta Lapis\" senza scrivere CSS."
category: "Ripasso e creazione di schede"
order: 59.5
date: 2026-11-30
lang: it
---

Quando tocchi il pulsante più in Fushi, la carta non è un blocco di testo: Fushi compila una serie di campi separati definiti da un tipo di nota Anki (template di carta) chiamato **Lapis**. Una volta che sai cosa va in quale campo, capisci perché la carta ha quell'aspetto e dove andare quando vuoi cambiarla. Per impostazione predefinita Fushi usa il suo [ripasso di Fushi](/faq/srs.it) integrato, le cui carte usano Fushi Card, la versione più recente di Lapis (vedi la fine di questo articolo); questo articolo è pensato soprattutto per chi ha scelto Anki. Per i passaggi di configurazione (installare Anki e collegarlo a Fushi) vedi [Come collego Anki?](/faq/anki.it); per creare la tua prima carta vedi [Come creo carte mentre guardo un anime?](/faq/first-card.it).

## Che cos'è Lapis?

Lapis è un tipo di nota Anki open source di Ruri, itokatsu e kuri (donkuri/lapis su GitHub), rilasciato con licenza GPL-3.0. È pensato per il flusso cerca-e-crea: una singola carta contiene la parola, la lettura, le definizioni, la frase di esempio, l'audio della frase e un'immagine, e il fronte ti mostra il minimo indispensabile: il quadro completo è sul retro.

Fushi include fronte, retro e foglio di stile di Lapis **1.7.0** così come sono, più un piccolo blocco di CSS aggiuntivo che corregge problemi di stile (come un riquadro dell'accento tonale troppo largo o elenchi di definizioni con rientro eccessivo nelle carte più vecchie). Non modifica la struttura originale.

Per crearlo: in **Impostazioni → Creazione schede** tocca **«Crea mazzo Lapis»**. Aggiunge ad Anki un tipo di nota chiamato Lapis e un mazzo chiamato Lapis, e li seleziona come destinazione della creazione; il passaggio Anki della procedura guidata iniziale ti accompagna nella stessa operazione. Se Anki ha già Lapis, Fushi dice «Il tipo di nota e il mazzo Lapis esistono già — selezionati.» e non crea una seconda copia.

Funziona anche un Lapis che hai installato tu: se il nome del tipo di nota contiene «lapis», oppure ha tutti e tre i campi `Expression`, `MainDefinition` e `Sentence`, Fushi lo tratta come Lapis e applica le associazioni predefinite ai **campi non ancora associati**. I campi che hai già associato a mano non vengono toccati.

## Cosa inserisce Fushi in ogni campo?

Queste sono le associazioni di campi di fabbrica di Fushi per Lapis. La colonna di sinistra è il nome del campo Anki, quella centrale è il segnaposto di Fushi (scritto esattamente allo stesso modo in **Impostazioni → Creazione schede → Mappatura dei campi**):

| Campo Lapis | Segnaposto | Cosa ci va |
|---|---|---|
| Expression | `{expression}` | La parola stessa (forma del dizionario, ad es. 食べる) |
| ExpressionFurigana | `{furigana-plain}` | La parola con il furigana |
| ExpressionReading | `{reading}` | La lettura |
| ExpressionAudio | `{audio}` | **Audio della parola**, dalla libreria di audio delle parole che hai installato |
| SelectionText | `{popup-selection-html}` | La parte di una definizione che hai evidenziato nel popup di ricerca, mantenendo i colori e il layout del dizionario |
| MainDefinition | `{glossary-first}` | **Definizione principale**: il dizionario che hai premuto a lungo nel popup, oppure il primo se non ne hai scelto uno |
| Sentence | `{sentence}` | **Frase di origine**: la riga in cui è comparsa la parola, con la parola bersaglio in grassetto |
| SentenceAudio | `{sentence-audio}` | **Audio della frase**: l'audio originale di quella riga nel video, o quella frase di un audiolibro |
| Picture | `{card-image}` | **Immagine della carta**: uno screenshot o un'animazione per i video, la copertina per i libri |
| Glossary | `{glossary}` | Le definizioni di tutti i dizionari |
| PitchPosition | `{pitch-accent-positions}` | Posizione dell'accento tonale (serve un dizionario di accento tonale) |
| PitchCategories | `{pitch-accent-categories}` | Schema dell'accento tonale (heiban, atamadaka, …) |
| Frequency | `{frequencies}` | Le frequenze indicate da ciascun dizionario di frequenza |
| FreqSort | `{frequency-harmonic-rank}` | Un rango di frequenza aggregato, usato da «Riordina le carte nuove per frequenza» |
| MiscInfo | `{source-link} {clip-timestamp}` | **Fonte**: il titolo dell'opera (un link al punto esatto in Fushi) + il tempo della clip |
| IsWordAndSentenceCard | `x` | Interruttore del tipo di carta, vedi la sezione successiva |

**Campi lasciati vuoti di proposito**: DefinitionPicture, SentenceFurigana, Hint, IsClickCard, IsSentenceCard e IsAudioCard. Lasciare vuoto SentenceFurigana è ciò che raccomanda lo stesso Lapis (il furigana della frase ti mostrerebbe le letture sul fronte); gli altri tre campi `Is…` sono interruttori del tipo di carta e va compilato solo uno alla volta.

Qualche dettaglio in più:

- **Screenshot o animazione**: scegli in «Immagine carta video» in **Impostazioni → Creazione schede → Media delle carte**: «Screenshot al momento del mining», «Screenshot all'inizio del sottotitolo», «GIF animata (clip sottotitolo)» o «Clip video con audio». Il formato dell'animazione può essere AVIF, WebP o GIF; «Qualità immagine / GIF» e «Qualità audio» si trovano nella stessa pagina.
- **Clip video con audio** richiede un tipo di nota in grado di riprodurre video: adatta Lapis in «Adattamento riproduzione video» nella stessa pagina. Senza l'adattamento Fushi ripiega su GIF + audio e ti avvisa con «Questo tipo di nota non è adattato per i video…». Se ripassi con AnkiMobile su iPhone, imposta «Formato della clip video» su MP4 (AnkiMobile non riproduce WebM).
- **Audio della frase tagliato all'inizio o alla fine**: regola «Margine audio prima della frase» e «Margine audio dopo la frase». Il margine non invade mai la riga precedente o successiva.
- **Una battuta distribuita su più sottotitoli**: selezionali tutti nell'elenco dei sottotitoli prima di creare la carta, e la frase e il suo audio copriranno l'intero intervallo.
- **Campi di accento tonale o frequenza vuoti**: di solito il dizionario corrispondente non è installato. Il [pacchetto consigliato](/faq/pack.it) della procedura guidata iniziale include dizionari giapponesi di accento tonale e di frequenza.

## Come passo da uno all'altro dei cinque tipi di carta di Lapis?

Lapis usa alcuni campi interruttore per decidere cosa mostra il fronte. La regola: **inserisci qualsiasi cosa (per convenzione `x`) in al massimo uno di essi e lascia vuoti gli altri.**

| Interruttore compilato | Il fronte mostra |
|---|---|
| Nessuno | **Carta parola**: solo la parola |
| IsWordAndSentenceCard (predefinito di Fushi) | **Carta parola + frase**: la parola, con sotto la frase di origine come indizio |
| IsSentenceCard | **Carta frase**: l'intera frase: la capisci? |
| IsClickCard | **Carta a tocco**: prima la parola; toccala (o premi C) per passare alla frase |
| IsAudioCard | **Carta audio**: la frase con il suo audio, con la parola bersaglio in grassetto sostituita da [...] |

Il predefinito di Fushi è parola + frase: niente audio sul fronte, solo la parola e la frase da cui proviene, così un ripasso verifica «vedendo questa parola in un contesto reale, ricordo la sua lettura e il suo significato?». Perché l'audio resta fuori dal fronte è spiegato in [Come uso Anki?](/faq/anki-basics.it)

Per cambiare il tipo di carta, vai in **Impostazioni → Creazione schede → Mappatura dei campi**, tocca il campo e digita `x` nella casella di inserimento oppure svuotala. (Quella finestra permette di scegliere un segnaposto dall'elenco o di digitare testo direttamente; anche combinazioni come i due segnaposto di MiscInfo si scrivono lì.) Le associazioni dei campi riguardano solo le carte che crei **da ora in poi**; le carte già in Anki vanno modificate nel browser di Anki.

## Come cambio l'aspetto delle carte Lapis in Fushi?

**Impostazioni → Creazione schede → Stile della carta Lapis** è un editor che non richiede di scrivere CSS. (Compare solo con AnkiConnect e AnkiDroid; AnkiMobile non permette di modificare i tipi di nota, quindi su iPhone questa voce non c'è.)

- **Editor visuale**: in alto un'anteprima dal vivo della carta Lapis, commutabile tra fronte e retro. Tocca una parte qualsiasi dell'anteprima (parola, lettura, frase, riquadro delle definizioni, definizione principale, …) per selezionarla, poi regola sotto dimensione del carattere, colore del testo, evidenziazione dello sfondo, grassetto, allineamento, altezza di riga, margine e spaziatura interna, bordo e raggio degli angoli.
- **Layout**: usa gli interruttori di layout propri di Lapis, così sia Anki desktop sia quello mobile lo rispettano: «Posizione immagine» (a sinistra della parola / a destra della parola / dentro la frase), «Posizione frase» (sopra / sotto le definizioni) e «Pulsanti audio» (accanto alla lettura / dentro la frase / fissati in basso).
- **Aree personalizzate**: mostrano campi esistenti in un'altra posizione della carta (parte alta della carta, sotto la parola, sotto la frase, sotto le definizioni, parte bassa della carta). Solo visualizzazione: nessun campo Anki viene aggiunto o eliminato.
- **Scala font carte**, **CSS personalizzato**, **CSS avanzato**: scala tutte le dimensioni dei caratteri in una volta o aggiungi il tuo CSS (finisce in una sezione utente protetta del foglio di stile).

Niente arriva ad Anki finché non tocchi **«Applica stile ad Anki»**, e Fushi fa prima un backup. Se Fushi si accorge che il template Lapis in Anki è stato modificato a mano, ti chiede conferma prima di sovrascriverlo («Template modificato in Anki»). Se qualcosa si rompe, ci sono tre modi per tornare indietro: **«Backup template Lapis»** per salvare tu stesso una copia, **«Ripristina da backup»** e **«Ripristina Lapis di fabbrica»** (sovrascrive lo stile e i template di fronte e retro con la versione integrata e reimposta la scala dei font, il CSS personalizzato e le aree personalizzate; i dati delle tue carte non vengono toccati).

## Devo usare per forza Lapis?

No. Scegli un altro mazzo e un altro tipo di nota in **Impostazioni → Creazione schede**, poi assegna un segnaposto a ogni campo in «Mappatura dei campi». Ogni segnaposto della tabella qui sopra funziona con qualsiasi tipo di nota, e ce ne sono altri, come «Titolo del documento» e «Frase del sottotitolo». Tieni presente che:

- il **primo campo** del tipo di nota deve essere associato, altrimenti Anki rifiuta la carta («The first field of the selected note type is empty…»);
- dopo aver cambiato tipo di nota, se nessuna delle vecchie associazioni appartiene al nuovo, Anki rifiuta comunque la carta: riassocia i campi;
- l'editor «Stile della carta Lapis» capisce solo Lapis; per gli altri template, cambia l'aspetto da solo in Anki.

Nel dubbio con Anki, usa Lapis: è il template predefinito di Fushi per Anki, le associazioni di fabbrica funzionano subito, «Riordina le carte nuove per frequenza» può usare direttamente il suo campo FreqSort, e l'editor di stile e il backup/ripristino esistono solo per lui.

## E il ripasso di Fushi?

Con l'impostazione predefinita, il ripasso integrato di Fushi ([Posso ripassare senza Anki?](/faq/srs.it)), le carte usano il tipo di nota **Fushi Card**, la versione più recente del template Lapis, con campi che corrispondono a quelli di Lapis per significato e uno storico dei ripassi che viaggia con la carta. Quando sposti un vecchio mazzo Lapis da Anki al ripasso di Fushi, puoi spuntare «Converti le vecchie note Lapis in Fushi card».
