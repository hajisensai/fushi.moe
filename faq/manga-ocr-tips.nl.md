---
title: "De manga-OCR van Fushi leest tekst verkeerd of mist die: wat kan ik doen? Hoe werken verticale/horizontale tekst, modellen en engines?"
description: "Als manga-OCR onnauwkeurig is, bepaal dan eerst wat voor probleem het is: Fushi stuurt verticale en horizontale tekst automatisch per tekstvak. Wissel het lokale model (Manga-CTC, Charspot en meer, of importeer je eigen PaddleOCR-model) of de engine (lokaal / apparaat / Google Lens / externe mokuro / interconnect-server), laat „AI-herkenning“ onzekere tekst opnieuw lezen en voer daarna de OCR voor het deel opnieuw uit."
category: "Manga"
order: 73
date: 2026-11-30
lang: nl
---

Manga-OCR raadt tekst op basis van beelden: onregelmatige tekstballonnen, verticale en horizontale tekst door elkaar, ernaast gepropte furigana, handschrift en geluidseffecten over de hele pagina. Geen enkele herkenner heeft ooit 100% gelijk. Dit artikel behandelt wat je in Fushi kunt aanpassen als de herkenning misgaat, en noemt alleen opties die echt in de app bestaan. Heb je manga-OCR nog nooit gebruikt, begin dan met [lokale manga importeren](/faq/manga-local.nl) of [manga online lezen](/faq/manga-online.nl).

## Eerst: gemist of verkeerd gelezen?

Open in de lezer **Lezerinstellingen → OCR** (de werkbalk heeft ook een knop met dezelfde naam) en zet **Herkende tekstgebieden tonen** aan. Elk herkend tekstvak krijgt een omlijning:

- **Geen kader boven een ballon**: die tekst is niet gedetecteerd (een gemist vak). Komt vaak voor bij heel kleine tekst, tekst tegen de rand van de pagina en sterk gestileerde titelletters;
- **Wel een kader, maar het opzoeken toont het verkeerde woord**: het is gedetecteerd, maar de tekens zijn verkeerd gelezen;
- **Een kader met de juiste tekst, maar tikken raakt niets**: je tikt waarschijnlijk buiten het kader, of je probeert op desktop op te zoeken door erboven te zweven zonder Shift ingedrukt te houden (of zet „OCR-tekst opzoeken bij aanwijzen“ aan).

Heeft een hele pagina geen kaders, dan is die gewoon nog niet herkend. Staat „OCR-activering“ op **Handmatig**, druk dan op **Dit deel herkennen** in de werkbalk; bij **Bij openen** draait de herkenning vanaf de huidige pagina op de achtergrond, met de voortgang rechtsboven.

## Moet ik wisselen tussen verticale en horizontale tekst?

Nee, en zo'n schakelaar bestaat ook niet. Fushi bepaalt de richting **per tekstvak** automatisch:

- een vak dat hoger is dan breed (de typische verticale ballon) gaat in zijn geheel naar de hoofdherkenner;
- een vak dat minstens zo breed als hoog is (horizontale alinea's zoals teksten op titelpagina's, personagevoorstellingen, notities van de auteur) wordt eerst in regels gesplitst, elke regel wordt apart herkend en furigana worden eruit gefilterd;
- een brede ballon die eigenlijk uit twee of drie kolommen verticale dialoog bestaat, wordt beslist door een stemming over de gedetecteerde regels: winnen de verticale regels, dan wordt hij toch in zijn geheel als verticale tekst herkend in plaats van in stukken gehakt.

Problemen als „een horizontale alinea komt als wartaal eruit“ of „een verticale regel wordt doormidden gesneden“ los je dus meestal op door van herkenner te wisselen, niet door een richtingsinstelling te zoeken.

## Lokale modellen wisselen: Manga-CTC, Charspot en andere

**Instellingen → Manga → Manga-OCR** (dezelfde pagina als **Instellingen → Modellen → OCR**) biedt onder „Lokaal OCR-model“ het volgende:

