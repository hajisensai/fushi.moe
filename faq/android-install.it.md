---
title: "Come installo Fushi su Android? Quale architettura di APK devo scegliere?"
description: "Su Android scarica l'APK Android (arm64), quello di quasi tutti i telefoni, con Android 8.0 o successivo. I vecchi dispositivi a 32 bit usano arm32, gli emulatori e i tablet x86 usano x86_64, e il canale debug ha un solo pacchetto arm64. Dopo l'app controlla da sola gli aggiornamenti e sceglie il pacchetto giusto per il tuo dispositivo, così puoi guardare anime, leggere light novel, cercare parole, creare schede e ripassarle subito."
category: "Installazione e configurazione"
order: 41.2
date: 2026-11-30
lang: it
---

Fushi per Android non è su nessuno store di app: scarichi l'APK dalla [pagina di download](/it/download) e lo installi. Il requisito minimo è **Android 8.0 (API 26)**: i sistemi più vecchi non possono installarlo (la versione 3.4.1 lo ha alzato da Android 7.0; i dispositivi con Android 7.x restano alle versioni precedenti).

## Quale APK devo scaricare?

Sotto «Stabile», la pagina di download ha tre righe Android. Si differenziano solo per l'architettura della CPU:

| Riga nella pagina di download | Il nome del file termina con | Per chi |
|---|---|---|
| Android (arm64) | `-arm64-v8a.apk` | La maggior parte dei telefoni |
| Android (arm32) | `-armeabi-v7a.apk` | Vecchi dispositivi a 32 bit |
| Android (x86_64) | `-x86_64.apk` | Emulatori / tablet x86 |

