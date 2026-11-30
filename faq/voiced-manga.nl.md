---
title: "Wat is ingesproken manga? Hoe maak ik in Fushi van een mangadeel een audioversie met meerdere stemmen en luister ik mee terwijl ik lees?"
description: "Ingesproken manga is nieuw in Fushi 3.4: houd een lokaal mangadeel op de plank ingedrukt en open de \"Werkbank voor audiomanga\". Die voert OCR uit op de dialogen, laat de AI de pagina's lezen om te taggen wie elke regel zegt, laat je aan elk personage een TTS-stem toewijzen en genereert het hele deel, dat je daarna regel voor regel kunt controleren en opnieuw kunt maken. Regels kunnen ook een passend luisterboek van hetzelfde werk hergebruiken of uit een drama-cd of anime-audiotrack worden geknipt. Tik daarna in de mangalezer op \"Voorlezen\" om mee te luisteren terwijl je leest, en kaarten die je maakt bevatten de ingesproken regel. Het werkt op alle vijf de platformen; AI-tagging vereist je eigen AI-aanbieder met een model dat afbeeldingen aankan."
category: "Manga"
order: 74
date: 2026-11-30
lang: nl
---

Ingesproken manga maakt van een mangadeel een **audioversie**. De weergave gaat pagina voor pagina en markeert elke tekstballon terwijl die wordt voorgelezen. Verschillende personages krijgen verschillende stemmen, en pagina's zonder dialoog blijven even in beeld zodat je naar de tekening kunt kijken. Als het klaar is, kun je meeluisteren terwijl je leest. Woorden in de regels zoek je nog steeds op door erop te tikken en je kunt ze als kaart vastleggen, en de kaart bevat het stemaudio van die regel.

Dit is nieuw in 3.4. Om het te openen ga je naar de plank en **houd je een mangadeel ingedrukt (of klik je er met rechts op) → "Werkbank voor audiomanga"**. Op de desktop toont ook de snelle weergave in de mangazijbalk een knop "Audio toevoegen" voor delen die nog geen audio hebben, en die opent dezelfde werkbank.

## Wat je eerst nodig hebt

| Wat | Opmerkingen |
|---|---|
| **Een lokaal mangadeel** | Alleen **lokale delen** werken (zie [lokale manga importeren](/faq/manga-local.nl)). Online hoofdstukken die niet zijn gedownload, kunnen niet worden ingesproken. |
| **De dialoogtekst (OCR)** | De eerste stap van de werkbank voert OCR uit over het hele deel en slaat pagina's over die al klaar zijn. Als de herkenning slecht is, zie [als manga-OCR zich verleest](/faq/manga-ocr-tips.nl). |
| **Een AI-aanbieder** (alleen voor de route "AI-tagging + synthese") | Stel onder **Instellingen → AI** een aanbieder in en wijs die toe aan de functie "Audioregie voor manga". Het model moet afbeeldingen accepteren. Wanneer het een deel tagt, stuurt Fushi elke pagina met tekst als verkleinde JPEG, samen met de OCR-tekst, naar die aanbieder, en de aanbieder rekent zijn eigen tarieven. Fushi vraagt de eerste keer om je toestemming en toont vóór elke run een grove schatting van het aantal verzoeken. Als je weigert, wordt er niets geüpload. |
| **TTS-stemmen** (alleen voor synthese) | Dit zijn dezelfde stemmen als bij het voorlezen van luisterboeken: de systeemstem, onlinediensten zoals Microsoft Edge en diensten die op je eigen computer of lokale netwerk draaien, zoals VOICEVOX, GPT-SoVITS of Irodori-TTS. Op een computer kan Fushi Irodori-TTS ook in één stap voor je installeren (64-bits Windows, Mac met Apple silicon of 64-bits Linux). Hoe de engines verschillen en hoe je ze installeert: [voorleesstemmen en lokale TTS-engines](/faq/tts-voices.nl). |

De werkbank zelf draait op Windows, macOS, Linux, Android en iOS. Welke stemmen je kunt gebruiken, hangt af van het platform. Lokale Irodori-TTS is alleen voor desktop, dus telefoons gebruiken meestal de systeemstem, onlinestemmen of een dienst op een andere computer in het lokale netwerk.

## Drie manieren om een deel van een stem te voorzien

Je kunt voor elk werk een andere route kiezen:

1. **AI-tagging + synthese**: de algemene route, uitgebreid beschreven in de volgende sectie.
2. **Een luisterboek hergebruiken**: als het luisterboek van de oorspronkelijke roman in je bibliotheek staat en is uitgelijnd, voeg je het toe via "Luisterboekbron" → "Luisterboek toevoegen". Fushi zoekt elke mangaregel in de roman en gebruikt dat stuk van de opname voor elke regel die het vindt. Het "Beleid voor audiobron" kent drie instellingen: **Luisterboek eerst** (de opname gebruiken waar die gevonden is en de rest synthetiseren), **Alleen luisterboek** (regels die niet gevonden worden blijven stil) en **Alleen synthetiseren**. Met de lokale Irodori-engine geïnstalleerd gebruiken gesynthetiseerde regels de stem van de verteller van het luisterboek. Deze route heeft ook een voordrachtsscript nodig, dus tag het deel eerst.
3. **Audiotrack van drama of anime**: voeg onder "Audiotrack van drama / anime" drama-cd-tracks of anime-video's toe in afspeelvolgorde en tik op "Transcriberen en koppelen". Fushi transcribeert de spraak op je apparaat en koppelt die pagina voor pagina aan het deel, zodat de pagina's tijdens het afspelen vanzelf omslaan. Delen die niet overeenkomen worden toch afgespeeld, alleen zonder markering. Deze route vereist het spraakherkenningsmodel op het apparaat (de eerste keer gedownload in Instellingen) en FFmpeg, maar **geen AI-aanbieder**.

