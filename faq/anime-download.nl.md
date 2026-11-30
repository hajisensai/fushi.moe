---
title: "Anime streamen of downloaden in Fushi? Wat kies ik, en hoe krijg ik Japanse ondertitels?"
description: "Streamen: installeer een videobron-extensie en druk op afspelen. Downloaden: voeg eerst je eigen BT-site of Torznab-indexer toe, zoek het werk onder Bladeren → Ontdekken, tik op \"Resources zoeken\" en kies een release (of vraag gewoon de AI om te downloaden); afspelen tijdens het downloaden, automatisch gekoppelde Japanse Jimaku-ondertitels, abonneren op nieuwe afleveringen. Voor opzoeken en kaarten maken is downloaden beter. Beschikbaar op Windows, macOS, Linux en Android, niet op iOS."
category: "Downloads"
order: 90
date: 2026-11-30
lang: nl
---

Er zijn twee manieren om anime te kijken in Fushi, elk met een eigen doel:

| | Streamen (videobron-extensies) | Downloaden |
|---|---|---|
| Hoe | Installeer een Aniyomi-videobron-extensie en druk op afspelen | Zoek het werk → kies een release (BitTorrent) → downloaden → toegevoegd aan de bibliotheek |
| Ondertitels | Wat de stream meebrengt, niet per se Japans | Japanse [Jimaku](https://jimaku.cc)-ondertitels, automatisch gekoppeld per aflevering |
| Bibliotheek / offline | Kan aan de bibliotheek worden toegevoegd of gedownload | In de bibliotheek, gegroepeerd per serie, metadata automatisch opgehaald |
| Nieuwe afleveringen | Handmatig controleren | Abonneer je: nieuwe afleveringen downloaden en komen vanzelf in de kast |
| Het best voor | Even snel kijken | Serieuze immersie + kaarten maken |

Als je Japans leert en woorden wilt aantikken en kaarten wilt maken, **download dan eerst**: ruwe video + Jimaku-ondertitels is de soepelste combinatie voor opzoeken en kaarten. Streamen komt aan bod in [Hoe stream ik anime via een videobron?](/faq/anime-online.nl); de rest gaat over downloaden.

**Windows, macOS, Linux en Android; de iOS-versie heeft vanwege de App Store-regels geen zoek- of downloadfunctie.**

## Voeg eerst een resourcebron toe

Fushi **levert geen BT-sites mee**, dus vóór het downloaden vertel je waar er gezocht moet worden: **Instellingen → Onlinediensten → Resource-indexers**, tik daarna onder „BT-sites” op „BT-site toevoegen” met het adres van een site die je gebruikt (Fushi bepaalt bij het toevoegen hoe die doorzocht wordt; voor sites die het niet herkent kun je een parserregel plakken), of koppel Jackett / Prowlarr onder „Torznab-indexers”. Heb je geüpgraded vanaf een oudere versie, dan zijn de vroegere ingebouwde bronnen automatisch omgezet in je eigen BT-sites. Details staan in [het BitTorrent-artikel](/faq/bittorrent.nl).

## Het werk vinden

Onderbalk **Bladeren → Ontdekken** (het tabblad „Ontdekken” van de videobibliotheek werkt hetzelfde): zoek films, series en anime, of kies uit de populaire titels, de anime van dit seizoen of de uitzendkalender. Op de pagina van een werk:

- **Resources zoeken**: Fushi doorzoekt de BT-sites en Torznab-indexers die je hebt toegevoegd met de originele titel / aliassen van het werk (elke BT-site kan worden ingesteld op anime, films, series enzovoort). De resultaten worden gegroepeerd in „versies” per releasegroep en resolutie; schakel naar „Alle releases” voor de ruwe lijst.
- **Abonneren**: bij een lopende serie volg je nieuwe afleveringen van de releasegroep en resolutie die je kiest.
- **Ondertitels zoeken**: zoek apart naar ondertitels voor dit werk.
- **⋯ → Vraag AI een werk te downloaden**: met één zin vindt de AI het werk en kiest een release – zie [Wat is AI-download?](/faq/ai-download.nl).

Als je ontbrekende afleveringen van een collectie in je bibliotheek aanvult, of vanuit „gerelateerde werken” gaat downloaden, opent het dialoogvenster **Anime downloaden**: kies het werk op AniList en de „BT zoektermen” worden gevuld met de originele titel; resultaten kun je filteren op **Raw / Engels vertaald / Niet-Engels** (kies raw voor Japans), beperken tot **Alleen vertrouwd** en sorteren op **Seeders / Gepubliceerd / Grootte**; seizoenspakketten zijn gemarkeerd als „Batch”.

Vind je niets, dan ligt het meestal aan de zoektermen – zie [Kun je een anime niet vinden?](/faq/search-tips.nl).

## Downloaden

Kies een release en download; de taak komt in de wachtrij, met de voortgang onder **Bladeren → Downloads**. libtorrent is ingebouwd, een aparte client is niet nodig; je kunt ook qBittorrent koppelen en taken met „Download doorsturen” overdragen.

- **Afspelen tijdens downloaden**: zodra een taak is gestart, kan die in de kast worden gezet en vanuit de videobibliotheek worden afgespeeld.
- Voltooide downloads worden automatisch toegevoegd, gegroepeerd per serie / map, met gekoppelde metadata.
- Uploaden (seeden) staat standaard uit; wil je iets teruggeven aan de swarm, zet dan „Upload / seeding inschakelen” aan in de downloadinstellingen.
- Heb je een magneetlink of torrentbestand? Tik rechtsboven in **Bladeren → Downloads** op **Taak toevoegen** – plak de magneetlink of kies „Torrentbestand kiezen”; op desktop kun je ook een `.torrent`-bestand naar het venster slepen.
- Met [Fushi-koppeling](/faq/interconnect.nl) ingesteld kan „Downloaden op” naar de koppelingshost wijzen, zodat je computer of Fushi-server namens de telefoon downloadt.

## Ondertitels

Kies **Ondertitels toevoegen** (of „Ondertitels vereist”) en Fushi koppelt de Japanse ondertitels van de serie op Jimaku en wijst na het downloaden bestanden aan afleveringen toe; bevat de video al een ingebed ondertitelspoor, dan wordt de timing daar ook automatisch op gecorrigeerd. Je hebt eerst een Jimaku-API-sleutel nodig onder **Instellingen → Onlinediensten → Ondertitelbronnen** (gratis op de Jimaku-website). Afleveringen die niet gekoppeld zijn, kun je met de hand aanvullen.

Met ondertitels op hun plek tik je tijdens het afspelen op woorden om ze op te zoeken en op de plus om een kaart te maken; de kaart bevat het beeld en geluid van die regel.

## Abonnementen

**Abonneer** op de pagina van het werk of in de zoekresultaten: „Lopend” controleert periodiek op nieuwe afleveringen en zet ze bij een treffer in de wachtrij, downloadt ze en plaatst ze in de kast; „Eenmalig” haalt alleen de huidige batch op. De status per aflevering vind je onder **Bladeren → Downloads → Abonnementen**.

Heb je al videobestanden? Dan hoef je niet te zoeken – importeer ze in de videobibliotheek vanuit een lokale map of een externe bron zoals WebDAV.
