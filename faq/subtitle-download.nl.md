---
title: "Waar vind ik Japanse ondertitels voor anime? Kan Fushi ondertitels zoeken en downloaden?"
description: "Ja. Tik in het ondertitelmenu van de speler op „Ondertitels online zoeken” en Fushi doorzoekt Jimaku, OpenSubtitles, SubDL en de AJATT-ondertitelbibliotheek tegelijk, koppelt bestanden aan afleveringen en kan een heel seizoen in één keer downloaden; gedownloade ondertitels worden automatisch uitgelijnd op het ingebedde ondertitelspoor van de video, klaar om woorden op te zoeken en kaarten te maken voor de Fushi-herhaling of Anki."
category: "Video"
order: 84
date: 2026-11-30
lang: nl
---

Wie Japans leert met anime, heeft eerst ondertitels nodig: alleen met Japanse ondertitels kun je woorden aantikken om ze op te zoeken en regel voor regel kaarten maken. Ruwe video's bevatten meestal geen Japanse ondertitels, dus je hebt een aparte externe ondertitel nodig. Fushi bouwt de hele keten – zoeken → downloaden → aan afleveringen koppelen → timing uitlijnen – in de speler in, zodat je zelf geen websites hoeft af te struinen, bestanden te downloaden, uit te pakken en te hernoemen.

Dit artikel behandelt hoe het werkt, welke bronnen er zijn en wat elke bron nodig heeft, en wat je kunt doen als de timing van een download niet klopt. Als er nergens Japanse ondertitels zijn, kun je als laatste redmiddel [er een genereren met spraakherkenning](/faq/asr-subtitles.nl).

## Stel eerst de ondertitelbronnen in

Ondertitelbronnen configureer je op één plek: **Instellingen → Onlinediensten → Ondertitelbronnen**. Er zijn er vier:

| Bron | Geschikt voor | Wat is nodig |
|---|---|---|
| **Jimaku** | Japanse ondertitels voor anime en Japanse live-action – de eerste keuze voor leerders | Een gratis API-sleutel: registreer of log in bij Jimaku, genereer er een op de accountpagina (jimaku.cc/account) en plak hem in |
| **OpenSubtitles** | Meertalige ondertitels voor films en series | Een API-sleutel zit in de app ingebouwd, dus het werkt meteen; optioneel log je in met je eigen account voor je persoonlijke downloadquotum, of voer je een eigen sleutel in; gewenste talen kun je opgeven als codes gescheiden door komma's, bijv. `ja,en` |
| **SubDL** | Engelse en meertalige ondertitels voor films en series, gekoppeld via IMDb-/TMDB-id | Een gratis API-sleutel (subdl.com/panel/api); downloads gebruiken een anoniem dagquotum per IP |
| **AJATT** | Een gratis Japanse ondertitelbibliotheek (een kitsunekko-mirror) | Niets – staat standaard aan; de ondertitelbestanden worden van GitHub gedownload |

Elke bron heeft een eigen schakelaar; als die uit staat, wordt de bron niet doorzocht, ook niet als er een sleutel is ingevuld. Daarnaast heb je onder **Instellingen → Video → Ondertitels → Ophalen en uitlijnen** de optie „**Taal voor ondertitels zoeken**”: standaard volgt die de taal van de video zelf (audiospoor / opgehaalde metadata); kies een taal om die altijd voorrang te geven – zet hem op Japans als je dat leert, dan staan Japanse resultaten bovenaan.

API-gegevens worden nooit met back-ups geëxporteerd; als je [Fushi-koppeling](/faq/interconnect.nl) gebruikt, kunnen ze met gekoppelde apparaten worden gesynchroniseerd, zodat je ze op het andere apparaat niet opnieuw hoeft in te voeren.

## Ondertitels voor één aflevering zoeken in de speler

