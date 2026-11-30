---
title: "In che cosa Fushi è diverso da asbplayer, Language Reactor, Migaku, Yomitan e Anki? Posso usarli insieme?"
description: "Yomitan è un'estensione del browser per la consultazione, asbplayer e Language Reactor aggiungono soprattutto sottotitoli consultabili ai video nel browser, Migaku è un abbonamento a pagamento tutto in uno e Anki si occupa del ripasso a ripetizione dilazionata. Fushi è un'app autonoma, gratuita e open source che riunisce visione di anime, lettura di light novel, OCR dei manga, consultazione per galgame, creazione di schede e ripasso (integrato o Anki), e funziona insieme a tutti questi strumenti."
category: "Informazioni su Fushi"
order: 25
date: 2026-11-30
lang: it
---

Se impari una lingua con l'immersione (vedi [Che cos'è l'apprendimento per immersione?](/it/immersion)), nella tua cassetta degli attrezzi c'è probabilmente già qualcosa: Yomitan nel browser, Language Reactor o asbplayer per Netflix e Anki per le tue schede. Fushi non ti chiede di sostituirli tutti; colma ciò che non coprono. Questa pagina passa in rassegna ogni strumento, la differenza e come combinarli.

Prima di tutto, che cos'è Fushi: **un'app autonoma che installi** (Windows, macOS, Android, iOS e Linux; vedi [Quali piattaforme sono supportate?](/faq/platforms.it)), non un'estensione del browser. Riunisce in un solo programma un lettore video locale, un lettore EPUB, un lettore di manga, audiolibri, musica, un hook di testo per galgame e la consultazione dei dizionari, e trasforma una parola cercata in una scheda con un tocco, per il ripasso integrato di Fushi o per Anki. È open source con licenza GPLv3 e completamente gratuita (vedi [Fushi è gratuito?](/faq/free.it)).

Quanto segue sugli altri strumenti si basa sui loro materiali pubblici. Funzioni e prezzi cambiano, quindi controlla il sito di ciascuno strumento.

## Le differenze in sintesi

| | Forma | Uso principale | Costo | Ripasso (SRS) |
|---|---|---|---|---|
| **Fushi** | App autonoma (desktop + mobile), più un'estensione del browser | Anime / video in locale, EPUB di light novel, manga, audiolibri, galgame, pagine web | Gratuito, open source | Ripasso integrato di Fushi, oppure passaggio ad Anki |
| **Yomitan** | Estensione del browser | Consultazione al passaggio del mouse sulle pagine web | Gratuito, open source | Passaggio ad Anki |
| **asbplayer** | Estensione del browser + lettore web | Sottotitoli e sentence mining su siti di streaming e video locali | Gratuito, open source | Passaggio ad Anki |
| **Language Reactor** | Estensione del browser | Doppi sottotitoli e consultazione su Netflix e YouTube | Piano gratuito più Pro a pagamento | Vedi il suo sito |
| **Migaku** | Estensione del browser + app | Consultazione e creazione di schede sul web e nei video, monitoraggio del vocabolario | Abbonamento a pagamento | Integrato |
| **Anki** | App autonoma | Ripasso a ripetizione dilazionata | Desktop e AnkiDroid gratuiti, AnkiMobile a pagamento | È l'SRS stesso |

## Fushi e Yomitan

