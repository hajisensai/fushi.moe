---
title: "Wat maakt RWKV-planning beter? Waarom blijven kaarten terugkomen en stapelen de herhalingen zich op?"
description: "RWKV is de standaardplanner van Fushi-herhaling. Hij voorspelt het onthouden duidelijk beter dan FSRS en SM-2 en heeft geen training van parameters nodig. Kaarten die de hele dag blijven rondgaan, geen ruimte voor nieuwe kaarten, duizenden herhalingen vlak na het overschakelen: bijna altijd staat de beoogde retentie te hoog (bijvoorbeeld de standaard 90% van Anki overgenomen). Dit artikel legt uit waarom en wat je moet aanpassen."
category: "Herhalen & kaarten maken"
order: 55.6
date: 2026-11-30
lang: nl
---

Stapels in [Fushi-herhaling](/faq/srs.nl) worden standaard gepland door **RWKV**. Dit artikel legt eerst uit waarom we het iedereen aanraden en beantwoordt daarna de vragen die na het overschakelen het vaakst opkomen.

## Waarom RWKV in plaats van FSRS of SM-2?

**RWKV volgt je brein**: het leert uit je hele herhalingsgeschiedenis hoe jij onthoudt en vergeet, terwijl FSRS en SM-2 intervallen berekenen met een vooraf opgestelde formule.

Een planner heeft één taak: **correct raden of je een kaart op dit moment nog weet**. Raadt hij goed, dan mis je nooit een kaart die je nodig hebt en worden kaarten die je al kent niet voor niets opnieuw geoefend. De openbare benchmark [srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark) vergelijkt algoritmen op de herhalingsgeschiedenissen van tienduizend echte Anki-gebruikers. In de tabel met herhalingen op dezelfde dag (in totaal 519 miljoen herhalingen):

| Algoritme | Log Loss (lager is beter) | AUC (hoger is beter) |
|---|---|---|
| **RWKV** | **0.2660** | **0.8450** |
| FSRS-7 (geoptimaliseerd op jouw gegevens) | 0.3206 | 0.7475 |
| FSRS-7 (standaardparameters) | 0.3399 | 0.7283 |
| FSRS-6 (geoptimaliseerd op jouw gegevens; het FSRS van Anki, standaard uit en diep in de stapelopties in te schakelen) | 0.3842 | 0.6830 |
| SM-2 (wat Anki standaard gebruikt)¹ | 0.8144 | 0.5605 |

<p class="table-note">¹ De tabellen in de README van srs-benchmark vermelden SM-2 niet. Deze rij is berekend uit de resultaten per gebruiker in de repository (<code>result/SM2-short-secs.jsonl</code>), gewogen naar aantal herhalingen. De methode wijkt iets af van die van de rijen erboven, maar het verschil is veel te groot om de conclusie te veranderen.</p>

> Tenzij je FSRS zelf inschakelt, plant Anki nog steeds met SM-2: een vaste formule van ruim 30 jaar geleden die helemaal niets van je geschiedenis leert.

**Het is niet eens close.** Van de 6e naar de 7e generatie won FSRS 0,065 AUC; RWKV loopt 0,098 voor op FSRS-7, anderhalf keer zoveel als een hele FSRS-generatie, en ook de voorsprong in Log Loss komt dicht in de buurt van een hele generatie. FSRS stelt generatie na generatie de parameters van een formule bij; RWKV kiest een totaal andere route: in plaats van per kaart één vergeetcurve te fitten, leest een neuraal netwerk rechtstreeks je hele herhalingsgeschiedenis.

Waar het verschil vandaan komt:

- **Het leest je hele geschiedenis, niet alleen deze ene kaart.** FSRS bewaart twee of drie getallen per kaart (stabiliteit, moeilijkheid) en kijkt alleen naar de herhalingen van die kaart. RWKV is een neuraal netwerk dat al je herhalingen op volgorde leest en de kaart, de zusterkaarten van dezelfde notitie, de stapel en hoe het je de laatste tijd over het geheel gaat bijhoudt. Een recente dip, een stapel die over het algemeen moeilijk is, een zusterkaart van hetzelfde woord die je net fout had: alles telt mee.
- **Geen training, vanaf dag één nauwkeurig.** FSRS heeft genoeg eigen herhalingen nodig om zijn parameters te kunnen optimaliseren en draait tot dan op standaardwaarden. De gewichten van RWKV zijn getraind op duizenden andere gebruikers; in de bovenstaande benchmark **heeft het de beoordeelde gebruikers nooit gezien**, en toch is het nauwkeuriger dan FSRS dat op de eigen gegevens van die gebruikers is geoptimaliseerd.
- **Herhalingen op dezelfde dag worden ook goed voorspeld.** De voorsprong van RWKV is het grootst in de tabel met herhalingen op dezelfde dag: wanneer een foutieve kaart terugkomt, wordt berekend uit de schatting van het onthouden, niet uit vaste leerstappen.
- **Het past zich aan aan hoe het vandaag gaat.** Elk antwoord werkt het bij, en hoe je andere kaarten beantwoordt verandert wanneer een kaart terugkomt; vervaldata liggen niet vast op het moment dat je antwoordt.
- **Het kijkt ook hoe lang je erover deed.** Een trage, aarzelende „Goed” en een onmiddellijke „Goed” zijn voor RWKV niet hetzelfde.

