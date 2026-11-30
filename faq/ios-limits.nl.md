---
title: "Hoe installeer ik Fushi op iOS? Waarom zijn er op iPhone geen Ontdekken en online bronnen?"
description: "Fushi voor iPhone / iPad wordt geïnstalleerd via TestFlight en heeft iOS 15.1 of nieuwer nodig. Door de App Store-reviewregels heeft de iOS-versie geen Bladeren-module: geen Ontdekken-pagina, geen online manga- / video- / romanbronnen en geen downloadcentrum. Lokaal geïmporteerde light novels, manga en anime werken zoals gewoonlijk, en opzoeken en kaarten maken, Fushi-herhaling, mediaservers en onderlinge koppeling zijn er allemaal; de pagina Spellen is een streamingclient."
category: "Installatie & instellingen"
order: 41.4
date: 2026-11-30
lang: nl
---

Fushi op iPhone en iPad wordt geïnstalleerd via **TestFlight** en heeft **iOS 15.1 of nieuwer** nodig. Het is dezelfde interface, lezer en speler als op de andere platforms, maar de App Store-regels laten een paar soorten functies weg. Hieronder: eerst hoe je het installeert, daarna wat er ontbreekt, waarom, en hoe je het kunt omzeilen.

## Hoe installeer ik het op iPhone / iPad?