- **Manga-CTC (snel)**: het standaardmodel. Een op manga afgestemd PP-OCRv6-model (in 3.4.0 opgewaardeerd naar Kellenok v0.3) dat elke tekstkolom apart leest; kleine download, snel en **nauwkeurig, ook op pagina's vol furigana**;
- **Charspot small (Japans, nauwkeurig)**: leest een heel blok in één keer en is bij Japanse manga veel nauwkeuriger dan de standaard, maar ongeveer een derde trager en zwakker bij horizontale tekst en zeer lange blokken;
- **Charspot nano (Japans, snelst)**: een mini-Charspot small: 7 MB download, ongeveer vier keer sneller, iets minder nauwkeurig;
- **NAR small (Japans, grote download)**: ongeveer even nauwkeurig als Charspot small, maar trager en met een download van 213 MB; woorden aantikken is minder precies dan bij de andere modellen;
- **PP-OCRv6 medium (Chinees)** en **PP-OCRv5 Koreaans**: voor Chinese en Koreaanse manga; slechter dan de standaard bij Japanse manga;
- **Aangepast model**: „Model toevoegen…“ importeert een gedownload ONNX-PaddleOCR-tekstherkenningsmodel samen met zijn woordenboek (.yml of .txt); Fushi controleert eerst of die twee bij elkaar passen.

De Charspot- en NAR-modellen vallen onder een niet-commerciële licentie (CC BY-NC-SA 4.0). Als furigana steeds in de tekst lekken, zet dan **Furigana negeren** aan (werkt alleen bij op PaddleOCR gebaseerde modellen zoals Manga-CTC; Charspot slaat furigana zelf over). Een wissel geldt voor nieuw gestarte OCR-taken.

Hetzelfde deel kan met verschillende modellen anders uitpakken, dus het loont om er een paar te proberen. Al herkende delen worden na een modelwissel niet automatisch opnieuw verwerkt; gebruik **OCR voor dit deel opnieuw uitvoeren…** in de lezer om het met het nieuwe model over te doen.

Als een model niet wil downloaden, is er **Lokaal model importeren**: druk op „Downloadlinks kopiëren“, download de bestanden zelf in een browser (of verpak ze in een zip) en kies daarna „Bestanden kiezen“ / „Map kiezen“ om te importeren; een bestand met de verkeerde grootte wordt expliciet gemeld met de verwachte en de werkelijke grootte. Modellen die je niet gebruikt kun je met **Modellen verwijderen** wissen om ruimte vrij te maken.

## Engines wisselen: de afwegingen per engine

**Standaard OCR-engine** bepaalt wie de herkenning doet:

- **Lokale ONNX** (getoond als „Lokaal · modelnaam“): de fabrieksinstelling. Volledig offline, met het hierboven gekozen lokale model: het werkpaard voor verticale manga;
- **Automatisch (uploadt nooit naar Lens)**: geeft de voorkeur aan een offline engine die je al hebt ingesteld en uploadt uit zichzelf nooit naar Lens;
- **OCR van apparaat**: de in het systeem ingebouwde tekstherkenning (ML Kit op Android, Apple Vision op iOS / macOS, de systeem-OCR op Windows). Geen download, volledig offline, niets wordt geüpload, maar merkbaar zwakker dan het lokale model bij verticale tekstballonnen en handschrift, dus zie het als terugvaloptie. Op Android is het afhankelijk van Google Play-services en werkt het niet als die ontbreken of zijn uitgeschakeld;
- **Google Lens**: heeft internet nodig en uploadt verkleinde pagina-afbeeldingen naar Google; vóór het herkennen vraagt Fushi om je toestemming en zonder jouw akkoord wordt niets geüpload. Snel en zonder download, maar de kwaliteit is lager dan het lokale model en het is geen officiële openbare API, dus het kan elk moment ophouden te werken. Er is een instelling „Herkenningstaal“;
- **Extern mokuro**: voert je eigen geïnstalleerde mokuro-opdrachtregel uit, alleen op desktop, zie [Wat is mokuro?](/faq/mokuro.nl);
- **Fushi Interconnect-server**: met een ingestelde [Fushi Interconnect](/faq/interconnect.nl)-host doet de gekoppelde server het werk en downloadt dit apparaat helemaal geen model, mits de server het model heeft gedownload; anders krijg je de melding het eerst op de server te downloaden.

