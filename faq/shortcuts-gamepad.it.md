---
title: "Fushi supporta le scorciatoie da tastiera e i gamepad? Come riassegno i tasti e cerco le parole con un controller?"
description: "Sì. Lettore, manga, video, schermata Home e popup del dizionario hanno tutti assegnazioni predefinite per tastiera e gamepad, e ognuna può essere riassegnata, cercata per tasto e liberata dai conflitti in Impostazioni → Generale → Tastiera e gamepad → Scorciatoie. Tieni premuto L1 sul controller per la «Modalità ricerca con controller», muovi un cursore di ricerca e premi X per creare una scheda; attiva la navigazione del focus con tastiera e gamepad e puoi fare a meno di mouse e touchscreen: guardare anime e leggere light novel dal divano. Include le tabelle dei tasti predefiniti e le differenze tra piattaforme."
category: "Installazione e configurazione"
order: 57.9
date: 2026-11-30
lang: it
---

Sì. Le scorciatoie di Fushi sono un unico registro unificato: tastiera, gamepad, pulsanti del mouse e rotellina possono essere associati alla stessa azione, e quasi ogni azione può essere riassegnata. Gli usi tipici sono girare pagina e cercare parole con la tastiera alla scrivania, oppure collegare il computer alla TV e guardare anime e leggere dal divano con un controller.

## Dove cambiare le assegnazioni

**Impostazioni → Generale → Tastiera e gamepad → Scorciatoie**.

