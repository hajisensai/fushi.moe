---
title: "Come collego telefono e PC con Fushi Interconnect e uso la libreria del PC sul telefono?"
description: "Attiva il «Servizio host» sul PC, tocca il PC rilevato in «Abbinamento e dispositivi» sul telefono (oppure scansiona il codice QR di abbinamento del PC) e fai clic su Consenti sul PC: abbinato, e continua a funzionare anche quando sei fuori casa. Il telefono può poi riprodurre in streaming anime, libri e manga del PC, cercare parole con i dizionari e la libreria di pronuncia del PC, inviare schede al ripasso Fushi del PC (o ad Anki), e i progressi si sincronizzano in entrambe le direzioni."
category: "Installazione e configurazione"
order: 55
date: 2026-11-30
lang: it
---

Fushi Interconnect è **una connessione diretta tra i tuoi dispositivi** (via LAN a casa, e può raggiungerti anche quando sei fuori): un dispositivo fa da **host** (condivide la sua libreria), gli altri si collegano ad esso come **client**. La configurazione più comune è il PC come host — anime, libri, manga, il pacchetto di dizionari da 9,5 GB e la libreria di ripasso stanno tutti lì — e il telefono come client: guardare a letto, cercare parole in giro, le schede finiscono nel ripasso Fushi del PC (o nell'Anki del PC se usi Anki), e progressi e statistiche si muovono insieme.

Un dispositivo può essere host o client in un dato momento, non entrambi. Interconnect e il backup nel cloud (Google Drive / WebDAV…) sono canali separati e possono funzionare contemporaneamente.

## Prima di iniziare

- Per il primo abbinamento, idealmente telefono e PC sono sulla **stessa rete Wi-Fi / LAN** (è possibile abbinare anche tra reti diverse, vedi «Non sulla stessa LAN» più sotto).
- Entrambi eseguono Fushi con la stessa versione principale; una versione vecchia riceve «L'altro dispositivo è troppo vecchio».
- L'host è di solito un computer sempre acceso (Windows / macOS / Linux) o un [server Fushi](/faq/server.it); telefoni e tablet (Android / iOS) si collegano come client.

## Passo 1: attiva il servizio host sul PC

Sul PC: **Impostazioni → Fushi Interconnect**

1. Attiva **Abilita interconnect**.
2. Apri **Servizio host** e attiva **Abilita server di sincronizzazione**. La porta predefinita è **38765**, e un dispositivo che fa da host per la prima volta attiva per impostazione predefinita **Crittografia interconnect (HTTPS/TLS)** — lasciala attiva; funzioni come «crea schede sull'host» e «sincronizza la configurazione del servizio host» ne hanno bisogno.
3. Quando lo stato indica «In esecuzione · porta 38765» hai finito. Windows mostra un avviso del firewall la prima volta: consentilo sulle reti private.

L'host è la parte passiva: non deve mai premere «sincronizza»; sono i client a guidare tutto.

## Passo 2: abbina il telefono

Sul telefono: **Impostazioni → Fushi Interconnect → Abilita interconnect → Abbinamento e dispositivi**

- L'elenco **Dispositivi LAN** in fondo rileva i PC sulla stessa rete che fanno da host — **toccalo**;
- sul PC compare una «Richiesta di associazione», fai clic su **Consenti**;
- il telefono mostra «Abbinato, token inserito automaticamente». Fatto.

Ora il PC compare in «Peer aggiunti» sul telefono, e il telefono in «Dispositivi accoppiati» sul PC. L'abbinamento è una tantum; da quel momento si collegano automaticamente.

**Abbinamento con codice QR / link / NFC**: nel servizio host del PC premi **Mostra il codice QR di abbinamento**, poi **Scansiona codice QR** sul telefono — abbinato, senza fare clic su Consenti sul PC e senza digitare alcun indirizzo (il codice è valido 5 minuti e abbina un dispositivo). I dispositivi che non possono scansionare usano «Copia link di abbinamento» + «Incolla link di abbinamento». Un telefono Android già abbinato può anche **Scrivi tag NFC**; gli altri telefoni toccano poi il tag per avviare l'abbinamento (l'host deve comunque confermare).

**Il PC non è nell'elenco?** Di solito il router ha l'isolamento AP attivo, oppure il firewall del PC blocca mDNS. Aggiungi invece l'indirizzo del peer manualmente: controlla l'IP LAN del PC (Windows: `ipconfig`; macOS: Impostazioni di Sistema → Wi-Fi → Dettagli) e inserisci sul telefono

