---
title: "Kan ik met Fushi Japans leren via YouTube? Kan ik woorden opzoeken in onlinevideo's?"
description: "Ja. Plak een YouTube-link in Fushi's \"Video importeren\" en de video wordt afgespeeld in de ingebouwde speler, tot 4K; de Japanse ondertitels van de video zelf (ook automatisch gegenereerde) kun je aantikken om woorden op te zoeken en omzetten in kaarten (standaard Fushi-herhaling, of Anki) met de originele audio en clip van de regel. Netflix, Bilibili en andere webvideo's worden standaard afgespeeld in Fushi's eigen speler en kunnen ondertitels genereren; bij herhalingen van YouTube-livestreams kan de chatreplay worden getoond."
category: "Video"
order: 89
date: 2026-11-30
lang: nl
---

YouTube is een schatkamer om Japans te leren: dagelijkse vlogs van Japanse YouTubers, gamecommentaar, nieuws, interviews, kanalen waar Japans wordt onderwezen — een veel breder aanbod dan anime, en veel video's hebben Japanse ondertitels, door de maker geüpload of automatisch door YouTube gegenereerd. Fushi kan YouTube-video's rechtstreeks afspelen en maakt van die ondertitels ondertitels die je kunt aantikken om op te zoeken en kunt omzetten in kaarten.

Eerst de grenzen: Fushi **is geen YouTube-client** — er is geen zoekfunctie in de app, geen abonnementen, aanbevelingen, reacties of inlogfunctie. Je vindt de video op YouTube en **importeert hem link voor link**. Eenmaal geïmporteerd werkt hij ongeveer als een lokale video.

## Een YouTube-video in Fushi importeren

1. Zoek de video op YouTube (web of mobiele app) en kopieer de link. `youtube.com/watch?v=…`, `youtu.be/…`, `shorts/…` en `m.youtube.com/…` worden allemaal herkend.
2. Tik in Fushi's videobibliotheek op **Video importeren**, plak de link in **Videostream-URL** en tik op **Importeren**.
3. Op de desktop kun je de link ook uit de adresbalk van de browser rechtstreeks naar het venster van Fushi's videobibliotheek **slepen**; het importeren opent en wordt automatisch voltooid.
4. De video wordt als streamingitem aan de bibliotheek toegevoegd: Fushi haalt eenmalig de echte titel en miniatuur op voor de cover. Hoe de link ook geschreven is, dezelfde video wordt herkend als één item, dus geen duplicaten. Als je hem later vanuit de bibliotheek opent, ga je verder waar je gebleven was.

Fushi bepaalt de videostream bij elke keer openen opnieuw, dus je hebt een netwerk nodig dat YouTube normaal kan bereiken; verwijderde, privé- of regiogeblokkeerde video's gaan niet open.

## Kwaliteit

Fushi speelt YouTube's aparte video- en audiostreams af, **tot 4K**. De standaardkwaliteit stel je in onder **Instellingen → Video → Afspelen → "YouTube-kwaliteit"**: "Automatisch" zet vloeiendheid voorop (tot 1080p); kies 2160p voor 4K. Tijdens het afspelen kun je ook tijdelijk wisselen via het kwaliteitsmenu van de speler. De paar video's zonder aparte streams kunnen alleen in 360p worden afgespeeld — dat is een beperking aan de kant van YouTube.

## Ondertitels: kies de Japanse track en tik op woorden

Ga na het openen van de video naar het menu **Ondertitels** van de speler; elke ondertitelingstrack die de video op YouTube heeft, krijgt een eigen rij:

- **Handmatige ondertitels** (door de maker geüpload) staan bovenaan en tonen alleen de taalnaam;
- **Automatisch gegenereerde ondertitels** zijn achter de taalnaam gemarkeerd met "(automatisch gegenereerd)" — YouTube heeft ze met spraakherkenning gemaakt;
- **Vertaalde ondertitels** zijn achter de taalnaam gemarkeerd met "(vertaald)" — YouTube's automatische vertaling.

Bij het openen van de video koppelt Fushi automatisch eerst de meest geschikte track (handmatige ondertitels gaan voor automatisch gegenereerde); als dat niet de taal is die je wilt, wissel je in het menu.

Kies een Japanse track en de ondertitel verschijnt in beeld: **tik op woorden om ze op te zoeken, tik op de plus om een kaart te maken**, net als bij anime. Een track wordt pas gedownload als je hem kiest, dus het openen van een video haalt niet alle talen tegelijk binnen. Als een track meldt dat er geen tekst in staat, probeer dan een andere.

Een paar tips:

- **Geef de voorkeur aan handmatige Japanse ondertitels** — die zijn het nauwkeurigst. Veel Japanse YouTubers ondertitelen hun eigen video's, vooral kanalen waar Japans wordt onderwezen;
- **Automatisch gegenereerde ondertitels** zijn bruikbaar maar bevatten foute tekens en de regeleinden kloppen niet altijd — prima als je maar een paar woorden wilt opzoeken; controleer ze aan de hand van de audio voordat je een kaart maakt en herstel fouten in de kaarteditor;
- Vertaalde ondertitels zijn alleen goed voor een snelle blik ter referentie — leer er niet van;
- Als een video helemaal geen Japanse ondertitels heeft, kun je nog steeds een eigen ondertitelbestand koppelen met **Ondertitelbestand importeren…** in het ondertitelmenu.

