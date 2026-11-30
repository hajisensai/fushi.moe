---
title: "Posso imparare il giapponese da YouTube con Fushi? Posso cercare parole nei video online?"
description: "Sì. Incolla un link di YouTube in «Importa video» di Fushi e il video si riproduce nel player integrato, fino a 4K; i sottotitoli giapponesi del video (anche quelli generati automaticamente) si possono toccare per cercare le parole e trasformare in schede (ripasso di Fushi per impostazione predefinita, oppure Anki) con l'audio originale della battuta e la sua clip. Netflix, Bilibili e altri video web si riproducono per impostazione predefinita nel player di Fushi e possono generare sottotitoli; per le repliche delle dirette di YouTube si può mostrare la replica della chat."
category: "Video"
order: 89
date: 2026-11-30
lang: it
---

YouTube è un tesoro per imparare il giapponese: vlog quotidiani di YouTuber giapponesi, commenti di partite, notizie, interviste, canali per imparare il giapponese — una gamma molto più ampia degli anime, e molti video hanno sottotitoli in giapponese, caricati dall'autore o generati automaticamente da YouTube. Fushi può riprodurre direttamente i video di YouTube e trasformare quei sottotitoli in sottotitoli che puoi toccare per cercare le parole e trasformare in schede.

Prima i limiti: Fushi **non è un client di YouTube** — non ci sono ricerca nell'app, iscrizioni, consigli, commenti né accesso. Trovi il video su YouTube e **lo importi link per link**. Una volta importato, funziona più o meno come un video locale.

## Importare un video di YouTube in Fushi

1. Trova il video su YouTube (web o app mobile) e copia il link. Sono riconosciuti `youtube.com/watch?v=…`, `youtu.be/…`, `shorts/…` e `m.youtube.com/…`.
2. Nella videoteca di Fushi tocca **Importa video**, incolla il link in **URL stream video** e tocca **Importa**.
3. Su desktop puoi anche **trascinare** il link dalla barra degli indirizzi del browser direttamente nella finestra della videoteca di Fushi; l'importazione si apre e si completa automaticamente.
4. Il video viene aggiunto alla libreria come voce in streaming: Fushi recupera una sola volta il titolo vero e la miniatura per la copertina. Comunque sia scritto il link, lo stesso video viene riconosciuto come un'unica voce, quindi niente duplicati. Aprirlo più tardi dalla libreria riprende da dove avevi lasciato.

Fushi risolve di nuovo lo stream video a ogni apertura, quindi serve una rete che raggiunga YouTube normalmente; i video eliminati, privati o bloccati per area geografica non si apriranno.

## Qualità

Fushi riproduce gli stream video e audio separati di YouTube, **fino a 4K**. La qualità predefinita si imposta in **Impostazioni → Video → Riproduzione → «Qualità YouTube»**: «Automatico» privilegia la fluidità (fino a 1080p); scegli 2160p per il 4K. Durante la riproduzione puoi anche cambiare temporaneamente dal menu della qualità del player. I pochi video senza stream separati si possono riprodurre solo a 360p — è un limite lato YouTube.

## Sottotitoli: scegli la traccia giapponese e tocca le parole

Dopo aver aperto il video, vai al menu **Sottotitoli** del player; ogni traccia di sottotitoli che il video ha su YouTube ottiene una riga propria:

