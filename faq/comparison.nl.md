---
title: "Hoe verschilt Fushi van asbplayer, Language Reactor, Migaku, Yomitan en Anki? Kan ik ze samen gebruiken?"
description: "Yomitan is een browserextensie om woorden op te zoeken, asbplayer en Language Reactor voegen vooral ondertitels met opzoekfunctie toe aan video's in de browser, Migaku is een betaald alles-in-één-abonnement en Anki doet het herhalen met gespreide herhaling. Fushi is een gratis, opensource zelfstandige app die anime kijken, light novels lezen, manga-OCR, galgame-opzoeken, kaarten maken en herhalen (ingebouwd of Anki) samenbrengt, en die samenwerkt met al deze tools."
category: "Over Fushi"
order: 25
date: 2026-11-30
lang: nl
---

Als je een taal leert via onderdompeling (zie [Wat is immersieleren?](/nl/immersion)), heb je waarschijnlijk al een paar dingen in je gereedschapskist: Yomitan in de browser, Language Reactor of asbplayer voor Netflix en Anki voor je kaarten. Fushi vraagt je niet om ze allemaal te vervangen; het vult aan wat ze niet dekken. Deze pagina loopt elke tool langs, het verschil en hoe je ze combineert.

Eerst: wat Fushi is, namelijk **een zelfstandige app die je installeert** (Windows, macOS, Android, iOS en Linux; zie [Welke platforms worden ondersteund?](/faq/platforms.nl)), geen browserextensie. Het brengt een lokale videospeler, een EPUB-lezer, een mangalezer, luisterboeken, muziek, een galgame-teksthook en woordenboek opzoeken samen in één programma en maakt van een opgezocht woord met één tik een kaart, voor het ingebouwde Fushi-herhalen of voor Anki. Het is opensource onder de GPLv3 en volledig gratis (zie [Is Fushi gratis?](/faq/free.nl)).

Wat hierna over de andere tools staat, is gebaseerd op hun openbare materiaal. Functies en prijzen veranderen, dus controleer de site van elke tool.

## De verschillen in één oogopslag

| | Vorm | Hoofdgebruik | Kosten | Herhalen (SRS) |
|---|---|---|---|---|
| **Fushi** | Zelfstandige app (desktop + mobiel), plus een browserextensie | Lokale anime / video, light-novel-EPUB's, manga, luisterboeken, galgames, webpagina's | Gratis, opensource | Ingebouwd Fushi-herhalen, of doorgeven aan Anki |
| **Yomitan** | Browserextensie | Opzoeken door erboven te zweven op webpagina's | Gratis, opensource | Doorgeven aan Anki |
| **asbplayer** | Browserextensie + webspeler | Ondertitels en sentence mining op streamingsites en bij lokale video | Gratis, opensource | Doorgeven aan Anki |
| **Language Reactor** | Browserextensie | Dubbele ondertitels en opzoeken op Netflix en YouTube | Gratis niveau plus betaalde Pro | Zie de site |
| **Migaku** | Browserextensie + app | Opzoeken en kaarten maken op het web en bij video, woordenschat bijhouden | Betaald abonnement | Ingebouwd |
| **Anki** | Zelfstandige app | Herhalen met gespreide herhaling | Desktop en AnkiDroid gratis, AnkiMobile betaald | Is zelf de SRS |

## Fushi en Yomitan

