---
title: "Kan ik met Fushi Japans leren van liedjes? Hoe werken de muziekbibliotheek, het opzoeken van songteksten en geanimeerde songteksten?"
description: "Ja. De Muziek-module van Fushi is een speler die om de songtekst draait. Je kunt lokale muziekmappen toevoegen, een Jellyfin- / Emby- / OpenSubsonic-server koppelen of de bibliotheek op een ander apparaat van je afspelen via Fushi Interconnect. Op de songtekstpagina tik je woorden aan om ze op te zoeken, herhaal je een regel in een lus en maak je kaarten met die regel uit het nummer. Nummers zonder songtekst kunnen Japanse ondertitels krijgen via spraakherkenning op het apparaat. Versie 3.4 voegt 18 geanimeerde songtekststijlen op volledig scherm toe, MV-nummers, een afspeelwachtrij, audio-effecten (EQ en meer) en import / export van .m3u-afspeellijsten. Beschikbaar op Windows, macOS, Linux, Android en iOS."
category: "Leermethode"
order: 405
date: 2026-11-30
lang: nl
---

Ja. Songteksten zijn kort en herhalend, en je luistert dezelfde nummers steeds opnieuw, waardoor ze goed zijn om gesproken woordenschat en gevoel voor de taal op te doen. Fushi heeft een **Muziek**-module in de onderbalk. Wat hem onderscheidt van een gewone speler, is dat hij **om de songtekst heen is gebouwd**: elk woord kun je opzoeken, een opgezochte regel kan een kaart worden met het fragment uit het nummer (in de Fushi-herhaling of in Anki), en luistertijd en songtekst-tekens tellen mee in je studiestatistieken.

De Muziek-module is beschikbaar op Windows, macOS, Linux, Android en iOS. Staat hij niet in je onderbalk, zet dan „Muziek” aan onder **Instellingen → Navigatie en start → Functiemodules**.

## Waar de muziek vandaan komt

- **Lokale bestanden**: gebruik op de Muziek-pagina „Muziekmap toevoegen”, en Fushi scant de hele map in de bibliotheek. Verliesvrije formaten zoals FLAC, ALAC en APE werken, en ook CUE + enkel-bestand-rips. Songtekstbestanden naast de audio en ingebedde songteksten worden automatisch opgepikt.
- **Mediaservers**: kies onder „Muziekbronnen” op de Muziek-pagina „Bron toevoegen” → „Jellyfin- / Emby- / OpenSubsonic-server”. Sinds 3.4 hebben serverbibliotheken albums, favorieten, songteksten van de server en **offline downloads** (op het apparaat downloaden en zonder verbinding luisteren). Hoe je een anime-server instelt, lees je bij [Jellyfin-anime afspelen in Fushi](/faq/jellyfin-setup.nl).
- **De bibliotheek op je andere apparaat**: zodra je telefoon en computer zijn gekoppeld via [Fushi Interconnect](/faq/interconnect.nl), krijgt de Muziek-module van de telefoon automatisch een bron met het label „Fushi-apparaat (interconnect)”. Die speelt de bibliotheek van de computer rechtstreeks af, haalt de songteksten, MV's en afspeellijsten ervan op en kan nummers naar de telefoon downloaden.

## De songtekstpagina: opzoeken, lus, kaarten maken

Tik tijdens het afspelen op de balk met het huidige nummer om de speler-/songtekstpagina te openen:

- **Tik op een woord** in de songtekst om dezelfde opzoekpopup te openen die je bij boeken en anime gebruikt. Zet „Pauzeren tijdens het opzoeken van woorden” aan om de muziek te stoppen terwijl je iets opzoekt.
- **Deze regel herhalen** als je hem niet verstond, en gebruik „Volgende regel aan de lus toevoegen” om de lus te verlengen.
- **Maak kaarten** met de plus in de popup. De zin van de kaart is de songtekstregel waarvan je opzocht, de audio is het fragment van die regel uit het nummer (met een beetje marge aan beide kanten) en de afbeelding is de albumhoes.
- **„Vertaling tonen”, „Romanisatie tonen” en „Furigana tonen”** werken alleen als de songtekstbron ze bevat. Furigana komt altijd uit de songtekstbron; Fushi genereert het nooit zelf.
- **Songtekst doorzoeken** zoekt een woord in de songtekst van het huidige nummer, en een tik op een resultaat springt naar die regel.
- **Songtekstbron**: zijn er geen lokale songteksten, dan zoekt Fushi bij „Online songteksten (LRCLIB)” naar een exacte match op titel, artiest, album en duur. Lukt dat niet (een cover, of een titel die eigenlijk een videotitel is), open dan „Songtekstbron kiezen” en zoek met de echte titel van het nummer. Klopt de timing niet, corrigeer die dan met „Songtekst eerder” / „Songtekst later”.

Staat „Luisteren meetellen als studietijd” aan onder **Instellingen → Algemeen → Studietimer**, dan gaan luistertijd en songtekst-tekens (elke regel telt één keer) naar je [studiestatistieken](/faq/stats.nl). Staat het uit, dan tellen alleen de delen waarin je op de songtekstpagina een woord opzocht, een kaart maakte of een regel herhaalde.

## Geen songtekst? Genereer hem op het apparaat

