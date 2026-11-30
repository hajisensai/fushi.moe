---
title: "Hoe installeer ik Fushi op Android? Welke APK-architectuur moet ik kiezen?"
description: "Download op Android de APK Android (arm64) – die past op bijna elke telefoon – vanaf Android 8.0. Oudere 32-bits apparaten nemen arm32, emulators en x86-tablets nemen x86_64, en het debugkanaal heeft één enkel arm64-pakket. Daarna controleert de app zelf op updates en kiest het juiste pakket voor je apparaat, zodat je meteen anime kunt kijken, light novels kunt lezen, woorden kunt opzoeken, kaarten kunt maken en ze kunt herhalen."
category: "Installatie & instellingen"
order: 41.2
date: 2026-11-30
lang: nl
---

Fushi voor Android staat niet in een app-store; je downloadt de APK van de [downloadpagina](/nl/download) en installeert die. Het minimum is **Android 8.0 (API 26)** – oudere systemen kunnen de app niet installeren (3.4.1 verhoogde dit vanaf Android 7.0; apparaten met Android 7.x blijven op eerdere versies).

## Welke APK moet ik downloaden?

Onder "Stabiel" heeft de downloadpagina drie Android-rijen. Ze verschillen alleen in de CPU-architectuur:

| Rij op de downloadpagina | Bestandsnaam eindigt op | Voor wie |
|---|---|---|
| Android (arm64) | `-arm64-v8a.apk` | De meeste telefoons |
| Android (arm32) | `-armeabi-v7a.apk` | Oudere 32-bits apparaten |
| Android (x86_64) | `-x86_64.apk` | Emulators / x86-tablets |

Weet je het niet zeker, kies dan **arm64**: telefoons, tablets en de meeste e-inkreaders van de afgelopen jaren zijn 64-bits ARM. Alleen als de installatie niet lukt (het systeem meldt dat de app niet compatibel is met je apparaat, het pakket kan niet worden geparseerd enzovoort), probeer je arm32. Draai je Fushi in een Android-emulator op een pc, kies dan x86_64.

Schakel je over naar "Debug", dan heeft Android **één enkel arm64-pakket** (bestandsnaam eindigt op `-debug.apk`), dus er valt niets te kiezen; oudere 32-bits apparaten en x86-emulators kunnen de debugbuild niet installeren en moeten het bijpassende stabiele pakket gebruiken. Het verschil tussen de kanalen lees je in [Stabiele, bèta- en debugbuilds](/faq/channels.nl).

## Installatiestappen

1. Open de [downloadpagina](/nl/download) in de browser van je telefoon en klik op "Downloaden" in de juiste rij. De pagina downloadt in parallelle delen en controleert de SHA-256; "SHA-256 geverifieerd" betekent dat het bestand compleet is. Is je verbinding traag, gebruik dan de "directe GitHub-link" ernaast; zie [De download is traag of gaat niet open](/faq/download.nl). Je kunt het ook op een computer downloaden en naar de telefoon kopiëren.
2. Open de gedownloade APK. De eerste keer dat je een app installeert vanuit een browser of bestandsbeheerder, vraagt het systeem je "installatie van onbekende apps" toe te staan; schakel dat in volgens de melding, kom terug en tik op Installeren. De bewoording verschilt per fabrikant en sommige voeren een extra beveiligingscontrole uit – kies dan om door te gaan met installeren.
3. Open Fushi. Bij de eerste start begint de startwizard: kies de interfacetaal en het thema, kies de gewenste functies, download het aanbevolen pakket en kies "Hoe je herhaalt" (de standaard is **Fushi-herhaling**: je hoeft niets anders te installeren en de kaarten die je maakt gaan rechtstreeks de herhaling in; wil je Anki blijven gebruiken, tik dan op "Toch Anki gebruiken…" en koppel AnkiDroid). Zie [Ik heb de startwizard halverwege gesloten. Hoe open ik hem opnieuw?](/faq/onboarding.nl)

Het aanbevolen pakket (Japanse woordenboeken + uitspraakaudiobibliotheek voor Japans / Engels) is ongeveer 9,5 GB. Zorg dat je genoeg ruimte hebt voordat je het op een telefoon downloadt, en maak bij voorkeur gebruik van wifi. Leer je een andere taal, dan kun je het overslaan en je eigen woordenboeken importeren; zie [Is het alleen voor Japans?](/faq/languages.nl)

## Hoe werken updates op Android?

Je hoeft niet elke keer terug naar de downloadpagina. Fushi controleert zelf op nieuwe versies; onder **Instellingen → Systeem en info → App-updates** vind je:

- **Updatekanaal**: Stabiel / Bèta / Debug.
- **Voorkeursbron voor downloads**: Automatisch (aanbevolen) / Cloudflare-mirror / Rechtstreeks via GitHub; is de gekozen bron niet beschikbaar, dan wordt automatisch teruggevallen op een andere.
- **Controleren op updates**: nu controleren; "Changelog bekijken" laat zien wat er in elke versie is veranderd.
- **Updates automatisch installeren**: als dit aanstaat, wordt een nieuwe versie automatisch gedownload en wordt het installatieprogramma gestart.

