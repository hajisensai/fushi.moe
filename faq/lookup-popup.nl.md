---
title: "Hoe werkt het opzoekpopup van Fushi? Aantikken om op te zoeken, opzoeken met hover, opzoeken in het popup, kaarten maken met de plus"
description: "Tik op een woord terwijl je anime kijkt of light novels en manga leest en het opzoekpopup opent: meerdere woordenboeken in jouw volgorde, werkwoorden en bijvoeglijke naamwoorden teruggebracht naar hun woordenboekvorm, woorden in een definitie die je kunt aantikken voor een verdere zoekopdracht, een luidspreker voor woordaudio en een plus die een kaart maakt in Fushi-herhaling (of Anki). Deze pagina loopt langs elke knop en instelling."
category: "Opzoeken & woordenboeken"
order: 120
date: 2026-11-30
lang: nl
---

Elke zoekopdracht in Fushi komt op dezelfde plek uit: het **opzoekpopup**. De reader, videoondertitels, manga-OCR-tekst, de galgame-overlay, de opzoekpagina op het startscherm, globaal opzoeken op de desktop en de browserextensie openen allemaal hetzelfde popup, met dezelfde woordenboekvolgorde, dezelfde indeling en dezelfde plusknop om kaarten te maken. Leer het één keer en je kent het overal.

Heb je nog geen woordenboeken geïnstalleerd, lees dan eerst [Hoe importeer ik woordenboeken?](/faq/dictionaries.nl) of installeer gewoon het [aanbevolen pakket](/faq/pack.nl); een leeg popup betekent bijna altijd dat er nog geen woordenboek is geladen.

## Zo start je een zoekopdracht: tikken, hover, Shift

| Waar | Hoe |
|---|---|
| Readertekst, video- / animeondertitels, manga-OCR-tekst, dialoog-overlay van galgames | Het woord **aantikken** |
| Desktop (Windows / macOS / Linux) met "Opzoeken bij hover" aan | De muis op een teken **laten rusten**, klikken hoeft niet |
| Browserextensie (elke webpagina) | **Houd Shift ingedrukt** en beweeg over het woord; zie [Hoe zoek ik woorden op in de browser?](/faq/browser-lookup.nl) |
| Webpagina's in de ingebouwde "Browser"-module van Fushi | Het woord **aantikken** |
| De opzoekpagina op het startscherm | Typ of plak wat tekst en tik dan op een woord erin |

Wat je aantikt is een **positie**, geen woord: Fushi neemt een stuk tekst vanaf het aangetikte teken en geeft dat aan de woordenboekengine voor een langste-overeenkomst-zoekopdracht; het langste passende item komt eerst. Tik op de 食 van 食べられなかった en je krijgt 食べる; tik op de べ en het zoeken begint bij べ. Het eerste teken van een woord aantikken geeft de beste resultaten.

De instellingen voor het starten staan onder **Instellingen → Opzoeken → Opzoekknop**:

- **Opzoeken bij hover**: zoekt automatisch op wanneer de muis boven een teken blijft hangen; klikken of Shift ingedrukt houden is niet nodig. Start hooguit één popuplaag. Alleen op de desktop. Standaard uit.
- **Hervatten bij verlaten van opzoeken**: na een hover-zoekopdracht in een video sluit het popup en gaat het afspelen verder zodra je de aanwijzer van de ondertitel weghaalt. Standaard aan; geldt alleen voor zoekopdrachten die met hover zijn gestart.
- **Niet-Japanse tekst scannen**: als dit uit staat, stopt de selectie bij niet-Japanse tekens in plaats van naastgelegen Latijnse letters of cijfers mee te nemen. Standaard aan. Laat het aan als je een andere taal dan Japans leert.
- **Maximaal aantal trefwoorden in resultaten**: hoeveel trefwoorden één zoekopdracht toont. Minder betekent een korter popup; meer toont extra "het kan ook dit woord zijn"-kandidaten.

Daarnaast pauzeert "Pauzeren bij opzoeken" onder **Instellingen → Opzoeken → Uitspraak & feedback** (standaard aan) de video of het luisterboek terwijl je iets opzoekt en gaat verder zodra je het popup sluit.

## Wat er in het popup staat: meerdere woordenboeken, verbuigingsnotities, toonhoogte, frequentie

Een item lees je grofweg van boven naar beneden zo:

1. **Trefwoord en uitspraak**, met ernaast een **luidspreker** (woordaudio afspelen) en een **plus** (kaart maken).
2. **Deflectie-tags**: je tikte op 食べられなかった, het item is 食べる, en kleine tags ertussen laten zien welke omzettingen zijn doorlopen (potentialis, ontkenning, verleden tijd…). Tags met een uitleg tonen die bij hover als voorbeeld en zetten bij een klik een korte grammaticanotitie vast.
3. **Toonhoogteaccent (pitch accent)**: alleen met een geïnstalleerd toonhoogtewoordenboek: hoog/laag-lijnen boven de uitspraak, gevolgd door getallen zoals `[0]` of `[2]`; zie [Hoe toon ik het Japanse toonhoogteaccent?](/faq/pitch-accent.nl)
4. **Frequentie**: alleen met een geïnstalleerd frequentiewoordenboek: de rang van het woord in elke frequentielijst; zie [Wat is een frequentiewoordenboek?](/faq/frequency.nl)
5. **Definities** uit elk termenwoordenboek, het ene woordenboek na het andere, in de volgorde die je in het woordenboekbeheer hebt ingesteld.

