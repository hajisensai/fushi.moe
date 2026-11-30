---
title: "Come mostra Fushi l'accento tonale del giapponese? Di quale dizionario ho bisogno?"
description: "L'accento tonale proviene da un dizionario di intonazione: installa un dizionario di intonazione in formato Yomitan e il popup di ricerca disegna linee alto/basso sopra la lettura insieme alla posizione dell'accento, come [0] o [1]. Quando crei una scheda, l'intonazione e la sua categoria (heiban / atamadaka / nakadaka / odaka) finiscono sulla scheda, e le schede Lapis colorano la parola in base al tipo."
category: "Ricerca e dizionari"
order: 121
date: 2026-11-30
lang: it
---

Il giapponese è una lingua ad **accento tonale**: la stessa sequenza di kana può essere parole diverse a seconda del punto in cui l'intonazione sale e scende. はし letto basso-alto è «ponte», alto-basso è «bacchette». I libri di testo raramente lo insegnano in modo sistematico, e se impari da anime e light novel hai solo l'orecchio, ed è per questo che molti studenti suonano ancora «stranieri» dopo anni.

Fushi può disegnare l'accento tonale di ogni parola direttamente nel popup di ricerca e portarlo sulla scheda quando la crei ([ripasso di Fushi](/faq/srs.it) o Anki). C'è un solo prerequisito: **installare un dizionario di intonazione**.

## Prima alcuni termini: nucleo dell'accento, heiban, atamadaka, nakadaka, odaka

