---
title: "Posso cercare parole in qualsiasi app del mio computer? La ricerca globale di Fushi, il pulsante flottante e la ricerca dagli appunti"
description: "Sì. Su Windows, macOS e Linux, seleziona una parola in qualsiasi programma e premi Ctrl+Alt+D (⌘⌥D su macOS): la scheda di ricerca di Fushi si apre accanto al puntatore, con ricerche annidate, audio della parola e creazione di schede con un tocco per il ripasso di Fushi (o Anki), e può portare con sé l'intera frase e l'ultima battuta vocale prima della ricerca. Il pulsante flottante aggiunge la ricerca dagli appunti e l'OCR dello schermo fuori dall'app. Android usa il menu di testo del sistema, mentre per le pagine web c'è l'estensione del browser."
category: "Ricerca e dizionari"
order: 124
date: 2026-11-30
lang: it
---

Sì. I dizionari di Fushi non sono limitati al suo lettore e al suo player: finché Fushi è in esecuzione puoi cercare parole nel browser, nel visualizzatore PDF, nelle app di chat, nei giochi, in qualsiasi programma in cui si possa selezionare del testo. Quello che compare è esattamente la stessa scheda di ricerca che c'è dentro l'app: stessi dizionari, stesso accento tonale e stessa frequenza, stesso più per creare schede.

Prima le piattaforme:

| Piattaforma | Cosa ottieni |
|---|---|
| **Windows** | Scorciatoia di ricerca globale, pulsante flottante fuori dall'app (ricerca dagli appunti / OCR dello schermo), estensione del browser |
| **macOS** | Come Windows (concedi «Accessibilità» la prima volta) |
| **Linux** | Come Windows (dalla 3.4.0; richiede una sessione X11: il Flatpak funziona tramite XWayland automaticamente sui desktop Wayland); l'OCR dello schermo funziona anche nella modalità Gioco di Steam Deck |
| **Android** | Menu di testo del sistema / ricerca da Condividi, pulsante flottante fuori dall'app, estensione del browser (Vivaldi) |
| **iOS** | Il sistema non consente alle app di comparire sopra altre app, quindi non c'è ricerca fuori dall'app; incolla invece il testo nella pagina di ricerca di Fushi |

## Windows / macOS / Linux: seleziona il testo, premi la scorciatoia

1. **Evidenzia una parola** in qualsiasi programma e lasciala selezionata.
2. Premi **Ctrl+Alt+D** (**⌘⌥D** su macOS).
3. Fushi prende la selezione e apre una scheda di ricerca **accanto al puntatore**.

Gli aspetti importanti:

- **La scheda non ruba il focus**: fluttua sopra il programma attuale, ma quel programma resta in primo piano, quindi la digitazione e i comandi del gioco non vengono toccati. Premi Esc o clicca fuori dalla scheda per chiuderla.
- **Premere di nuovo cerca la nuova selezione**: seleziona un'altra parola e premi la scorciatoia; la scheda passa alla nuova parola senza chiudersi prima.
- **Puoi continuare a cercare dentro la scheda**: tocca una parola in una definizione e la scheda successiva si apre accanto; puoi scendere in profondità livello dopo livello (ricerca annidata), proprio come nel popup dentro l'app — vedi [Come funziona il popup di ricerca?](/faq/lookup-popup.it)
- **Audio e creazione di schede funzionano**: l'altoparlante riproduce l'audio della parola e il più crea una scheda che va al [ripasso di Fushi](/faq/srs.it) (predefinito) o ad Anki in base a **Destinazione del mining** in **Impostazioni → Creazione schede**; se la parola è già stata creata, la ✓ ti permette di sovrascrivere una scheda, vederla / aprirla nel ripasso di Fushi (aprirla in Anki se usi Anki) o aggiungere un duplicato.
- **Fushi deve essere in esecuzione**: la ricerca usa i dizionari nel processo principale di Fushi; se chiudi Fushi, la scorciatoia sparisce. Ridotto a icona o in background va bene.

### Cambiare la scorciatoia, usare i tasti laterali del mouse o un gamepad

**Impostazioni → Generale → Tastiera e gamepad → Scorciatoie → Globale (esterno all'app)** ha tre voci:

- **Scorciatoia di ricerca fuori dall'app**: l'azione descritta sopra, Ctrl+Alt+D per impostazione predefinita. Cambiala con un'altra combinazione, oppure assegna un **tasto laterale del mouse** (indietro / avanti): per il mouse sono accettati solo i tasti laterali, perché gli altri tasti mantengono il loro significato normale in altre app e vengono rifiutati. Si possono assegnare anche i pulsanti del gamepad (nessuno per impostazione predefinita, perché l'assegnazione ha la precedenza sui controlli del gamepad nella pagina).
- **Porta in primo piano e apri la pagina di ricerca**: Ctrl+Alt+F per impostazione predefinita. Non prende alcuna selezione; porta semplicemente la finestra principale di Fushi in primo piano sulla pagina di ricerca in modo che tu possa digitare o incollare.
- **OCR dello schermo (ovunque)**: Ctrl+Alt+O per impostazione predefinita, la stessa cosa di «OCR dello schermo» sul pulsante flottante (vedi sotto), senza cliccare prima sul pulsante.