In-appupdates **kiezen het pakket voor de architectuur van je apparaat**: heb je arm64 geïnstalleerd, dan blijf je arm64 krijgen, nooit het verkeerde pakket. De eerste keer dat je vanuit de app bijwerkt, toont het systeem "Updates installeren toestaan" – Android eist dat elke app die APK's installeert apart wordt gemachtigd. Sta Fushi in de systeeminstellingen toe om apps te installeren, kom terug en tik op "Installatie opnieuw proberen".

## Werkt het op tablets en e-inkreaders?

Ja. Android-tablets gebruiken dezelfde APK; de indeling past zich aan de schermbreedte aan, dus anime in liggende stand en lezen in twee kolommen werken allebei. Met een toetsenbord of gamepad kom je met de pijltjestoetsen en bevestigen door de meeste pagina's.

Ga op e-inkreaders op basis van Android (Boox, iReader en dergelijke) voor light novels en manga naar **Instellingen → Uiterlijk → Interface** en zet de "E-inkmodus" aan: een zuiver zwart-wit thema zonder animaties en met markeringen in lijnstijl, wat nabeelden bij het verversen van het e-inkscherm vermindert. De opzoekinstellingen hebben ook "Direct scrollen in pop-up"; samen verminderen ze het aantal schermverversingen sterk. Ook deze apparaten zijn meestal 64-bits ARM, dus neem het arm64-pakket; enkele oudere modellen zijn 32-bits – schakel over op arm32 als de installatie niet lukt.

## Veelgestelde vragen en valkuilen

- **Je kunt stabiel en debug niet naast elkaar geïnstalleerd hebben.** Het is dezelfde app (dezelfde pakketnaam): debug installeren vervangt stabiel en behoudt je gegevens, en andersom.
- **Terug naar een oudere versie lukt niet.** Android staat niet toe een pakket met een lagere versiecode over een hogere heen te installeren, dus van een nieuwere debugbuild terug naar een oudere stabiele versie wordt geweigerd. De enige manier is een back-up exporteren via **Instellingen → Synchronisatie & back-up**, deïnstalleren, de oudere versie installeren en de back-up importeren. Daarom moet je altijd een back-up exporteren voordat je van kanaal wisselt.
- **Deïnstalleren wist je gegevens.** Op Android staan de database van Fushi (leesvoortgang, studiegeschiedenis, instellingen) en de geïmporteerde woordenboeken en boeken in de eigen opslag van de app en worden bij het deïnstalleren gewist; alleen originele bestanden waar je rechtstreeks naar verwijst vanuit de telefoonopslag, zoals video's, blijven staan waar ze staan. Maak dus altijd een back-up voordat je deïnstalleert, of stel een cloudback-up / [interconnect](/faq/interconnect.nl)-back-up in.
- **Waar de bibliotheek staat**: standaard in de interne opslag van de app, buiten bereik van bestandsbeheerders en opschoonapps (de database stond altijd al intern). 3.4.0 zette de bibliotheek van nieuwe installaties in de externe map `Android/data/…/files/data`, een map die bestandsbeheerders, computers en opschoonapps per ongeluk kunnen verwijderen; sinds 3.4.1 is hij weer intern, en installaties waarvan de bibliotheek nog extern is, krijgen op de startpagina eenmalig het voorstel om hem terug naar de interne opslag te verplaatsen, of je verplaatst hem later via **Instellingen → Opslag**. Voor boeken waarvan de bestanden al verloren zijn gegaan, herstelt het opnieuw importeren van de originele bestanden ze sinds 3.4.2 ter plekke, met voortgang en statistieken intact.
- **Openen vanuit andere apps**: kies in een bestandsbeheerder, browser of chat-app "Openen met" Fushi of "Delen" een EPUB / PDF / TXT / CBZ met Fushi, en het wordt meteen geïmporteerd en geopend.
- **Welke herhaling te gebruiken**: de standaard is de ingebouwde Fushi-herhaling; zie [Kan ik herhalen zonder Anki?](/faq/srs.nl) **Als je liever Anki blijft gebruiken**: op Android betekent dat AnkiDroid. Installeer eerst AnkiDroid uit je app-store, tik dan in de startwizard op "Toch Anki gebruiken…" of zet onder **Instellingen → Kaart aanmaken** de "Bestemming van kaarten" op Anki, en koppel het; zie [Hoe koppel ik Anki?](/faq/anki.nl)
- **Functies alleen voor desktop**: het vastleggen van galgame-tekst / -stem werkt alleen op Windows; op een telefoon kun je de games van je pc spelen via [gamestreaming](/faq/game-streaming.nl). Is je bibliotheek groot en wil je hem niet opnieuw op de telefoon importeren, maak dan van de computer een [Fushi Interconnect](/faq/interconnect.nl)-host en blader en stream vanaf de telefoon.

Voor andere platforms, zie [Hoe installeer ik Fushi op Windows?](/faq/windows-install.nl) en [Hoe installeer ik de iOS-versie, en waarom ontbreken sommige functies?](/faq/ios-limits.nl); voor een vergelijking van alle platforms, zie [Welke platforms worden ondersteund?](/faq/platforms.nl)