De standaard van Fushi is een kleiner model uit dezelfde lijn, afgestemd op geheugenbesparing op telefoons (de auteurs maten een Log Loss van ongeveer 0.277 bij achtergehouden gebruikers, hetzelfde niveau als de tabel; de testsets verschillen, dus de cijfers zijn niet rechtstreeks vergelijkbaar). Het rekent op alle vijf de platforms bitgetrouw hetzelfde uit, zodat apparaten die dezelfde herhalingsgeschiedenis synchroniseren dezelfde wachtrij opbouwen.

De nadelen, eerlijk gezegd:

- Herhaalkaarten **hebben geen vaste vervaldatum**; wanneer ze verschijnen verschuift met je algehele toestand, dus „hoeveel morgen” is minder duidelijk dan bij FSRS.
- **Beoogde retentie betekent iets anders dan in FSRS, en je FSRS-instelling overnemen kan de herhalingen in zeer korte tijd laten exploderen** — de meeste vragen hieronder komen hieruit voort.
- **Nauwkeurige voorspellingen betekenen geen minder herhalingen.** De benchmark meet alleen hoe goed elk algoritme raadt, dus RWKV kan zijn score niet verhogen door extra herhalingen in te plannen. Het belooft ook geen minder herhalingen dan FSRS, en er bestaat geen omrekening als „RWKV op 80% is gelijk aan FSRS op 80%”.

## Hoe beslist RWKV welke kaarten het toont?

Begrijp dit en de rest van de pagina volgt vanzelf:

1. Telkens als het de wachtrij opbouwt, berekent RWKV voor elke herhaalkaart **de kans dat je hem nu goed beantwoordt** (het onthouden).
2. Kaarten waarvan het onthouden **op of onder de beoogde retentie** ligt, worden getoond, de laagste eerst; de rest niet. **Vervaldata worden genegeerd.**
3. Een kaart die je vandaag al hebt beantwoord, komt pas terug na **5 andere antwoorden in dezelfde stapelgroep en 30 seconden** (de standaardwaarden van „Herhalingen op dezelfde dag”).
4. Standaard geldt **eerst herhalingen, dan nieuwe kaarten**: nieuwe kaarten komen pas als de herhalingen op zijn.
5. „Herhalingen per dag” is het stoppunt van vandaag, standaard geteld in antwoorden.

De sleutel is punt 1: de schatting van het onthouden door RWKV **begint niet op 100% om daarna af te nemen.** Zelfs direct na een goed antwoord schat het het onthouden dicht bij je werkelijke slagingspercentage voor kaarten als deze.

## Dezelfde twaalf kaarten komen de hele dag terug en ik kom nooit bij nieuwe kaarten. Waarom?

Bijna altijd omdat **je beoogde retentie hoger is dan je werkelijke slagingspercentage voor die kaarten**.

Wat je kunt doen:

1. **Zet de beoogde retentie op 60–80%.** Het voordeel van 90% is vooral psychologisch: je komt zelden een kaart tegen die je niet kunt oproepen, dus je vraagt je minder af of er iets mis is met je geheugen of met de app. Maar bij het herhalen twee tot vier van de tien kaarten niet weten is normaal en hoort zo te zijn — dat is precies het juiste moment om te herhalen. Als je elke kaart onthoudt, herhaal je te vroeg en besteed je meer tijd dan nodig.
2. **Zet „Nieuwe kaarten en herhalingen” op „Gemengd” of „Nieuw eerst”** (stapelinstellingen), zodat er ook op dagen met veel herhalingen nieuwe kaarten komen. RWKV-stapels korten nieuwe kaarten niet in vanwege de herhaallast; ze tonen altijd het volledige aantal van „Nieuwe kaarten per dag”.
3. **Zie „Herhalingen per dag” als het stoppunt van vandaag**: stop als je het haalt en laat de rest voor morgen.
4. Voor die ene kaart die je gewoon niet kunt onthouden: **Opschorten** of **Verwijderen**. Elke stapel heeft een paar kaarten die nooit blijven hangen; dat is normaal en overkomt iedereen.

