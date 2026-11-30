---
title: "Cos'è il download con IA in Fushi? Come faccio scaricare anime all'IA e mi serve una IA mia?"
description: "Di' un titolo all'IA: trova l'opera, sceglie una release e la scarica o si iscrive, con i sottotitoli abbinati automaticamente. Prima configuri il tuo provider di IA in «Impostazioni → IA» (fatturazione ai prezzi di quel provider; funziona anche un modello locale). Senza provider, tutto il resto continua a funzionare. Non disponibile su iOS."
category: "Download"
order: 92
date: 2026-11-30
lang: it
---

Il **download con IA** affida a una IA il percorso «trova l'opera → scegli una release → scarica / iscriviti → abbina i sottotitoli»: di' «Spy x Family stagione 2» e l'IA trova l'opera, sceglie una release adatta e, dopo la tua conferma, la scarica o si iscrive, con i sottotitoli abbinati automaticamente. Funzionano anche le serie intere: elenca tutte le stagioni e i film, «Intera serie» li scarica insieme e si iscrive a ciò che è ancora in onda.

Fushi non fornisce un servizio di IA; usa **un provider di IA che configuri tu**, quindi devi impostarne uno una volta. La versione iOS non ha funzioni di download per le regole dell'App Store, quindi non ha nemmeno il download con IA.

## Passo 1: configura un provider di IA

**Impostazioni → IA** (se questa riga manca, attiva prima «IA» in **Impostazioni → Navigazione e Home → Moduli funzionalità**: disattivarla nasconde tutti i punti di accesso all'IA e ferma tutte le richieste all'IA):

1. **Configurazione dei provider** → **Aggiungi provider**: sono incluse diverse preimpostazioni, oppure puoi inserire qualsiasi endpoint API compatibile con Chat Completions. Inserisci la chiave API, tocca «Recupera modelli», scegli un modello ed esegui «Prova connessione». Per un server di modelli sul tuo computer (`http://localhost`), attiva «Consenti HTTP semplice».
2. **Provider per funzione** → impostalo come **Provider predefinito**. Tutte le funzioni di IA lo usano se non ne viene assegnato un altro; per usare un provider diverso per una funzione, o nessuna IA, modifica solo quella funzione.

Il provider scelto ti fattura ai propri prezzi; Fushi non è coinvolto. Se non è configurato alcun provider, toccare un punto di accesso all'IA ti porta prima qui.

## Passo 2: di' all'IA cosa vuoi

L'IA sceglie le release dalle fonti di risorse che hai configurato tu: Fushi non include siti BT, quindi prima di scaricare video aggiungi un sito BT o un indicizzatore Torznab in **Impostazioni → Servizi online → Indicizzatori di risorse** (vedi [l'articolo su BitTorrent](/faq/bittorrent.it)); altrimenti l'IA trova l'opera ma non ha release tra cui scegliere.


- **Video**: il pulsante ✨ accanto alla casella di ricerca in **Sfoglia → Scopri** (la scheda «Scopri» della libreria video funziona allo stesso modo), oppure **Chiedi all'IA di scaricare un'opera** nel menu «⋯» della pagina di dettaglio di un'opera.
- **Romanzi, manga, giochi**: il pulsante ✨ **Download con IA** alla fine della riga di ricerca nelle rispettive pagine Scopri. Consiglia fino a tre risultati e confermi ciascuno con «Scarica».

Una conversazione video procede più o meno così:

1. Di' il titolo. Con una sola corrispondenza viene scelta direttamente; con più corrispondenze l'IA ne sceglie una quando è sicura e te lo dice, altrimenti elenca i candidati da toccare.
2. Chiede solo ciò che manca: per una serie ancora in onda, «Scarica ora» o «Iscriviti»; le serie concluse vengono semplicemente scaricate. Qualità e lingua dei sottotitoli vengono chieste la prima volta: spunta «Usa come predefinito da ora in poi» e non te lo chiederà più.
3. Mostra un riepilogo della release scelta; «Usa questa» la avvia, «Un'altra versione» mostra la release successiva.

Per identificare le opere, Fushi stesso recupera articoli da fonti di «conoscenza web» come Wikipedia, Moegirlpedia e Anime News Network e li passa all'IA (il provider non ha bisogno di accesso al web), e ogni opera elencata viene verificata con le fonti di metadati.

## Qualità, fonte e sottotitoli predefiniti

Tutto in **Impostazioni → IA → Download video con IA**: qualità predefinita («la più alta disponibile» o «chiedi ogni volta» sono opzioni), fonte preferita (ad es. prima Blu-ray), bitrate, lingua dei sottotitoli (per impostazione predefinita la lingua originale dell'opera) e salta gli extra (PV, CM, NCOP/NCED e simili non vengono scaricati).

## Lascia che sia il computer a scaricare

Una volta associato il telefono tramite l'[interconnessione Fushi](/faq/interconnect.it), scegli un computer associato o un server Fushi in «Esegui su un computer accoppiato» in **Impostazioni → IA** (è la stessa impostazione di «Scarica sul dispositivo» nelle impostazioni di download) e il download con IA verrà eseguito lì: usa l'assegnazione di IA e i download di quel dispositivo, i file finiscono lì e il telefono si limita alla conversazione.

## Altre funzioni di IA

Lo stesso provider può anche: scegliere la voce di dizionario giusta per la frase durante la ricerca (il ✨ nella barra superiore del popup), rileggere con un modello di visione i testi dei balloon dei manga, aiutare a scegliere l'opera quando lo scraping è incerto, riordinare i risultati della ricerca dei sottotitoli per il recupero dei sottotitoli in background, generare stili del popup del dizionario / stili delle schede Lapis / temi personalizzati da una descrizione e scrivere regole di pulizia per il testo dell'hook dei galgame. Ognuna si può disattivare singolarmente in «Provider per funzione».
