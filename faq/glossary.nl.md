---
title: "Woordenlijst: wat betekenen SRS, mining, raw, furigana, toonhoogteaccent en hook?"
description: "Immersie, SRS, mining, raw, furigana, toonhoogteaccent, frequentie, eentalig woordenboek, OCR, transcriptie, hook, scraping, seeding, extensie / bron / repository, koppeling, debugversie… gegroepeerd per onderwerp, één regel per term. Kom hier terug als een ander artikel een woord gebruikt dat je niet kent."
category: "Over Fushi"
order: 35
date: 2026-11-30
lang: nl
---

Gegroepeerd per onderwerp, een of twee zinnen per term. Termen met een link hebben een eigen artikel.

## Leermethode

- **Immersie**: een taal verwerven door grote hoeveelheden content die je leuk vindt in die taal te kijken, te beluisteren en te lezen, in plaats van regels uit je hoofd te leren en oefeningen te maken. De hele app is hierop gebouwd; de theorie staat in de [immersiegids](/nl/immersion).
- **Begrijpelijke input / i+1**: content die net iets boven je huidige niveau ligt — grotendeels begrepen, met een paar onbekende dingen — is de meest effectieve input. De maatstaf voor het kiezen van materiaal.
- **Actief leren / passieve immersie**: actief = opzoeken, minen, herhalen; passief = anime die op de achtergrond draait. Je hebt beide nodig: het eerste klein en precies, het tweede in grote hoeveelheden.
- **SRS (spaced repetition)**: iets herhalen vlak voordat je het zou vergeten; de ingebouwde [Fushi-herhaling](/faq/srs.nl) en Anki zijn allebei dit soort software.
- **Anki**: gratis SRS-software en het alternatief voor Fushi-herhaling: kaarten die Fushi maakt gaan standaard naar Fushi-herhaling, of kunnen in plaats daarvan naar Anki worden gestuurd om daar te herhalen. [Wat het is en welke je installeert](/faq/anki-intro.nl).
- **FSRS**: het nieuwere planningsalgoritme van Anki, standaard uit — [zet het handmatig aan](/faq/anki-basics.nl); Fushi-herhaling kan ook FSRS-7 gebruiken.
- **RWKV**: de standaardplanner van Fushi-herhaling; een neuraal netwerk dat uit je volledige herhalingsgeschiedenis inschat hoe goed je elke kaart op dit moment nog onthoudt.
- **Mining**: onbekende woorden uit wat je kijkt omzetten in kaarten voor Fushi-herhaling of Anki. In Fushi is dat de plus in het opzoekvenster. [Wat is sentence mining](/faq/sentence-mining.nl).
- **Stapel (deck)**: een groep kaarten, zowel in Fushi-herhaling als in Anki; **notitietype / sjabloon**: welke velden een kaart heeft en hoe de twee kanten worden getoond. Fushi-herhaling gebruikt standaard "Fushi card"; kaarten die naar Anki worden gestuurd gebruiken standaard het sjabloon **Lapis**.
- **Kaishi 1.5k**: een startstapel van 1.500 woorden voor absolute beginners; zodra je eenvoudige zinnen kunt lezen, begin je met immersie.

## Japans

- **Kana / gojūon**: hiragana en katakana, elk 46 basisklanken, de basis van het geschreven Japans en het enige wat je eerst uit je hoofd moet leren.
- **Furigana**: kleine kanaleesaanwijzingen boven kanji. De lezer en de woordenboeken van Fushi kunnen ze tonen.
- **Toonhoogteaccent (pitch accent)**: het stijgen en dalen van de toonhoogte binnen een woord — はし met een andere toonhoogte is 箸 of 橋. De accentmarkeringen in het opzoekvenster en het toonhoogteaccent-woordenboek verwijzen hiernaar.
- **Frequentie**: hoe vaak een woord in een corpus voorkomt; lager getal = vaker. Wordt gebruikt om te beoordelen of een woord een kaart verdient en om [nieuwe kaarten te ordenen](/faq/anki-basics.nl).
- **Eentalig / tweetalig**: woordenboeken ingedeeld naar de taal van hun definities. Eentalig (J–J) legt Japans uit in het Japans; tweetalig voegt een vertaling toe. Vanaf het middenniveau moet eentalig je hoofdwoordenboek zijn.
- **Kokugo-woordenboek**: een Japans woordenboek gemaakt voor Japanse moedertaalsprekers (Meikyō, Daijisen, Shinmeikai en dergelijke).
- **Romaji**: Japans geschreven in Latijnse letters, `Sousou no Frieren`. [Gebruik het bij het zoeken naar releases](/faq/search-tips.nl).
- **Raw / subbed**: het origineel zonder vertaalde ondertitels / een versie met ondertitels; voor Japans wil je raws. [Meer termen uit releasenamen](/faq/release-names.nl).