## Komt het doordat ik alleen „Goed” druk en nooit „Makkelijk”?

**In principe niet.** RWKV leert van je eigen knopgewoonten: als je alleen „Opnieuw” en „Goed” gebruikt, leest het je via die twee knoppen. Daarom biedt Fushi „Knoppen ‘Moeilijk’ en ‘Makkelijk’ verbergen” — met maar twee knoppen werken is helemaal prima. De regel is: **druk „Goed” als je het wist, „Opnieuw” als je het niet wist.** Druk niet op „Makkelijk” alleen om een kaart kwijt te raken; dan overschat het je. Gebruik evenmin „Moeilijk” in plaats van „Opnieuw”: „Moeilijk” betekent dat je het met moeite wist. Als je „Moeilijk” indrukt terwijl je de kaart eigenlijk niet wist, denkt het model dat je het onthouden had.

De echte reden dat kaarten blijven terugkomen staat in de vorige paragraaf.

## Ik druk vaak op „Opnieuw”. Denkt RWKV dat ik slecht ben en overspoelt het me met herhalingen?

Half waar. Naast elke kaart houdt RWKV ook de hele stapel en je recente algehele prestaties bij. Veel „Opnieuw” in één stapel vertelt het dat de stapel over het algemeen moeilijk is, dus **het onthouden van de andere kaarten in die stapel wordt ook lager geschat**, meer kaarten vallen onder het doel en de herhalingen nemen toe.

Het straft je niet; het schat eerlijk in dat je kans om deze kaarten nu goed te hebben laag is. Druk „Opnieuw” als je het fout hebt. „Goed” drukken om de werklast te verminderen maakt zijn schattingen onjuist en je mist kaarten precies wanneer ze herhaald moeten worden. Over de werklast zelf: zie de vorige paragraaf.

## Bij FSRS zijn twee keer „Goed” genoeg om een kaart voor de dag af te ronden. Waarom toont RWKV hem na vier of vijf nog?

Bij FSRS is een kaart klaar voor de dag door de **leerstappen**: een paar keer „Goed” loodst hem door de stappen, hij studeert af en wordt dagen later gepland. Dat is een vaste regel, los van of je de kaart echt kent.

Op het moment van afstuderen begint de vergeetcurve van FSRS op 100%: het houdt geen rekening met of de kaart moeilijk is of dat je hem echt geleerd hebt. Een paar dagen later kun je hem alsnog fout hebben; je ziet dat vandaag alleen niet.

RWKV gebruikt geen stappen. Het schat eerlijk in hoe waarschijnlijk het is dat je de kaart iets later nog goed hebt. Zolang die schatting onder het doel ligt, kan de kaart nog dezelfde dag terugkomen (telkens met minstens 5 andere antwoorden en 30 seconden ertussen). Als je hem na vier of vijf keer „Goed” nog ziet, betekent dat dat je hem, voor zover het kan beoordelen, echt nog niet beheerst.

De kern van het probleem is dus niet het algoritme maar die paar kaarten: te moeilijk, te veel op andere kaarten lijkend, of met een zwakke voorbeeldzin. In plaats van de beoogde retentie steeds verder te verlagen, pak je de kaarten aan — **Opschorten** of **Verwijderen**, of maak ze opnieuw met een beter voorbeeld. Houd de beoogde retentie op 60–80%.

Verder wordt voor RWKV-stapels aangeraden om **Leerstappen** en **Herleerstappen** leeg te laten en RWKV te laten beslissen wanneer een foute kaart terugkeert; stapels die stappen uit een Anki-preset hebben meegenomen, tonen een waarschuwing in de instellingen.

## Ik ben net overgestapt op RWKV (of heb de app vandaag voor het eerst geopend) en er verschenen honderden of duizenden herhalingen. Wat is er gebeurd?

RWKV **negeert de oude vervaldata**. Op het moment dat je overschakelt, komen alle herhaalkaarten met een onthouden onder het doel in één keer in aanmerking — ook kaarten die FSRS dagen of weken vooruit had gepland. Hoe hoger de beoogde retentie, hoe meer er tegelijk verschijnen. Daarom schrokken mensen die bij 80% overstapten van het aantal herhalingen.

Wat je kunt doen:

