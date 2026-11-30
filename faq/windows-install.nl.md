---
title: "Hoe installeer ik Fushi op Windows? Installatieprogramma of draagbare versie?"
description: "Download op Windows het installatieprogramma fushi-…-windows-setup.exe. Het heeft geen beheerdersrechten nodig, installeert voor de huidige gebruiker, bevat Galgame-audiomining en tekst opzoeken op het bureaublad, en werkt zichzelf bij vanuit de app. Hier vind je de installatiestappen, waar je gegevens staan, wat je bij SmartScreen moet doen en wat er met de draagbare versie is gebeurd."
category: "Installatie & instellingen"
order: 41.1
date: 2026-11-30
lang: nl
---

Er is één aanbevolen manier om Fushi op Windows te installeren: klik op de [downloadpagina](/nl/download) op „Downloaden” in de Windows-rij, haal `fushi-<version>-windows-setup.exe` binnen en dubbelklik erop. De downloadpagina omschrijft die rij als „Inclusief Galgame-audiomining en tekst opzoeken op het bureaublad” – het vastleggen van Galgame-tekst en -audio bestaat alleen op Windows.

## Installatieprogramma of draagbare zip?

**Er wordt nu alleen nog het installatieprogramma gepubliceerd.** De downloadpagina had vroeger een rij „Windows (draagbaar)” voor een `-windows-x64.zip` die je alleen hoefde uit te pakken en te starten (geen snelkoppelingen, geen bestandskoppelingen, geen automatische updates). Die rij is verwijderd, en de huidige versies op GitHub Releases bevatten alleen `-windows-setup.exe`. Er valt dus niets te kiezen: gebruik het installatieprogramma.

Het installatieprogramma is al licht en vermijdt de dingen waar mensen zich meestal zorgen over maken:

- **Geen beheerdersrechten nodig.** Het installeert per gebruiker (geen UAC-melding), zet het programma standaard in `%LOCALAPPDATA%\Fushi` en schrijft alleen naar het deel van het register van de huidige gebruiker.
- **Het neemt je standaardspeler niet over.** De stap „Bestandskoppeling” heeft twee optionele vinkjes: Fushi toevoegen aan de lijst „Openen met” in het rechtermuisknopmenu voor mkv / mp4 en andere video's, en voor epub / pdf / txt / cbz en andere boek- en mangabestanden. In de woorden van het installatieprogramma zelf: „deze opties wijzigen je standaardspeler niet”.
- **De snelkoppeling op het bureaublad is optioneel.** „Snelkoppeling op het bureaublad maken” staat standaard aangevinkt; haal het vinkje weg als je er geen wilt. Latere automatische updates maken hem niet opnieuw aan en verplaatsen geen pictogram dat je al hebt neergezet.

Als je bijwerkt vanaf Hibiki (de naam van Fushi vóór de naamswijziging), start dan gewoon het nieuwe installatieprogramma: het werkt ter plekke bij en migreert je gegevens automatisch.

## Installatiestappen