La pagina è raggruppata per ambito: **Globale**, **Indietro / Esci**, **Globale (esterno all'app)**, **Home**, **Lettore**, **Audiolibro**, **Manga**, **Video**, il browser integrato, **Musica**, **Lettore musicale**, **Ripasso SRS**, **Navigazione del focus**, **Modalità ricerca con controller**, **Popup dizionario**. Ogni azione mostra le sue assegnazioni attuali di tastiera, gamepad e mouse; tocca un'azione per registrare una nuova assegnazione (Esc annulla).

Alcune funzioni utili:

- **Ricerca**: la casella di ricerca in alto trova nomi di azioni o tasti.
- **Cerca premendo un tasto**: premi un tasto o un pulsante del controller e vengono elencate le azioni associate; è la prima cosa da provare quando un tasto sembra non fare nulla.
- **Conflitti**: se il nuovo tasto è già occupato, ti viene detto quale azione lo possiede e puoi scegliere **Sostituisci** (spostarlo sull'azione corrente), **Scambia** o **Mantieni entrambe** (quando entrambe sono attive, l'ordine degli ambiti decide quale scatta).
- **Layout del controller**: oltre alla vista a elenco puoi passare a uno schema del controller che mostra cosa fa ogni pulsante; «Stile pulsanti gamepad» sceglie le etichette Xbox, PlayStation o Nintendo Switch.
- **Ripristina i predefiniti**: per gruppo, oppure «Ripristina tutti i predefiniti». Le azioni modificate sono contrassegnate come personalizzate.

Su **macOS**, Ctrl nelle assegnazioni predefinite diventa automaticamente Cmd, e alcuni tasti che il sistema intercetterebbe sono sostituiti da equivalenti liberi: riproduzione / pausa dell'audiolibro è Option+Spazio, e lo schermo intero della finestra è Ctrl+Cmd+F.

## Assegnazioni predefinite comuni (desktop)

### Lettore (EPUB / light novel)

| Azione | Tastiera | Gamepad |
|---|---|---|
| Pagina successiva | PageDown / → / ↓ / Spazio | RB, croce direzionale destra |
| Pagina precedente | PageUp / ← / ↑ / Maiusc+Spazio | LB, croce direzionale sinistra |
| Mostra / nascondi i controlli | M | Y |
| Entra nel cursore di ricerca / cerca | Invio | Usa la modalità ricerca con controller (sotto) |
| Crea una scheda dal popup | Ctrl+Invio | — |
| Apri il menu delle impostazioni | T | — |
| Apri la navigazione (indice) | Ctrl+F | — |
| Apri la galleria delle illustrazioni | G | — |
| Apri le statistiche di lettura | I | — |
| Apri il pannello dell'audiolibro | B | — |
| Metti in pausa / riprendi il timer di lettura | P | — |
| Attiva / disattiva il furigana | — | R3 (clic dello stick destro) |

Nei libri verticali da destra a sinistra (l'impostazione predefinita giapponese), ← è la pagina successiva e → la precedente, in linea con la direzione in cui il libro si sfoglia.

Il cursore di ricerca è pensato per chi usa la tastiera senza mouse: premi Invio per far comparire il cursore, spostalo sulla parola con le frecce e conferma per cercarla, senza toccare nulla. Quando il cursore è sul popup del dizionario, `]` / `[` passano al dizionario successivo / precedente e `.` / `,` alla voce successiva / precedente.

### Modalità ricerca con controller (lettore, manga, video, testi e altro)

La ricerca con il controller funziona ovunque allo stesso modo tramite la «Modalità ricerca con controller»: per impostazione predefinita **tieni premuto L1** per entrarci (oppure impostala su «Select attiva/disattiva» o «Disattivato» in **Impostazioni → Generale → Tastiera e gamepad**). Tasti predefiniti nella modalità:

| Azione | Gamepad |
|---|---|
| Sposta il cursore di una parola a sinistra / destra (cerca appena si ferma) | Croce direzionale ← / → |
| Riga precedente / successiva (riga di sottotitoli, di testo, di testo canzone, blocco OCR) | Croce direzionale ↑ / ↓ |
| Passa tra spostamento per parola e per carattere | L3 |
| Accorcia / allunga di un carattere la fine della selezione | Stick destro ← / → |
| Crea una scheda | X |
| Riproduci la pronuncia | Y |
| Voce successiva / precedente | RT / LT |
| Entra nei risultati (scegli una parola nel popup, ricerca annidata) | A |
| Chiudi i risultati / esci dalla modalità | B |

Tutto questo si può riassegnare nel gruppo «Modalità ricerca con controller» della pagina delle scorciatoie. Con «Tieni premuto L1», un breve tocco di L1 nelle pagine in cui c'è qualcosa da cercare esegue la sua azione normale solo al rilascio (per esempio LB per girare pagina nel lettore); se ti dà fastidio, passa a «Select attiva/disattiva».

### Audiolibro (ascolto dentro il lettore)

| Azione | Tastiera | Gamepad |
|---|---|---|
| Riproduci / pausa | Ctrl+Spazio (Option+Spazio su macOS) | L3 (clic dello stick sinistro) |
| Frase successiva | Ctrl+→ | X |
| Frase precedente | Ctrl+← | B |

Finché un audiolibro è attivo, anche un semplice Spazio passa da «gira pagina» a «riproduci / pausa», come nella maggior parte dei lettori. Nota che il B del gamepad allora significa «frase precedente» invece di tornare indietro: per uscire dal libro mentre ascolti, usa Esc sulla tastiera o il pulsante Indietro sullo schermo.

### Manga

| Azione | Tastiera | Gamepad |
|---|---|---|
| Pagina successiva / precedente | PageDown, →, ↓, Spazio / PageUp, ←, ↑ | RB, croce direzionale destra / LB, croce direzionale sinistra |
| Mostra / nascondi l'interfaccia del manga | M | Y |
| Sposta (con lo zoom) | Ctrl+frecce | — |

Sinistra e destra vengono corrette automaticamente in base alla direzione di lettura del manga (da destra a sinistra per impostazione predefinita nei manga giapponesi).

### Video

La pagina video ha molte assegnazioni e segue per lo più le convenzioni di asbplayer: Spazio / P riproduci-pausa, ← / → cerca avanti e indietro, Ctrl+← / Ctrl+→ sottotitolo precedente / successivo, R ripeti la riga corrente, F schermo intero, L elenco dei sottotitoli, B sfocatura dei sottotitoli, S schermata. Sul gamepad: A riproduci-pausa, X / Y riga precedente / successiva, LB / RB cerca avanti e indietro, croce direzionale su / giù volume, RT schermo intero, Start apre l'elenco dei sottotitoli, LT ripete la riga corrente; per la ricerca usa la modalità ricerca con controller (tieni premuto L1). L'elenco completo è in [Quali sono le scorciatoie del video?](/faq/video-shortcuts.it)

### Home e globali

| Azione | Tastiera | Gamepad |
|---|---|---|
| Indietro / esci di un livello | Esc / Alt+← | B |
| Scheda Libreria / Dizionario / Impostazioni | Ctrl+1 / Ctrl+2 / Ctrl+3 | — |
| Scheda precedente / successiva | — | LT / RT |
| Porta il focus sulla ricerca della Home | Ctrl+K | Y |
| Cerca all'interno di una pagina della libreria | Ctrl+F oppure / | — |
| Scorri di una schermata in giù / su | PageDown / PageUp | RB / LB |
| Scorri di una riga in giù / su | ↓ / ↑ | — |
| Vai all'inizio / alla fine | Home / Fine | — |
| Attiva / disattiva lo schermo intero | F11 (Ctrl+Cmd+F su macOS) | — |

C'è una sola azione «Indietro / esci di un livello»: nel lettore e nel manga chiude prima il popup del dizionario se c'è, altrimenti esce dal libro; nel video torna indietro passo dopo passo (prima l'elenco dei sottotitoli, il pannello laterale, lo schermo intero e così via, la pagina per ultima). Riassegnala una volta e tutte le pagine la seguono.

### Popup del dizionario

| Azione | Predefinito |
|---|---|
| Voce successiva / precedente | Alt+rotellina giù / Alt+rotellina su; gamepad: croce direzionale giù / su |
| Crea scheda (pulsante più) | Ctrl+Invio; gamepad: X |
| Riproduci l'audio della parola | Gamepad: Y |

Funzionano mentre il puntatore è sopra il popup. La rotellina da sola è sempre riservata allo scorrimento del contenuto del popup, quindi le assegnazioni della rotellina richiedono un tasto modificatore.

### Ricerca fuori dall'app (Windows / macOS / Linux)

Seleziona del testo in qualsiasi programma e premi la «Scorciatoia di ricerca esterna all'app» (Ctrl+Alt+D per impostazione predefinita): accanto al mouse compare una scheda di ricerca; «Porta in primo piano e apri la pagina di ricerca» è per impostazione predefinita Ctrl+Alt+F e «OCR dello schermo (ovunque)» è Ctrl+Alt+O (su macOS Ctrl diventa di nuovo Cmd). I trigger del mouse in questo gruppo accettano solo i pulsanti laterali. Sui telefoni viene attivata dal sistema (menu di selezione del testo, condivisione, pallina mobile) e non può essere riassegnata. Vedi [ricerca globale](/faq/global-lookup.it).

## Navigazione del focus: niente mouse

**Impostazioni → Generale → Tastiera e gamepad → Navigazione del focus con tastiera e gamepad**, disattivata per impostazione predefinita. Quando è attiva:

- Le frecce o lo stick del gamepad spostano il focus, e il controllo selezionato mostra un anello di focus;
- **Invio o A del gamepad confermano** (premono i pulsanti, attivano gli interruttori); i cursori e i controlli segmentati si regolano con le frecce;
- Un semplice Spazio non attiva mai un pulsante: la conferma passa sempre da Invio / A, così non fai scattare nulla per sbaglio mentre leggi;
- Su / giù dentro un campo di testo ti porta fuori dal campo;
- Indietro è sempre Esc / Alt+← / B del gamepad.

Con la navigazione del focus disattivata, ↑ / ↓ scorrono comunque la pagina e PageUp / PageDown scorrono comunque di una schermata alla volta; semplicemente non c'è l'anello di focus.

## Supporto gamepad per piattaforma

- **Windows**: i controller vengono letti tramite il componente GameInput del sistema. Se in Scorciatoie da tastiera compare «Componente GameInput non rilevato: il supporto gamepad non è disponibile», installa Windows Gaming Services.
- **macOS / iOS**: usa il framework controller del sistema; accoppia via Bluetooth e funziona.
- **Android**: il sistema passa i pulsanti del controller all'app come eventi tasto; collega un controller Bluetooth o USB e funziona.
- **Linux**: lettura dai dispositivi di input del sistema.

Su telefoni e tablet le scorciatoie da tastiera della Home sono disattivate per impostazione predefinita (restano solo le assegnazioni del gamepad), ma le assegnazioni da tastiera nelle pagine del lettore, del manga e del video e per «Indietro / esci di un livello» restano attive: collega una tastiera Bluetooth per girare pagina e controllare la riproduzione.

## Domande frequenti

- **Un tasto non fa nulla**: usa «Cerca premendo un tasto» per vedere quale azione lo possiede. Su una data pagina un tasto attiva una sola azione; un ambito precedente prevale in silenzio su uno successivo.
- **Ho assegnato Esc a un'altra azione e ora non riesco a uscire dalla pagina**: i tasti specifici della pagina hanno la precedenza su «Indietro / esci di un livello», e questa sovrascrittura non genera alcun avviso di conflitto. Rimettilo a posto in Scorciatoie da tastiera o ripristina i predefiniti.
- **Giocare ai galgame**: per ricerca e creazione di schede dentro il gioco vedi [ricerca e creazione di schede nei galgame](/faq/galgame.it); per giocare sul telefono con il touch o un controller vedi [streaming di giochi](/faq/game-streaming.it).
