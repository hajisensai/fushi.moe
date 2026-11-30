---
title: "Welke boekformaten kan Fushi importeren? Hoe krijg ik EPUB, PDF en TXT in mijn boekenkast?"
description: "Je kunt EPUB, PDF en platte tekst zoals TXT, HTML en Markdown importeren (wordt automatisch naar EPUB omgezet). Je kunt ook geplakte tekst direct lezen, hele 7z- / zip- / rar-archieven importeren (ook versleutelde en meerdelige), een luisterboek maken van alleen ondertitels + audio, hele mappen scannen en migreren vanuit een Hoshi Reader-back-up. MOBI / AZW3 en e-books met DRM worden niet ondersteund."
category: "Boeken"
order: 65
date: 2026-11-30
lang: nl
---

De eerste stap om light novels in Fushi te lezen en woorden met een tik op te zoeken, is je boeken in je boekenkast krijgen. Dit artikel behandelt **wat je kunt importeren, wat niet, welke ingangen je kunt gebruiken**, en hoe ver elk formaat je brengt zodra het is geïmporteerd.

## Ondersteunde formaten

| Formaat | Wat het wordt | Tikken om op te zoeken | Opmerkingen |
|---|---|---|---|
| **EPUB** | De EPUB zoals hij is | Ja | Voorkeursformaat: behoudt de oorspronkelijke opmaak, furigana, inhoudsopgave en illustraties |
| **PDF** | Een pdf-boek, pagina voor pagina weergegeven | Ja, voor pdf's met een tekstlaag | Voortgang per paginanummer, bladwijzers ondersteund; gescande pdf's bevatten geen tekst — zie hieronder |
| **TXT, HTML / HTM / XHTML, Markdown (.md)**, plus RST, Org, CSV, TSV, LOG, JSON, XML | Wordt automatisch omgezet naar een EPUB | Ja | Alleen tekst, geen oorspronkelijke opmaak |
| **Ondertitels (SRT / VTT / ASS / SSA / LRC) + audio** | Een luisterboek, opgebouwd uit de ondertiteltekst | Ja | Een alternatief als je het boek niet hebt — zie [Hoe gebruik ik luisterboeken?](/faq/audiobook.nl) |

**Niet ondersteund**: Kindle-formaten zoals MOBI, AZW3 en KFX, FB2, Word-documenten (DOCX) en elk bestand met **DRM** (kopieerbeveiliging). Kindle-formaten moeten eerst met een ander hulpmiddel naar EPUB worden omgezet; boeken met DRM kan Fushi niet openen en Fushi biedt geen manier om DRM te verwijderen — kies bij het kopen liever winkels die EPUB's zonder DRM verkopen.

Als hetzelfde boek in meerdere formaten beschikbaar is, **kies dan EPUB**: het is het enige formaat dat de oorspronkelijke verticale opmaak, furigana en inhoudsopgave behoudt en je toch vrij het lettertype en de lettergrootte laat aanpassen. PDF is geschikt voor boeken waarvan de pagina-indeling de inhoud is (studieboeken, boeken vol grafieken); TXT is geschikt voor webnovelarchieven in platte tekst — het eenvoudigst te lezen, maar opzoeken en kaarten maken werken precies hetzelfde.

Manga loopt hier niet langs: als je bij „Boek importeren” een mangabestand kiest, zoals een CBZ- / ZIP-afbeeldingsarchief of een `.mokuro`-bestand, meldt Fushi „Dit lijkt op manga” en geeft het na je bevestiging door aan de manga-importer.

## Ingang 1: Boek importeren (één voor één)

Ga in de onderste balk naar **Boeken → Importeren** en tik op **Boek importeren** (bij een lege boekenkast brengt „Naar importeren” je ook hier; de stap „Boeken en luisterboeken importeren” in de onboarding is hetzelfde dialoogvenster):

1. **Kies EPUB**: kies een EPUB-, PDF- of tekstbestand; de titel wordt ingevuld vanuit de bestandsnaam;
2. **Boektitel** en **Auteur (optioneel)** kun je aanpassen;
3. Voor een andere cover: **Kies omslagafbeelding**;
4. Als je alleen wilt lezen, kun je nu importeren. Voor een luisterboek kies je ook **Kies ondertitelbestanden** en **Kies audiobestanden**, en Fushi stemt de ondertitels af op de tekst.