1. Kies op de [downloadpagina](/nl/download) „Stabiel” (aanbevolen voor dagelijks gebruik) of „Debug” (nieuwe functies komen hier als eerste; zie [Stabiele, bèta- en debugversies](/faq/channels.nl)) en klik dan op „Downloaden” in de Windows-rij. De pagina haalt het bestand in je browser in parallelle stukken uit meerdere bronnen binnen en controleert daarna de SHA-256; „SHA-256 verified” betekent dat het bestand compleet is. Als de download traag is of mislukt, zie [De download is traag of gaat niet open](/faq/download.nl).
2. Dubbelklik op `setup.exe`. De installatiewizard volgt de weergavetaal van Windows; de pagina's zijn in volgorde: installatielocatie → (alleen bij nieuwe installaties) **dataopslaglocatie** → snelkoppelingen en bestandskoppelingen → installeren.
3. Laat „Fushi starten” op de laatste pagina aangevinkt. Bij de eerste start opent de introductiewizard: kies je functies, installeer het aanbevolen pakket, kies „Hoe je herhaalt” en je bent klaar (standaard is **Fushi-herhaling**, er hoeft niets extra's te worden geïnstalleerd; wil je Anki blijven gebruiken, klik dan op „Toch Anki gebruiken…” en koppel Anki, zie [Hoe koppel ik Anki?](/faq/anki.nl)). Zie ook [Ik heb de introductiewizard halverwege gesloten. Hoe open ik hem opnieuw?](/faq/onboarding.nl)

## Waar komt het programma terecht en waar komen mijn gegevens?

Dit zijn twee verschillende dingen, en het installatieprogramma vraagt er apart naar:

- De **installatielocatie** bevat het programma zelf, dat klein is.
- De **dataopslaglocatie** bevat boeken, manga, covers, ondertitels, woordenboeken en de database. Het installatieprogramma waarschuwt dat „deze gegevens veel groter kunnen zijn dan het programma zelf – kies een locatie met veel ruimte”. Standaard is dat een map `Fushi` onder Documenten. Alleen al het aanbevolen pakket (Japanse woordenboeken + bibliotheek met uitspraakaudio) is zo'n 9,5 GB, dus als je C:-schijf krap zit, kies dan hier meteen een andere schijf.

Die pagina **verschijnt alleen bij een nieuwe installatie**. Upgrades, herinstallaties en automatische updates in de app vragen er nooit meer naar en raken je bestaande bibliotheek nooit aan. Om je gegevens later te verplaatsen, gebruik je **Instellingen → Opslag → Dataopslaglocatie** – Fushi migreert ze en herschrijft de paden die in de database staan. Knip en plak de map niet met de hand. Of je gegevens op je eigen apparaat blijven, staat in [Waar worden mijn gegevens opgeslagen? Wordt er iets geüpload?](/faq/data.nl)

Als je Fushi verwijdert (via Windows „Instellingen → Apps”), wordt de programmamap verwijderd. Je dataopslaglocatie staat daar niet in, dus om alles te verwijderen moet je die map zelf wissen – controleer eerst of je de back-ups hebt die je nodig hebt.

## „Windows heeft uw pc beveiligd” (SmartScreen) – wat nu?

Het Windows-installatieprogramma en de programmabestanden van Fushi worden door de releasepijplijn van een codehandtekening voorzien. SmartScreen kijkt echter niet alleen naar handtekeningen; het kijkt ook hoeveel mensen een bestand hebben gedownload. Een gloednieuwe release begint bij nul downloads, dus het blauwe scherm „Windows heeft uw pc beveiligd” kan af en toe nog verschijnen. Het betekent niet dat er iets mis is met het bestand:

1. Controleer of je het van de downloadpagina op fushi.moe of van [GitHub Releases](https://github.com/hajisensai/Fushi/releases) hebt, en dat de downloadpagina „SHA-256 verified” toonde.
2. Klik in de melding op „Meer informatie” en daarna op „Toch uitvoeren”.

Valse positieven van antivirussoftware werken op dezelfde manier: de Galgame-opnamecomponent (wordt met het programma geïnstalleerd, onder `voice_hook` in de installatiemap) injecteert een DLL in het spelproces, en beveiligingssoftware slaat bij dat gedrag af en toe alarm. Hij draait alleen als je Galgame-opname gebruikt; als hij wordt geblokkeerd, voeg je de installatiemap van Fushi toe aan de toegestane lijst van je antivirus.

## Systeemvereisten en veelvoorkomende valkuilen

- **64-bits Windows**: het installatieprogramma is x64; Windows 10 / 11 wordt aanbevolen. De lezer, het opzoekvenster en vergelijkbare schermen gebruiken de Edge WebView2-component van het systeem, die Windows 10 / 11 normaal gesproken al hebben.
- **Automatisch bijwerken**: Fushi controleert zelf op updates. Onder **Instellingen → Systeem en info → App-updates** kun je het „Updatekanaal” wijzigen, een „Voorkeursbron voor downloads” kiezen en handmatig „Controleren op updates”. Met „Updates automatisch installeren” aan wordt een nieuwe versie gedownload, op de achtergrond geïnstalleerd en opent Fushi opnieuw (je computer start niet opnieuw op). Zie voor het kiezen van een kanaal [Stabiele, bèta- en debugversies](/faq/channels.nl).
- **„Component in gebruik” tijdens het bijwerken**: als er een game draait met Galgame-opname gekoppeld, meldt de update dat de Galgame-opnamecomponent in gebruik is – sluit de game en werk daarna bij. Als de spelercomponent `libmpv-2.dll` vastgehouden wordt, sluit dan de overgebleven Fushi-processen die erbij staan; helpt dat niet, start Windows dan één keer opnieuw op en installeer opnieuw.
- **Gegevens op een netwerk- of verwisselbare schijf**: je kunt de dataopslaglocatie op een externe schijf zetten, maar als die schijf bij het opstarten niet is aangesloten, toont Fushi „Datalocatie reageert niet”: zodra de schijf klaar is, brengt „Opnieuw” je terug naar je gegevens, of „Starten met standaardlocatie” start alleen deze ene sessie op de standaardlocatie; de gegevens op de oorspronkelijke locatie blijven met rust gelaten. Gebruik alleen een schijf die altijd is aangesloten.
- **Nieuwe computer**: exporteer op de oude een back-up via **Instellingen → Synchronisatie & back-up**, installeer Fushi op de nieuwe en importeer hem; of zet cloudback-up of [koppelingsback-up](/faq/interconnect.nl) aan zodat je geen bestanden met de hand hoeft te kopiëren.
- **Telefoons en tablets**: om dezelfde bibliotheek op je telefoon te lezen, maak je de Windows-pc met [Fushi-koppeling](/faq/interconnect.nl) tot host in plaats van op elk apparaat alles opnieuw te importeren.

Voor andere platforms, zie [Hoe installeer ik Fushi op Android?](/faq/android-install.nl) en [Hoe installeer ik Fushi op macOS?](/faq/macos-install.nl); voor een overzicht van de verschillen tussen platforms, zie [Welke platforms worden ondersteund?](/faq/platforms.nl)
