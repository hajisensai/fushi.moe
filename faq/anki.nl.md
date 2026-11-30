---
title: "Hoe koppel ik Fushi aan Anki? Wat installeer ik op pc, Android en iPhone?"
description: "Fushi gebruikt standaard de ingebouwde Fushi-herhaling, Anki is niet nodig. Wil je liever Anki blijven gebruiken: installeer op Windows / macOS / Linux Anki desktop plus de AnkiConnect-add-on, op Android AnkiDroid en op iOS AnkiMobile, en druk dan in Fushi onder Instellingen → Kaart aanmaken op ‘Lapis-deck maken’. Kaarten die worden gemaakt terwijl Anki gesloten is, wachten onder Openstaande kaarten; je kunt ook rechtstreeks met een Anki-server synchroniseren zonder Anki te installeren."
category: "Herhalen & kaarten maken"
order: 57
date: 2026-11-30
lang: nl
---

Standaard gebruikt Fushi de ingebouwde [Fushi-herhaling](/faq/srs.nl): kaarten die je maakt komen direct in de eigen decks, zonder dat je Anki hoeft te installeren of iets hoeft te koppelen. Dit artikel is voor wie liever Anki blijft gebruiken (AnkiDroid, AnkiMobile of Anki desktop).

## Als je liever Anki blijft gebruiken

Fushi stuurt kaarten naar drie Anki-clients; installeer die voor jouw apparaat:

- **Windows / macOS / Linux**: installeer Anki en daarna de add-on [AnkiConnect](https://ankiweb.net/shared/info/2055492159) (met Anki geopend downloadt ‘AnkiConnect installeren’ in de kaartinstellingen van Fushi de add-on en geeft die aan Anki door; bevestig en start opnieuw op als Anki erom vraagt). Houd Anki open terwijl je kaarten maakt, of zet in de kaartinstellingen ‘Anki starten wanneer Fushi start’ aan, zodat je dat niet zelf hoeft te doen.
- **Android**: installeer AnkiDroid.
- **iOS**: installeer AnkiMobile.

Tik in de installatiewizard bij de stap ‘Hoe je herhaalt’ op ‘Toch Anki gebruiken…’, of zet onder **Instellingen → Kaart aanmaken** de ‘Bestemming van kaarten’ op **Anki**. Zodra de verbinding er is, richt ‘Lapis-deck maken’ met één tik een deck in met het ingebouwde Lapis-notitietype.

Vanaf dan maakt de plusknop naast de definitie, telkens als je tijdens het kijken, lezen of gamen een woord opzoekt, een kaart met de originele zin, een screenshot / videoclip en de originele audio.

Kaarten met een videoclip hebben een notitietype nodig dat video kan afspelen: gebruik je een eigen sjabloon (Kiku en dergelijke) in plaats van het Lapis-deck dat Fushi maakt, druk dan onder **Instellingen → Kaart aanmaken** bij ‘Aanpassing voor video-afspelen’ op ‘Inschakelen / bijwerken’ om het aan te passen (er wordt eerst een back-up gemaakt en het oorspronkelijke sjabloon kan worden hersteld); notitietypes die niet zijn aangepast vallen terug op GIF + audio.

## Wat als Anki gesloten of onbereikbaar is?

Kaarten die worden gemaakt terwijl Anki niet bereikbaar is, gaan niet verloren: ze komen in de **Openstaande kaarten** van het apparaat en worden automatisch verzonden zodra Anki weer bereikbaar is; je kunt ook onder **Instellingen → Kaart aanmaken → Openstaande kaarten** op ‘Alles verzenden’ drukken. Wil je een reeks verzamelen en in één keer verzenden, zet dan ‘Batchmining’ aan.

Nog twee manieren om kaarten te maken op een apparaat zonder Anki:

- **Kaarten aan een ander apparaat doorgeven**: zodra je telefoon via [Fushi-koppeling](/faq/interconnect.nl) is gekoppeld, zet je ‘Kaarten naar Fushi-koppelserver sturen’ aan en komen de kaarten in de Anki van je computer; terwijl de computer uit staat wachten ze op de telefoon en worden ze bezorgd zodra hij bereikbaar is. Met cloudsynchronisatie (Google Drive, WebDAV enzovoort) kun je in plaats daarvan op het apparaat met Anki ‘Kaarten van andere apparaten ontvangen’ aanzetten, waarna elders gemaakte kaarten via de synchronisatie aan dat apparaat worden doorgegeven.
- **Rechtstreeks met een Anki-server synchroniseren**: **Instellingen → Kaart aanmaken → Anki-synchronisatie (Anki niet nodig)** — zet ‘Kaarten rechtstreeks met Anki synchroniseren’ aan, voer je zelf gehoste synchronisatieserver en account in en kies ‘Aanmelden en collectie downloaden’. Laat je de server leeg, dan wordt het AnkiWeb — maar de voorwaarden van AnkiWeb staan synchronisatie alleen toe voor officiële clients; Fushi meldt zich eerlijk aan, dus AnkiWeb kan de verbinding weigeren of maatregelen tegen je account nemen. Een zelf gehoste synchronisatieserver kent deze beperking niet.

## Hoe schakel ik terug naar Fushi-herhaling?

Fushi heeft een eigen herhaling met spaced repetition (het tabblad **Herhaling**). Kies **Fushi-herhaling** als ‘Bestemming van kaarten’ onder **Instellingen → Kaart aanmaken** en kaarten komen direct in de eigen decks van Fushi. Het werkt op alle vijf de platforms, importeert Anki-bestanden (`.apkg` / `.colpkg`) en exporteert `.apkg`; zie [Kan ik herhalen zonder Anki?](/faq/srs.nl).
