---
title: "Wat is scrapen, en hoe werkt het scrapen van Fushi?"
description: "Scrapen = aan de hand van de bestandsnaam uitzoeken van welke serie een bestand is, en dan poster, samenvatting, beoordeling en afleveringslijst ophalen uit een online database. Videobronnen die op “Op werk” staan, worden automatisch gescrapet — standaard met AniDB als hoofdbron (naar het voorbeeld van Shoko) en TMDB als aanvulling, of met MAL / TMDB als hoofdbron als je dat liever hebt — en alles wat onzeker is, wacht onder “Wacht op bevestiging” tot jij kiest. Ook boeken, manga en games kunnen omslagen en details scrapen van Bangumi, MangaBaka, VNDB, DLsite en andere bronnen."
category: "Video"
order: 85
date: 2026-11-30
lang: nl
---

## Wat scrapen is

Je hebt een bestand op schijf met de naam

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

Voor een computer is dat gewoon een tekenreeks. **Scrapen** is: eerst aan de bestandsnaam herkennen dat dit *Frieren: Beyond Journey's End*, aflevering 1, is, en dan de **poster, samenvatting, beoordeling, seizoen- en afleveringslijsten en uitzenddata** van de serie ophalen uit een online database en lokaal opslaan. Daarna verandert je videobibliotheek van een hoop bestandsnamen in een muur van omslagen, en als je een serie opent, zie je van elke aflevering de titel en een miniatuur.