1. Open de aflevering, ga in het **ondertitel**menu van de speler naar **Ondertitels online zoeken** om de schermvullende ondertitelzoekpagina te openen, en kies het bereik **Deze aflevering**.
2. De serienaam en aflevering worden vooraf ingevuld op basis van de titel en opgehaalde metadata; corrigeer ze indien nodig: zet de naam van het werk bij **Serienaam** (probeer Japans, Engels of romaji) en laat **Aflevering (optioneel)** leeg om alle afleveringen te tonen.
3. Jimaku bevestigt eerst de **Serie** bij AniList, zodat verschillende seizoenen met dezelfde naam niet door elkaar raken; als dat niet lukt, waarschuwt het dat de resultaten rechtstreeks op titel zijn gezocht en andere seizoenen van de serie kunnen bevatten.
4. Tik op **Ondertitels zoeken**, kies hieronder een bronvermelding en kies daarna een bestand uit de resultaten om te downloaden. Resultaten kun je filteren op **Taal** en type, en met een trefwoord in **Resultaten filteren (bijv. WEBRip, BD)** filter je op versie.
5. Als de download klaar is, wordt de ondertitel aan de aflevering gekoppeld en geselecteerd; de externe ondertitel verschijnt in de lijst met ondertitelsporen en je kunt woorden aantikken om ze op te zoeken.

Tip: ondertitelsites hebben vaak zowel een **BD**- als een **WEB**-timing voor dezelfde serie; kies je degene die bij de versie van je video past, dan scheelt dat het grootste deel van het uitlijnwerk ([zo lees je release-namen](/faq/release-names.nl)). **Seizoenspakketten** van fansubgroepen werken ook: Fushi haalt deze aflevering op afleveringsnummer uit het pakket. ZIP-pakketten worden direct uitgepakt; RAR-/7z-pakketten kunnen nog niet worden uitgepakt – download ze van de site, pak ze handmatig uit en koppel het bestand met **Ondertitelbestand importeren…**.

## Een heel seizoen in één keer downloaden

Als je een hele serie kijkt, hoef je niet aflevering voor aflevering te zoeken. Zet op de ondertitelzoekpagina het bereik op **Gehele collectie** (het rechtsklikmenu van een collectie in de bibliotheek en de detailpagina van de collectie hebben ook een item **Ondertitels ophalen voor collectie**):

- Koppel de serie en kies een ondertitelbron; Fushi koppelt elke aflevering aan een ondertitelbestand op basis van het afleveringsnummer in de bestandsnaam en splitst ondertitels uit seizoenspakketten automatisch;
- Tik op **Alles downloaden** om elke aflevering te downloaden en te koppelen; als het klaar is, meldt het hoeveel er zijn opgehaald;
- Met de **Ondertitelinstellingen van de collectie** stel je alleen voor dit werk een **Standaard ondertiteltaal** in (leeg = de taal van de video zelf volgen) en een **voorkeursversie** – batchdownloads kiezen eerst die versie, zodat het hele seizoen dezelfde timing deelt in plaats van de ene aflevering BD en de volgende WEB.

## Geen zin om zelf te zoeken: automatische ondertitels

Twee automatische routes, beide alleen actief zodra een ondertitelbron is ingesteld:

- **Ondertitels bij anime-downloads**: als je met Fushi [anime downloadt](/faq/anime-download.nl) en ervoor kiest ondertitels mee te nemen, worden na de download Japanse ondertitels van Jimaku gezocht en aflevering voor aflevering gekoppeld.
- **Ondertitels automatisch ophalen na scrapen**: met „Automatisch ondertitels ophalen na scrapen” aan onder **Instellingen → Video → Ondertitels → Ophalen en uitlijnen** krijgen video's die na het [scrapen](/faq/scraping.nl) nog geen ondertitel hebben automatisch een ondertitel uit je ingestelde online ondertitelbronnen. Een bestaande ondertitel wordt **nooit overschreven**.

## Gedownloade ondertitel loopt niet synchroon: uitlijnen op het ingebedde spoor

