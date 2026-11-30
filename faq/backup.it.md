---
title: "Come faccio il backup di Fushi? Come passo a un nuovo telefono o computer?"
description: "Fushi conserva sul tuo dispositivo i libri, i dizionari, il progresso di lettura, la cronologia dei ripassi e le statistiche di studio. Ci sono tre modi per fare il backup: esportare un file di backup .fushi.zip, sincronizzare con Google Drive / OneDrive / Dropbox / WebDAV / FTP / SFTP, oppure usare Fushi Interconnect per tenere i dati sul tuo computer o server. Questa pagina spiega passo passo come passare a un nuovo dispositivo."
category: "Risoluzione dei problemi"
order: 305
date: 2026-11-30
lang: it
---

Fushi non richiede un account e per impostazione predefinita tutti i tuoi dati restano sui tuoi dispositivi (vedi [Dove vengono salvati i miei dati?](/faq/data.it)). Questo va bene per la privacy, ma significa anche che, se perdi il telefono o reinstalli il computer senza aver configurato nulla, scaffale, progresso di lettura e statistiche di studio se ne vanno con lui. Cinque minuti per preparare un canale di backup valgono la pena.

Tutto ciò che riguarda i backup si trova in **Impostazioni → Sincronizzazione e backup** (sottotitolo «Cloud, LAN P2P e backup locale»), più la voce separata **Impostazioni → Fushi Interconnect**. Le sezioni che seguono le esaminano in base allo scopo.

## Tre modi per fare il backup: quale usare

| Metodo | Adatto a | Cos'è |
|---|---|---|
| **File di backup locale** (Esporta backup) | Trasferimenti una tantum, una copia di sicurezza occasionale | Raccoglie tutto in un unico `fushi-backup-<data>.fushi.zip` che conservi tu; nessuna rete |
| **Sincronizzazione cloud** (scegli un backend di archiviazione in «Sincronizzazione cloud») | Backup automatico e continuo | Scegli tra Google Drive, OneDrive, Dropbox, WebDAV, FTP, SFTP; le credenziali restano sul dispositivo |
| **Fushi Interconnect** | Hai un computer o un NAS sempre acceso a casa | I dati vanno direttamente al tuo computer o a un [server Fushi](/faq/server.it), mai attraverso un cloud |

Non sono in conflitto: puoi tenere attiva la sincronizzazione cloud ogni giorno ed esportare comunque un file di backup prima di cambiare dispositivo, per sicurezza.

## Metodo 1: esportare / importare un file di backup

### Esportare

**Impostazioni → Sincronizzazione e backup → Backup locale → Esporta backup**.

Per prima cosa compare «Scegli cosa esportare», dove ogni voce può essere spuntata o meno:

- **Dizionari** (dizionari importati e relativi file)
- **Libri** (EPUB e contenuti estratti) — con «Scegli libri» puoi includerne solo alcuni
- **Audio degli audiolibri** (audio degli audiolibri e allineamento)
- **Caratteri personalizzati**
- **Video** (file video locali) — allo stesso modo con «Scegli video»
- **Database audio locali** (database audio di pronuncia locali)
- **Giochi** (libreria dei giochi, fonti dei metadati e copertine)
- **Musica** (playlist, fonti dei testi scelte a mano, link MV e cronologia di riproduzione)
- **Ripasso** (note del [ripasso di Fushi](/faq/srs.it), cronologia dei ripassi, immagini e audio delle schede)
- **Progresso di lettura**, **Statistiche**, **Impostazioni**, **Profili**

Video, audiolibri e database di pronuncia locali sono di solito le voci più grandi. Se vuoi portare con te solo i dati di lettura, deselezionali e il backup diventa molto più piccolo; i file grandi puoi copiarli tu e reimportarli in seguito.

Attenzione alla nota nella finestra di dialogo: **deselezionando Libri quei libri vengono rimossi del tutto: contenuto e dati se ne vanno con loro**. In altre parole, il backup non porterà con sé nemmeno il progresso di quel libro. Per conservare il progresso, includi anche il libro.

