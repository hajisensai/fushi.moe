---
title: "Kan ik in elke app op mijn computer woorden opzoeken? Fushi's globale opzoeken, zwevende knop en klembord opzoeken"
description: "Ja. Op Windows, macOS en Linux selecteer je een woord in een willekeurig programma en druk je op Ctrl+Alt+D (⌘⌥D op macOS): Fushi's opzoekkaart opent naast de aanwijzer, met geneste opzoekingen, woordaudio en kaarten maken met één tik voor Fushi-herhaling (of Anki), en ze kan de hele zin en de laatste spraakregel vóór het opzoeken meenemen. De zwevende knop voegt opzoeken vanaf het klembord en scherm-OCR buiten de app toe. Android gebruikt het tekstmenu van het systeem en voor webpagina's is er de browserextensie."
category: "Opzoeken & woordenboeken"
order: 124
date: 2026-11-30
lang: nl
---

Ja. Fushi's woordenboeken zijn niet beperkt tot de eigen lezer en speler: zolang Fushi draait, kun je woorden opzoeken in je browser, pdf-viewer, chat-apps en games, in elk programma waarin je tekst kunt selecteren. Wat verschijnt is precies dezelfde opzoekkaart als in de app: dezelfde woordenboeken, dezelfde toonhoogteaccent en frequentie, dezelfde plus om kaarten te maken.

Eerst de platforms:

| Platform | Wat je krijgt |
|---|---|
| **Windows** | Globale opzoeksneltoets, zwevende knop buiten de app (klembord opzoeken / scherm-OCR), browserextensie |
| **macOS** | Hetzelfde als Windows (geef de eerste keer toegang tot "Toegankelijkheid") |
| **Linux** | Hetzelfde als Windows (sinds 3.4.0; vereist een X11-sessie — de Flatpak draait op Wayland-desktops automatisch via XWayland); scherm-OCR werkt ook in de Steam Deck-gamemodus |
| **Android** | Tekstmenu van het systeem / opzoeken via Delen, zwevende knop buiten de app, browserextensie (Vivaldi) |
| **iOS** | Het systeem staat niet toe dat apps boven andere apps verschijnen, dus er is geen opzoeken buiten de app; plak de tekst in plaats daarvan in Fushi's opzoekpagina |

## Windows / macOS / Linux: tekst selecteren, sneltoets indrukken

1. **Markeer een woord** in een willekeurig programma en laat het geselecteerd.
2. Druk op **Ctrl+Alt+D** (**⌘⌥D** op macOS).
3. Fushi pakt de selectie en opent een opzoekkaart **naast de aanwijzer**.

De belangrijkste punten:

- **De kaart steelt de focus niet**: ze zweeft boven het huidige programma, maar dat programma blijft op de voorgrond, dus typen en game-invoer worden niet beïnvloed. Druk op Esc of klik buiten de kaart om haar te sluiten.
- **Opnieuw indrukken zoekt de nieuwe selectie op**: selecteer een ander woord en druk op de sneltoets; de kaart schakelt over naar het nieuwe woord zonder eerst te sluiten.
- **Je kunt in de kaart verder opzoeken**: tik op een woord in een definitie en de volgende kaart opent ernaast; je kunt laag voor laag dieper gaan (genest opzoeken), net als in de pop-up in de app — zie [Hoe werkt de opzoekpop-up?](/faq/lookup-popup.nl)
- **Audio en kaarten maken werken**: de luidspreker speelt woordaudio af en de plus maakt een kaart die naar de [Fushi-herhaling](/faq/srs.nl) (standaard) of naar Anki gaat, afhankelijk van **Bestemming van kaarten** onder **Instellingen → Kaart aanmaken**; als het woord al is gemaakt, kun je met de ✓ een kaart overschrijven, hem bekijken / openen in Fushi-herhaling (openen in Anki als je Anki gebruikt) of een dubbele toevoegen.
- **Fushi moet draaien**: opzoeken gebruikt de woordenboeken in het hoofdproces van Fushi; sluit je Fushi af, dan is de sneltoets weg. Geminimaliseerd of op de achtergrond is prima.

### De sneltoets wijzigen, zijknoppen van de muis of een gamepad gebruiken

**Instellingen → Algemeen → Toetsenbord en gamepad → Sneltoetsen → Globaal (app-extern)** heeft drie items:

- **Sneltoets voor opzoeken buiten de app**: de hierboven beschreven actie, standaard Ctrl+Alt+D. Wijzig hem naar een andere combinatie, of koppel een **zijknop van de muis** (terug / vooruit) — voor de muis worden alleen zijknoppen geaccepteerd, omdat andere knoppen in andere apps hun normale betekenis houden en worden geweigerd. Gamepadknoppen kunnen ook worden gekoppeld (standaard geen, omdat de koppeling voorrang heeft op gamepadbediening binnen de pagina).
- **Naar voren halen en opzoekpagina openen**: standaard Ctrl+Alt+F. Het pakt geen selectie; het haalt alleen Fushi's hoofdvenster op de opzoekpagina naar voren zodat je kunt typen of plakken.
- **Scherm-OCR (overal)**: standaard Ctrl+Alt+O — hetzelfde als "Scherm-OCR" op de zwevende knop (zie hieronder), zonder eerst op de knop te klikken.

