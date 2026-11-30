---
title: "Come leggo manga giapponesi online in Fushi e uso l'OCR per cercare parole e creare schede?"
description: "Con un'estensione di fonte manga installata, trova una serie in Sfoglia e tocca un capitolo per leggerlo online, oppure aggiungila allo scaffale e scarica i capitoli. Quando l'OCR sul dispositivo ha letto i balloon, tocca il testo per cercare le parole e creare schede Anki. Disponibile su Windows, macOS, Android e Linux (iOS non ha fonti manga online); se non vuoi occuparti delle estensioni, il catalogo Mokuro integrato include già i dati OCR."
category: "Manga"
order: 70
date: 2026-11-30
lang: it
---

Prima ti serve almeno un'estensione di fonte manga installata (vedi [Cosa sono le estensioni Mihon / Aniyomi?](/faq/mihon.it)). Disponibile su Windows, macOS, Android e Linux; per le regole dell'App Store la versione iOS non ha fonti manga online.

## Trova → leggi online o aggiungi allo scaffale

Vai su **Sfoglia → Fonti** (la scheda «Fonti» della libreria manga funziona allo stesso modo), scegli «Manga» e apri una fonte: ha **Popolari / Ultimi / Cerca**; la pagina «Scopri» elenca anche serie popolari, più votate e di tendenza, confrontandole con le fonti che hai attivato.

Apri una serie e **tocca un capitolo per leggerlo online**, senza scaricare prima nulla. Per le serie che segui, usa **Aggiungi allo scaffale manga**: finisce sullo scaffale come un manga locale, con l'elenco dei capitoli che segue il sito della fonte.

## Scaricare i capitoli

Per leggere offline, o per far riconoscere interi capitoli, scaricali: «Scarica» accanto a un capitolo, oppure «Scarica tutto». Con «Scarica automaticamente i nuovi capitoli» attivo, i nuovi capitoli vengono prelevati man mano che il sito li pubblica. Lo stato di avanzamento è in **Sfoglia → Download**, e la coda dei download può essere messa in pausa e ripresa.

## Riconoscere il testo (OCR)

Le pagine dei manga sono immagini, quindi il testo nei balloon va riconosciuto prima di poterlo toccare. Il riconoscimento avviene sul dispositivo; la prima volta premi «Scarica modelli» nelle impostazioni **OCR manga** (se il download non va a buon fine, c'è anche «Importa modelli locali»).

- **Capitoli scaricati**: premi **Riconosci questo capitolo** oppure «Riconosci tutti gli scaricati»; con «Riconosci dopo il download» selezionato, i capitoli vengono riconosciuti appena finiscono di scaricarsi.
- **Riconoscere mentre leggi**: imposta l'«Attivazione OCR» del lettore su **All'apertura** e, aprendo un volume o un capitolo, il riconoscimento parte in background dalla pagina corrente, con l'avanzamento nell'angolo in alto a destra. Anche i capitoli letti online vengono riconosciuti pagina per pagina da dove ti trovi, solo che i risultati non vengono conservati; scarica il capitolo per un passaggio completo sul volume.
- **Altri motori**: in «Motore OCR predefinito» puoi scegliere anche l'OCR del dispositivo (nessun modello da scaricare, ma nettamente peggiore con balloon verticali e scrittura a mano; su iOS / macOS è Apple Vision a gestire il testo verticale) oppure Google Lens (online: le immagini delle pagine vengono caricate su Google). Con un host di [Interconnessione Fushi](/faq/interconnect.it) configurato, puoi affidare il lavoro al server Interconnessione Fushi abbinato, così il telefono non scarica alcun modello. Su Windows i modelli locali possono usare la GPU.

Una volta riconosciuto, apri il capitolo e **tocca il testo in un balloon per cercarlo**; il segno più crea una scheda con l'immagine di questa pagina. La lettura vignetta per vignetta, la barra del testo dei dialoghi, lo zoom sul posto dei balloon, l'upscaling con IA e la lettura ad alta voce funzionano come per i manga locali, vedi [l'articolo sui manga locali](/faq/manga-local.it); l'avanzamento dell'OCR di interi volumi è in **Attività OCR** nella barra superiore dello scaffale manga.

## Senza estensioni: il catalogo Mokuro integrato

Tra le fonti manga c'è un **catalogo Mokuro integrato**: manga preparati dalla community che includono già i dati OCR (`.mokuro`). Scegli un volume, scaricalo, poi leggi e tocca subito, senza alcun passaggio di riconoscimento.

## Situazioni comuni

- **Il sito richiede un accesso**: il menu della fonte ha «Accedi»; accedi sul sito, poi tocca «Fatto» per mantenere la sessione. Su desktop puoi anche usare «Importa dal browser», che porta dentro la sessione del tuo browser di sistema tramite l'estensione del browser di Fushi.
- **Capitolo bloccato**: i capitoli che il sito vende o noleggia non si possono ancora sbloccare accedendo dentro l'app.
- **Il riconoscimento è confuso / balloon saltati**: la scrittura a mano verticale e i caratteri decorativi hanno una precisione limitata; prova una fonte con scansioni migliori, o controlla se il catalogo Mokuro ha lo stesso titolo.
- **Verifica del sito / non si trova nulla**: vedi [le situazioni comuni dell'articolo sulle estensioni](/faq/mihon.it).