Quando l'esportazione termina:

- **Android / iOS**: si apre il foglio di condivisione del sistema; salva il file in File o in un cloud, oppure inviatelo a te stesso;
- **Windows / macOS**: si apre una finestra di salvataggio; scegli dove conservare lo `.zip`.

Se i file sorgente di alcuni dizionari non si trovano più su questo dispositivo, vedrai «Esportato, ma N dizionario/i saltato/i»; tutto il resto viene esportato normalmente.

### Importare

Installa Fushi sul nuovo dispositivo ([pagina di download](/it/download)), poi **Impostazioni → Sincronizzazione e backup → Backup locale → Importa backup** e scegli lo `.zip`. Fushi prima controlla il backup e ne mostra un'anteprima, poi chiede:

- **Modalità di importazione**:
  - **Unisci alla libreria corrente** — da usare quando il nuovo dispositivo ha già dei libri; ti avvisa «L'unione aggiungerà N libri e aggiornerà N posizioni di lettura»;
  - **Sovrascrivi l'intera libreria** — sostituisce tutti i dati attuali con quelli del backup; per un'installazione nuova. Libreria, progresso di lettura e statistiche precedenti alla sovrascrittura vengono conservati come snapshot per 30 giorni e poi eliminati automaticamente; se la sovrascrittura era un errore, usa «Ripristina dallo snapshot» sotto «Recupera la libreria» in **Impostazioni → Archiviazione** per riavere i libri e il progresso che lo snapshot contiene e la libreria attuale no.
- **Questo backup contiene**: elenca ogni voce del backup; deseleziona una voce per saltarla.
- **Importa impostazioni e profili**: attivo significa ripristino completo (caratteri, aspetto e profili vengono dal backup); disattivo mantiene caratteri / aspetto / profili di questo dispositivo e ripristina solo libri e dati di lettura.

Dopo la conferma l'app si riavvia da sola. Le impostazioni di sincronizzazione di questo dispositivo (account e credenziali) vengono mantenute: il backup non le sovrascrive.

Messaggi che potresti vedere:

- **«File di backup non valido»**: file sbagliato o download incompleto. I vecchi backup `*.hibiki.zip` dei tempi di Hibiki si importano ancora senza problemi.
- **«Questo backup richiede una versione più recente dell'app»**: il backup è stato esportato da una versione più recente di Fushi. Aggiorna prima Fushi su questo dispositivo alla stessa versione o a una successiva.
- Durante l'importazione lo schermo mostra «Ripristino dei dati in corso. Non chiudere l'app.» Un backup grande può richiedere diversi minuti; non uscire a metà.

## Metodo 2: sincronizzazione cloud (backup automatico)

**Impostazioni → Sincronizzazione e backup → Sincronizzazione cloud**, attiva «Abilita la sincronizzazione cloud», poi scegline uno sotto «Backend di archiviazione»:

- **Google Drive / OneDrive / Dropbox**: tocca «Accedi» e autorizza nel browser. Sul desktop si apre il browser predefinito; se non si apre, o la pagina mostra un errore, usa «Copia link di accesso» e aprilo in un altro browser.
- **WebDAV / FTP / SFTP**: apri «Impostazioni del server», inserisci indirizzo del server, nome utente e password (SFTP richiede anche una chiave privata) e tocca «Prova connessione». Va bene qualsiasi cloud compatibile con WebDAV, un NAS come Synology o il tuo server.

Poi guarda i gruppi sotto:

**Cosa sincronizzare**

