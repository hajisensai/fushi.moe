---
title: "Hoe gebruik ik Anki? FSRS, de vier knoppen en audio op de voorkant"
description: "Voor wie in Anki herhaalt (de standaard van Fushi is de ingebouwde Fushi-herhaling, waarvan de planning meteen is ingesteld). Drie dingen die je eenmalig doet zodra Anki is gekoppeld: de planner op FSRS zetten (standaard uit; de startwizard heeft de stappen), tijdens het herhalen alleen „Again” en „Good” gebruiken, en op de voorkant van de kaart alleen het woord en de bijbehorende zin laten staan, nooit audio. Fushi kan ook de nieuwe kaarten van Anki op frequentie herschikken (AnkiConnect) en meerdere ondertitelregels samenvoegen tot één kaart."
category: "Herhalen & kaarten maken"
order: 59
date: 2026-11-30
lang: nl
---

Standaard gebruikt Fushi de ingebouwde [Fushi-herhaling](/faq/srs.nl), waarvan de planning standaard op RWKV draait, met FSRS-7 als optie, en die geen extra instellingen nodig heeft; dit artikel is voor mensen die voor Anki hebben gekozen. Nadat je [Anki hebt gekoppeld](/faq/anki.nl) en [je eerste kaart hebt gemaakt](/faq/first-card.nl), loont het om een paar dingen in Anki zelf meteen goed in te stellen. Dit zijn instellingen van Anki, niet van Fushi.

## 1. Zet het algoritme op FSRS

Anki wordt geleverd met **FSRS**, een van de beste algoritmen voor gespreid herhalen, maar het staat **standaard uit**; zolang je het niet inschakelt, word je gepland met SM-2, een algoritme van ruim dertig jaar geleden. FSRS voorspelt aan de hand van je werkelijke herhalingsgeschiedenis wanneer je iets vergeet en haalt dezelfde retentie met minder herhalingen.

De startwizard van Fushi heeft hier een stap voor (**Instellingen → Algemeen → Aan-de-slaggids**, de stap „Anki instellen” nadat je onder „Hoe je herhaalt” Anki hebt gekozen):

1. Klik in Anki voor desktop op het tandwiel naast de stapel → **Opties** (AnkiDroid 2.17+ / AnkiMobile: houd de stapel ingedrukt → Opties);
2. scroll helemaal naar beneden naar het blok **FSRS** en zet het aan; het geldt voor de hele collectie, één keer is genoeg;
3. klik op **Optimaliseren** en sla op. Met minder dan zo'n duizend herhalingen presteren de standaardparameters al beter dan SM-2; optimaliseer opnieuw als je er meer hebt.

Met FSRS aan: **blijf van het schema af**. Een kaart die enkele weken is opgeschoven, is wat het algoritme heeft berekend; als je het niet vertrouwt, gebruik het dan niet. Als de „volgende herhaling”-tijden op de knoppen je antwoorden beïnvloeden, verberg ze dan in de instellingen van Anki.

## 2. Gebruik maar twee van de vier knoppen

Roep de achterkant op terwijl je naar de voorkant kijkt, draai om om te controleren en druk dan:

| Herinnering | Druk op |
|---|---|
| Niet onthouden, of verkeerd onthouden | **Again** (knop 1) |
| Goed, maar met echte moeite | Hard (knop 2) – nooit indrukken als je het fout had |
| Redelijk makkelijk goed | **Good** (knop 3), de knop die je het vaakst gebruikt |
| Direct geweten | Easy (knop 4), zelden |

Twijfel je? Gebruik gewoon **1 en 3**. Per ongeluk „Hard” of „Easy” indrukken kost meer dan ze niet gebruiken. Fushi-herhaling heeft dezelfde vier knoppen, en in de stapelinstellingen kun je „Knoppen ‘Moeilijk’ en ‘Makkelijk’ verbergen” inschakelen.

## 3. Geen audio op de voorkant

De voorkant bevat **het woord** en de **zin** waaruit het komt, en geen audio. Dat is de standaard van het Lapis-stapel dat Fushi aanmaakt: het woord bovenaan, de zin eronder als hint (kaarttypen worden uitgelegd in [het Lapis-sjabloon](/faq/lapis-template.nl)). Met audio op de voorkant zou je oefenen met „kan ik de betekenis oproepen bij het horen van het geluid”, in plaats van „kan ik de lezing en betekenis oproepen als ik het woord zie” – en dat laatste gebeurt in ondertitels en boeken. Audio hoort op de achterkant; luister ernaar nadat je hebt omgedraaid.

## 4. Wat Fushi hier voor je kan doen

- **Nieuwe kaarten op frequentie herschikken**: **Instellingen → Kaart aanmaken** heeft „Nieuwe kaarten herschikken op frequentie”, dat nieuwe kaarten sorteert op hoe gangbaar het woord is, met behulp van je frequentiewoordenboeken (of het FreqSort-veld van Lapis): gangbare woorden eerst, zeldzame later. Voer het uit na een mining-sessie en gebruik „Laatste herschikking ongedaan maken” als het misging; met „Automatisch herpositioneren na het maken van kaarten” aan draait het vanzelf ongeveer 30 seconden na je laatste kaart. Aan de Anki-kant hebben beide AnkiConnect nodig (Anki voor desktop); bij Fushi-herhaling zet je gewoon de „Volgorde nieuwe kaarten” van de stapel op „Op frequentie”.
- **Meerdere regels, één kaart**: als een zin uit een dialoog zich over twee of drie ondertitelregels uitstrekt, **selecteer** je ze vóór het minen **meervoudig** in de ondertitellijst; zin en audio beslaan dan het hele bereik. Ook bij opzoeken worden aangrenzende regels samengevoegd.
- **Hoeveel per dag**: minder is beter. Een stuk of tien nieuwe kaarten per dag terwijl je blijft kijken is beter dan honderd op één dag en de volgende dag je herhalingen niet openen. Welke woorden een kaart verdienen: [de eerste kaart](/faq/first-card.nl).
- **Het sjabloon**: de stapel dat Fushi aanmaakt gebruikt Lapis; de veldtoewijzing vind je onder **Instellingen → Kaart aanmaken**, en je kunt ook je eigen notitietype toewijzen.

## Veelvoorkomende situaties

- **Fout bij het importeren van de stapel**: hoogstwaarschijnlijk een verouderde Anki van een externe site; installeer de officiële versie van [apps.ankiweb.net](https://apps.ankiweb.net/).
- **Kaarten belanden in het verkeerde stapel / velden zijn leeg**: controleer de stapel- en veldtoewijzing onder **Instellingen → Kaart aanmaken**; bij een ander notitietype moet je opnieuw toewijzen.
- **Kaarten die op de telefoon zijn gemaakt moeten naar de Anki op de computer**: gebruik „Kaarten naar gekoppeld apparaat sturen” uit [Fushi Interconnect](/faq/interconnect.nl); voor andere opties (wachtende kaarten, synchroniseren zonder geïnstalleerde Anki) zie [Hoe koppel ik Anki?](/faq/anki.nl).
