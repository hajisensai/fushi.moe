---
title: "Hoe speel ik anime van een Jellyfin- / Emby- / Plex-server af in Fushi?"
description: "Instellingen → Onlinediensten → Jellyfin · Emby (of Plex): voer het serveradres in en meld je aan. Blader daarna door de eigen mappen van de server in de sectie „Mediaservers” van de videobibliotheek; video's worden rechtstreeks gestreamd, ondertitelsporen blijven aanraakbaar voor opzoeken en kaarten maken, en de kijkvoortgang wordt in beide richtingen met de server gesynchroniseerd. Werkt op Windows, macOS, Linux, Android en iOS."
category: "Video"
order: 82
date: 2026-11-30
lang: nl
---

Als je thuis Jellyfin, Emby of Plex draait, hoef je anime niet opnieuw naar Fushi te kopiëren: meld je één keer aan en de video's van de server spelen gewoon in Fushi af, met aanraakbare woorden en kaarten maken zoals altijd. Jellyfin en Emby delen één API, dus de stappen hieronder gelden voor beide; Plex staat aan het eind. (Weet je niet wat dat zijn? Begin met [Wat zijn Jellyfin, Emby en Plex?](/faq/media-servers.nl).)

## Voordat je begint

- De server is geïnstalleerd, heeft zijn bibliotheken gescand en je ziet je anime in de eigen webinterface of app van de server.
- Je kent het serveradres: op een lokaal netwerk meestal `http://192.168.x.x:8096` (Jellyfin en Emby gebruiken standaard allebei poort 8096; Jellyfin met HTTPS aan gebruikt 8920; achter een reverse proxy is het je eigen domein). Gebruik op telefoons het IP-adres: Android en iOS kunnen geen `.local`-namen of Windows-computernamen omzetten.
- Een account op de server (gebruikersnaam + wachtwoord). Emby-gebruikers die via Emby Connect inloggen, hebben een lokaal wachtwoord nodig dat op de server voor die gebruiker is ingesteld.

## Stap 1: aanmelden

**Instellingen → Onlinediensten → Jellyfin · Emby**

1. Kies **Een server toevoegen** en voer het bovenstaande adres in als **Server-URL**. Let op dubbele punten en punten van volle breedte als je met een CJK-invoermethode typt.
2. Voer gebruikersnaam en wachtwoord in en druk op **Inloggen**. Bij succes verschijnt de server onder „Aangemelde servers”. Je kunt je bij meerdere servers aanmelden.

Het aanmeldtoken wordt op het apparaat opgeslagen; **Uitloggen** verwijdert het samen met de cache van die server.

Heeft één server meerdere adressen (lokaal netwerk, openbaar, reverse proxy), voeg ze dan toe onder de **Routes** met „Route toevoegen” en wissel wanneer je wilt; de aanmelding werkt op elke route.

## Stap 2: bladeren in de sectie „Mediaservers”

De videobibliotheek heeft bovenaan een sectie **Mediaservers**: server → bibliotheek → serie → seizoen → aflevering, waarbij je door de eigen mappenboom van de server bladert, plus „Deze server doorzoeken”. Tik op een aflevering:

- **Rechtstreeks streamen**: geen transcodering; de server streamt het originele bestand en Fushi's eigen speler decodeert het, dus HEVC / 10-bit / mkv zijn geen probleem.
- **Ondertitels**: de tekstondertitels van de server voor die video (externe `.srt` / `.ass`, of tekstsporen in de mkv) worden automatisch opgehaald en als externe ondertitels geladen — **aanraakbaar en bruikbaar voor kaarten**. Grafische sporen zoals PGS bevatten geen tekst en vereisen OCR, zie [externe, ingebedde en ingebrande ondertitels](/faq/subtitle-types.nl). Geen Japanse ondertitel op de server? Importeer er handmatig een of laat Jimaku er een koppelen, net als bij een lokale video.
- **Voortgang in beide richtingen gesynchroniseerd**: de server onthoudt waar je bent (elke 10 seconden, net als de Jellyfin-webclient) en Fushi leest het hervatpunt van de server — stop halverwege in de Jellyfin-app op je telefoon en Fushi gaat daar verder, en andersom.
- **Downloaden naar dit apparaat**: om offline te kijken of clips te exporteren, download je het hele bestand via het kaartmenu; clips exporteren werkt alleen met lokale bestanden.
- Kaarten maken vanuit een stream gaat langzamer; met „Instellingen → Kaart aanmaken → Mining van onlinevideo” kun je op de achtergrond of na het kijken kaarten maken, zie [het streamingartikel](/faq/anime-online.nl).

