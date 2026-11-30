---
title: "Wat is AI-download in Fushi? Hoe laat ik de AI anime voor me downloaden, en heb ik een eigen AI nodig?"
description: "Noem de AI een titel: hij zoekt het werk, kiest een release en downloadt of abonneert, waarbij de ondertitels automatisch worden gekoppeld. Eerst stel je onder 'Instellingen → AI' je eigen AI-provider in (afgerekend tegen de prijzen van die provider; een lokaal model werkt ook). Zonder provider werkt al het andere gewoon. Niet beschikbaar op iOS."
category: "Downloads"
order: 92
date: 2026-11-30
lang: nl
---

**AI-download** laat een AI het hele traject "werk zoeken → release kiezen → downloaden / abonneren → ondertitels koppelen" doen: zeg "Spy x Family seizoen 2" en de AI vindt het werk, kiest een geschikte release en downloadt of abonneert zodra je bevestigt, met automatisch gekoppelde ondertitels. Hele series kunnen ook: de AI toont alle seizoenen en films, "Hele serie" haalt ze samen binnen en je abonneert je op alles wat nog loopt.

Fushi biedt zelf geen AI-dienst aan; het gebruikt **een AI-provider die je zelf instelt**, dus je moet er één keer een configureren. De iOS-versie heeft volgens de App Store-regels geen downloadfuncties en dus ook geen AI-download.

## Stap 1: een AI-provider instellen

**Instellingen → AI** (ontbreekt die rij, zet dan eerst "AI" aan onder **Instellingen → Navigatie en start → Functiemodules**; uitzetten verbergt alle AI-ingangen en stopt alle AI-verzoeken):

1. **Providerconfiguratie** → **Provider toevoegen**: er zijn meerdere ingebouwde voorinstellingen, of je voert een willekeurig met Chat Completions compatibel API-eindpunt in. Vul de API-sleutel in, tik op "Modellen ophalen", kies een model en voer "Verbinding testen" uit. Voor een modelserver op je eigen computer (`http://localhost`) zet je "Gewone HTTP toestaan" aan.
2. **Providers per functie** → stel hem in als **Standaardprovider**. Elke AI-functie gebruikt hem tenzij anders is toegewezen; wil je voor één functie een andere provider of helemaal geen AI, wijzig dan alleen die functie.

De provider die je kiest rekent af tegen zijn eigen prijzen; Fushi is daar niet bij betrokken. Is er geen provider ingesteld, dan brengt het tikken op een AI-ingang je eerst hierheen.

## Stap 2: vertel de AI wat je wilt

De AI kiest releases uit de bronnen die je zelf hebt ingesteld: Fushi levert geen BT-sites mee. Voeg dus voordat je video downloadt een BT-site of Torznab-indexer toe onder **Instellingen → Onlinediensten → Resource-indexers** (zie [het BitTorrent-artikel](/faq/bittorrent.nl)); anders vindt de AI het werk wel, maar heeft hij geen releases om uit te kiezen.


- **Video**: de ✨-knop naast het zoekvak in **Bladeren → Ontdekken** (het tabblad "Ontdekken" van de videobibliotheek werkt hetzelfde) of **Vraag AI een werk te downloaden** in het "⋯"-menu van de detailpagina van een werk.
- **Romans, manga, games**: de ✨-knop **AI-download** aan het eind van de zoekrij op hun Ontdekken-pagina's. Hij raadt maximaal drie resultaten aan en je bevestigt elk met "Downloaden".

Een videogesprek verloopt ongeveer zo:

1. Noem de titel. Bij één treffer wordt die direct gekozen; bij meerdere kiest de AI er één als hij zeker is en meldt dat, anders toont hij de kandidaten om op te tikken.
2. Hij vraagt alleen wat ontbreekt: bij een serie die nog loopt "Nu downloaden" of "Abonneren"; afgeronde series worden gewoon gedownload. Kwaliteit en ondertiteltaal worden de eerste keer gevraagd; vink "Voortaan als standaard gebruiken" aan en je wordt het niet meer gevraagd.
3. Hij toont een samenvatting van de gekozen release; "Deze gebruiken" start hem, "Een andere versie" toont de volgende release.

Om werken te herkennen haalt Fushi zelf artikelen op uit "webkennis"-bronnen zoals Wikipedia, Moegirlpedia en Anime News Network en geeft die aan de AI (de provider heeft geen webtoegang nodig), en elk getoond werk wordt gecontroleerd bij de metadatabronnen.

## Standaardkwaliteit, bron en ondertitels

Alles onder **Instellingen → AI → AI-videodownload**: standaardkwaliteit ("hoogst beschikbare" of "elke keer vragen" zijn ook opties), voorkeursbron (bijv. eerst Blu-ray), bitrate, ondertiteltaal (standaard de oorspronkelijke taal van het werk) en extra's overslaan (PV's, CM's, NCOP/NCED en dergelijke worden niet gedownload).

## Laat je computer het downloaden doen

Zodra je telefoon is gekoppeld via [Fushi-koppeling](/faq/interconnect.nl), kies je onder "Uitvoeren op een gekoppelde computer" in **Instellingen → AI** (dezelfde instelling als "Downloaden op apparaat" in de downloadinstellingen) een gekoppelde computer of Fushi-server, en de AI-download draait daar: hij gebruikt de AI-toewijzing en downloads van dat apparaat, de bestanden komen daar terecht en de telefoon houdt alleen het gesprek.

## Andere AI-functies

Dezelfde provider kan ook: bij het opzoeken het juiste woordenboeklemma voor de zin kiezen (de ✨ in de bovenbalk van de pop-up), tekstballonnen in manga opnieuw lezen met een visiemodel, helpen het werk te kiezen als scraping onzeker is, zoekresultaten voor ondertitels herordenen voor het aanvullen van ondertitels op de achtergrond, woordenboek-pop-upstijlen / Lapis-kaartstijlen / eigen thema's genereren uit een beschrijving, en opschoonregels schrijven voor galgame-hooktekst. Elke functie kan afzonderlijk worden uitgezet onder "Providers per functie".
