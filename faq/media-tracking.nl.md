---
title: "Kan Fushi bijhouden wat ik kijk en lees en dat synchroniseren met AniList, MangaBaka en Bangumi? Hoe zet ik media bijhouden aan, en wat wordt er geüpload?"
description: "Ja. \"Media bijhouden\" is een optionele module die in Fushi 3.4 is toegevoegd en standaard uitstaat. Zet het aan via Instellingen → Navigatie en start → Functiemodules en log daarna in bij Bangumi, AniList of MangaBaka via Instellingen → Media bijhouden. Vanaf dat moment worden de afleveringen die je kijkt en de manga- en romanhoofdstukken / -delen die je leest in Fushi automatisch naar je lijsten op die sites gestuurd. Je apparaat praat rechtstreeks met de sites, inloggegevens worden versleuteld op het apparaat opgeslagen en werken die als privé zijn gemarkeerd worden nooit geüpload. Alle drie de sites werken op Windows, macOS, Linux en Android; op iOS is alleen Bangumi beschikbaar."
category: "Installatie & instellingen"
order: 57.95
date: 2026-11-30
lang: nl
---

Ja. Als je op Bangumi, AniList of MangaBaka bijhoudt welke anime je kijkt en welke boeken je leest, kan de module **Media bijhouden** die in 3.4 is toegevoegd die lijsten voor je bijwerken. Rond een aflevering, hoofdstuk of deel af in Fushi en de voortgang gaat automatisch naar je lijst op die sites, zodat je die niet met de hand hoeft bij te werken.

Het is een **optionele module en staat standaard uit**. Zolang hij uit staat, wordt er niets naar deze sites gestuurd.

## Welke sites en wat er wordt vastgelegd

| Site | Kan bijhouden | Standaard aanstaande typen | Inloggen |
|---|---|---|---|
| **Bangumi** (bgm.tv) | Anime, manga, romans, games | Alle | Persoonlijk toegangstoken |
| **AniList** | Anime, manga, light novels | Anime | Registreer eenmalig je eigen AniList-API-client en plak daarna het token van de autorisatiepagina |
| **MangaBaka** | Manga, romans | Manga, romans | Persoonlijk toegangstoken |

Onder "Sites per mediatype" kies je voor elk type media naar welke ingelogde sites je voortgang gaat. Anime kunnen bijvoorbeeld alleen naar AniList gaan, terwijl manga naar zowel Bangumi als MangaBaka gaat.

Wat er wordt verstuurd is **hoe ver je bent**: afleveringen bij anime, hoofdstukken of delen bij manga en romans, plus de lijststatus (bezig, voltooid enzovoort). Fushi houdt zich altijd aan een paar regels:

- **Voortgang gaat nooit omlaag**: als een site al meer voortgang toont dan Fushi, wordt die niet verlaagd.
- **Voorzichtig met "voltooid"**: een item wordt pas als voltooid gemarkeerd als je het in Fushi hebt afgerond en het totale aantal afleveringen of delen van de site is bereikt. Items die op de site al als voltooid of herhalend zijn gemarkeerd, behouden hun status.

## Aanzetten

1. Ga naar **Instellingen → Navigatie en start → Functiemodules** en zet "Media bijhouden" aan.
2. Log in onder **Instellingen → Media bijhouden** (in de groep "Verbindingen"):
   - **Bangumi**: volg de link naar bgm.tv, maak een persoonlijk toegangstoken met schrijfrechten aan en plak het.
   - **AniList**: AniList geeft alleen tokens uit aan geregistreerde API-clients en Fushi levert er zelf geen mee. Registreer de eerste keer een client bij AniList (willekeurige naam, met redirect-URL `https://anilist.co/api/v2/oauth/pin`) en voer de client-ID in Fushi in. Fushi opent dan de autorisatiepagina van AniList; keur die goed en plak het token dat de pagina toont terug. De client-ID wordt onthouden, dus later opnieuw inloggen vereist alleen een nieuw token.
   - **MangaBaka**: log in op mangabaka.org, open Settings › API and apps, maak een persoonlijk toegangstoken aan (het begint met `mb-` en wordt maar één keer getoond) en plak het.
3. Kijk en lees daarna gewoon zoals je gewend bent.

Bangumi is "Ingebouwd in Fushi: je kunt het uitschakelen, maar niet verwijderen". AniList en MangaBaka zijn "Meegeleverd met Fushi: je kunt het uitschakelen of verwijderen", dus "Verwijderen" ze als je ze niet wilt en voeg ze later weer toe met "Opnieuw toevoegen" als je van gedachten verandert. Zodra ze geïnstalleerd zijn maar je nog niet bent ingelogd, tonen ze "Niet in gebruik tot je inlogt" en wordt er in de tussentijd niets verstuurd.