## Samen met lokale video's tonen

Standaard staan items van mediaservers alleen in de sectie „Mediaservers”. Om ze naast lokale video's te laten verschijnen in de weergaven Start, Series en Alle video's, zet je **Tonen in videobibliotheek** aan in de instellingen van de server en pas je zo nodig twee opties aan:

- **Bibliotheken om te tonen**: niets aangevinkt = alle videobibliotheken. Vink bij een grote server (tienduizenden items, of een openbare) **alleen de een of twee bibliotheken aan die je echt kijkt** — mixen betekent de lijst van de server pagina voor pagina ophalen, en een hele server opsommen is traag en kan voor de server op misbruik lijken.
- **Items automatisch tonen bij openen van Video**: zet dit bij zeer grote servers uit en toon alleen als je in de videobibliotheek **omlaag trekt om te vernieuwen**.

## Plex

**Instellingen → Onlinediensten → Plex**: **Aanmelden met Plex** (autoriseer Fushi in de browser; bereikbare servers van het account worden automatisch toegevoegd), of **Handmatig verbinden** met het serveradres en een X-Plex-Token. Blader er daarna doorheen in dezelfde sectie „Mediaservers”; bij het afspelen wordt het originele bestand rechtstreeks gestreamd, zonder Plex-transcodering. Ook de kijkvoortgang wordt met de Plex-server gesynchroniseerd: je positie wordt opgeslagen tijdens het kijken en een aflevering wordt boven 90% als bekeken gemarkeerd.

## Ook muziek

Dit artikel gaat over video. Muziekbibliotheken op je server kun je ook afspelen in de muziekmodule van Fushi: Jellyfin- / Emby-servers waarbij je hier bent aangemeld, worden automatisch getoond in de instellingen voor muziekservers, waar een schakelaar hun albums aan je bibliotheek toevoegt; OpenSubsonic-servers zoals Navidrome voeg je daar apart toe. Sinds 3.4.0 worden albums, offline downloads, favorieten en songteksten van de server ondersteund; zie [muziek](/faq/music.nl).

## Veelvoorkomende situaties

- **Aanmelden mislukt**: open eerst hetzelfde adres in een browser op telefoon of desktop om te controleren of het laadt; neem de poort mee; gebruik achter een reverse proxy met HTTPS `https://`; bij Jellyfin / Emby zijn gebruikersnaam en wachtwoord die van het serveraccount, niet van een cloudaccount zoals Emby Connect.
- **De lijst is leeg**: de bibliotheek is geen videotype (in Jellyfin moet het bibliotheektype Films / Series / Gemengde inhoud zijn); in gemengde modus kan ook „automatisch tonen” uit staan — trek omlaag om te vernieuwen.
- **Gemengde modus toont maar een deel van de server**: servers met honderdduizenden items activeren de pagineringsbeveiliging en Fushi meldt dat de lijst onvolledig is; vink minder bibliotheken aan, of blader gewoon in de sectie „Mediaservers”.
- **De server weigert de app**: sommige servers staan alleen bepaalde clients toe; vraag het aan de beheerder van de server.
- **Je wilt helemaal geen server draaien**: Fushi op je computer kan zelf de host zijn, zie [Fushi-koppeling](/faq/interconnect.nl).
