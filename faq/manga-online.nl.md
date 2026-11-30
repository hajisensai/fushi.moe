---
title: "Hoe lees ik Japanse manga online in Fushi en gebruik ik OCR om woorden op te zoeken en kaarten te maken?"
description: "Met een manga-bronextensie geïnstalleerd zoek je onder Bladeren een serie en tik je op een hoofdstuk om het online te lezen, of je voegt het toe aan je plank en downloadt hoofdstukken. Zodra de OCR op het apparaat de tekstballonnen heeft gelezen, tik je op de tekst om woorden op te zoeken en Anki-kaarten te maken. Beschikbaar op Windows, macOS, Android en Linux (iOS heeft geen online mangabronnen); als je niets met extensies te maken wilt hebben, wordt de ingebouwde Mokuro-catalogus al met OCR-gegevens geleverd."
category: "Manga"
order: 70
date: 2026-11-30
lang: nl
---

Je hebt eerst minstens één manga-bronextensie nodig (zie [Wat zijn Mihon- / Aniyomi-extensies?](/faq/mihon.nl)). Beschikbaar op Windows, macOS, Android en Linux; vanwege de App Store-regels heeft de iOS-versie geen online mangabronnen.

## Zoeken → online lezen of aan de plank toevoegen

Ga naar **Bladeren → Bronnen** (het tabblad „Bronnen” van de mangabibliotheek werkt hetzelfde), kies „Manga” en open een bron: die heeft **Populair / Nieuwste / Zoeken**; de pagina „Ontdekken” toont ook populaire, hooggewaardeerde en trending series en vergelijkt ze met je ingeschakelde bronnen.

Open een serie en **tik op een hoofdstuk om het online te lezen**, zonder eerst te downloaden. Voor series die je volgt kies je **Aan mangaplank toevoegen**: de serie staat dan op de plank zoals lokale manga, en de hoofdstuklijst volgt de bronsite.

## Hoofdstukken downloaden

Om offline te lezen, of om hele hoofdstukken te laten herkennen, download je ze: „Downloaden” naast een hoofdstuk, of „Alles downloaden”. Met „Nieuwe hoofdstukken automatisch downloaden” aan worden nieuwe hoofdstukken opgehaald zodra de site ze publiceert. De voortgang staat onder **Bladeren → Downloads**, en de downloadwachtrij kan worden gepauzeerd en hervat.

## De tekst herkennen (OCR)

Mangapagina's zijn afbeeldingen, dus de tekst in de ballonnen moet eerst worden herkend voordat je erop kunt tikken. De herkenning draait op het apparaat; druk de eerste keer op „Modellen downloaden” in de instellingen onder **Manga-OCR** (als de download niet lukt, is er ook „Lokale modellen importeren”).

- **Gedownloade hoofdstukken**: druk op **Dit hoofdstuk herkennen** of op „Alle gedownloade herkennen”; met „Herkennen na download” aangevinkt worden hoofdstukken herkend zodra de download klaar is.
- **Herkennen tijdens het lezen**: zet de „OCR-activering” van de reader op **Bij openen**, en bij het openen van een deel of hoofdstuk begint de herkenning op de achtergrond vanaf de huidige pagina, met de voortgang rechtsboven. Online gelezen hoofdstukken worden ook pagina voor pagina herkend vanaf waar je bent, alleen worden de resultaten niet bewaard; download het hoofdstuk voor een volledige run over het hele deel.
- **Andere engines**: onder „Standaard OCR-engine” kun je ook de eigen OCR van het apparaat kiezen (geen model om te downloaden, maar duidelijk slechter bij verticale ballonnen en handschrift; op iOS / macOS verwerkt Apple Vision verticale tekst) of Google Lens (online: de paginabeelden worden naar Google geüpload). Als er een [Fushi-koppeling](/faq/interconnect.nl)-host is ingesteld, kun je het werk overdragen aan de gekoppelde Fushi-koppelingsserver, zodat de telefoon helemaal geen model hoeft te downloaden. Op Windows kunnen de lokale modellen de GPU gebruiken.

Zodra alles is herkend, open je het hoofdstuk en **tik je op de tekst in een ballon om die op te zoeken**; met de plus maak je een kaart met het beeld van deze pagina. Paneel-voor-paneel lezen, de tekststrook met dialogen, inzoomen op een ballon op de plek zelf, AI-opschaling en voorlezen werken net als bij lokale manga, zie [het artikel over lokale manga](/faq/manga-local.nl); de OCR-voortgang voor hele delen staat onder **OCR-taken** in de bovenbalk van de mangaplank.

## Zonder extensies: de ingebouwde Mokuro-catalogus

Onder de mangabronnen vind je een **ingebouwde Mokuro-catalogus**: door de community voorbereide manga die al met OCR-gegevens (`.mokuro`) worden geleverd. Kies een deel, download het en lees en tik meteen, zonder herkenningsstap.

## Veelvoorkomende situaties

- **De site vereist inloggen**: het menu van de bron heeft „Inloggen”; log in op de site en tik dan op „Klaar” om de sessie te bewaren. Op de desktop kun je ook „Importeren uit browser” gebruiken, waarmee de sessie van je systeembrowser wordt overgenomen via de Fushi-browserextensie.
- **Hoofdstuk vergrendeld**: hoofdstukken die de site verkoopt of verhuurt, kunnen nog niet worden ontgrendeld door in de app in te loggen.
- **Herkenning is rommelig / ballonnen gemist**: verticaal handschrift en sierlettertypen hebben een beperkte nauwkeurigheid; probeer een bron met betere scans, of kijk of de Mokuro-catalogus dezelfde titel heeft.
- **Siteverificatie / niets gevonden**: zie [de veelvoorkomende situaties in het extensie-artikel](/faq/mihon.nl).