- Verlaag eerst de beoogde retentie naar 60–80%; het aantal daalt meteen.
- Houd de daglimiet voor herhalingen aan (standaard 200 antwoorden) en stop elke dag als je de limiet haalt. De achterstand is in een paar dagen weg, en de kaarten vooraan zijn altijd degene die je het meest waarschijnlijk vergeet.
- „Minimum aantal herhalingen per dag” (standaard 40 voor nieuwe stapels) vult herhalingen aan wanneer RWKV denkt dat je alles weet; het heeft niets te maken met een plotselinge vloed.

## Het aantal verschuldigde kaarten verandert na elk antwoord en gaat soms omhoog. Waarom?

Dat is normaal. Het aantal verschuldigde kaarten is **een momentopname van nu**: na elk antwoord schat RWKV de herinnering van je andere kaarten opnieuw in aan de hand van hoe dat antwoord ging („RWKV-wachtrij elke N antwoorden bijwerken” in de stapelinstellingen staat standaard op 1, dus het rekent na elk antwoord op de achtergrond opnieuw en de nieuwe schattingen gelden vanaf de volgende kaart). Antwoord je beter dan verwacht, dan stijgen sommige kaarten boven het doel en vallen vanzelf uit de wachtrij; antwoord je slechter, dan zakken er meer onder het doel en komen erbij.

Dus 3.000 verschuldigde kaarten betekent niet dat je 3.000 keer moet antwoorden om ze weg te werken: het kan veel sneller dan één per antwoord dalen, of juist stijgen. Een sprong van 1.000 naar 3.000 betekent ook niet dat je werkelijke werklast verdrievoudigd is.

Zie het aantal verschuldigde kaarten als richtlijn, niet als een getal dat je vandaag op nul moet brengen: stop als je „Herhalingen per dag” haalt en laat de rest voor morgen. Minder herhalen kan betekenen dat je een kleiner deel van je kaarten onthoudt; hoe je herhaaltijd en retentie afweegt, is aan jou.

## Ik weet alles, waarom worden er toch kaarten getoond?

Controleer **Minimum aantal herhalingen per dag** in de stapelinstellingen: tot je vandaag zoveel hebt herhaald, vult het aan vanaf de kaarten met het laagste onthouden, ook als alle kaarten boven het doel liggen. Nieuwe stapels hebben standaard 40 (een vijfde van de daglimiet voor herhalingen); zet het op 0 als je dit niet wilt.

## De herinnering van een kaart ligt onder de beoogde retentie, maar hij verschijnt niet. Is dat normaal?

Meestal wel. Controleer eerst deze gevallen:

- **Je kijkt niet naar de herinnering van RWKV.** „Retentie” in „Bladeren” wordt berekend met de vergeetcurve van FSRS (de FSRS-7-geheugenstatus die op de achtergrond wordt bijgehouden), niet door RWKV. RWKV-stapels rangschikken alleen op de eigen schatting van RWKV, en die twee kunnen ver uiteenlopen: FSRS kan 60% zeggen terwijl RWKV 85% schat. De cijfers van RWKV staan in het RWKV-paneel op de startpagina, onder „Herinnering op dit moment” en „Onder doel”.
- **Je hebt hem vandaag al beantwoord.** „Herhalingen op dezelfde dag” houdt de kaart vast tot er in de stapels met dezelfde instellingen 5 andere antwoorden zijn gegeven en 30 seconden voorbij zijn. Ontbreekt alleen nog tijd, dan komt hij vanzelf; ontbreken er nog antwoorden, beantwoord dan eerst andere kaarten.
- **De „Herhalingen per dag” van vandaag zijn op** (de limiet van een bovenliggende stapel telt ook mee). Kaarten die in aanmerking komen, komen met de laagste herinnering eerst; wat boven de limiet valt, wacht tot morgen.
- **De kaart is opgeschort of begraven** („Opschorten” / „Begraven tot morgen”): hij verschijnt niet, hoe laag zijn herinnering ook is.
- **Je herhaalt een andere stapel.** Een herhaling die vanuit een substapel start, toont alleen kaarten uit die substapel.

## „Onder doel” op de startpagina komt niet overeen met het aantal verschuldigde kaarten van de stapel, en twee apparaten verschillen een kaart of twee?

„Onder doel” in het RWKV-paneel op de startpagina is **hoeveel kaarten nu onder het doel liggen** — een meting. Het aantal verschuldigde kaarten van de stapel is **wat vandaag daadwerkelijk in de wachtrij staat**: het telt de kaarten op die door „Minimum aantal herhalingen per dag” zijn aangevuld en trekt kaarten af die je net hebt beantwoord en die wachten, en kaarten die door de daglimiet zijn afgekapt. De twee getallen zijn bedoeld om te verschillen.

