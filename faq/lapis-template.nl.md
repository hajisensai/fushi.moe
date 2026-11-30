---
title: "Wat is het Lapis-kaartsjabloon? Wat komt er in elk veld als Fushi een kaart maakt, en hoe pas ik dat aan?"
description: "Lapis is het Anki-notitietype dat Fushi met één tik aanmaakt onder Instellingen → Kaart aanmaken wanneer Anki je doel is (het bevat Lapis 1.7.0; de standaard Fushi-herhaling gebruikt de nieuwere versie, het notitietype Fushi Card): het woord, de lezing, woordaudio, de bronzin, zinsaudio, screenshot of animatie, toonhoogteaccent, frequentie en bron krijgen elk een eigen veld, en het standaardkaarttype is \"woord + zin\". Pas de veldtoewijzingen aan onder Instellingen → Kaart aanmaken → Veldtoewijzingen en verander het uiterlijk van de kaarten in \"Lapis-kaartstijl\" zonder CSS te schrijven."
category: "Herhalen & kaarten maken"
order: 59.5
date: 2026-11-30
lang: nl
---

Wanneer je in Fushi op de plusknop tikt, is de kaart geen klont tekst: Fushi vult een reeks aparte velden die zijn vastgelegd door een Anki-notitietype (kaartsjabloon) genaamd **Lapis**. Als je weet wat in welk veld komt, begrijp je waarom de kaart eruitziet zoals hij eruitziet en waar je moet zijn als je hem wilt aanpassen. Standaard gebruikt Fushi zijn ingebouwde [Fushi-herhaling](/faq/srs.nl), waarvan de kaarten Fushi Card gebruiken, de nieuwere versie van Lapis (zie het einde van dit artikel); dit artikel is vooral bedoeld voor wie voor Anki heeft gekozen. Voor de installatiestappen (Anki installeren en koppelen aan Fushi) zie [Hoe koppel ik Anki?](/faq/anki.nl); voor het maken van je eerste kaart zie [Hoe maak ik kaarten terwijl ik anime kijk?](/faq/first-card.nl).

## Wat is Lapis?

Lapis is een opensource Anki-notitietype van Ruri, itokatsu en kuri (donkuri/lapis op GitHub), uitgebracht onder GPL-3.0. Het is gemaakt voor de werkwijze van opzoeken en kaarten maken: één kaart bevat het woord, de lezing, definities, voorbeeldzin, zinsaudio en een afbeelding, en de voorkant laat je zo weinig mogelijk zien — het hele plaatje staat op de achterkant.

Fushi levert de voorkant, achterkant en stylesheet van Lapis **1.7.0** ongewijzigd mee, plus een klein blok extra CSS dat opmaakproblemen oplost (zoals een te breed toonhoogteaccent-label of definitielijsten op oudere kaarten die te ver waren ingesprongen). De structuur van het origineel verandert niet.

Om het aan te maken: tik in **Instellingen → Kaart aanmaken** op **„Lapis-deck maken”**. Dat voegt een notitietype genaamd Lapis en een deck genaamd Lapis toe aan Anki en selecteert ze als doel voor het aanmaken van kaarten; de Anki-stap van de installatiewizard begeleidt je bij hetzelfde. Als Anki al Lapis heeft, zegt Fushi „Lapis-notitietype en -deck bestaan al — geselecteerd.” en maakt het geen tweede kopie.

Een Lapis die je zelf hebt geïnstalleerd werkt ook: als de naam van het notitietype „lapis” bevat, of het alle drie de velden `Expression`, `MainDefinition` en `Sentence` heeft, behandelt Fushi het als Lapis en past het de standaardtoewijzingen toe op **velden die nog niet zijn toegewezen**. Velden die je al met de hand hebt toegewezen, blijven met rust.

## Wat zet Fushi in welk veld?

Dit zijn de standaard veldtoewijzingen van Fushi voor Lapis. De linkerkolom is de Anki-veldnaam, de middelste is de plaatshouder van Fushi (precies zo geschreven in **Instellingen → Kaart aanmaken → Veldtoewijzingen**):