Op macOS wordt Ctrl bij alle drie ⌘.

De introductiewizard heeft een stap "Buiten Fushi opzoeken" die dit demonstreert en de toets toont die je nu hebt ingesteld.

### De hele zin meenemen: Selectiecontext vastleggen

Standaard pakt de sneltoets alleen de geselecteerde tekens (Fushi simuleert een kopieeractie om de selectie te lezen). Zet "**Selectiecontext vastleggen**" aan onder **Instellingen → Opzoeken → Opzoektrigger** en Fushi leest ook de tekst rond de selectie uit de app op de voorgrond, toont de huidige zin in de opzoekkaart en gebruikt die als voorbeeldzin bij het maken van de kaart (Windows / macOS / Linux).

Het staat standaard uit: het leest tekst uit vensters van andere programma's, wat privacygevoelig is, dus zet het alleen aan als je dat wilt. Programma's die hun tekst niet via toegankelijkheidsinterfaces beschikbaar stellen, vallen automatisch terug op het opzoeken van alleen de selectie.

### De stem meenemen: Audio van andere apps opnemen

Als je iets opzoekt terwijl je een stream kijkt, een mobiele game speelt of naar de radio luistert, wil je vaak ook de audio van die regel. Zet "**Audio van andere apps opnemen**" aan in de groep "Gamestem" onder **Instellingen → Zwevende knop** (Windows en Android 10+): Fushi bewaart de laatste 60 seconden geluid in het geheugen, en kaarten die worden gemaakt vanuit opzoekingen buiten de app (sneltoets, zwevende knop, scherm-OCR) krijgen de spraakregel vlak vóór het opzoeken als zinsaudio; voor het maken kun je de zinsaudio aanpassen door beide uiteinden rond de gewenste regel te slepen. Windows neemt de systeemmix op; Android vraagt je elke keer dat je het aanzet om schermdelen goed te keuren. Sommige games blokkeren opname en leveren stilte op.

### macOS: geef eerst toegang tot "Toegankelijkheid"

macOS heeft toegang via Toegankelijkheid nodig om de in andere apps geselecteerde tekst te lezen; zonder die toegang zoekt de sneltoets de huidige klembordtekst op. Fushi vraagt erom de eerste keer dat je de sneltoets indrukt, of je gebruikt "**Toegankelijkheidstoestemming verlenen voor opzoeken buiten de app**" onder **Instellingen → Opzoeken → Opzoektrigger**. Schakel Fushi in onder Privacy en beveiliging > Toegankelijkheid in Systeeminstellingen en druk dan opnieuw op de sneltoets.

### De kaart uit schermafbeeldingen, opnamen en streams houden

"**Schermopname blokkeren**" onder **Instellingen → Opzoeken → Popupvenster** sluit het opzoekpopupvenster uit van schermafbeeldingen, schermopname en livestreaming (Windows / macOS). Het staat standaard uit, dus schermafbeeldingen leggen de kaart vast; zet het aan als je streamt of tutorials opneemt en niet wilt dat kijkers je opzoekingen zien.

## De zwevende knop buiten de app: klembord opzoeken, scherm-OCR

Soms kan tekst niet worden geselecteerd, of tik je liever op een knop. Zet "**Over andere apps tonen**" aan onder **Instellingen → Zwevende knop** en de knop blijft boven andere programma's zweven nadat je bent weggeschakeld van Fushi. Uitgeklapt kan hij deze knoppen bevatten:

- **Opzoeken buiten de app**: zoekt de tekst op die nu is geselecteerd in het programma op de voorgrond — hetzelfde als de sneltoets.
- **Klembord opzoeken**: leest de tekst op het klembord en opent een opzoekkaart naast de knop. Handig voor "eerst kopiëren, dan opzoeken" — bijvoorbeeld wanneer een tool als Textractor gameregels naar het klembord kopieert, zoekt één tik op de knop ze op.
- **Scherm-OCR**: legt het scherm vast waarop de knop zich bevindt, vindt de tekst met de in het systeem ingebouwde tekstherkenning en legt een bevroren kopie van het scherm eroverheen zodat je **tekens kunt aantikken om ze op te zoeken**. Tekst in afbeeldingen, gameschermen, videobeelden en niet-selecteerbare interfacetekst werken allemaal zo.
- **Opzoeken**: haalt Fushi naar voren en opent de opzoekpagina.
- **Fushi openen**, nu synchroniseren enzovoort.

