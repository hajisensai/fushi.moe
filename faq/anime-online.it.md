---
title: "Come guardo gli anime in streaming tramite una fonte video?"
description: "Con un'estensione di fonte video Aniyomi installata, trova una serie in Sfoglia → Fonti e tocca un episodio: viene riprodotto nel lettore integrato di Fushi e prosegue in automatico; se lo stream include sottotitoli giapponesi puoi toccare le parole per cercarle e creare schede (di default nel ripasso di Fushi, oppure in Anki). Puoi anche aggiungere le serie alla libreria o scaricarle. Windows, macOS, Linux e Android; non su iOS."
category: "Video"
order: 80
date: 2026-11-30
lang: it
---

Prima devi aver installato almeno un'estensione di fonte video (vedi [Cosa sono le estensioni Mihon / Aniyomi?](/faq/mihon.it)). Disponibile su Windows, macOS, Linux e Android; per le regole dell'App Store la versione iOS non ha fonti video online.

## Trova → tocca un episodio → riproduci

Vai su **Sfoglia → Fonti**, passa a «Fonti» sulla destra e scegli «Video» (la scheda «Fonti» in alto nella videoteca è la stessa pagina), poi apri una fonte: Popolari / Ultimi / Cerca. La pagina di una serie mostra i dettagli e l'elenco degli **episodi**; toccando un episodio si passa direttamente al lettore integrato:

- usa lo stream che l'estensione mette al primo posto (le preferenze di qualità / lingua si impostano nelle preferenze della fonte dell'estensione stessa); per cambiare, scegli un altro stream nel menu **Qualità** del lettore: la tua scelta viene ricordata per quell'episodio;
- alla fine parte automaticamente l'episodio successivo; posizione di riproduzione, posizione dei sottotitoli e offset di sincronizzazione vengono ricordati per episodio;
- «Apri sul sito web» porta al sito della fonte.

## Da dove vengono i sottotitoli

Se lo stream include una traccia di sottotitoli (nell'ecosistema Aniyomi per lo più WebVTT), viene caricata come sottotitolo esterno: **solo i sottotitoli giapponesi permettono di toccare le parole e creare schede**; la lingua che ottieni dipende dal sito. Se il sito offre solo sottotitoli in inglese / cinese, importa a mano un sottotitolo giapponese come per un video locale ([Jimaku](https://jimaku.cc) ha la maggior parte delle serie) e [regola i tempi](/faq/subtitle-sync.it) se sono sfasati.

## Aggiungere alla libreria, scaricare

La pagina della serie offre anche:

- **Aggiungi alla videoteca**: ogni episodio diventa una voce online nella tua videoteca, raggruppata in una raccolta per serie, così puoi riprendere direttamente dalla videoteca; un nuovo tocco aggiunge solo gli episodi nuovi. «Rimuovi dalla videoteca» rimuove solo le voci online: gli episodi scaricati restano.
- **Scarica questo episodio / Scarica tutto**: salva il video in locale, con l'avanzamento in **Sfoglia → Download**; poi, toccando quell'episodio si riproduce il file locale, offline, e funziona anche l'esportazione di clip.

## Creare schede da video online

Creare schede da uno stream richiede di recuperare audio e fotogrammi sul momento, più lentamente che con i file locali; per questo, dopo aver toccato crea, il popup di ricerca si chiude subito, il video continua a scorrere e la scheda viene costruita in background. «Mining da video online» in **Impostazioni → Creazione schede** decide dove va:

- **In background** (predefinito): quando i contenuti multimediali sono pronti, la scheda viene scritta direttamente nella tua destinazione (ripasso di Fushi o Anki); gli errori vengono segnalati e si può riprovare;
- **Dopo la visione**: le schede restano in un elenco in sospeso e vengono scritte insieme nella tua destinazione quando esci dal lettore o tocchi «Aggiungi tutto»: puoi prima eliminare quelle toccate per errore.

## Differenze rispetto ai download di anime

Le fonti online vincono per la riproduzione immediata; per i sottotitoli giapponesi Jimaku automatici, gli abbonamenti per episodio e la scelta della release in prima persona, usa i [download di anime](/faq/anime-download.it).

## Situazioni comuni

- **Nessuno stream riproducibile per questo episodio**: nessuno degli stream del sito per quell'episodio è stato risolto; prova un altro stream, un'altra fonte o «Apri sul sito web» per vedere se il sito stesso è ancora attivo.
- **Qualità scarsa / scatti**: cambia stream dal menu «Qualità»; con un solo stream ottieni ciò che offre il sito.
- **L'estensione della fonte video non è installata o è disattivata**: le voci online nella tua libreria dipendono dall'estensione originale; reinstallala o attivala in «Sfoglia → Fonti → Estensioni».
- **Verifica del sito / non si trova nulla**: vedi [le situazioni comuni dell'articolo sulle estensioni](/faq/mihon.it).
