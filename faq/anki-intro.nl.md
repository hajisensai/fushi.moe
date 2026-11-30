---
title: "Wat is Anki? Welke installeer ik? Hoe ziet een kaart eruit en hoe herhaal ik?"
description: "Fushi gebruikt standaard de ingebouwde Fushi-herhaling; Anki is het alternatief. Anki is gratis software voor gespreide herhaling (SRS): als je ervoor kiest, maakt Fushi kaarten van opgezochte woorden en plant Anki de herhalingen op basis van je vergeetcurve. Installeer op desktop de officiële versie van apps.ankiweb.net (verouderde downloads van derden breken het importeren), AnkiDroid op Android en het betaalde AnkiMobile op iOS. Inclusief wat voor- en achterkant van de Lapis-kaart tonen en de dagelijkse herhaalroutine."
category: "Herhalen & kaarten maken"
order: 56.7
date: 2026-11-30
lang: nl
---

## Wat Anki is

**Anki** (van het Japanse 暗記, „uit het hoofd leren") is gratis software voor **gespreide herhaling** (SRS): je maakt kaarten van wat je wilt onthouden en Anki laat elke kaart opnieuw zien vlak voordat je hem zou vergeten. Kaarten die je goed kent komen steeds minder vaak, kaarten die je blijft missen komen vaak terug. Maximaal onthouden met minimale herhaaltijd: gespreide herhaling is het ene stuk „actief studeren" waar immersie-leren niet zonder kan, en het is wat Fushi-herhaling (of Anki) doet.

Hoe het met Fushi samenhangt: als je Anki gebruikt, **maakt Fushi de kaarten en herhaalt Anki ze.** Tijdens het kijken of lezen wordt een opgezocht woord met één tik op de plus een kaart met zin, audio en screenshot, die naar Anki wordt gestuurd; elke dag open je Anki en werk je af wat aan de beurt is.

**Fushi's standaard is niet Anki maar de ingebouwde Fushi-herhaling**: sinds 3.4 zit die op alle vijf de platforms standaard in Fushi (het tabblad „Herhalen"), en met „Bestemming van kaarten" op „Fushi-herhaling" heb je Anki helemaal niet nodig; zie [Kan ik herhalen zonder Anki?](/faq/srs.nl). Anki is het alternatief, en dit artikel is voor wie dat kiest: als je Anki gewend bent, AnkiWeb en gedeelde decks wilt, of gewoon in AnkiDroid / AnkiMobile / desktop-Anki wilt herhalen, installeer het dan zoals hieronder.

## Welke installeren

| Apparaat | Installeren | Opmerkingen |
|---|---|---|
| Windows / macOS / Linux | **Anki desktop** | Van de officiële site [apps.ankiweb.net](https://apps.ankiweb.net/), gratis; voeg daarna de add-on [AnkiConnect](https://ankiweb.net/shared/info/2055492159) toe, waarmee Fushi kaarten verstuurt |
| Android | **AnkiDroid** | Google Play of [GitHub](https://github.com/ankidroid/Anki-Android/releases), gratis |
| iOS / iPadOS | **AnkiMobile** | App Store, betaald met eenmalige aankoop (enkele tientallen dollars) – zo financiert het officiële project de ontwikkeling |

**Download alleen van de officiële site en de hierboven genoemde plekken.** Zoekresultaten leiden vaak naar spiegelsites van derden met **jaren oude** versies – de klassieke gevolgen: een gedeeld deck (`.apkg`) wil niet importeren, het Lapis-deck dat Fushi maakt wordt niet herkend, de FSRS-schakelaar is nergens te vinden. Is dat gebeurd, verwijder dan en installeer opnieuw vanaf de officiële site; je gegevens blijven behouden (ze staan in `collection.anki2`, dat een herinstallatie bewaart – maak voor de zekerheid eerst een back-up via Bestand → Exporteren in Anki).

Meerdere apparaten: maak een gratis **AnkiWeb**-account, log in op desktop en telefoon en synchroniseer na elke sessie. Kaarten die Fushi op de pc maakte, kun je dan op de telefoon herhalen.

Na de installatie koppel je het aan Fushi: [Hoe koppel ik Anki?](/faq/anki.nl)

## Hoe een kaart eruitziet

Het deck dat Fushi met één tik maakt, gebruikt het notitietype **Lapis** (een van de meest gebruikte Japanse kaartsjablonen in de immersiecommunity). Een kaart heeft twee kanten:

**Voorkant**: één woord, met eronder als hint de zin waaruit je het hebt gehaald (Fushi's standaardkaarttype „woord + zin").

```
   気配
 （ふと誰かの気配を感じた。）
```

Jouw taak: naar het woord kijken en de lezing en betekenis onthouden; de zin herinnert je er alleen aan waar je het tegenkwam. **De voorkant heeft bewust geen audio en geen definitie** – als je het woord in ondertitels of een boek tegenkomt, krijg je ook alleen het woord en zijn zin. Voor een voorkant met alleen het woord, zie de kaarttypen in [het Lapis-sjabloon](/faq/lapis-template.nl).

**Achterkant** (na het omdraaien, van boven naar beneden):

- het woord + furigana + **toonhoogteaccent**-markeringen (waar de toonhoogte stijgt en daalt);
- **uitspraak**: de audio van het woord, uit je uitspraakbibliotheek;
- **de zin**: de dialoogregel of tekst waaruit je het hebt gehaald, met het woord gemarkeerd, naast de **screenshot** van dat moment en de **audio** van die regel;
- **definitie**: het artikel uit het woordenboek dat je in de opzoekpopup koos, of uit het eerste als je er geen koos;
- frequentie en andere hulpinformatie.

Waar zin, afbeelding en audio op de achterkant staan en hoe ze worden gemarkeerd, stel je in bij Fushi's **Instellingen → Kaart aanmaken** onder „Lapis-kaartstijl" – je hoeft de sjablooncode van Anki niet aan te raken. Lapis ondersteunt ook „zinskaarten" (de hele zin op de voorkant, raad het vetgedrukte woord); dat is een veldschakelaar in het sjabloon voor later.

## De dagelijkse herhaling

1. Open Anki en tik op het deck dat Fushi maakte.
2. Het toont **de kaarten die vandaag aan de beurt zijn** en **een vast aantal nieuwe kaarten** (standaard 20 nieuwe per dag, aan te passen in de deckopties; 10–20 is een goed bereik – regelmaat wint van hoeveelheid).
3. Per kaart: kijk naar de voorkant en onthoud → draai om → druk op „Opnieuw" of „Goed" (welke knop wanneer: [Hoe gebruik ik Anki?](/faq/anki-basics.nl)).
4. Als het deck 0 toont, ben je klaar – meestal 15–30 minuten. Te veel kaarten gemaakt? Verlaag het aantal nieuwe kaarten; stop alleen niet.

**Kaarten komen altijd uit wat je zelf kijkt en leest.** Download niet het „N1-woordendeck" van een ander als hoofdvoedsel – die woorden komen zonder jouw context en zijn langzaam, saai werk; de enige uitzondering is een startdeck voor absolute beginners zoals [Kaishi 1.5k](/nl/immersion).

## Veelvoorkomende situaties

- **Fout bij het importeren van een deck / „bestandsindeling niet ondersteund"**: een verouderde Anki van een site van derden; installeer de nieuwste versie opnieuw van de officiële site.
- **Fushi meldt dat het Anki niet kan bereiken**: op desktop moet Anki draaien met AnkiConnect geïnstalleerd; voor telefoons zie [Anki koppelen](/faq/anki.nl).
- **Kaarten komen leeg binnen / velden verschoven**: wijs de velden opnieuw toe in Fushi's **Instellingen → Kaart aanmaken**, of laat Fushi het Lapis-deck opnieuw maken.
- **Herhalingen hebben zich tot honderden opgestapeld**: verlaag het aantal nieuwe kaarten, zet [FSRS](/faq/anki-basics.nl) aan en ga dan gewoon verder – een achterstand is hoe een verbroken gewoonte eruitziet, geen softwareprobleem.
