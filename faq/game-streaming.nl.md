---
title: "Kan ik de galgames op mijn pc vanaf een telefoon of iPad spelen, en tijdens het spelen woorden opzoeken en kaarten maken?"
description: "Ja, met de gamestreaming van Fushi (experimenteel): de game en de teksthook blijven op de Windows-pc, terwijl beeld, geluid en dialogen naar een gekoppelde telefoon of tablet worden gestreamd. Tik op de dialoog om woorden op te zoeken (met de woordenboeken van de pc) en kaarten te maken (de pc maakt ze en schrijft ze naar zijn eigen Fushi-herhaling of Anki); aanraak- en gamepadinvoer gaat terug naar de game, en je kunt pc-games zelfs op afstand starten vanaf de telefoon."
category: "Games"
order: 87.5
date: 2026-11-30
lang: nl
---

Het hooken van galgame-tekst werkt alleen op Windows (zie [Hoe hook ik een galgame in Fushi?](/faq/galgame.nl)), maar veel mensen spelen liever liggend met een telefoon of iPad. De **gamestreaming** van Fushi is precies daarvoor gemaakt: de game blijft op de pc draaien en de hook blijft de dialogen op de pc vastleggen, terwijl Fushi het beeld en geluid van het gamevenster samen met de gehookte dialogen naar een ander apparaat stuurt. Daar kijk en luister je, tik je op woorden om ze op te zoeken en kaarten te maken, en je aanraak- en gamepadinvoer wordt teruggestuurd naar de game op de pc.

De functie is momenteel **experimenteel**: beeld/geluid, dialoogsynchronisatie en opzoeken zijn met echte games op Android-apparaten uitgeprobeerd, maar de end-to-end-controles of invoer daadwerkelijk effect heeft, het starten op afstand en het echt wegschrijven van kaarten zijn nog niet allemaal afgerond. Probleemmeldingen zijn welkom via [feedback](/faq/feedback.nl).

## Hoe werkt het, en wie doet wat?

Als je de taakverdeling kent, voorkom je veel verwarring:

- **De Windows-pc (host)**: draait de game, injecteert de hook, legt het beeld van het gamevenster en het geluid van de game vast, bewaart de woordenboeken — en maakt de kaarten, die hij naar het doel van de pc schrijft (standaard Fushi-herhaling, of de met de pc verbonden Anki als je Anki gebruikt);
- **De telefoon / tablet (ontvanger)**: toont alleen het beeld, speelt het geluid af, toont de dialoog en stuurt invoer. De ontvanger heeft **geen woordenboeken nodig**: het woord waarop je tikt wordt naar de pc gestuurd, opgezocht met de woordenboeken van de pc en het resultaat wordt teruggestuurd;
- **De verbinding**: de twee apparaten worden gekoppeld met [Fushi Interconnect](/faq/interconnect.nl), stemmen af via een versleutelde verbinding en streamen daarna beeld en geluid rechtstreeks over het **lokale netwerk**. Streamen via internet wordt momenteel niet ondersteund (er is geen relayserver), dus telefoon en pc moeten op hetzelfde lokale netwerk zitten.

Er wordt **dat ene gamevenster** gestreamd, niet het hele bureaublad: de stream gaat door als andere vensters de game bedekken (minimaliseren stopt de stream). Een stream bedient telkens één ontvangend apparaat.

## Welke apparaten kunnen ontvanger zijn?

De module Games bestaat in twee vormen, afhankelijk van het platform:

- **Windows**: de lokale gamebibliotheek plus de teksthook-werkruimte; de gamepagina heeft ook een sectie **Stream**, zodat een Windows-pc als ontvanger voor een andere Windows-pc kan dienen;
- **Android, iOS / iPadOS, macOS** (en de Linux-build): de module Games is de streamingclient, met de ondertitel “Start games op je pc en stream ze hier”.