## Je werken koppelen aan site-items

Fushi moet weten welk item op de site overeenkomt met de anime die je kijkt of het boek dat je leest voordat er iets kan worden verstuurd.

- **Automatische koppelingen**: als een werk is [gescrapet](/faq/scraping.nl) en een anime-database-ID heeft, of de titel duidelijk genoeg is, koppelt Fushi het tijdens het kijken of lezen en toont een melding die je kunt "Bekijken" of ongedaan maken. Er wordt niets verstuurd totdat die melding is gesloten. Als je handmatig koppelt, koppelt een klik op een zoekresultaat het, en ook dan wordt er niets verstuurd zolang je het nog ongedaan kunt maken.
- **Werken zonder match** staan onder "Aandacht nodig" op **Instellingen → Media bijhouden → "Trackingpagina"**, elk met de reden ("Geen gescrapete info om mee te matchen", "Meerdere mogelijke overeenkomsten", "Laatste verzending mislukt" enzovoort). Open er een om te zoeken op titel, ID of link en koppel het handmatig.
- **Boeken en manga**: het menu van de boekkaart heeft "Bijhouden", waarmee je ziet of wijzigt aan welk item een deel is gekoppeld en als welk deelnummer het telt. De pagina van een mangareeks bevat de koppeling voor de hele reeks, zodat delen die je later toevoegt ook worden meegeteld.
- **Collecties met meerdere seizoenen**: trackingsites tonen elk seizoen als een apart item, dus splits de collectie eerst op haar pagina per seizoen en koppel elk seizoen.

Om een werk buiten beschouwing te laten, gebruik je "Niet bijhouden" (of "De serie niet bijhouden"). Het verhuist naar "Genegeerd" en wordt nooit meer verstuurd of automatisch gekoppeld.

De trackingpagina heeft vier tabbladen: **Aandacht nodig**, **Gekoppeld**, **Activiteit** (de laatste 500 verstuurde updates, nieuwste eerst) en **Genegeerd**. Mislukte updates blijven in de wachtrij staan en worden opnieuw verstuurd zodra de verbinding terug is of je opnieuw bent ingelogd. Je kunt ook op "Nu synchroniseren" drukken.

## Privacy: waar de gegevens naartoe gaan

- **Alleen naar de sites waar je bij inlogt**: je apparaat stuurt verzoeken rechtstreeks naar de API's van Bangumi / AniList / MangaBaka en er loopt niets via een Fushi-server (Fushi heeft geen eigen server). De AniList- en MangaBaka-plug-ins draaien in een sandbox op je apparaat en kunnen alleen de sitedomeinen bereiken die ze opgeven; die staan vermeld bij de installatie.
- **Inloggegevens blijven op je apparaat**, versleuteld opgeslagen, en worden gewist als je de plug-in verwijdert of uitlogt.
- **Alleen voortgang en status worden verstuurd**: welk item, tot welke aflevering / welk hoofdstuk / welk deel je bent gekomen en de lijststatus. Je notities, opzoekacties en kaarten worden nooit verstuurd.
- **Privéwerken worden nooit geüpload**: de voortgang van werken die je onder "Privacy" van het werk of de collectie op **Privé** zet, wordt niet naar deze sites gestuurd, en die werken worden niet gebruikt voor het zoeken naar matches.
- **Stop wanneer je wilt**: als de module "Media bijhouden" uit staat, wordt er niets vastgelegd of verstuurd. Je koppelingen, wachtende updates en inloggegevens blijven bewaard, dus als je hem weer aanzet, ga je verder waar je gebleven was. Als je een werk ontkoppelt of een plug-in verwijdert, **blijft de al verstuurde voortgang op de site staan**; verwijder die daar zelf als je hem weg wilt hebben.

Wat Fushi verder nog op je apparaat bewaart en of daar iets van wordt geüpload, lees je in [waar worden mijn gegevens opgeslagen?](/faq/data.nl).

## Verschillen per platform

- **Windows, macOS, Linux, Android**: alle drie de sites werken, en met "Installeren uit bestand" voeg je plug-ins van derden voor andere sites toe (installeer alleen plug-ins van mensen die je vertrouwt).
- **iOS**: de regels van de App Store staan het uitvoeren van plug-ins niet toe, dus daar is alleen het ingebouwde Bangumi beschikbaar (voer het toegangstoken in en druk op "Verbinden en verifiëren"). Op iOS zijn er geen AniList, geen MangaBaka en geen plug-in-installatie; zie [de beperkingen op iOS](/faq/ios-limits.nl) voor de reden.