## Opzoeken en woordenboeken

- **Opzoekvenster (popup)**: het woordenboekvenster dat opent als je een woord aantikt — definities, toonhoogteaccent, frequentie, audio en de plus zitten er allemaal in.
- **Yomitan**: de browserextensie voor opzoeken (voorheen Yomichan); het woordenboekformaat is de de-factostandaard geworden en Fushi leest het rechtstreeks. [Wat Shift-opzoeken is](/faq/browser-lookup.nl).
- **Yomitan-woordenboeken / MDX / DSL / StarDict**: de woordenboekformaten die Fushi accepteert, [hoe je ze importeert](/faq/dictionaries.nl).
- **Aanbevolen pakket**: de download van 9,5 GB met één tik tijdens de eerste installatie — woordenboeken, toonhoogteaccent, frequentie, uitspraakbibliotheek. [Kan ik het overslaan](/faq/pack.nl).
- **Uitspraakbibliotheek / audiobronnen**: waar de woordaudio achter de luidsprekerknop vandaan komt; zowel lokale bibliotheken als onlinebronnen kunnen worden ingesteld.
- **Globaal opzoeken**: tekst in een andere app selecteren en het opzoeken van Fushi oproepen met een sneltoets (Windows / macOS / Linux) of via het systeemtekstmenu / de zwevende bal (Android). [Hoe je het gebruikt](/faq/global-lookup.nl).
- **Deflexie**: 食べなかった terugbrengen naar 食べる voordat er wordt opgezocht. Woordenboeken vermelden de basisvormen; daarom vindt elke vervoegde vorm het lemma.

## Ondertitels en video

- **Extern / ingebed / ingebrand**: een ondertitelbestand naast de video / een track in de mkv / tekst die in het beeld is geschilderd. [Welke je kunt opzoeken](/faq/subtitle-types.nl).
- **SRT / ASS / VTT**: drie tekstondertitelformaten. [De verschillen](/faq/subtitle-formats.nl).
- **Primaire / secundaire ondertitel**: de twee ondertiteltracks die Fushi tegelijk toont — de primaire om op te zoeken, de secundaire als vertaalreferentie. [Een secundaire ondertitel gebruiken om over te stappen](/faq/secondary-subtitle.nl).
- **Synchronisatie / offset**: de hele ondertitel eerder of later zetten zodat hij bij het geluid past. [Als het niet klopt](/faq/subtitle-sync.nl).
- **Jimaku**: een door de community onderhouden site met Japanse ondertitels; de anime-downloads van Fushi kunnen daar automatisch een match vinden.
- **mkv / mp4, H.264 / HEVC, 1080p, bitrate**: container, codec, resolutie, scherpte. [De videotermen](/faq/video-basics.nl).
- **BDRip / WEB-DL / TVRip, releasegroep, batch**: waar een release vandaan komt en hoe hij is gepubliceerd. [Releasenamen lezen](/faq/release-names.nl).
- **Scraping**: een serie herkennen aan de bestandsnaam en poster, samenvatting en afleveringslijst van het web ophalen. [Wat het is en hoe je het gebruikt](/faq/scraping.nl).
- **Metadata**: de gegevens die scraping oplevert. **NFO**: het bestandsformaat dat ze naast de video opslaat; Jellyfin / Kodi lezen het ook.
- **Jellyfin / Emby / Plex**: mediaservers die op een NAS draaien en video naar je apparaten streamen; Fushi maakt rechtstreeks verbinding met alle drie. [Wat het zijn](/faq/media-servers.nl), [hoe je verbindt](/faq/jellyfin-setup.nl).
- **Streaming / transcoderen**: afspelen terwijl er wordt overgedragen / de server zet video in realtime om naar iets wat de client kan afspelen.

## Manga en boeken

- **OCR**: tekst in afbeeldingen herkennen. Manga moet eerst door OCR voordat je woorden kunt aantikken; het ingebouwde model van Fushi draait op het apparaat. [Manga online lezen](/faq/manga-online.nl).
- **mokuro / .mokuro**: een mangaformaat met OCR-resultaten (de positie en inhoud van elke regel op elke pagina) waar het aantikken van manga in Fushi op leunt; de ingebouwde Mokuro-catalogus levert titels waarbij dat al gedaan is.
- **EPUB / TXT**: de e-boekformaten die Fushi leest; converteer andere (mobi, azw3) met Calibre.
- **Luisterboek / uitlijningsbestand**: voorleesaudio plus een ondertitel die de audio met de tekst op één lijn brengt. [Hoe de drie samenkomen](/faq/audiobook.nl).
- **Transcriptie (ASR)**: een machine naar audio laten luisteren en de tekst laten opschrijven. Fushi gebruikt het om uitlijningsbestanden te genereren voor luisterboeken zonder ondertitels, volledig op het apparaat.
- **Matchpercentage**: het aandeel cues van een luisterboek dat zijn plek in de tekst vond; pas het zoekvenster aan als het laag is.