Staat er al een boek met dezelfde naam in je boekenkast, dan verschijnt de melding „Dubbel boek”: „Ja, achtervoegsel toevoegen” importeert nog een kopie met een genummerd achtervoegsel, „Nee, annuleren” slaat dit boek over. (Sinds 3.4.2 geldt: als de bestanden van het boek dat al in je kast staat verdwenen zijn, vult het opnieuw importeren van het oorspronkelijke bestand het ter plekke weer aan en blijven leesvoortgang, statistieken en collecties behouden.)

**Hele archieven**: sinds 3.4.0 kun je onder „Kies EPUB” een 7z- / zip- / rar-archief kiezen; Fushi pakt het uit, importeert alle EPUB / PDF / TXT erin in één keer en sluit af met één samenvatting (hoeveel geïmporteerd, al in de kast, mislukt). Versleutelde archieven vragen om het wachtwoord (je kunt „Wachtwoord onthouden” aanvinken), en bij meerdelige archieven kies je het eerste deel (`.001`) met de andere delen in dezelfde map. Een archief dat alleen paginabeelden blijkt te bevatten, wordt doorgegeven aan de manga-import. zip en 7z worden op alle vijf de platformen uitgepakt; rar heeft 7-Zip nodig (meegeleverd met het Windows-installatieprogramma; op macOS / Linux moeten `7z` of `7za` in je PATH staan).

Op desktop (Windows, macOS, Linux) kun je bestanden ook **rechtstreeks naar het boekenkastvenster slepen**, waarna hetzelfde importdialoogvenster opent met het bestand al ingevuld. Ook telefoons hebben snelkoppelingen:

- **Android**: gebruik in een bestandsbeheerder, browser, chat-app of een andere app „Openen met” Fushi of „Delen” met Fushi op een EPUB / PDF / TXT (of een CBZ- / CBR- / CB7-manga), en het wordt meteen geïmporteerd en geopend;
- **iOS**: zet boeken in de Bestanden-app onder Op mijn iPhone (of iPad) › Fushi › Books en tik dan in Fushi op „Importeren uit de Bestanden-app”; zie [Hoe installeer ik Fushi op iOS?](/faq/ios-limits.nl).

## Helemaal geen bestand: geplakte tekst lezen

Als je alleen wat tekst hebt (een webartikel, een chatgesprek, songteksten), ga dan naar **Boeken → Importeren → Tekst plakken**: plak of typ de tekst, geef hem een titel en tik op „Lezen”. De tekst wordt in je bibliotheek bewaard als een boek met onthouden leespositie, en opzoeken en kaarten maken werken net als in elk ander boek.

## Ingang 2: Map importeren (in bulk)

Voor een hele map vol boeken gebruik je **Boeken → Importeren → Map importeren**, kies je de map en dan een van twee opties:

- **Als bibliotheekbron toevoegen**: Fushi onthoudt de map en blijft haar scannen, zodat nieuwe boeken die je erin zet automatisch worden toegevoegd;
- **Eenmalig importeren**: scant en importeert, zonder de scanlocatie te bewaren.

Het scannen van mappen pakt alleen **EPUB en PDF** op (importeer TXT en andere tekstbestanden één voor één met „Boek importeren”). Ondertitel- en audiobestanden met dezelfde naam als een boek worden eraan gekoppeld als luisterboekmateriaal. Als je een boek uit de map van een bibliotheekbron verwijdert, haalt Fushi het bij de volgende scan ook uit de boekenkast (alleen het bibliotheekitem wordt aangepast — geen van je bronbestanden wordt ooit verwijderd); zet je het bestand terug, dan importeert de volgende scan het opnieuw.

Een bibliotheekbron kan ook een externe map zijn: kies onder **Bron toevoegen** voor **Netwerk** (SFTP- / FTP- / WebDAV-bibliotheek op afstand), en Fushi downloadt de boeken van de server naar het apparaat voordat het ze importeert — handig als je boeken op een NAS staan.

## Ingang 3: migreren vanuit een andere lezer

Als je Hoshi Reader hebt gebruikt, kunnen je boeken, leesposities en leesstatistieken samen mee verhuizen: maak in Hoshi Reader onder „Instellingen › Back-up” een back-up van je bibliotheek om een `Books_….hoshi`-bestand te krijgen; open dan in Fushi **Instellingen → Synchronisatie & back-up → Lokale back-up → Import van derden** en tik op **Back-upbestand kiezen**. Vóór het importeren zie je een voorbeeld van hoeveel boeken nieuw zijn en hoeveel er al in je bibliotheek staan; boeken die er al zijn worden niet dubbel geïmporteerd, en dezelfde back-up opnieuw importeren telt niets dubbel.

