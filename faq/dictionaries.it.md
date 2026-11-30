---
title: "Come importo i dizionari (Yomitan / MDX)? Quali mi servono per il giapponese?"
description: "Fushi legge zip di dizionari Yomitan, MDict .mdx / .mdd, Lingvo .dsl e StarDict; il pacchetto consigliato configura già dizionari di vocabolario, di accento tonale e di frequenza, più una libreria di pronuncia. Per aggiungere i tuoi: uno o due monolingue, uno bilingue, uno di accento tonale, uno di frequenza, uno di grammatica; troppi rallentano soltanto le ricerche. La libreria di pronuncia usa lo stesso database del server audio locale di Yomitan."
category: "Installazione e configurazione"
order: 52
date: 2026-11-30
lang: it
---

Fushi accetta questi formati di dizionario, tutti importati così come sono, senza conversione:

- **Zip di dizionari Yomitan (Yomichan)**: il formato comune dell'ecosistema di consultazione nel browser; qualsiasi raccolta di dizionari preparata per Yomitan funziona in Fushi;
- **MDict `.mdx`**: il formato dell'enorme libreria di dizionari GoldenDict / Eudic / DictTango; quelli con immagini o audio hanno un `.mdd` con lo stesso nome, selezionalo insieme;
- **Lingvo `.dsl`**;
- **StarDict**.

I dizionari Yomitan hanno i campi strutturati più ricchi (accento tonale, frequenza, flessioni); MDX vince per quantità: molti dizionari monolingue e bilingue esistono solo in MDX.

## Cosa ti dà già il pacchetto consigliato

Dopo aver installato il [pacchetto consigliato](/faq/pack.it) (circa 9,5 GB) dalla configurazione iniziale hai:

- **Dizionari di vocabolario giapponese** (giapponese–giapponese / giapponese–cinese);
- **un dizionario di accento tonale** (i segni di accento nel popup di ricerca);
- **dizionari di frequenza** (il badge di frequenza accanto alle voci; il [riordino delle carte nuove per frequenza](/faq/anki-basics.it) si basa su di essi);
- **librerie di pronuncia locali** (giapponese + inglese): il pulsante dell'altoparlante nelle ricerche e l'audio della parola sulle carte.

Se guardi solo anime e leggi in giapponese, il pacchetto basta per molto tempo; non c'è fretta di aggiungerne altri.

## Aggiungere i tuoi

**Impostazioni → Ricerca → Dizionari**, importa da file (la selezione multipla va bene e l'importazione procede in background), oppure trascina i file `.zip` / `.mdx` / `.dsl` direttamente sulla pagina dei dizionari (dalla 3.4.0 si possono rilasciare anche pacchetti di dizionari `.7z` / `.rar`; quelli cifrati chiedono la password, e rar richiede 7-Zip, incluso nell'installer di Windows); il CSS fornito con un dizionario MDX va importato insieme al pacchetto del dizionario. I dizionari importati sono raggruppati per categoria (monolingue / giapponese–inglese / bilingue / grammatica / frequenza / kanji / nomi / supplementare) e ciascuno può essere:

- **riordinato**: le definizioni compaiono nel popup in quest'ordine, quindi metti per primi quelli che leggi di più;
- **nascosto**: quelli che per ora non ti servono non vengono caricati e non costano tempo di ricerca;
- **compresso**: ripiegato per impostazione predefinita, si apre con un tocco.

Non vuoi cercare file? **Scarica dizionari** nella gestione dei dizionari ti permette di scegliere dizionari già pronti in base a «Lingua di studio» e «La tua lingua» e di scaricarli in un colpo solo. I dizionari che dichiarano un URL di aggiornamento online (la maggior parte di quelli Yomitan) si possono aggiornare tutti con **Aggiorna tutti i dizionari**.

Quanti bastano? Gli utenti esperti di Yomitan ne usano settanta o ottanta, ma ogni dizionario in più rende le ricerche un po' più lente e il popup un po' più lungo. Un set che porta lontano:

