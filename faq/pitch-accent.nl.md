---
title: "Hoe toont Fushi de Japanse toonhoogteaccenten? Welk woordenboek heb ik nodig?"
description: "Het toonhoogteaccent komt uit een toonhoogtewoordenboek: installeer er een in Yomitan-formaat en de opzoekpopup tekent hoog/laag-lijnen boven de lezing, plus de accentpositie zoals [0] of [1]. Als je een kaart maakt, komen de toonhoogte en de categorie (heiban / atamadaka / nakadaka / odaka) op de kaart, en Lapis-kaarten kleuren het woord op type."
category: "Opzoeken & woordenboeken"
order: 121
date: 2026-11-30
lang: nl
---

Japans is een taal met **toonhoogteaccent**: dezelfde reeks kana kan verschillende woorden zijn, afhankelijk van waar de toon stijgt en daalt. はし laag-hoog gelezen is „brug”, hoog-laag is „eetstokjes”. Leerboeken behandelen het zelden systematisch, en wie leert van anime en light novels heeft alleen zijn gehoor. Daarom klinken veel leerlingen ook na jaren nog „buitenlands”.

Fushi kan het toonhoogteaccent van elk woord direct in de opzoekpopup tekenen en het op de kaart zetten wanneer je er een maakt ([Fushi-herhaling](/faq/srs.nl) of Anki). Er is maar één voorwaarde: **installeer een toonhoogtewoordenboek**.

## Eerst een paar termen: accentkern, heiban, atamadaka, nakadaka, odaka

Het toonhoogteaccent in het Tokyoos Japans (de standaardtaal) is met één getal te beschrijven: de **mora waarna de toon daalt** (de accentkern).

| Getal | Naam | Patroon | Voorbeeld |
|---|---|---|---|
| `[0]` | Heiban (vlak) | Eerste mora laag, daarna de hele tijd hoog; een volgend partikel blijft hoog | さくら [0] |
| `[1]` | Atamadaka (kop-hoog) | Eerste mora hoog, daalt vanaf de tweede | いのち [1] |
| `[2]` of meer, onder het aantal mora's | Nakadaka (midden-hoog) | Eerste mora laag, stijgt, daalt na een mora in het midden | おかし [2] |
| Gelijk aan het aantal mora's | Odaka (staart-hoog) | Stijgt als heiban, maar een volgend partikel daalt | はな (bloem) [2] |

Werkwoorden en bijvoeglijke naamwoorden worden meestal niet in die vier typen verdeeld; ze hebben gewoon wel of geen accent. Die met accent heten **kifuku**, die zonder accent zijn heiban.

Mora's worden in kana geteld: kleine ゃゅょ tellen niet apart mee en smelten samen met de voorgaande kana (きょ is één mora), terwijl het lengteteken ー, een kleine っ en ん elk als één mora tellen.

Je hoeft deze tabel niet uit je hoofd te leren: Fushi zet de getallen om in zichtbare lijnen en categorieën. Maar als je weet dat `[0]` heiban is en `[1]` atamadaka, kun je de popup in één oogopslag lezen.

## Welk woordenboek je nodig hebt

De toonhoogtegegevens komen uit **toonhoogtewoordenboeken in Yomitan-formaat**: ze slaan `pitch`-records (trefwoord + lezing + accentpositie) op in de `term_meta_bank` van Yomitan, geen blok definitietekst. Na het importeren zet Fushi ze in de groep „Toonhoogtewoordenboeken” onder **Instellingen → Opzoeken → Woordenboeken**.