Nog twee routes waarbij geen bestanden worden geïmporteerd:

- **Online webnovels**: lees ze online met LNReader-plug-ins, of download een reeks hoofdstukken als EPUB rechtstreeks in de boekenkast — zie [Hoe lees ik webnovels online met LNReader-plug-ins?](/faq/novel-online.nl) (niet beschikbaar op iOS);
- **Boeken op een ander apparaat**: zodra [Fushi-koppeling](/faq/interconnect.nl) is ingesteld, kun je boeken uit de bibliotheek van een computer of server rechtstreeks op je telefoon lezen.

## Hoe de formaten na het importeren verschillen

**EPUB** geeft de volledigste ervaring: verticale tekst, furigana, de css van het boek, illustraties en inhoudsopgave blijven allemaal behouden, en alle drie de leesmodi en elke typografie-instelling zijn beschikbaar — zie [Hoe lees ik EPUB-light novels in Fushi?](/faq/epub-reader.nl).

**PDF** wordt pagina voor pagina getoond in een aparte pdf-lezer, met dezelfde opmaak als de gedrukte uitgave, maar je kunt de lettergrootte niet wijzigen of wisselen tussen verticale en horizontale tekst. Heeft de pdf een tekstlaag (rechtstreeks uit tekst geëxporteerd), dan zoekt tikken op tekst woorden op en maakt het kaarten; een **gescande pdf** (elke pagina is een afbeelding) bevat geen tekst, dus er is niets om op te tikken — houd het boek bij Boeken ingedrukt en kies „Omzetten naar manga” om het pagina voor pagina in manga om te zetten, en zodra de manga-OCR het heeft herkend, wordt de tekst tikbaar; om terug te gaan naar de pdf kies je „Terugzetten naar boek”. Op afbeeldingen gebaseerde EPUB's kunnen op dezelfde manier worden omgezet.

**TXT en andere platte tekst** wordt een eenvoudige EPUB: alinea's worden bij lege regels gesplitst en ongeveer elke 30.000 tekens begint een nieuw hoofdstuk (hoofdstukken heten „Chapter 1”, „Chapter 2”… — koppen zoals 「第一章」 in het origineel worden niet herkend); Markdown-`#`-koppen worden koppen in de tekst. Na het importeren hangt de opmaak helemaal af van je lezerinstellingen — zie [Typografie-instellingen](/faq/reader-typography.nl).

Je hoeft geen codering te kiezen: naast UTF-8 / UTF-16 worden **oudere coderingen zoals Shift-JIS, EUC-JP, GBK, Big5 en EUC-KR automatisch herkend op alle vijf de platformen** (Android en iOS proberen eerst de tekenset-herkenning van het systeem en vallen, als die niet kan beslissen, terug op Fushi's ingebouwde herkenning, net als de desktopversies). Het zeldzame bestand dat toch niet te herkennen is, wordt als UTF-8 gedecodeerd en komt onleesbaar uit; sla het opnieuw op als UTF-8 in een teksteditor en importeer het nog eens.

## Veelvoorkomende situaties

- **„Niet-ondersteund bestandsformaat”**: de extensie staat niet in de tabel hierboven — bijvoorbeeld MOBI, AZW3 of DOCX.
- **Een geïmporteerd boek gaat niet open**: waarschijnlijk heeft het DRM, of de EPUB zelf is beschadigd.
- **Een geïmporteerde TXT is onleesbaar**: de codering is niet herkend; sla hem opnieuw op als UTF-8 in een teksteditor en importeer hem nog eens.
- **TXT-bestanden in een map zijn niet opgepakt**: het scannen van mappen herkent alleen EPUB en PDF; gebruik „Boek importeren” voor TXT.
- **Een luisterboek toevoegen aan een al geïmporteerd boek**: houd het boek bij Boeken ingedrukt en kies „Audioboek importeren” — zie [Hoe gebruik ik luisterboeken?](/faq/audiobook.nl).
- **Waar boeken en gegevens worden opgeslagen**: bij het importeren wordt de inhoud van het boek naar Fushi's eigen map gekopieerd, dus een los geïmporteerd boek blijft werken ook als je het oorspronkelijke bestand verwijdert; details in [Waar worden mijn gegevens opgeslagen?](/faq/data.nl).

Fushi nog niet geïnstalleerd? Kies je platform op de [downloadpagina](/nl/download).
