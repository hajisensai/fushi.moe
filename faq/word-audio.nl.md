---
title: "Hoe installeer ik woordaudio in Fushi? Hoe hoor ik het bij het opzoeken en zet ik het op mijn kaarten?"
description: "De uitspraak van woorden komt uit audiobronnen: de lokale uitspraakbibliotheek in het aanbevolen pakket (Japans + Engels), een audiodatabase in hetzelfde formaat als de Local Audio Server van Yomitan, een eigen online link, of de bibliotheek van je computer via Fushi Interconnect. Als alles is ingesteld, tik je op de luidspreker in de opzoekpopup om te luisteren, en gemaakte kaarten (Fushi-herhaling of Anki) krijgen het woordaudio automatisch."
category: "Opzoeken & woordenboeken"
order: 123
date: 2026-11-30
lang: nl
---

Elk item in de opzoekpopup heeft een **luidspreker** ernaast: tik erop om de standaarduitspraak van het woord te horen. Voor Japans is dit erg belangrijk: hoe een kanji-woord wordt gelezen, de toonhoogte, lange klinkers en dubbele medeklinkers zijn met alleen kana makkelijk fout in te schatten en na één keer luisteren duidelijk. Als je een kaart maakt, komt die clip ook op de kaart, zodat je hem kunt horen tijdens het herhalen in de Fushi-herhaling (of in Anki).

De luidspreker maakt zelf geen geluid; hij zoekt audio in je **audiobronnen**. Deze pagina legt uit welke soorten er zijn, hoe je ze installeert en hoe je ze gebruikt.

Eerst twee aparte dingen: **woordaudio** is op woordenboekniveau, "hoe dit woord wordt uitgesproken", één korte clip per woord; **zinsaudio** is de originele regel uit de anime of het luisterboek dat je volgt, uit het medium zelf geknipt. Deze pagina gaat alleen over het eerste. Zinsaudio hoeft niet te worden ingesteld: Fushi knipt het uit wat er speelt als je de kaart maakt.

## De makkelijke manier: de lokale bibliotheek in het aanbevolen pakket

Nadat je het [aanbevolen pakket](/faq/pack.nl) in de installatiewizard hebt geïnstalleerd, heb je een **lokale uitspraakaudiobibliotheek** voor Japans en Engels. Die staat op je apparaat, dus opzoeken gebruikt geen netwerk en wacht nergens op: tik op de luidspreker en het speelt af. Als je alleen Japans of Engels leert, is het pakket genoeg.

Als je een andere taal leert, of het pakket (het is groot) niet wilt, lees dan verder om het zelf in te stellen.

## Soorten audiobronnen

Alles staat onder **Instellingen → Opzoeken → Uitspraak & feedback → Audiobronnen beheren** (het "Uitspraakaudio instellen" van de installatiewizard opent hetzelfde dialoogvenster). Je kunt meerdere bronnen toevoegen; ze worden in de volgorde van de lijst geprobeerd:

| Bron | Wat het is | Geschikt voor |
|---|---|---|
| **Lokale audio** | Een audiodatabasebestand op dit apparaat | Offline, snel, vaak opzoeken |
| **Externe audio** | Een http(s)-linksjabloon dat een audiobestand teruggeeft | Een bestaande online uitspraakdienst |
| **Fushi Interconnect** | De uitspraakbibliotheek op een ander gekoppeld apparaat (meestal je computer) | Telefoons waarop je geen groot bestand wilt |

### Lokale audiodatabase

Tik op "**Lokale audiodatabase toevoegen**" en kies een audiodatabasebestand. Het formaat is **hetzelfde** als dat van de Local Audio Server van Yomitan: als je die gegevens (opnames van NHK, woordenboeken, jpod, forvo en andere) al voor Yomitan hebt gedownload, kies dan gewoon het databasebestand (`entries.db`; de Android-versie gebruikt vaak `android.db`) en het werkt zonder omzetting.