- Als je het [aanbevolen pakket](/faq/pack.nl) hebt geïnstalleerd, zit er al een toonhoogtewoordenboek in.
- Om zelf een toe te voegen zoek je een vrij onderhouden toonhoogtewoordenboek van de Yomitan-gemeenschap (een zip) en importeer je het in het woordenboekbeheer; de stappen staan in [Hoe importeer ik woordenboeken](/faq/dictionaries.nl). Eén is genoeg; twee of drie kunnen elkaar controleren.
- **MDX-woordenboeken kunnen geen gestructureerde toonhoogte leveren**: sommige eentalige MDX-woordenboeken zetten „［0］” of toonhoogtemarkeringen in hun definities, maar dat is slechts onderdeel van de definitietekst. Fushi herkent dat niet als toonhoogtegegevens en er verschijnt geen toonhoogtesectie. Installeer voor de hoog/laag-lijnen een toonhoogtewoordenboek in Yomitan-formaat.
- **IPA-woordenboeken** horen tot dezelfde familie: Yomitan heeft een `ipa`-modus (gebruikelijk voor Engels en andere talen) die fonetische transcripties opslaat. Fushi toont ze op dezelfde plek als het toonhoogteaccent, als een extra tag in de stijl van `[ˈwɔːtər]` naast de lezing, zodat andere talen hun uitspraak op dezelfde plek krijgen.

## Hoe het toonhoogteaccent eruitziet in de popup

Met een geïnstalleerd toonhoogtewoordenboek krijgt elk lemma onder de lezing een sectie „toonhoogte”:

- **De lezing wordt in mora's gesplitst**, elk met een lijn erboven of eronder: bij hoge mora's staat de lijn boven, bij lage onderaan, en de mora waar de toon daalt krijgt een knik naar beneden. Wat je ziet is het toonhoogteverloop van het woord.
- **Daarna volgt een getal**, bijv. `[0]` of `[3]` – de hierboven beschreven accentpositie.
- **Woorden met meerdere geaccepteerde toonhoogtes** (bijvoorbeeld oudere en nieuwere lezingen) krijgen meerdere rijen.
- **Elke rij vermeldt het bronwoordenboek.** Als meerdere toonhoogtewoordenboeken exact hetzelfde resultaat geven, worden ze samengevoegd tot één rij met één tag „Toonhoogte · N” (N = aantal woordenboeken); beweeg de muis erover om te zien welke het zijn, of tik op een touchscreen om de naam van elk woordenboek uit te klappen.

„**Toonhoogteaccenten dedupliceren**” onder **Instellingen → Opzoeken → Lemma-inhoud** (standaard aan) bepaalt hoe herhalingen worden behandeld: zolang het aan staat, wordt elk toonhoogtepatroon één keer getoond, en een tweede woordenboek dat ook `[0]` zegt tekent geen extra rij; zet je het uit, dan toont elk woordenboek zijn eigen. Met slechts één toonhoogtewoordenboek maakt de schakelaar geen verschil.

Het lettertype en de kleuren van de toonhoogtesectie zijn apart te wijzigen onder **Instellingen → Opzoeken → Woordenboekstijl** (de stijleditor heeft een onderdeel „Accenttoon”).

## Hoe de toonhoogte op de kaart komt bij het maken

Als je op de plus tikt om een kaart te maken, levert de toonhoogte twee veldwaarden die je kunt gebruiken:

| Plaatshouder | Inhoud |
|---|---|
| `{pitch-accent-positions}` | De lijst met accentposities (getallen als `[0]`, `[2]`; transcripties uit IPA-woordenboeken worden ook samengevoegd) |
| `{pitch-accent-categories}` | De categorieën: heiban, atamadaka, nakadaka, odaka, kifuku |

Er is ook een aparte `{phonetic-transcriptions}` die alleen IPA bevat.

Bij het **Lapis-deck** dat Fushi met één tik aanmaakt, is dit al gekoppeld: `PitchPosition` ← `{pitch-accent-positions}` en `PitchCategories` ← `{pitch-accent-categories}`; er valt niets in te stellen. Met een eigen notitietype koppel je de bijbehorende velden aan deze plaatshouders in **Instellingen → Kaart aanmaken → Veldtoewijzingen**.

