---
title: "Hoe stel ik in de lezer van Fushi verticale / horizontale tekst, lettertypen, lettergrootte, regelafstand en furigana in?"
description: "Alle opmaak voor het lezen van Japanse light novels zit in de lezerinstellingen: schakel met één tik tussen verticale en horizontale tekst, importeer je favoriete Mincho- of Gothic-lettertype als lettertype voor de hoofdtekst en pas grootte, regelhoogte, marges en enkele of dubbele pagina's aan met een live voorbeeld; furigana kun je ongewijzigd tonen, met een tik onthullen, dimmen of helemaal verbergen om uitspraken te oefenen."
category: "Boeken"
order: 63
date: 2026-11-30
lang: nl
---

Met dezelfde EPUB maakt een ander lettertype of iets meer regelafstand een groot verschil in hoe vermoeiend het lezen is. Elke opmaakoptie in de lezer van Fushi kun je wijzigen terwijl je leest; de tekst wordt direct opnieuw in de nieuwe stijl gezet, zonder het boek te verlaten. Dit artikel loopt richting → lettertypen → afstanden → furigana → thema's en boekstijlen door, met dezelfde instellingsnamen als de app.

## Waar je het wijzigt

- **Tijdens het lezen**: tik op een lege plek om de besturingsbalken te tonen en tik op **Lezerinstellingen**. Het paneel heeft meerdere pagina's: **Thema & lettertype** (leespapier, lettertype hoofdtekst, lettergrootte, letterdikte, furigana-weergave), **Indeling** (modus, richting, regelhoogte, marges, geavanceerde opties), **Omslaan & gebaren**, **Luisterboek** en **Opzoeken**. Een korte Japanse voorbeeldtekst in het paneel toont je wijzigingen direct als voorbeeld.
- **Buiten een boek**: **Instellingen → Lezen** heeft dezelfde instellingen, in groepen zoals "Modus & oriëntatie", "Pagina's en spreads", "Typografie" en "Marges".

Dit zijn globale lezerinstellingen: één set die voor alle boeken geldt.

## Verticaal of horizontaal

**Lezerinstellingen → Indeling → Veelgebruikt → Schrijfrichting**: "Verticaal" of "Horizontaal". De standaard is verticaal, van rechts naar links gelezen zoals een Japanse bunkobon; schakel over op horizontaal voor horizontale webnovels, Engelse boeken, of als verticale tekst gewoon niets voor je is. Overschakelen kost je je leespositie niet.

Verticale tekst heeft onder **Indeling → Geavanceerd** nog een paar fijne afstellingen (verborgen als je naar horizontaal overschakelt):

- **Tekstoriëntatie**: hoe Latijnse letters en cijfers binnen verticale tekst worden gezet. "Gemengd" (standaard) legt halfbrede letters op hun zij zodat ze langs de regel lopen; "Rechtop" zet elke letter rechtop zodat ze als kanji naar beneden worden gestapeld.
- **Tekenafstand (verticaal)**: schakelt de eigen verticale kerning van het lettertype in, zodat leestekens en kleine kana dichter op elkaar staan.
- **VPAL (vert. alt)**: schakelt de proportionele verticale glyphs van het lettertype in, voor een natuurlijkere kana-afstand. Je ziet alleen verschil als het lettertype deze OpenType-functies echt bevat.

Elk van de drie modi (gepagineerd, scrollen, visual novel) kan met beide richtingen worden gecombineerd; zie [Welke leesmodus moet ik gebruiken?](/faq/reader-modes.nl).

## Lettertype, grootte en dikte

**Lettertype hoofdtekst** opent de app-brede **Lettertypebibliotheek**, waar je het volgende kunt doen:

- **Lettertypebestand importeren**: een TTF-/OTF- of vergelijkbaar lettertypebestand van je apparaat kiezen;
- **Importeren vanaf URL**: het downloadadres van een lettertypebestand plakken;
- **Systeemlettertype toevoegen**: een lettertype gebruiken dat al op je computer is geïnstalleerd;
- **Aanbevolen lettertypen**: een paar gangbare Chinese / Japanse lettertypen, met één tik gedownload.

Voor elk lettertype kun je zijn "Lettertyperol" aanvinken: "Lettertype romantekst", "Lettertype woordenboek", "Video Subtitle Font" enzovoort zijn onafhankelijk van elkaar; sleep lettertypen om hun prioriteit in te stellen, zodat de bovenste het eerst worden gebruikt en latere alleen ontbrekende tekens aanvullen. De standaard is "Standaard (lettertype van boek / systeem)": er wordt niets afgedwongen, de door de EPUB zelf opgegeven lettertypen worden gebruikt, en het systeemlettertype als die er niet zijn.

De lettertypeketen hangt ook af van de **inhoudstaal**: dezelfde kanji heeft in het Japans, vereenvoudigd Chinees en traditioneel Chinees andere standaardvormen, en Fushi kiest lettertypen op basis van de taal van het boek. Geeft de EPUB zijn taal op, dan wordt die automatisch gebruikt; is die onjuist of ontbreekt hij, houd het boek dan ingedrukt in Boeken en kies "Inhoudstaal" om hem met de hand in te stellen. De globale standaard staat onder **Instellingen → Algemeen → Standaard inhoudstaal**.

**Lettergrootte**: 8–128, standaard 22. Op een telefoon is 18–24 meestal prettig; tablets en computers kunnen groter. **Letterdikte**: 100–900, standaard 400 (normaal); ga naar 500–600 als het scherm flets oogt of het lettertype te dun is.

## Regelhoogte, alinea's en marges