De host is dus altijd een Windows-pc, terwijl de ontvanger een telefoon, tablet of Mac kan zijn. Android-apparaten met een tweede scherm (handhelds met twee schermen zoals de AYN Thor, of een telefoon met een externe monitor) kunnen onder “Bediening configureren” ook “Tweede scherm” op “Automatisch” zetten: de game vult dit scherm en de huidige regel en het woordenboek verhuizen naar het andere. De iOS-build mist enkele onlinefuncties vanwege de App Store-richtlijnen (zie [Wat ontbreekt er in de iOS-versie?](/faq/ios-limits.nl)), maar de gamestreamingclient blijft behouden.

## Hoe verbind ik de eerste keer?

1. **Koppelen**: koppel de telefoon en de pc zoals beschreven in [Fushi Interconnect](/faq/interconnect.nl). Als de gamepagina van de ontvanger zegt dat er nog geen gekoppelde Windows-host is, druk dan op **Interconnect-instellingen openen** om dat te doen.
2. **Versleuteling op de host inschakelen**: schakel in de interconnect-instellingen op Windows **Interconnectversleuteling (HTTPS/TLS)** in. Zonder dit meldt de ontvanger dat HTTPS op de host is uitgeschakeld.
3. **De module Games op de host ingeschakeld laten**: aan de Windows-kant moet de module “Games” zijn ingeschakeld; anders meldt de ontvanger dat de host geen gamebibliotheek heeft.
4. **Streamen starten op de pc**: **Start en neem op** een game zoals gewoonlijk (je kunt pas streamen als de hook verbonden is — anders krijg je te horen dat je eerst een game met een actieve Hook-sessie moet starten) en druk dan in de opnamewerkruimte op **Streamen starten**; de status verandert in “Streamen is ingeschakeld. Wachten op een gekoppeld apparaat.”
5. **Deelnemen op de telefoon**: open de pagina **Spellen** van de ontvanger. Daar staat elke host (“Online · N games”) en de sessies die **Nu aan het streamen** zijn — druk op **Deelnemen**.

In de interconnect-instellingen van Fushi staat ook een item “Deelnemen aan gamestream”.

## Pc-games rechtstreeks vanaf de telefoon starten

Als je niet elke keer naar de pc wilt lopen om “Starten en opnemen” te kiezen, schakel dan in de interconnect-instellingen op Windows **Starten op afstand toestaan** in (standaard uit): gekoppelde apparaten kunnen dan een game uit de bibliotheek van de host kiezen en die direct starten en streamen. De telefoon toont achtereenvolgens “De game starten…”, “Wachten op het gamevenster…” en “Verbinden met de stream…”.

Enkele veelvoorkomende meldingen:

- “Starten op afstand staat uit op deze host”: schakel de bovenstaande schakelaar op de pc in; ook zonder kun je nog steeds deelnemen aan streams die op de pc zijn gestart;
- “De host voert al een andere game uit”: er draait maar één game tegelijk — sluit hem op de pc, of neem gewoon deel aan zijn stream;
- “De host mist zijn opnamehulp”: Fushi op de pc moet opnieuw worden geïnstalleerd of bijgewerkt;
- “De game is gestart, maar het venster verscheen niet op tijd”: dit gebeurt bij games met een launcher, een updatemelding of een trage laadtijd; ga even op de pc kijken.

Een op afstand gestarte sessie is gereserveerd voor het apparaat dat haar heeft gestart.

## Hoe speel, zoek ik op en maak ik kaarten op de telefoon?