```
https://192.168.1.23:38765
```

Usa `https://` se l'host ha il TLS attivo, `http://` altrimenti (un semplice `IP:porta` è trattato come http) — se sbagli, Fushi ti dice quale usare.

### Non sulla stessa LAN (fuori casa, Tailscale, reti pubbliche…)

Una volta abbinato, il telefono apprende automaticamente tutti gli indirizzi del PC (LAN, IPv6, adattatori virtuali come Tailscale e qualsiasi indirizzo pubblico che inserisci), li prova tutti insieme a ogni connessione e usa quello che funziona — senza cambiare nulla a mano:

- se il PC ha un indirizzo pubblico o un dominio di reverse proxy, inseriscilo in **Indirizzi pubblici / reverse proxy** del servizio host e i dispositivi abbinati lo recepiscono;
- se nessuno dei due ha un IP pubblico, attiva **Consenti connessioni remote tramite tunnel P2P**: quando nessun percorso diretto funziona, il traffico passa attraverso un tunnel P2P (usando i server di relay e discovery di iroh; il video può essere più lento tramite relay; puoi inserire anche relay self-hosted).

Per un primo abbinamento tra reti il modo più semplice è il codice QR di abbinamento; puoi anche inserire un indirizzo raggiungibile dal telefono (per esempio se entrambi usano [Tailscale](https://tailscale.com/)), il che aggiunge un passo — un **PIN**: dopo che il PC ha fatto clic su «Consenti», un PIN di 6 cifre resta sul suo schermo; digitalo sul telefono. Il PIN non viaggia mai in rete; serve a impedire che qualcuno si spacci per il tuo dispositivo.

Alla prima connessione il telefono ricorda l'impronta del certificato del PC; se il certificato cambia in seguito (Fushi reinstallato sul PC), compare «Certificato cambiato» — se si trattava di una tua reinstallazione, scegli «Cancella l'impronta salvata e considera di nuovo attendibile» e riabbina.

## Passo 3: cosa può fare ora il telefono

Non c'è altro da configurare sul telefono; le cose compaiono semplicemente nei posti giusti:

**Usare ciò che sta sul PC**

- Video, libri e manga ottengono ciascuno una fonte **Fushi Interconnect** nei propri elenchi di fonti — è la libreria del PC: i video vanno in streaming, i libri si aprono, i manga (compreso il mokuro già elaborato con OCR dal PC) si leggono.
- Li vuoi offline? **Scarica su questo dispositivo**.
- Con una connessione debole, attiva **Transcodifica video per i peer** nelle impostazioni di interconnect del PC: il PC ricodifica in tempo reale a un bitrate inferiore mentre il telefono riproduce i suoi video (richiede ffmpeg, usa la CPU del PC).
- **Mostra voci remote** nelle impostazioni di Sincronizzazione (attivo per impostazione predefinita) mostra i libri e i video che ha il PC e non il telefono come schede segnaposto con un badge a forma di nuvola, direttamente sullo scaffale — tocca per riprodurre in streaming o scaricare.

**Usare i dizionari e l'audio del PC**

- **Ricerca → Server di dizionari**: scegli il PC abbinato, e le parole che il telefono non trova in locale vengono cercate sul PC. Nessun pacchetto da 9,5 GB sul telefono, ma tutti i dizionari installati sul PC sono disponibili.
- **Gestisci sorgenti audio → Fushi Interconnect**: le pronunce delle parole provengono dalla libreria di pronuncia locale del PC.

**Le schede vanno al PC**

- Attiva **Invia al dispositivo accoppiato** sul telefono in **Fushi Interconnect → Delega al dispositivo accoppiato** (lo stesso interruttore si trova anche nelle impostazioni di creazione delle schede) e imposta «Salva in» sul [ripasso Fushi](/faq/srs.it) del PC (o sull'Anki del PC se usi Anki): le schede create sul telefono passano dal PC e usano le impostazioni di mazzo e campi del PC. Non serve AnkiDroid / AnkiMobile sul telefono; se il PC è offline, le schede restano in coda sul telefono.
- Anche il motore OCR dei manga può essere affidato all'**host accoppiato**, così il telefono non scarica alcun modello.

**Lasciare che sia il PC a lavorare**

- Punta «Scarica su» / «Scarica sul dispositivo» di un download sul PC e anime, libri e così via vengono scaricati lì; anche il [download con IA](/faq/ai-download.it) può essere affidato al PC.
- I galgame sul PC possono essere [trasmessi in streaming a un telefono Android](/faq/galgame.it) per giocare e cercare parole.

**Progressi e statistiche si sincronizzano automaticamente**

- Posizione di lettura / visione, tempo di lettura e visione, conteggi di ricerche e creazioni di schede, parole e frasi preferite vengono **uniti in entrambe le direzioni** («Sincronizzazione automatica» nella pagina Fushi Interconnect esegue l'unione; «Condividi statistiche» e «Condividi preferiti» sotto «Condividi con i dispositivi accoppiati» sono attivi per impostazione predefinita).
- Dalla 3.4.0, i manga divisi in capitoli (quelli scaricati da fonti online) sincronizzano i progressi per capitolo, e i libri PDF si sincronizzano insieme ai progressi di lettura; anche gli elementi delle fonti online e i libri in streaming si sincronizzano tra i dispositivi.
- Se usi il ripasso Fushi, la home del ripasso mostra gli alberi dei mazzi dei tuoi dispositivi abbinati; la libreria di ripasso viaggia con la sincronizzazione, e dopo l'aggiornamento al protocollo 4 tutti i dispositivi e il server devono essere alla 3.4 per continuare a sincronizzare — vedi [Posso ripassare senza Anki?](/faq/srs.it).
- Anche la tua **libreria musicale** può essere condivisa con gli altri dispositivi tramite interconnect, così un altro dispositivo può riprodurre i brani dell'host.

**Dal telefono al PC**

- **Carica sul peer interconnect** ha quattro interruttori — carica file di libri / manga / audiolibri / video — **tutti disattivati per impostazione predefinita**: spunta quelli che vuoi inviare dal telefono al PC; le righe di dizionari, database audio locali e font dello stesso gruppo si caricano o scaricano a mano.
- **Usa interconnect come backend di backup**: punta il canale di backup nel cloud al PC invece che a un drive cloud.

## Anche il PC può essere client

I ruoli non sono fissi: desktop come host, portatile come client, e il portatile riproduce in streaming gli anime del desktop e usa i suoi dizionari allo stesso modo. L'unica regola è che un dispositivo non può essere host e collegarsi a un altro host nello stesso momento — disattiva il servizio host prima di cambiare ruolo.

## Nessun PC sempre acceso? Usa il server headless

Su un NAS / home server / VPS puoi eseguire [fushi_server](/faq/server.it): un host Fushi senza interfaccia grafica, con una WebUI; telefoni e PC si collegano tutti ad esso come client. L'abbinamento è lo stesso (Impostazioni → Fushi Interconnect → Abbinamento e dispositivi → aggiungi `<host>:38765` manualmente; il PIN compare nel suo terminale e nella pagina «Abbinamento» della WebUI), e può farsi carico dell'OCR di interi volumi di manga, della trascrizione dei sottotitoli, di download e iscrizioni di anime, di download di romanzi / manga / audiolibri e del download con IA, e ospitare una libreria di audiolibri.

## Situazioni comuni

- **«Dispositivi LAN» continua a dire «Nessun dispositivo trovato»**: conferma che sia lo stesso Wi-Fi e che il servizio host del PC dica davvero «In esecuzione»; l'isolamento AP e le reti ospiti bloccano il rilevamento — inserisci l'indirizzo manualmente.
- **L'indirizzo manuale non si connette**: la porta 38765 è bloccata dal firewall del PC? `https://` / `http://` corrispondono all'interruttore TLS dell'host?
- **Hai cambiato l'interruttore TLS dell'host**: i dispositivi abbinati devono riabbinarsi (lo dice la pagina dell'host).
- **Il video remoto non si carica**: il peer è online? Un PC in sospensione significa un host fermo. Non riesci a connetterti quando sei fuori? Controlla che l'host abbia un indirizzo pubblico inserito o il tunnel P2P attivo.
- **Rimuovere un dispositivo**: sull'host, **Servizio host → Dispositivi accoppiati → Rimuovi**; sul client, eliminalo da «Peer aggiunti».
- **«Riabbina»**: ogni dispositivo nell'elenco dei peer ha questo pulsante; se il token si rompe, un tocco rilancia l'abbinamento.
