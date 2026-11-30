---
title: "Quale voce uso per la lettura ad alta voce? Come installo motori TTS locali come GPT-SoVITS, Irodori-TTS e VOICEVOX?"
description: "La lettura ad alta voce dei libri di Fushi, il manga con voci e la pronuncia di riserva delle schede condividono un'unica lista di «Voci di lettura»: la voce di sistema (su tutte e cinque le piattaforme, funziona offline), i servizi online di Microsoft e Google e i servizi esterni in esecuzione sul tuo computer o sulla tua rete locale. Su computer Fushi può anche configurare in un solo passaggio GPT-SoVITS locale (solo Windows, pacchetto di circa 11 GB), Irodori-TTS (Windows / Mac con Apple silicon / Linux, ambiente da 2–6 GB più un modello da circa 3,5 GB), VOICEVOX (circa 1,8 GB) e AivisSpeech (circa 200–330 MB)."
category: "Libri"
order: 60.5
date: 2026-11-30
lang: it
---

Quando hai un libro ma non un audiolibro letto da una persona, Fushi può leggertelo con la sintesi vocale (TTS): nel lettore tocca **Ascolta** → **Leggi ad alta voce da qui**. La frase corrente viene evidenziata e le pagine seguono, e come con un audiolibro registrato puoi toccare le parole per cercarle e creare schede. Le «voci» che leggono ad alta voce formano un'unica lista per tutta l'app, e le stesse voci le usano **Crea audiolibro**, il [manga con voci](/faq/voiced-manga.it) e la [pronuncia di riserva per le schede](/faq/word-audio.it) quando una parola non ha audio registrato.

Gestisci la lista in **Impostazioni → Modelli → Sintesi vocale (TTS) → Voci di lettura** (la voce **Voci di lettura** nel menu **Ascolta** del lettore apre la stessa pagina). Tocca **Aggiungi voce** e scegli un tipo in «Scegli un servizio vocale»; dopo aver creato la voce, tocca **Riproduci una prova** nella sua pagina di modifica e, quando ti piace, **Usa per la lettura ad alta voce**.

## Tre tipi di voce

| Tipo | Che cos'è | Adatto a |
|---|---|---|
| **Voce di sistema** | La voce integrata in questo dispositivo, funziona offline. Disponibile su tutte e cinque le piattaforme; quali voci hai e come suonano dipende dalle voci installate nel sistema | Iniziare senza installare nulla |
| **Servizio online** | **Microsoft Edge**, **Microsoft Translator** e **Google Traduttore** non richiedono una chiave; **Microsoft Azure** e **Google Cloud** richiedono la tua chiave. Serve una connessione e il testo letto viene inviato a quel servizio | Una voce più naturale di quella di sistema su un telefono |
| **Servizio esterno** | Un servizio vocale in esecuzione su questo computer o sulla tua rete locale; basta inserirne l'indirizzo | Esegui già un tuo servizio vocale, o vuoi clonare una voce particolare |

Dopo aver creato una voce di servizio esterno, scegli quale sia in **Servizio** nella sua pagina di modifica. Fushi ha integrati questi:

- **GPT-SoVITS** (indirizzo predefinito `http://127.0.0.1:9880`), **Studio Irodori**, **Irodori-TTS (server ufficiale)** (predefinito `:8088`);
- Motori compatibili con VOICEVOX: **VOICEVOX**, **AivisSpeech**, **SHAREVOX** (altri motori compatibili funzionano cambiando l'indirizzo);
- **Unsloth Studio**: un Unsloth Studio locale con un modello di sintesi vocale e le tue voci clonate salvate (predefinito `http://127.0.0.1:8888`);
- **API vocale compatibile con OpenAI**: server locali o self-hosted con `/v1/audio/speech`, come VPTTS (predefinito `http://127.0.0.1:8000`);
- **API HTTP personalizzata**: qualsiasi TTS self-hosted che non rientra nei precedenti (fork di GPT-SoVITS e simili), con i segnaposto `{text}` `{lang}` `{speed}` `{api_key}`;
- **VOICEPEAK**: software a pagamento, solo per computer. Fushi non può scaricarlo per te: acquistalo e installalo dal sito ufficiale, poi tocca **Trova VOICEPEAK installato**, oppure scegli tu stesso voicepeak.exe.

## Configurare un motore locale su un computer in un solo passaggio

Se preferisci non configurare un servizio da solo, Fushi può installare quattro motori locali su un computer in un solo passaggio: scarica dalla fonte ufficiale, estrae e configura tutto, senza riga di comando. Una volta installato, il motore si avvia da solo quando leggi ad alta voce e si ferma quando Fushi si chiude. Ci sono due modi per arrivarci:

- In cima a «Scegli un servizio vocale» (la finestra che apre **Aggiungi voce**) trovi «Configura GPT-SoVITS su questo computer», «Configura Irodori-TTS su questo computer», «Configura VOICEVOX su questo computer» e «Configura AivisSpeech su questo computer» (le voci che questo computer non può eseguire non compaiono);
- **Impostazioni → Modelli → Sintesi vocale (TTS)** ha anche le righe **GPT-SoVITS locale** e **Irodori-TTS locale**, che mostrano se sono installati e se il servizio è in esecuzione.

Android e iOS non li hanno. Su un telefono usa la voce di sistema, un servizio online o un servizio che esegui tu su un'altra macchina della tua rete locale.

| Motore | Piattaforme | Download e spazio | Hardware |
|---|---|---|---|
| **GPT-SoVITS locale** | Solo Windows | Pacchetto ufficiale di circa 11 GB, circa 19 GB una volta estratto; servono circa 30 GB liberi, il download viene eliminato dopo l'estrazione | Scheda grafica NVIDIA; senza, gira sulla CPU, molto più lento |
| **Irodori-TTS locale** | Windows a 64 bit, Mac con Apple silicon, Linux a 64 bit | Python e PyTorch propri (2–6 GB) più il modello v4.1 (circa 3,5 GB); servono circa 6–12 GB liberi | GPU NVIDIA (CUDA 12.8), GPU AMD (ROCm, solo Linux), Apple silicon (Metal) o CPU |
| **VOICEVOX locale** | Windows a 64 bit, Mac con Apple silicon, Linux (x64 / ARM64) | Motore ufficiale 0.26.0, circa 1,8 GB; la versione NVIDIA circa 3,3 GB | Gira sulla CPU; DirectML (qualsiasi scheda grafica) su Windows, scheda grafica NVIDIA (CUDA) su Windows e Linux x64 |
| **AivisSpeech locale** | Windows a 64 bit, Mac con Apple silicon, Linux (x64 / ARM64) | Motore ufficiale 1.2.0, circa 200–330 MB a seconda della piattaforma; il primo avvio scarica anche il modello vocale predefinito | CPU |

Com'è ciascuno:

- **GPT-SoVITS**: una volta installato, basta un campione vocale di 3–10 secondi per leggere con quella voce. La pagina di configurazione rileva la tua **Scheda grafica** e sceglie di conseguenza l'**Edizione del pacchetto** (**Standard** o **Serie RTX 50**); in **Fonte di download** puoi passare da **Hugging Face (ufficiale)** a **ModelScope (mirror nella Cina continentale)**. Se hai già scaricato ed estratto il pacchetto da solo, tocca **Usa un pacchetto estratto** e scegli quella cartella (deve contenere runtime e api_v2.py) per saltare il download.
- **Irodori-TTS**: carica una clip pulita di un solo parlante (da pochi secondi a due minuti) e legge con quella voce, oppure descrivi una voce a parole; senza caricare nulla legge comunque con la voce integrata «none». Il **Backend di calcolo** usa CUDA per impostazione predefinita se viene rilevata una scheda NVIDIA e la CPU in caso contrario (su un Mac appare come Apple silicon (Metal)). Ci sono tre scelte di **Modello**: **v4.1 Small (qualità migliore)**, **v4.1 Small MF (molto più veloce, adatto alla CPU)** e **v4 Large (pacchetti voce e produzione offline; circa 13 GB, richiede una GPU con molta VRAM)**. La **Fonte di download** può essere **Hugging Face (ufficiale)** oppure **hf-mirror.com (mirror nella Cina continentale)**.
- **VOICEVOX**: voci gratuite di personaggi giapponesi; dopo la configurazione scegli un personaggio e uno stile e riproduci una prova. Ogni personaggio ha le proprie condizioni d'uso, e quando pubblichi l'audio generato devi citarlo come «VOICEVOX:nome del personaggio».
- **AivisSpeech**: anche qui voci giapponesi gratuite; ogni modello vocale ha la propria licenza, quindi controllala prima di pubblicare l'audio generato.

Una volta installato, tocca **Crea una voce con questo servizio** nella pagina di configurazione e tra le tue voci di lettura compare una voce che punta al servizio locale. Il primo avvio carica i modelli e può richiedere un paio di minuti. Per eliminare un motore, tocca **Elimina GPT-SoVITS locale** nella sua pagina di configurazione (gli altri sono «Elimina Irodori-TTS locale» e così via): ferma il servizio ed elimina l'intera cartella di installazione. Se hai puntato GPT-SoVITS a un pacchetto che hai estratto tu, **Smetti di usare questo pacchetto** fa solo dimenticare il pacchetto a Fushi e non elimina alcun file.

## Dove trovare il registro di installazione

Il pulsante nella pagina di configurazione è **Scarica e installa**. Puoi **Annulla** un download, e toccare di nuovo **Scarica e installa** dopo un'interruzione riprende da dove si era fermato.

- **Irodori-TTS locale / VOICEVOX / AivisSpeech**: subito sotto **Scarica e installa** c'è una riga **Registro di installazione**. Apre una finestra di registro da cui puoi selezionare e copiare, con l'output più recente in basso. Quando l'installazione fallisce, nella pagina compare un messaggio rosso e il testo reale dell'errore è nel registro di installazione.
- **GPT-SoVITS locale**: la sua pagina di configurazione non ha un registro di installazione; un errore mostra solo il messaggio rosso (vedi la tabella qui sotto).
- Se il servizio non parte dopo l'installazione («Il servizio si è arrestato durante l'avvio. Controlla il registro.» oppure «Il servizio non è diventato pronto in tempo. Controlla il registro.»), guarda **Registro del servizio** nella pagina del motore installato; ce l'hanno tutti e quattro i motori.