1. Installeer Apple's **TestFlight**-app vanuit de App Store.
2. Open op je iPhone / iPad de openbare TestFlight-uitnodigingslink van Fushi: [testflight.apple.com/join/j88d69jx](https://testflight.apple.com/join/j88d69jx) (ook in de iOS-rij op de [downloadpagina](/nl/download) staat "Installeren via TestFlight").
3. Tik in TestFlight op "Accepteren" → "Installeren"; daarna verschijnt Fushi op je beginscherm.
4. Bij de eerste start opent de startwizard: kies taal en thema, kies functies, installeer het aanbevolen pakket en kies "Hoe je herhaalt". De standaard is **Fushi-herhaling**, die ook op iOS is ingebouwd; de kaarten die je maakt gaan rechtstreeks naar de herhaling. Zie [Kan ik herhalen zonder Anki?](/faq/srs.nl)
   - **Als je liever Anki blijft gebruiken**: tik in die stap op "Toch Anki gebruiken…"; op iOS koppelt dat AnkiMobile. Zie [Hoe koppel ik Anki?](/faq/anki.nl)

**Updates**: nieuwe versies komen via TestFlight, meestal een paar dagen later dan op de andere platforms (ze gaan eerst door de verwerking van Apple). Ga in Fushi naar **Instellingen → Systeem en info** en tik op "Controleren op updates"; als er een nieuwe versie is, krijg je een knop "TestFlight openen" die je daarheen brengt om bij te werken. iOS staat installeren vanuit de app niet toe, dus er is geen schakelaar "Updates automatisch installeren".

GitHub Releases heeft ook een `fushi-<version>-ios.ipa`. Dat pakket is **niet ondertekend** en alleen bedoeld voor mensen die apps zelf ondertekenen en sideloaden; iedereen anders gebruikt TestFlight. Een gesideloade installatie heeft dezelfde functies als die van TestFlight, dus de beperkingen hieronder gelden ook daarvoor.

## Welke functies ontbreken op iOS?

De iOS-versie heeft geen **Bladeren**-module. Concreet is het volgende niet beschikbaar op iPhone / iPad:

| Ontbreekt | Wat het op andere platforms is |
|---|---|
| **Ontdekken** | Het tabblad "Ontdekken" van de Bladeren-module, plus het subtabblad "Ontdekken" van elke bibliotheekpagina (boeken, manga, video, spellen); de ingebouwde externe ontdekkingsbronnen en video-resource-indexeerders (servers waarvan je zelf het adres invoert — OPDS, AList / OpenList, Kavita, Audiobookshelf — worden niet geraakt en kun je nog steeds doorbladeren, lezen en naar het apparaat downloaden) |
| **Online mangabronnen** | Mihon-extensies en mokuro.moe-volumedownloads; zie [Hoe lees ik manga online en haal ik de tekst met OCR op voor kaarten?](/faq/manga-online.nl) |
| **Online videobronnen** | Aniyomi-extensies; zie [Hoe stream ik anime via een videobron?](/faq/anime-online.nl) |
| **Online romanbronnen** | LNReader-plugins |
| **Downloadcentrum** | De downloadwachtrij voor BitTorrent / magnet / directe links, inclusief een externe qBittorrent |
| **Online muziekbronnen** | Pluginbronnen in de muziekmodule die verbinding maken met muziekplatforms van derden, en de ingebouwde YouTube-bron (je lokale bibliotheek en je eigen Jellyfin- / Subsonic-servers werken zoals gewoonlijk) |
| **Blu-ray AACS-ontsleuteling** | Versleutelde Blu-ray-schijven kunnen niet direct worden afgespeeld (ontsleutelde kopieën en onversleutelde schijven spelen zoals gewoonlijk af) |

Ook de "AI-download" op de Ontdekken-pagina is weg; zie [Wat is de AI-download?](/faq/ai-download.nl)

## Waarom ontbreken ze? Niet omdat iOS het niet kan

Niets hiervan is technisch onmogelijk — dezelfde code draait op Android, Windows en macOS. De reden is dat de **App Store-reviewrichtlijnen** dit soort functies **niet toestaan**: ingebouwde contentindexen en torrentbronnen van derden, contentbron-hosts die tijdens het draaien willekeurige extensierepository's van derden laden (Mihon- / Aniyomi-extensies, LNReader-plugins — de plugins zelf zijn code van derden), algemene BitTorrent- / magnet-downloaders en het verwijderen van kopieerbeveiliging van schijven leiden tot afwijzing van apps.

Fushi haalt daarom precies deze mogelijkheden uit de iOS-versie en verder niets; de andere vier platforms worden niet via een store verspreid en worden helemaal niet geraakt. Wat bepalend is, is "is dit iOS?", niet of je via TestFlight hebt geïnstalleerd of hebt gesideload.

## Wat blijft er op iOS behouden?

Afgezien van die tabel werkt alles zoals op de andere platforms:

- **Lokaal importeren, lezen en afspelen**: EPUB-light novels, manga, lokale video's en anime en luisterboeken kunnen allemaal worden geïmporteerd; de lezer, de videospeler, opzoeken met een tik en tweetalige ondertitels zijn er allemaal.
- **Importeren uit de Bestanden-app** (sinds 3.4.0): zet in de Bestanden-app de bestanden in de map Books / Manga / Video onder Op mijn iPhone (of iPad) › Fushi, en tik daarna in Fushi op de importpagina op "Importeren uit de Bestanden-app" om ze in één keer te importeren; bestanden die je met iTunes-bestandsdeling vanaf een computer in het hoofdniveau van de Fushi-map kopieert, worden geïmporteerd nadat Fushi het je heeft gevraagd.
- **Woordenboeken en kaarten maken**: woordenboekimport, het aanbevolen pakket, de opzoekpopup en kaarten met één tik (met zin, screenshot en originele audio); zie [Het is geïnstalleerd — hoe maak ik kaarten terwijl ik anime kijk?](/faq/first-card.nl)
- **Fushi-herhaling**: de standaardmanier om te herhalen; de ingebouwde gespreide herhaling werkt ook op iOS en de kaarten die je maakt gaan rechtstreeks naar de herhaling; zie [Kan ik herhalen zonder Anki?](/faq/srs.nl). Als je liever Anki blijft gebruiken, zet je onder **Instellingen → Kaart aanmaken** de "Bestemming van kaarten" op Anki en maak je kaarten in AnkiMobile.
- **Mediaservers**: verbinden met, bladeren door en afspelen vanaf Jellyfin / Emby / Plex zoals gewoonlijk; zie [Wat zijn Jellyfin, Emby en Plex?](/faq/media-servers.nl)
- **Fushi-onderlinge koppeling (Interconnect)**: koppel met een computer of de [Fushi-server](/faq/server.nl) om de mediabibliotheek door te bladeren, ervan te streamen en voortgang en back-ups te synchroniseren.
- **De pagina Spellen is een streamingclient**: het vastleggen van galgame-tekst / -spraak is alleen voor Windows; op iPhone / iPad toont de pagina "Spellen" de spelbibliotheken van gekoppelde Windows-pc's, laat je een spel op afstand starten en streamt het naar je toe; de kaarten worden op de pc gemaakt.

## Hoe kijk ik dan online content op iPhone?

Het soepelst is om een ander apparaat de "bron" te laten zijn terwijl de iPhone alleen kijkt:

1. Gebruik de online bronnen of downloadfuncties van Fushi op een Windows- / Mac-computer om boeken, manga en anime in een lokale bibliotheek te krijgen; heb je een NAS, dan kan de [Fushi-server](/faq/server.nl) daarop ook voor je downloaden en importeren.
2. Maak die computer of server de host en koppel de iPhone ermee via [Fushi-onderlinge koppeling](/faq/interconnect.nl) (de iPhone is de client); dan kun je op de iPhone zelf de bibliotheek doorbladeren, streamen en de voortgang synchroniseren.
3. Of zet de content in je eigen Jellyfin / Emby / Plex en kijk ernaar op de iPhone als mediaserver.

Zo is alles op de iPhone "je eigen bibliotheek", buiten wat de reviewregels beperken, en werken opzoeken en kaarten maken precies hetzelfde. Voor een overzicht van alle platforms, zie [Welke platforms worden ondersteund?](/faq/platforms.nl); voor installaties op andere platforms, zie [Hoe installeer ik Fushi op Android?](/faq/android-install.nl) en [Hoe installeer ik Fushi op macOS?](/faq/macos-install.nl)