| Lapis-veld | Plaatshouder | Wat erin komt |
|---|---|---|
| Expression | `{expression}` | Het trefwoord zelf (woordenboekvorm, bijv. 食べる) |
| ExpressionFurigana | `{furigana-plain}` | Het trefwoord met furigana |
| ExpressionReading | `{reading}` | De lezing |
| ExpressionAudio | `{audio}` | **Woordaudio**, uit de woordaudiobibliotheek die je hebt geïnstalleerd |
| SelectionText | `{popup-selection-html}` | Het deel van een definitie dat je in de opzoekpopup hebt gemarkeerd, met de eigen kleuren en opmaak van het woordenboek |
| MainDefinition | `{glossary-first}` | **Hoofddefinitie**: het woordenboek dat je in de popup lang hebt ingedrukt, of het eerste als je er geen hebt gekozen |
| Sentence | `{sentence}` | **Bronzin**: de regel waarin het woord voorkwam, met het doelwoord vetgedrukt |
| SentenceAudio | `{sentence-audio}` | **Zinsaudio**: de originele audio van die regel in de video, of die zin uit een luisterboek |
| Picture | `{card-image}` | **Kaartafbeelding**: een screenshot of animatie bij video, de omslag bij boeken |
| Glossary | `{glossary}` | Definities uit alle woordenboeken |
| PitchPosition | `{pitch-accent-positions}` | Positie van het toonhoogteaccent (vereist een toonhoogteaccent-woordenboek) |
| PitchCategories | `{pitch-accent-categories}` | Patroon van het toonhoogteaccent (heiban, atamadaka, …) |
| Frequency | `{frequencies}` | De frequenties die elk frequentiewoordenboek meldt |
| FreqSort | `{frequency-harmonic-rank}` | Een samengestelde frequentierang, gebruikt door „Nieuwe kaarten herschikken op frequentie” |
| MiscInfo | `{source-link} {clip-timestamp}` | **Bron**: de titel van het werk (een link terug naar de plek in Fushi) + de tijd van de clip |
| IsWordAndSentenceCard | `x` | Schakelaar voor het kaarttype, zie de volgende sectie |

**Velden die bewust leeg blijven**: DefinitionPicture, SentenceFurigana, Hint, IsClickCard, IsSentenceCard en IsAudioCard. SentenceFurigana leeg laten is wat Lapis zelf aanbeveelt (furigana bij de zin zou je de lezingen op de voorkant tonen); de andere drie `Is…`-velden zijn kaarttypeschakelaars en er mag er maar één tegelijk gevuld zijn.

Nog een paar details:

- **Screenshot of animatie**: kies bij „Videokaart-afbeelding” onder **Instellingen → Kaart aanmaken → Kaartmedia** uit „Schermafbeelding bij delven”, „Schermafbeelding bij ondertitelstart”, „Geanimeerde GIF (ondertitelclip)” of „Videofragment met geluid”. Het animatieformaat kan AVIF, WebP of GIF zijn; „Afbeelding / GIF-kwaliteit” en „Audiokwaliteit” staan op dezelfde pagina.
- **Videofragment met geluid** vereist een notitietype dat video kan afspelen: pas Lapis aan onder „Aanpassing voor video-afspelen” op dezelfde pagina. Zonder die aanpassing valt Fushi terug op GIF + audio en meldt het „Dit notitietype is niet aangepast voor video…”. Als je herhaalt met AnkiMobile op een iPhone, zet „Formaat van videofragment” op MP4 (AnkiMobile kan geen WebM afspelen).
- **Zinsaudio aan het begin of einde afgekapt**: pas „Audio-marge vóór de zin” en „Audio-marge na de zin” aan. De marge loopt nooit door in de vorige of volgende regel.
- **Een regel verdeeld over meerdere ondertitels**: selecteer ze samen in de ondertitellijst voordat je de kaart maakt, en de zin en de audio beslaan dan het hele stuk.
- **Lege velden voor toonhoogteaccent of frequentie**: meestal is het bijbehorende woordenboek niet geïnstalleerd. Het [aanbevolen pakket](/faq/pack.nl) in de installatiewizard bevat Japanse toonhoogteaccent- en frequentiewoordenboeken.

## Hoe wissel ik tussen de vijf kaarttypen van Lapis?

Lapis gebruikt een paar schakelvelden om te bepalen wat de voorkant toont. De regel: **zet iets (volgens afspraak `x`) in hooguit één ervan en laat de rest leeg.**

| Gevulde schakelaar | Voorkant toont |
|---|---|
| Geen | **Woordkaart**: alleen het woord |
| IsWordAndSentenceCard (standaard van Fushi) | **Woord-+-zinkaart**: het woord, met daaronder de bronzin als hint |
| IsSentenceCard | **Zinkaart**: de hele zin — begrijp je hem? |
| IsClickCard | **Klikkaart**: eerst het woord; tik erop (of druk op C) om naar de zin te wisselen |
| IsAudioCard | **Audiokaart**: de zin met zijn audio, het vetgedrukte doelwoord vervangen door [...] |

De standaard van Fushi is woord + zin: geen audio op de voorkant, alleen het woord en de zin waar het uit komt, zodat een herhaling toetst: „als ik dit woord in een echte context zie, weet ik dan de lezing en de betekenis nog?” Waarom de audio niet op de voorkant staat, wordt uitgelegd in [Hoe gebruik ik Anki?](/faq/anki-basics.nl)

