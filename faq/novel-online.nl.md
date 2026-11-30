---
title: "Hoe lees ik webromans online in Fushi met LNReader-plug-ins en download ik ze als EPUB naar mijn boekenplank?"
description: "Fushi ondersteunt LNReader-romanplug-ins: voeg zelf een plug-inrepository toe, installeer romanbronnen, zoek en lees dan webromans online met opzoeken door te tikken en kaarten maken; of download een reeks hoofdstukken als EPUB met inhoudsopgave en illustraties om offline vanuit je boekenplank te lezen. Beschikbaar op Windows, macOS, Android en Linux; iOS heeft deze functie niet."
category: "Boeken"
order: 64
date: 2026-11-30
lang: nl
---

Wil je het lezen oefenen met Japanse webromans zonder webpagina's met de hand te kopiëren? Fushi heeft een ingebouwde runtime voor [LNReader](https://github.com/LNReader/lnreader-plugins)-plug-ins: elke plug-in hoort bij één romanwebsite en na installatie kun je binnen Fushi zoeken, hoofdstuklijsten doorbladeren en online lezen. Tijdens het lezen **tik je op woorden om ze op te zoeken en tik je op de plus om kaarten te maken**, net als bij een gewone EPUB, en leespositie en statistieken worden zoals gewoonlijk bijgehouden. Wil je offline lezen, download dan een reeks hoofdstukken als één EPUB naar je boekenplank.

## Controleer eerst je platform

- **Windows, macOS, Android**: beschikbaar.
- **Linux**: beschikbaar; plug-ins draaien op WPE WebKit (meegeleverd in de Flatpak; de tar.gz-build gebruikt de WPE die op je systeem is geïnstalleerd, en ontbreekt dat onderdeel, dan vertelt de romanbronnenpagina wat er ontbreekt en wat je moet installeren).
- **iOS**: **niet beschikbaar**. Volgens de App Store-richtlijnen bevat de iOS-versie helemaal geen onlinebronnen (geen manga-, video- of romanbronnen); de boekenplank, lokale boeken lezen, opzoeken en kaarten maken blijven gewoon werken. Om webromans op iOS te lezen, download je ze op een computer als EPUB en importeer je ze, of lees je ze vanaf de computer via [Fushi-koppeling](/faq/interconnect.nl).

## Stap 1: een plug-inrepository toevoegen (Fushi levert er geen mee)

LNReader-plug-ins zijn scripts van derden die inhoud van websites ophalen; Fushi onderhoudt ze niet. **Fushi bevat geen enkele romanplug-inrepository**: de lijst is leeg wanneer je hem voor het eerst opent en je moet zelf een repository toevoegen die je vertrouwt.

1. Open „Bladeren → Extensies” in de onderste balk en kies bovenaan „Romans” als inhoudstype. Het subtabblad „Extensies” van Boeken is dezelfde pagina.
2. Tik in de kop op „Repository's” en daarna op „Extensiewinkel toevoegen”.
3. Plak de index-URL van de repository. Een LNReader-repositoryindex is een JSON-bestand (meestal `plugins.min.json` genoemd) dat de auteur van de repository aanbiedt; is het adres onjuist of is de inhoud geen LNReader-plug-inindex, dan krijg je een foutmelding en wordt er niets toegevoegd. Voor het toevoegen waarschuwt Fushi je om „alleen repository's toe te voegen die je vertrouwt” — plug-ins zijn scripts die op je apparaat draaien en namens jou websites bezoeken, dus voeg geen repository's van onbekende herkomst toe.

Tik later op „Winkels vernieuwen” als een repository updates heeft; verandert het adres, gebruik dan „Repository-URL bewerken”; heb je hem niet meer nodig, dan „Extensiewinkel verwijderen”.

Een opmerking voor langdurige gebruikers: eerdere versies hadden de officiële LNReader-repository ingebouwd. Als je toen plug-ins daaruit hebt geïnstalleerd, blijft die na de upgrade behouden als een gewone repositoryvermelding die je kunt verwijderen zoals elke zelf toegevoegde; heb je hem nooit gebruikt, dan verschijnt hij niet meer.

Ontbreekt „Bladeren” in de onderste balk? „Bladeren” is een functiemodule die je kunt in- en uitschakelen; schakel hem in onder **Instellingen → Navigatie en start → Functiemodules**. De subtabbladen „Bronnen” en „Extensies” op de Boeken-pagina zijn niet afhankelijk van die schakelaar.

## Stap 2: romanbronnen installeren

Zodra een repository is toegevoegd, toont de extensielijst de plug-ins die hij aanbiedt. Je kunt filteren op „Taal” (kies Japans als je Japans leert) en zoeken op plug-innaam.

- Tik op „Installeren” voor één plug-in, of op „Bulkinstallatie” voor meerdere tegelijk;
- Heeft de repository een nieuwere versie, tik dan op „Bijwerken” of „Alles bijwerken”.

Geïnstalleerde plug-ins verschijnen onder „Bladeren → Bronnen” (kies „Romans”) en in het subtabblad „Bronnen” van Boeken. Zet veelgebruikte bovenaan met „Bovenaan vastzetten”; bewaart een plug-in gegevens zoals inlogtokens en wil je die wissen, gebruik dan „Brongegevens wissen” (de plug-in zelf blijft geïnstalleerd).

## Stap 3: online zoeken en lezen