Se non sei sicuro, scegli **arm64**: telefoni, tablet e la maggior parte dei lettori e-ink degli ultimi anni sono ARM a 64 bit. Solo se non si installa (il sistema dice che è incompatibile con il tuo dispositivo, l'analisi del pacchetto non riesce e così via) prova arm32. Se esegui Fushi in un emulatore Android su PC, scegli x86_64.

Passando a «Debug», per Android c'è **un solo pacchetto arm64** (il nome del file termina con `-debug.apk`), quindi non c'è nulla da scegliere; i vecchi dispositivi a 32 bit e gli emulatori x86 non possono installare la build debug e devono usare il pacchetto stabile corrispondente. Per la differenza tra i canali, vedi [Build stabile, beta e debug](/faq/channels.it).

## Passaggi di installazione

1. Apri la [pagina di download](/it/download) nel browser del telefono e fai clic su «Scarica» sulla riga giusta. La pagina scarica a blocchi in parallelo e controlla lo SHA-256; «SHA-256 verificato» significa che il file è completo. Se la connessione è lenta, usa invece il «link diretto GitHub» accanto; vedi [Il download è lento o non si apre](/faq/download.it). Puoi anche scaricarlo su un computer e copiarlo sul telefono.
2. Apri l'APK scaricato. La prima volta che installi un'app da un browser o da un gestore di file, il sistema ti chiede di consentire l'«installazione di app sconosciute»; segui l'avviso per attivarla, torna indietro e tocca Installa. Le diciture cambiano da produttore a produttore e alcuni eseguono una scansione di sicurezza aggiuntiva: scegli di continuare l'installazione.
3. Apri Fushi. Al primo avvio parte la procedura guidata iniziale: scegli la lingua dell'interfaccia e il tema, seleziona le funzioni che vuoi, scarica il pacchetto consigliato e scegli «Come ripassi» (il predefinito è il **Ripasso di Fushi**: non c'è nient'altro da installare e le schede che crei vanno direttamente nel ripasso; per continuare a usare Anki, tocca «Usa invece Anki…» e collega AnkiDroid). Vedi [Ho chiuso a metà la procedura guidata iniziale. Come la riapro?](/faq/onboarding.it)

Il pacchetto consigliato (dizionari di giapponese + libreria audio di pronuncia in giapponese / inglese) pesa circa 9,5 GB. Prima di scaricarlo su un telefono, assicurati di avere spazio e, meglio ancora, di essere in Wi-Fi. Se studi un'altra lingua puoi saltarlo e importare i tuoi dizionari; vedi [È solo per il giapponese?](/faq/languages.it)

## Come funzionano gli aggiornamenti su Android?

Non devi tornare ogni volta alla pagina di download. Fushi controlla da solo le nuove versioni; in **Impostazioni → Sistema e informazioni → Aggiornamenti dell'app** trovi:

- **Canale di aggiornamento**: Stabile / Beta / Debug.
- **Fonte di download preferita**: Automatica (consigliata) / Mirror Cloudflare / GitHub diretto; se quella scelta non è disponibile, si passa automaticamente a un'altra.
- **Controlla aggiornamenti**: controlla subito; «Visualizza registro modifiche» mostra cosa è cambiato in ogni versione.
- **Installa automaticamente gli aggiornamenti**: se attivo, la nuova versione viene scaricata e il programma di installazione si avvia automaticamente.

Gli aggiornamenti nell'app **scelgono il pacchetto per l'architettura del tuo dispositivo**: se hai installato arm64 continui a ricevere arm64, mai quello sbagliato. La prima volta che aggiorni dall'interno dell'app, il sistema mostra «Consenti installazione aggiornamenti»: Android richiede di autorizzare separatamente ogni app che installa APK. Consenti a Fushi di installare app nelle impostazioni di sistema, torna indietro e tocca «Riprova installazione».

## Funziona su tablet e lettori e-ink?

Sì. I tablet Android usano lo stesso APK; il layout si adatta alla larghezza dello schermo, quindi funzionano sia gli anime in orizzontale sia la lettura a due colonne. Con una tastiera o un gamepad collegati puoi muoverti nella maggior parte delle pagine con le frecce e confermare.

Sui lettori e-ink basati su Android (Boox, iReader e simili), per light novel e manga vai in **Impostazioni → Aspetto → Interfaccia** e attiva la «Modalità e-ink»: un tema in puro bianco e nero, senza animazioni e con evidenziazioni a linea, che riduce l'effetto ghosting durante l'aggiornamento dello schermo e-ink. Nelle impostazioni di ricerca c'è anche «Scorrimento istantaneo del popup»; insieme riducono molto gli aggiornamenti dello schermo. Anche questi dispositivi sono per lo più ARM a 64 bit, quindi usa il pacchetto arm64; alcuni modelli più vecchi sono a 32 bit: passa ad arm32 se non si installa.

## Domande frequenti e insidie

- **Non puoi avere installate insieme la versione stabile e quella debug.** Sono la stessa app (stesso nome di pacchetto): installare la debug sostituisce la stabile e mantiene i tuoi dati, e viceversa.
- **Tornare a una versione precedente non si installa.** Android non consente di installare un pacchetto con un codice di versione più basso sopra uno più alto, quindi passare da una build debug più recente a una stabile più vecchia viene rifiutato. L'unico modo è esportare un backup in **Impostazioni → Sincronizzazione e backup**, disinstallare, installare la versione precedente e importare il backup. È proprio per questo che conviene esportare un backup prima di cambiare canale.
- **Disinstallare elimina i tuoi dati.** Su Android il database di Fushi (progressi di lettura, cronologia di studio, impostazioni) e i dizionari e i libri importati si trovano nell'archiviazione propria dell'app e vengono cancellati alla disinstallazione; restano dove sono solo i file originali a cui hai fatto riferimento direttamente dalla memoria del telefono, come i video. Fai sempre un backup prima di disinstallare, oppure configura il backup nel cloud / il backup tramite [interconnessione](/faq/interconnect.it).
- **Dove si trova la libreria**: per impostazione predefinita nell'archiviazione interna dell'app, fuori dalla portata di gestori di file e app di pulizia (il database è sempre stato interno). La versione 3.4.0 metteva la libreria delle nuove installazioni nell'archiviazione esterna `Android/data/…/files/data`, una cartella che gestori di file, computer e app di pulizia possono eliminare per errore; dalla 3.4.1 è di nuovo interna, e le installazioni la cui libreria è ancora esterna ricevono una sola volta nella home un invito a riportarla nell'archiviazione interna, oppure puoi spostarla più tardi in **Impostazioni → Archiviazione**. Per i libri i cui file sono già andati persi, dalla 3.4.2 reimportare i file originali li ripristina sul posto, con progressi e statistiche intatti.
- **Aprire da altre app**: in un gestore di file, browser o app di chat, «Apri con» Fushi oppure «Condividi» un EPUB / PDF / TXT / CBZ con Fushi, e viene importato e aperto subito.
- **Quale ripasso usare**: il predefinito è il ripasso integrato di Fushi; vedi [Posso ripassare senza Anki?](/faq/srs.it) **Se preferisci continuare a usare Anki**: su Android significa AnkiDroid. Installa prima AnkiDroid dal tuo store di app, poi tocca «Usa invece Anki…» nella procedura guidata iniziale, oppure imposta «Destinazione del mining» su Anki in **Impostazioni → Creazione schede**, e collegalo; vedi [Come collego Anki?](/faq/anki.it)
- **Funzioni solo per desktop**: l'acquisizione di testo / voce dei galgame è solo per Windows; da telefono puoi giocare ai giochi del tuo PC tramite il [game streaming](/faq/game-streaming.it). Se la tua libreria è grande e non vuoi importarla di nuovo sul telefono, rendi il computer un host di [Fushi Interconnect](/faq/interconnect.it) e sfoglia e riproduci dal telefono.

Per le altre piattaforme, vedi [Come installo Fushi su Windows?](/faq/windows-install.it) e [Come installo la versione iOS e perché mancano alcune funzioni?](/faq/ios-limits.it); per un confronto di tutte le piattaforme, vedi [Quali piattaforme sono supportate?](/faq/platforms.it)
