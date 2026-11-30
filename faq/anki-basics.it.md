---
title: "Come si usa Anki? FSRS, i quattro pulsanti e l'audio sul fronte"
description: "Per chi ripassa con Anki (l'impostazione predefinita di Fushi è il ripasso Fushi integrato, con la pianificazione già configurata). Tre cose da fare una volta collegato Anki: passare lo scheduler a FSRS (è disattivato di default; la procedura guidata iniziale ha i passaggi), usare solo «Again» e «Good» durante il ripasso e tenere sul fronte della scheda solo la parola e la sua frase, mai l'audio. Fushi può anche riordinare per frequenza le schede nuove di Anki (AnkiConnect) e unire più righe di sottotitoli in un'unica scheda."
category: "Ripasso e creazione di schede"
order: 59
date: 2026-11-30
lang: it
---

Per impostazione predefinita Fushi usa il [ripasso Fushi](/faq/srs.it) integrato, la cui pianificazione usa RWKV di default, con FSRS-7 come opzione, e non richiede configurazioni aggiuntive; questo articolo è per chi ha scelto Anki. Dopo aver [collegato Anki](/faq/anki.it) e [creato la tua prima scheda](/faq/first-card.it), vale la pena impostare bene fin dall'inizio alcune cose in Anki stesso. Sono impostazioni di Anki, non di Fushi.

## 1. Passa l'algoritmo a FSRS

Anki include **FSRS**, uno dei migliori algoritmi di ripetizione dilazionata disponibili, ma è **disattivato di default**; finché non lo attivi, la pianificazione è affidata a SM-2, un algoritmo di oltre trent'anni fa. FSRS prevede quando dimenticherai in base alla tua cronologia reale di ripassi e ottiene la stessa ritenzione con meno ripassi.

La procedura guidata iniziale di Fushi ha un passaggio proprio per questo (**Impostazioni → Generale → Guida per iniziare**, il passaggio «Configura Anki» dopo aver scelto Anki sotto «Come ripassi»):

1. In Anki per desktop clicca sull'ingranaggio accanto al mazzo → **Opzioni** (AnkiDroid 2.17+ / AnkiMobile: tieni premuto sul mazzo → Opzioni);
2. scorri fino al blocco **FSRS** in fondo e attivalo: vale per l'intera collezione, basta farlo una volta;
3. clicca su **Ottimizza**, poi salva. Con meno di un migliaio di ripassi circa, i parametri predefiniti battono già SM-2; ottimizza di nuovo quando ne avrai di più.

Con FSRS attivo, **non intervenire sul calendario**: una scheda spostata in avanti di diverse settimane è ciò che l'algoritmo ha calcolato; se non ti fidi, non usarlo. Se i tempi di «prossimo ripasso» sui pulsanti influenzano le tue risposte, nascondili nelle impostazioni di Anki.

## 2. Usa solo due dei quattro pulsanti

Richiama alla mente il retro guardando il fronte, gira per controllare, poi premi:

| Ricordo | Premi |
|---|---|
| Non ricordavo, o ricordavo male | **Again** (pulsante 1) |
| Ricordavo, ma con vero sforzo | Hard (pulsante 2): non premerlo mai se hai sbagliato |
| Ricordavo con una certa facilità | **Good** (pulsante 3), quello che userai di più |
| Lo sapevo perfettamente | Easy (pulsante 4), raramente |

Hai dubbi? Usa semplicemente **1 e 3**. Premere per errore «Hard» o «Easy» costa più che non usarli. Il ripasso Fushi ha gli stessi quattro pulsanti, e nelle impostazioni del suo mazzo si può attivare «Nascondi i pulsanti «Difficile» e «Facile»».

## 3. Niente audio sul fronte

Il fronte contiene **la parola** e la **frase** da cui proviene, senza audio. È l'impostazione predefinita del mazzo Lapis che crea Fushi: la parola in alto, la frase sotto come suggerimento (i tipi di scheda sono spiegati in [il modello Lapis](/faq/lapis-template.it)). Con l'audio sul fronte ti alleneresti a «ricordare il significato dal suono», non a «ricordare la lettura e il significato vedendo la parola», e quest'ultimo è ciò che succede nei sottotitoli e nei libri. L'audio va sul retro: ascoltalo dopo aver girato la scheda.

## 4. Cosa può fare Fushi per te

- **Riordinare le schede nuove per frequenza**: in **Impostazioni → Creazione schede** c'è «Riordina le carte nuove per frequenza», che ordina le schede nuove in base a quanto è comune la parola usando i tuoi dizionari di frequenza (o il campo FreqSort di Lapis): prima le parole comuni, poi quelle rare. Eseguilo dopo una sessione di mining e usa «Annulla ultimo riordino» se qualcosa è andato storto; con «Riposiziona automaticamente dopo il mining» attivo, parte da solo circa 30 secondi dopo la tua ultima scheda. Lato Anki entrambi richiedono AnkiConnect (Anki per desktop); con il ripasso Fushi basta impostare l'«Ordine delle carte nuove» del mazzo su «Per frequenza».
- **Più righe, una scheda**: quando una battuta si estende su due o tre sottotitoli, fai una **selezione multipla** nell'elenco dei sottotitoli prima del mining; frase e audio coprono l'intero intervallo. Anche le ricerche uniscono i sottotitoli adiacenti.
- **Quante al giorno**: meno è meglio. Una decina di schede nuove al giorno continuando a guardare è meglio di cento in un giorno e nessun ripasso il giorno dopo. Quali parole meritano una scheda: [la prima scheda](/faq/first-card.it).
- **Il modello**: il mazzo creato da Fushi usa Lapis; la mappatura dei campi si trova in **Impostazioni → Creazione schede**, e puoi mappare anche un tuo tipo di nota.

## Situazioni comuni

- **Errore nell'importazione del mazzo**: molto probabilmente hai una versione obsoleta di Anki scaricata da un sito di terze parti; installa la versione ufficiale da [apps.ankiweb.net](https://apps.ankiweb.net/).
- **Le schede finiscono nel mazzo sbagliato / i campi sono vuoti**: controlla la mappatura di mazzo e campi in **Impostazioni → Creazione schede**; cambiando tipo di nota bisogna rifare la mappatura.
- **Le schede create sul telefono devono andare nell'Anki del computer**: usa «Invia al dispositivo accoppiato» da [Fushi Interconnect](/faq/interconnect.it); per le altre opzioni (schede in sospeso, sincronizzazione senza Anki installato) vedi [Come collego Anki?](/faq/anki.it).
