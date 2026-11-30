---
title: "Hoe zoek ik woorden op in de browser? Wat is opzoeken met Shift?"
description: "Met de Fushi-browserextensie geïnstalleerd houd je Shift ingedrukt en beweeg je de muis over een woord op een willekeurige webpagina: het woordenboek van Fushi verschijnt, met kaarten maken met één klik naar de Fushi-herhaling (of Anki) — dezelfde gewoonte als bij Yomitan. De extensie werkt in Chromium-browsers zoals Chrome / Edge op Windows, macOS en Linux, en in Vivaldi op Android; of gebruik de ingebouwde Browser van Fushi, waar je woorden op webpagina's aantikt om ze op te zoeken. Inclusief installatiestappen."
category: "Browserextensie"
order: 110
date: 2026-11-30
lang: nl
---

## Eerst: „opzoeken met Shift"

In de reader en de videospeler van Fushi zoek je een woord op door erop te **tikken**. Op een webpagina volgt klikken echter links, drukt het op knoppen en selecteert het tekst, dus dat kan niet het opzoekgebaar zijn. Opzoektools voor de browser ([Yomitan](https://yomitan.wiki/), voorheen Yomichan) hebben zich op een andere gewoonte vastgelegd:

> **Houd Shift ingedrukt en beweeg de muis over een woord** — het woordenboek verschijnt; laat je Shift los of beweeg je weg, dan sluit het. Geen klikken, geen selecteren.

Yomitan-gebruikers hebben dit in hun vingers; wie het voor het eerst ziet, denkt dat de extensie kapot is — hij wacht gewoon op Shift.

Drie plekken in Fushi, drie triggers:

| Waar | Hoe |
|---|---|
| Reader in de app, video- / anime-ondertitels, manga | Het woord **aantikken** (op desktop kun je onder Instellingen → Opzoeken ook „Opzoeken bij hover" inschakelen — de muis op een woord laten rusten zoekt het op) |
| Webpagina's in de ingebouwde module „Browser" van Fushi | Het woord **aantikken** (de schakelaar „Tikken om op te zoeken" in de werkbalk) |
| De **Fushi-ondertitels** die de extensie over video's op streamingsites legt | **Aantikken** en **Shift-hover** werken allebei (zet je in de extensie-instellingen het automatisch opzoeken voor de overlay-ondertitels aan, dan heb je Shift niet nodig) |
| Browserextensie (tekst op willekeurige webpagina's) | **Shift-hover** |

## Browserextensie: opzoeken op elke webpagina

Fushi levert een eigen browserextensie mee waarmee je op elke webpagina woorden kunt opzoeken en kaarten kunt maken met de woordenboeken van de app. Op computers (Windows / macOS / Linux) komt hij in Chromium-browsers zoals Chrome / Edge; op Android in Vivaldi (Chrome voor Android ondersteunt geen extensies); iOS heeft geen extensie — gebruik daar de ingebouwde Browser van de app.

### Installeren

**Instellingen → Lokale services → Extensie**, en volg de installatiegids op de pagina (onderstaande stappen gelden voor computers):

1. Tik op **Extensiebestanden voorbereiden**. Fushi zet de opzoekservice (de Fushi API-server) aan, pakt de extensie lokaal uit en kopieert het mappad naar het klembord.
2. Open `chrome://extensions` in de adresbalk (`edge://extensions` in Edge).
3. Zet rechtsboven de **Ontwikkelaarsmodus** aan.
4. Klik op **Uitgepakte extensie laden**, plak het gekopieerde pad en selecteer die map.
5. Terug in Fushi tik je op **Verbinding controleren**; „Extensie verbonden" betekent dat je klaar bent. Er valt niets meer in te stellen — de verbindingsgegevens worden automatisch ingevuld.

**Android**: de eerste twee stappen worden „Installeer Vivaldi" en „Tik in Vivaldi op de extensieknop in de adresbalk, kies Extensies beheren en zet dan de Ontwikkelaarsmodus aan"; de extensiebestanden komen in Download › Fushi (Fushi heeft toegang tot alle bestanden nodig). De extensie praat met de Fushi op die telefoon, dus laat Fushi tijdens het opzoeken op de achtergrond draaien.

Om het te controleren tik je op **Testpagina openen**: een pagina die door Fushi zelf wordt geserveerd; het extensiepictogram rechtsboven moet een paneel openen, en als je Shift ingedrukt houdt boven een woord in de voorbeeldzin, moet het woordenboek verschijnen.

### Gebruik

- **Houd Shift ingedrukt en beweeg de muis over een woord** → hetzelfde woordenboekvenster als in de app (dezelfde woordenboeken, dezelfde opmaak).
- Tik in het venster op de **plus** om te minen; de hele zin wordt vastgelegd en de kaart gaat naar de [Fushi-herhaling](/faq/srs.nl) (standaard) of de Anki die je hebt gekoppeld, afhankelijk van de **Bestemming van kaarten** onder **Instellingen → Kaart aanmaken**.
- Nog een onbekend woord in de definitie? Shift erboven — opzoekingen nesten.
- De venstergrootte staat onder **Instellingen → Opzoeken** („Extensiepopup max. breedte / hoogte") en kan afwijken van het venster in de app.

### Installeert niet / geen reactie

- **„Opzoekserver uit"**: zet „Fushi API-server" aan op de extensiepagina, of tik opnieuw op „Extensiebestanden voorbereiden".
- **Poort 19633 in gebruik**: hoogstwaarschijnlijk het yomitan-api-onderdeel (een Python-proces) dat is gestart door een eerder geïnstalleerde Yomitan. Fushi meldt het; beëindig dat proces direct, of schakel de Yomitan API uit in de geavanceerde instellingen van Yomitan en herstart de server van Fushi.
- **„De in de browser geladen extensie is niet de nieuwste versie"**: een Fushi-update heeft de extensiebestanden vernieuwd; klik bij de extensie op `chrome://extensions` op „Opnieuw laden".
- **Sommige pagina's leveren geen woorden op**: tekst die op een canvas is getekend of in afbeeldingen is ingebakken (sommige mangasites, pdf-voorbeelden) kan de extensie niet lezen — dat is normaal.
- Als je Fushi sluit, verbreekt de extensie de verbinding — hij bevraagt de woordenboeken in je lokale Fushi.

## Webvideo: de Fushi-ondertitels van de extensie

Op streamingsites, YouTube en dergelijke laat de extensie je direct in de browser kijken en opzoeken:

- **Fushi-ondertitels op de video tonen**: het huidige ondertitelspoor wordt over de video gelegd; tik op een woord of beweeg er met Shift overheen om het op te zoeken. Sleep de ondertitels waar je wilt en pas de grootte aan; bij woord-voor-woord-ondertitels zoals de automatische van YouTube toont „de eigen ondertitels van de site vervangen" hele zinnen. Het uiterlijk (lettertype, kleur, achtergrond) stel je in bij de instellingen van de extensie, ook met lettertypen uit de lettertypebibliotheek van Fushi.
- **Ondertitelzijbalk**: op Netflix, YouTube, TVer, Bilibili.tv, Hulu (Japan) en Prime Video worden de ondertitels van de hele aflevering automatisch in de ondertitellijst opgenomen — open hem via het werkbalkmenu en klik op een regel om erheen te springen; andere sites gebruiken generieke opname. Er is ook een Fushi-knop in de spelerbediening van de site.
- **Geen Japanse ondertitels van de site?** Zoek online ondertitels (Jimaku / OpenSubtitles / AJATT) in het ondertitelpaneel van de extensie, of sleep een SRT-, ASS- of VTT-bestand op de video.
- **Minen**: mine vanuit het opzoekvenster en de kaart komt in de miningwachtrij; maak de wachtrijkaarten daarna aan via het extensiemenu (met het beeld en de audio van die regel).
- Video kijken op het web telt mee voor je onderdompelingstijd in Fushi.

Wil je de extensie liever niet installeren, open dan de videosite in de eigen **Browser** van Fushi (onderbalk): de kijkpagina wordt overgedragen aan de speler van Fushi, met Fushi-ondertitels, opzoeken en kijkvoortgang; zie [kan ik met Fushi Japans leren via YouTube](/faq/youtube.nl).

## Gebruik je al Yomitan?

Beide kunnen naast elkaar bestaan, of je houdt er één:

- **Houd Yomitan voor webpagina's** als je dat wilt — de extensie van Fushi is gewoon een alternatief; beide gebruiken Shift, dus met beide geïnstalleerd krijg je twee vensters; houd er één over voor opzoeken op het web.
- Om **tools die het yomitan-api-protocol spreken** (GameSentenceMiner en dergelijke) de woordenboeken van Fushi te laten bevragen: schakel de Fushi API-server in onder **Instellingen → Lokale services** (poort 19633, optionele sleutel) en wijs de tool ernaar.
- Tekstopnametools zoals Textractor / LunaTranslator / mpv kunnen tekst rechtstreeks naar de „Texthooker (tekst ontvangen)" van Fushi sturen (verbind met hun WebSocket in de groep „Externe integraties" van Instellingen → Opzoeken) om woord voor woord op te zoeken en te minen binnen Fushi — zonder texthooker-pagina en Yomitan.

## Buiten de browser

- **Globaal opzoeken op Windows / macOS / Linux**: selecteer een woord in een willekeurige toepassing en druk op de „sneltoets voor opzoeken buiten de app" (**Instellingen → Algemeen → Toetsenbord en gamepad → Sneltoetsen → Globaal (app-extern)**); de opzoekkaart opent naast de muis. Geef Fushi op macOS de eerste keer de toestemming Toegankelijkheid. In dezelfde groep staat ook „Naar voren halen en opzoekpagina openen".
- **Globaal opzoeken op Android**: houd ingedrukt om tekst in een andere app te selecteren, kies Fushi in het tekstmenu (of via Delen); het venster staat bovenop de oorspronkelijke app. De systeembrede zwevende bal werkt ook.
