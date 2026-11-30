---
title: "Wat is een frequentiewoordenboek en hoe zie ik daaraan of een woord de moeite waard is om te leren?"
description: "Een frequentiewoordenboek vertelt je hoe vaak een woord voorkomt in romans, anime en webteksten. Installeer er een en het opzoekvenster van Fushi toont een frequentierang, gemaakte kaarten dragen die in een veld en nieuwe kaarten in Fushi-herhaling (of Anki) kunnen op frequentie komen, veelvoorkomende woorden eerst: of je Japans nu leert met anime of met flashcards, je begint bij de nuttigste woorden."
category: "Opzoeken & woordenboeken"
order: 122
date: 2026-11-30
lang: nl
---

De schaarsste hulpbron bij het leren van een taal is tijd. Eén animeserie of lightnovel bevat honderden of duizenden onbekende woorden: maak je van elk een kaart, dan word je bedolven onder herhalingen; maak je er geen, dan onthoud je ze niet. Een **frequentiewoordenboek** beantwoordt de vraag „welke eerst?”: het vertelt je welke plaats een woord inneemt in een grote hoeveelheid echte tekst – hoe hoger de plaats, hoe vaker het woord voorkomt en hoe meer het de moeite waard is om het eerst te leren.

## Wat een frequentiewoordenboek is

Een frequentiewoordenboek is geen woordenboek met definities. Het legt niets uit; het geeft elk woord alleen een **rang** (of een aantal voorkomens): men neemt een groot corpus – romans, anime-ondertitels, nieuws, webartikelen, Wikipedia enzovoort –, telt hoe vaak elk woord voorkomt en sorteert van meest naar minst. する, ある en こと staan helemaal bovenaan; obscure literaire woorden staan honderdduizenden plaatsen lager.

Voor een leerder zijn rangen in sommige opzichten nuttiger dan definities:

- **Woorden bovenaan zijn woorden die je blijft tegenkomen.** De eerste paar duizend woorden dekken het grootste deel van alledaagse teksten; zitten die stevig, dan daalt de dichtheid aan onbekende woorden snel.
- **Woorden ver onderaan kunnen wachten.** Een woord met een rang voorbij 100.000 komt misschien een jaar niet meer voor; er een kaart van maken verhoogt alleen de herhaallast.
- **Verschillende corpora geven verschillende frequenties.** Roman-, anime- en nieuwscorpora hebben elk hun eigen voorkeur: kijk je vooral anime, bekijk dan de anime-/ondertitelfrequenties; lees je lightnovels, dan de romanfrequenties. Twee frequentiewoordenboeken uit verschillende corpora vergelijken is nauwkeuriger dan op één vertrouwen.

Fushi gebruikt frequentiewoordenboeken in **Yomitan-formaat** (een zip met `freq`-records in `term_meta_bank`). De Yomitan-community onderhoudt veel gratis frequentielijsten, gemaakt van romans, anime, Wikipedia, webtekst en andere corpora. Importeer ze zoals elk ander woordenboek – zie [Hoe importeer ik woordenboeken?](/faq/dictionaries.nl) – en ze verschijnen in de groep „Frequentie” onder **Instellingen → Opzoeken → Woordenboeken**. Het [aanbevolen pakket](/faq/pack.nl) bevat al frequentiewoordenboeken.

## Frequentie lezen in het opzoekvenster

Met een geïnstalleerd frequentiewoordenboek krijgt elk lemma in het venster een frequentieregel:

- **Standaard is het één enkel „avg”-label** met een getal erachter. Dat is „**Woordfrequenties aggregeren**”: Fushi combineert de rangen uit je frequentiewoordenboeken tot één getal met het **harmonisch gemiddelde**. Het harmonisch gemiddelde neigt naar de kleinere getallen: zegt het ene woordenboek dat het woord heel vaak voorkomt, dan wordt de gecombineerde waarde door een groot getal uit een ander niet ver weggetrokken.
- **Tik op het label** om het uit te klappen naar de waarde van elk afzonderlijk frequentiewoordenboek (elk voorafgegaan door de naam van het woordenboek); tik nogmaals om in te klappen.
- Wil je de gecombineerde waarde niet, zet dan „**Woordfrequenties aggregeren**” (standaard aan) uit onder **Instellingen → Opzoeken → Lemma-inhoud**, en het venster toont de waarde van elk woordenboek rechtstreeks.

Sommige frequentiewoordenboeken tonen meer dan een kaal getal: een achtervoegsel of speciale opmaak, zoals leesspecifieke markeringen. Voor de gecombineerde waarde gebruikt Fushi alleen de eerste cijfers.

