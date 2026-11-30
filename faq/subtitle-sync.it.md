---
title: "I sottotitoli non coincidono con le immagini (in anticipo o in ritardo): cosa faccio?"
description: "Se i sottotitoli sono sfasati di qualche secondo fisso per tutta la durata, sottotitoli e video sono versioni diverse (BD o WEB, con o senza OP); se lo sfasamento cresce nel corso dell'episodio, i frame rate sono diversi. Il lettore di Fushi ha «Sincronizzazione sottotitoli» con cursore, allineamento automatico e allineamento della forma d'onda, ricordati per episodio; il menu dei sottotitoli permette anche di allinearsi ai sottotitoli incorporati o di risincronizzare riga per riga con un modello vocale."
category: "Sottotitoli e video: le basi"
order: 240
date: 2026-11-30
lang: it
---

Un sottotitolo esterno non è stato creato per il tuo file video esatto, quindi le discrepanze sono normali. Prima individua di che tipo di sfasamento si tratta, poi correggi di conseguenza.

## Due tipi di sfasamento

**Uno sfasamento costante**: dall'inizio alla fine il sottotitolo è in anticipo (o in ritardo) rispetto all'audio degli stessi pochi secondi. La causa sono **versioni diverse** di sottotitolo e video:

- le edizioni Blu-ray e TV / WEB differiscono: la versione BD può aggiungere secondi di nero, eliminare le transizioni delle pause pubblicitarie o iniziare con o senza una scena iniziale prima dell'OP;
- una versione ha tagliato OP / ED mentre il sottotitolo è stato creato per quella completa.

**Una deriva crescente**: corretto all'inizio, due o tre secondi in ritardo dopo venti minuti. È il **frame rate**: il sottotitolo è stato creato per una versione PAL a 25 fps e il video è a 23,976 fps, o viceversa; pochi fotogrammi al minuto si sommano fino a diventare secondi alla fine. Uno sfasamento fisso non può correggerlo; il sottotitolo va allungato.

C'è un terzo caso: **solo alcune righe sono fuori tempo**: il sottotitolo stesso è sincronizzato male, procurane un altro.

## Regolare in Fushi

Le impostazioni rapide del lettore includono «Sincronizzazione sottotitoli»:

- **Cursore / passi**: trascinalo, oppure regola a passi di ±100 ms e simili. Sottotitolo in anticipo → sposta verso il positivo (ritardo); in ritardo → negativo. Fai coincidere il momento in cui inizia una battuta con il momento in cui compare il sottotitolo e hai finito.
- **Allinea sottotitoli**: lascia che Fushi calcoli uno sfasamento.
- **Allineamento forma d'onda** (video locali): apre l'intera forma d'onda dell'audio con l'inizio di ogni riga disegnato come una linea; trascina di lato e porta le linee sui picchi del parlato. Farlo a occhio una volta è meglio che procedere per tentativi con il cursore; sui telefoni la forma d'onda potrebbe non poter essere generata, usa il cursore.

Lo sfasamento viene **ricordato per episodio**: cambiando episodio o riaprendo viene mantenuto. Anche la creazione di schede ritaglia audio e immagine con lo sfasamento applicato, quindi le schede non catturano mai la riga vicina.

Il **Banco di lavoro dei sottotitoli** nel menu dei sottotitoli del lettore (una pagina a schermo intero dalla 3.4.0) ha altri due strumenti di allineamento:

- **Allinea ai sottotitoli incorporati** (video locali): quando il video contiene una propria traccia di sottotitoli di testo (anche in inglese), gli inizi delle sue righe fanno da riferimento per sincronizzare il tuo sottotitolo esterno. Se non corrispondono (episodio sbagliato, montaggio diverso) non cambia nulla. Quando i download degli anime associano i sottotitoli a un video con traccia incorporata, sono già stati allineati così una volta.
- **Risincronizza con il modello vocale**: il riconoscimento vocale sul dispositivo ascolta l'episodio e risincronizza ogni riga, producendo un nuovo file di sottotitoli; corregge gli sfasamenti fissi così come la deriva del frame rate e gli spostamenti di segmento descritti sotto, senza cambiare un solo carattere del testo né il suo ordine. Prima devi scaricare un modello vocale e scegliere la lingua parlata corretta, e un episodio intero richiede un po' di tempo.

## Dopo l'allineamento c'è ancora deriva

Allora è il frame rate e uno sfasamento fisso non basta. Opzioni:

- prova prima **Risincronizza con il modello vocale** nel banco di lavoro dei sottotitoli: sincronizza ogni riga invece di affidarsi a un solo sfasamento;
- scarica un sottotitolo da [Jimaku](https://jimaku.cc) **per la versione del tuo video**: le voci elencano spesso sia le versioni BD sia quelle WEB e il nome del file indica quale è;
- oppure procurati la versione del video che corrisponde al sottotitolo;
- per correggerlo da solo, usa [Aegisub](https://aegisub.org/) o [Subtitle Edit](https://www.nikse.dk/subtitleedit): la «conversione del frame rate» o la «sincronizzazione a due punti» allunga il sottotitolo alla lunghezza giusta; poi lo reimporti.

## Scegliere subito la versione giusta evita il problema

Se il sottotitolo abbinato dai download degli anime di Fushi con «Includi sottotitoli» non va bene, aggiungine uno a mano: controlla se il nome della release indica **BDRip** o **WEB-DL** ([come leggere i nomi delle release](/faq/release-names.it)) e importa la versione corrispondente da Jimaku.