De eerste drie opzoekknoppen vereisen dat de module "Opzoeken" aanstaat (**Instellingen → Navigatie en start → Functiemodules**). De knoppen van de zwevende knop worden per context apart gekozen (boekenlezer, mangalezer, videospeler, andere pagina's, buiten de app).

Let op dat Fushi **het klembord niet op de achtergrond bewaakt**: het leest het klembord één keer, alleen wanneer je op "Klembord opzoeken" tikt. Voor een gamesetup waarin elke gekopieerde regel automatisch verschijnt, gebruik je de hieronder beschreven teksthook.

## Android: het tekstmenu en de zwevende knop

Android geeft geselecteerde tekst via het tekstmenu of het deelblad door aan Fushi:

1. **Houd een woord lang ingedrukt** in een andere app en pas de grepen aan zodat ze het omvatten.
2. Tik op **Fushi** in het tekstmenu, of tik op Delen en kies Fushi.
3. Het opzoeken opent boven de andere app; sluit het om terug te keren. Geneste opzoekingen, audio en kaarten maken werken daar ook.

Android heeft ook een zwevende knop buiten de app: zet "Over andere apps tonen" aan onder **Instellingen → Zwevende knop**; om op het scherm te blijven heeft hij de toestemming nodig om over andere apps te tonen. Op Android biedt de knop "Opzoeken buiten de app" (opent een opzoekvenster met zoekbalk zonder de hoofdapp te openen), "Klembord opzoeken", "Scherm-OCR" en "Opzoeken via foto" (fotografeer een papieren boek, een bord of het scherm van een ander apparaat en tik dan op de tekst).

## Browsers, games en andere tools

- **Webpagina's**: houd Shift ingedrukt en beweeg over een woord op een willekeurige pagina met Fushi's browserextensie (Chrome, Edge en andere Chromium-browsers op een computer, Vivaldi op Android) — of open de pagina in Fushi's ingebouwde Browser-module en tik gewoon op woorden; de installatiestappen staan in [Hoe zoek ik woorden op in de browser?](/faq/browser-lookup.nl) De extensie deelt haar woordenboeken met globaal opzoeken en werkt op webpagina's soepeler dan de sneltoets.
- **Galgames**: op Windows kan Fushi de dialoog van de game rechtstreeks afvangen, zodat je in een overlay woorden aantikt en kaarten maakt; zie [Hoe koppel ik een galgame aan Fushi?](/faq/galgame.nl)
- **Tools die tekst afvangen, zoals Textractor / LunaTranslator / mpv**: "Texthooker (tekst ontvangen)" in de groep "Externe integraties" onder **Instellingen → Opzoeken** verbindt met hun WebSocket; regels worden naar Fushi gepusht, waar je woorden aantikt om ze op te zoeken.
- **Tools die het yomitan-api-protocol spreken, zoals GameSentenceMiner**: zet de "Fushi API-server" aan onder **Instellingen → Lokale services** zodat ze in plaats daarvan Fushi's woordenboeken bevragen.
- **Woordenboekverwijzingen op Anki-kaarten**: bij het maken herschrijft Fushi woordenboekinterne links in definities naar `fushi://lookup`-links; op Windows en Android opent een klik erop Fushi en wordt dat woord opgezocht.

## Veelvoorkomende problemen

- **De sneltoets doet niets**: controleer of Fushi draait en de module "Opzoeken" niet is uitgeschakeld; de sneltoets kan botsen met een ander programma — kies een andere combinatie onder Instellingen → Algemeen → Toetsenbord en gamepad → Sneltoetsen → Globaal (app-extern).
- **Het zoekt een ander woord / het laatst gekopieerde op**: sommige programma's reageren niet op de gesimuleerde kopieeractie, waardoor de selectie niet is vastgelegd. Probeer een ander programma, of kopieer handmatig en gebruik "Klembord opzoeken" van de zwevende knop.
- **Op macOS zoekt het alleen het klembord op**: Toegankelijkheid is niet verleend; zie hierboven.
- **Geen voorbeeldzin in de kaart**: "Selectiecontext vastleggen" staat standaard uit; als het aanstaat en er toch niets is, maakt dat programma de omringende tekst niet beschikbaar.
- **Scherm-OCR herkent de tekst niet**: de tekstherkenning van het systeem heeft moeite met piepkleine tekst, gestileerde lettertypen en laag contrast; als de tekst te selecteren is, gebruik dan liever de sneltoets.
- **Opzoeken met sneltoets of de zwevende knop verschijnt niet op Linux**: ze hebben een X11-sessie nodig. Start voor je eigen build of de tar.gz Fushi op een Wayland-desktop met `GDK_BACKEND=x11` (de Flatpak doet dit al); platformverschillen staan in [Welke platforms worden ondersteund?](/faq/platforms.nl)