Met veel woordenboeken wordt het popup lang. Een paar schakelaars onder **Instellingen → Opzoeken → Lemma-inhoud** zijn daar speciaal voor:

- **Woordenboeken inklappen** (standaard aan): elk woordenboek begint ingeklapt; tik op de titel om uit te klappen. In combinatie met "Rijen automatisch uitklappen" kun je de eerste rij of twee uitgeklapt houden en de rest ingeklapt.
- **Max. woordenboekkolommen (automatisch vullen)**: legt woordenboekvakken op brede schermen in meerdere kolommen; smalle schermen gebruiken automatisch minder kolommen.
- **Compacte woordenlijsten**: toont woordenlijstitems op één regel, gescheiden door " | ", in plaats van één per regel.
- **Expressietags tonen**: toont woordsoort- / gebruikstags bij trefwoorden.

Woordenboekvolgorde, verbergen en inklappen per woordenboek vind je onder **Instellingen → Opzoeken → Woordenboeken**; lettertypen en kleuren staan onder "Woordenboekstijl", waar elk woordenboek apart kan worden vormgegeven.

### Deflectie: waarom een verbogen woord toch zijn woordenboekvorm vindt

Japanse werkwoorden en bijvoeglijke naamwoorden worden sterk verbogen en woordenboeken vermelden alleen de basisvorm. De woordenboekengine van Fushi heeft **deflectieregels** aan boord: ze loopt de aangetikte tekst stap voor stap terug (なかった → ない → de stam vóór de ontkenning → basisvorm), zoekt elke kandidaat op, zet de treffers in het resultaat en toont het pad als de hierboven beschreven tags.

Het geldt niet alleen voor Japans. Fushi heeft deflectieregels voor meer dan een dozijn talen, waaronder Japans, Engels, Duits, Frans, Spaans, Koreaans, Arabisch en Latijn; Engels verwerkt bovendien onregelmatige vormen en scheidbare werkwoorden met voorzetsel (gave up → give up). Talen zonder regels kun je ook opzoeken, je moet alleen de basisvorm raken. Welke talen je kunt opzoeken hangt af van de woordenboeken die je importeert; zie [Is het alleen voor Japans?](/faq/languages.nl)

## Woorden in het popup aantikken: recursief (genest) opzoeken

Staat er in een definitie nog een woord dat je niet kent? **Tik het daar meteen aan in het popup.** Fushi legt een nieuw popup bovenop het huidige en zoekt het nieuwe woord op; je kunt in dat popup verder tikken en laag voor laag dieper gaan. Yomitan-gebruikers noemen dit recursief opzoeken.

- Zolang een onderliggend popup open is, sluit een tik ergens in het bovenliggende popup (ook op de definitietekst) eerst **de popups erboven** en brengt je terug naar die laag; pas daarna zoekt een tik op een woord in het bovenliggende popup iets nieuws op. Een verdwaalde tik op een lagere laag gooit de laag die je leest dus nooit weg.
- Verwijzingen die MDX-woordenboeken in hun definities zetten ("→ zie …") voeren de zoekopdracht ook opnieuw uit binnen het popup in plaats van het weg te navigeren.
- In zelfstandige opzoekschermen, zoals de opzoekpagina op het startscherm of opzoeken vanaf het klembord, heeft de bovenbalk van het popup ook de knoppen "Terug" en "Vooruit" om tussen de opgezochte woorden te schakelen.
- Globaal opzoeken op de desktop (de opzoekkaart buiten Fushi) ondersteunt ook nesten; zie [Kan ik woorden opzoeken in elke app op mijn computer?](/faq/global-lookup.nl)

De enige uitzondering is "Opzoeken bij hover": hoveren start hooguit één popuplaag, anders zou met de muis over een definitie vegen een hele reeks popups starten. Om dieper te gaan, tik je.

## Kaarten maken met de plus: één tik, één kaart