- **Dialoog**: naast het beeld staat het paneel **Huidige regel** — een zijbalk in liggende stand, een paneel onderaan in staande stand. Je kunt het door te slepen vergroten of verkleinen, of inklappen met “Woordenboek tonen of verbergen” om alleen het beeld te zien.
- **Opzoeken**: tik op een teken in de regel en de tekst vanaf dat punt wordt doorgegeven aan de woordenboeken van de pc; de pop-up is dezelfde als bij videoondertitels. Met een aangesloten toetsenbord kun je ook de cursor door de regel bewegen en op Enter drukken om op te zoeken.
- **Kaarten maken**: druk op de plus in het zoekresultaat en de kaart wordt door **de pc** gemaakt en naar **het doel van de pc** (Fushi-herhaling of Anki) geschreven — je ziet “Kaart aangemaakt op de host”. De kaart gebruikt de schermafbeelding die voor die regel is gemaakt en de stem van die regel (als die er is); zonder passende stem wordt de kaart zonder zinsaudio geschreven, nooit met de stem van een andere regel. Als de regel al lang geleden voorbijging, krijg je te horen dat hij op de host is verlopen en dat je de huidige regel moet opzoeken.
- **Aanraking**: er zijn twee modi, die je via het menu wisselt — **directe aanraking** (waar je aanraakt, klik je in de game; een tik met twee vingers is een rechtsklik, slepen met twee vingers scrolt) en **trackpad** (beweeg de cursor zoals op een laptoptrackpad, tik voor een linkerklik).
- **Gamepad**: er kan een gamepad op het scherm worden getoond (“Bediening tonen of verbergen”), en met **Bediening configureren** kun je knoppen alleen voor deze streamingsessie opnieuw toewijzen; fysieke gamepads en hardwaretoetsenborden werken ook, en er is een schermtoetsenbord. Sommige games accepteren geen aanraakklikken; dan krijg je te horen dat je de padknoppen moet gebruiken. De chip “Game / Opzoeken” op het scherm schakelt om wat de gamepad doet: in de modus **Opzoeken** beweegt ←→ door de regel, zoekt A op, wisselt ↑↓ van item, maakt Y een kaart, speelt X audio af en gaat B terug naar de game.
- **Geluid**: je kunt het gamegeluid op elk moment dempen of afspelen; de streaminstellingen hebben ook **Streamvolume** (versterkt zacht gamegeluid alleen op dit apparaat) en **Host-pc dempen** (zet de luidsprekers van de pc stil terwijl de stream zijn geluid houdt).

## Het beeld hapert of invoer reageert niet — wat kan ik aanpassen?

De **Streaminstellingen** (met een knop “Aanbevolen” om alles terug te zetten) laten je het volgende aanpassen:

- **Resolutielimiet**: 360p tot 4K, standaard 1080p, nooit groter geschaald dan het gamevenster op de host;
- **Framerate**: 30 / 60 / 90 / 120, standaard 60; galgame-schermen zijn meestal statisch, dus 30 is vaak voldoende;
- **Bitrate**: 0,5–150 Mbps, standaard 20 Mbps; **Adaptieve bitrate** staat standaard aan en begint op de helft van de bitrate en loopt dan op;
- **Bij te weinig bandbreedte**: Gebalanceerd / Framerate behouden / Resolutie behouden, standaard Resolutie behouden — bij tekstrijke games blijft de tekst zo scherp;
- **Videocodec**: Automatisch / H.264 / VP8 / VP9 / AV1, geldt vanaf de volgende verbinding en valt automatisch terug als het apparaat hem niet kan decoderen;
- **Invoer naar gamevenster**: standaard **Alleen venster** (de game mag op de achtergrond blijven en de invoer gaat rechtstreeks naar zijn venster); sommige engines negeren invoer op de achtergrond, dus als aanraken niets doet, schakel dan over naar **Naar voren halen**.

Schakel “Prestatiestatistieken tonen” in om de werkelijke resolutie, framerate, bitrate, pakketverlies en weggevallen frames te zien. Als je “Invoer is niet afgeleverd” ziet, kijk dan naar de reden die erop volgt: het gamevenster is geminimaliseerd of verborgen, of het moet naar voren worden gehaald. De stream stopt automatisch wanneer het venster op de pc wordt geminimaliseerd, de game sluit, de hooksessie eindigt of er 10 minuten geen ontvanger actief was.

Heb je Fushi nog niet? Zowel de Windows-host als de telefoon-apps staan op de [downloadpagina](/nl/download). Als je liever hebt dat de zoekkaart rechtstreeks op het gamescherm op de pc verschijnt, zie dan [Welke engines ondersteunt de galgame-teksthook van Fushi?](/faq/galgame-engines.nl).
