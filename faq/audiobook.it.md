---
title: "Come uso gli audiolibri in Fushi? Come sincronizzo un audiolibro giapponese con il testo dell'EPUB e leggo in parallelo?"
description: "In Fushi un audiolibro = il testo del libro (EPUB / TXT / PDF) + l'audio della narrazione + un file di sottotitoli (SRT / VTT / ASS / LRC e simili) che allinea i due. Con tutti e tre puoi leggere ascoltando: la frase corrente viene evidenziata, toccando una frase l'audio salta lì e le schede create portano la narrazione di quella frase. Niente sottotitoli? Generali con la trascrizione sul dispositivo. Niente libro? Bastano sottotitoli + audio."
category: "Libri"
order: 60
date: 2026-11-30
lang: it
---

## A cosa serve ogni pezzo

Un «audiolibro» in Fushi è l'insieme di tre cose:

| | Cos'è | Cosa fa |
|---|---|---|
| **Libro** | EPUB (o TXT e altri formati convertibili in testo; dalla 3.4.0 anche PDF con livello di testo) | Il testo: impaginazione, furigana, capitoli; la ricerca delle parole dipende da esso |
| **Audio** | Narrazione MP3 / M4B / M4A, un file per capitolo o uno per tutto il libro | Il suono |
| **Sottotitoli** (file di allineamento) | SRT / VTT / ASS / SSA / LRC — lo stesso tipo di file dei sottotitoli video e dei testi delle canzoni | **Collega suono e testo**: dal secondo X al secondo Y si sta leggendo questa frase |

Libro e audio non si conoscono: il libro è solo testo, l'audio solo suono. I sottotitoli sono il ponte: ogni riga ha un tempo e una frase; Fushi trova quella frase nell'EPUB e così sa **a che secondo dell'audio si trova**.

Da dove arrivano i sottotitoli? A differenza dei video, gli audiolibri raramente ne hanno. O il pacchetto che hai ottenuto include già accanto all'audio un SRT allineato (le community spesso li condividono insieme), oppure ne generi uno con la trascrizione di Fushi.

## Modalità audiolibro: leggere e ascoltare insieme

Con tutti e tre pronti, apri il pannello audiolibro nel lettore (scorciatoia / barra in basso) e sei in modalità «ascolto mentre leggo»:

- la **frase corrente viene evidenziata** durante la riproduzione e le pagine si girano da sole;
- **tocca una frase qualsiasi** e l'audio salta lì; i pulsanti frase precedente / successiva, le scorciatoie e i tasti del volume del telefono avanzano frase per frase;
- le parole della frase si possono ancora **cercare con un tocco e salvare con il più**; la scheda porta **l'audio di quella frase**;
- seleziona un brano per **esportare un video clip** (audio + testo di quel brano, fino a 5 minuti);
- se voce ed evidenziazione sono sempre sfasate (sempre un po' in anticipo o in ritardo), **Sinc. A/V** regola lo sfasamento complessivo di questo libro (passi di ±50 ms / ±1 s), applicato subito a evidenziazione, salto con tocco e clip per le schede;
- **Modalità testi** (una modalità a sé dalla 3.4.0): il testo è disposto frase per frase e scorre con la narrazione, con posizione di lettura e statistiche contate per frase — comodo per dare un'occhiata alla riga corrente mentre si ascolta soprattutto; vedi [l'articolo sulle modalità di lettura](/faq/reader-modes.it);
- anche i **libri PDF** possono avere un audiolibro: durante la riproduzione la frase corrente è evidenziata sulla pagina del PDF, le frasi a cavallo di due pagine sono disegnate su entrambe e le pagine si girano automaticamente;
- con **Continua dopo l'uscita** attivo, la riproduzione prosegue in background quando esci dal lettore; insieme al **sottotitolo fluttuante** (la frase corrente che fluttua sopra le altre app, toccabile per le ricerche, si attiva nelle impostazioni «Ascolto») e alla notifica multimediale funziona come puro materiale d'ascolto.