De **plus** naast een item is de knop om kaarten te maken. Kaarten gaan standaard naar de ingebouwde [Fushi-herhaling](/faq/srs.nl), Anki is niet nodig; wil je liever Anki blijven gebruiken, zet dan de **Bestemming van kaarten** onder **Instellingen → Kaart aanmaken** op **Anki** en koppel het (zie [Hoe koppel ik Anki?](/faq/anki.nl)); ook de bovenbalk van het opzoekpopup kan dit tijdelijk omschakelen. Een kaart bevat automatisch trefwoord, uitspraak, definitie, woordaudio, toonhoogteaccent en frequentie, plus de **zin** waarin je zat, een screenshot of videoclip en de originele audio; wat in welk veld komt, bepaalt **Instellingen → Kaart aanmaken → Veldtoewijzingen**. Het standaard notitietype "Fushi-kaart" van Fushi-herhaling en het Lapis-deck dat Fushi voor Anki aanmaakt, vragen geen configuratie.

Een paar details die je makkelijk mist:

- **De definitie van één bepaald woordenboek als hoofddefinitie gebruiken**: houd de titel van dat woordenboek lang ingedrukt; hij wordt vet in de accentkleur om te tonen dat hij is geselecteerd. Maak nu de kaart en het veld voor de hoofddefinitie gebruikt dat woordenboek in plaats van het eerste.
- **Het woord is al verwerkt**: de plus verandert in een ✓. Tikken biedt een keuze: welke bestaande kaart je overschrijft, de kaart bekijken / openen in Fushi-herhaling (in Anki openen als je Anki gebruikt), een nieuwe dubbele kaart toevoegen of annuleren.
- **Verkeerde zin / nog een zin erbij**: "**Geavanceerd minen**" in het popup opent een paneel waar je "Vorige toevoegen", "Volgende toevoegen" of "Zin bewerken" kunt gebruiken en, als er audio is, een voorbeeld kunt beluisteren; druk daarna op "Minen bevestigen". Je kunt ook eerst meerdere zinnen "Deze zin aan de kaart toevoegen" en er één kaart van maken.
- **Je gebruikt Anki en het draait niet**: de kaart gaat niet verloren; hij wacht in de wachtrij en wordt verzonden zodra Anki weer bereikbaar is.

De volledige uitleg voor je eerste kaart staat in [Hoe maak ik mijn eerste kaart?](/faq/first-card.nl); herhalen komt aan bod in [Kan ik herhalen zonder Anki?](/faq/srs.nl); gebruik je Anki, dan staan de aanbevolen instellingen in [Wat moet ik instellen in Anki na het koppelen?](/faq/anki-basics.nl)

## Toetsenbord, muis en gamepad

- Het **muiswiel** scrolt het popup; **Alt + wiel** springt naar het vorige / volgende item. De scrollsnelheid is "Popup-scrollsnelheid" onder Instellingen → Opzoeken.
- De sneltoetsgroep "Woordenboekpopup" (werkt zolang de aanwijzer boven een woordenboekpopup staat) bevat "Woordaudio afspelen", "Kaart aanmaken (delven)", "Vorig woorditem" en "Volgend woorditem"; je kunt ze opnieuw toewijzen onder **Instellingen → Algemeen → Toetsenbord en gamepad → Sneltoetsen**.
- Op een gamepad wisselt het d-pad omhoog/omlaag standaard van item.
- Op telefoons kun je het popup wegvegen; of vegen het sluit, de veeggevoeligheid en de "Popup-sluitanimatie" vind je allemaal onder Instellingen → Opzoeken → Popupvenster.

## Popup te groot, te klein of het bedekt de tekst

**Instellingen → Opzoeken → Popupvenster**:

- **Maximale popup-breedte / Maximale hoogte pop-up**: grootte van het popup; op de desktop verandert ook het slepen van de rechteronderhoek van het popup deze waarden. Romans, manga en video's delen ze.
- **Onderaan vastgezet popup**: in plaats van het woord te volgen, wordt het popup als paneel over de volle breedte onderaan het scherm vastgezet. Het kan per context worden ingeschakeld (Vastzetten in romans / Vastzetten in manga / Vastzetten in video's / Vastzetten in games); ideaal om romans in portretstand op een telefoon te lezen.
- **Direct scrollen in pop-up**: voor e-inkschermen; het popup springt een vaste afstand zonder scrollanimatie.
- In verticale romans wordt het popup links of rechts van de huidige kolom geplaatst, zodat het de kolom die je leest niet bedekt.

## Veelvoorkomende problemen

- **Tikken doet niets / het popup is leeg**: controleer of woordenboeken zijn geïmporteerd en niet verborgen; typ een veelvoorkomend woord op de opzoekpagina van het startscherm. Vindt die niets, dan ligt het aan het woordenboek.
- **Het resultaat is altijd één enkel teken**: je hebt waarschijnlijk het midden of het einde van het woord aangetikt; tik op het eerste teken, of je mist een woordenboek voor dat soort woorden.
- **De tekst in het popup is te klein**: de bovenbalk van het popup heeft knoppen voor grotere / kleinere woordenboektekst, en de Instellingen hebben "Lettergrootte woordenboek".
- **Meerdere woordenboeken herhalen dezelfde inhoud**: zet degene die je zelden leest verder naar beneden en klap ze in; zie [Hoe importeer ik woordenboeken?](/faq/dictionaries.nl)
