---
title: "Hoe werken de studiestatistieken van Fushi? Hoe worden leestijd, gelezen tekens, opzoekingen en kaarten geteld?"
description: "Open het „Statistiekcentrum” (het staafdiagrampictogram) in de bovenste werkbalk van het startscherm: de tabbladen Overzicht / Lezen / Kijken / Game tonen studietijd, gelezen tekens, leessnelheid (tekens/uur), opzoekingen, gemaakte kaarten en favorieten, plus een studiekalender en elke immersiesessie; als Fushi-herhaling aanstaat, verschijnt ook een tabblad Bekijken. Lezen telt niet meer mee na 10 minuten zonder invoer (instelbaar) en video telt alleen de eerste keer kijken; het uur waarop een nieuwe dag begint, het verwijderen van foute records en synchronisatie over meerdere apparaten zijn allemaal in te stellen. Alle statistieken blijven op je apparaat."
category: "Leermethode"
order: 404.5
date: 2026-11-30
lang: nl
---

Wat mensen het vaakst laat stoppen met immersie, is het gevoel dat ze geen vooruitgang boeken. Fushi houdt op de achtergrond de boeken voor je bij: hoeveel minuten anime je hebt gekeken, hoeveel tekens lightnovels je hebt gelezen, hoeveel woorden je hebt opgezocht, hoeveel kaarten je hebt gemaakt. De cijfers zijn niet om mee te pronken; ze laten je dingen zien als „deze week heb ik twintigduizend tekens meer gelezen dan vorige week” of „mijn leessnelheid is gestegen van drieduizend naar vierduizend tekens per uur” — vooruitgang die je op gevoel nooit zou merken.

Alle statistieken blijven op je eigen apparaat: geen account, niets wordt geüpload (zie [Waar worden mijn gegevens opgeslagen?](/faq/data.nl)).

## Waar je je statistieken vindt

- **Bovenste werkbalk van het startscherm → Statistiekcentrum** (het staafdiagrampictogram). Dit is de belangrijkste ingang.
- **In de lezer**: druk op `I` of open „Boekstatistieken” in het menu om de huidige sessie, de resterende tijd voor het hoofdstuk / boek en de totale tijd, tekens, opzoekingen en kaarten van het boek te zien; „Volledige records openen” springt naar het tabblad Lezen van het Statistiekcentrum.
- Als je het startscherm onder de functiemodules hebt uitgezet: **Instellingen → Systeem en info → Snelle toegang → Statistiekcentrum**.

Het Statistiekcentrum heeft bovenaan vier tabbladen: **Overzicht**, **Lezen**, **Kijken** en **Game**. Overzicht telt de drie domeinen bij elkaar op; de andere drie behandelen elk één soort media. Met [Fushi-herhaling](/faq/srs.nl) aan is er een vijfde tabblad **Bekijken** met aantallen herhalingen, retentie, modelkalibratie en UM+-grafieken; het gebruikt eigen bereiken (1 maand / 3 maanden / 1 jaar / alles), en de bereikbalk en telregels hieronder gelden er niet voor.

## Wat er in het Statistiekcentrum staat

Alle vier de tabbladen hebben dezelfde indeling, van boven naar beneden:

1. **Studiekalender**: een kalender die per dag is gearceerd — hoe donkerder, hoe meer je hebt gestudeerd; tik op een dag om naar de gegevens van die dag te schakelen. De rij „Afgelopen week” erboven toont met vlammen op welke van de laatste 7 dagen je hebt gestudeerd.
2. **Bereikbalk**: kies **Dag / Week / Maand / Jaar / Altijd / Aangepast** en stap met „Vorige periode / Volgende periode”; als je eenmaal in het verleden bent gestapt, brengt een knop „Vandaag / Deze week / Deze maand / Dit jaar” je terug. Weken beginnen op maandag; met „Aangepast” kies je willekeurige begin- en einddata.
3. **Tijdgrafiek van het bereik**: een staafdiagram van de studietijd van elke dag in het bereik (per week of maand als het bereik lang is).
4. Kaart **Geselecteerd bereik**: de **tekens**, **tijd**, **actieve dagen**, **opzoekingen**, **gemaakte kaarten**, **favoriete** woorden en **favoriete** zinnen van het bereik; het tabblad Kijken toont ook voltooide afleveringen en het tabblad Game de speelsessies. Overal waar gelezen wordt, zie je de **leessnelheid** in tekens/uur.
5. **Analyse** (een inklapbaar onderdeel op de tabbladen Lezen en Kijken): het tabblad Lezen heeft trends, een snelheidsoverzicht (gewogen gemiddelde snelheid, snelste / langzaamste dag, typische dag) en een uitsplitsing per bron (romans / manga / PDF); het tabblad Kijken heeft een verdeling per uur.
6. **Recente sessies**: je laatste studiesessies; „Alle sessies” toont de volledige geschiedenis.
7. **Uitsplitsing per titel**: hoe lang en hoeveel tekens voor elk boek, elke serie en elke game, te sorteren op tijd, tekens of snelheid; tik op een rij om de sessielijst van die titel te zien.