### Hoe je het getal leest

Het getal is een **rang**: kleiner betekent vaker voorkomend. Een ruwe richtlijn (die varieert per corpus en woordenboek):

| Rang | Betekent ongeveer |
|---|---|
| Top 1.000–2.000 | Kernwoorden met hoge frequentie die je bijna dagelijks tegenkomt; leer ze direct |
| Top 5.000–10.000 | De werkwoordenschat van romans en anime; maak hier eerst kaarten van |
| 10.000–30.000 | Gemiddelde frequentie, vaak gebonden aan bepaalde genres; je mag gerust wachten tot je ze twee of drie keer hebt gezien |
| Voorbij 30.000 | Lage frequentie, vaktermen, zeldzame schrijfwijzen; zoek ze op zonder ze te leren, tenzij je dat echt wilt |

Dit zijn vuistregels, geen wetten. Een woord op rang 40.000 dat in elke aflevering van je serie opduikt, is voor jou een woord met hoge frequentie: een frequentielijst beschrijft het gemiddelde geval, en je eigen input heeft het laatste woord.

## Frequentie gebruiken om te beslissen of je een kaart maakt

Een praktische routine:

1. Zoek woorden op zoals gewoonlijk tijdens het kijken en lezen – **niet elk opgezocht woord wordt een kaart**.
2. Kijk even naar het avg-getal in het venster: is de rang hoog en ken je het woord niet, tik dan op de plus en maak de kaart.
3. Laat de laag gerangschikte woorden voorlopig gaan. Blijf je ze tegenkomen, maak er dan een kaart van: herhaling in je input is zelf het bewijs dat het voor jou telt.
4. Om het aantal nieuwe kaarten per dag onder controle te houden, zie [Hoeveel kaarten per dag moet ik maken?](/faq/cards-per-day.nl)

Zinskaarten blijven beter hangen dan kaarten met alleen een woord, omdat je onthoudt „dit zag ik in die scène”; de plus van Fushi neemt standaard de oorspronkelijke zin en audio mee – zie [Hoe maak ik mijn eerste kaart?](/faq/first-card.nl)

## Frequentie op kaarten: twee plaatshouders

Als je met de plus een kaart maakt, levert frequentie twee veldwaarden op:

| Plaatshouder | Inhoud |
|---|---|
| `{frequencies}` | De waarde van elk frequentiewoordenboek (HTML, geschikt voor de achterkant van de kaart) |
| `{frequency-harmonic-rank}` | De **enkele rang** na het harmonisch gemiddelde; 9999999 als er geen frequentie is gevonden |

Bij Fushi-herhaling is het standaardnotitietype „Fushi Card” al gekoppeld: het veld `Frequency` krijgt `{frequencies}` en `FrequencyRank` krijgt `{frequency-harmonic-rank}`, er hoeft niets ingesteld te worden.

Gebruik je Anki: in het **Lapis-stapel** dat Fushi met één tik aanmaakt, is het veld `Frequency` gekoppeld aan `{frequencies}` en `FreqSort` aan `{frequency-harmonic-rank}`. `FreqSort` bestaat om te sorteren: een kaal getal dat de functie „Nieuwe kaarten herschikken op frequentie” hieronder rechtstreeks kan lezen, zonder opnieuw iets op te zoeken. In beide gevallen koppel je bij een eigen notitietype de velden aan deze plaatshouders onder **Instellingen → Kaart aanmaken → Veldtoewijzingen**.

## Nieuwe kaarten op frequentie: veelvoorkomende woorden eerst

Na een minesessie komen nieuwe kaarten in de volgorde waarin ze zijn toegevoegd – een zeldzaam woord dat je vandaag uit een anime hebt gemind, kan voor een veelvoorkomend woord komen dat je morgen uit een boek mint. Fushi kan ze in plaats daarvan op frequentie in de wachtrij zetten.

Met **Fushi-herhaling** is het het eenvoudigst: zet de „**Volgorde nieuwe kaarten**” van de herhaalstapel op „**Op frequentie**” en nieuwe kaarten komen op de frequentierang die bij het minen op elke kaart is opgeslagen (FreqSort), veelvoorkomende woorden eerst, zonder handmatig herschikken; „Op positie” gebruikt de posities die „Nieuwe kaarten herschikken op frequentie” hieronder schrijft.

### Handmatig herschikken: „Nieuwe kaarten herschikken op frequentie” (waar Anki-gebruikers op vertrouwen)

