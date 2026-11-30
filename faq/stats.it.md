---
title: "Come funzionano le statistiche di studio di Fushi? Come vengono conteggiati tempo di lettura, caratteri letti, ricerche e schede?"
description: "Apri il «Centro statistiche» (l'icona del grafico a barre) nella barra superiore della schermata Home: le schede Panoramica / Leggi / Video / Gioco mostrano tempo di studio, caratteri letti, velocità di lettura (car./h), ricerche, schede create e preferiti, più un calendario di studio e ogni sessione di immersione; quando il ripasso di Fushi è attivo compare anche una scheda Rivedi. La lettura smette di essere conteggiata dopo 10 minuti senza interazioni (regolabile) e il video conta solo la prima visione; l'ora in cui inizia un nuovo giorno, l'eliminazione dei record errati e la sincronizzazione tra più dispositivi sono tutte configurabili. Tutte le statistiche restano sul tuo dispositivo."
category: "Metodo di studio"
order: 404.5
date: 2026-11-30
lang: it
---

Ciò che più spesso fa rinunciare all'immersione è non sentire alcun progresso. Fushi tiene i conti per te in background: quanti minuti di anime hai guardato, quanti caratteri di light novel hai letto, quante parole hai cercato, quante schede hai creato. I numeri non servono a vantarsi; ti fanno vedere cose come «questa settimana ho letto ventimila caratteri in più della scorsa» o «la mia velocità di lettura è passata da tremila a quattromila caratteri all'ora», progressi che a sensazione non noteresti mai.

Tutte le statistiche restano sul tuo dispositivo: nessun account, nulla viene caricato (vedi [Dove vengono salvati i miei dati?](/faq/data.it)).

## Dove trovare le tue statistiche

