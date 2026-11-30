---
title: "SRT, ASS, VTT: che differenza c'è tra i formati dei sottotitoli?"
description: "SRT è solo tempi e testo, il più semplice e universale; ASS aggiunge font, colori, posizioni ed effetti ed è lo standard del fansub; VTT è la versione web di SRT. Fushi li legge tutti, e ricerca e schede usano il testo semplice senza stili."
category: "Sottotitoli e video: le basi"
order: 210
date: 2026-11-30
lang: it
---

Ogni sottotitolo di testo è in fondo una tabella: **questa riga compare da questo secondo a quell'altro.** I formati differiscono per quanto altro può contenere la tabella.

| Formato | Estensione | Può contenere | Origine tipica |
|---|---|---|---|
| SubRip | `.srt` | tempi + testo, al massimo grassetto / corsivo | rip di streaming, Jimaku, generati automaticamente |
| SubStation Alpha | `.ass` / `.ssa` | font, colori, contorni, posizioni, animazioni, karaoke | gruppi di fansub, BDRip |
| WebVTT | `.vtt` | tempi + testo, un po' di stile | player web, fonti online |

## SRT: il più semplice

```
12
00:01:04,520 --> 00:01:07,180
魔法使いといえば、たったひとつ。
```

Indice, ora di inizio e fine, testo: tutto qui. Niente font, niente posizioni; l'aspetto dipende interamente dal player. Poiché non contiene nulla di extra, **funziona ovunque e chiunque può modificarlo**: correggere un refuso o spostare tutto di due secondi è un lavoro per il Blocco note.

I sottotitoli giapponesi di Jimaku e quelli estratti da Netflix e da altri servizi di streaming sono per lo più SRT.

## ASS: lo standard del fansub

```
[V4+ Styles]
Style: Default,Noto Sans JP,60,&H00FFFFFF,...

[Events]
Dialogue: 0,0:01:04.52,0:01:07.18,Default,,0,0,0,,{\an8}魔法使いといえば、たったひとつ。
```

Un file ASS definisce prima gli **stili** (font, dimensione, colore, contorno, ombra) e ogni riga ne richiama uno; il testo può contenere anche **tag di override** come `{\an8}` — posizionare la riga in alto sullo schermo, cambiare colore, dissolvenze, colorazione karaoke carattere per carattere. La traduzione di insegne, messaggi di testo e testi di OP/ED si basa su tutto questo, perciò quasi ogni release dei fansub è in ASS. `.ssa` è la versione più vecchia; qualsiasi player che legge uno legge anche l'altro.

Il prezzo è che richiede di più al player: lo stesso file ASS può apparire diverso in player diversi, e un font mancante viene sostituito da uno predefinito.

## VTT: SRT per il web

```
WEBVTT

00:01:04.520 --> 00:01:07.180
魔法使いといえば、たったひとつ。
```

Quasi identico a SRT, progettato per l'elemento `<video>` del browser (un punto al posto della virgola nei tempi, un'intestazione `WEBVTT`). I player web e le tracce di sottotitoli che accompagnano le fonti online di Aniyomi sono quasi sempre VTT.

## Che differenza c'è in Fushi?

**Nessuna che conti**: Fushi legge tutti e quattro (SRT, ASS, SSA, VTT), sia come file esterni sia come tracce mkv incorporate. È supportato anche **LRC** (il formato dei testi: solo marcatori temporali e testo), per audiolibri e musica più che per i sottotitoli video.

La prima cosa che Fushi fa con un sottotitolo è **separare lo stile dal testo**: ricerche, creazione di schede e ciò che viene scritto nella scheda (nel ripasso di Fushi o in Anki) sono testo semplice; tag come `{\an8}` non finiscono mai in una frase. Una parte dello stile ASS viene resa (allineamento `\an`, `\pos`, corsivo e grassetto, colore, dimensione, a capo); karaoke, animazioni e disegni vettoriali vengono scartati in silenzio: i sottotitoli di Fushi sono uno strato di caratteri toccabili e non si possono dipingere nell'immagine come fa mpv, altrimenti il tocco smetterebbe di funzionare.

Quindi, per il giapponese, **non scegliere in base al formato**, ma in base al contenuto: un sottotitolo giapponese le cui righe corrispondono ai dialoghi vale più di qualsiasi effetto. L'ASS inglese ben stilizzato di un gruppo di fansub resta solo un riferimento; per il mining serve quello giapponese.

## Parentesi: sottotitoli grafici

PGS (Blu-ray) e VobSub (DVD) non sono testo ma bitmap e non hanno un vero «formato»: Fushi li mostra e, quando metti in pausa, li passa all'OCR così puoi toccare per cercare, oppure converte l'intera traccia in un sottotitolo di testo con l'OCR; vedi [sottotitoli esterni, incorporati e impressi nel video](/faq/subtitle-types.it).
