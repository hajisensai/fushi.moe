---
title: "Cosa sono le estensioni Mihon / Aniyomi? Come aggiungo repository e installo le fonti?"
description: "Manga, video e romanzi condividono un unico sistema di estensioni per le fonti online: estensioni Mihon per i manga, estensioni Aniyomi per i video (entrambe APK) e plugin LNReader per i romanzi. Si installano tutte da «Sfoglia → Fonti → Estensioni»: Fushi non include alcun repository, quindi aggiungi prima tu l'URL di un repository (oppure importa un APK locale) e poi installa dall'elenco. Disponibile su Windows, macOS, Linux e Android, non su iOS."
category: "Estensioni (Mihon / Aniyomi)"
order: 100
date: 2026-11-30
lang: it
---

Fushi ha un sistema di estensioni integrato compatibile con [Mihon](https://mihon.app/), usato sia dai manga sia dai video, più uno separato per i romanzi:

- **Manga**: installa gli APK delle estensioni di fonti manga Mihon (famiglia Tachiyomi);
- **Video**: installa gli APK delle estensioni di fonti video Aniyomi (extensions-lib 14–17); gli episodi si riproducono nel lettore integrato;
- **Romanzi**: installa i plugin [LNReader](https://github.com/LNReader/lnreader-plugins) per leggere online o scaricare i capitoli come EPUB nella tua libreria.

Un'**estensione** è un APK che contiene una o più **fonti** (adattatori per un sito web specifico). Installando un'estensione, le sue fonti compaiono nell'elenco delle fonti online; la ricerca e il recupero degli elenchi di capitoli / episodi li fa la fonte direttamente sul sito. Le estensioni non sono gestite da Fushi: provengono da **repository di estensioni** della community.

**Sono supportati Windows, macOS, Linux e Android; la versione iOS non ha funzioni di fonti online per le regole dell'App Store.**

## Passo 1: apri l'elenco delle estensioni

Nella barra in basso, **Sfoglia → Fonti**, passa a **Estensioni** sulla destra, poi scegli romanzi / manga / video in alto. La scheda «Fonti» in cima alla libreria manga, alla libreria video e allo scaffale è la stessa pagina.

Nessuna delle tre **include un repository di estensioni integrato** (con un'installazione nuova l'elenco dei repository è vuoto; i repository usati prima dell'aggiornamento restano come voci normali che puoi eliminare). Per installare una fonte, tocca **Repository** nell'intestazione e scegli una di due strade:

- **Aggiungi store estensioni**: incolla l'URL di un repository compatibile con Mihon / Aniyomi (di solito un link che termina con `index.min.json`). «This repository returned 0 extensions» il più delle volte significa che l'URL punta a un indice nel vecchio formato; usa il nuovo URL fornito dal repository.
- **Importa APK locale**: hai già l'APK dell'estensione di una fonte? Importa direttamente il file.

## Passo 2: installa una fonte

L'elenco delle estensioni si può filtrare per **lingua** (se studi giapponese: filtra per giapponese, di solito `ja`) e ordinare per popolarità (numero di download); ogni estensione si espande per mostrare le fonti che contiene.

- Premi **Installa**. La prima estensione di un firmatario mostra «Fidarsi del firmatario dell'estensione?» con lo SHA-256 del firmatario: le estensioni eseguono codice con i permessi di Fushi, quindi installa solo fonti di cui ti fidi.
- Hai dubbi? Prima usa **Anteprima**: esegue la fonte prima dell'installazione e mostra i risultati di ricerca e gli elenchi di capitoli / episodi; l'anteprima è di sola lettura e non scrive nulla nella tua libreria finché non scegli di installare.
- Più estensioni insieme? Usa **Installazione in blocco**; quando il repository ha versioni più recenti, **Aggiorna tutto**.

Le fonti installate compaiono in **Sfoglia → Fonti → Fonti**; disattiva o disinstalla le estensioni che non usi. Impostazioni come qualità e lingua si trovano nelle «Preferenze fonte» di ciascuna estensione.

## Dopo l'installazione

- Manga: trova → leggi online o aggiungi allo scaffale → riconosci il testo, vedi [Come leggo i manga online e faccio l'OCR del testo per creare schede?](/faq/manga-online.it)
- Video: trova → tocca un episodio → riproduci, vedi [Come guardo gli anime in streaming tramite una fonte video?](/faq/anime-online.it)
- Romanzi: «Leggi online» nella pagina dell'opera, oppure «Scarica» un intervallo di capitoli come un unico EPUB nella tua libreria.

## Situazioni comuni

- **Verifica del sito**: alcuni siti sono dietro Cloudflare e mostrano una pagina di verifica; superala una volta all'interno e il caricamento prosegue automaticamente.
- **Siti che richiedono l'accesso**: la fonte ha «Accedi»: accedi al sito e tocca «Fatto» per mantenere la sessione; su desktop puoi anche «Importa dal browser» una sessione in cui hai già effettuato l'accesso.
- **Nessun risultato / caricamento non riuscito**: controlla prima se il sito stesso si apre. «Cancella dati fonte» cancella le preferenze e i cookie di una fonte senza disinstallare l'estensione.
- **Aggiornamenti delle estensioni**: quando il repository ha una versione più recente, l'elenco delle estensioni la segnala: premi aggiorna (con il promemoria di aggiornamento delle estensioni manga attivo, te lo segnala anche il centro aggiornamenti); cambiare l'URL del repository non influisce sulle estensioni installate.
