---
title: "Hoe stream ik anime via een videobron?"
description: "Met een Aniyomi-videobronextensie geïnstalleerd vind je een serie onder Bladeren → Bronnen en tik je op een aflevering: die speelt in de ingebouwde Fushi-speler en gaat automatisch door; bevat de stream Japanse ondertitels, dan kun je op woorden tikken om ze op te zoeken en kaarten te maken (standaard naar de Fushi-herhaling, of naar Anki). Je kunt series ook aan je bibliotheek toevoegen of downloaden. Windows, macOS, Linux en Android; niet op iOS."
category: "Video"
order: 80
date: 2026-11-30
lang: nl
---

Eerst moet er minstens één videobronextensie geïnstalleerd zijn (zie [Wat zijn Mihon- / Aniyomi-extensies?](/faq/mihon.nl)). Beschikbaar op Windows, macOS, Linux en Android; vanwege de App Store-regels heeft de iOS-versie geen online videobronnen.

## Zoeken → op een aflevering tikken → afspelen

Ga naar **Bladeren → Bronnen**, schakel rechts naar "Bronnen" en kies "Video" (het tabblad "Bronnen" bovenaan de videobibliotheek is dezelfde pagina) en open een bron: Populair / Nieuwste / Zoeken. Een serie-pagina toont details en de lijst met **afleveringen**; tik op een aflevering en die gaat meteen naar de ingebouwde speler:

- hij gebruikt de stream die de extensie bovenaan zet (stel kwaliteits- / taalvoorkeuren in bij de bronvoorkeuren van de extensie zelf); om te wisselen kies je een andere stream in het menu **Kwaliteit** van de speler — je keuze wordt voor die aflevering onthouden;
- de volgende aflevering start automatisch aan het einde; afspeelpositie, ondertitelpositie en synchronisatie-offset worden per aflevering onthouden;
- "Openen op website" brengt je naar de bronsite.

## Waar de ondertitels vandaan komen

Als de stream een ondertitelspoor bevat (in het Aniyomi-ecosysteem meestal WebVTT), wordt die als externe ondertitel geladen — **alleen bij Japanse ondertitels kun je op woorden tikken en kaarten maken**; welke taal je krijgt hangt van de site af. Biedt de site alleen Engelse / Chinese ondertitels, importeer dan zoals bij een lokale video handmatig een Japanse ondertitel ([Jimaku](https://jimaku.cc) heeft de meeste series) en [pas de timing aan](/faq/subtitle-sync.nl) als die niet klopt.

## Toevoegen aan de bibliotheek, downloaden

De serie-pagina heeft ook:

- **Toevoegen aan videobibliotheek**: elke aflevering wordt een online item in je videobibliotheek, gegroepeerd in één collectie per serie, zodat je direct vanuit de bibliotheek verder kunt kijken; nogmaals tikken voegt alleen nieuwe afleveringen toe. "Verwijderen uit videobibliotheek" verwijdert alleen de online items — gedownloade afleveringen blijven staan.
- **Deze aflevering downloaden / Alles downloaden**: slaat de video lokaal op, met voortgang onder **Bladeren → Downloads**; daarna speelt tikken op die aflevering het lokale bestand af — offline, en clips exporteren werkt ook.

## Kaarten maken van onlinevideo

Bij een stream moeten audio en beelden ter plekke worden opgehaald, wat trager is dan bij lokale bestanden. Na het tikken op maken sluit het opzoekvenster daarom direct, speelt de video door en wordt de kaart op de achtergrond gemaakt. "Mining van onlinevideo" onder **Instellingen → Kaart aanmaken** bepaalt waar die naartoe gaat:

- **Op de achtergrond** (standaard): zodra de media klaar zijn, wordt de kaart direct naar je miningdoel (Fushi-herhaling of Anki) geschreven; fouten worden gemeld en kunnen opnieuw worden geprobeerd;
- **Na het kijken**: kaarten wachten in een lijst en worden samen naar je miningdoel geschreven wanneer je de speler verlaat of op "Alles toevoegen" tikt — je kunt eerst per ongeluk gemaakte kaarten verwijderen.

## Verschil met anime-downloads

Online bronnen winnen bij direct afspelen; voor automatische Japanse Jimaku-ondertitels, abonnementen per aflevering en zelf de release kiezen gebruik je [anime-downloads](/faq/anime-download.nl).

## Veelvoorkomende situaties

- **Geen afspeelbare stream voor deze aflevering**: geen van de streams van de site voor die aflevering kon worden opgehaald — probeer een andere stream, een andere bron, of "Openen op website" om te zien of de site zelf nog leeft.
- **Slechte kwaliteit / haperen**: wissel van stream in het menu "Kwaliteit"; met één stream krijg je wat de site geeft.
- **De videobronextensie is niet geïnstalleerd of uitgeschakeld**: online items in je bibliotheek zijn afhankelijk van de oorspronkelijke extensie — installeer of activeer die opnieuw onder "Bladeren → Bronnen → Extensies".
- **Sitecontrole / niets gevonden**: zie [de veelvoorkomende situaties in het extensie-artikel](/faq/mihon.nl).