| Categoria | Quanti | A cosa serve |
|---|---|---|
| Monolingue (G–G) | 1–2 | Il cavallo di battaglia. I piccoli dizionari per studenti hanno definizioni semplici e furigana; quelli medi coprono più parole |
| Bilingue | 1 | Ripiego quando la voce monolingue ti perde; lo userai sempre meno |
| Accento tonale | 1 | Segni alto/basso nel popup, necessari per lo shadowing |
| Frequenza | 1–2 | Decidere se una parola vale una carta, riordinare le carte nuove |
| Grammatica | 1 | Cerca strutture come 〜てならない senza aprire un libro di grammatica |
| Kanji | 0–1 | Aggiungilo se vuoi l'ordine dei tratti e le letture on/kun |

I dizionari bilingue e quelli commerciali (物書堂 e simili) sono protetti da copyright, quindi non indico dove trovarli; i dizionari della community Yomitan, mantenuti liberamente (la famiglia JMdict, liste di frequenza, dizionari di grammatica, riassunti di Wikipedia e così via), bastano per costruire questo scheletro. Hai già dizionari MDX dei tempi di GoldenDict o Eudic? Trascinali: non serve cercare versioni Yomitan.

## Da dove viene la pronuncia

**Impostazioni → Ricerca → Gestisci sorgenti audio**: si possono configurare più sorgenti, provate in ordine:

- **Database audio locale**: la libreria di pronuncia del pacchetto consigliato è una di queste; ha **lo stesso formato di database** del «server audio locale» di Yomitan (il set NHK / Shinmeikai / JPod / Forvo). Se hai già scaricato quei dati per Yomitan, «Aggiungi database audio locale» puntato al suo `entries.db` funziona direttamente, con la possibilità di fare riferimento al file originale senza copiarlo.
- **URL personalizzato**: qualsiasi indirizzo http(s) che restituisca audio, con i segnaposto `{term}` / `{reading}`.
- **Interconnessione Fushi**: usa la libreria di pronuncia del desktop dal telefono senza installare i 9,5 GB, vedi [interconnessione](/faq/interconnect.it).

Con «Riproduci audio automaticamente alla ricerca» attivo, il popup riproduce la pronuncia della prima sorgente appena si apre.

## Situazioni comuni

- **Formato del dizionario non riconosciuto**: i dizionari Yomitan devono essere uno zip (contenente `index.json`; sono accettati anche i vecchi Yomichan); per MDX seleziona solo il `.mdx` (più il `.mdd` accanto) e non decomprimere nulla prima.
- **Il dizionario MDX non ha immagini / audio**: è stato lasciato fuori il `.mdd` con lo stesso nome; importalo di nuovo.
- **«Aggiornare il formato dei dizionari?» dopo un aggiornamento**: dalla 3.4.0 i dizionari usano un indice più veloce, e quelli esistenti vengono aggiornati sul posto dopo conferma (indice molto più piccolo, corrispondenza esatta per chiave). Le versioni di Fushi precedenti non possono leggere i dizionari aggiornati, quindi tornare indietro richiede di reimportarli; se scegli «Più tardi», sulla pagina dei dizionari resta un avviso.
- **Le frasi lunghe non vengono trovate / le ricerche sembrano lente**: «Lunghezza della finestra di scansione» in **Impostazioni → Ricerca** imposta quanti caratteri dal cursore vengono provati come candidato più lungo (8–32, predefinito 16). Valori più grandi trovano frasi più lunghe ma rallentano ogni ricerca.
- **Le ricerche sono diventate lente / popup troppo lungo**: nascondi i dizionari che non usi, oppure comprimili.
- **La stessa parola ripetuta in più dizionari**: sposta i bilingue in fondo e comprimili; leggi prima la voce monolingue.
- **Font, colori e layout nel popup**: «Stile dizionario» in Impostazioni → Ricerca, impostabile per dizionario; «Uniforma gli stili dei dizionari» (attivo per impostazione predefinita) ricolora con il colore d'accento del tema corrente i tag, le enfasi e i bordi che i dizionari importati portano con sé; disattivalo per mantenere l'aspetto proprio di ciascun dizionario.