"Manga-audio importeren", in de werkbank en in het menu van de boekkaart, registreert een kant-en-klaar audiomanifest dat je al hebt.

## AI-tagging + synthese, stap voor stap

De werkbank toont vier stappen, in een zijbalk op brede schermen of bovenaan op smalle, elk met de huidige voortgang:

1. **Regels herkennen**: OCR voor het hele deel. Die blijft op de achtergrond doorlopen als je de pagina verlaat.
2. **Voordrachtsscript**: tik op "Dit volume annoteren". De AI bekijkt de paginabeelden en markeert bij elke regel de **spreker**, het **type** (vertelling, gedachte, gesproken, uitroep, gemompel, overslaan…), de **toon** en de **leesvolgorde**. OCR levert tekstblokken vaak in de verkeerde leesvolgorde op, en deze stap zet ze weer op volgorde. Geluidseffecten en handgeschreven kanttekeningen worden gemarkeerd als overslaan. Bij een reeks met meerdere delen neemt "De hele serie annoteren" personages mee van het ene deel naar het volgende. Gebruik daarna "Regels op de pagina controleren", dat eerst de "onbekende" sprekers en de regels met "Lage zekerheid" van de AI toont, en corrigeer de sprekers aan de hand van de originele pagina. **Regels die je bewerkt blijven behouden wanneer het deel opnieuw wordt geannoteerd.**
3. **Personages & stemmen**: tik op "Stemmen toewijzen" en kies een stem voor elk personage, inclusief de vertelling. Keuzes worden standaard voor de **hele serie** opgeslagen, dus latere delen nemen ze automatisch over. Zet "Alleen dit volume" aan om alleen het huidige deel te wijzigen.
4. **Voorbeeld & exporteren**: tik op "Dit volume genereren" om alles te synthetiseren, of op "Hele serie uitvoeren". Daarna kun je de regels één voor één afspelen in de studio.

### Losse regels controleren en opnieuw maken

- **Een regel klinkt niet goed**: open "Stem van deze regel bewerken" om de spreker, het type, de toon en de intensiteit te wijzigen. Je kunt ook een "Voordrachtsnotitie" schrijven (bijvoorbeeld 「おずおずと」), die stemmen die instructies accepteren zullen uitspelen, of "Typ wat er voorgelezen moet worden" gebruiken om een OCR-typefout te herstellen. Alleen die regel wordt opnieuw gegenereerd, niet het hele deel.
- **Je wilt een andere take**: "Nieuwe seed" genereert een nieuwe versie, die je daarna kunt "Behouden" of "Terugzetten".
- **Regels waarvan de synthese is mislukt** staan onder "Niet-ingesproken regels" en zijn in de afgewerkte audio voorlopig stil. Gebruik "Opnieuw met een andere stem" (dat je "Reservestemmen" op volgorde doorloopt), "Kies een stem" of "De tekst typen".

Emotie wordt ook bij de synthese gebruikt. Stemmen met emotiebesturing gebruiken die rechtstreeks, en andere stemmen drukken haar uit door snelheid, toonhoogte en volume te veranderen.

## Luisteren en kaarten maken

- Als de audio klaar is, open je het deel en tik je in de werkbalk van de lezer op "**Voorlezen**". Het speelt de afgewerkte audio af vanaf de pagina waar je bent. De afspeelbalk heeft een schuifbalk en een schakelaar "Pagina's volgen": zet die uit om zelf pagina's om te slaan zonder dat de audio verspringt.
- Afgewerkte audio gebruikt hetzelfde afspeelkanaal als luisterboeken, dus het blijft ook op de achtergrond doorspelen.
- Zoek op en maak kaarten zoals gewoonlijk terwijl het speelt. Het zinsaudio van de kaart komt, indien beschikbaar, uit die ingesproken regel.

Zonder afgewerkte audio werkt "Voorlezen" zoals voorheen: synthese met één stem on the fly, zonder werkbank.

## Naar een ander apparaat verhuizen: audiomangapakketten

"Manga-audiopakket exporteren" in de werkbank bundelt de paginabeelden, OCR, het voordrachtsscript, de afgewerkte audio en de rolverdeling van de serie in één bestand. Voer op een ander apparaat "Manga-audiopakket importeren" uit (vanuit de werkbank of het mangaimportdialoogvenster) en het speelt meteen af, zonder iets opnieuw te genereren. Deze pakketten zijn alleen bedoeld om audio te verplaatsen tussen **je eigen apparaten**.

## Veelvoorkomende situaties

- **"Wijs eerst in Instellingen › AI een AI-aanbieder toe aan de audioregie voor manga"**: aan de functie is nog geen AI toegewezen. Zie de tabel hierboven.
- **"OCR is opnieuw uitgevoerd; het script moet opnieuw worden geannoteerd"**: het script is verankerd aan OCR-tekstblokken. Nadat je de herkenning opnieuw hebt uitgevoerd, veranderen de bloknummers, dus annoteer opnieuw en genereer daarna opnieuw (je met de hand bewerkte regels blijven behouden).
- **Genereren gaat langzaam**: de snelheid hangt volledig af van de TTS-engine. Online- en systeemstemmen zijn snel. Het grote model van lokale Irodori klinkt het best, maar heeft een discrete GPU met veel VRAM nodig, en een heel deel kan uren duren. Genereren draait in een wachtrij op de achtergrond, dus je kunt intussen andere dingen doen.
- **Fushi levert geen personagestemmen mee**: alle stemmen komen uit TTS-engines of stempakketten die je zelf instelt.
