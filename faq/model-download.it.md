---
title: "Un modello di riconoscimento vocale, MOSS o un motore TTS locale non si scarica: cosa faccio?"
description: "Tocca di nuovo scarica e riprende da dove si era fermato; niente ricomincia da zero. Il motivo reale è nel testo dell'errore (modelli di riconoscimento vocale, MOSS) o nel registro di installazione (Irodori-TTS locale, VOICEVOX, AivisSpeech). Se l'errore cita un certificato, un handshake o CERTIFICATE_VERIFY_FAILED, le cause abituali sono la scansione HTTPS / protezione web dell'antivirus o un orologio di sistema sbagliato."
category: "Risoluzione dei problemi"
order: 312
date: 2026-11-30
lang: it
---

Alcune cose in Fushi vanno scaricate sul dispositivo prima di funzionare: i [modelli di riconoscimento vocale](/faq/asr-subtitles.it) per i sottotitoli video e la trascrizione degli audiolibri, MOSS (il modello di segmentazione per i sottotitoli video giapponesi) e i [motori TTS locali che si configurano in un solo passaggio](/faq/tts-voices.it) (GPT-SoVITS, Irodori-TTS, VOICEVOX, AivisSpeech). Vanno da poche centinaia di MB a ben oltre 10 GB, quindi un download che si interrompe a metà è il problema più comune.

## Prima riprova: riprende

- **Modelli di riconoscimento vocale e MOSS**: la parte già scaricata viene conservata, e toccando di nuovo **Scarica modello** o **Scarica MOSS** si continua da dove si era fermato. Durante il download Fushi chiude e riapre da solo la connessione quando si blocca o rallenta, e prosegue. In **Impostazioni → Modelli → Modelli di riconoscimento vocale**, una lingua che non è stata completata è contrassegnata come **Scaricato in parte**.
- **Motori TTS locali**: sotto **Scarica e installa** nella pagina di configurazione c'è scritto «I download interrotti riprendono da dove si erano fermati»; lo stesso vale se hai toccato **Annulla**: la prossima installazione continua.

Quindi con una connessione instabile non serve eliminare nulla e ricominciare; toccare di nuovo un paio di volte di solito basta.

## Dove si vede il motivo reale

La frase sullo schermo non racconta sempre tutto. L'errore grezzo si trova qui:

- **Modelli di riconoscimento vocale**: se scarichi dal pannello di generazione dei sottotitoli o dal pannello Trascrizione sul dispositivo, il testo dell'errore compare subito sotto il pulsante di download; se scarichi da **Impostazioni → Modelli → Modelli di riconoscimento vocale**, un errore mostra «Download non riuscito:» seguito dal motivo.
- **MOSS**: compare in rosso sotto **Segmentazione** nel pannello di generazione dei sottotitoli, oppure nella pagina **Impostazioni → Modelli → Sottotitoli video giapponesi**.
- **Irodori-TTS locale, VOICEVOX, AivisSpeech**: nella pagina di configurazione compare un messaggio rosso, e l'errore grezzo è in **Registro di installazione** sotto **Scarica e installa** nella stessa pagina: apre una finestra di registro da cui puoi selezionare e copiare, con le righe più recenti in basso.
- **GPT-SoVITS locale**: la pagina di configurazione mostra solo il messaggio rosso e non ha un registro di installazione. Cosa significa ciascun messaggio è elencato nell'[articolo sui motori TTS locali](/faq/tts-voices.it).

Quando ci segnali un problema di download, incolla quel testo grezzo dell'errore: è molto più facile da analizzare di «il download non è riuscito».

## L'errore cita un certificato o un handshake

Se l'errore o il registro contiene parole come `HandshakeException`, `CERTIFICATE_VERIFY_FAILED`, certificato o handshake, la connessione HTTPS è fallita durante la verifica del certificato, prima che venisse trasferito qualsiasi dato. Cause comuni:

- **Scansione HTTPS o protezione web dell'antivirus / software di sicurezza**: queste funzioni intercettano le connessioni cifrate e presentano un proprio certificato per poterne ispezionare il contenuto; quando il downloader non accetta quel certificato, l'handshake fallisce. Disattiva temporaneamente opzioni come «scansione HTTPS», «scansione delle connessioni cifrate» o «protezione web» nel tuo software di sicurezza, oppure aggiungi Fushi alle sue esclusioni, e riattivale dopo il download.
- **Un orologio di sistema sbagliato**: i certificati hanno una data di inizio e una di scadenza, e quando la data del computer è molto sfasata un certificato perfettamente valido viene giudicato «non ancora valido» o «scaduto». Imposta l'ora di sistema in modo che si sincronizzi automaticamente, controlla il fuso orario e riprova.
- **Reti di lavoro o di scuola**: alcune reti ispezionano il traffico HTTPS, con lo stesso effetto della scansione di cui sopra. Prova un'altra rete (per esempio la connessione di casa o l'hotspot del telefono).

Se l'errore dice che il file non ha superato la verifica («Il file scaricato non ha superato la verifica ed è stato eliminato. Riprova.»), il file è stato scaricato per intero ma il contenuto era sbagliato, di nuovo di solito perché qualcosa lo ha alterato lungo il percorso; controlla le stesse cose. Fushi ha già eliminato il file danneggiato, quindi basta scaricare di nuovo.

## Altre situazioni comuni

- **Poco spazio su disco**: GPT-SoVITS richiede circa 30 GB liberi e Irodori-TTS circa 6–12 GB; le dimensioni dei modelli di riconoscimento vocale e di MOSS sono mostrate sul pulsante di download o nelle Impostazioni. Download ed estrazione falliscono quando lo spazio finisce.
- **Un file del modello danneggiato**: quando un modello di riconoscimento vocale non può essere letto, Fushi lo elimina automaticamente e ti chiede di scaricarlo di nuovo.
- **È solo lento**: un modello da diversi GB richiede semplicemente un po' di tempo; se la barra di avanzamento si muove, abbi pazienza. Chiudere il pannello non interrompe il download, e riaprirlo recupera l'avanzamento.