- **Sincronizza statistiche**: anche tempo di studio, conteggio dei caratteri e altre statistiche vengono sincronizzati.
- **Sincronizza impostazioni**: anche le preferenze portabili vengono sincronizzate tra i dispositivi (percorsi locali, disposizione delle finestre e simili restano com'è).
- **Carica file dei libri**, **Carica file manga**, **Carica file video**, **Carica file audiolibri**: caricano i file stessi. Se sono disattivati, nel cloud ci sono solo progresso e dati, e sul nuovo dispositivo reimporti i libri da solo; attivali per tenere nel cloud anche i libri stessi (consuma spazio e banda del cloud).

**Quando sincronizzare**

- **Sincronizzazione automatica**: se attiva, Fushi invia automaticamente i dati all'apertura dell'app, quando passa in background o quando chiudi un libro;
- **Sincronizza ora**: esegue a mano una sincronizzazione completa bidirezionale;
- **Confronta dati**: mostra «Locale vs remoto» affiancati; per ogni libro puoi usare il locale, usare il remoto o saltare — comodo quando due dispositivi non concordano sul progresso.

**Trasferimento di dizionari, audio e caratteri**

Dizionari, database di pronuncia locali e caratteri sono grandi e **non si sincronizzano automaticamente**. In questo gruppo tocca «Trasferisci» e scegli «Carica» (invia ciò che ha questo dispositivo e il remoto no) o «Scarica» (recupera ciò che ha il remoto e questo dispositivo no). Su un nuovo dispositivo, scaricare qui i dizionari è la prima cosa da fare: è meglio che riscaricare il pacchetto consigliato.

Alcune note:

- Le credenziali del cloud restano solo sul dispositivo e un ripristino da backup non le sovrascrive mai.
- Le build che compili tu dal sorgente possono non avere le credenziali di accesso Google integrate e mostrare «Le credenziali di sincronizzazione Google non sono configurate in questa build»; usa WebDAV o un altro backend.
- Se il cloud è pieno vedrai «Lo spazio cloud è pieno»; disattiva il caricamento dei file di manga / video / audiolibri oppure fai pulizia nel cloud.

## Metodo 3: tenere tutto sul tuo computer con Fushi Interconnect

Se hai già associato telefono e computer seguendo la [guida a Interconnect](/faq/interconnect.it), puoi fare a meno dei cloud:

- **Sincronizzazione automatica**: all'apertura dell'app, quando passa in background e periodicamente mentre è in esecuzione, progresso di lettura / visione, statistiche, preferiti e raccolte vengono uniti in entrambe le direzioni; «Condividi statistiche» e «Condividi preferiti» sotto «Condividi con i dispositivi accoppiati» sono attivi per impostazione predefinita. Se un dispositivo si guasta, l'altro conserva lo storico completo.
- **Carica sul peer interconnect**: quattro interruttori — carica file di libri / manga / audiolibri / video — tutti disattivati per impostazione predefinita; spunta quelli che vuoi copiare dal telefono al computer. Le righe «Dizionari», «Database audio locali» e «Font e impostazioni dei font» dello stesso gruppo si trasferiscono a mano: aprine una e carica o scarica.
- **Usa interconnect come backend di backup**: tocca «Imposta come backend di backup» nelle impostazioni di Interconnect, e il backup e la sincronizzazione che prima andavano a un cloud vanno al computer o al server associato.
- **File di configurazione**: «Carica configurazione sull'host» / «Scarica configurazione dall'host» sposta un intero profilo (impostazioni di lettore, ricerca e creazione schede) su un altro dispositivo, dove arriva come nuovo profilo senza sovrascrivere quelli esistenti.

Non hai un computer sempre acceso? Esegui un [server Fushi](/faq/server.it) su un NAS come «macchina di casa».

## Passare a un nuovo telefono o computer: passaggi consigliati

1. **Sul vecchio dispositivo**: se usi la sincronizzazione cloud o Interconnect, esegui una volta «Sincronizza ora», poi «Esporta backup» per conservare anche un file.
2. **Sul nuovo dispositivo**: installa Fushi. Se pensi di portare i dizionari dal vecchio dispositivo, aspetta a installare il [pacchetto consigliato](/faq/pack.it) finché il ripristino non è finito, poi vedi cosa manca.
3. Ripristina con il metodo che usi:
   - File di backup: **Importa backup → Sovrascrivi l'intera libreria** (quando il nuovo dispositivo non ha ancora dati);
   - Sincronizzazione cloud: scegli lo stesso backend di archiviazione, accedi con lo stesso account, tocca «Sincronizza ora», poi «Scarica» dizionari e database di pronuncia sotto «Trasferimento di dizionari, audio e caratteri»;
   - Interconnect: dopo l'associazione, la fonte Fushi Interconnect nello scaffale / nella videoteca mostra ciò che c'è sul computer e il progresso si unisce automaticamente.
4. Controlla ripasso e creazione di schede: con il [ripasso di Fushi](/faq/srs.it) integrato, la libreria di ripasso è la voce «Ripasso» del backup e si sincronizza anche tra dispositivi tramite una posizione di sincronizzazione o Interconnect; se hai scelto Anki, le tue schede sono in Anki e non nel backup di Fushi — sul nuovo dispositivo ricollega Anki in **Impostazioni → Creazione schede** (vedi [Come collego Anki?](/faq/anki.it)) e sposta i mazzi di Anki con la sincronizzazione propria di Anki (AnkiWeb o un server di sincronizzazione self-hosted).
5. Le impostazioni dei provider IA sono locali a ciascun dispositivo e non sono incluse nei backup né nella sincronizzazione; reinseriscile in **Impostazioni → IA** sul nuovo dispositivo.

### Se vieni da un altro lettore

- **Hoshi Reader**: **Impostazioni → Sincronizzazione e backup → Backup locale → Importazione da terze parti**, poi scegli il backup di libreria `.hoshi` esportato da Hoshi Reader; vengono importati libri, posizioni di lettura e statistiche, e importare due volte lo stesso backup non conta doppio.
- **La vecchia app Hibiki (Android)**: su Android questo gruppo ha «Importa da Hibiki», che importa i dati esportati dalla vecchia app Hibiki.

## Domande frequenti

- **Dove viene salvato il file di backup?** Dove l'hai scelto durante l'esportazione; Fushi non ne conserva una copia per te. Se resta un pacchetto temporaneo di un'esportazione, compare come «Archivi di backup residui» in **Impostazioni → Archiviazione**, dove puoi eliminarlo.
- **La cartella dei dati può stare su un altro disco?** Sì — **Impostazioni → Archiviazione** (posizione dei dati e uso del disco). Se il disco che contiene la posizione dei dati è temporaneamente irraggiungibile, Fushi mostra «Posizione dati non risponde»; puoi riprovare oppure «Inizia con posizione predefinita» — i dati originali non vengono modificati.
- **Due dispositivi mostrano un progresso diverso**: risolvi con «Confronta dati» oppure tocca «Sincronizza ora» su entrambi.
- **I backup funzionano tra piattaforme diverse?** Sì. Un backup esportato su Android si importa su Windows / macOS / iOS, e viceversa.
- **Sospetti un problema al database (statistiche illeggibili, sempre più lento)?** **Controlla database**, nel gruppo «Manutenzione del database» di **Impostazioni → Archiviazione**, verifica l'integrità, ripara i dati errati noti e compatta il database; prima scrive un backup completo accanto al database e annulla tutto se un passaggio fallisce. Un disco pieno viene ora segnalato come mancanza di spazio invece di essere scambiato per un database corrotto.
- **Spazio su disco in esaurimento**: **Svuota tutte le cache**, sulla stessa pagina, rimuove con un tocco le cache che si possono rigenerare o riscaricare; non tocca libri, dizionari, video, copertine, backup, impostazioni né dati di apprendimento.
- **I libri della libreria mostrano «file mancante»**: dalla 3.4.2, reimportare i file originali (scansione della fonte della libreria, importazione manuale o in blocco) li riempie sul posto, mantenendo progresso di lettura, statistiche e raccolte.
