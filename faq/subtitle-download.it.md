---
title: "Dove trovo i sottotitoli giapponesi per gli anime? Fushi può cercare e scaricare sottotitoli?"
description: "Sì. Tocca «Cerca sottotitoli online» nel menu dei sottotitoli del player e Fushi cerca contemporaneamente su Jimaku, OpenSubtitles, SubDL e sulla libreria di sottotitoli AJATT, abbina i file agli episodi e può scaricare un'intera stagione in blocco; i sottotitoli scaricati vengono allineati automaticamente alla traccia di sottotitoli incorporata del video, pronti per la ricerca delle parole e per creare schede per il ripasso di Fushi o per Anki."
category: "Video"
order: 84
date: 2026-11-30
lang: it
---

Quando impari il giapponese con gli anime, i sottotitoli vengono prima di tutto: solo con i sottotitoli giapponesi puoi toccare le parole per cercarle e creare schede riga per riga. I video grezzi di solito non includono sottotitoli giapponesi, quindi serve un sottotitolo esterno a parte. Fushi integra nel player l'intera catena — trovare → scaricare → abbinare agli episodi → allineare i tempi — così non devi cercare sui siti, scaricare, decomprimere e rinominare i file da solo.

Questo articolo spiega come usarlo, quali fonti esistono e di cosa ha bisogno ciascuna, e cosa fare quando i tempi di un download non sono giusti. Se non esistono sottotitoli giapponesi da nessuna parte, come ultima risorsa puoi [generarne uno con il riconoscimento vocale](/faq/asr-subtitles.it).

## Prima configura le fonti dei sottotitoli

Le fonti dei sottotitoli si configurano in un unico posto, **Impostazioni → Servizi online → Fonti dei sottotitoli**. Sono quattro:

| Fonte | Ideale per | Cosa serve |
|---|---|---|
| **Jimaku** | Sottotitoli giapponesi per anime e live action giapponesi — la prima scelta per chi studia | Una chiave API gratuita: registrati o accedi a Jimaku, generane una nella pagina dell'account (jimaku.cc/account) e incollala |
| **OpenSubtitles** | Sottotitoli multilingua per film e serie | Una chiave API è integrata nell'app, quindi funziona subito; facoltativamente accedi con il tuo account per usare la tua quota personale di download, oppure inserisci una chiave tua; puoi indicare le lingue desiderate come codici separati da virgole, ad es. `ja,en` |
| **SubDL** | Sottotitoli in inglese e multilingua per film e serie, abbinati tramite ID IMDb / TMDB | Una chiave API gratuita (subdl.com/panel/api); i download usano una quota giornaliera anonima per IP |
| **AJATT** | Una libreria gratuita di sottotitoli giapponesi (un mirror di kitsunekko) | Niente — è attiva per impostazione predefinita; i file dei sottotitoli vengono scaricati da GitHub |

Ognuna ha il proprio interruttore; se è disattivata, non viene cercata anche se è stata inserita una chiave. Inoltre, in **Impostazioni → Video → Sottotitoli → Recupero e allineamento** trovi «**Lingua per la ricerca dei sottotitoli**»: per impostazione predefinita segue la lingua del video stesso (traccia audio / metadati recuperati); scegli una lingua per preferirla sempre — impostala su giapponese se è quello che studi, e i risultati in giapponese compariranno per primi.

Le credenziali API non vengono mai esportate con i backup; se usi l'[interconnessione di Fushi](/faq/interconnect.it), possono essere sincronizzate con i dispositivi associati, così non devi reinserirle sull'altro dispositivo.

## Cercare i sottotitoli di un episodio nel player

1. Apri l'episodio, vai al menu **sottotitoli** del player, tocca **Cerca sottotitoli online** per aprire la pagina di ricerca a schermo intero e scegli l'ambito **Questo episodio**.
2. Il nome della serie e l'episodio sono precompilati dal titolo e dai metadati recuperati; correggili se serve: inserisci il nome dell'opera in **Nome della serie** (prova in giapponese, inglese o rōmaji) e lascia vuoto **Episodio (opzionale)** per elencare tutti gli episodi.
3. Jimaku prima conferma la **Serie** su AniList in modo che stagioni diverse con lo stesso nome non vengano mescolate; quando non riesce a confermarla, avverte che i risultati sono stati cercati direttamente per titolo e potrebbero includere altre stagioni della serie.
4. Tocca **Trova sottotitoli**, scegli una voce di fonte più in basso, poi un file tra i risultati da scaricare. I risultati si possono filtrare per **Lingua** e tipo, e puoi digitare una parola chiave in **Filtra risultati (es. WEBRip, BD)** per filtrare per versione.
5. Al termine del download, il sottotitolo viene allegato all'episodio e selezionato; il sottotitolo esterno compare nell'elenco delle tracce dei sottotitoli e puoi toccare le parole per cercarle.

Suggerimento: i siti di sottotitoli spesso hanno sia un timing **BD** sia uno **WEB** per la stessa serie; scegliere quello che corrisponde alla versione del tuo video ti risparmia la maggior parte del lavoro di allineamento ([come leggere i nomi delle release](/faq/release-names.it)). Funzionano anche i **pacchetti di stagione** pubblicati dai gruppi di fansub: Fushi estrae questo episodio dal pacchetto in base al numero dell'episodio. I pacchetti ZIP vengono decompressi direttamente; i pacchetti RAR / 7z non si possono ancora decomprimere — scaricali dal sito, estraili manualmente e allega il file con **Importa file di sottotitoli…**.

## Scaricare un'intera stagione in blocco