L'accento tonale del giapponese di Tokyo (la lingua standard) si può descrivere con un solo numero: la **mora dopo la quale l'intonazione scende** (il nucleo dell'accento).

| Numero | Nome | Schema | Esempio |
|---|---|---|---|
| `[0]` | Heiban (piatto) | Prima mora bassa, poi alto fino in fondo; una particella seguente resta alta | さくら [0] |
| `[1]` | Atamadaka (testa alta) | Prima mora alta, scende dalla seconda | いのち [1] |
| `[2]` o più, sotto il numero di more | Nakadaka (centro alto) | Prima mora bassa, sale, poi scende dopo una mora centrale | おかし [2] |
| Pari al numero di more | Odaka (coda alta) | Sale come l'heiban, ma una particella seguente scende | はな (fiore) [2] |

Verbi e aggettivi di solito non si dividono in questi quattro tipi: sono semplicemente accentati o non accentati. Quelli accentati si chiamano **kifuku**, quelli non accentati sono heiban.

Le more si contano in kana: le piccole ゃゅょ non contano da sole e si fondono con il kana precedente (きょ è una mora), mentre il segno di vocale lunga ー, la っ piccola e la ん contano ciascuna come una mora.

Non serve memorizzare questa tabella: Fushi trasforma i numeri in linee e categorie visibili. Ma sapere che `[0]` è heiban e `[1]` è atamadaka ti permette di leggere il popup a colpo d'occhio.

## Di quale dizionario hai bisogno

I dati di intonazione provengono da **dizionari di intonazione in formato Yomitan**: contengono record `pitch` (lemma + lettura + posizione dell'accento) nel `term_meta_bank` di Yomitan, non un blocco di testo di definizioni. Una volta importati, Fushi li inserisce nel gruppo «Dizionari di intonazione» in **Impostazioni → Ricerca → Dizionari**.

- Se hai installato il [pacchetto consigliato](/faq/pack.it), un dizionario di intonazione è già incluso.
- Per aggiungerne uno tu stesso, trova un dizionario di intonazione mantenuto liberamente dalla community di Yomitan (uno zip) e importalo nella gestione dei dizionari; i passaggi sono in [Come importo i dizionari](/faq/dictionaries.it). Uno basta; due o tre possono confrontarsi a vicenda.
- **I dizionari MDX non possono fornire intonazione strutturata**: alcuni dizionari monolingue MDX scrivono «［0］» o segni di intonazione nelle definizioni, ma è solo parte del testo della definizione. Fushi non lo riconosce come dati di intonazione e non compare alcuna sezione di intonazione. Per le linee alto/basso, installa un dizionario di intonazione in formato Yomitan.
- **I dizionari IPA** appartengono alla stessa famiglia: Yomitan ha una modalità `ipa` (comune per l'inglese e altre lingue) che memorizza trascrizioni fonetiche. Fushi le mostra nello stesso punto dell'accento tonale, come tag aggiuntivo in stile `[ˈwɔːtər]` accanto alla lettura, così le altre lingue hanno la loro pronuncia nello stesso posto.

## Come appare l'accento tonale nel popup

Con un dizionario di intonazione installato, ogni voce riceve una sezione «intonazione» sotto la lettura:

- **La lettura è divisa in more**, ciascuna con una linea sopra o sotto: le more alte hanno la linea in alto, quelle basse in basso, e la mora in cui l'intonazione scende ha un angolo verso il basso. Quello che vedi è il profilo intonativo della parola.
- **Segue un numero**, ad es. `[0]` o `[3]`: la posizione dell'accento descritta sopra.
- **Le parole con più intonazioni ammesse** (letture più antiche e più recenti, per esempio) ottengono più righe.
- **Ogni riga riporta il dizionario di origine.** Quando più dizionari di intonazione danno esattamente lo stesso risultato, si fondono in una sola riga con un unico tag «Intonazione · N» (N = numero di dizionari); passa il cursore per vedere quali sono, oppure tocca su uno schermo touch per espandere il nome di ciascun dizionario.

«**Deduplica accenti tonali**» in **Impostazioni → Ricerca → Contenuto voci** (attivo per impostazione predefinita) decide come trattare le ripetizioni: finché è attivo, ogni schema di intonazione viene mostrato una sola volta e un secondo dizionario che dice anch'esso `[0]` non disegna un'altra riga; disattivalo e ogni dizionario mostra il proprio. Con un solo dizionario di intonazione l'interruttore non cambia nulla.

Il carattere e i colori della sezione di intonazione si possono cambiare separatamente in **Impostazioni → Ricerca → Stile dizionario** (l'editor di stile ha una parte «Accento tonale»).

## Come l'intonazione arriva sulla scheda alla creazione

Quando tocchi il più per creare una scheda, l'intonazione produce due valori di campo utilizzabili:

| Segnaposto | Contenuto |
|---|---|
| `{pitch-accent-positions}` | L'elenco delle posizioni dell'accento (numeri come `[0]`, `[2]`; vengono unite anche le trascrizioni dei dizionari IPA) |
| `{pitch-accent-categories}` | Le categorie: heiban, atamadaka, nakadaka, odaka, kifuku |

Esiste anche un `{phonetic-transcriptions}` separato che contiene solo IPA.

Con il **mazzo Lapis** che Fushi crea con un tocco, questi sono già associati: `PitchPosition` ← `{pitch-accent-positions}` e `PitchCategories` ← `{pitch-accent-categories}`; non c'è nulla da configurare. Con un tipo di nota tuo, associa i campi corrispondenti a questi segnaposto in **Impostazioni → Creazione schede → Mappatura dei campi**.

Quando più dizionari danno la stessa intonazione, la creazione usa lo stesso risultato unito che mostra il popup, quindi cinque dizionari di intonazione non mettono cinque `[0]` identici sulla tua scheda.

## Come appare sulla scheda: grafici di intonazione e colori Lapis

Il modello di scheda Lapis legge il campo `PitchPosition`, **disegna la lettura come grafico di intonazione** sulla scheda (le stesse linee alto/basso e lo stesso angolo verso il basso del popup) e **colora la parola in base al tipo di intonazione**, sia la parola in cima alla scheda sia la parola target in grassetto nella frase di esempio:

| Tipo | Colore |
|---|---|
| Heiban | Blu |
| Atamadaka | Rosso |
| Nakadaka | Arancione |
| Odaka | Verde |
| Kifuku | Viola |

Durante i ripassi non ti serve il numero; basta un'occhiata al colore per sapere come si pronuncia la parola, e col tempo colore e intonazione si fondono nella tua testa. Per molti è il modo meno faticoso di imparare l'intonazione: **non memorizzarla, guardala passivamente ogni giorno nei ripassi**.

Lapis capisce anche la notazione di intonazione in stile kana scritta nel campo (letture con il segno di caduta «＼») e alcuni formati che i dizionari mettono nelle definizioni; la via più affidabile resta comunque lasciare che sia Fushi a riempire `{pitch-accent-positions}`.

## Esercitare l'intonazione: abbinala ad audio e shadowing

Le sole linee non bastano: l'intonazione si impara a orecchio:

- Tocca l'**altoparlante** durante una ricerca per ascoltare la parola (il pacchetto consigliato include una libreria di pronunce locale) e ascoltala alcune volte guardando le linee; vedi [Come installo l'audio delle parole](/faq/word-audio.it).
- Metti l'audio della parola e quello della frase sul retro della scheda; nei ripassi leggi prima tu, poi confronta con l'originale.
- Quando una battuta di un anime vale la pena di essere esercitata, riascoltala e fai shadowing con l'audio della frase di Fushi. Crea la scheda con l'intera frase e l'audio originale finisce sulla scheda.
- I dizionari di intonazione descrivono una parola **detta da sola**. Nel parlato continuo, particelle, composti e intonazione cambiano tutti l'intonazione reale, quindi non aspettarti che ogni parola di una frase corrisponda esattamente al dizionario.

## Problemi comuni

- **Nessuna sezione di intonazione nel popup**: non è installato alcun dizionario di intonazione, oppure è nascosto; controlla il gruppo «Dizionari di intonazione» nella gestione dei dizionari.
- **Alcune parole non hanno intonazione**: il dizionario di intonazione non elenca la parola (frequente per prestiti, nomi propri e parole rare), oppure la lettura non corrisponde; l'intonazione si abbina per lemma + lettura, quindi se il dizionario riporta un'altra lettura non appare nulla.
- **Nessun colore sulla scheda**: controlla se il campo `PitchPosition` è vuoto; con un tipo di nota personalizzato, la colorazione è una funzione del modello Lapis che altri modelli potrebbero non avere.
- **La stessa intonazione compare due volte**: attiva «Deduplica accenti tonali».
- **Voglio solo il numero, non le linee**: le linee del popup fanno parte del suo rendering; se la scheda mostri un grafico dipende dal modello. Lo stile Lapis si può visualizzare in anteprima e modificare in **Impostazioni → Creazione schede → Stile carte Lapis**.