### Importazione

La finestra **Importa libro** nella libreria (il passaggio «Importa un libro con audio» nell'introduzione è lo stesso) accetta tutti e tre insieme: **Scegli EPUB**, **Scegli file sottotitoli**, **Scegli file audio** / **Scegli cartella audio** (selezione multipla, abbinati ai capitoli in ordine di nome file). Per aggiungere l'audio a un libro già in libreria, **tieni premuto il libro sullo scaffale → Importa audiolibro** e scegli audio e file di allineamento.

- Per impostazione predefinita l'audio viene copiato nella cartella di Fushi; spunta **Riferisci ai file originali** per riprodurre dal percorso originale senza copiare — risparmia spazio, ma se i file vengono spostati il libro si rompe (rimediabile con «Riposiziona file»).
- Subito dopo l'importazione Fushi esegue la **corrispondenza**: trova dove cade ogni riga nel testo e mostra nel pannello una percentuale di corrispondenza. Oltre l'80% va bene; sotto, vedi più avanti.

### Percentuale di corrispondenza bassa

La scheda **Risorse** del pannello audiolibro ha «Ripeti corrispondenza»:

- **Finestra di ricerca**: quanti caratteri avanti nel testo può guardare ogni riga. I valori predefiniti vanno bene quando sottotitoli e testo seguono lo stesso ordine; se la narrazione salta un prologo o ai sottotitoli manca un pezzo, allargala; se è troppo grande, le brevi righe di disturbo («はい», «ええ») portano il cursore fuori strada.
- **Soglia di similarità**: la similarità minima per le corrispondenze approssimative. Abbassala quando la narrazione si discosta dal testo (numeri, varianti di kanji, modifiche colloquiali); se è troppo bassa, si hanno abbinamenti errati.
- **Corrispondenza automatica**: prova diverse finestre e tiene quella con la migliore percentuale di riuscita.

«Tutte le finestre hanno dato 0» di solito significa che **sottotitoli e libro non vanno insieme**: un'altra edizione, o un EPUB senza testo dei capitoli (immagini scansionate).

## Senza sottotitoli: trascriverne uno

Solo libro e audio, senza file di allineamento? Lascia che Fushi **ascolti l'audio e scriva i sottotitoli**. All'importazione scegli **Generato dalla trascrizione sul dispositivo** come origine dei sottotitoli, oppure premi **Genera sottotitoli sul dispositivo** nel pannello:

1. Scegli la **lingua parlata** (ja per il giapponese); la prima volta **scarichi un modello**: il modello leggero gira allo stesso modo su telefoni e desktop; quello grande è più preciso — meglio il desktop, ancora meglio con una GPU dedicata. La GPU viene usata automaticamente, la CPU si può forzare; su Mac / iOS puoi anche scegliere **Voce di sistema (Apple)** e fare a meno del modello di Fushi.
2. **Avvia trascrizione**. Un libro intero richiede un po' — diverse volte il tempo reale su una GPU desktop, forse più lento del tempo reale su un telefono. Puoi **mettere in pausa**; l'avanzamento viene mantenuto e, scegliendo in seguito gli stessi file audio, riprende.
3. Al termine, **Usa sottotitoli** li abbina subito al testo; **Esporta file dei sottotitoli** ne conserva una copia o la condivide. Per un audiolibro già configurato, puoi anche esportare più tardi come file i sottotitoli che sta usando.

La trascrizione gira interamente sul dispositivo; non viene caricato nulla. Con un host di [Interconnessione Fushi](/faq/interconnect.it) configurato, **Esegui su** può essere l'host, così il PC (o fushi_server su un NAS) lavora al posto del telefono.

Il testo trascritto in sé conta poco: serve solo a **localizzare** le frasi; ciò che leggi resta l'originale dell'EPUB. Qualche errore di riconoscimento non danneggia la percentuale di corrispondenza.

Gli audiolibri scaricati spesso arrivano con il solo audio. Attiva «Trascrivi automaticamente gli audiolibri scaricati» in **Impostazioni → Ascolto** e quei download vengono messi in coda per la trascrizione sul dispositivo e poi aggiunti automaticamente alla libreria (allineati se c'è un testo del libro, altrimenti costruiti come libro di sottotitoli; un modello vocale mancante viene scaricato in automatico), con l'avanzamento nelle attività sotto **Sfoglia → Download**.

## Senza libro: solo sottotitoli + audio

Anche il contrario — audio e sottotitoli ma niente EPUB — si può leggere: in «Importa libro» seleziona solo sottotitoli e audio e dagli un titolo, e Fushi **ricostruisce un libro dal testo dei sottotitoli** (archiviato in «Audiolibri con sottotitoli»). Impaginazione, evidenziazione, ricerche e creazione di schede funzionano; perdi solo l'impaginazione originale e i furigana, e i refusi nei sottotitoli compaiono così come sono. Se più tardi ottieni l'EPUB, puoi sostituire il libro vero dal menu del libro e ripetere la corrispondenza; nuovi sottotitoli si applicano con «Reimporta», che ricostruisce il testo.

## Senza audiolibro: basta leggere

Il solo libro è perfettamente utilizzabile: importa l'EPUB e leggi normalmente — ricerche, creazione di schede e sincronizzazione dei progressi funzionano, mancano solo il suono e il seguire le frasi. Aggiungi audio e sottotitoli più tardi, oppure aggiungi l'audio e trascrivi — i tuoi progressi e le schede già create restano al loro posto.

## A margine: abbinamento in blocco

Se hai una cartella di file di sottotitoli / testo, aggiungila in **Impostazioni → Ascolto → Libreria materiali audiolibro** con i file nominati per ID dell'opera; da quel momento, ogni volta che un download di audiolibro termina, Fushi cerca lì i sottotitoli e il testo corrispondenti e li abbina, senza importazione manuale libro per libro.

## Dove trovare il materiale

Fushi legge EPUB / TXT **senza DRM** e normali file audio. Le fonti legali si dividono in tre gruppi:

- **Acquistare**: i file dei grandi negozi di ebook e audiolibri (BookWalker, Kindle, honto, Audible…) hanno per lo più il DRM, che Fushi non può aprire; prima di acquistare, assicurati di poter scaricare file EPUB e audio **senza DRM** — per esempio opere su BOOTH o negli shop di alcuni editori.
- **Pubblico dominio**: [Aozora Bunko](https://www.aozora.gr.jp/) per il testo più [LibriVox](https://librivox.org/) / [Aozora Roudoku](https://aozoraroudoku.jp/) per la narrazione — la maggior parte dei classici è lì, ideale per esercitarsi con trascrizione e allineamento.
- **Fai da te**: qualsiasi libro con qualsiasi narrazione (anche un amico che legge) può essere allineato tramite trascrizione.

## Situazioni comuni

- **«Solo audio: per aprirlo come libro serve ancora un file di allineamento (sottotitoli)»**: il download ha portato solo l'audio; premi «Aggiungi file di allineamento» e scegli dei sottotitoli, oppure trascrivine uno.
- **File audio mancante**: in modalità riferimento i file originali sono stati spostati; usa «Riposiziona file» per indicarli di nuovo.
- **L'evidenziazione salta a un altro paragrafo durante la riproduzione**: la percentuale di corrispondenza è troppo bassa — ripeti la corrispondenza dalla scheda Risorse, oppure sottotitoli e libro sono di edizioni diverse.
- **Elimina audiolibro** rimuove solo l'audio e i sottotitoli di allineamento copiati da Fushi; il libro stesso, i suoi progressi di lettura e i file originali scelti all'importazione restano.

Anche il manga può avere una versione doppiata — vedi [Cos'è il manga doppiato?](/faq/voiced-manga.it).