- **Regelhoogte**: 1–3×, standaard 1,65. Bij verticale tekst is dit de afstand tussen de kolommen; met furigana perst een te kleine regelhoogte de uitspraakaanduidingen samen, dus we raden aan niet onder 1,6 te komen.
- **Alinea-afstand**: extra ruimte tussen alinea's, 0–3 em, standaard 0.
- **Alinea-inspringing**: hoeveel tekens elke alinea inspringt, standaard 0 (de eigen inspringing van het boek wordt gebruikt).
- **Tekstuitlijning**: lijnt elke regel uit op beide randen (boven en onder bij verticale tekst).
- **Bovenmarge / ondermarge / linkermarge / rechtermarge**: als percentage van het scherm, standaard 2% links en rechts en 0 boven en onder. Verlaag ze om meer tekst op een telefoon te krijgen, verhoog ze voor meer witruimte op een tablet.
- **Paginaspreiding** (onder **Indeling → Veelgebruikt**): alleen in gepagineerde modus, met "Enkel", "Twee pagina's" en "Automatisch"; de standaard "Automatisch" zet twee pagina's naast elkaar op uitgeklapte vouwbare apparaten en in brede liggende vensters.

## Furigana (ruby-uitspraakaanduidingen)

Hoe de kleine uitspraakaanduidingen boven kanji in Japanse boeken worden getoond, stel je in onder **Lezerinstellingen → Thema & lettertype → Furigana verbergen** (ook onder **Instellingen → Lezen → Modus & oriëntatie**), met vier opties:

- **Uit** (standaard): er wordt niets verborgen, furigana wordt ongewijzigd getoond;
- **Wisselen**: furigana is standaard verborgen maar behoudt zijn ruimte (de regelafstand springt niet); een tik op een woord toont alleen de uitspraak van dat woord, en die tik start geen opzoeking — handig om de uitspraak eerst te raden en dan te controleren;
- **Verborgen**: furigana wordt helemaal niet getoond;
- **Gedimd**: getoond zoals gewoonlijk maar vervaagd zodat het niet met de tekst concurreert; werkt in zowel lichte als donkere thema's.

Er is ook een sneltoets "Furigana aan/uit" (standaard gekoppeld aan het indrukken van de rechterstick, R3, op een gamepad; er is geen standaardtoets op het toetsenbord, maar je kunt er een koppelen — zie [Sneltoetsen en gamepad](/faq/shortcuts-gamepad.nl)): bij "Wisselen" toont / verbergt ze alle uitspraakaanduidingen op de pagina in één keer, bij "Gedimd" herstelt ze tijdelijk de volle helderheid; bij "Uit" en "Verborgen" heeft ze geen effect. Opzoeken hangt niet van furigana af — ook met verborgen uitspraakaanduidingen geeft een tik op een woord je de uitspraak.

## Thema's, boekstijlen en illustraties

- **Leespapier**: de pagina **Thema & lettertype** (of **Instellingen → Uiterlijk**) heeft twee rijen, "Licht leespapier" en "Donker leespapier", beide standaard op "Thema volgen", wat de kleuren overneemt van het huidige lichte of donkere thema van de app. Je kunt ook met de hand kiezen — Ecru, Waterblauw of Eye Care in de lichte modus, Grijs, Donker of Zwart in de donkere modus (Zwart bespaart meer stroom op OLED-schermen). Wanneer de app tussen licht en donker wisselt, wisselt de lezer naar het bijpassende papier.
- **Boekstijlen prioriteit geven**: standaard aan, en respecteert de eigen CSS van de EPUB (kopstijlen, bijzondere opmaak). Wanneer de stijlen van het boek botsen met je instellingen (bijvoorbeeld een vastgelegde lettergrootte in het boek), zet je het uit zodat jouw instellingen winnen. Nog niet tevreden? Houd het boek ingedrukt in Boeken en kies "Boek-CSS bewerken" om het stylesheet van dat boek rechtstreeks te bewerken; als je iets kapotmaakt, herstelt "Alles herstellen" het.
- **Afbeeldingen vervagen (spoilerbescherming)**: illustraties worden vervaagd getoond tot je tikt om ze te onthullen, zodat kleurenplaten niets verklappen terwijl je bladert.
- **Illustratiepagina's in tekst samenvoegen**: standaard aan; losse hoofdstukken die alleen één afbeelding bevatten, worden samengevoegd met de aangrenzende tekst en doorlopend getoond in plaats van een eigen pagina in te nemen.

## Veelvoorkomende situaties

- **Lettertype gewijzigd maar er gebeurt niets**: controleer eerst of "Boekstijlen prioriteit geven" aan staat en of de CSS van het boek een lettertype vastlegt; controleer dan of het lettertype in de lettertypebibliotheek is aangevinkt als "Lettertype romantekst" en dicht bij de bovenkant staat.
- **Cijfers in verticale tekst liggen op hun zij en zien er raar uit**: zet "Tekstoriëntatie" op "Rechtop".
- **Furigana overlapt de vorige regel**: verhoog de regelhoogte.
- **Kanji in Japanse tekst zien eruit als vereenvoudigde Chinese glyphs**: de inhoudstaal van het boek is verkeerd gedetecteerd; houd het boek ingedrukt, kies "Inhoudstaal" en stel hem in op Japans.

Voor de rest van de lezer (tikken om op te zoeken, kaarten maken, voortgang) zie [Hoe lees ik EPUB-light novels in Fushi?](/faq/epub-reader.nl); heb je Fushi nog niet? Ga naar de [downloadpagina](/nl/download).