Su macOS, Ctrl diventa ⌘ per tutte e tre.

La procedura guidata iniziale ha un passaggio «Cerca fuori da Fushi» che lo dimostra e mostra il tasto attualmente assegnato.

### Portare con sé l'intera frase: Cattura contesto selezione

Per impostazione predefinita la scorciatoia ottiene solo i caratteri selezionati (Fushi simula una copia per leggere la selezione). Attiva «**Cattura contesto selezione**» in **Impostazioni → Ricerca → Attivazione ricerca** e Fushi legge anche il testo attorno alla selezione dall'app in primo piano, mostra la frase corrente nella scheda di ricerca e la usa come frase d'esempio quando crei la scheda (Windows / macOS / Linux).

È disattivata per impostazione predefinita: legge testo dalle finestre di altri programmi, il che è delicato per la privacy, quindi attivala solo se vuoi. I programmi che non espongono il loro testo tramite le interfacce di accessibilità tornano automaticamente alla ricerca della sola selezione.

### Portare con sé la voce: Cattura l'audio di altre app

Quando cerchi qualcosa mentre guardi uno stream, giochi a un gioco mobile o ascolti la radio, spesso vuoi anche l'audio di quella battuta. Attiva «**Cattura l'audio di altre app**» nel gruppo «Voce del gioco» di **Impostazioni → Pulsante flottante** (Windows e Android 10+): Fushi tiene in memoria gli ultimi 60 secondi di suono, e le schede create da ricerche fuori dall'app (scorciatoia, pulsante flottante, OCR dello schermo) ricevono come audio della frase la battuta immediatamente precedente alla ricerca; prima di creare la scheda puoi regolare l'audio della frase trascinando entrambe le estremità attorno alla battuta che vuoi. Windows registra il mix di sistema; Android ti chiede di approvare la condivisione dello schermo ogni volta che lo attivi. Alcuni giochi bloccano l'acquisizione e registrano silenzio.

### macOS: concedi prima «Accessibilità»

macOS richiede l'accesso Accessibilità per leggere il testo selezionato in altre app; senza di esso la scorciatoia cerca il testo attuale negli appunti. Fushi lo richiede la prima volta che premi la scorciatoia, oppure puoi usare «**Concedi il permesso di Accessibilità per la ricerca fuori dall'app**» in **Impostazioni → Ricerca → Attivazione ricerca**. Abilita Fushi in Impostazioni di Sistema > Privacy e sicurezza > Accessibilità, poi premi di nuovo la scorciatoia.

### Tenere la scheda fuori da screenshot, registrazioni e streaming

«**Blocca cattura schermo**» in **Impostazioni → Ricerca → Finestra popup** esclude la finestra popup di ricerca da screenshot, registrazione dello schermo e streaming dal vivo (Windows / macOS). È disattivata per impostazione predefinita, quindi gli screenshot catturano la scheda; attivala quando fai streaming o registri tutorial e non vuoi che gli spettatori vedano le tue ricerche.

## Il pulsante flottante fuori dall'app: ricerca dagli appunti, OCR dello schermo

Alcuni testi non si possono selezionare, oppure preferisci toccare un pulsante. Attiva «**Mostra sopra altre app**» in **Impostazioni → Pulsante flottante** e il pulsante continua a fluttuare sopra gli altri programmi dopo che sei uscito da Fushi. Quando è espanso può contenere questi pulsanti:

- **Ricerca fuori dall'app**: cerca il testo attualmente selezionato nel programma in primo piano — la stessa cosa della scorciatoia.
- **Cerca negli appunti**: legge il testo negli appunti e apre una scheda di ricerca accanto al pulsante. Comodo per «prima copia, poi cerca» — per esempio quando uno strumento come Textractor copia le righe del gioco negli appunti, un tocco sul pulsante le cerca.
- **OCR dello schermo**: cattura il display su cui si trova il pulsante, trova il testo con il riconoscimento del testo integrato nel sistema e sovrappone una copia congelata dello schermo in modo che tu possa **toccare i caratteri per cercarli**. Testo nelle immagini, schermate di gioco, fotogrammi video e testo dell'interfaccia non selezionabile funzionano tutti così.
- **Cerca**: porta Fushi in primo piano e apre la pagina di ricerca.
- **Apri Fushi**, sincronizza ora e così via.