[Yomitan](https://yomitan.wiki/) (il successore di Yomichan) è un dizionario a comparsa per il browser: tieni premuto Maiusc, passa il mouse su una parola in una pagina web e ne compare la definizione, pronta a diventare una scheda Anki. È lo standard de facto per la consultazione sul web, e il suo formato di dizionario è diventato il formato comune della community.

Come si rapporta a Fushi:

- **Gli stessi dizionari**: Fushi importa direttamente gli zip dei dizionari Yomitan (e anche MDict `.mdx` / `.mdd`, `.dsl` e StarDict) e usa le tabelle di trasformazione di Yomitan per la deflessione. I dizionari che hai raccolto per Yomitan funzionano così come sono; vedi [Come importo i dizionari?](/faq/dictionaries.it)
- **Lo stesso database audio**: il database dietro il «server audio locale» di Yomitan si può usare direttamente: punta il «database audio locale» di Fushi al suo `entries.db`.
- **Posti diversi**: Yomitan vive nel browser; in Fushi tocchi una parola dentro l'app, coprendo ciò che sta fuori dal browser (sottotitoli di video locali, EPUB, testo nelle immagini dei manga, dialoghi dei galgame), e funziona anche sul telefono.
- **Lavorano insieme**: Fushi include una propria estensione del browser, anch'essa con Maiusc per consultare, che usa i dizionari di Fushi. Con entrambe le estensioni installate ciascuna apre la propria finestra, quindi tienine solo una per la consultazione sul web (vedi [Come cerco le parole nel browser?](/faq/browser-lookup.it)). Fushi può anche avviare un «server Fushi API» che parla il protocollo yomitan-api, così gli strumenti pensati per Yomitan possono interrogare i dizionari di Fushi.

## Fushi, asbplayer e Language Reactor

[asbplayer](https://github.com/asbplayer/asbplayer) è un'estensione del browser e lettore web open source che mostra sottotitoli selezionabili su siti di streaming e video locali, collabora con Yomitan per la consultazione e trasforma la riga corrente (con screenshot e audio) in una scheda Anki. La parte dei sottotitoli in streaming dell'estensione del browser di Fushi lo ha preso a riferimento.

[Language Reactor](https://www.languagereactor.com/) è un'estensione del browser per Netflix e YouTube, nota per i doppi sottotitoli, il dizionario a comparsa e la pausa automatica. Ha un piano gratuito e un Pro a pagamento con più funzioni.

La differenza più grande con Fushi è **dove guardi**:

- Funzionano soprattutto in un browser desktop, intorno ai siti di streaming;
- Il lettore video di Fushi è un lettore locale (basato su mpv). Riproduce anime dal tuo disco, da un NAS, da un media server Jellyfin / Emby / Plex (vedi [media server](/faq/media-servers.it)) o da un computer abbinato, e funziona anche sul telefono. Tocca una parola nei sottotitoli per cercarla; ci sono [doppi sottotitoli / sottotitoli secondari](/faq/secondary-subtitle.it), un elenco dei sottotitoli, la ripetizione della riga corrente e l'allineamento della sincronizzazione dei sottotitoli, e le schede create ricevono automaticamente lo screenshot o la clip della riga e il suo audio originale.
- Per i video sul web, l'estensione del browser di Fushi può anche sovrapporre sottotitoli Fushi consultabili su siti come Netflix e YouTube e portare i sottotitoli in un pannello laterale.

**Posso usarli insieme?** Sì. Una divisione comune: continuare a usare asbplayer o Language Reactor per lo streaming nel browser, e Fushi per gli anime scaricati e per guardare sul telefono. Tieni solo presente che due sovrapposizioni di sottotitoli e due estensioni di consultazione con Maiusc sulla stessa pagina si intralciano a vicenda, quindi sceglierne una per pagina.

## Fushi e Migaku

[Migaku](https://migaku.com/) è uno strumento di apprendimento commerciale tutto in uno venduto in abbonamento: la sua estensione del browser gestisce consultazione e creazione di schede su pagine web e video, ha un proprio sistema di ripasso con schede, e tiene traccia delle parole che conosci e stima quanto di un contenuto capirai.

In che cosa Fushi è diverso:

- **Costo e apertura**: Migaku è un abbonamento commerciale a pagamento; Fushi è gratuito, con codice sorgente pubblico e senza acquisti in-app.
- **Dove si ripassa**: Migaku ha un proprio sistema di ripasso; anche Fushi ha un [ripasso Fushi](/faq/srs.it) integrato (pianificazione RWKV / FSRS-7, importazione ed esportazione di .apkg di Anki), oppure ogni scheda può andare ad Anki, con i tuoi mazzi, modelli e FSRS.
- **Focus dei contenuti**: Fushi punta sui contenuti locali: anime locali, light novel in EPUB, OCR dei manga, audiolibri e un hook di testo per galgame su Windows.
- **Dati**: Fushi non richiede un account e i tuoi dati restano per impostazione predefinita sui tuoi dispositivi (vedi [Dove vengono salvati i miei dati?](/faq/data.it)).

Se hai già accumulato ripassi in Migaku, non serve spostarli per Fushi; i due sistemi di schede sono separati, e le schede create da Fushi vanno al ripasso Fushi o ad Anki.

## Fushi e Anki stesso

Anki è un software di ripasso a ripetizione dilazionata. Fushi ha un proprio ripasso integrato ([ripasso Fushi](/faq/srs.it)); è il modo predefinito di ripassare e non richiede di installare Anki. Se preferisci continuare con Anki, perché ci sei abituato o perché vuoi proprio AnkiDroid / AnkiMobile / Anki desktop, Fushi continua comunque a fornirgli schede:

- Su desktop Fushi si collega ad Anki tramite il componente aggiuntivo AnkiConnect, ad AnkiDroid su Android e ad AnkiMobile su iOS; puoi persino evitare di installare Anki e sincronizzare direttamente con un server di sincronizzazione di Anki (vedi [Come collego Anki?](/faq/anki.it)).
- Tocca il più nel popup di consultazione e ottieni una scheda con la frase originale, uno screenshot / una clip video, l'audio originale e la pronuncia della parola; il modello Lapis integrato si configura con un tocco.
- La consultazione riconosce le parole già presenti in Anki, così non crei duplicati.
- Con Anki come destinazione della creazione, ripasso, pianificazione e FSRS avvengono in Anki; l'introduzione di Fushi ti ricorda di attivare lì FSRS.

Quindi «Fushi o Anki» non è una scelta: Fushi gestisce l'inserimento e la creazione delle schede, e il ripasso avviene per impostazione predefinita nel ripasso Fushi, oppure in Anki se preferisci (scegli uno dei due come destinazione della creazione, e con .apkg sposti le schede tra i due).

## Quando Fushi non è la scelta migliore

Per essere onesti, in alcune situazioni altri strumenti sono più adatti:

- **Leggi solo articoli nel browser**: Yomitan basta; non serve installare un'intera app.
- **Guardi soprattutto Netflix in un browser desktop**: la configurazione asbplayer / Language Reactor a cui sei abituato funziona ancora bene; l'estensione del browser di Fushi vale una prova, ma non è necessaria.

Se invece i tuoi contenuti sono soprattutto anime locali, light novel, manga o galgame, oppure vuoi sul telefono la stessa consultazione e lo stesso mining che hai sul computer, Fushi è fatto proprio per questo. Installalo dalla [pagina di download](/it/download) e segui l'[introduzione](/faq/onboarding.it): la tua prima scheda è a pochi minuti.
