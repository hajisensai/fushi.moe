---
title: "Paginato, scorrimento o visual novel (VN): che differenza c'è tra le modalità di lettura di Fushi e quale dovrei usare?"
description: "Il paginato sfoglia pagina per pagina come un libro di carta e si adatta alle light novel verticali; lo scorrimento è una lunga striscia continua, ottima per le web novel e per leggere con una mano sola sul telefono; la modalità visual novel mostra un paragrafo o poche frasi per schermata con effetto macchina da scrivere, ideale per la lettura intensiva e gli audiolibri. Tutte e tre supportano la ricerca con un tocco e la creazione di schede, e puoi passare da una all'altra in qualsiasi momento senza perdere il punto."
category: "Libri"
order: 62
date: 2026-11-30
lang: it
---

Il lettore di romanzi di Fushi ha tre modi di presentare un libro: **Paginato**, **Scorrimento** e **Visual novel**. Leggono lo stesso EPUB con lo stesso avanzamento, e la ricerca delle parole e la creazione di schede funzionano in modo identico; l'unica differenza è come il testo è disposto sullo schermo e come si procede. Questo articolo spiega l'aspetto di ogni modalità, le sue impostazioni specifiche e quando conviene usarla.

## Dove cambiare modalità

Due punti di accesso modificano la stessa impostazione:

- Durante la lettura, apri **Impostazioni del lettore → Layout → Usati di frequente → Modalità di lettura**; le tre opzioni sono «Paginato», «Scorrimento» e «Visual novel»;
- Fuori da un libro, **Impostazioni → Lettura → Modalità e orientamento → Modalità di lettura**.

È un'impostazione globale del lettore condivisa da tutti i libri. Dopo il cambio, il capitolo corrente viene reimpaginato nella nuova modalità e la posizione di lettura resta sullo stesso carattere: non torni all'inizio del capitolo. La direzione di scrittura (verticale / orizzontale) è un'opzione separata, e ciascuna delle tre modalità si può combinare con entrambe le direzioni. «Segui il layout del libro» è attivo per impostazione predefinita: quando un libro dichiara la direzione di scrittura e di pagina (metadati EPUB), prevale quella, e le tue impostazioni valgono solo per ciò che il libro non dichiara.

## Paginato: sfogliare pagina per pagina come un libro di carta

Il paginato è la modalità predefinita. Il testo è suddiviso in pagine che entrano nello schermo; ogni cambio pagina sostituisce l'intero schermo, i confini di pagina restano fissi e sai sempre dove finisce una pagina.

- **Come voltare pagina**: scorrimento a sinistra / destra (sul desktop funziona anche trascinare in orizzontale con il mouse), rotellina del mouse, tasti freccia o Pag↑ / Pag↓; su Android puoi attivare «Cambia pagina con i tasti volume». Se la direzione ti sembra invertita, in **Impostazioni del lettore → Pagine e gesti → Direzione di scorrimento pagine** trovi «Inverti direzione scorrimento per voltare pagina» e «Inverti la direzione del cambio pagina con i tasti sinistra/destra». Se la rotellina volta le pagine troppo in fretta, aumenta «Intervallo cambio pagina con la rotellina»; se il telefono volta pagina per errore, regola «Sensibilità del cambio pagina con scorrimento».
- **Affiancamento pagine** (**Impostazioni del lettore → Layout → Usati di frequente**): solo in modalità paginato, con tre opzioni: «Singola», «Due pagine» e «Automatico». «Automatico» dispone due pagine affiancate come in un libro aperto su un pieghevole aperto o in una finestra larga in orizzontale; il testo verticale a due pagine richiede un WebView recente. L'opzione non compare nelle modalità scorrimento e visual novel.
- **Modalità affiancamento**: per le pagine di illustrazioni. Quando è attiva (o su «Automatico»), due illustrazioni a tutta pagina adiacenti che stanno insieme vengono mostrate affiancate come un'unica doppia pagina; la «Direzione affiancamento» può essere da destra a sinistra (libri giapponesi) o da sinistra a destra.

Ideale per: light novel e bunkobon giapponesi in verticale. Il paginato è il più vicino al ritmo di un libro stampato e dà la sensazione più chiara di «a che pagina sono».

## Scorrimento: una lunga striscia continua

La modalità scorrimento dispone un capitolo come un'unica striscia continua senza pagine; spingi con il dito e scorre.

- **Il testo orizzontale scorre su e giù, quello verticale di lato**: in verticale è una striscia orizzontale che spingi da destra a sinistra.
- C'è un po' di spazio vuoto alla fine di ogni capitolo, così le ultime righe si possono portare in una posizione comoda invece di restare contro il bordo dello schermo; continua a scorrere per entrare nel capitolo successivo. Per evitare qualsiasi pausa tra i capitoli, attiva «Capitoli senza interruzioni», che mantiene caricati il capitolo precedente e il successivo, così lo scorrimento attraversa i confini dei capitoli senza ricaricare.
- Se continui a scorrere dopo una ricerca, il popup si chiude da solo («Chiudi il popup durante lo scorrimento» in **Impostazioni del lettore → Ricerca → Chiusura del popup**, funziona sia con il testo orizzontale sia con quello verticale), quindi non devi chiuderlo ogni volta.