Non serve cercare episodio per episodio quando guardi una serie intera. Nella pagina di ricerca dei sottotitoli porta l'ambito su **Intera collezione** (anche il menu contestuale di una collezione nella libreria e la pagina di dettaglio della collezione hanno la voce **Recupera sottotitoli per raccolta**):

- Associa la serie e scegli una fonte di sottotitoli; Fushi abbina ogni episodio a un file di sottotitoli in base al numero di episodio nel nome del file e divide automaticamente i sottotitoli dei pacchetti di stagione;
- Tocca **Scarica tutto** per scaricare e allegare ogni episodio; al termine indica quanti ne sono stati recuperati;
- Le **Impostazioni sottotitoli della raccolta** ti permettono di impostare una **Lingua sottotitoli predefinita** solo per quest'opera (vuoto = segui la lingua del video stesso) e una **versione preferita** — i download in blocco scelgono prima quella versione, così l'intera stagione condivide lo stesso timing, invece di un episodio in BD e il successivo in WEB.

## Senza cercare a mano: sottotitoli automatici

Due percorsi automatici, entrambi attivi solo quando è configurata una fonte di sottotitoli:

- **Sottotitoli con i download di anime**: quando [scarichi anime](/faq/anime-download.it) con Fushi e scegli di includere i sottotitoli, dopo il download i sottotitoli giapponesi vengono cercati su Jimaku e abbinati episodio per episodio.
- **Recupero automatico dei sottotitoli dopo lo scraping**: con «Recupero automatico sottotitoli dopo lo scraping» attivo in **Impostazioni → Video → Sottotitoli → Recupero e allineamento**, i video che dopo lo [scraping](/faq/scraping.it) non hanno ancora un sottotitolo ne ricevono automaticamente uno dalle fonti di sottotitoli online che hai configurato. **Non sovrascrive mai un sottotitolo esistente**.

## Sottotitolo scaricato fuori sincrono: allinearlo alla traccia incorporata

Un sottotitolo esterno non è stato creato per il tuo preciso file video, quindi è normale che sia in anticipo o in ritardo di qualche secondo. Molti video hanno una propria traccia di sottotitoli di testo (anche in inglese o cinese) i cui attacchi di riga sono perfettamente allineati a questo video, e Fushi la usa come riferimento:

- **Automatico**: **Allinea automaticamente i sottotitoli scaricati**, sotto **Recupero e allineamento** (attivo per impostazione predefinita), allinea i sottotitoli scaricati alla traccia di sottotitoli del video stesso — cambia qualcosa solo quando gli indizi sono solidi, altrimenti lascia il sottotitolo com'è;
- **Manuale**: durante la riproduzione apri il **Banco di lavoro dei sottotitoli** dal menu dei sottotitoli e tocca **Allinea ai sottotitoli incorporati** tra i suoi strumenti. Se c'è corrispondenza, viene salvato un nuovo sottotitolo allineato (l'originale non viene toccato); quando il risultato è incerto, una finestra mostra lo spostamento suggerito e ti lascia decidere; se non c'è corrispondenza (episodio sbagliato, montaggio diverso), te lo dice e lascia tutto com'era;
- Se questo sottotitolo è stato allineato automaticamente al momento del download, lo stesso pulsante offre **Ripristina originale**, che ripristina i tempi originali come nuovo sottotitolo.

Se il video non ha una traccia di sottotitoli di testo da usare come riferimento, usa il cursore di sincronizzazione, **Allinea sottotitoli**, **Allineamento forma d'onda** o **Risincronizza con il modello vocale** per correggere riga per riga — vedi [i sottotitoli non corrispondono all'immagine](/faq/subtitle-sync.it).

## Situazioni comuni

- **La ricerca dice che non è configurata alcuna fonte di sottotitoli, o che tutte le fonti di sottotitoli online sono disattivate**: vai in **Impostazioni → Servizi online → Fonti dei sottotitoli** e attivane almeno una. Per provare e basta, AJATT e OpenSubtitles non richiedono nulla.
- **Una fonte «ha rifiutato la chiave API»**: la chiave è sbagliata o scaduta; generane una nuova su quel servizio e incollala di nuovo.
- **«Nessun sottotitolo trovato per l'episodio N»**: svuota il campo dell'episodio per vedere tutti i risultati — alcuni file di sottotitoli non hanno il numero di episodio e Fushi ti segnala che ci sono file senza etichetta che puoi provare; oppure prova un'altra grafia del titolo (originale giapponese / inglese) o un'altra fonte.
- **I risultati sono di un'altra stagione**: scegli la stagione giusta nel campo della serie o aggiungi la stagione al nome della serie.
- **Vuoi cinese / inglese accanto come riferimento**: scarica uno dei due come sottotitolo secondario — vedi [usare i sottotitoli secondari (bilingui) come ponte](/faq/secondary-subtitle.it).
- **Hai già un file di sottotitoli in locale**: un sottotitolo esterno nella stessa cartella con lo stesso nome viene riconosciuto automaticamente; per i file con nomi diversi usa **Importa file di sottotitoli…** nel menu dei sottotitoli. Per le differenze tra i formati dei sottotitoli vedi [formati dei sottotitoli](/faq/subtitle-formats.it).
- **I sottotitoli cinesi impressi nel video disturbano quelli giapponesi**: attiva «Maschera sottotitoli» nel gruppo «Sottotitoli impressi» di **Impostazioni → Video → Sottotitoli** e imposta il posizionamento su **Intelligente**; usa l'OCR sul dispositivo per coprire il testo impresso solo finché c'è testo sullo schermo.

Se non hai ancora Fushi, scaricalo dalla [pagina di download](/it/download).
