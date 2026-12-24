---
title: "Een spraakherkenningsmodel, MOSS of een lokale TTS-engine laat zich niet downloaden – wat nu?"
description: "Tik opnieuw op Downloaden en het gaat verder waar het bleef; er begint niets opnieuw. De echte reden staat in de foutmelding (spraakherkenningsmodellen, MOSS) of in het installatielogboek (lokale Irodori-TTS, VOICEVOX, AivisSpeech). Noemt de fout een certificaat, een handshake of CERTIFICATE_VERIFY_FAILED, dan zijn de gebruikelijke oorzaken HTTPS- / webscannen van antivirussoftware of een verkeerde systeemklok."
category: "Problemen oplossen"
order: 312
date: 2026-11-30
lang: nl
---

Een paar dingen in Fushi moeten eerst naar je apparaat worden gedownload voordat ze werken: de [spraakherkenningsmodellen](/faq/asr-subtitles.nl) voor video-ondertitels en luisterboektranscriptie, MOSS (het segmentatiemodel voor Japanse video-ondertitels) en de [lokale TTS-engines die je in één stap kunt instellen](/faq/tts-voices.nl) (GPT-SoVITS, Irodori-TTS, VOICEVOX, AivisSpeech). Ze variëren van enkele honderden MB tot ruim meer dan 10 GB, dus een download die halverwege afbreekt is het meest voorkomende probleem.

## Eerst opnieuw proberen: het gaat verder

- **Spraakherkenningsmodellen en MOSS**: het al gedownloade deel blijft bewaard, en nogmaals tikken op **Model downloaden** of **MOSS downloaden** gaat verder waar het bleef. Tijdens het downloaden verbreekt en heropent Fushi de verbinding ook zelf wanneer die vastloopt of vertraagt, en gaat door. Onder **Instellingen → Modellen → Spraakherkenningsmodellen** is een taal die niet is voltooid gemarkeerd met **Gedeeltelijk gedownload**.
- **Lokale TTS-engines**: onder **Downloaden en installeren** op de installatiepagina staat „Onderbroken downloads gaan verder waar ze waren gebleven”; hetzelfde geldt als je op **Annuleren** hebt getikt: de volgende installatie gaat door.

Op een wankele verbinding hoef je dus niets te verwijderen en opnieuw te beginnen; een paar keer opnieuw tikken lukt meestal.

## Waar de echte reden wordt getoond

De zin op het scherm vertelt niet altijd het hele verhaal. De ruwe foutmelding staat hier:

- **Spraakherkenningsmodellen**: als je downloadt in het paneel voor het genereren van ondertitels of in het paneel „Transcriptie op apparaat”, verschijnt de foutmelding direct onder de downloadknop; als je downloadt onder **Instellingen → Modellen → Spraakherkenningsmodellen**, verschijnt bij een mislukking „Downloaden mislukt:” gevolgd door de reden.
- **MOSS**: in het rood getoond onder **Segmentatie** in het paneel voor het genereren van ondertitels, of op de pagina **Instellingen → Modellen → Japanse video-ondertitels**.
- **Lokale Irodori-TTS, VOICEVOX, AivisSpeech**: er verschijnt een rode melding op de installatiepagina, en de ruwe fout staat in het **Installatielogboek** onder **Downloaden en installeren** op dezelfde pagina; het opent een logvenster waaruit je kunt selecteren en kopiëren, met de nieuwste regels onderaan.
- **Lokale GPT-SoVITS**: de installatiepagina toont alleen de rode melding en heeft geen installatielogboek. Wat elke melding betekent, staat in [het artikel over lokale TTS-engines](/faq/tts-voices.nl).

Als je een downloadprobleem aan ons meldt, plak dan die ruwe foutmelding erbij; die is veel makkelijker op te sporen dan „de download is mislukt”.

## De fout noemt een certificaat of een handshake

Bevat de fout of het logboek woorden als `HandshakeException`, `CERTIFICATE_VERIFY_FAILED`, certificaat of handshake, dan is de HTTPS-verbinding mislukt tijdens het controleren van het certificaat, voordat er gegevens zijn overgedragen. Veelvoorkomende oorzaken:

- **HTTPS-scannen of webbescherming in antivirus- / beveiligingssoftware**: deze functies onderscheppen versleutelde verbindingen en tonen hun eigen certificaat om de inhoud te kunnen controleren; accepteert de downloader dat certificaat niet, dan mislukt de handshake. Zet opties als „HTTPS-scannen”, „scannen van versleutelde verbindingen” of „webbescherming” in je beveiligingssoftware tijdelijk uit, of voeg Fushi toe aan de uitzonderingen, en zet ze na het downloaden weer aan.
- **Een verkeerde systeemklok**: certificaten hebben een begin- en een einddatum, en als de datum van de computer ver afwijkt, wordt een volkomen geldig certificaat als „nog niet geldig” of „verlopen” beoordeeld. Stel de systeemtijd in op automatisch synchroniseren, controleer de tijdzone en probeer het opnieuw.
- **Werk- of schoolnetwerken**: sommige netwerken inspecteren HTTPS-verkeer, met hetzelfde effect als het scannen hierboven. Probeer een ander netwerk (bijvoorbeeld je thuisverbinding of een hotspot van je telefoon).

Zegt de fout dat het bestand niet door de controle kwam („Het gedownloade bestand kwam niet door de controle en is verwijderd. Probeer het opnieuw.”), dan is het bestand volledig gedownload maar was de inhoud onjuist, meestal weer doordat iets het onderweg heeft gewijzigd; controleer dezelfde dingen. Fushi heeft het slechte bestand al verwijderd, dus download gewoon opnieuw.

## Andere veelvoorkomende situaties

- **Te weinig schijfruimte**: GPT-SoVITS vereist ongeveer 30 GB vrij en Irodori-TTS ongeveer 6–12 GB; de groottes van de spraakherkenningsmodellen en van MOSS staan op de downloadknop of in de instellingen. Downloaden of uitpakken mislukt als de ruimte op is.
- **Een beschadigd modelbestand**: als een spraakherkenningsmodel niet te lezen is, verwijdert Fushi het automatisch en vraagt je het opnieuw te downloaden.
- **Het is gewoon traag**: een model van enkele GB kost nu eenmaal tijd; als de voortgangsbalk beweegt, heb dan geduld. Het paneel sluiten stopt de download niet, en als je het weer opent, wordt de voortgang opnieuw getoond.
