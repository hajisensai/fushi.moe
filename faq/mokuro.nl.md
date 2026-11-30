---
title: "Wat is mokuro, en hoe leest Fushi manga in het .mokuro-formaat?"
description: "mokuro is een open-source OCR-tool voor Japanse manga die .mokuro-bestanden maakt met de tekstvakken en hun tekst. Fushi importeert .mokuro plus paginabeelden direct voor opzoeken met een tik en kaarten maken in Anki, en slaat de resultaten van de eigen manga-OCR op in hetzelfde formaat; op desktop kan het je geïnstalleerde mokuro aanroepen, en buiten iOS biedt een ingebouwde Mokuro-catalogus delen die al met OCR geleverd worden."
category: "Manga"
order: 72
date: 2026-10-12
lang: nl
---

Als je in een community voor Japans leren ooit hebt gezocht naar "hoe zoek ik woorden op in manga", dan heb je vast van mokuro gehoord. Dit artikel legt uit wat het is, wat een `.mokuro`-bestand bevat en welke drie mokuro-gerelateerde dingen er in Fushi zijn: bestaande `.mokuro`-bestanden importeren, je eigen mokuro-opdrachtregelprogramma aanroepen en de ingebouwde Mokuro-catalogus doorbladeren.

## Wat is mokuro?