Anki zelf toont nieuwe kaarten alleen in de volgorde waarin ze zijn toegevoegd, dus met Anki is dit de functie die je gebruikt. Zoek „**Nieuwe kaarten herschikken op frequentie**” onder **Instellingen → Kaart aanmaken**:

1. Kies een stapel (inclusief substapels; kaarten in gefilterde stapels worden overgeslagen).
2. Kies de „**Frequentiebron**”:
   - **Frequentiewoordenboeken**: zoek het woord van elke kaart op in je frequentiewoordenboeken. Je kunt aanvinken welke je gebruikt; verborgen frequentiewoordenboeken worden niet geladen, dus maak ze eerst zichtbaar in het woordenboekbeheer. Als je niets selecteert, worden alle geladen woordenboeken gebruikt.
   - **Notitieveld**: leest rechtstreeks het veld dat aan `{frequency-harmonic-rank}` is gekoppeld (FreqSort in Lapis) – geen opzoeking in woordenboeken, de snelste optie.
3. Kies bij meerdere woordenboeken hoe je „**Meerdere woordenboeken combineren**”: „Harmonisch gemiddelde” of „Laagste rang” (de beste rang onder hen).
4. Om de volgorde om te draaien zodat zeldzame woorden eerst komen, vink je „**Zeldzame woorden eerst**” aan.
5. Klik eerst op „**Voorbeeld**”: het vertelt hoeveel nieuwe kaarten er zijn, hoeveel een frequentie hebben, hoeveel niet (die blijven aan het einde) en hoeveel posities veranderen. Klik daarna op „**Toepassen**”.

Een paar regels:

- **Alleen nieuwe kaarten worden aangeraakt; herhaalkaarten nooit.** Een kaart die tijdens het herschikken niet meer nieuw is, wordt overgeslagen.
- **Fouten kunnen ongedaan worden gemaakt**: „Laatste herschikking ongedaan maken” herstelt de posities die vóór de laatste herschikking zijn opgeslagen; kaarten die je sindsdien hebt geleerd blijven waar ze zijn.
- **De volgorde van nieuwe kaarten in de stapel moet sequentieel zijn**: als de stapelopties nieuwe kaarten willekeurig verzamelen / sorteren, worden de geschreven posities genegeerd. Stel in de stapelopties van Anki de verzamel- / sorteervolgorde voor nieuwe kaarten in op sequentieel.
- Zet „**Automatisch herpositioneren na het maken van kaarten**” aan en de nieuwe kaarten van de stapel worden ongeveer 30 seconden na de laatst gemaakte kaart op frequentie herschikt, zodat je het niet handmatig hoeft uit te voeren.
- **Ondersteunde backends**: AnkiConnect op een computer die met desktop-Anki is verbonden (de AnkiConnect-versie moet de native API `scheduling.repositionNewCards` bieden; oudere versies tonen „Deze AnkiConnect-versie kan nieuwe kaarten niet herpositioneren” – werk AnkiConnect bij), en [Fushi-herhaling](/faq/srs.nl) wanneer die je minedoel is. Het is niet beschikbaar als je met AnkiDroid / AnkiMobile bent verbonden; herschik op de computer nadat de kaarten zijn gesynchroniseerd.

De herhaalinstellingen zelf staan in [Wat is Fushi-herhaling?](/faq/srs.nl); voor Anki staan de aanbevolen instellingen (FSRS, hoe je de knoppen gebruikt) in [Wat moet ik instellen in Anki na het verbinden?](/faq/anki-basics.nl)

## Veelvoorkomende problemen

- **Geen frequentie in het venster**: er is geen frequentiewoordenboek geïnstalleerd, of het is verborgen; controleer de groep „Frequentie” in het woordenboekbeheer.
- **Sommige woorden hebben geen frequentie**: de lijst bevat het woord niet, of vermeldt een andere schrijfwijze / lezing dan die je hebt gevonden (vaak bij kana-schrijfwijzen en variantkanji). Kaarten zonder frequentie komen bij het herschikken aan het einde.
- **Het avg-getal wijkt sterk af van de waarde van één woordenboek**: het harmonisch gemiddelde neigt naar de kleinere (vaker voorkomende) rang; tik op het label om elk woordenboek te zien, of zet „Woordfrequenties aggregeren” uit.
- **De volgorde in Anki veranderde niet na het herschikken**: controleer of de stapelopties een willekeurige volgorde voor nieuwe kaarten gebruiken.
- **„Alleen beschikbaar met AnkiConnect.”**: je bent verbonden met AnkiDroid / AnkiMobile; doe het op een computer die met desktop-Anki is verbonden, of gebruik bij Fushi-herhaling „Volgorde nieuwe kaarten → Op frequentie”.