De term komt van mediabibliotheeksoftware als Jellyfin / Plex / Kodi (een “scraper” schraapt informatie van webpagina's); de databases zijn sites als [TMDB](https://www.themoviedb.org/), [MAL](https://myanimelist.net/), [AniDB](https://anidb.net/), [Bangumi](https://bgm.tv/) en [VNDB](https://vndb.org/).

## Wat Fushi scrapet

| Type | Gegevensbron | Wat je krijgt |
|---|---|---|
| **Video** (anime, series, films) | Standaard eerst AniDB (titels plus optionele herkenning via bestandshash), TMDB voegt posters en samenvattingen toe; MAL of TMDB kan ook de hoofdbron zijn | poster, samenvatting, beoordeling, seizoen- / afleveringslijsten, uitzendinfo |
| **Boeken, manga** | Bangumi, MangaBaka, AniList, DLsite, openBD, NDL, Rakuten Books (vereist je eigen applicatie-ID) | omslag (omslagen per deel bij manga) |
| **Games** (galgame) | VNDB, Bangumi, DLsite | omslag, samenvatting, releasedatum en meer |

Bij video is scrapen het belangrijkst; de rest van dit artikel gaat vooral daarover.

## Video: standaard automatisch

Als je een lokale map importeert, zijn er twee manieren om hem te organiseren:

- **Op werk** (standaard): herkent series en afleveringen aan de bestandsnamen en koppelt daarna de gegevens van de serie — **dit scrapet**.
- **Op map**: één collectie per submap op het hoogste niveau, alleen organiseren. Voor mappen die op moeilijkheid, cursus of onderwerp zijn gesorteerd.

Bij “Op werk” begint Fushi met scrapen zodra de scan klaar is (“Scrapen na scannen” van de bron en de globale instelling “Serie-info automatisch ophalen” staan allebei standaard aan); video's uit anime-downloads worden ook gescrapet voordat ze in de bibliotheek komen (`download → ordenen → ondertitels → scrapen → bibliotheek`). Daarna volgt nog één stap: **Automatisch ondertitels ophalen na scrapen** haalt voor video's die nog geen ondertitels hebben een ondertitel op uit je ingestelde onlinebronnen.

Scrapen werkt op basis van **zekerheid**: alleen een **enkele exacte treffer** voor de herkende titel wordt automatisch toegepast; bij meerdere kandidaten met dezelfde naam, of als aan geen van beide kanten iets gevonden wordt, gokt Fushi niet — het item gaat naar **Wacht op bevestiging** zodat jij beslist. De videobibliotheek toont een banner “Voor N werken moet de identiteit nog worden bevestigd” met een knop “Bevestigen”.

## Wacht op bevestiging: zelf de serie kiezen

Het paneel **Achtergrondtaken** op de pagina van de videobron heeft drie tabbladen: **Huidige taak / Wacht op bevestiging / Recente taken**. Open onder “Wacht op bevestiging” een serie:

- **Op titel**: resultaten komen met omslagen en jaartallen; een keuze koppelt het werk;
- **Op ID**: kies MAL, TMDB-film of TMDB-tv, voer de ID in, of plak gewoon de URL van de officiële pagina van het werk.

Een verkeerd gescrapete serie kun je ook herstellen: collectiemenu → **Metadata en omslag opnieuw scrapen** → kies het juiste item. Een handmatige koppeling is beschermd — latere automatische runs veranderen haar niet; omslagen die je zelf hebt ingesteld (een lokale afbeelding die je koos, een poster die met de map meekwam) worden ook nooit overschreven.

Komt één aflevering in het verkeerde seizoen / de verkeerde aflevering terecht, gebruik dan **Vastzetten op seizoen/aflevering…** in het menu van die aflevering; de vastzetting blijft bij elke volgende scrape behouden. Zitten meerdere seizoenen door elkaar in één collectie? Het collectiemenu heeft **Splitsen op seizoen**.

## Bestanden zo benoemen dat ze herkend worden

De bestandsnaamparser van Fushi volgt de lijn van Jellyfin / anitomy: hij haalt fansub-tags, kwaliteit en codec weg en begrijpt `S01E01`, `第2季`, `2nd Season`, `Season 2`. Een betrouwbare indeling:

```
Anime/
  Sousou no Frieren/
    [VCB-Studio] Sousou no Frieren [01][Ma10p_1080p].mkv
    [VCB-Studio] Sousou no Frieren [02][Ma10p_1080p].mkv
  Hibike! Euphonium/
    Season 2/
      Hibike! Euphonium - 01.mkv
```

Een paar vuistregels:

- **één map per serie**; het seizoensnummer mag alleen in de submap staan (`Season 2` / `S02` / `第2季`);
- **vul afleveringsnummers aan met nullen** (`01`, niet `1`) — of `Show 2.mkv` seizoen 2 of aflevering 2 is, is een muntworp, al leidt Fushi bij een reeks als `Show 1 … Show 12` in één map de afleveringsnummers af door de bestanden naast elkaar te vergelijken;
- **gebruik de originele of officiële Engelse titel** in plaats van een zelfbedachte bijnaam;
- als een bestandsnaam niet te lezen is en je hem niet wilt hernoemen, gebruik dan **Identificatieregels** (hieronder) of schakel de AniDB-bestandsherkenning in.

## Geavanceerde instellingen

Hoofdbron, identificatiewoorden en metadatataal vind je onder **Instellingen → Video → Bibliotheek**; het AniDB-account en de TMDB API-sleutel staan onder **Instellingen → Onlinediensten → Metadata-scraping**; en elke bron heeft zijn eigen **Bron-scrapeinstellingen**:

- **Primaire metadatabron**: standaard AniDB (hash-identificatie + anime-XML), met seizoenen en afleveringen ingedeeld volgens AniDB en TMDB als altijd aanvullende bron; MAL (via Jikan) of TMDB kan in plaats daarvan gekozen worden. Als de hoofdbron geen enkele exacte treffer heeft of niet beschikbaar is, springt automatisch een andere bron bij. Het wisselen van hoofdbron identificeert reeds herkende werken niet opnieuw. De metadatataal (samenvatting, taal van TMDB-posters) kan per bron worden ingesteld.
- **Identificatieregels**: herschrijven bestandsnamen vóór de herkenning, één regel per regel — blokkeren is een gewone reguliere expressie; vervangen `A => B`; afleveringsverschuiving `voor <> na >> EP+1` (bijvoorbeeld om een tweede seizoen dat vanaf 13 telt terug te zetten naar 1).
- **Bestanden identificeren met AniDB ED2K**: bepaalt serie en aflevering aan de hand van de bestandshash bij AniDB — werkt hoe verminkt de bestandsnaam ook is. De schakelaar staat standaard aan, maar werkt pas als je AniDB-gebruikersnaam, wachtwoord en **AniDB UDP API-sleutel** (zelf in te stellen in je AniDB-profiel → Instellingen → Account) zijn ingevuld. Alleen bestandsgrootte en hash worden verzonden, de UDP-login is end-to-end versleuteld en de sleutel zelf verlaat je apparaat nooit. “AniDB-login testen” controleert de instelling.
- **TMDB API-sleutel**: er is er een ingebouwd; voer alleen je eigen sleutel in als het scrapen niet meer werkt of je je eigen quotum wilt gebruiken.
- **Schrijfbeleid voor NFO en afbeeldingen**: gescrapete gegevens kunnen als `.nfo`-bestanden en `poster.jpg` naast de video's worden weggeschreven — Jellyfin / Kodi lezen hetzelfde formaat. Standaard “Alleen wanneer ontbrekend”; bestanden van derden en door jou bewerkte bestanden zijn beschermd en worden nooit overschreven.
- **Vergrendelde velden**: vergrendel titel, omslag en andere velden in de details van het werk, zodat een nieuwe scrape je waarden behoudt.
- **Alle scrapegegevens wissen**: wist details, koppelingen en de door Fushi gegenereerde NFO's / omslagen; videobestanden, kijkvoortgang en ondertitels blijven staan.

## Boeken, manga, games

- **Boeken / manga**: **Omslag online koppelen** in het bewerkvenster: kies een bron en zoek op titel / auteur (openBD heeft een ISBN nodig), en gebruik dan “Gebruiken” bij het juiste resultaat; bij manga biedt MangaBaka ook omslagen per deel.
- **Games**: **Metadata ophalen** in het kaartmenu doorzoekt VNDB / Bangumi / DLsite meteen bij het openen met de huidige naam; het zoekveld accepteert ook een bron-ID (zoals een DLsite RJ-nummer) om het exacte item vast te leggen, en games waarvan de mapnaam een RJ-nummer bevat, worden direct met dat nummer opgehaald. Kandidaten tonen omslagen, en “Gebruiken” schrijft omslag en samenvatting samen weg.
- **Bibliotheekcurator** (sinds 3.4.0): “Nu de hele bibliotheek ordenen” vult ontbrekende metadata en omslagen aan, ruimt collecties op en koppelt hetzelfde werk over media heen, en verzamelt onzekere treffers in één lijst met openstaande items. Sommige stappen gebruiken de provider die je onder “Instellingen › AI” hebt toegewezen en sturen daar titels, auteurs, jaren en dergelijke naartoe; zonder AI worden alleen de stappen zonder AI uitgevoerd.
- **Alles scrapen** in het bibliotheekmenu draait in bulk: video's worden gescoord op titel, jaar en meer; boeken en games vereisen een unieke, exacte titeltreffer om automatisch te worden toegepast; de rest gaat naar bevestiging.

## Met koppeling

Als een telefoon video's op afstand van een pc-host afspeelt, zijn de gescrapete gegevens van de host leidend en worden ze automatisch met de telefoon gesynchroniseerd; voor een serie die nog niet is gescrapet kan de telefoon **Scrapen op host** of **Lokaal scrapen en terugschrijven naar de host** kiezen. Zie [Fushi Interconnect](/faq/interconnect.nl).

## Veelvoorkomende situaties

- **Verkeerde serie herkend**: kies handmatig onder “Wacht op bevestiging” of scrape opnieuw; voeg bij een bestandsnaam die steeds mislukt een identificatieregel toe.
- **Eén serie opgesplitst in meerdere**: meestal een inconsistente seizoen- / afleveringsnotatie in de bestandsnamen (hier `S02E01`, daar `- 13`) — maak ze uniform of gebruik de afleveringsverschuivingsregel; zet losse afleveringen vast met “Vastzetten op seizoen/aflevering…”.
- **Poster in de verkeerde taal**: wijzig de “Metadatataal” van de bron.
- **Zoeken mislukt / snelheidslimiet**: AniDB en MAL (via Jikan) hebben allebei een snelheidslimiet, en AniDB blokkeert clients die te vaak vragen tijdelijk, dus het is normaal dat bulkscrapen wat traag gaat; kan er voorlopig geen verbinding worden gemaakt, probeer het dan iets later opnieuw.
- **Scrapen versus “Bangumi-synchronisatie”**: scrapen haalt gegevens binnen; Bangumi-synchronisatie stuurt je kijk- / leesvoortgang naar je Bangumi-account.