Animeliedjes, drama-cd's en ASMR hebben vaak nergens een songtekst. Je kunt Fushi **Japanse ondertitels op het apparaat laten transcriberen** vanaf meerdere plekken: de songtekstpagina (er staat een knop als een nummer geen songtekst heeft, en hij zit ook in het bronnenmenu), de nummerdetails, „Ondertitels genereren voor dit album” bij een album, of „Ondertitels genereren voor deze bron” bij een muziekbron. Het resultaat wordt de bron „Gegenereerde ondertitels (ASR op apparaat)”, en je kunt altijd wisselen tussen die bron en online songteksten. Het gebruikt dezelfde modellen als het [genereren van video-ondertitels](/faq/asr-subtitles.nl) en het transcriberen van luisterboeken, en er wordt niets geüpload. Ook nummers op Jellyfin- / Subsonic-servers kunnen worden getranscribeerd.

Heb je alleen **gewone songtekst zonder timing**, gebruik dan „Songtekst automatisch synchroniseren met de audio”. Fushi scheidt de zang, transcribeert die, legt de gewone songtekst regel voor regel op de timing en slaat het resultaat op als lokale LRC.

## Geanimeerde songteksten op volledig scherm (nieuw in 3.4)

Druk in de werkbalk van de songtekstpagina op „**Geanimeerde songtekst**” om over te schakelen naar geanimeerde songteksten op volledig scherm, met **18 stijlen**: Luminous, Mindscape, Metaphor, Lumiere, Hanabi, Nebbia, Diorama, Monet en meer. Kies er een in de keuzelijst, of zet „Willekeurige stijl per nummer” aan. De animatie volgt de beats, het drumwerk en de zang van het nummer. Die analyse draait op je apparaat: zonder de analysemodellen gebruikt ze een lichte analyse, en ze wordt nauwkeuriger zodra je de modellen downloadt onder **Instellingen → Muziek**. „Animatie-intensiteit” loopt van Rustig via Normaal tot Chaotisch, en een „AI-thema” kan kleuren genereren voor elk nummer (wijs daarvoor eerst een AI-provider aan deze functie toe onder Instellingen → AI).

Twee dingen om te weten:

- Geanimeerde songteksten **hebben songteksten met timing nodig**. Gewone songteksten openen ze niet.
- De animatie op volledig scherm is **alleen om naar te kijken**, dus woorden opzoeken kan daar niet. Een tik, Esc of de terugtoets brengt je terug naar de normale songtekstpagina, en daar zoek je op.

## MV-nummers

Sinds 3.4 komen videobestanden in muziekmappen in de bibliotheek terecht als **MV-nummers** (in lijsten gemarkeerd met „MV”), dus verplaats video's die geen muziekvideo's zijn eerst uit die mappen. Onder „Muziekvideo” in de nummerdetails kun je „Lokale MV zoeken”, er handmatig een „Koppelen” en „MV afspelen”. Met „MV achter songtekst tonen” aan spelen de songtekstpagina en de geanimeerde songtekst de MV van het nummer gedempt op de achtergrond af, afgestemd op de audio uit de bibliotheek.

In de videobibliotheek kun je bij lokale video's ook „Luisteren (alleen audio)” gebruiken. Ze worden als audio afgespeeld in de muziekspeler, ook op de achtergrond, en komen als MV's in de Muziek-bibliotheek. Zet ze in een afspeellijst om een luisterlijst bij te houden.

## Afspeelwachtrij, audio-effecten, afspeellijsten

- **Afspeelwachtrij**: open hem via de balk met het huidige nummer of de songtekstpagina om te herschikken wat er hierna speelt.
- **Audio-effecten**: equalizer (EQ), bas / hoog, kanaalbalans, stereobreedte, mono en een limiter tegen clipping. Staat alles op nul, of staat „Audio-effecten inschakelen” uit, dan wordt er geen filter ingevoegd en blijft het afspelen bit-perfect.
- **Afspeellijsten**: gebruik „Nieuwe afspeellijst”. „Afspeellijstbestand importeren” accepteert .m3u / .m3u8, en met „Exporteren als .m3u8” neem je een afspeellijst mee naar andere spelers.

## Niet hetzelfde als de „Songtekstmodus” van luisterboeken

Luisterboeken in de kast hebben een leesmodus die „**Songtekstmodus**” heet (sinds 3.4 een eigen leesmodus). Die zet de tekst zin voor zin neer, houdt de huidige zin gecentreerd en scrolt mee met de voorlezing, en ook daar kun je woorden aantikken om ze op te zoeken. Hij hoort bij [luisterboeken](/faq/audiobook.nl) en staat los van de songtekstpagina van de Muziek-module.

## Verschillen tussen platforms

- Afspelen, songteksten, opzoeken, kaarten maken, geanimeerde songteksten, mediaservers en delen via interconnect zijn beschikbaar op alle vijf de platforms.
- **Plug-ins voor online muziekbronnen** (bronnen van derden, geïnstalleerd vanuit .fushiplug-bestanden) zijn niet beschikbaar op iOS. Zie [de beperkingen op iOS](/faq/ios-limits.nl) voor de reden.
- Het genereren van songteksten vereist spraakherkenning op het apparaat, en de bijbehorende knoppen verschijnen alleen op apparaten die dat ondersteunen.