Om het kaarttype te wijzigen, ga je naar **Instellingen → Kaart aanmaken → Veldtoewijzingen**, tik je op het veld en typ je `x` in het invoervak of maak je het leeg. (In dat dialoogvenster kun je een plaatshouder uit de lijst kiezen of direct tekst typen — combinaties zoals de twee plaatshouders van MiscInfo schrijf je daar ook.) Veldtoewijzingen gelden alleen voor kaarten die je **vanaf nu** maakt; kaarten die al in Anki staan, moet je in de Anki-browser bewerken.

## Hoe verander ik het uiterlijk van Lapis-kaarten in Fushi?

**Instellingen → Kaart aanmaken → Lapis-kaartstijl** is een editor waarvoor je geen CSS hoeft te schrijven. (Hij verschijnt alleen met AnkiConnect en AnkiDroid; AnkiMobile staat het bewerken van notitietypen niet toe, dus op de iPhone bestaat dit onderdeel niet.)

- **Visuele editor**: bovenaan een live voorbeeld van de Lapis-kaart, om te schakelen tussen voor- en achterkant. Tik op een willekeurig deel van het voorbeeld (woord, lezing, zin, definitievak, hoofddefinitie, …) om het te selecteren en pas daaronder lettergrootte, tekstkleur, achtergrondmarkering, vet, uitlijning, regelhoogte, marge en opvulling, rand en hoekafronding aan.
- **Indeling**: gebruikt de eigen indelingsschakelaars van Lapis, zodat zowel Anki op desktop als op mobiel ze volgt — „Afbeeldingspositie” (links van het woord / rechts van het woord / in de zin), „Zinspositie” (boven / onder de definities) en „Audioknoppen” (naast de lezing / in de zin / onderaan vastgezet).
- **Aangepaste gebieden**: tonen bestaande velden ergens anders op de kaart (bovenaan de kaart, onder het woord, onder de zin, onder de definities, onderaan de kaart). Alleen weergave: er wordt geen Anki-veld toegevoegd of verwijderd.
- **Kaartlettergrootte**, **Aangepaste CSS**, **Geavanceerde CSS**: schaal alle lettergroottes in één keer of voeg je eigen CSS toe (die komt in een beschermd gebruikersgedeelte van de stylesheet).

Er komt niets in Anki terecht totdat je op **„Stijl toepassen op Anki”** tikt, en Fushi maakt eerst een back-up. Merkt Fushi dat het Lapis-sjabloon in Anki met de hand is bewerkt, dan vraagt het eerst om bevestiging („Sjabloon gewijzigd in Anki”) voordat het wordt overschreven. Als er iets kapotgaat, zijn er drie wegen terug: **„Lapis-sjabloon back-uppen”** om zelf een kopie op te slaan, **„Herstellen van back-up”** en **„Lapis terugzetten naar fabrieksinstelling”** (overschrijft de stijl en de voor-/achterkantsjablonen met de ingebouwde versie en zet lettergrootte, aangepaste CSS en aangepaste gebieden terug; je kaartgegevens blijven onaangeroerd).

## Moet ik Lapis gebruiken?

Nee. Kies een ander deck en notitietype in **Instellingen → Kaart aanmaken** en geef daarna elk veld een plaatshouder in „Veldtoewijzingen”. Elke plaatshouder in de tabel hierboven werkt met elk notitietype, en er zijn er meer, zoals „Documenttitel” en „Ondertitelzin”. Houd rekening met het volgende:

- Het **eerste veld** van het notitietype moet zijn toegewezen, anders weigert Anki de kaart („The first field of the selected note type is empty…”);
- als na het wisselen van notitietype geen van de oude toewijzingen bij het nieuwe hoort, weigert Anki de kaart ook — wijs de velden opnieuw toe;
- de editor „Lapis-kaartstijl” begrijpt alleen Lapis; voor andere sjablonen pas je het uiterlijk zelf aan in Anki.

Twijfel je bij Anki, gebruik dan Lapis: het is het standaardsjabloon van Fushi voor Anki, de standaardtoewijzingen werken meteen, „Nieuwe kaarten herschikken op frequentie” kan direct het FreqSort-veld gebruiken, en de stijleditor en back-up/herstel bestaan alleen hiervoor.

## En de Fushi-herhaling?

Bij de standaardinstelling, de ingebouwde Fushi-herhaling ([Kan ik herhalen zonder Anki?](/faq/srs.nl)), gebruiken de kaarten het notitietype **Fushi Card** — de nieuwere versie van het Lapis-sjabloon, met velden die qua betekenis met Lapis overeenkomen en een herhaalgeschiedenis die met de kaart meereist. Als je een oud Lapis-deck van Anki naar de Fushi-herhaling verplaatst, kun je „Oude Lapis-notities omzetten naar Fushi Card” aanvinken.