- **Barra superiore della schermata Home → Centro statistiche** (l'icona del grafico a barre). È il punto di accesso principale.
- **Nel lettore**: premi `I` o apri «Statistiche del libro» dal menu per vedere la sessione corrente, il tempo rimasto per il capitolo / libro e il tempo totale, i caratteri, le ricerche e le schede del libro; «Apri tutti i record» passa alla scheda Leggi del Centro statistiche.
- Se hai disattivato la schermata Home nei moduli delle funzioni: **Impostazioni → Sistema e informazioni → Accesso rapido → Centro statistiche**.

Il Centro statistiche ha quattro schede in alto: **Panoramica**, **Leggi**, **Video** e **Gioco**. La Panoramica somma i tre ambiti; le altre tre coprono ciascuna un tipo di contenuto. Con il [ripasso di Fushi](/faq/srs.it) attivo c'è una quinta scheda **Rivedi** con numero di ripassi, ritenzione, calibrazione del modello e grafici UM+; usa intervalli propri (1 mese / 3 mesi / 1 anno / tutto), e la barra dell'intervallo e le regole di conteggio qui sotto non valgono per essa.

## Cosa c'è nel Centro statistiche

Tutte e quattro le schede condividono lo stesso layout, dall'alto in basso:

1. **Calendario di studio**: un calendario sfumato per giorno — più è scuro, più hai studiato; tocca un giorno per passare ai dati di quel giorno. La riga «Ultima settimana» sopra usa delle fiamme per mostrare quali degli ultimi 7 giorni hanno avuto studio.
2. **Barra dell'intervallo**: scegli **Giorno / Settimana / Mese / Anno / Da sempre / Personalizzato** e spostati con «Periodo precedente / Periodo successivo»; una volta tornato indietro nel tempo, un pulsante «Oggi / Questa settimana / Questo mese / Quest'anno» ti riporta al presente. Le settimane iniziano di lunedì; «Personalizzato» ti permette di scegliere qualsiasi data di inizio e di fine.
3. **Grafico del tempo dell'intervallo**: un grafico a barre del tempo di studio di ogni giorno dell'intervallo (per settimana o per mese quando l'intervallo è lungo).
4. Scheda **Intervallo selezionato**: **caratteri**, **tempo**, **giorni attivi**, **ricerche**, **schede create**, parole **preferite** e frasi **preferite** dell'intervallo; la scheda Video mostra anche gli episodi completati e la scheda Gioco le sessioni di gioco. Ovunque sia coinvolta la lettura vedrai la **velocità di lettura** in car./h.
5. **Analisi** (una sezione comprimibile nelle schede Leggi e Video): la scheda Leggi ha andamenti, un riepilogo della velocità (velocità media ponderata, giorno più veloce / più lento, giorno tipico) e una suddivisione per fonte (romanzi / manga / PDF); la scheda Video ha una distribuzione oraria.
6. **Sessioni recenti**: le tue ultime sessioni di studio; «Tutte le sessioni» mostra l'intera cronologia.
7. **Dettaglio per titolo**: quanto tempo e quanti caratteri per ogni libro, serie e gioco, ordinabile per tempo, caratteri o velocità; tocca una riga per vedere l'elenco delle sessioni di quel titolo.

Il widget **Obiettivo giornaliero** nella schermata Home ti permette di «Imposta obiettivo»: un traguardo giornaliero, settimanale o mensile in caratteri (o parole), che somma lettura, sottotitoli video e dialoghi di galgame. Dalla 3.4 gli obiettivi si possono impostare per lingua, contando solo i contenuti in quella lingua, e su Android l'obiettivo può anche stare sulla schermata Home come widget.

## Come viene conteggiato ogni numero

Conoscere le regole è il modo per leggere correttamente i numeri.

**Tempo di lettura (romanzi / PDF / manga)**

- Il timer corre solo mentre stai davvero leggendo. Dopo un po' senza girare pagina, scorrere e così via, smette di contare — si imposta in **Impostazioni → Generale → Timer di studio → Timeout di inattività**; il valore predefinito è 10 minuti.
- Passare a un'altra app o aprire un menu o un pannello a schermo intero ferma il timer; il popup di ricerca e la finestra della scheda no, perché fanno parte della lettura.
- **Avvio del timer di lettura** (stesso gruppo): **All'apertura** (predefinito), **Dopo il cambio pagina** (aprire un libro non conta ancora; parte quando superi la prima pagina o inizia la riproduzione di un audiolibro) o **Manuale**. Puoi mettere in pausa / riprendere in qualsiasi momento con il pulsante del timer nel lettore o con il tasto `P`.

**Caratteri / pagine lette**

- Una pagina conta come «letta» nel momento in cui **te ne allontani**. Aprire un libro, dargli un'occhiata e chiuderlo non aggiunge caratteri.
- Tornare indietro la ritira; andare di nuovo avanti la ripristina come unione — leggere la stessa pagina avanti e indietro conta una volta, e le parti che salti non contano.
- Così la «velocità di lettura (car./h)» riflette quanto hai letto davvero. La velocità viene mostrata solo quando ci sono almeno 1 minuto di dati.

**Tempo di visione (video / anime)**

- Segue lo stato di riproduzione: in riproduzione conta, in pausa no; se passi a un'altra finestra mentre il video continua, conta comunque.
- **Conta solo la prima volta che vedi una parte**: riascoltare la battuta precedente, trascinare indietro per rivedere o guardare lo stesso episodio il giorno dopo non aggiunge tempo; nemmeno le parti saltate avanzando contano. Quindi per un episodio da 24 minuti, per quante volte tu lo riascolti, il tempo di visione si ferma a 24 minuti. Ripetere le battute per l'ascolto intensivo è una buona abitudine — semplicemente non viene contata due volte.
- Vengono conteggiati anche i video dei media server come Jellyfin / Emby e dei dispositivi dell'interconnessione.

**Giochi**

- I dialoghi di galgame catturati dall'hook di testo su Windows contano nei caratteri; il tempo di gioco viene registrato per sessione di gioco e le sessioni sotto i 60 secondi non vengono salvate.

**Musica**

- Con «Conta l'ascolto come tempo di studio» attivo in **Impostazioni → Generale → Timer di studio**, contano anche il tempo di ascolto e i caratteri dei testi della [musica](/faq/music.it) (ogni riga una volta); disattivato, contano solo le parti in cui hai cercato una parola, creato una scheda o ripetuto in loop nella pagina del testo.

**Ricerche, schede e preferiti**

- Ogni ricerca, scheda e parola o frase preferita nel lettore, nel player video o in un gioco viene registrata per quel titolo e quella data.

## Quando inizia «oggi»?

Hai guardato anime fino alle 2 di notte: è oggi o ieri? Tocca **Impostazioni delle statistiche** all'estremità destra della barra dell'intervallo in qualsiasi scheda delle statistiche e imposta **Il giorno inizia alle** (un'ora intera da 0 a 23, predefinito 0). Con 4, lo studio alle 2 di notte viene assegnato al giorno precedente.

Nota che solo i record scritti dopo la modifica usano il nuovo confine; la cronologia esistente non viene riassegnata.

Nella stessa finestra c'è **Cancella statistiche**, che cancella l'ambito della scheda corrente (tutti e tre nella Panoramica). Cancellare le statistiche non tocca le tue parole e frasi preferite, le tue schede (nel ripasso di Fushi o in Anki) né la tua libreria di giochi, ma non si può annullare.

## Correggere gli errori

- **Elimina una sessione errata**: trovala in «Sessioni recenti» o nell'elenco delle sessioni di un titolo e scegli **Elimina sessione** — per esempio quando hai lasciato un libro aperto, sei andato a mangiare e avevi impostato un timeout di inattività molto lungo.
- **Modifica sessione**: cambia la data di una sessione (si sposta l'intera sessione; l'ora del giorno resta la stessa) e il suo numero di caratteri.
- **Elimina le statistiche di un titolo**: «Elimina statistiche» rimuove tempo, caratteri e conteggi di ricerche / creazione di schede di quell'elemento; le parole e le frasi preferite vengono conservate.
- «Cancella tutte le sessioni» elimina ogni record di sessione e chiede una doppia conferma.

## Più dispositivi e profili

- **I profili sono isolati**: passando a un altro profilo, il Centro statistiche mostra solo i numeri di quel profilo (le impostazioni delle statistiche dicono «Vengono mostrate solo le statistiche del profilo …»). Utile per studiare due lingue su un dispositivo o per condividerlo con la famiglia.
- **Con l'interconnessione di Fushi**: «Condividi statistiche» in «Condividi con i dispositivi accoppiati» (tempo di lettura e di visione, conteggi di caratteri, contatori di ricerche e creazione di schede) è attivo per impostazione predefinita, quindi le statistiche di telefono e computer si uniscono in entrambe le direzioni (vedi la [guida all'interconnessione](/faq/interconnect.it)).
- **Con la sincronizzazione cloud**: **Impostazioni → Sincronizzazione e backup → Cosa sincronizzare → Sincronizza statistiche**. Entrambi i lati devono avere un profilo con lo stesso nome perché le statistiche coincidano.
- Le statistiche dei giochi non lasciano mai il dispositivo.
- Anche i file di backup possono includere le statistiche; vedi [Come faccio il backup e la migrazione dei miei dati?](/faq/backup.it)
- Vieni da **Hoshi Reader**? «Importazione da terze parti» porta con sé anche le sue statistiche di lettura.

## Fare buon uso dei numeri

Alcuni suggerimenti pratici:

- **Guarda l'andamento, non i singoli giorni**: un giorno con solo 10 minuti va benissimo; guarda se le barre della vista mensile salgono nel complesso.
- **La velocità di lettura è il miglior segnale di progresso**: su light novel di difficoltà simile, un valore di car./h in costante crescita significa che la tua lettura sta diventando automatica.
- **Ricerche ÷ caratteri** riflette approssimativamente quanto il contenuto è difficile per te: cercare meno man mano che avanzi nella stessa opera è un normale progresso; se resta alto, considera contenuti più facili — vedi [input comprensibile](/faq/comprehensible-input.it).
- **Non esagerare con le schede**: per sapere quante schede al giorno hanno senso, vedi [Quante schede dovrei creare al giorno?](/faq/cards-per-day.it)
- Se vuoi confrontarti con altri, prova la classifica sperimentale («Classifica» nella barra della Home); non viene caricato nulla finché non ti registri.