- I **sottotitoli manuali** (caricati dall'autore) vengono per primi e mostrano solo il nome della lingua;
- I **sottotitoli generati automaticamente** sono contrassegnati con «(generato automaticamente)» dopo il nome della lingua — YouTube li ha creati con il riconoscimento vocale;
- I **sottotitoli tradotti** sono contrassegnati con «(tradotto)» dopo il nome della lingua — la traduzione automatica di YouTube.

All'apertura del video, Fushi collega automaticamente per prima la traccia più adatta (i sottotitoli manuali hanno la precedenza su quelli generati automaticamente); se non è la lingua che vuoi, cambiala dal menu.

Scegli una traccia giapponese e il sottotitolo appare sull'immagine: **tocca le parole per cercarle, tocca il più per creare una scheda**, proprio come con gli anime. Una traccia viene scaricata solo quando la scegli, quindi aprire un video non scarica tutte le lingue in una volta. Se una traccia segnala di non avere testo, provane un'altra.

Qualche consiglio:

- **Preferisci i sottotitoli giapponesi manuali** — sono i più accurati. Molti YouTuber giapponesi sottotitolano da soli i propri video, soprattutto i canali didattici;
- I **sottotitoli generati automaticamente** sono utilizzabili ma contengono caratteri sbagliati e le interruzioni di riga non sono sempre corrette — vanno bene se vuoi solo cercare qualche parola; confrontali con l'audio prima di creare una scheda e correggi gli errori nell'editor delle schede;
- I sottotitoli tradotti servono solo per un'occhiata rapida di riferimento — non studiare da quelli;
- Se un video non ha alcun sottotitolo giapponese, puoi comunque collegare un tuo file di sottotitoli con **Importa file di sottotitoli…** nel menu dei sottotitoli.

Quando crei una scheda, l'audio della frase e l'immagine animata / clip della scheda vengono ritagliati direttamente dagli stream video e audio reali di YouTube in base ai tempi della battuta — non sono registrazioni dello schermo, quindi suono e immagine sono alla qualità originale. Altro sulla creazione di schede: [creare la tua prima scheda](/faq/first-card.it); sul popup di ricerca: [come usare il popup di ricerca](/faq/lookup-popup.it).

## Niente sottotitoli giapponesi? Generali

Dalla 3.4.0, anche gli stream online come YouTube possono **Genera sottotitoli** nel **Banco di lavoro dei sottotitoli**: Fushi porta l'audio dell'episodio sul tuo dispositivo, lo trascrive con il modello vocale sul dispositivo ed elimina l'audio temporaneo una volta salvato il sottotitolo; vedi [niente sottotitoli giapponesi — che fare?](/faq/asr-subtitles.it). **Allinea ai sottotitoli incorporati** nel banco di lavoro deve estrarre una traccia di riferimento da un file video locale, quindi con YouTube non funziona; ogni volta che uno strumento non riesce a ottenere l'audio o il file che gli serve, il banco di lavoro ne indica il motivo sotto.

Per le **repliche di dirette** che hanno la replica della chat, il player può aprire un pannello **Replica della chat** i cui messaggi seguono la posizione di riproduzione, con «Torna al momento attuale» per tornare al presente; in **Impostazioni → Video** puoi scegliere se aprire automaticamente il pannello della chat quando una replica ha la chat e se mostrare i nomi utente.

Tutto il resto nel player — salto riga per riga, ripetizione della riga corrente, pausa automatica, elenco dei sottotitoli, velocità — funziona come al solito; vedi [controlli efficienti per imparare con i video](/faq/video-shortcuts.it).

## E Netflix, Bilibili e altri siti di video?

I siti di video diversi da YouTube (Netflix, Bilibili, niconico, Prime Video, TVer e così via) servono una pagina con un player web anziché un file video. Dalla 3.4.0 questi video web **si riproducono per impostazione predefinita nel player di Fushi**: apri il sito nel **Browser** di Fushi (la scheda «Browser», su tutte e cinque le piattaforme) e la pagina di visione viene passata al player di Fushi, con sottotitoli di Fushi, ricerca di parole e progresso di visione; Fushi controlla schermo intero e rotazione. Se per un sito non lo vuoi, scegli «Non riprodurre più i video di questo sito in Fushi» nel menu del sito. Su Windows, incollare un indirizzo del genere in «Importa video» lo apre anch'esso nel player web integrato (sulle altre piattaforme aprilo dal Browser). Anche i video web possono generare sottotitoli nel banco di lavoro dei sottotitoli, e la coda di creazione delle schede mostra perché una scheda è fallita e ti permette di riprovarla singolarmente.

Puoi ancora usare l'**estensione del browser di Fushi**: riproduci il video nel browser del computer come al solito e l'estensione sovrappone i sottotitoli al video così puoi toccare una parola o passarci sopra con Maiusc per cercarla, con una barra laterale dei sottotitoli dell'intero episodio; la creazione delle schede è gestita dall'app desktop di Fushi. Puoi guardare YouTube nel browser anche così, il che va bene per i video che preferisci guardare sul web anziché importare. Vedi [cercare parole con l'estensione del browser](/faq/browser-lookup.it).

Per i siti in cui puoi ottenere direttamente l'indirizzo del file video (link diretti mp4, HLS / m3u8), incollalo in **URL stream video** come un link di YouTube, compilando Referer / User-Agent in «Avanzate (header anti-leech)» se serve.

## Situazioni comuni

- **Dopo l'importazione continua a caricare o dà errore**: controlla prima in un browser che il video stesso si riproduca ancora (non eliminato, non privato, senza restrizioni di area geografica o di età), poi che la tua rete attuale apra YouTube normalmente;
- **Il menu dei sottotitoli non ha alcuna traccia di YouTube**: il video semplicemente non ha sottotitoli su YouTube (nemmeno generati automaticamente); l'unica opzione è importare un file di sottotitoli manualmente;
- **Riproduzione a scatti**: in **Impostazioni → Video → Riproduzione → «Qualità YouTube»** torna da 2160p ad «Automatico», oppure scendi temporaneamente di un livello nel menu della qualità del player — il 4K è impegnativo sia per la rete sia per la decodifica;
- **La libreria mostra una copertina segnaposto**: il download della miniatura è fallito durante l'importazione (si riprova una volta, poi si usa un segnaposto); la riproduzione non è interessata.

## Consigli per imparare il giapponese con YouTube

- **Parti da contenuti che ti piacciono già**: partite, cucina, vlog di viaggio, canali di doppiatori o VTuber che ti piacciono — riuscire a continuare a guardare conta più di tutto;
- **Parti da video con sottotitoli giapponesi manuali** e passa a quelli con soli sottotitoli automatici quando il tuo ascolto migliora;
- Con chi parla veloce, premi **[** per rallentare di un livello e abbinalo a **Ctrl+Maiusc+P** «Pausa dopo ogni battuta» per ascoltare riga per riga;
- Bastano le schede di poche delle battute più utili per video — non fare una scheda per ogni parola nuova.

Se non hai ancora Fushi, scaricalo dalla [pagina di download](/it/download); per saperne di più sull'apprendimento per immersione vedi [immersione](/it/immersion).