Met de widget **Dagdoel** op het startscherm kun je een „Doel instellen”: een dagelijks, wekelijks of maandelijks doel in tekens (of woorden), waarbij lezen, videoondertitels en galgame-dialogen samen worden geteld. Sinds 3.4 kunnen doelen per taal worden ingesteld en tellen dan alleen content in die taal; op Android kan het doel ook als widget op je startscherm staan.

## Hoe elk getal wordt geteld

Als je de regels kent, lees je de cijfers goed.

**Leestijd (romans / PDF / manga)**

- De timer loopt alleen terwijl je echt leest. Na een tijdje zonder pagina's omslaan, scrollen enzovoort stopt hij met tellen — stel dit in onder **Instellingen → Algemeen → Studietimer → Inactiviteitstime-out**; de standaardwaarde is 10 minuten.
- Overschakelen naar een andere app of een menu of paneel op volledig scherm openen stopt de timer; het opzoekpopupvenster en het kaartdialoogvenster doen dat niet, omdat ze bij het lezen horen.
- **Start van leestimer** (zelfde groep): **Bij openen** (standaard), **Na omslaan van pagina** (een boek openen telt nog niet; het begint zodra je voorbij de eerste pagina bladert of een luisterboek begint te spelen) of **Handmatig**. Je kunt op elk moment pauzeren / hervatten met de timerknop in de lezer of de toets `P`.

**Gelezen tekens / pagina's**

- Een pagina telt als „gelezen” op het moment dat je er **vanaf bladert**. Een boek openen, even kijken en weer sluiten voegt geen tekens toe.
- Teruggaan trekt het in; weer vooruitgaan herstelt het als een vereniging — dezelfde pagina heen en weer lezen telt één keer, en delen die je oversloeg tellen niet.
- Zo weerspiegelt de „leessnelheid (tekens/uur)” hoeveel je echt gelezen hebt. De snelheid wordt pas getoond als er minstens 1 minuut aan gegevens is.

**Kijktijd (video / anime)**

- Hij volgt de afspeelstatus: afspelen telt, pauze niet; als je naar een ander venster overschakelt terwijl de video doorspeelt, telt het nog steeds.
- **Alleen de eerste keer dat je een stuk ziet telt**: de vorige regel opnieuw afspelen, terugslepen om opnieuw te kijken of dezelfde aflevering de volgende dag nog eens kijken voegt geen tijd toe; stukken die je overslaat door vooruit te spoelen tellen ook niet. Bij een aflevering van 24 minuten is de kijktijd dus maximaal 24 minuten, hoe vaak je hem ook helemaal beluistert. Regels herhalen voor intensief luisteren is een goede gewoonte — het wordt alleen niet dubbel geteld.
- Video van mediaservers zoals Jellyfin / Emby en van gekoppelde apparaten wordt ook geteld.

**Games**

- Galgame-dialogen die de teksthook op Windows vastlegt, tellen mee bij de tekens; speeltijd wordt per gamesessie vastgelegd en sessies korter dan 60 seconden worden niet opgeslagen.

**Muziek**

- Met „Luisteren meetellen als studietijd” aan onder **Instellingen → Algemeen → Studietimer** tellen ook luistertijd en liedtekst-tekens van [muziek](/faq/music.nl) mee (elke regel één keer); met de optie uit tellen alleen de stukken waar je een woord opzocht, een kaart maakte of op de liedtekstpagina een lus draaide.

**Opzoekingen, kaarten en favorieten**

