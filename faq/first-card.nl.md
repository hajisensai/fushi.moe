---
title: "Fushi is geïnstalleerd: hoe maak ik kaarten terwijl ik anime kijk? Van de aan-de-slaggids tot de eerste kaart"
description: "Volg de aan-de-slaggids om woordenboeken te installeren (het aanbevolen pakket) en te kiezen hoe je herhaalt (standaard de ingebouwde Fushi-herhaling, of Anki als je dat liever hebt). Importeer of download anime in de videobibliotheek, tik op woorden in de ondertitels om ze op te zoeken en tik naast de definitie op de plus om een kaart te maken met de zin, een screenshot en de originele audio. De werkwijze is hetzelfde op Windows, macOS, Linux, Android en iOS."
category: "Herhalen & kaarten maken"
order: 58
date: 2026-11-30
lang: nl
---

Veel mensen lopen na het downloaden van Fushi tegen hetzelfde aan: het is geïnstalleerd, maar hoe passen woordenboeken, herhaling en anime bij elkaar? Hier loop je van nul naar de eerste kaart, met Japans als voorbeeld.

## Stap 0: de aan-de-slaggids afronden

De gids opent automatisch bij de eerste start en regelt een paar dingen op volgorde:

1. **Waarvoor wil je Fushi gebruiken** — vink modules uit die je niet gebruikt; ze verdwijnen uit de navigatiebalk. Leer je met anime? Video en Herhalen zijn genoeg; je kunt het altijd aanpassen.
2. **Aanbevolen pakket** — Japanse woordenschat-, toonhoogteaccent- en frequentiewoordenboeken plus lokale uitspraakbibliotheken voor Japans / Engels, ongeveer 9,5 GB. Installeer het als je Japans leert, dan hoef je niet elk woordenboek apart te kiezen.
3. **Hoe je herhaalt** — waar de kaarten heen gaan zodra ze gemaakt zijn:
   - **Fushi-herhaling** (aanbevolen, de eerste optie): de ingebouwde spaced repetition. Geen Anki, geen instellingen; kaarten gaan direct naar het tabblad ‘Herhalen’ en worden standaard met RWKV ingepland. Zie [Wat is Fushi-herhaling?](/faq/srs.nl).
   - **Als je liever Anki blijft gebruiken**: tik op ‘Toch Anki gebruiken…’, waarna je doorgaat naar de stap ‘Anki instellen’. Op desktop installeer je Anki met de add-on [AnkiConnect](https://ankiweb.net/shared/info/2055492159) en laat je Anki open staan; Android gebruikt AnkiDroid, iOS gebruikt AnkiMobile. Zodra de verbinding er is, zet ‘Lapis-deck maken’ het deck met één tik klaar; zie [Hoe verbind ik Fushi met Anki?](/faq/anki.nl).

Je kunt dit later wijzigen onder ‘Bestemming van kaarten’ in **Instellingen → Kaart aanmaken**. Heb je de gids halverwege gesloten en wil je opnieuw beginnen? **Instellingen → Algemeen → Aan-de-slaggids**.

## Stap 1: anime in Fushi krijgen

Drie manieren:

- **Lokale bestanden**: heb je al video- en ondertitelbestanden? Importeer ze gewoon in de videobibliotheek (werkt op alle vijf de platforms).
- **Mediaserver**: draai je thuis Jellyfin / Emby / Plex, maak dan verbinding en speel er vandaan af; zie [mediaservers](/faq/media-servers.nl).
- **Downloaden in de app** (Windows, macOS, Linux, Android): voeg eerst je eigen BT-site of Torznab-indexer toe onder **Instellingen → Onlinediensten → Resource-indexers** (Fushi levert geen BT-sites mee); zoek daarna de serie onder **Bladeren → Ontdekken**, tik op ‘Resources zoeken’ en download in één keer een heel seizoen; het wordt automatisch aan de bibliotheek toegevoegd en speelt af terwijl het downloadt; abonneer je en nieuwe afleveringen komen vanzelf binnen. libtorrent is ingebouwd, een aparte downloadclient is niet nodig; zie [Anime streamen of downloaden?](/faq/anime-download.nl). Als AI is ingesteld, kun je de titel ook gewoon aan [AI-download](/faq/ai-download.nl) doorgeven.

## Stap 2: kijken en op elk onbekend woord tikken

Ondertitels zijn aantikbaar tijdens het afspelen. Tik op een woord en het woordenboekitem verschijnt; ken je een woord in de definitie ook niet? Blijf tikken — opzoekingen kunnen genest worden. Sluit de pop-up en kijk verder — in deze fase geen aantekeningen, en je mag gerust overslaan wat je niet begrijpt. Immersie werkt alleen als je iets kijkt wat je echt leuk vindt.

## Stap 3: het onthouden waard? Tik op de plus

Naast de definitie staat een plus. Eén tik en de kaart is gemaakt, inclusief de plek waar hij is ontstaan:

- **de zin**: de dialoogregel waar het woord vandaan komt;
- **het beeld**: een screenshot of videoclip van de regel;
- **de audio**: die dialoogregel, plus de uitspraak van het woord zelf.

Met Fushi-herhaling gaan kaarten naar het standaarddeck (het notatype ‘Fushi Card’); als je naar Anki bent overgestapt, gebruiken ze het notatype Lapis en gaan ze naar de Anki die je in stap 0 hebt verbonden. Als je later herhaalt, zie je geen los woord maar de scène waarin je het zag.

## Welke woorden verdienen een kaart?

Een grove maar bruikbare regel: **slechts één onbekend woord in de zin.** Een zin die je helemaal niet begrijpt blijft als kaart ook niet hangen — sla hem over; een zin waar precies één woord aan ontbreekt is de beste kaart, omdat de context het meeste al uitlegt.

Minder is beter. Een tiental nieuwe kaarten per dag terwijl je blijft kijken is beter dan honderd op één dag en de volgende dag geen zin meer in herhalen; zie [Hoeveel nieuwe kaarten per dag?](/faq/cards-per-day.nl).

## Volgende stappen

- Waarom kaarten zin, beeld en audio bevatten: [Wat is sentence mining?](/faq/sentence-mining.nl)
- Hoe herhalingen worden ingepland en welke doelretentie je kunt gebruiken: [Wat is Fushi-herhaling?](/faq/srs.nl), [Wat maakt RWKV-planning beter?](/faq/rwkv.nl)
- Als je Anki gebruikt, wat in elk kaartveld komt en hoe je kaarten opnieuw vormgeeft: [de Lapis-template](/faq/lapis-template.nl)
- De volledige immersieroute (waarom immersie, kana, Kaishi 1.5k): [immersiegids](/nl/immersion)
