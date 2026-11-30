---
title: "Hoe gebruik ik luisterboeken in Fushi? Hoe synchroniseer ik een Japans luisterboek met de EPUB-tekst en lees ik mee?"
description: "Een luisterboek in Fushi = de boektekst (EPUB / TXT / PDF) + de voorgelezen audio + een ondertitelbestand (SRT / VTT / ASS / LRC enzovoort) dat beide op elkaar afstemt. Met alle drie kun je meelezen: de huidige zin wordt gemarkeerd, tikken op een zin springt in de audio naar die plek, en gemaakte kaarten bevatten de voorlezing van die zin. Geen ondertitels? Genereer ze met transcriptie op het apparaat. Geen boek? Dan volstaan ondertitels + audio."
category: "Boeken"
order: 60
date: 2026-11-30
lang: nl
---

## Wat elk onderdeel doet

Een 'luisterboek' in Fushi bestaat uit drie dingen samen:

| | Wat het is | Wat het doet |
|---|---|---|
| **Boek** | EPUB (of TXT en andere naar tekst om te zetten formaten; sinds 3.4.0 ook pdf's met een tekstlaag) | De tekst: opmaak, furigana, hoofdstukken; het opzoeken van woorden hangt ervan af |
| **Audio** | MP3 / M4B / M4A-voorlezing, één bestand per hoofdstuk of één voor het hele boek | Het geluid |
| **Ondertitels** (uitlijningsbestand) | SRT / VTT / ASS / SSA / LRC — hetzelfde soort bestand als videoondertitels en songteksten | **Koppelt geluid aan tekst**: van seconde X tot seconde Y wordt deze zin voorgelezen |

Boek en audio kennen elkaar niet — het boek is alleen tekst, de audio alleen geluid. De ondertitels vormen de brug: elke regel heeft een tijd en een zin; Fushi vindt die zin in de EPUB en weet dan **op welke seconde van de audio deze zin staat**.

Waar komen ondertitels vandaan? Anders dan bij video hebben luisterboeken er zelden een. Of het pakket dat je kreeg bevat naast de audio al een uitgelijnde SRT (communities delen ze vaak samen), of je genereert er een met de transcriptie van Fushi.

## Luisterboekmodus: tegelijk lezen en luisteren

Als alle drie aanwezig zijn, open je in de lezer het luisterboekpaneel (sneltoets / onderbalk) en 'luister je terwijl je leest':

- de **huidige zin wordt gemarkeerd** tijdens het afspelen en de pagina's slaan vanzelf om;
- **tik op een willekeurige zin** en de audio springt erheen; knoppen voor vorige / volgende zin, sneltoetsen en de volumetoetsen van de telefoon gaan zin voor zin vooruit;
- woorden in de zin **zoek je nog steeds op met een tik en maak je kaarten van met de plus**; de kaart bevat **de audio van die zin**;
- selecteer een passage om een **clipvideo te exporteren** (audio + tekst van die passage, tot 5 minuten);
- als stem en markering steeds naast elkaar liggen (altijd een beetje te vroeg of te laat), stelt **A/V-sync** de totale verschuiving van dit boek bij (stappen van ±50 ms / ±1 s), direct van toepassing op markering, tik-en-spring en kaartclips;
- **Songtekstmodus** (sinds 3.4.0 een eigen modus): de tekst wordt zin voor zin opgemaakt en scrolt mee met de voorlezing, waarbij leespositie en statistieken per zin worden geteld — handig om af en toe naar de huidige regel te kijken terwijl je vooral luistert; zie [het artikel over de leesmodi](/faq/reader-modes.nl);
- ook **pdf-boeken** kunnen een luisterboek krijgen: tijdens het afspelen wordt de huidige zin op de pdf-pagina gemarkeerd, zinnen die over twee pagina's lopen worden op beide getekend, en de pagina's slaan automatisch om;
- met **Blijven afspelen na afsluiten** aan gaat het afspelen op de achtergrond door als je de lezer verlaat; samen met de **zwevende ondertitel** (de huidige zin zweeft boven andere apps, aantikbaar om op te zoeken, in te schakelen in de instellingen onder 'Luisteren') en de mediameldingen werkt het als pure luisterstof.

### Importeren

Het dialoogvenster **Boek importeren** in de bibliotheek (de stap 'Een boek met audio importeren' in de introductie is hetzelfde) neemt alle drie tegelijk aan: **Kies EPUB**, **Kies ondertitelbestanden**, **Kies audiobestanden** / **Kies audiomap** (meervoudige selectie, op volgorde van bestandsnaam aan hoofdstukken gekoppeld). Om audio toe te voegen aan een boek dat al in de bibliotheek staat, **houd je het boek in de kast ingedrukt → Luisterboek importeren** en kies je de audio en het uitlijningsbestand.

- Standaard wordt de audio naar de eigen map van Fushi gekopieerd; vink **Originele bestanden refereren** aan om vanaf het oorspronkelijke pad af te spelen zonder te kopiëren — bespaart ruimte, maar als de bestanden verplaatst worden, werkt het boek niet meer (te herstellen met 'Bestand verplaatsen').
- Direct na het importeren voert Fushi het **matchen** uit: het zoekt waar elke regel in de tekst valt en toont een matchpercentage in het paneel. Boven 80% loopt het soepel; lager, zie hieronder.

### Laag matchpercentage

Het tabblad **Bronnen** van het luisterboekpaneel heeft 'Opnieuw matchen':

- **Zoekvenster**: hoeveel tekens vooruit in de tekst elke regel mag kijken. De standaardwaarden zijn prima als ondertitels en tekst in dezelfde volgorde lopen; als de voorlezing een proloog oversloeg of de ondertitels een stuk missen, maak het groter; te groot en korte ruisregels ('はい', 'ええ') sleuren de cursor uit koers.
- **Similariteitsdrempel**: de minimale gelijkenis voor vage overeenkomsten. Verlaag hem als de voorlezing van de tekst afwijkt (cijfers, kanjivarianten, spreektaalbewerkingen); te laag en er ontstaan verkeerde matches.
- **Automatisch matchen**: probeert meerdere vensters en houdt het venster met het beste trefferpercentage.

'Alle vensters scoorden 0' betekent meestal dat **de ondertitels en het boek niet bij elkaar horen** — een andere uitgave, of een EPUB zonder hoofdstuktekst (gescande afbeeldingen).

## Geen ondertitels: er een transcriberen

Alleen boek en audio, geen uitlijningsbestand? Laat Fushi **naar de audio luisteren en de ondertitels schrijven**. Kies bij het importeren **Gegenereerd door transcriptie op het apparaat** als ondertitelbron, of druk in het paneel op **Ondertitels genereren op apparaat**:

1. Kies de **spraaktaal** (ja voor Japans); de eerste keer **download je een model**: het lichte model draait op telefoons en desktops even goed; het grote model is nauwkeuriger — desktop aanbevolen, een aparte GPU is nog beter. Een GPU wordt automatisch gebruikt, de CPU kan worden afgedwongen; op Mac / iOS kun je ook **Systeemspraak (Apple)** kiezen en het model van Fushi overslaan.
2. **Transcriptie starten**. Een heel boek duurt even — op een desktop-GPU een veelvoud van real-time, op een telefoon mogelijk trager dan real-time. Je kunt **pauzeren**; de voortgang blijft bewaard en als je later dezelfde audiobestanden kiest, gaat het verder.
3. Als het klaar is, matcht **Ondertitels gebruiken** ze meteen met de tekst; **Ondertitelbestand exporteren** bewaart een kopie of deelt die. Bij een luisterboek dat al is ingesteld, kun je de ondertitels die het nu gebruikt ook later nog als bestand exporteren.

De transcriptie draait volledig op het apparaat; er wordt niets geüpload. Met een ingestelde [Fushi Interconnect](/faq/interconnect.nl)-host kan **Uitvoeren op** de host zijn, zodat de pc (of fushi_server op een NAS) het werk voor de telefoon doet.

De getranscribeerde tekst zelf doet er weinig toe — hij dient alleen om zinnen te **lokaliseren**; wat je leest blijft het EPUB-origineel. Een paar herkenningsfouten schaden het matchpercentage niet.

Gedownloade luisterboeken komen vaak alleen als audio. Zet onder **Instellingen → Luisteren** 'Gedownloade luisterboeken automatisch transcriberen' aan en zulke downloads komen in de wachtrij voor transcriptie op het apparaat en worden daarna automatisch aan de bibliotheek toegevoegd (uitgelijnd als er een boektekst is, anders opgebouwd als ondertitelboek; een ontbrekend spraakmodel wordt automatisch gedownload), met de voortgang in de taken onder **Bladeren → Downloads**.

## Geen boek: alleen ondertitels + audio

Andersom — audio en ondertitels maar geen EPUB — kun je ook lezen: selecteer in 'Boek importeren' alleen de ondertitels en audio en geef het een titel, en Fushi **bouwt een boek uit de ondertiteltekst** (opgeslagen onder 'Ondertitelboeken'). Pagineren, markeren, opzoeken en kaarten maken werken allemaal; je mist alleen de originele opmaak en furigana, en typefouten in de ondertitels worden ongewijzigd getoond. Krijg je later de EPUB, dan kun je via het boekmenu het echte boek inwisselen en opnieuw matchen; nieuwe ondertitels pas je toe met 'Opnieuw importeren', waarbij de tekst opnieuw wordt opgebouwd.

## Geen luisterboek: gewoon lezen

Het boek alleen is prima bruikbaar: importeer de EPUB en lees gewoon — opzoeken, kaarten maken en voortgangssynchronisatie werken, alleen het geluid en het volgen van zinnen ontbreken. Voeg later audio en ondertitels toe, of voeg audio toe en transcribeer — je voortgang en de kaarten die je hebt gemaakt blijven behouden.

## Terzijde: batchkoppeling

Als je een map met ondertitel- / tekstbestanden hebt, voeg die dan toe onder **Instellingen → Luisteren → Bibliotheek met luisterboekmateriaal**, met bestanden die op werk-ID zijn genoemd; vanaf dan zoekt Fushi telkens als een luisterboekdownload klaar is daar naar de bijpassende ondertitels en tekst en koppelt ze, zonder dat je elk boek handmatig hoeft te importeren.

## Waar vind je materiaal

Fushi leest **DRM-vrije** EPUB / TXT en gewone audiobestanden. Legale bronnen vallen in drie groepen:

- **Kopen**: bestanden uit de grote e-boek- en luisterboekwinkels (BookWalker, Kindle, honto, Audible…) hebben meestal DRM, die Fushi niet kan openen; zorg er vóór de aankoop voor dat je **DRM-vrije** EPUB- en audiobestanden kunt downloaden — bijvoorbeeld werken op BOOTH of in de eigen winkels van sommige uitgevers.
- **Publiek domein**: [Aozora Bunko](https://www.aozora.gr.jp/) voor de tekst plus [LibriVox](https://librivox.org/) / [Aozora Roudoku](https://aozoraroudoku.jp/) voor de voorlezing — de meeste klassiekers staan er, ideaal om transcriptie en uitlijning mee te oefenen.
- **Zelf maken**: elk boek met elke voorlezing (zelfs een vriend die voorleest) kan via transcriptie worden uitgelijnd.

## Veelvoorkomende situaties

- **'Alleen audio — er is nog een uitlijningsbestand (ondertitels) nodig om als boek te openen'**: de download bracht alleen audio mee; druk op 'Uitlijningsbestand toevoegen' en kies ondertitels, of transcribeer er een.
- **Audiobestand ontbreekt**: in referentiemodus zijn de originele bestanden verplaatst; wijs ze met 'Bestand verplaatsen' opnieuw aan.
- **Markering springt tijdens het afspelen naar een andere alinea**: het matchpercentage is te laag — match opnieuw via het tabblad Bronnen, of de ondertitels en het boek zijn verschillende uitgaven.
- **Luisterboek verwijderen** verwijdert alleen de audio en de uitlijningsondertitels die Fushi heeft gekopieerd; het boek zelf, de leesvoortgang en de originele bestanden die je bij het importeren koos blijven behouden.

Ook van manga kan een ingesproken versie komen — zie [Wat is ingesproken manga?](/faq/voiced-manga.nl).
