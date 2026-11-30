---
title: "Hoe importeer ik lokale manga (CBZ / ZIP / PDF / afbeeldingsmappen) in Fushi, zoek ik woorden op en maak ik kaarten?"
description: "Gebruik op de Importeren-pagina van de mangabibliotheek “Manga importeren” of “Map importeren”: CBZ / ZIP / PDF / .mokuro / afbeeldingsmappen worden ondersteund, CBR / RAR / CB7 hebben 7-Zip nodig. Na het importeren leest de manga-OCR op je apparaat de tekstballonnen, zodat je op tekst kunt tikken om op te zoeken en kaarten te maken met de zin en de paginaafbeelding (standaard naar de Fushi-herhaling, of naar Anki)."
category: "Manga"
order: 71
date: 2026-11-30
lang: nl
---

Manga is een van de makkelijkste materialen om vol te houden bij het leren van Japans: de plaatjes helpen je de betekenis te raden, de dialogen zijn kort en informeel, en je woordenschat groeit merkbaar al met één deel. Het addertje: mangapagina's zijn afbeeldingen, dus je kunt de tekst niet selecteren. Het antwoord van Fushi is eerst de **manga-OCR** uit te voeren: die herkent de tekst in de ballonnen en legt een onzichtbare tekstlaag over de pagina, waarna je woorden kunt aantikken en kaarten kunt maken net als in een e-boek. Dit artikel gaat over mangabestanden die je al hebt: hoe je ze importeert, laat herkennen en er kaarten uit maakt. Voor manga die je online volgt, zie [Hoe lees ik manga online en laat ik de tekst met OCR herkennen om kaarten te maken?](/faq/manga-online.nl).

Lokaal importeren en lezen werkt op alle platforms, ook iOS (volgens de App Store-regels mist de iOS-versie alleen de online mangabronnen).

## Welke mangaformaten ondersteunt Fushi?

Een “deel” in de mangabibliotheek kan een van de volgende zijn; Fushi beslist op basis van de inhoud van het bestand, niet alleen de extensie:

- **Afbeeldingsmap**: één map met de pagina's van één deel, als JPG / JPEG / PNG / WebP / GIF / BMP.
- **CBZ / ZIP**: paginaafbeeldingen in een archief. `.zip` is ook de extensie van Yomitan-woordenboeken, dus Fushi opent het archief om te controleren of het echt paginaafbeeldingen bevat voordat het als manga wordt geïmporteerd.
- **CBR / RAR / CB7**: hiervoor is 7-Zip nodig om uit te pakken. Het Windows-installatieprogramma levert het mee; op macOS / Linux moet `7z` of `7za` geïnstalleerd en in je PATH aanwezig zijn. Als ze niet importeren op een telefoon, zet ze dan eerst op een computer om naar CBZ of pak ze uit in een afbeeldingsmap.
- **PDF**: gescande manga komt vaak als één PDF; de mangabibliotheek rendert die pagina voor pagina tot paginaafbeeldingen. Let op: dezelfde PDF die je vanuit de boekenplank importeert, wordt een PDF-boek in de PDF-lezer; om hem als manga te lezen, importeer je hem vanuit de mangabibliotheek.
- **EPUB (gescand)**: een EPUB die alleen paginaafbeeldingen bevat, kan ook als manga worden geïmporteerd; een gewone EPUB met echte tekst hoort op de boekenplank, zie [de e-boeklezer](/faq/epub-reader.nl).
- **.mokuro**: het OCR-resultaatbestand dat de tool mokuro maakt. Importeer het samen met de paginaafbeeldingen en de tekst is er al, zonder dat herkenning nodig is; zie [Wat is mokuro?](/faq/mokuro.nl).

Als je per ongeluk een mangaarchief op de boekenplank importeert, toont Fushi “Dit lijkt op manga”; druk op **Importeren als manga** om over te schakelen naar de mangaprocedure. Op Android kun je een CBZ / CBR / CB7 ook vanuit een bestandsbeheerder of een andere app “Openen met” Fushi of naar Fushi “Delen” om hem direct te importeren.

## Hoe importeer je: één deel, een batch of een map die Fushi blijft scannen

Ga naar **Manga** in de onderste balk → het tabblad **Importeren** bovenaan. Er zijn drie knoppen:

1. **Manga importeren**: opent het importdialoogvenster, waar je “Mangabestand kiezen” of “Mangamap kiezen” kunt doen, of bestanden gewoon op het venster kunt slepen (desktop). Voor één deel kun je een titel invullen; laat je die leeg, dan wordt de bestandsnaam gebruikt.
2. **Map importeren**: na het kiezen van een map wordt gevraagd wat ermee moet gebeuren: **Als bibliotheekbron toevoegen** (blijf deze map scannen op nieuwe manga, handig voor een map waaraan je steeds delen toevoegt) of **Eenmalig importeren**.
3. **Netwerk**: voegt een externe SFTP- / FTP- / WebDAV-bibliotheek als bron toe, voor manga op een NAS.

Regel voor batchimport: heeft de gekozen map zelf geen paginaafbeeldingen maar bevat ze direct een reeks bestanden van hele delen (CBZ / ZIP / EPUB / .mokuro enzovoort), dan meldt Fushi dat het N deelbestanden heeft gevonden en importeert het elk als een eigen boek, getiteld naar de bestandsnaam, en rapporteert het hoeveel er slaagden, werden overgeslagen en mislukten. Een map met zowel paginaafbeeldingen als deelbestanden wordt behandeld als een afbeeldingsmap.

## Herkennen tijdens het importeren: de OCR-importwizard

Onderaan het importdialoogvenster staat de knop **OCR importeer manga** die de OCR-wizard opent: kies een afbeeldingsmap, vul eventueel een titel in en kies dan:

- **OCR uitvoeren**: eerst het hele deel herkennen en het dan aan de bibliotheek toevoegen, met de voortgang als “Pagina x / y”;
- **Importeren zonder OCR**: nu toevoegen en later in de lezer herkennen.

De wizard heeft een knop **OCR-instellingen** die direct naar de engine-instellingen springt, zodat een model dat je net hebt gedownload selecteerbaar is als je terugkomt. Staat er in de map al een `.mokuro`-bestand, dan zegt de wizard dat je de gewone import moet gebruiken; de wizard uitvoeren op een boek dat al in de bibliotheek staat heet “Tekst van het deel herkennen”, en hebben alle pagina's al OCR-gegevens, dan meldt hij dat je het niet opnieuw hoeft te doen (opnieuw uitvoeren overschrijft de gegevens).

## Tekst herkennen en tikken om op te zoeken

Lokale herkenning heeft de eerste keer een model nodig: **Instellingen → Manga → Manga-OCR** (dezelfde pagina als **Instellingen → Modellen → OCR**), kies een “Lokaal OCR-model” en druk op **Modellen downloaden**; lukt de download in de app niet, gebruik dan **Lokaal model importeren** om zelf gedownloade bestanden (of een zip daarmee) binnen te halen. Hoe je modellen en engines kiest, staat in [De manga-OCR herkent de tekst verkeerd: wat kan ik doen?](/faq/manga-ocr-tips.nl). De standaard “Standaard OCR-engine” is het lokale model: volledig offline, er wordt niets geüpload; je kunt ook overschakelen naar “OCR van apparaat” of naar Google Lens, dat een netwerkverbinding nodig heeft en paginaafbeeldingen naar Google uploadt (het vraagt je toestemming voordat het herkent). Herkenning van hele delen komt op de achtergrond in een wachtrij; **OCR-taken** in de bovenbalk van de mangaplank toont de voortgang en laat je pauzeren of hervatten.

Herkenning kan op twee manieren worden gestart, onder **Lezerinstellingen → OCR** in de lezer bij “OCR-activering”:

- **Bij openen**: bij het openen van een deel begint op de achtergrond de herkenning van het hele deel vanaf de huidige pagina, met de voortgang rechtsboven;
- **Handmatig**: de werkbalk krijgt een knop **Dit deel herkennen** voor wanneer je dat wilt.

De resultaten worden teruggeschreven naar de mangagegevens (in hetzelfde formaat dat mokuro gebruikt), dus de volgende keer dat je het opent hoeft er niets opnieuw te draaien. Eenmaal herkend:

- **tik op de tekst in een ballon** om het woordenboek te openen, net als in een e-boek;
- houd op desktop **Shift** ingedrukt terwijl je de muis beweegt om bij aanwijzen op te zoeken; met “OCR-tekst opzoeken bij aanwijzen” ingeschakeld heb je Shift niet nodig;
- zet “Herkende tekstgebieden tonen” aan om de omtrek van elk tekstvak te zien, wat helpt om “niet herkend” te onderscheiden van “tik gemist”.

## Kaarten maken: wat staat er op de kaart?

