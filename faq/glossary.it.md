---
title: "Glossario: cosa significano SRS, mining, raw, furigana, pitch accent e hook?"
description: "Immersione, SRS, mining, raw, furigana, pitch accent, frequenza, dizionario monolingue, OCR, trascrizione, hook, scraping, seeding, estensione / fonte / repository, interconnessione, build di debug… raggruppati per argomento, una riga ciascuno. Torna qui ogni volta che un altro articolo usa una parola che non conosci."
category: "Informazioni su Fushi"
order: 35
date: 2026-11-30
lang: it
---

Raggruppati per argomento, una o due frasi ciascuno. I termini con link hanno un articolo dedicato.

## Metodo di studio

- **Immersione**: acquisire una lingua guardando, ascoltando e leggendo grandi quantità di contenuti che ti piacciono in quella lingua, invece di memorizzare regole e fare esercizi. Tutta l'app è pensata per questo; la teoria è nella [guida all'immersione](/it/immersion).
- **Input comprensibile / i+1**: un contenuto appena un po' sopra il tuo livello attuale — in gran parte compreso, con qualche incognita — è l'input più efficace. È il metro per scegliere il materiale.
- **Studio attivo / immersione passiva**: attivo = cercare parole, fare mining, ripassare; passivo = anime in sottofondo. Servono entrambi: il primo in piccola quantità e con precisione, il secondo in volume.
- **SRS (ripetizione dilazionata)**: ripassare qualcosa subito prima di dimenticarlo; il [ripasso di Fushi](/faq/srs.it) integrato e Anki sono entrambi questo tipo di software.
- **Anki**: software SRS gratuito e alternativa al ripasso di Fushi: le schede create da Fushi vanno per impostazione predefinita nel ripasso di Fushi, oppure possono essere inviate ad Anki per ripassarle lì. [Che cos'è e quale installare](/faq/anki-intro.it).
- **FSRS**: il nuovo algoritmo di pianificazione di Anki, disattivato per impostazione predefinita — [attivalo a mano](/faq/anki-basics.it); anche il ripasso di Fushi può usare FSRS-7.
- **RWKV**: il pianificatore predefinito del ripasso di Fushi; una rete neurale che, dall'intera cronologia dei tuoi ripassi, stima quanto ricordi ancora ogni scheda in questo momento.
- **Mining**: trasformare le parole sconosciute di ciò che stai guardando in schede per il ripasso di Fushi o per Anki. In Fushi è il più nel popup di ricerca. [Che cos'è il sentence mining](/faq/sentence-mining.it).
- **Mazzo (deck)**: un gruppo di schede, sia nel ripasso di Fushi sia in Anki; **tipo di nota / modello**: quali campi ha una scheda e come vengono mostrati i suoi due lati. Il ripasso di Fushi usa «Fushi card» per impostazione predefinita; le schede inviate ad Anki usano per impostazione predefinita il modello **Lapis**.
- **Kaishi 1.5k**: un mazzo iniziale di 1.500 parole per principianti assoluti; quando riesci a leggere frasi semplici, comincia l'immersione.

## Giapponese

- **Kana / gojūon**: hiragana e katakana, 46 suoni di base ciascuno, il fondamento della scrittura giapponese e l'unica cosa che devi memorizzare per prima.
- **Furigana**: piccole letture in kana stampate sopra i kanji. Il lettore e i dizionari di Fushi possono mostrarle.
- **Pitch accent**: la salita e la discesa dell'altezza tonale all'interno di una parola — はし con un'altezza diversa è 箸 oppure 橋. I segni di accento nel popup di ricerca e il dizionario di pitch accent si riferiscono a questo.
- **Frequenza**: quanto spesso compare una parola in un corpus; numero più basso = più comune. Serve a capire se una parola merita una scheda e a [ordinare le schede nuove](/faq/anki-basics.it).
- **Monolingue / bilingue**: dizionari classificati in base alla lingua delle definizioni. Il monolingue (J–J) spiega il giapponese in giapponese; il bilingue aggiunge una traduzione. Dal livello intermedio in poi, il monolingue dovrebbe essere il tuo dizionario principale.
- **Dizionario kokugo**: un dizionario di giapponese fatto per i madrelingua (Meikyō, Daijisen, Shinmeikai e simili).
- **Rōmaji**: il giapponese scritto in lettere latine, `Sousou no Frieren`. [Usalo quando cerchi le release](/faq/search-tips.it).
- **Raw / subbed**: l'originale senza sottotitoli tradotti / una versione con i sottotitoli; per il giapponese vuoi le raw. [Altri termini dei nomi delle release](/faq/release-names.it).

## Ricerca e dizionari

- **Popup di ricerca**: la finestra del dizionario che si apre quando tocchi una parola — definizioni, pitch accent, frequenza, audio e il più sono tutti lì.
- **Yomitan**: l'estensione per browser per la ricerca (in precedenza Yomichan); il suo formato di dizionario è diventato lo standard de facto e Fushi lo legge direttamente. [Che cos'è la ricerca con Shift](/faq/browser-lookup.it).
- **Dizionari Yomitan / MDX / DSL / StarDict**: i formati di dizionario che Fushi accetta, [come importarli](/faq/dictionaries.it).
- **Pacchetto consigliato**: il download da 9,5 GB con un solo tocco nella configurazione iniziale — dizionari, pitch accent, frequenza, libreria di pronuncia. [Posso saltarlo](/faq/pack.it).
- **Libreria di pronuncia / fonti audio**: da dove arriva l'audio delle parole dietro il pulsante dell'altoparlante; si possono configurare sia librerie locali sia fonti online.
- **Ricerca globale**: selezionare del testo in un'altra app e richiamare la ricerca di Fushi con una scorciatoia (Windows / macOS / Linux) o con il menu di testo del sistema / la sfera fluttuante (Android). [Come usarla](/faq/global-lookup.it).
- **Deflessione**: riportare 食べなかった a 食べる prima di cercare. I dizionari elencano le forme base; per questo qualsiasi forma flessa trova la voce.

## Sottotitoli e video

- **Esterni / incorporati / hardsub**: un file di sottotitoli accanto al video / una traccia inclusa nell'mkv / testo dipinto nell'immagine. [Quali si possono consultare](/faq/subtitle-types.it).
- **SRT / ASS / VTT**: tre formati di sottotitoli testuali. [Le differenze](/faq/subtitle-formats.it).
- **Sottotitolo primario / secondario**: le due tracce di sottotitoli che Fushi mostra insieme — il primario per le ricerche, il secondario come riferimento di traduzione. [Usare un sottotitolo secondario per la transizione](/faq/secondary-subtitle.it).
- **Sincronizzazione / offset**: spostare tutto il sottotitolo prima o dopo per farlo coincidere con l'audio. [Quando è fuori sincrono](/faq/subtitle-sync.it).
- **Jimaku**: un sito di sottotitoli giapponesi gestito dalla community; i download di anime di Fushi possono trovarvi automaticamente le corrispondenze.
- **mkv / mp4, H.264 / HEVC, 1080p, bitrate**: contenitore, codec, risoluzione, nitidezza. [I termini del video](/faq/video-basics.it).
- **BDRip / WEB-DL / TVRip, release group, batch**: da dove viene una release e come è stata pubblicata. [Leggere i nomi delle release](/faq/release-names.it).
- **Scraping**: riconoscere una serie dal nome del file e recuperare dal web locandina, trama ed elenco degli episodi. [Che cos'è e come si usa](/faq/scraping.it).
- **Metadati**: i dati che lo scraping riporta. **NFO**: il formato di file che li salva accanto al video; li leggono anche Jellyfin / Kodi.
- **Jellyfin / Emby / Plex**: media server che stanno su un NAS e trasmettono i video ai tuoi dispositivi; Fushi si collega direttamente a tutti e tre. [Che cosa sono](/faq/media-servers.it), [come collegarsi](/faq/jellyfin-setup.it).
- **Streaming / transcodifica**: riprodurre mentre si trasferisce / il server converte il video in tempo reale in qualcosa che il client può riprodurre.

## Manga e libri

- **OCR**: riconoscere il testo nelle immagini. Il manga deve passare dall'OCR prima di poter toccare le parole; il modello integrato di Fushi gira sul dispositivo. [Leggere manga online](/faq/manga-online.it).
- **mokuro / .mokuro**: un formato di manga che contiene i risultati dell'OCR (posizione e contenuto di ogni riga di ogni pagina) su cui si basa il tocco delle parole nel manga di Fushi; il catalogo Mokuro integrato include titoli già elaborati.
- **EPUB / TXT**: i formati di ebook che Fushi legge; converti gli altri (mobi, azw3) con Calibre.
- **Audiolibro / file di allineamento**: l'audio della narrazione più un sottotitolo che allinea l'audio al testo. [Come si combinano i tre](/faq/audiobook.it).
- **Trascrizione (ASR)**: far ascoltare l'audio a una macchina che scrive il testo. Fushi la usa per generare file di allineamento per audiolibri senza sottotitoli, interamente sul dispositivo.
- **Percentuale di corrispondenza**: la quota di cue di un audiolibro che hanno trovato il loro posto nel testo; se è bassa, regola la finestra di ricerca.

## Fonti online e download

- **Estensione / fonte / repository**: un'estensione è un APK che contiene una o più fonti online (adattatori per un sito web); un repository è l'indirizzo che elenca le estensioni installabili. Fushi è compatibile con le estensioni **Mihon** (manga) e **Aniyomi** (video) e usa i plugin **LNReader** per i romanzi. [Installarle](/faq/mihon.it).
- **Stream (hoster)**: le diverse origini di riproduzione dello stesso episodio in una fonte video, che variano per qualità e disponibilità.
- **BT / torrent / link magnet / seeding / tracker / DHT**: tutto spiegato nell'[articolo sul BT](/faq/bittorrent.it).
- **Sito BT**: un sito indice che elenca torrent. Fushi non include siti BT; aggiungi i tuoi in Impostazioni → Servizi online → Indicizzatori di risorse. **Torznab**: un'API unificata per i siti indice fornita da Jackett / Prowlarr, che si aggiunge nello stesso posto.
- **Sfoglia**: un modulo della barra inferiore che contiene Scopri, fonti online, estensioni e attività di download (assente su iOS).
- **Download con IA**: dici il titolo a un'IA e lei trova l'opera, sceglie una release e la scarica o ti iscrive, usando un provider di IA che configuri tu. [Come funziona](/faq/ai-download.it).
- **qBittorrent**: un client BT diffuso che Fushi può controllare dall'esterno.
- **Iscrizione**: far controllare a Fushi periodicamente i nuovi episodi e scaricarli automaticamente.
- **AniList / MAL / AniDB / VNDB / Bangumi**: database di opere che Fushi usa per identificare le serie, recuperare i dettagli e registrare i progressi.

## Galgame

- **Galgame / visual novel (VN)**: giochi che procedono con testo, illustrazioni dei personaggi e doppiaggio — il materiale di immersione più ricco che esista. [Collegarne uno a Fushi con un hook](/faq/galgame.it).
- **Hook / texthooker**: estrarre dal processo del gioco il dialogo mostrato in quel momento. **Codice speciale (H-code)**: una regola di cattura scritta a mano per un gioco specifico, usata quando il motore non viene riconosciuto.
- **Thread di testo**: i vari flussi di testo catturati da un hook; scegli quello con il dialogo pulito.
- **Cambio di locale / Locale Emulator**: avviare vecchi giochi con le impostazioni locali giapponesi senza cambiare la lingua del sistema, per evitare testo illeggibile.
- **Upscaling / Magpie**: uno strumento che ingrandisce a schermo intero la finestra di un gioco a bassa risoluzione.

## Le funzioni di Fushi

- **Interconnessione**: collegamento diretto tra dispositivi Fushi, uno come **host** che condivide la sua libreria, gli altri come **client**; in LAN a casa e, da fuori, sceglie automaticamente un percorso funzionante o passa per un tunnel P2P. [Configurarla](/faq/interconnect.it).
- **fushi_server / server Fushi**: un host Fushi senza interfaccia grafica, eseguito su un NAS o un server, che scarica, trascrive, fa OCR ed esegue il ripasso di Fushi per i tuoi dispositivi. [Distribuirlo](/faq/server.it).
- **Stabile / debug**: i due canali di download; il debug riceve per primo le nuove funzioni. [La differenza](/faq/channels.it).
- **Onboarding**: la procedura guidata al primo avvio; rieseguila da Impostazioni → Generale → Guida per iniziare. [I passaggi](/faq/onboarding.it).
- **Manga con voci**: trasformare un volume di manga in una versione audio a più voci da ascoltare mentre leggi. [Come crearne uno](/faq/voiced-manga.it).
- **Tracciamento dei media**: un modulo facoltativo che sincronizza ciò che guardi e leggi in Fushi con AniList, MangaBaka e Bangumi. [Attivarlo](/faq/media-tracking.it).
- **Estensione del browser**: l'estensione di Fushi per cercare le parole su qualsiasi pagina web. [Ricerca con Shift](/faq/browser-lookup.it).
- **Backup nel cloud / Sincronizzazione e backup**: salvare i dati su Google Drive / WebDAV o in un file locale, [dove si trovano i tuoi dati](/faq/data.it).