Als meerdere woordenboeken dezelfde toonhoogte geven, gebruikt het maken van de kaart hetzelfde samengevoegde resultaat als de popup, dus vijf toonhoogtewoordenboeken zetten geen vijf identieke `[0]`'s op je kaart.

## Hoe het op de kaart verschijnt: Lapis-toonhoogtegrafieken en kleuren

Het Lapis-kaartsjabloon leest het veld `PitchPosition`, **tekent de lezing als toonhoogtegrafiek** op de kaart (dezelfde hoog/laag-lijnen en knik naar beneden als in de popup) en **kleurt het woord op toonhoogtetype** – zowel het woord bovenaan de kaart als het vetgedrukte doelwoord in de voorbeeldzin:

| Type | Kleur |
|---|---|
| Heiban | Blauw |
| Atamadaka | Rood |
| Nakadaka | Oranje |
| Odaka | Groen |
| Kifuku | Paars |

Tijdens het herhalen heb je het getal niet nodig; één blik op de kleur vertelt hoe het woord wordt uitgesproken, en na verloop van tijd smelten kleur en toonhoogte in je hoofd samen. Voor veel mensen is dit de minst inspannende manier om toonhoogte te leren: **niet uit je hoofd leren, maar elke dag passief zien tijdens het herhalen**.

Lapis begrijpt ook toonhoogtenotatie in kanastijl die in het veld is geschreven (lezingen met het daalteken „＼”) en sommige formaten die woordenboeken in hun definities zetten; de betrouwbaarste route blijft echter Fushi `{pitch-accent-positions}` laten invullen.

## Toonhoogte oefenen: combineer het met audio en shadowing

Lijnen alleen zijn niet genoeg – toonhoogte leer je met het gehoor:

- Tik tijdens het opzoeken op de **luidspreker** om het woord te horen en luister een paar keer terwijl je naar de lijnen kijkt (het aanbevolen pakket bevat een lokale uitspraakbibliotheek); zie [Hoe installeer ik woordaudio](/faq/word-audio.nl).
- Zet de woordaudio en zinsaudio op de achterkant van de kaart; lees bij het herhalen eerst zelf voor en vergelijk daarna met het origineel.
- Als een zin uit een anime het oefenen waard is, speel hem opnieuw af en doe shadowing met de zinsaudio van Fushi. Maak de kaart van de hele zin, dan komt de originele audio op de kaart.
- Toonhoogtewoordenboeken beschrijven een woord **zoals het op zichzelf wordt uitgesproken**. In vloeiende spraak veranderen partikels, samenstellingen en intonatie de werkelijke toonhoogte, verwacht dus niet dat elk woord in een zin precies met het woordenboek overeenkomt.

## Veelvoorkomende problemen

- **Geen toonhoogtesectie in de popup**: er is geen toonhoogtewoordenboek geïnstalleerd, of het is verborgen; controleer de groep „Toonhoogtewoordenboeken” in het woordenboekbeheer.
- **Sommige woorden hebben geen toonhoogte**: het toonhoogtewoordenboek vermeldt het woord niet (vaak bij leenwoorden, eigennamen en zeldzame woorden), of de lezing komt niet overeen – toonhoogte wordt gekoppeld op trefwoord + lezing, dus als het woordenboek een andere lezing vermeldt, verschijnt er niets.
- **Geen kleuren op de kaart**: controleer of het veld `PitchPosition` leeg is; bij een eigen notitietype is de kleuring een functie van het Lapis-sjabloon die andere sjablonen mogelijk niet hebben.
- **Dezelfde toonhoogte wordt twee keer getoond**: zet „Toonhoogteaccenten dedupliceren” aan.
- **Ik wil alleen het getal, niet de lijnen**: de lijnen in de popup horen bij de weergave; of de kaart een grafiek toont, hangt van het sjabloon af. De Lapis-stijl kun je bekijken en wijzigen onder **Instellingen → Kaart aanmaken → Lapis-kaartstijl**.