Als twee apparaten een kaart of twee verschillen, is dat meestal een kaart die precies op de doellijn zit en door een klein tijdverschil eroverheen gaat. Controleer ook of beide apparaten in de stapelinstellingen dezelfde **Modelgrootte** gebruiken.

## Leest RWKV wat er op mijn kaarten staat?

Nee. Het leest alleen je herhalingsgegevens: welke knop je indrukte, hoe lang het sinds de vorige herhaling was, hoe lang je over het antwoord deed, of de kaart in de leer- of herhaalfase zat, en bij welke kaart, notitie, stapel en preset elk antwoord hoort. De tekst, afbeeldingen en audio op je kaarten worden er nooit aan gegeven.

Het „traint” ook niet op je apparaat. De gewichten van het model zijn vooraf getraind; Fushi leest alleen je herhalingsgeschiedenis om zijn beeld van je geheugen bij te werken. Je hoeft dus niet te wachten tot het genoeg gegevens heeft verzameld of je eerst „leert kennen”.

## Hebben herhalingen in de ene stapel invloed op andere stapels?

Ja. RWKV leest elke herhaling in elke stapel van hetzelfde profiel en weet uit welke stapel en preset elke herhaling komt. Zo kan het je algehele toestand gebruiken (bijvoorbeeld een recente dip over de hele linie) en toch een moeilijke stapel van een makkelijke onderscheiden. Het is ook de reden waarom vaak „Opnieuw” drukken de herinnering van andere kaarten in dezelfde stapel verlaagt, zoals hierboven beschreven.

Dit is een deel van waarom het nauwkeurig is, en normaal hoef je niets te scheiden. Wil je echt dat twee sets kaarten elkaar helemaal niet beïnvloeden, zet ze dan in verschillende profielen: elk profiel heeft zijn eigen kaarten, herhalingsgeschiedenis en RWKV-status.

## Als ik voorlopig terugga naar FSRS-7, verlies ik dan iets?

Nee. RWKV-stapels houden de FSRS-7-geheugentoestand en vervaldatum van elke kaart op de achtergrond bij, dus nadat je het **Planningsalgoritme** van de stapel op FSRS-7 hebt gezet, plant hij vanaf die vervaldata. Je herhalingsgeschiedenis blijft volledig bewaard, en als je terugschakelt naar RWKV, wordt alles opnieuw daaruit berekend.

## Aanbevolen instellingen in één oogopslag

| Instelling (stapelinstellingen) | Aanbeveling | Waarom |
|---|---|---|
| Beoogde retentie | 60–80%; niet de standaard 90% van Anki | De herinnering van RWKV begint niet bij 100% om dan te dalen; zelfs direct na een goed antwoord ligt ze in de buurt van je echte slagingspercentage. Zet je het doel daarboven, dan liggen net beantwoorde kaarten nog steeds eronder, komt dezelfde groep steeds terug en ontploffen de herhalingen. Twee tot vier van de tien vergeten bij het herhalen is het normale ritme |
| Herhalingen per dag | Standaard 200 antwoorden, 10 keer de standaard nieuwe kaarten per dag (20); als je de limiet voor nieuwe kaarten wijzigt, schaal je deze in dezelfde verhouding mee | Het aantal te herhalen kaarten van RWKV verandert terwijl je antwoordt en er zakken steeds kaarten onder het doel; zonder limiet ga je misschien door zonder ooit te stoppen. De limiet is het stoppunt van vandaag: kaarten komen met de laagste herinnering eerst; stop als je hem haalt en laat de rest voor morgen |
| Leerstappen / Herleerstappen | Leeg laten | Stappen zijn een vaste regel: antwoord vaak genoeg en de kaart studeert af. Ze worden meestal alleen gebruikt door planners op basis van vervaldatum, zoals FSRS. RWKV schat zelf in wanneer een gemiste kaart terug moet komen; laat je de stappen leeg, dan geef je dat moment volledig aan hem over |
| Minimum aantal herhalingen per dag | Standaard 40, een vijfde van de daglimiet voor herhalingen. Totdat je vandaag zoveel herhalingen hebt gedaan, wordt aangevuld met de kaarten met de laagste herinnering, ook als alle kaarten boven het doel liggen; zet op `0` als je dat niet wilt | RWKV werkt zijn schattingen alleen bij op basis van nieuwe antwoorden. Direct na het wegwerken van een achterstand toont het bijvoorbeeld misschien maar een dozijn of twee kaarten per dag; beantwoord je er te weinig, dan krijgt het geen nieuwe informatie en komen latere kaarten ook niet boven. Als je dagelijks minstens 25–50 kaarten met de laagste herinnering beantwoordt, krijgt het een verse steekproef en komen de kaarten die herhaald moeten worden langzaam door |
