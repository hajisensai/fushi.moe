---
title: "Come collego Fushi ad Anki? Cosa installo su PC, Android e iPhone?"
description: "Fushi usa per impostazione predefinita il ripasso integrato di Fushi, senza bisogno di Anki. Se preferisci continuare con Anki: su Windows / macOS / Linux installa Anki desktop più il componente AnkiConnect, su Android installa AnkiDroid, su iOS installa AnkiMobile, poi premi «Crea mazzo Lapis» in Impostazioni → Creazione schede di Fushi. Le schede create mentre Anki è chiuso restano in attesa in Carte in sospeso; puoi anche sincronizzare direttamente con un server Anki senza installare Anki."
category: "Ripasso e creazione di schede"
order: 57
date: 2026-11-30
lang: it
---

Per impostazione predefinita Fushi usa il suo [ripasso di Fushi](/faq/srs.it) integrato: le schede che crei finiscono direttamente nei suoi mazzi, senza installare Anki e senza collegare nulla. Questo articolo è per chi preferisce continuare a usare Anki (AnkiDroid, AnkiMobile o Anki desktop).

## Se preferisci continuare con Anki

Fushi invia le schede a tre client Anki; installa quello adatto al tuo dispositivo:

- **Windows / macOS / Linux**: installa Anki, poi il componente [AnkiConnect](https://ankiweb.net/shared/info/2055492159) (con Anki in esecuzione, «Installa AnkiConnect» nelle impostazioni di creazione schede di Fushi lo scarica e lo passa ad Anki: conferma e riavvia quando Anki lo chiede). Tieni Anki aperto mentre crei schede, oppure attiva «Avvia Anki all'avvio di Fushi» nelle impostazioni di creazione schede per non doverci pensare.
- **Android**: installa AnkiDroid.
- **iOS**: installa AnkiMobile.

Tocca «Usa invece Anki…» al passaggio «Come ripassi» della procedura guidata iniziale, oppure imposta «Destinazione del mining» su **Anki** in **Impostazioni → Creazione schede**; una volta connesso, «Crea mazzo Lapis» prepara con un tocco un mazzo con il tipo di nota Lapis integrato.

Da quel momento, ogni volta che cerchi una parola mentre guardi, leggi o giochi, il più accanto alla definizione crea una scheda con la frase originale, uno screenshot / clip video e l'audio originale.

Le schede con clip video richiedono un tipo di nota in grado di riprodurre video: se usi un tuo modello (Kiku e simili) invece del mazzo Lapis creato da Fushi, premi «Attiva / aggiorna» in «Adattamento riproduzione video» in **Impostazioni → Creazione schede** per adattarlo (prima viene creato un backup e il modello originale può essere ripristinato); i tipi di nota non adattati ripiegano su GIF + audio.

## E se Anki è chiuso o non raggiungibile?

Le schede create mentre Anki non è raggiungibile non vanno perse: finiscono in **Carte in sospeso** sul dispositivo e vengono inviate automaticamente alla prossima occasione in cui Anki è raggiungibile; puoi anche premere «Invia tutte» in **Impostazioni → Creazione schede → Carte in sospeso**. Per raccogliere un gruppo di schede e inviarlo in un colpo solo, attiva «Mining in blocco».

Altri due modi per creare schede su un dispositivo senza Anki:

- **Passare le schede a un altro dispositivo**: dopo aver accoppiato il telefono tramite l'[interconnessione di Fushi](/faq/interconnect.it), attiva «Invia le schede al server di interconnessione di Fushi» e le schede finiscono nell'Anki del computer; finché il computer è spento restano in attesa sul telefono e vengono consegnate quando diventa raggiungibile. Con la sincronizzazione cloud (Google Drive, WebDAV e così via) puoi invece attivare «Ricevi le carte da altri dispositivi» sul dispositivo che ha Anki: le schede create altrove gli vengono consegnate tramite la sincronizzazione.
- **Sincronizzare direttamente con un server Anki**: **Impostazioni → Creazione schede → Sincronizzazione Anki (senza Anki)** — attiva «Sincronizza le carte direttamente con Anki», inserisci il tuo server di sincronizzazione self-hosted e l'account, poi «Accedi e scarica la collezione». Lasciare vuoto il server significa AnkiWeb, ma i termini di AnkiWeb consentono la sincronizzazione solo ai client ufficiali; Fushi si identifica onestamente, quindi AnkiWeb potrebbe rifiutare la connessione o prendere provvedimenti contro il tuo account. Un server di sincronizzazione self-hosted non ha questa restrizione.

## Come torno al ripasso di Fushi?

Fushi ha un proprio ripasso a ripetizione dilazionata (la scheda **Ripasso**). Scegli **Ripasso di Fushi** come «Destinazione del mining» in **Impostazioni → Creazione schede** e le schede finiscono direttamente nei mazzi di Fushi. Funziona su tutte e cinque le piattaforme, importa file Anki `.apkg` / `.colpkg` ed esporta `.apkg`; vedi [Posso ripassare senza Anki?](/faq/srs.it).