Druk op de plus in de opzoekpopup om een kaart te maken. Daarbij gelden dezelfde instellingen voor het maken van kaarten als bij elk ander mediatype: kaarten gaan standaard naar de [Fushi-herhaling](/faq/srs.nl); wil je liever Anki blijven gebruiken, zet dan **Instellingen → Kaart aanmaken → Bestemming van kaarten** op Anki (is Anki nog niet gekoppeld, lees dan [Hoe koppel ik Anki?](/faq/anki.nl)). Voor een uitleg van het begin af aan, zie [je eerste kaart](/faq/first-card.nl):

- **Zin**: de hele zin, opnieuw opgebouwd uit de OCR-geometrie: de ballon waarop je tikte, niet alleen het losse woord;
- **Afbeelding**: de pagina waarop de aangetikte tekst werkelijk staat. Worden twee pagina's naast elkaar getoond, dan neemt het de pagina waarop de tekst staat, niet zomaar de eerste van de twee;
- woord, lezing, definities en de overige velden komen zoals gewoonlijk uit het woordenboek.

Manga heeft geen audiospoor, dus op de kaart staat meestal geen zinsaudio (behalve bij delen die tot [ingesproken manga](/faq/voiced-manga.nl) zijn gemaakt, waar de regels een stem hebben); de uitspraak van het woord zelf kun je wel gewoon toevoegen, zie [woordaudio](/faq/word-audio.nl).

## Comfortabeler lezen: paneel voor paneel, ballonzoom, opschalen, voorlezen

Herkende delen krijgen in de lezer deze leeshulpen (sinds 3.4.0):

- **Paneel voor paneel lezen**: loop de pagina ballon voor ballon door met de rest gedimd (de sterkte van het dimmen is instelbaar); samen met de **Strook met spraaktekst**, die de herkende regels van de pagina als tekst uitlegt, wordt kleine of handgeschreven tekst makkelijk te lezen en aan te tikken. Met **AI-paneelnavigatie** aan worden gedetecteerde panelen een voor een scherpgesteld voordat de pagina omgaat.
- **Tekstballonnen ter plekke inzoomen**: laat de aanwijzer op een ballon rusten (op desktop, houd Ctrl ingedrukt of wacht, naar keuze) om alleen die ballon te vergroten, zonder de hele pagina te zoomen.
- **AI-opschaling voor pagina's met lage resolutie**: scans met lage resolutie worden op je apparaat opgeschaald, met een snelle lichte modus en een modus voor hoge kwaliteit die een Windows-GPU nodig heeft.
- **Voorlezen**: “Voorlezen” in de werkbalk spreekt de herkende regels een voor een uit met spraaksynthese, met knoppen voor vorige / volgende regel.

## Lezerinstellingen en veelvoorkomende problemen

De lezerinstellingen zijn verdeeld over de pagina's “Modus / Filters / OCR”. Veelgebruikt: **Leesrichting** (kies “Rechts naar links” voor Japanse manga), **Leesmodus** (Dubbele pagina / Webtoon / Verticaal enzovoort), **Spreadverschuiving** (kloppen de paginaparen niet, schakel dan over op “Omslag alleen” of “Koppelen vanaf pagina 1”), **Brede pagina's alleen**, **Randen bijsnijden**, **Brede pagina's splitsen**, plus filters als helderheid, contrast, Kleuren omkeren en Grijstinten. Instellingen kunnen globaal zijn of alleen voor de huidige titel gelden.

- **Geen pagina's na het importeren**: controleer of de afbeeldingen in een van de hierboven genoemde formaten staan; ook het verkeerde niveau kiezen (een bovenliggende map vol submappen) geeft dit: kies de map van het specifieke deel of gebruik batchimport.
- **CBR / RAR importeert niet**: installeer 7-Zip op desktop (Windows heeft het al), zet op telefoons om naar CBZ.
- **Geen paginaafbeeldingen bij het kiezen van een .mokuro op iOS**: een los .mokuro-bestand kiezen op iOS kan de ernaast staande paginaafbeeldingen niet meenemen. Kies de hele deelmap (de .mokuro met de bijbehorende map met paginaafbeeldingen) of pak het deel in een .zip / .cbz en importeer die.
- **Tikken doet niets**: zorg eerst dat de pagina is herkend (“Herkende tekstgebieden tonen” laat kaders zien). Geen kaders betekent dat de pagina niet is herkend of dat de engine niet is ingesteld; staat er dat er geen OCR-engine beschikbaar is, download dan een model of wissel van engine in de manga-OCR-instellingen.

Heb je Fushi nog niet, ga dan naar de [downloadpagina](/nl/download); voor meer manieren om te leren, zie [immersie](/nl/immersion).