- Elke opzoeking, kaart en favoriet woord of favoriete zin in de lezer, de videospeler of een game wordt vastgelegd bij die titel en datum.

## Wanneer begint „vandaag”?

Tot 2 uur 's nachts anime gekeken — is dat vandaag of gisteren? Tik op een willekeurig statistiektabblad aan het rechteruiteinde van de bereikbalk op **Statistiekinstellingen** en stel **Dag begint om** in (een heel uur van 0 tot 23, standaard 0). Bij 4 wordt studeren om 2 uur 's nachts bij de vorige dag gerekend.

Let op: alleen records die na de wijziging zijn geschreven gebruiken de nieuwe grens; de bestaande geschiedenis wordt niet opnieuw ingedeeld.

Hetzelfde dialoogvenster heeft **Statistieken wissen**, dat het domein van het huidige tabblad wist (alle drie in Overzicht). Het wissen van statistieken raakt je favoriete woorden en zinnen, je kaarten (in Fushi-herhaling of Anki) en je gamebibliotheek niet, maar kan niet ongedaan worden gemaakt.

## Fouten herstellen

- **Een foute sessie verwijderen**: zoek hem op onder „Recente sessies” of in de sessielijst van een titel en kies **Sessie verwijderen** — bijvoorbeeld als je een boek open liet staan, ging eten en een erg lange inactiviteitstime-out had ingesteld.
- **Sessie bewerken**: wijzig de datum van een sessie (de hele sessie verschuift; het tijdstip van de dag blijft gelijk) en het aantal tekens.
- **De statistieken van één titel verwijderen**: „Statistieken verwijderen” verwijdert de tijd, tekens en aantallen opzoekingen / gemaakte kaarten van dat item; favoriete woorden en zinnen blijven behouden.
- „Alle sessies wissen” wist elk sessierecord en vraagt twee keer om bevestiging.

## Meerdere apparaten en profielen

- **Profielen zijn gescheiden**: schakel je naar een ander profiel, dan toont het Statistiekcentrum alleen de cijfers van dat profiel (de statistiekinstellingen zeggen „Alleen statistieken van profiel … worden getoond”). Handig om twee talen op één apparaat te leren of het met je gezin te delen.
- **Met Fushi-apparaten koppelen**: „Statistieken delen” onder „Delen met gekoppelde apparaten” (lees- en kijktijd, aantallen tekens, tellers voor opzoekingen en gemaakte kaarten) staat standaard aan, zodat de statistieken van telefoon en computer in beide richtingen worden samengevoegd (zie de [gids voor apparaten koppelen](/faq/interconnect.nl)).
- **Met cloudsynchronisatie**: **Instellingen → Synchronisatie & back-up → Wat te synchroniseren → Statistieken synchroniseren**. Beide kanten hebben een profiel met dezelfde naam nodig om de statistieken te laten aansluiten.
- Gamestatistieken verlaten het apparaat nooit.
- Back-upbestanden kunnen ook statistieken bevatten; zie [Hoe maak ik een back-up van mijn gegevens en migreer ik ze?](/faq/backup.nl)
- Kom je van **Hoshi Reader**? „Import van derden” neemt ook de leesstatistieken mee.

## De cijfers benutten

Enkele praktische suggesties:

- **Kijk naar de trend, niet naar losse dagen**: een dag met maar 10 minuten is prima; kijk of de staven in de maandweergave over het geheel stijgen.
- **Leessnelheid is het beste signaal van vooruitgang**: bij lightnovels van vergelijkbare moeilijkheid betekent een gestaag stijgend aantal tekens/uur dat je lezen automatisch wordt.
- **Opzoekingen ÷ tekens** geeft grofweg weer hoe moeilijk de content voor je is: minder opzoeken naarmate je verder komt in hetzelfde werk is normale vooruitgang; blijft het hoog, overweeg dan makkelijkere content — zie [begrijpelijke input](/faq/comprehensible-input.nl).
- **Overdrijf het niet met kaarten**: hoeveel kaarten per dag zinvol zijn, staat in [Hoeveel kaarten moet ik per dag maken?](/faq/cards-per-day.nl)
- Wil je jezelf met anderen vergelijken, probeer dan de experimentele ranglijst („Ranglijst” in de werkbalk van het startscherm); er wordt niets geüpload totdat je je aanmeldt.