Een externe ondertitel is niet gemaakt voor precies jouw videobestand, dus een paar seconden te vroeg of te laat komt vaak voor. Veel video's hebben een eigen tekstondertitelspoor (ook een Engels of Chinees) waarvan de regelaanzetten exact met deze video overeenkomen, en Fushi gebruikt dat als referentie:

- **Automatisch**: **Gedownloade ondertitels automatisch uitlijnen** onder **Ophalen en uitlijnen** (standaard aan) lijnt gedownloade ondertitels uit op het ondertitelspoor van de video zelf – het wijzigt alleen iets als het bewijs sterk is, anders laat het de ondertitel zoals hij is;
- **Handmatig**: open tijdens het afspelen de **Ondertitelwerkbank** via het ondertitelmenu en tik bij de hulpmiddelen op **Uitlijnen op ingebedde ondertitels**. Bij een match wordt een nieuwe, uitgelijnde ondertitel opgeslagen (het origineel blijft ongemoeid); is het resultaat onzeker, dan toont een dialoogvenster de voorgestelde verschuiving en kun je zelf beslissen; bij geen match (verkeerde aflevering, andere montage) meldt het dat en blijft alles zoals het was;
- Als deze ondertitel bij het downloaden automatisch is uitgelijnd, biedt dezelfde knop **Origineel herstellen**, waarmee de oorspronkelijke timing als nieuwe ondertitel wordt hersteld.

Heeft de video geen tekstondertitelspoor als referentie, gebruik dan de synchronisatieschuifregelaar, **Ondertitel automatisch uitlijnen**, **Golfvormuitlijning** of **Opnieuw timen met spraakmodel** om regel voor regel te corrigeren – zie [ondertitels lopen niet synchroon met het beeld](/faq/subtitle-sync.nl).

## Veelvoorkomende situaties

- **Zoeken meldt dat er geen ondertitelbron is ingesteld, of dat alle online ondertitelbronnen uit staan**: ga naar **Instellingen → Onlinediensten → Ondertitelbronnen** en zet er minstens één aan. Om gewoon te proberen hebben AJATT en OpenSubtitles niets nodig.
- **Een bron „heeft de API-sleutel geweigerd”**: de sleutel is onjuist of verlopen; genereer een nieuwe bij die dienst en plak hem opnieuw.
- **„Geen ondertitels gevonden voor aflevering N”**: maak het afleveringsveld leeg om alle resultaten te zien – sommige ondertitelbestanden hebben geen afleveringsnummer en Fushi meldt dan dat er niet-gelabelde bestanden zijn die je kunt proberen; of probeer een andere schrijfwijze van de titel (Japanse oorspronkelijke titel / Engels) of een andere bron.
- **De resultaten horen bij een ander seizoen**: kies het juiste seizoen in het serieveld of voeg het seizoen toe aan de serienaam.
- **Je wilt Chinees / Engels ernaast als referentie**: download er een als secundaire ondertitel – zie [secundaire (tweetalige) ondertitels als brug gebruiken](/faq/secondary-subtitle.nl).
- **Je hebt al een ondertitelbestand lokaal**: een externe ondertitel in dezelfde map met dezelfde naam wordt automatisch opgepikt; voor anders genoemde bestanden gebruik je **Ondertitelbestand importeren…** in het ondertitelmenu. Voor de verschillen tussen ondertitelformaten zie [ondertitelformaten](/faq/subtitle-formats.nl).
- **Ingebrande Chinese ondertitels storen de Japanse**: zet „Ondertitelmasker” aan in de groep „Ingebrande ondertitels” van **Instellingen → Video → Ondertitels** en zet de positionering op **Slim**; het gebruikt OCR op het apparaat om de ingebrande tekst alleen te bedekken zolang er tekst in beeld is.

Heb je Fushi nog niet, haal het dan op via de [downloadpagina](/nl/download).
