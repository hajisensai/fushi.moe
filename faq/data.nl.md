---
title: "Waar slaat Fushi mijn gegevens op? Worden mijn boeken en leergeschiedenis geüpload?"
description: "Standaard bewaart Fushi je boeken, woordenboeken, leesvoortgang, herhaalgeschiedenis en kaarten op je apparaat: geen registratie, er wordt niets geüpload. Het enige wat standaard aanstaat, is een gebruiksrapport één keer per dag dat je kunt uitzetten (installatie-ID, versie, platform en dergelijke; geen bibliotheek- of leesinhoud; de iOS-versie verstuurt het niet). Online functies zoals cloudsynchronisatie, interconnect, het klassement, AI en mediatracking werken alleen als je ze aanzet."
category: "Problemen oplossen"
order: 300
date: 2026-11-30
lang: nl
---

Standaard staat alles op je eigen apparaat. Fushi vereist geen registratie en uploadt je boeken, woordenboeken, leesvoortgang, herhaalgeschiedenis of kaarten nooit naar een server. In welke map de gegevens staan en hoeveel ruimte elk soort inneemt, zie je onder **Instellingen → Opslag**; daar kun je ze ook verplaatsen, de **Database controleren** en **Alle caches wissen**. Voor back-ups en het overstappen naar een ander apparaat, zie [Hoe maak ik een back-up van mijn gegevens?](/faq/backup.nl).

Het enige wat standaard aanstaat zijn de **gebruiksstatistieken**: één keer per dag sturen de Android-, Windows-, macOS- en Linux-versies een rapport naar fushi.moe met een op het apparaat afgeleide installatie-ID (eenrichtingsafleiding van de machine-ID van het systeem, zodat die een herinstallatie overleeft; de ID zelf verlaat het apparaat nooit), de app-versie, het platform, het updatekanaal, de interfacetaal, de CPU-architectuur, de hoofdversie van het besturingssysteem en de installatiebron (zoals een appstore of het installatieprogramma), zodat we kunnen tellen hoeveel mensen Fushi gebruiken en hoeveel er nog op oude versies zitten. Het bevat geen account-, bibliotheek- of leesgegevens; de server slaat je IP-adres niet op, alleen het land of de regio dat daaruit is afgeleid. Zolang het aanstaat, wordt ook de controle op mededelingen (om de paar uur) geteld per datum, versie, platform en land of regio. Om het te stoppen zet je **Gebruiksstatistieken delen** uit onder **Instellingen → Systeem en info → Privacy**; mededelingen komen nog steeds binnen, ze worden alleen niet geteld. De iOS-versie verstuurt het niet.

De functies die wél online gaan, moet je allemaal zelf aanzetten:

- **Synchronisatie en back-up**: via diensten die je zelf instelt — Google Drive / OneDrive / Dropbox, WebDAV / FTP / SFTP of [Fushi Interconnect](/faq/interconnect.nl) (je eigen computer of een Fushi-server); inloggegevens blijven op het apparaat.
- **Fushi-account en klassement** (experimenteel): er wordt niets geüpload totdat je je registreert met een verificatiecode per e-mail. Wat wordt geüpload en openbaar gemaakt: bijnaam, avatar, titels, auteurs, omslagen en afrondingsdata van werken die je hebt uitgelezen of aan het lezen bent, gelezen tekens en bestede tijd per werk, en gelezen tekens per dag. Het e-mailadres wordt alleen gebruikt om codes te ontvangen; de server bewaart een onomkeerbare hash, niet het adres. Afzonderlijke werken kunnen als niet openbaar worden gemarkeerd.
- **AI-functies**: ze gebruiken de aanbieder die je zelf instelt onder **Instellingen → AI**; de relevante inhoud (de zin van een opzoeking, een tekstvak in een manga, …) gaat naar die aanbieder, die jou de kosten in rekening brengt — zie [Wat is AI-download?](/faq/ai-download.nl).
- **Anki-synchronisatie (zonder Anki)**: synchroniseert rechtstreeks met de Anki-synchronisatieserver die je invoert; gebruikersnaam en wachtwoord blijven op het apparaat.
- **Mediatracking** (optionele module, standaard uit): zodra je inlogt bij Bangumi / AniList / MangaBaka, wordt de aflevering, het hoofdstuk of het deel dat je hebt bereikt rechtstreeks vanaf je apparaat naar die sites gestuurd, zie [mediatracking](/faq/media-tracking.nl).
- **Feedback**: als je feedback vanuit de app verstuurt, gaat wat je schrijft en wat je zelf toevoegt (screenshots, video's, bestanden, logboeken, apparaatinfo) naar de ontwikkelaars en wordt het alleen gebruikt om problemen te onderzoeken, zie [waar te melden](/faq/feedback.nl). Als apparaatinfo is toegevoegd en gebruiksstatistieken aanstaan, wordt ook de installatie-ID meegestuurd, zodat de ontwikkelaars kunnen zien welke versies dat apparaat heeft gedraaid en of er een oplossing is aangekomen. Crashlogs worden alleen verstuurd nadat Fushi het je vraagt, tenzij je „Crashlogs automatisch versturen” aanzet.

Details in het [privacybeleid](/privacy).
