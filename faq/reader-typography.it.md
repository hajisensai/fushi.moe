---
title: "Come imposto nel lettore di Fushi testo verticale / orizzontale, caratteri, dimensione, interlinea e furigana?"
description: "Tutto il layout per leggere light novel giapponesi si trova nelle impostazioni del lettore: passa dal testo verticale a quello orizzontale con un tocco, importa il tuo carattere Mincho o Gothic preferito come carattere del testo e regola dimensione, altezza riga, margini e pagina singola o doppia con anteprima in tempo reale; i furigana possono essere mostrati così come sono, rivelati al tocco, attenuati o nascosti del tutto per esercitarti con le letture."
category: "Libri"
order: 63
date: 2026-11-30
lang: it
---

Con lo stesso EPUB, un carattere diverso o un po' più di interlinea cambiano molto quanto è faticoso leggere. Ogni opzione di layout del lettore di Fushi si può cambiare mentre leggi; il testo si riadatta subito al nuovo stile, senza uscire dal libro. Questo articolo percorre direzione → caratteri → spaziatura → furigana → temi e stili del libro, usando gli stessi nomi delle impostazioni dell'app.

## Dove si cambia

- **Durante la lettura**: tocca un punto vuoto per far comparire le barre di controllo e tocca **Impostazioni del lettore**. Il pannello ha diverse pagine: **Tema e carattere** (carta di lettura, carattere del testo, dimensione carattere, spessore carattere, visualizzazione dei furigana), **Layout** (modalità, direzione, altezza riga, margini, opzioni avanzate), **Pagine e gesti**, **Audiolibro** e **Ricerca**. Un breve testo di esempio in giapponese nel pannello mostra l'anteprima delle modifiche mentre le fai.
- **Fuori da un libro**: **Impostazioni → Lettura** contiene le stesse impostazioni, in gruppi come «Modalità e orientamento», «Pagine e doppie pagine», «Tipografia» e «Margini».

Sono impostazioni globali del lettore: un unico insieme condiviso da tutti i libri.

## Verticale o orizzontale

**Impostazioni del lettore → Layout → Usati di frequente → Direzione di scrittura**: «Verticale» oppure «Orizzontale». Il valore predefinito è verticale, letto da destra a sinistra come un bunkobon giapponese; passa a orizzontale per le web novel orizzontali, i libri in inglese, o se il testo verticale semplicemente non fa per te. Il cambio non fa perdere la posizione di lettura.

Il testo verticale ha alcune opzioni di rifinitura in **Layout → Avanzate** (nascoste quando passi a orizzontale):

- **Orientamento testo**: come vengono composte le lettere latine e le cifre nel testo verticale. «Mista» (predefinita) corica le lettere a mezza larghezza perché scorrano lungo la riga; «Diritto» raddrizza ogni lettera in modo che si impili verso il basso come un kanji.
- **Crenatura (verticale)**: attiva la crenatura verticale propria del carattere, così punteggiatura e kana piccoli stanno più stretti.
- **VPAL (alt. verticale)**: attiva i glifi verticali proporzionali del carattere, con una spaziatura dei kana più naturale. Vedrai una differenza solo se il carattere include davvero queste funzioni OpenType.

Ciascuna delle tre modalità (a pagine, scorrimento, visual novel) si può combinare con entrambe le direzioni; vedi [Quale modalità di lettura devo usare?](/faq/reader-modes.it).

## Carattere, dimensione e spessore

**Carattere del testo** apre la **Libreria di caratteri** dell'intera app, dove puoi:

- **Importa file carattere**: scegliere dal dispositivo un file di carattere TTF / OTF o simile;
- **Importa da URL**: incollare l'indirizzo di download di un file di carattere;
- **Aggiungi carattere di sistema**: usare un carattere già installato sul computer;
- **Caratteri consigliati**: alcuni caratteri cinesi / giapponesi comuni, scaricati con un tocco.

Per ogni carattere puoi spuntare i suoi «Ruoli dei font»: «Carattere testo dei romanzi», «Carattere del dizionario», «Video Subtitle Font» e così via sono indipendenti tra loro; trascina i caratteri per fissarne la priorità, così quelli in alto vengono usati per primi e i successivi servono solo a coprire i caratteri mancanti. L'impostazione predefinita è «Predefinito (carattere del libro / di sistema)»: non viene forzato nulla, si usano i caratteri dichiarati dall'EPUB e, se non ce ne sono, il carattere di sistema.

La catena dei caratteri dipende anche dalla **lingua del contenuto**: lo stesso kanji ha forme standard diverse in giapponese, cinese semplificato e cinese tradizionale, e Fushi sceglie i caratteri in base alla lingua del libro. Se l'EPUB dichiara la lingua, viene usata automaticamente; se è sbagliata o manca, tieni premuto il libro in Libri e scegli «Lingua del contenuto» per impostarla a mano. Il valore globale si trova in **Impostazioni → Generali → Lingua del contenuto predefinita**.

**Dimensione carattere**: 8–128, predefinita 22. Su un telefono 18–24 di solito è comodo; tablet e computer possono andare più in alto. **Spessore carattere**: 100–900, predefinito 400 (normale); sali a 500–600 se lo schermo sembra slavato o il carattere è troppo sottile.