[Yomitan](https://yomitan.wiki/) (de opvolger van Yomichan) is een pop-upwoordenboek voor de browser: houd Shift ingedrukt, beweeg de muis over een woord op een webpagina en de definitie verschijnt, klaar om een Anki-kaart te worden. Het is de de-factostandaard voor opzoeken op het web, en het woordenboekformaat is het gemeenschappelijke formaat van de community geworden.

Hoe het zich verhoudt tot Fushi:

- **Dezelfde woordenboeken**: Fushi importeert Yomitan-woordenboek-zips rechtstreeks (en ook MDict `.mdx` / `.mdd`, `.dsl` en StarDict) en gebruikt de transformatietabellen van Yomitan voor het terugbrengen naar de grondvorm. De woordenboeken die je voor Yomitan hebt verzameld, werken zoals ze zijn; zie [Hoe importeer ik woordenboeken?](/faq/dictionaries.nl)
- **Dezelfde audiodatabase**: de database achter Yomitans „lokale audioserver" is rechtstreeks bruikbaar: wijs Fushi's „lokale audiodatabase" naar de `entries.db`.
- **Andere plekken**: Yomitan leeft in de browser; in Fushi tik je op een woord in de app, wat alles buiten de browser dekt: ondertitels van lokale video's, EPUB's, tekst in mangabeelden, galgame-dialogen, en het werkt ook op je telefoon.
- **Ze werken samen**: Fushi levert een eigen browserextensie mee, ook met Shift om op te zoeken, die de woordenboeken in Fushi gebruikt. Als beide extensies geïnstalleerd zijn, toont elk zijn eigen venster; houd dus maar één over voor opzoeken op het web (zie [Hoe zoek ik woorden op in de browser?](/faq/browser-lookup.nl)). Fushi kan ook een „Fushi API-server" draaien die het yomitan-api-protocol spreekt, zodat voor Yomitan gebouwde tools in plaats daarvan de woordenboeken van Fushi kunnen bevragen.

## Fushi, asbplayer en Language Reactor

[asbplayer](https://github.com/asbplayer/asbplayer) is een opensource browserextensie en webspeler die selecteerbare ondertitels toont op streamingsites en bij lokale video's, voor het opzoeken samenwerkt met Yomitan en de huidige regel (met screenshot en audio) omzet in een Anki-kaart. Het streamingondertiteldeel van Fushi's browserextensie nam het als voorbeeld.

[Language Reactor](https://www.languagereactor.com/) is een browserextensie voor Netflix en YouTube, bekend om dubbele ondertitels, een pop-upwoordenboek en automatisch pauzeren. Het heeft een gratis niveau en een betaalde Pro met meer functies.

Het grootste verschil met Fushi is **waar je kijkt**:

- Ze werken vooral in een desktopbrowser, rond streamingsites;
- Fushi's videospeler is een lokale speler (gebouwd op mpv). Hij speelt anime af van je schijf, een NAS, een Jellyfin- / Emby- / Plex-mediaserver (zie [mediaservers](/faq/media-servers.nl)) of een gekoppelde computer, en werkt ook op telefoons. Tik op een woord in de ondertitels om het op te zoeken; er zijn [dubbele / secundaire ondertitels](/faq/secondary-subtitle.nl), een ondertitellijst, herhalen van de huidige regel en het uitlijnen van de ondertiteltiming, en gemaakte kaarten krijgen automatisch de screenshot of clip van de regel en de originele audio.
- Voor webvideo kan Fushi's browserextensie ook Fushi-ondertitels met opzoekfunctie over sites als Netflix en YouTube leggen en de ondertitels in een zijpaneel halen.

**Kan ik ze samen gebruiken?** Ja. Een gebruikelijke verdeling: asbplayer of Language Reactor blijven gebruiken voor streamen in de browser, en Fushi voor gedownloade anime en om op je telefoon te kijken. Let er wel op dat twee ondertitel-overlays en twee Shift-opzoekextensies op dezelfde pagina elkaar in de weg zitten, dus kies er één per pagina.

## Fushi en Migaku

[Migaku](https://migaku.com/) is een commerciële alles-in-één-leertool die als abonnement wordt verkocht: de browserextensie regelt opzoeken en kaarten maken op webpagina's en bij video, het heeft een eigen flashcard-herhaalsysteem, houdt bij welke woorden je kent en schat hoeveel van een stuk inhoud je zult begrijpen.

Hoe Fushi verschilt:

- **Kosten en openheid**: Migaku is een betaald, commercieel abonnement; Fushi is gratis, met openbare broncode en zonder aankopen in de app.
- **Waar het herhalen gebeurt**: Migaku heeft een eigen herhaalsysteem; Fushi heeft ook een ingebouwd [Fushi-herhalen](/faq/srs.nl) (planning met RWKV / FSRS-7, importeren en exporteren van Anki-.apkg), of elke kaart kan naar Anki, met je eigen stapels, sjablonen en FSRS.
- **Inhoudsfocus**: Fushi leunt naar lokale inhoud: lokale anime, EPUB-light-novels, manga-OCR, luisterboeken en een galgame-teksthook op Windows.
- **Gegevens**: Fushi heeft geen account nodig, en je gegevens blijven standaard op je eigen apparaten (zie [Waar worden mijn gegevens opgeslagen?](/faq/data.nl)).

Als je in Migaku al herhalingen hebt opgebouwd, hoef je die niet voor Fushi te verhuizen; de twee kaartsystemen staan los van elkaar, en de kaarten die Fushi maakt gaan naar Fushi-herhalen of Anki.

## Fushi en Anki zelf

Anki is software voor herhalen met gespreide herhaling. Fushi heeft een eigen herhaalfunctie ingebouwd ([Fushi-herhalen](/faq/srs.nl)); dat is de standaardmanier om te herhalen en vereist geen Anki-installatie. Als je liever bij Anki blijft, omdat je eraan gewend bent of specifiek AnkiDroid / AnkiMobile / desktop-Anki wilt, levert Fushi nog steeds kaarten aan:

- Op desktop verbindt Fushi met Anki via de AnkiConnect-add-on, op Android met AnkiDroid en op iOS met AnkiMobile; je kunt Anki zelfs helemaal niet installeren en rechtstreeks synchroniseren met een Anki-synchronisatieserver (zie [Hoe koppel ik Anki?](/faq/anki.nl)).
- Tik op de plus in de opzoekpopup en je hebt een kaart met de oorspronkelijke zin, een screenshot / videoclip, de originele audio en de uitspraak van het woord; het ingebouwde Lapis-sjabloon is met één tik in te stellen.
- Bij het opzoeken worden woorden herkend die al in Anki staan, zodat je geen dubbele kaarten maakt.
- Met Anki als doel voor het kaarten maken gebeuren herhalen, plannen en FSRS allemaal in Anki; Fushi's introductie herinnert je eraan daar FSRS aan te zetten.

„Fushi of Anki" is dus geen keuze: Fushi regelt de invoer en het kaarten maken, en het herhalen gebeurt standaard in Fushi-herhalen, of in Anki als je dat liever hebt (je kiest er één als doel voor het kaarten maken, en met .apkg verplaats je kaarten tussen beide).

## Wanneer Fushi niet het best past

Eerlijk gezegd passen in sommige situaties andere tools beter:

- **Je leest alleen artikelen in de browser**: Yomitan is genoeg; een hele app installeren is niet nodig.
- **Je kijkt vooral Netflix in een desktopbrowser**: de asbplayer- / Language Reactor-opstelling waaraan je gewend bent, werkt nog steeds goed; Fushi's browserextensie is het proberen waard, maar niet vereist.

Bestaat je materiaal daarentegen vooral uit lokale anime, light novels, manga of galgames, of wil je op je telefoon hetzelfde opzoeken en kaarten maken als op je computer, dan is Fushi precies daarvoor gebouwd. Installeer het via de [downloadpagina](/nl/download) en volg de [introductie](/faq/onboarding.nl): je eerste kaart is een paar minuten verwijderd.