De bestandskiezer heeft de optie "**Origineel bestand refereren (niet kopiëren)**": de database blijft waar hij staat en wordt gelezen vanaf het oorspronkelijke pad; de bron werkt niet meer als het bestand wordt verplaatst of verwijderd. Deze databases zijn vaak enkele GB groot, dus refereren bespaart je een tweede kopie. Als Android Fushi alleen een tijdelijke kopie geeft (zonder echt pad), zie je "Het geselecteerde bestand is een tijdelijke kopie. In plaats daarvan wordt een permanente kopie geïmporteerd." – kopiëren is dan de enige optie.

Een database bevat meestal meerdere opnamebronnen (verschillende woordenboeken, verschillende sprekers). Gebruik na het toevoegen "**Bronnen bewerken**" bij die bron om aan te vinken welke subbronnen worden gebruikt en stel de "**Bronprioriteit**" in – zet bijvoorbeeld NHK vóór forvo zodat de standaardlezing van de omroeper voorrang krijgt.

Als je ooit "Audiodatabase niet beschikbaar. Selecteer het originele DB-bestand opnieuw." ziet, heb je hoogstwaarschijnlijk een gerefereerd bestand verplaatst of verwijderd; gebruik "Audiodatabase opnieuw selecteren" om er weer naar te wijzen – je instellingen voor subbronnen blijven behouden.

### Externe audio (eigen link)

Voer een http(s)-adres in met `{term}` (trefwoord) en `{reading}` als plaatshouders; ze worden bij het opzoeken vervangen door het huidige woord. De link moet http(s) zijn en een term- of reading-plaatshouder bevatten, anders kan hij niet worden opgeslagen. De link mag het audiobestand zelf teruggeven of een JSON-lijst met audiobronnen in Yomitan-stijl (zoals de lokale audioserver van Yomitan teruggeeft); beide werken.

Links die naar dit apparaat wijzen (`127.0.0.1`, `localhost` enzovoort) geven een waarschuwing: wijs ze opnieuw als je van machine wisselt. Je zou zo bijvoorbeeld een zelf draaiende Yomitan Local Audio Server kunnen aansluiten – maar omdat Fushi die database rechtstreeks kan lezen, is "Lokale audio" hierboven eenvoudiger.

### Fushi Interconnect

Wil je geen enkele GB's audio op je telefoon? Zodra je computer een [Fushi Interconnect](/faq/interconnect.nl)-host draait en de telefoon is gekoppeld, voeg je op de telefoon een bron "**Fushi Interconnect**" toe en haalt het opzoeken audio uit de bibliotheek van de computer. Zolang de computer uit staat, kan die bron niet antwoorden; zet er daarom een externe bron achter als terugval.

## Luisteren tijdens het opzoeken

- **Op de luidspreker tikken**: speelt de standaardbron af – de eerste bron in je lijst die het woord heeft.
- **Luidspreker lang indrukken (aanraking) / rechtsklikken (desktop)**: opent een menu "Audiobron kiezen" met elke opname die elke ingeschakelde bron voor dit woord vond (bronnaam + spreker / variant); tik op een opname om hem af te spelen. Met toetsenbordfocus op de luidspreker openen ook Shift+F10 of de menutoets het. De keuze geldt **alleen voor die weergave**.
- **Sneltoets**: "Woordaudio afspelen" in de groep "Woordenboekpopup" werkt zolang de aanwijzer boven de popup staat; wijs hem opnieuw toe in Instellingen → Algemeen → Toetsenbord en gamepad → Sneltoetsen.
- **Woord automatisch voorlezen bij opzoeken** (Instellingen → Opzoeken → Uitspraak & feedback, standaard aan): speelt de audio van de eerste bron af zodra de popup opent. Zet het uit als het te rumoerig is.
- **Volume opzoekaudio**: een schuifregelaar in dezelfde groep die alleen het volume van woordaudio instelt, los van video's en luisterboeken.

Als er niets wordt gevonden, verschijnt naast de luidspreker "Geen audio beschikbaar". Dat is geen storing: de database bevat het woord niet, of het trefwoord / de lezing komt niet overeen (vaak bij eigennamen, nieuwe woorden en ongebruikelijke lezingen).