Voor de beste nauwkeurigheid kies je een lokaal model; als je apparaat de bottleneck is, gebruik je de interconnect-server; voor een snelle blik is OCR van het apparaat of Google Lens het minste gedoe.

## Onzekere tekst door een AI-model opnieuw laten lezen

De groep „AI-verbetering“ heeft **AI-herkenning** met drie instellingen:

- **Uit** (standaard);
- **Alleen onzekere tekst**: tekstvakken worden nog steeds op het apparaat gedetecteerd en herkend, en alleen vakken met lage betrouwbaarheid worden uitgesneden en naar een visiemodel gestuurd om opnieuw te lezen. Deze instelling vraagt een lokaal model, omdat de andere engines geen betrouwbaarheid doorgeven;
- **Alle tekst**: de tekst van elk vak gaat naar het AI-model.

De uitgesneden tekstvakken worden geüpload naar de provider die onder „Instellingen › AI“ aan manga-OCR is toegewezen en die je daarvoor in rekening brengt; is er geen provider toegewezen, dan wordt er niets verstuurd (een knop „AI-instellingen openen“ brengt je erheen). Het antwoord van het model moet lokale controles doorstaan voordat het de oorspronkelijke tekst vervangt; mislukt dat, dan blijft het resultaat van het apparaat staan. Delen die zijn herkend voordat je dit aanzette, hebben geen betrouwbaarheidsgegevens, dus „Alleen onzekere tekst“ laat ze met rust: herken zo'n deel eerst opnieuw met een lokaal model.

## Snelheid, geheugen en andere controles

- **OCR-taken**: **OCR-taken** in de bovenbalk van het tabblad Manga toont lopende en wachtende herkenningen; je kunt per werk pauzeren, hervatten of annuleren, of „Alles pauzeren“.
- **Parallelle OCR-taken**: standaard „Automatisch (1-2 taken)“; verschillende boeken worden tegelijk herkend, terwijl hoofdstukken van één boek in volgorde worden verwerkt. Meer taken gebruiken meer geheugen; met „Geheugenspaarmodus“ aan draait er hooguit één taak.
- **GPU-status**: op Windows staat er „OCR-versnelling: …“, en als de GPU niet bruikbaar is, zie je waarop is teruggevallen en waarom.
- **Online gelezen hoofdstukken**: ze worden herkend terwijl je leest, maar de resultaten worden niet bewaard; voor stabiele resultaten van het hele deel download je eerst en herken je daarna.
- **Scankwaliteit**: pagina's met lage resolutie of zware compressie zijn voor elke engine lastig. Bestaat er een scherpere uitgave van dezelfde titel, dan helpt het wisselen van versie meer dan aan instellingen draaien; delen die met goede OCR-gegevens als `.mokuro` worden geleverd, kun je ook rechtstreeks importeren.
- **Handgeschreven geluidseffecten, sierlettertypen**: een zwak punt van elke herkenner, dus enkele missers zijn hier te verwachten.

De mangalezer heeft momenteel **geen manier om een kader om een gebied te trekken en alleen dat deel te herkennen**; de herkenning verbeteren komt neer op de stappen hierboven: model wisselen, engine wisselen, AI opnieuw laten lezen en OCR opnieuw uitvoeren. Is de tekst eenmaal herkend, dan volgt de gewone stroom van tikken, opzoeken en kaarten maken, zie [je eerste kaart](/faq/first-card.nl).