Ideale per: web novel orizzontali (soprattutto i libri a capitoli lunghi e senza fronzoli che scarichi tramite i [plugin LNReader](/faq/novel-online.it)), lettura con una mano sola sul telefono e chi ama avanzare a piccoli passi con il touchpad o la rotellina del mouse.

## Visual novel: un blocco per schermata, rivelato carattere per carattere

La modalità visual novel (VN) imita la casella di testo di un galgame: sullo schermo c'è solo un piccolo blocco di testo alla volta, e quando l'hai letto passi alla schermata successiva. La tua attenzione resta sulle poche frasi che hai davanti, il che la rende ottima per la lettura intensiva, lo shadowing o per seguire un audiolibro.

Ha una serie di impostazioni che compaiono solo in questa modalità, in **Impostazioni del lettore → Layout → Impostazioni visual novel**:

- **Contenuto dello schermo**: «Un blocco» (predefinito, un paragrafo per schermata) o «Frasi».
- **Frasi per schermata**: compare quando scegli «Frasi»; da 1 a 12, predefinito 1 frase per schermata.
- **Mantieni insieme i dialoghi**: nella suddivisione per frasi, un'intera battuta tra 「」 o 『』 conta come una sola frase: anche se contiene più punti fermi, non viene spezzata a metà.
- **Velocità di comparsa del testo**: il testo di ogni nuova schermata appare carattere per carattere come in un gioco; il valore predefinito è 45 caratteri al secondo, e 0 significa «Istantanea».
- **Il tocco su spazio vuoto avanza**: disattivato per impostazione predefinita. Se attivo, toccare un punto vuoto passa alla schermata successiva; se in quel momento le barre dei controlli sono nascoste, il primo tocco le riporta, e avanza solo un tocco mentre sono visibili, così non puoi mai restare senza accesso al menu. Con l'opzione disattivata, avanza con lo scorrimento, la tastiera o il gamepad.
- **Mantieni la frase parlata su una sola schermata** (nella pagina «Audiolibro»): con un audiolibro, evita che una frase narrata sia divisa tra due schermate, così vedi sempre l'intera frase che stai ascoltando.

La ricerca con un tocco e il pulsante più per creare schede funzionano in modalità VN come nelle altre, e i furigana del libro vengono mostrati come al solito.

Ideale per: masticare il testo frase per frase, esercitarsi con lo shadowing su un audiolibro e giocatori abituati al ritmo dei galgame. Meno adatta quando vuoi scorrere rapidamente o andare avanti e indietro nel testo precedente; per tornare indietro, saltare tramite **Navigazione → Indice / Cerca** è più veloce.

## Quindi, quale scegliere?

| La tua situazione | Consigliato |
|---|---|
| Light novel giapponesi verticali, sensazione da libro di carta | Paginato |
| Tablet in orizzontale o desktop a schermo intero, schermo molto largo | Paginato + Affiancamento pagine su «Due pagine» o «Automatico» |
| Web novel orizzontali con capitoli molto lunghi | Scorrimento |
| Lettura con una mano sola sul telefono nei ritagli di tempo | Scorrimento |
| Lettura intensiva, ricerche frase per frase, mining di frasi | Visual novel (Frasi, 1–2 per schermata) |
| Leggere seguendo un audiolibro | Visual novel (con «Mantieni la frase parlata su una sola schermata») o Paginato |

Se stai appena iniziando con i libri giapponesi originali, la modalità VN è la meno intimidatoria: una o due frasi per schermata, cerchi quelle poche parole e vai avanti, così la sensazione di progresso arriva presto. Quando leggere diventa più scorrevole, torna al paginato o allo scorrimento per andare più veloce. Passare avanti e indietro non fa perdere nulla, quindi scegli ciò che ti va quel giorno.

## Modalità testi per gli audiolibri

I libri con audiolibro hanno anche una **modalità testi** (una modalità a sé dalla 3.4.0): come i testi in un lettore musicale, il testo è disposto frase per frase e scorre insieme alla narrazione, evidenziando la riga corrente, con le illustrazioni mostrate nel mezzo come schede; la posizione di lettura e le statistiche sono conteggiate per frase. Non è una delle tre modalità sopra; la attivi dai controlli di riproduzione dell'audiolibro (oppure assegnando la scorciatoia «Cambia modalità testo»), e ha una propria «Dimensione carattere testi» nella pagina **Modalità testi** delle impostazioni del lettore. Vedi [Come si usano gli audiolibri?](/faq/audiobook.it).

## Impostazioni e articoli correlati

- Dimensione del carattere, interlinea, font, testo verticale / orizzontale, furigana e altro: [Impostazioni tipografiche del lettore](/faq/reader-typography.it).
- Nozioni di base del lettore, ricerca con un tocco e creazione di schede: [Come leggo le light novel EPUB in Fushi?](/faq/epub-reader.it).
- Ascoltare mentre si legge con gli audiolibri: [Come si usano gli audiolibri?](/faq/audiobook.it).
