---
title: "Sottotitoli esterni, incorporati, impressi: in quali può cercare Fushi?"
description: "Esterno = un file di sottotitoli separato accanto al video; incorporato = una traccia di sottotitoli commutabile dentro l'mkv / mp4; impresso = testo dipinto nell'immagine. I file esterni e le tracce di testo incorporate si possono toccare subito in Fushi per cercare parole e creare schede; le tracce grafiche e i sottotitoli impressi sono solo pixel e richiedono di attivare «Riconosci il testo sullo schermo in pausa» (OCR) prima di poter toccare le parole."
category: "Sottotitoli e video: le basi"
order: 200
date: 2026-11-30
lang: it
---

Dove vive un sottotitolo decide se è «testo» o «immagine», e questo decide se Fushi può cercare parole e creare schede da esso.

| | Dove | Commutabile | È testo | Ricerca in Fushi |
|---|---|---|---|---|
| **Esterno** | Un file separato accanto al video (`.srt` / `.ass`…) | Sì | Sì | ✅ |
| **Incorporato** | Una traccia di sottotitoli nel contenitore mkv / mp4 | Sì | Di solito | ✅ (traccia di testo) / ricerca OCR in pausa (traccia grafica) |
| **Impresso** | Dipinto nei fotogrammi del video | No | No: pixel | Non direttamente; ricerca OCR in pausa una volta attivata |

## Sottotitoli esterni

Un **file di sottotitoli separato** accanto al video, con lo stesso nome e un'estensione diversa:

```
[Sub] Frieren - 01.mkv
[Sub] Frieren - 01.srt
[Sub] Frieren - 01.ja.ass
```

Quando apre un video, Fushi cerca automaticamente nella stessa cartella un `.srt` / `.ass` / `.ssa` / `.vtt` con lo stesso nome. I file con il codice della lingua hanno la precedenza (se studi giapponese, prima `.ja.srt`), poi quelli senza. Puoi anche importare a mano qualsiasi file di sottotitoli nel player o lasciare che [Jimaku ne trovi uno](/faq/anime-download.it): i sottotitoli importati in entrambi i modi vengono copiati nella cartella di Fushi e ricordati tra gli episodi e dopo i riavvii.

L'esterno è il tipo più flessibile: sostituire, risincronizzare o correggere i sottotitoli tocca solo il file piccolo, mai il video.

## Sottotitoli incorporati

Il sottotitolo è **una traccia inserita nel contenitore**, accanto ai flussi video e audio; il player può cambiarla o disattivarla. Un solo mkv ne contiene spesso diverse: giapponese completo, «Signs & Songs» solo per il testo a schermo e i testi delle canzoni, inglese, cinese…

Ci sono due tipi di tracce incorporate, e la differenza è grande:

- **Tracce di testo** (ASS / SRT / WebVTT / mov_text): sotto sono ancora testo. Quando apre un video, Fushi elenca tutte le tracce di sottotitoli del contenitore; selezionane una e viene estratta con ffmpeg e si comporta esattamente come un file esterno, ricerche comprese.
- **Tracce grafiche** (PGS, VobSub): i sottotitoli di Blu-ray e DVD sono **immagini bitmap**, una per riga, senza testo. Fushi li mostra come sottotitoli a schermo, e il menu dei sottotitoli etichetta queste tracce «Sottotitolo grafico · mostrato sul video · ricerca in pausa (OCR)»: **metti in pausa** e Fushi esegue l'OCR sul testo a schermo così puoi toccarlo per cercarlo. Questo riconoscimento è disattivato di default: la prima volta che metti in pausa su un sottotitolo grafico Fushi propone «Attiva», oppure imposta «Riconosci il testo sullo schermo in pausa» su «Solo sottotitoli in immagine» nel gruppo «Sottotitoli impressi» di **Impostazioni → Video → Sottotitoli**. Per cercare durante la riproduzione, «Converti in sottotitoli di testo (OCR)» riconosce l'intera traccia una volta, dopodiché funziona come una traccia di testo. Anche «Genera sottotitoli» nel «Banco di lavoro dei sottotitoli» del menu dei sottotitoli può creare un sottotitolo di testo dall'audio.

I BDRip fatti in casa e gli mkv dei fansub hanno per lo più tracce di testo; i file remuxati direttamente da un Blu-ray spesso hanno solo PGS.

## Sottotitoli impressi (hardsub)

Il sottotitolo è stato **dipinto nei fotogrammi durante la codifica** ed è parte dell'immagine quanto i personaggi e gli sfondi: non si può disattivare, sostituire o estrarre, e non c'è testo da ottenere. I rip di streaming con sottotitoli di traduzione e i video di molti siti online sono così.

Per Fushi un sottotitolo impresso è solo un'immagine, quindi non puoi toccarlo come un sottotitolo di testo. Per qualche riga occasionale, imposta **Impostazioni → Video → Sottotitoli → «Riconosci il testo sullo schermo in pausa»** su «Tutti i video»: quando metti in pausa, Fushi esegue l'OCR sul testo nell'immagine e puoi toccarlo per cercarlo (il pulsante «Riconosci il testo sullo schermo» del player o il tasto **O** lo esegue una volta su richiesta). Per cercare parole durante la riproduzione serve un sottotitolo di testo separato: uno esterno ([Jimaku](https://jimaku.cc) ha sottotitoli giapponesi per la maggior parte degli anime) oppure uno generato dall'audio con «Genera sottotitoli» nel «Banco di lavoro dei sottotitoli» del menu dei sottotitoli. Il testo originale resta nell'immagine; se dà fastidio, la «Maschera sottotitoli» dello stesso gruppo può coprirlo, e il posizionamento «Intelligente» lo copre solo quando c'è testo. Altro in [si possono cercare i sottotitoli grafici](/faq/graphic-subtitles.it).

## Perché i nomi si confondono

«Incorporato» e «impresso» (in cinese, 内封 e 内嵌) vengono continuamente confusi online: i «sottotitoli incorporati» di qualcuno spesso sono il tipo commutabile dell'mkv. Una prova risolve tutto: **se il player può disattivarlo, è incorporato; se no, è impresso.**

## Scegliere in Fushi

Il menu dei sottotitoli del player elenca insieme i file esterni della cartella e le tracce incorporate del contenitore; scegline una qualsiasi. Se studi giapponese, preferisci la traccia di testo in giapponese. Se sottotitoli e immagine non coincidono, vedi [sottotitoli fuori sincrono](/faq/subtitle-sync.it).