[mokuro](https://github.com/kha-white/mokuro) is een open-source opdrachtregelprogramma: je geeft het een map met paginabeelden van manga, en het detecteert op je computer pagina voor pagina de tekstballonnen, herkent het Japans daarin en schrijft de resultaten weg. Open ze in de bijbehorende reader in een browser, en je kunt tekst op de mangapagina's selecteren en opzoeken met een browserwoordenboek zoals Yomitan.

Het haalt de drempel "manga is gewoon plaatjes, je kunt de tekst niet selecteren" weg. De prijs is dat je een Python-omgeving en modellen op een computer moet installeren, de herkenning over elk heel deel moet laten lopen, en dat herkenning, opzoeken en kaarten maken over aparte hulpmiddelen verspreid zijn.

Nieuwere versies van mokuro (vanaf v0.2) schrijven de resultaten van een deel weg in één `.mokuro`-bestand, dat in wezen JSON is: de grootte van elke pagina, de positie van elk tekstvak, of het verticaal is, en de tekst van elke regel in het vak. De paginabeelden zelf zitten er niet in: ze staan meestal in een map met dezelfde naam als het `.mokuro`-bestand, en pas samen vormen de twee een compleet deel.

## Hoe leest Fushi .mokuro?

De mangareader van Fushi gebruikt intern het dataformaat van mokuro: of de tekst nu door mokuro of door Fushi's eigen manga-OCR is herkend, de resultaten komen in dezelfde structuur terecht, en de reader gebruikt die om een onzichtbare tekstlaag over de pagina te leggen: **tik op de tekst om op te zoeken**, tik op de plus om een kaart te maken (de kaart bevat de hele zin uit die ballon en het paginabeeld; zie [Lokale manga importeren](/faq/manga-local.nl)).

Een bestaand mokuro-deel importeren: onderste balk **Manga** → **Importeren** → **Manga importeren**, en dan een van deze mogelijkheden:

- **Het `.mokuro`-bestand kiezen**: Fushi zoekt de paginabeelden ernaast met de paden die in de `.mokuro` staan.
- **De map kiezen die de `.mokuro` en de bijbehorende map met paginabeelden bevat**: als de map precies één `.mokuro` bevat, wordt die geïmporteerd als dat deel met zijn OCR; hij wordt niet aangezien voor een gewone afbeeldingenmap, waardoor de tekst verloren zou gaan.
- **Een map met meerdere delen kiezen**: als die direct meerdere `.mokuro`-bestanden bevat, wordt hij in bulk geïmporteerd, één boek per deel, elk met eigen OCR.
- **CBZ / ZIP plus een `.mokuro` met dezelfde naam**: een `book.cbz` met een `book.mokuro` ernaast wordt ook herkend.

**Een opmerking voor iOS**: als je op iOS één enkel `.mokuro`-bestand kiest, kunnen de paginabeelden ernaast niet worden meegenomen (het systeem geeft alleen toegang tot dat ene bestand). Kies de hele map van het deel (de .mokuro en de map met paginabeelden), of verpak het deel in een .zip / .cbz en importeer die.

Als de paginabeelden niet kloppen, importeert Fushi niet stilzwijgend een deel zonder tekst of met ontbrekende pagina's; het meldt precies welke pagina geen beeld heeft, zodat je de mapstructuur kunt controleren. Als je na het importeren de herkenning op zo'n deel start, herinnert de OCR-wizard je eraan dat elke pagina al OCR-gegevens heeft en dat opnieuw uitvoeren niet nodig is (opnieuw uitvoeren overschrijft de bestaande gegevens).

## Je hebt mokuro niet nodig voor de tekst: Fushi's ingebouwde manga-OCR

Veel mensen denken dat manga eerst met mokuro verwerkt moet worden voordat Fushi ze kan lezen. Dat hoeft niet. Fushi heeft zijn eigen **manga-OCR**: download een lokaal model onder **Instellingen → Manga-OCR**, en elke geïmporteerde CBZ / ZIP / PDF / afbeeldingenmap kan direct in de reader herkend worden, met resultaten die in het mokuro-formaat worden opgeslagen, zodat er de volgende keer niets opnieuw hoeft te lopen. De herkenning draait op het apparaat, het standaard lokale model werkt op alle vijf de platforms, en als een telefoon te traag is, kun je de herkenning overdragen aan een gekoppelde Fushi Interconnect-server (zie [Fushi Interconnect](/faq/interconnect.nl)). De verschillen tussen engines en hoe je ze afstelt, staan in [De manga-OCR herkent de tekst verkeerd – wat kan ik doen?](/faq/manga-ocr-tips.nl).

Binnen Fushi is mokuro dus meer een "optionele externe engine" en een "bron van kant-en-klare gegevens": een mangabibliotheek die je vroeger met mokuro hebt verwerkt, kan ongewijzigd worden overgezet en blijft werken.

Zo kies je tussen de twee:

- **Je leest alleen op een telefoon of tablet**: Fushi's ingebouwde herkenning is genoeg: geen computer nodig, en je hoeft ook niet eerst een heel deel af te maken: "Bij openen" begint met herkennen vanaf de pagina waar je naar kijkt, zodat de tekst verschijnt terwijl je leest.
- **Je hebt al een hele bibliotheek met mokuro verwerkt**: importeer de `.mokuro`-bestanden direct; honderden delen hoeven niet opnieuw herkend te worden.
- **Je geeft de voorkeur aan een bepaalde herkenner**: op desktop kun je wisselen tussen de ingebouwde modellen en extern mokuro om te vergelijken; een deel opnieuw herkennen vervangt de resultaten door die van de nieuwe engine.
- **Je wilt niet steeds opnieuw herkennen**: welke engine je ook gebruikt, de resultaten worden opgeslagen in de eigen gegevens van die manga (in het mokuro-formaat), dus hij opent voortaan met tekst en draait alleen opnieuw als je "OCR voor dit deel opnieuw uitvoeren…" kiest.

## Je geïnstalleerde mokuro aanroepen vanuit Fushi (alleen desktop)

Als je mokuro al op je computer hebt staan en de resultaten bevallen je, kan Fushi het direct aanroepen:

1. Vul onder **Instellingen → Manga-OCR**, in de groep "Externe hulpmiddelen", **Extern mokuro CLI-pad** in; laat het leeg voor automatische detectie (eerst de omgevingsvariabele `FUSHI_MOKURO`, daarna `mokuro` in je PATH).
2. Tik op **Detecteren**: als er "Gedetecteerd: `<version>`" verschijnt, is het gevonden.
3. Zet **Standaard OCR-engine** op **Extern mokuro** ("Roept een mokuro-opdrachtregel aan die je zelf hebt geïnstalleerd. Alleen desktop.").

Als je daarna de OCR-importwizard of "Dit deel herkennen" in de reader gebruikt, voert Fushi mokuro uit over de afbeeldingenmap en importeert het resulterende `.mokuro`. De veelvoorkomende fouten hebben elk een duidelijke melding: mokuro-programma niet gevonden, mokuro leverde lange tijd geen uitvoer en is gestopt, mokuro is met een code ongelijk aan nul afgesloten, mokuro is klaar maar er is geen .mokuro-uitvoer gevonden; controleer dan het pad en of mokuro zelf vanaf de opdrachtregel werkt.

## De ingebouwde Mokuro-catalogus: delen downloaden die al OCR hebben

Onder de mangabronnen vind je een **Ingebouwde Mokuro-catalogus** (standaard de catalogus op mokuro.moe), met door de community voorbereide manga die al met `.mokuro`-OCR-gegevens worden geleverd:

1. **Bladeren → Bronnen** (het tabblad "Bronnen" van de mangabibliotheek werkt hetzelfde), kies "Manga" en open de **Ingebouwde Mokuro-catalogus**.
2. Zoek een titel met "Serie zoeken", vink de gewenste delen aan en tik op **Geselecteerde downloaden**.
3. Elk deel doorloopt drie fasen: de OCR-gegevens downloaden, het archief van het deel downloaden en uitpakken. Grote archieven worden na onderbrekingen hervat en tijdelijke serverstoringen worden automatisch opnieuw geprobeerd. De voortgang staat onder "Manga-catalogusdownloads" in de downloadwachtrij en voltooide delen verschijnen als "Geïmporteerd".

Eenmaal gedownload kun je meteen lezen en tikken, zonder herkenningsstap. Dit item staat in dezelfde lijst als de mangabronnen die door extensies worden geleverd; zet de schakelaar links ervan uit en het verdwijnt uit Bladeren. Het adres van de catalogussite kun je wijzigen onder **Instellingen → Manga** in de groep "Online catalogus" ("Online catalogus-URL"; leeg betekent de standaardsite).

**Platformbeperkingen**: de ingebouwde Mokuro-catalogus geldt als online mangabron, dus **de iOS-versie heeft hem niet vanwege de App Store-regels** (net als Mihon-extensiebronnen); hij is beschikbaar op Android, Windows, macOS en Linux. iOS-gebruikers kunnen op een computer nog steeds `.mokuro`-bestanden plus paginabeelden voorbereiden, als CBZ / ZIP verpakken en op een iPhone / iPad importeren, zie [Wat ontbreekt er in de iOS-versie?](/faq/ios-limits.nl).

Voor meer online mangabronnen, zie [Wat zijn Mihon- / Aniyomi-extensies?](/faq/mihon.nl) en [manga online lezen](/faq/manga-online.nl).