I primi tre pulsanti di ricerca richiedono che il modulo «Ricerca» sia attivo (**Impostazioni → Navigazione e Home → Moduli funzionalità**). I pulsanti del pulsante flottante si scelgono separatamente per ogni contesto (lettore di libri, lettore di manga, player video, altre pagine, fuori dall'app).

Nota che Fushi **non monitora gli appunti in background**: legge gli appunti una sola volta, solo quando tocchi «Cerca negli appunti». Per una configurazione di gioco in cui ogni riga copiata compare automaticamente, usa l'hook di testo descritto sotto.

## Android: il menu di testo e il pulsante flottante

Android passa il testo selezionato a Fushi tramite il menu di testo o il foglio Condividi:

1. **Tieni premuta una parola** in un'altra app e regola le maniglie per coprirla.
2. Tocca **Fushi** nel menu di testo, oppure tocca Condividi e scegli Fushi.
3. La ricerca si apre sopra l'altra app; chiudila per tornare indietro. Anche ricerche annidate, audio e creazione di schede funzionano lì.

Anche Android ha un pulsante flottante fuori dall'app: attiva «Mostra sopra altre app» in **Impostazioni → Pulsante flottante**; per restare sullo schermo ha bisogno del permesso di visualizzazione sopra le altre app. Su Android il pulsante offre «Ricerca fuori dall'app» (apre una finestra di ricerca con barra di ricerca senza entrare nell'app principale), «Cerca negli appunti», «OCR dello schermo» e «Ricerca da foto» (fotografa un libro cartaceo, un cartello o lo schermo di un altro dispositivo, poi tocca il testo).

## Browser, giochi e altri strumenti

- **Pagine web**: tieni premuto Maiusc e passa sopra una parola in qualsiasi pagina con l'estensione del browser di Fushi (Chrome, Edge e altri browser Chromium su computer, Vivaldi su Android) — oppure apri la pagina nel modulo Browser integrato di Fushi e tocca semplicemente le parole; i passaggi di installazione sono in [Come cerco le parole nel browser?](/faq/browser-lookup.it) Condivide i dizionari con la ricerca globale e sulle pagine web è più fluida della scorciatoia.
- **Galgame**: su Windows Fushi può agganciare direttamente i dialoghi del gioco e farti toccare le parole e creare schede in un overlay; vedi [Come aggancio un galgame a Fushi?](/faq/galgame.it)
- **Strumenti di cattura del testo come Textractor / LunaTranslator / mpv**: «Texthooker (ricevi testo)» nel gruppo «Integrazioni esterne» di **Impostazioni → Ricerca** si collega al loro WebSocket; le righe vengono inviate a Fushi, dove tocchi le parole per cercarle.
- **Strumenti che parlano il protocollo yomitan-api, come GameSentenceMiner**: attiva il «Server Fushi API» in **Impostazioni → Servizi locali** così interrogano i dizionari di Fushi.
- **Rimandi del dizionario nelle schede Anki**: durante la creazione, Fushi riscrive i link interni al dizionario nelle definizioni come link `fushi://lookup`; su Windows e Android, cliccandone uno si apre Fushi e si cerca quella parola.

## Problemi comuni

- **La scorciatoia non fa nulla**: assicurati che Fushi sia in esecuzione e che il modulo «Ricerca» non sia disattivato; la scorciatoia potrebbe entrare in conflitto con un altro programma — scegli un'altra combinazione in Impostazioni → Generale → Tastiera e gamepad → Scorciatoie → Globale (esterno all'app).
- **Cerca un'altra parola / l'ultima cosa che ho copiato**: alcuni programmi non rispondono alla copia simulata, quindi la selezione non è stata catturata. Prova un altro programma, oppure copia manualmente e usa «Cerca negli appunti» del pulsante flottante.
- **Su macOS cerca solo gli appunti**: Accessibilità non è stata concessa; vedi sopra.
- **Nessuna frase d'esempio nella scheda**: «Cattura contesto selezione» è disattivata per impostazione predefinita; se è attiva e non c'è comunque nulla, quel programma non espone il testo circostante.
- **L'OCR dello schermo non riconosce il testo**: il riconoscimento del testo del sistema fatica con testo minuscolo, caratteri stilizzati e basso contrasto; quando il testo si può selezionare, preferisci la scorciatoia.
- **La ricerca con scorciatoia o il pulsante flottante non compare su Linux**: richiedono una sessione X11. Per la tua build o il tar.gz, avvia Fushi con `GDK_BACKEND=x11` su un desktop Wayland (il Flatpak lo fa già); le differenze tra piattaforme sono in [Quali piattaforme sono supportate?](/faq/platforms.it)