## Onlinebronnen en downloads

- **Extensie / bron / repository**: een extensie is een APK met een of meer onlinebronnen (adapters voor een website); een repository is het adres dat installeerbare extensies opsomt. Fushi is compatibel met extensies van **Mihon** (manga) en **Aniyomi** (video) en gebruikt **LNReader**-plug-ins voor romans. [Ze installeren](/faq/mihon.nl).
- **Stream (hoster)**: de verschillende afspeelbronnen van dezelfde aflevering in een videobron, die verschillen in kwaliteit en beschikbaarheid.
- **BT / torrent / magneetlink / seeding / tracker / DHT**: alles uitgelegd in [het BT-artikel](/faq/bittorrent.nl).
- **BT-site**: een indexwebsite die torrents opsomt. Fushi levert geen BT-sites mee; je voegt je eigen toe onder Instellingen → Onlinediensten → Resource-indexers. **Torznab**: een uniforme API voor indexsites van Jackett / Prowlarr, die je op dezelfde plek toevoegt.
- **Bladeren**: een module in de onderste balk met Ontdekken, onlinebronnen, extensies en downloadtaken (niet aanwezig op iOS).
- **AI-download**: je geeft een AI de titel en die vindt het werk, kiest een release en downloadt of abonneert, met een AI-provider die je zelf instelt. [Hoe het werkt](/faq/ai-download.nl).
- **qBittorrent**: een veelgebruikte BT-client die Fushi extern kan aansturen.
- **Abonnement**: Fushi periodiek laten controleren op nieuwe afleveringen en ze automatisch laten downloaden.
- **AniList / MAL / AniDB / VNDB / Bangumi**: databases van werken die Fushi gebruikt om series te herkennen, details op te halen en voortgang bij te houden.

## Galgames

- **Galgame / visual novel (VN)**: games die vorderen via tekst, personagetekeningen en stemacteurs — het rijkste immersiemateriaal dat er is. [Er een aan Fushi koppelen met een hook](/faq/galgame.nl).
- **Hook / texthooker**: de op dat moment getoonde dialoog uit het gameproces halen. **Speciale code (H-code)**: een met de hand geschreven opnameregel voor een specifieke game, gebruikt als de engine niet wordt herkend.
- **Tekstthread**: de verschillende tekststromen die een hook opvangt; je kiest die met de schone dialoog.
- **Taalregio wisselen / Locale Emulator**: oude games starten met een Japanse regio-instelling zonder de systeemtaal te wijzigen, om onleesbare tekst te voorkomen.
- **Opschalen / Magpie**: een tool die een gamevenster met lage resolutie schaalt naar volledig scherm.

## Eigen aan Fushi

- **Koppeling (interconnect)**: directe verbinding tussen Fushi-apparaten, één als **host** die zijn bibliotheek deelt, de rest als **clients**; thuis via LAN en van buitenaf kiest het automatisch een werkende route of gaat het via een P2P-tunnel. [Het instellen](/faq/interconnect.nl).
- **fushi_server / Fushi-server**: een Fushi-host zonder gui, die op een NAS of server draait en voor je apparaten downloadt, transcribeert, OCR uitvoert en Fushi-herhaling draait. [Het uitrollen](/faq/server.nl).
- **Stable / debug**: de twee downloadkanalen; debug krijgt nieuwe functies als eerste. [Het verschil](/faq/channels.nl).
- **Onboarding**: de installatiewizard bij de eerste start; start hem opnieuw via Instellingen → Algemeen → Aan-de-slaggids. [De stappen](/faq/onboarding.nl).
- **Ingesproken manga**: een mangadeel omzetten in een audioversie met meerdere stemmen waar je naar kunt luisteren terwijl je leest. [Hoe je er een maakt](/faq/voiced-manga.nl).
- **Mediatracking**: een optionele module die synchroniseert wat je in Fushi kijkt en leest met AniList, MangaBaka en Bangumi. [Aanzetten](/faq/media-tracking.nl).
- **Browserextensie**: de eigen extensie van Fushi om op elke webpagina op te zoeken. [Shift-opzoeken](/faq/browser-lookup.nl).
- **Cloudback-up / Synchronisatie en back-up**: gegevens back-uppen naar Google Drive / WebDAV of een lokaal bestand, [waar je gegevens staan](/faq/data.nl).