### Spraaksynthese als laatste redmiddel

Als noch lokale noch online audio het woord heeft, valt Fushi terug op spraaksynthese (TTS) om de uitspraak te genereren, en kaarten gebruiken die ook. Standaard wordt de **Systeemstem** gebruikt (de ingebouwde spraakengine van elk platform); in de groep "Uitspraakterugval" onder **Instellingen → Modellen → Spraaksynthese (TTS)** kun je een andere stem kiezen die je bij "Voorleesstemmen" hebt ingesteld, of "Geen TTS gebruiken", en een aparte "Snelheid van reservestem" instellen. Bij een online stem wordt de tekst van het item naar die dienst gestuurd. Gesynthetiseerde uitspraak haalt het niet bij echte opnames – vooral de toonhoogteaccent kan afwijken – beschouw het dus alleen als terugval.

## Hoe woordaudio op kaarten komt

Als je met de plus maakt, komt het woordaudio automatisch op de kaart. De standaard [Fushi-herhaling](/faq/srs.nl) gebruikt het kant-en-klare notitietype "Fushi Card": de audio gaat er rechtstreeks in en wordt opgeslagen in de herhalingsbibliotheek, er valt niets in te stellen.

### Als je liever Anki blijft gebruiken

Het woordaudio vult het veld dat aan `{audio}` is gekoppeld, en het audiobestand wordt opgeslagen in de mediacollectie van Anki – de kaart speelt het ook buiten Fushi af.

- Bij het **Lapis-deck** dat Fushi met één tik aanmaakt, is `ExpressionAudio` al aan `{audio}` gekoppeld; er valt niets in te stellen.
- Bij je eigen notitietype koppel je het audioveld aan `{audio}` in **Instellingen → Kaart aanmaken → Veldtoewijzingen**.
- Het maken gebruikt de **standaardbron** (dezelfde clip die de luidspreker afspeelt), niet een die je tijdelijk in het menu van lang indrukken koos. Om kaarten altijd een bepaalde opnamebron te laten gebruiken, zet je die bovenaan in "Audiobronnen beheren" / "Bronnen bewerken".
- De kaart krijgt ook **zinsaudio** (`{sentence-audio}`, de originele regel) – verwar de twee niet.

Of woordaudio op de voorkant van de kaart hoort, is een kwestie van leermethode; wij raden aan het niet op de voorkant te zetten en op de achterkant te luisteren – de redenen staan in [Wat moet ik in Anki instellen na het verbinden?](/faq/anki-basics.nl) (dezelfde redenering geldt voor de Fushi-herhaling).

## Platforms en veelvoorkomende problemen

- **Te weinig opslag op de telefoon**: gebruik "Origineel bestand refereren" om kopiëren te voorkomen, of gebruik gewoon een "Fushi Interconnect"-bron en laat de telefoon de computer vragen.
- **Een grote database kiezen op Android is traag / mislukt**: zorg dat je het databasebestand zelf hebt gekozen, geen archief; met "Origineel bestand refereren (niet kopiëren)" aangevinkt en een echt bestandspad beschikbaar maakt Fushi geen nieuwe kopie van meerdere GB.
- **Dit bestand is geen bruikbare audiodatabase**: verkeerd bestand (geen Local Audio Server-database, of er zit geen audio in).
- **Externe bron time-out / host niet te vinden**: de link klopt niet, de dienst draait niet of het netwerk bereikt hem niet; verwijder externe bronnen die je niet gebruikt zodat het opzoeken er niet op wacht.
- **Slechts enkele woorden hebben audio**: geen enkele bibliotheek dekt elk woord. Een extra bron (een andere database of een online bron) vult wat gaten, maar jaag niet op 100%.
- Toonhoogteaccent en audio werken het best samen; zie [Hoe toon ik het Japanse toonhoogteaccent](/faq/pitch-accent.nl). De andere knoppen van de popup staan in [Hoe werkt de opzoekpopup?](/faq/lookup-popup.nl)
