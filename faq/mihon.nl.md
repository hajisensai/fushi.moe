---
title: "Wat zijn Mihon- / Aniyomi-extensies? Hoe voeg ik repositories toe en installeer ik bronnen?"
description: "Manga, video en romans delen één extensiesysteem voor onlinebronnen: Mihon-extensies voor manga, Aniyomi-extensies voor video (beide APK's) en LNReader-plug-ins voor romans. Alles installeer je onder „Bladeren → Bronnen → Extensies”: Fushi levert geen repositories mee, dus voeg eerst zelf een repository-URL toe (of importeer een lokale APK) en installeer daarna vanuit de lijst. Beschikbaar op Windows, macOS, Linux en Android, niet op iOS."
category: "Extensies (Mihon / Aniyomi)"
order: 100
date: 2026-11-30
lang: nl
---

Fushi heeft een ingebouwd extensiesysteem dat compatibel is met [Mihon](https://mihon.app/) en door zowel manga als video wordt gebruikt, plus een apart systeem voor romans:

- **Manga**: installeer APK's van Mihon-extensies (Tachiyomi-familie) voor mangabronnen;
- **Video**: installeer APK's van Aniyomi-extensies voor videobronnen (extensions-lib 14–17); afleveringen worden in de ingebouwde speler afgespeeld;
- **Romans**: installeer [LNReader](https://github.com/LNReader/lnreader-plugins)-plug-ins om online te lezen of hoofdstukken als EPUB naar je boekenplank te downloaden.

Een **extensie** is één APK met een of meer **bronnen** (adapters voor een bepaalde website). Installeer je een extensie, dan verschijnen de bronnen ervan in de lijst met onlinebronnen; zoeken en het ophalen van hoofdstuk- / afleveringslijsten doet de bron zelf bij de site. Extensies worden niet door Fushi onderhouden: ze komen uit **extensie-repositories** van de community.

**Windows, macOS, Linux en Android worden ondersteund; de iOS-versie heeft vanwege de App Store-regels geen onlinebronnen.**

## Stap 1: open de extensielijst

Onderbalk **Bladeren → Bronnen**, schakel rechts over naar **Extensies** en kies bovenaan romans / manga / video. Het tabblad „Bronnen” bovenaan de mangabibliotheek, de videobibliotheek en de boekenplank is dezelfde pagina.

Geen van de drie **levert een ingebouwde extensie-repository mee** (na een verse installatie is de repositorylijst leeg; repositories die je vóór de upgrade gebruikte blijven als gewone items bestaan en kun je verwijderen). Om een bron te installeren tik je in de kop op **Repository's** en kies je een van twee wegen:

- **Extensiewinkel toevoegen**: plak de URL van een met Mihon / Aniyomi compatibele repository (meestal een link die eindigt op `index.min.json`). „This repository returned 0 extensions” betekent meestal dat de URL naar een index in het oude formaat wijst; gebruik de nieuwe URL die de repository biedt.
- **Lokale APK importeren**: heb je al de extensie-APK van een bron? Importeer het bestand direct.

## Stap 2: installeer een bron

De extensielijst kun je filteren op **taal** (leer je Japans: filter op Japans, meestal `ja`) en sorteren op populariteit (aantal downloads); elke extensie klapt open en toont de bronnen die erin zitten.

- Druk op **Installeren**. Bij de eerste extensie van een ondertekenaar verschijnt „Extensieondertekenaar vertrouwen?” met de SHA-256 van de ondertekenaar – extensies voeren code uit met de rechten van Fushi, dus installeer alleen bronnen die je vertrouwt.
- Twijfel je? Bekijk eerst het **Voorbeeld**: het voert de bron uit vóór de installatie en toont de zoekresultaten en hoofdstuk- / afleveringslijsten; het voorbeeld is alleen-lezen en schrijft niets naar je bibliotheek tot je kiest om te installeren.
- Meerdere tegelijk? Gebruik **Bulkinstallatie**; als de repository nieuwere versies heeft, **Alles bijwerken**.

Geïnstalleerde bronnen verschijnen onder **Bladeren → Bronnen → Bronnen**; schakel extensies die je niet gebruikt uit of verwijder ze. Voorkeuren zoals kwaliteit en taal vind je in de „Bronvoorkeuren” van elke extensie.

## Na de installatie

- Manga: zoeken → online lezen of aan de plank toevoegen → tekst herkennen, zie [Hoe lees ik manga online en herken ik de tekst met OCR om kaarten te maken?](/faq/manga-online.nl)
- Video: zoeken → op een aflevering tikken → afspelen, zie [Hoe stream ik anime via een videobron?](/faq/anime-online.nl)
- Romans: „Online lezen” op de pagina van het werk, of „Downloaden” van een reeks hoofdstukken als één EPUB naar je boekenplank.

## Veelvoorkomende situaties

- **Siteverificatie**: sommige sites zitten achter Cloudflare en tonen een controlepagina; kom er één keer doorheen en het laden gaat automatisch verder.
- **Sites die inloggen vereisen**: de bron heeft „Inloggen” – log in op de site en tik op „Klaar” om de sessie te bewaren; op desktop kun je ook een sessie waarin je al bent ingelogd „Importeren uit browser”.
- **Niets gevonden / laden mislukt**: controleer eerst of de site zelf opent. „Brongegevens wissen” wist de voorkeuren en cookies van een bron zonder de extensie te verwijderen.
- **Extensie-updates**: als de repository een nieuwere versie heeft, markeert de extensielijst die – druk op bijwerken (met de updateherinnering voor mangaextensies aan meldt ook het updatecentrum het); de repository-URL wijzigen heeft geen invloed op geïnstalleerde extensies.