## Cosa significano i messaggi di errore dell'installazione

| Messaggio | Cosa significa e cosa fare |
|---|---|
| Download non riuscito. Controlla la rete o cambia fonte di download e riprova; riprenderà da dove si è fermato. | Una connessione caduta, un timeout o una connessione HTTPS che non si è potuta stabilire finiscono tutti qui. Riprovare continua il download; GPT-SoVITS e Irodori-TTS possono anche passare a un'altra **Fonte di download**. VOICEVOX e AivisSpeech scaricano solo dalle release ufficiali di GitHub, quindi non c'è una fonte a cui passare. |
| Il file scaricato non ha superato la verifica ed è stato eliminato. Riprova. | Il file è stato scaricato per intero ma il checksum non corrispondeva (danneggiato o alterato lungo il percorso). È stato eliminato; basta scaricare di nuovo. |
| Impossibile scrivere nel percorso di installazione | La cartella di installazione non è scrivibile o è in uso; scegli un altro **Percorso di installazione**. |
| Estrazione non riuscita. Assicurati che il disco abbia abbastanza spazio libero. | Di solito manca spazio; libera quanto indicato nella tabella qui sopra e riprova. |
| Questa versione di Windows non può estrarre archivi 7z… | GPT-SoVITS estrae con uno strumento integrato in Windows che le versioni vecchie non hanno: aggiorna Windows, oppure estrai tu il pacchetto e scegli **Usa un pacchetto estratto**. |
| Nessuno strumento trovato per decomprimere il pacchetto… | VOICEVOX / AivisSpeech: su Linux installa unzip (VOICEVOX) o p7zip (AivisSpeech); su Windows aggiorna il sistema. |
| Configurazione dell'ambiente Python non riuscita. Controlla il registro di installazione e riprova. | Irodori-TTS ha incontrato un errore nell'installare il proprio Python e PyTorch; il motivo è nel **Registro di installazione**. |
| Questo computer non è supportato / Non esiste un pacchetto ufficiale per questa piattaforma | Il sistema o l'architettura di questo computer non è nella tabella qui sopra (per esempio Windows su ARM). |

Se il download continua a fallire e l'errore cita un certificato o un handshake, vedi [un modello o un motore TTS locale non si scarica](/faq/model-download.it).

## Quale scegliere

- **Iniziare subito ad ascoltare**: la voce di sistema o **Microsoft Edge**, niente da configurare;
- **Voci di personaggi giapponesi su un computer modesto**: VOICEVOX o AivisSpeech — download piccoli che girano sulla CPU;
- **Leggere con una voce particolare**: GPT-SoVITS (Windows + scheda NVIDIA) o Irodori-TTS — un campione vocale basta per clonarla;
- **Produrre un intero libro o un volume di manga offline con la qualità migliore**: v4 Large di Irodori-TTS con i pacchetti voce, ma richiede una GPU dedicata con molta VRAM, e un volume intero può richiedere ore.

Fushi non include voci di personaggi; ogni voce proviene da un motore che configuri o colleghi tu. Se non hai ancora Fushi, scaricalo dalla [pagina di download](/it/download).