Als je een kaart maakt, worden de zinsaudio en het geanimeerde beeld / de clip van de kaart aan de hand van de timing van de regel rechtstreeks uit YouTube's echte video- en audiostreams geknipt — geen schermopname, dus geluid en beeld hebben de originele kwaliteit. Meer over kaarten maken: [je eerste kaart maken](/faq/first-card.nl); over het opzoekvenster: [het opzoekvenster gebruiken](/faq/lookup-popup.nl).

## Geen Japanse ondertitels? Genereer ze

Sinds 3.4.0 kunnen ook onlinestreams zoals YouTube in de **Ondertitelwerkbank** **Ondertitels genereren**: Fushi haalt de audio van de aflevering naar je apparaat, transcribeert die met het spraakmodel op het apparaat en verwijdert de tijdelijke audio zodra de ondertitel is opgeslagen; zie [geen Japanse ondertitels — wat nu?](/faq/asr-subtitles.nl). **Uitlijnen op ingebedde ondertitels** in de werkbank moet een referentietrack uit een lokaal videobestand halen en werkt daarom niet met YouTube; wanneer een hulpmiddel de benodigde audio of het bestand niet kan krijgen, geeft de werkbank de reden eronder aan.

Voor **herhalingen van livestreams** met chatreplay kan de speler een paneel **Chatreplay** openen waarvan de berichten de afspeelpositie volgen, met "Terug naar nu" om terug te keren naar het heden; onder **Instellingen → Video** kun je kiezen of het chatpaneel automatisch opent wanneer een herhaling chat heeft, en of gebruikersnamen worden getoond.

Al het andere in de speler — regel voor regel springen, de huidige regel herhalen, automatisch pauzeren, de ondertitellijst, snelheid — werkt zoals gewoonlijk; zie [efficiënt bedienen om met video te leren](/faq/video-shortcuts.nl).

## En Netflix, Bilibili en andere videosites?

Andere videosites dan YouTube (Netflix, Bilibili, niconico, Prime Video, TVer enzovoort) leveren een webspelerpagina in plaats van een videobestand. Sinds 3.4.0 worden zulke webvideo's **standaard afgespeeld in Fushi's eigen speler**: open de site in Fushi's **Browser** (het tabblad "Browser", op alle vijf de platforms) en de kijkpagina wordt doorgegeven aan Fushi's speler, met Fushi-ondertitels, opzoeken en kijkvoortgang; Fushi regelt volledig scherm en rotatie. Als je dat voor een site niet wilt, kies je in het sitemenu "Video's van deze site niet meer in Fushi afspelen". Op Windows opent het plakken van zo'n adres in "Video importeren" het ook in de ingebouwde webspeler (op andere platforms open je het via de Browser). Ook webvideo's kunnen ondertitels genereren in de ondertitelwerkbank, en de wachtrij voor het maken van kaarten laat zien waarom een kaart is mislukt en laat je hem afzonderlijk opnieuw proberen.

Je kunt nog steeds de **Fushi-browserextensie** gebruiken: speel de video zoals gewoonlijk af in de browser van je computer en de extensie legt ondertitels over de video zodat je een woord kunt aantikken of er met Shift boven kunt zweven om het op te zoeken, met een ondertitelzijbalk voor de hele aflevering; het maken van kaarten wordt door de Fushi-desktop-app afgehandeld. Zo kun je ook YouTube in de browser kijken, wat handig is voor video's die je liever op het web kijkt dan importeert. Zie [woorden opzoeken met de browserextensie](/faq/browser-lookup.nl).

Voor sites waar je het adres van het videobestand rechtstreeks kunt krijgen (mp4-, HLS- / m3u8-directe links), plak je het in **Videostream-URL** net als een YouTube-link, en vul je indien nodig Referer / User-Agent in onder "Geavanceerd (anti-leechheaders)".

## Veelvoorkomende situaties

- **Na het importeren blijft het laden of geeft het een fout**: controleer eerst in een browser of de video zelf nog afspeelt (niet verwijderd, niet privé, geen regio- of leeftijdsbeperking), en dan of je huidige netwerk YouTube normaal kan openen;
- **Het ondertitelmenu heeft helemaal geen YouTube-tracks**: de video heeft op YouTube gewoon geen ondertitels (zelfs geen automatisch gegenereerde); de enige optie is handmatig een ondertitelbestand importeren;
- **Haperend afspelen**: zet onder **Instellingen → Video → Afspelen → "YouTube-kwaliteit"** 2160p terug naar "Automatisch", of ga tijdelijk één stap omlaag in het kwaliteitsmenu van de speler — 4K vraagt veel van zowel netwerk als decodering;
- **De bibliotheek toont een tijdelijke cover**: het downloaden van de miniatuur is bij het importeren mislukt (het wordt één keer opnieuw geprobeerd, daarna komt er een tijdelijke afbeelding); het afspelen wordt er niet door beïnvloed.

## Tips om Japans te leren met YouTube

- **Begin met inhoud die je al leuk vindt**: gameplay, koken, reisvlogs, kanalen van stemacteurs of VTubers die je graag mag — kunnen blijven kijken is belangrijker dan wat ook;
- **Begin met video's met handmatige Japanse ondertitels** en stap over op video's met alleen automatische ondertitels als je luistervaardigheid verbetert;
- Druk bij snelle sprekers op **[** om één stap te vertragen en combineer dat met **Ctrl+Shift+P** "Pauzeren na elke regel" om regel voor regel te luisteren;
- Een paar van de nuttigste regels per video als kaart is ruim voldoende — maak niet voor elk nieuw woord een kaart.

Heb je Fushi nog niet, haal het dan op via de [downloadpagina](/nl/download); meer over leren door onderdompeling vind je onder [immersie](/nl/immersion).
