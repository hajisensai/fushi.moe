---
title: "Hoe importeer ik woordenboeken (Yomitan / MDX)? Welke heb ik nodig voor Japans?"
description: "Fushi leest Yomitan-woordenboek-zips, MDict .mdx / .mdd, Lingvo .dsl en StarDict; het aanbevolen pakket zet al woordenschat-, toonhoogteaccent- en frequentiewoordenboeken klaar, plus een uitspraakbibliotheek. Zelf toevoegen: een of twee eentalige woordenboeken, één tweetalig, één voor toonhoogteaccent, één voor frequentie, één voor grammatica – te veel maakt opzoeken alleen trager. De uitspraakbibliotheek gebruikt dezelfde database als de lokale audioserver van Yomitan."
category: "Installatie & instellingen"
order: 52
date: 2026-11-30
lang: nl
---

Fushi accepteert deze woordenboekformaten, alle worden ongewijzigd geïmporteerd, zonder conversie:

- **Yomitan-(Yomichan-)woordenboek-zips** – het gangbare formaat van het opzoek-ecosysteem in de browser; elke woordenboekcollectie die voor Yomitan is samengesteld, werkt in Fushi;
- **MDict `.mdx`** – het formaat van de enorme bibliotheek GoldenDict-/Eudic-/DictTango-woordenboeken; woordenboeken met afbeeldingen of audio hebben een `.mdd` met dezelfde naam, selecteer die ook;
- **Lingvo `.dsl`**;
- **StarDict**.

Yomitan-woordenboeken hebben de rijkste gestructureerde velden (toonhoogteaccent, frequentie, vervoegingen); MDX wint op aantal – veel eentalige en tweetalige woordenboeken bestaan alleen als MDX.

## Wat het aanbevolen pakket al biedt

Nadat je het [aanbevolen pakket](/faq/pack.nl) (ongeveer 9,5 GB) hebt geïnstalleerd vanuit de onboarding, heb je:

- **Japanse woordenschatwoordenboeken** (Japans–Japans / Japans–Chinees);
- **een toonhoogteaccent-woordenboek** (de accentmarkeringen in de opzoekpopup);
- **frequentiewoordenboeken** (het frequentiebadge naast de items; het [herschikken van nieuwe kaarten op frequentie](/faq/anki-basics.nl) is hiervan afhankelijk);
- **lokale uitspraakbibliotheken** (Japans + Engels) – de luidsprekerknop bij het opzoeken en de woordaudio op kaarten.

Als je alleen anime kijkt en in het Japans leest, kom je met het pakket heel lang toe; er is geen haast om meer toe te voegen.

## Zelf toevoegen

**Instellingen → Opzoeken → Woordenboeken**, importeer vanuit een bestand (meerdere selecteren kan, de import loopt op de achtergrond), of sleep `.zip`-/`.mdx`-/`.dsl`-bestanden rechtstreeks naar de woordenboekenpagina (sinds 3.4.0 kun je ook `.7z`-/`.rar`-woordenboekpakketten neerzetten; versleutelde vragen om het wachtwoord, en rar heeft 7-Zip nodig, dat het Windows-installatieprogramma meelevert); de CSS die bij een MDX-woordenboek hoort, moet samen met het woordenboekpakket worden geïmporteerd. Geïmporteerde woordenboeken worden per categorie gegroepeerd – eentalig / Japans–Engels / tweetalig / grammatica / frequentie / kanji / namen / aanvullend – en elk woordenboek kan:

- **worden herschikt**: definities verschijnen in deze volgorde in de popup, dus zet de woordenboeken die je het meest leest vooraan;
- **worden verborgen**: woordenboeken die je voorlopig niet nodig hebt, worden niet geladen en kosten geen opzoektijd;
- **worden ingeklapt**: standaard dichtgeklapt, met een tik te openen.

Geen zin om bestanden te zoeken? Met **Woordenboeken downloaden** in het woordenboekbeheer kies je kant-en-klare woordenboeken op „Leertaal“ en „Je taal“ en download je ze in één keer. Woordenboeken die een online update-URL opgeven (de meeste Yomitan-woordenboeken) kunnen allemaal worden vernieuwd met **Alle woordenboeken bijwerken**.

Hoeveel zijn genoeg? Yomitan-powergebruikers draaien er zeventig of tachtig, maar elk extra woordenboek maakt het opzoeken wat trager en de popup wat langer. Een set waarmee je ver komt:

| Categorie | Hoeveel | Waarvoor |
|---|---|---|
| Eentalig (J–J) | 1–2 | Het werkpaard. Kleine woordenboeken voor leerders hebben eenvoudige definities en furigana; middelgrote bevatten meer woorden |
| Tweetalig | 1 | Terugvaloptie als het eentalige item je kwijtraakt; je gebruikt het steeds minder |
| Toonhoogteaccent | 1 | Hoog/laag-markeringen in de popup, nodig voor shadowing |
| Frequentie | 1–2 | Bepalen of een woord een kaart waard is, nieuwe kaarten herschikken |
| Grammatica | 1 | Patronen als 〜てならない opzoeken zonder een grammaticaboek open te slaan |
| Kanji | 0–1 | Toevoegen als je streepvolgorde en on-/kun-lezingen wilt |

Tweetalige en commerciële woordenboeken (物書堂 en consorten) vallen onder het auteursrecht, dus ik noem geen bronnen; de vrij onderhouden Yomitan-communitywoordenboeken (de JMdict-familie, frequentielijsten, grammaticawoordenboeken, Wikipedia-samenvattingen enzovoort) volstaan om dit skelet op te bouwen. Heb je nog MDX-woordenboeken uit je GoldenDict- of Eudic-tijd? Sleep ze erin – je hoeft geen Yomitan-versies te zoeken.

## Waar de uitspraak vandaan komt

**Instellingen → Opzoeken → Audiobronnen beheren**: je kunt meerdere bronnen instellen, die op volgorde worden geprobeerd:

- **Lokale audiodatabase**: de uitspraakbibliotheek in het aanbevolen pakket is er een van; het heeft **hetzelfde databaseformaat** als de „lokale audioserver“ van Yomitan (de set NHK / Shinmeikai / JPod / Forvo). Als je die gegevens al voor Yomitan hebt gedownload, werkt „Lokale audiodatabase toevoegen“ met de `entries.db` ervan direct, desgewenst met verwijzing naar het originele bestand zonder te kopiëren.
- **Eigen URL**: elk http(s)-adres dat audio teruggeeft, met de plaatsaanduidingen `{term}` / `{reading}`.
- **Fushi-koppeling**: gebruik de uitspraakbibliotheek van de desktop vanaf je telefoon zonder de 9,5 GB te installeren, zie [koppeling](/faq/interconnect.nl).

Met „Audio automatisch afspelen bij opzoeken“ aan speelt de popup de uitspraak van de eerste bron af zodra hij opent.

## Veelvoorkomende situaties

- **Woordenboekformaat niet herkend**: Yomitan-woordenboeken moeten een zip zijn (met `index.json` erin; oude Yomichan-woordenboeken worden ook geaccepteerd); selecteer voor MDX alleen de `.mdx` (plus de `.mdd` ernaast) – pak niets van tevoren uit.
- **MDX-woordenboek heeft geen afbeeldingen / audio**: de `.mdd` met dezelfde naam is weggelaten; importeer hem opnieuw.
- **„Woordenboekformaat upgraden?“ na een update**: sinds 3.4.0 gebruiken woordenboeken een snellere index, en bestaande worden na bevestiging ter plekke geüpgraded (veel kleinere index, exacte overeenkomst per sleutel). Oudere Fushi-versies kunnen geüpgradede woordenboeken niet lezen, dus teruggaan betekent opnieuw importeren; als je „Later“ kiest, blijft er een melding op de woordenboekenpagina staan.
- **Lange zinsdelen worden niet gevonden / opzoeken voelt traag**: „Lengte van scanvenster“ onder **Instellingen → Opzoeken** bepaalt hoeveel tekens vanaf de cursor als langste kandidaat worden geprobeerd (8–32, standaard 16). Hogere waarden vinden langere zinsdelen, maar maken elke opzoeking trager.
- **Opzoeken werd traag / popup te lang**: verberg woordenboeken die je niet gebruikt, of klap ze in.
- **Hetzelfde woord herhaald in meerdere woordenboeken**: zet tweetalige achteraan en klap ze in; lees eerst het eentalige item.
- **Lettertypen, kleuren, opmaak in de popup**: „Woordenboekstijl“ onder Instellingen → Opzoeken, per woordenboek in te stellen; „Woordenboekstijlen gelijktrekken“ (standaard aan) kleurt de tags, accenten en randen die geïmporteerde woordenboeken meebrengen om naar de accentkleur van het huidige thema – zet het uit om het eigen uiterlijk van elk woordenboek te behouden.
