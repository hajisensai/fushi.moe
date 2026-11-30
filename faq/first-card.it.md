---
title: "Ho installato Fushi: come creo schede mentre guardo anime? Dalla guida iniziale alla prima scheda"
description: "Segui la guida iniziale per installare i dizionari (il pacchetto consigliato) e scegliere come ripassare (per impostazione predefinita il ripasso integrato di Fushi, oppure Anki se preferisci). Importa o scarica anime nella libreria video, tocca le parole nei sottotitoli per cercarle e tocca il più accanto alla definizione per creare una scheda con la frase, uno screenshot e l'audio originale. Il procedimento è lo stesso su Windows, macOS, Linux, Android e iOS."
category: "Ripasso e creazione di schede"
order: 58
date: 2026-11-30
lang: it
---

Molti si bloccano nello stesso punto dopo aver scaricato Fushi: è installato, ma come si incastrano dizionari, ripasso e anime? Qui trovi il percorso da zero alla prima scheda, usando il giapponese come esempio.

## Passo 0: completare la guida iniziale

La guida si apre automaticamente al primo avvio e configura alcune cose in ordine:

1. **Per cosa vuoi usare Fushi** — togli la spunta ai moduli che non userai; spariscono dalla barra di navigazione. Impari con gli anime? Bastano Video e Ripasso; puoi cambiare in qualsiasi momento.
2. **Pacchetto consigliato** — dizionari giapponesi di vocaboli, accento tonale e frequenza, più librerie locali di pronuncia giapponese / inglese, circa 9,5 GB. Installalo se studi giapponese e ti eviti di scegliere i dizionari uno per uno.
3. **Come ripassi** — dove vanno le schede una volta create:
   - **Ripasso di Fushi** (consigliato, la prima opzione): la ripetizione dilazionata integrata. Niente Anki, niente configurazione; le schede vanno direttamente nella scheda «Ripasso» e vengono pianificate di default con RWKV. Vedi [Che cos'è il ripasso di Fushi?](/faq/srs.it).
   - **Se preferisci continuare con Anki**: tocca «Usa invece Anki…» per passare al passo «Configura Anki». Sul desktop installa Anki con il componente aggiuntivo [AnkiConnect](https://ankiweb.net/shared/info/2055492159) e tieni Anki aperto; Android usa AnkiDroid, iOS usa AnkiMobile. Una volta connesso, «Crea mazzo Lapis» prepara il mazzo con un solo tocco; vedi [Come collego Fushi ad Anki?](/faq/anki.it).

Puoi cambiare tutto in seguito in «Destinazione del mining» sotto **Impostazioni → Creazione schede**. Hai chiuso la guida a metà e vuoi rifarla? **Impostazioni → Generale → Guida per iniziare**.

## Passo 1: portare gli anime in Fushi

Tre modi:

- **File locali**: hai già i file video e dei sottotitoli? Importali nella libreria video (funziona su tutte e cinque le piattaforme).
- **Server multimediale**: se hai Jellyfin / Emby / Plex a casa, collegati e riproduci da lì; vedi [server multimediali](/faq/media-servers.it).
- **Download nell'app** (Windows, macOS, Linux, Android): prima aggiungi il tuo sito BT o indicizzatore Torznab in **Impostazioni → Servizi online → Indicizzatori di risorse** (Fushi non include siti BT); poi trova l'opera in **Sfoglia → Scopri**, tocca «Cerca risorse» e scarica un'intera stagione in un colpo solo; viene aggiunta alla libreria automaticamente e si riproduce mentre scarica; iscriviti e i nuovi episodi arrivano da soli. libtorrent è integrato, non serve un client di download separato; vedi [Anime in streaming o da scaricare?](/faq/anime-download.it). Con l'IA configurata, puoi anche dire il titolo al [download con IA](/faq/ai-download.it).

## Passo 2: guarda e tocca ogni parola che non conosci

I sottotitoli sono toccabili durante la riproduzione. Tocca una parola e compare la voce del dizionario; c'è nella definizione una parola che non conosci nemmeno? Continua a toccare: le ricerche si annidano. Chiudi il popup e continua a guardare — niente appunti in questa fase, e puoi saltare ciò che non capisci. L'immersione funziona solo se guardi qualcosa che ti piace davvero.

## Passo 3: vale la pena ricordarla? Tocca il più

Accanto alla definizione c'è un più. Un tocco e la scheda è creata, con il luogo in cui è nata:

- **la frase**: la battuta da cui viene la parola;
- **l'immagine**: uno screenshot o una clip video della battuta;
- **l'audio**: quella battuta, più la pronuncia della parola stessa.

Con il ripasso di Fushi le schede vanno nel mazzo predefinito (il tipo di nota «Fushi Card»); se sei passato ad Anki, usano il tipo di nota Lapis e vanno nell'Anki collegato al passo 0. Quando ripassi più tardi non vedi una parola isolata, ma la scena in cui l'hai incontrata.

## Quali parole meritano una scheda?

Una regola approssimativa ma utile: **una sola parola sconosciuta nella frase.** Una frase che non capisci per niente non resterà nemmeno come scheda: saltala; una frase in cui manca esattamente una parola è la scheda migliore, perché il contesto spiega già quasi tutto.

Meno è meglio. Una decina di schede nuove al giorno mentre continui a guardare vale più di cento in un giorno e nessuna voglia di ripassare il successivo; vedi [Quante schede nuove al giorno?](/faq/cards-per-day.it).

## Prossimi passi

- Perché le schede hanno frase, immagine e audio: [Che cos'è il sentence mining?](/faq/sentence-mining.it)
- Come vengono pianificati i ripassi e quale ritenzione obiettivo usare: [Che cos'è il ripasso di Fushi?](/faq/srs.it), [Cosa rende migliore la pianificazione RWKV?](/faq/rwkv.it)
- Se usi Anki, cosa va in ogni campo della scheda e come cambiarne l'aspetto: [il modello Lapis](/faq/lapis-template.it)
- Il percorso completo di immersione (perché l'immersione, kana, Kaishi 1.5k): [guida all'immersione](/it/immersion)