## Altezza riga, paragrafi e margini

- **Altezza riga**: 1–3×, predefinita 1,65. Nel testo verticale è lo spazio tra le colonne; con i furigana, un'altezza riga troppo piccola schiaccia le letture, quindi consigliamo di non scendere sotto 1,6.
- **Spaziatura paragrafi**: spazio extra tra i paragrafi, 0–3 em, predefinita 0.
- **Rientro paragrafo**: di quanti caratteri rientra ogni paragrafo, predefinito 0 (si usa il rientro del libro).
- **Giustificazione testo**: allinea ogni riga a entrambi i bordi (in alto e in basso nel testo verticale).
- **Margine superiore / inferiore / sinistro / destro**: in percentuale dello schermo, predefinito 2% a sinistra e a destra e 0 in alto e in basso. Abbassali per far stare più testo su un telefono, alzali per più spazio bianco su un tablet.
- **Affiancamento pagine** (sotto **Layout → Usati di frequente**): solo in modalità a pagine, con «Singola», «Due pagine» e «Automatico»; il valore predefinito «Automatico» dispone due pagine affiancate sui pieghevoli aperti e nelle finestre larghe in orizzontale.

## Furigana (letture ruby)

Come vengono mostrate le piccole letture sopra i kanji nei libri giapponesi si imposta in **Impostazioni del lettore → Tema e carattere → Nascondi furigana** (anche in **Impostazioni → Lettura → Modalità e orientamento**), con quattro opzioni:

- **Disattivato** (predefinito): nulla viene nascosto, i furigana sono mostrati così come sono;
- **Alterna**: i furigana sono nascosti per impostazione predefinita ma mantengono il loro spazio (l'interlinea non salta); toccando una parola si rivela solo la sua lettura, e quel tocco non avvia una ricerca: ottimo per provare a indovinare prima la lettura e poi controllare;
- **Nascosto**: i furigana non vengono mostrati affatto;
- **Attenuato**: mostrati come al solito ma sbiaditi, così non competono con il testo; funziona sia con i temi chiari sia con quelli scuri.

C'è anche una scorciatoia «Attiva/disattiva furigana» (assegnata per impostazione predefinita alla pressione dello stick destro, R3, del gamepad; non c'è un tasto predefinito sulla tastiera, ma puoi assegnarne uno: vedi [Scorciatoie e gamepad](/faq/shortcuts-gamepad.it)): in «Alterna» rivela / nasconde di nuovo tutte le letture della pagina in una volta, in «Attenuato» ripristina temporaneamente la piena luminosità; in «Disattivato» e «Nascosto» non ha effetto. La ricerca non dipende dai furigana: anche con le letture nascoste, toccando una parola ottieni la sua lettura.

## Temi, stili del libro e illustrazioni

- **Carta di lettura**: la pagina **Tema e carattere** (o **Impostazioni → Aspetto**) ha due righe, «Carta di lettura chiara» e «Carta di lettura scura», entrambe su «Segui il tema» per impostazione predefinita, che prende i colori dal tema chiaro o scuro attuale dell'app. Puoi anche sceglierne una a mano: Écru, Azzurro o Eye Care in modalità chiara, Grigio, Scuro o Nero in modalità scura (il Nero fa risparmiare più energia sugli schermi OLED). Quando l'app passa dal chiaro allo scuro, il lettore passa alla carta corrispondente.
- **Priorità stili del libro**: attiva per impostazione predefinita, rispetta il CSS dell'EPUB (stili dei titoli, layout particolari). Quando gli stili del libro contrastano con le tue impostazioni (per esempio una dimensione carattere fissata nel libro), disattivala così prevalgono le tue impostazioni. Ancora insoddisfatto? Tieni premuto il libro in Libri e scegli «Modifica CSS del libro» per modificare direttamente il foglio di stile di quel libro; se rompi qualcosa, «Ripristina tutto» lo ripristina.
- **Sfoca immagini (anti-spoiler)**: le illustrazioni vengono mostrate sfocate finché non tocchi per rivelarle, così le tavole a colori non anticipano nulla quando giri pagina.
- **Unisci pagine illustrazioni nel testo**: attivo per impostazione predefinita; i capitoli separati che contengono solo un'immagine vengono uniti al testo vicino e mostrati di seguito invece di occupare una pagina a sé.

## Situazioni comuni

- **Ho cambiato carattere ma non è successo nulla**: controlla prima se «Priorità stili del libro» è attiva e se il CSS del libro fissa un carattere; poi verifica che il carattere sia spuntato come «Carattere testo dei romanzi» nella libreria di caratteri e che stia verso l'alto.
- **Le cifre nel testo verticale sono coricate e hanno un aspetto strano**: imposta «Orientamento testo» su «Diritto».
- **I furigana si sovrappongono alla riga precedente**: aumenta l'altezza riga.
- **I kanji nel testo giapponese sembrano glifi del cinese semplificato**: la lingua del contenuto del libro è stata rilevata male; tieni premuto il libro, scegli «Lingua del contenuto» e impostala su giapponese.

Per il resto del lettore (tocca per cercare, creazione di schede, avanzamento), vedi [Come leggo le light novel EPUB in Fushi?](/faq/epub-reader.it); non hai ancora Fushi? Vai alla [pagina di download](/it/download).