Open een bron:

- „Populair” / „Nieuwste” bladeren door de ranglijsten van de site, en „Romans zoeken” bovenaan vindt werken op trefwoord; ondersteunt de plug-in het, dan zijn er ook „Filters” (genre, status enz.).
- Tik je op een werk, dan opent de detailpagina: omslag, auteur, status (Lopend, Voltooid, On hold…), samenvatting en de volledige lijst „Hoofdstukken (N)”.

Tik op „Online lezen” om het in de Fushi-lezer te openen. De eerste keer dat je een werk online opent, maakt Fushi het boek met inhoudsopgave en omslag aan in je boekenplank en haalt de tekst van een hoofdstuk pas van de website op wanneer je dat hoofdstuk bereikt, dus je hoeft niet op het hele boek te wachten. Gelezen hoofdstukken worden gecachet; ben je offline en open je een hoofdstuk dat nog niet is geladen, dan zie je „Dit hoofdstuk is nog niet geladen” — open het hoofdstuk opnieuw zodra je weer online bent.

Een online gelezen boek is gewoon een normaal boek in je boekenplank: de modi gepagineerd / scrollen / visual novel, verticale en horizontale tekst, lettertypen en groottes werken allemaal (zie [Welke leesmodus moet ik gebruiken?](/faq/reader-modes.nl) en [Typografie-instellingen](/faq/reader-typography.nl)), en opzoeken, kaarten maken en leesstatistieken zijn precies hetzelfde als bij een gewone EPUB — zie [Hoe lees ik EPUB-lightnovels in Fushi?](/faq/epub-reader.nl).

Wil je een werk langdurig volgen, tik dan op de detailpagina op „Aan boekenplank toevoegen”; bij werken die al in je boekenplank staan wordt de hoofdknop „Verder lezen”. Wil je het niet meer? Tik op „Uit boekenkast verwijderen” — dit verwijdert ook de gecachete hoofdstukken en je leesvoortgang.

## Stap 4: een reeks hoofdstukken als EPUB downloaden

Online lezen hangt af van de website. Wil je volledig offline zijn of op een ander apparaat lezen, download dan:

1. Tik op de detailpagina op „Downloaden” om het dialoogvenster „Hoofdstukken downloaden” te openen;
2. Sleep de bereikschuif om het eerste en laatste hoofdstuk te kiezen; het dialoogvenster toont „Hoofdstukken X–Y (N) worden als één EPUB in je boekenplank opgeslagen”; tik voor het hele werk op „Alle hoofdstukken”;
3. Tik op „Downloaden”; de voortgang toont welk hoofdstuk wordt opgehaald, daarna „EPUB wordt opgebouwd…”; als het klaar is, krijg je te horen dat het aan de boekenplank is toegevoegd.

Je kunt ook in de lijst naast een hoofdstuk op „Downloaden vanaf dit hoofdstuk” tikken om het bereik daar te starten.

Het resultaat is een standaard-EPUB: **elke hoofdstuktitel komt in de inhoudsopgave**, en het omslag en de illustraties in de hoofdstukken zijn ingepakt. Vanaf dan is het precies als een boek dat je zelf hebt geïmporteerd — niet meer afhankelijk van de website, en je kunt het zelfs koppelen aan een luisterboek. Mislukt een hoofdstuk halverwege het downloaden, dan krijg je te horen welk, zodat je vanaf daar opnieuw kunt downloaden; halverwege annuleren laat geen half boek achter.

## Veelvoorkomende situaties

- **Melding voor siteverificatie**: de website gebruikt een mensencontrole zoals Cloudflare en de verzoeken van de plug-in zijn geblokkeerd. Tik op de knop „Siteverificatie” die verschijnt en doorloop de controle op de geopende pagina; volgende verzoeken nemen het resultaat automatisch mee. Fushi toont verificatiepagina's nooit op de achtergrond — alleen wanneer je op de knop tikt.
- **De site vereist inloggen**: tik op „Inloggen” in het „⋯”-menu van de bronnenlijst of het menu van de werkpagina en log in op de geopende pagina; latere verzoeken van de plug-in nemen je login automatisch mee. Op desktop kun je ook „Importeren uit browser” gebruiken om via de Fushi-browserextensie een sessie uit je systeembrowser over te nemen.
- **De Bronnen-pagina meldt dat er nog geen romanbronnen zijn**: er is geen plug-in geïnstalleerd; installeer er eerst een onder „Extensies”.
- **De extensielijst is leeg**: er is nog geen repository toegevoegd — zie stap 1.
- **Niets gevonden / hoofdstukken laden niet**: meestal is de website veranderd en loopt de plug-in achter; wacht tot de repository de plug-in bijwerkt en tik op „Bijwerken”. Je kunt ook „Openen op website” in het menu van de detailpagina gebruiken om te controleren of de site zelf werkt.
- **Auteursrecht**: plug-ins helpen alleen bij de toegang tot websites; de inhoud komt van de bronsites. Volg de gebruiksvoorwaarden van elke site en geef de voorkeur aan platforms waar auteurs hun eigen werk publiceren.

Voor manga en video bestaan vergelijkbare onlinebron-extensies; hoe die werken, lees je in [Wat zijn Mihon- / Aniyomi-extensies?](/faq/mihon.nl). Fushi nog niet geïnstalleerd? Kies je platform op de [downloadpagina](/nl/download).
