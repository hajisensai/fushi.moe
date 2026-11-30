---
title: "Fushi non trova una release di anime o manga? Cerca in romaji o con il titolo giapponese"
description: "Sui siti BT e sugli indexer, i titoli delle release sono quasi sempre in romaji (Sousou no Frieren), poi nell'originale giapponese; i titoli tradotti raramente corrispondono. In Fushi trovi prima l'opera e la ricerca di risorse usa in automatico il suo titolo originale / i suoi alias; se modifichi tu i \"Termini di ricerca BT\", prova romaji > kana / kanji > inglese, mai un titolo localizzato."
category: "Download"
order: 97
date: 2026-11-30
lang: it
---

Cercare un titolo tradotto e non ottenere nulla non significa che non esista una release: **i siti indice non indicizzano le traduzioni**.

## Che aspetto hanno i titoli delle release

I siti BT e gli indexer Torznab che aggiungi a Fushi (vedi [l'articolo su BitTorrent](/faq/bittorrent.it)) sono per lo più alimentati da uploader di tutto il mondo, e il nome della serie nel titolo è prima di tutto in **romaji**, poi in giapponese:

```
[SubsPlease] Sousou no Frieren - 01 (1080p) [ABCD1234].mkv
[VCB-Studio] 葬送のフリーレン [01][Ma10p_1080p][x265_flac].mkv
Frieren - Beyond Journey's End S01E01 ...
```

La stessa serie può comparire in tutte e tre le grafie, ma **il romaji è di gran lunga il più comune** e le release dei fansub lo usano quasi sempre. Un titolo localizzato compare solo in poche release di gruppi locali; cercare con quello fa perdere nove release su dieci.

## Cercare in Fushi

Scaricare un anime in Fushi richiede sempre due passaggi: prima si trova l'**opera**, poi le **release**.

1. Il primo passaggio interroga database di metadati (la casella di ricerca in **Sfoglia → Scopri**, basata su AniList / TMDB e altri), che trovano le voci per titolo inglese, giapponese, romaji o cinese;
2. nella pagina dell'opera, «Cerca risorse» interroga i siti BT e gli indexer che hai aggiunto con il **titolo originale / gli alias** dell'opera (romaji e giapponese): non devi scrivere nessuna query. Funziona allo stesso modo la finestra «Download anime» che si apre quando compili gli episodi di una collezione: una volta selezionata la serie, i **Termini di ricerca BT** vengono riempiti con il suo titolo originale, basta cercare.

Se i risultati sono troppo pochi o troppo rumorosi (nella finestra «Download anime»), modifica tu la query. Regole pratiche:

- **Prima il romaji**: `Sousou no Frieren`, `Kimetsu no Yaiba`. Il titolo «Romaji» su AniList è la grafia più usata dai siti indice.
- **Poi l'originale giapponese**: `葬送のフリーレン`; lo usano i gruppi BD giapponesi e alcuni fansubber.
- **Terzo il titolo inglese ufficiale**: `Frieren: Beyond Journey's End`, comune nei rip WEB dei servizi di streaming.
- **Le forme brevi trovano di più**: `Frieren` dà più risultati del titolo completo; se è troppo breve si infiltrano cose non pertinenti.
- **Ometti la notazione di stagione / episodio**: `Season 2`, `S2`, `第二季` sono scritti in modo diverso da ogni gruppo; cerca il titolo e filtra nei risultati.
- **I titoli tradotti per ultimi**: solo se cerchi la release sottotitolata di uno specifico gruppo locale.

Le release di manga usano allo stesso modo titoli in romaji / giapponese; i cataloghi di libri e audiolibri si cercano nella lingua usata dalla loro fonte (anche l'abbinamento dei sottotitoli di Jimaku passa da AniList, quindi una volta corretta la serie i sottotitoli raramente sbagliano).

## Scrivere il romaji

Non serve imparare le regole, bastano due scorciatoie:

- copiare il titolo dalla pagina di AniList / MAL;
- digitare i kana con un IME giapponese e leggere il romaji Hepburn: し = shi, ち = chi, つ = tsu, ふ = fu, ん = n; le vocali lunghe di solito si omettono (東京 = Tokyo), の si scrive no, la particella は si scrive wa. Alcuni titoli usano invece lo stile Kunrei si / ti / tu: se non esce nulla, prova l'altra grafia.

## Situazioni comuni

- **Serie trovata, zero release**: prova una query più breve; le serie molto vecchie o poco note possono avere 0 seeder, vedi [l'articolo su BT](/faq/bittorrent.it).
- **I risultati sono tutti sottotitolati**: scegli il filtro «Grezzo» nella finestra «Download anime», oppure aggiungi `raw` alla query.
- **Il manga mostra solo i capitoli della serializzazione, nessun volume**: i volumi di solito si scrivono `第01巻` / `v01`; prova il titolo giapponese più `巻`.
- **Non compare proprio nulla**: controlla di aver aggiunto un sito BT o un indexer Torznab e che il suo «Usa per» includa la categoria giusta (Fushi non include siti BT); vedi [l'articolo su BitTorrent](/faq/bittorrent.it).
