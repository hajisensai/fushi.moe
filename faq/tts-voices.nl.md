---
title: "Welke stem moet voorlezen? Hoe installeer ik TTS-engines op het apparaat zoals GPT-SoVITS, Irodori-TTS en VOICEVOX?"
description: "Het voorlezen van boeken, de ingesproken manga en de uitspraak-terugvaloptie voor kaarten in Fushi delen één lijst met „Voorleesstemmen”: de systeemstem (op alle vijf de platforms, werkt offline), onlinediensten van Microsoft en Google, en externe diensten die op je computer of lokale netwerk draaien. Op een computer kan Fushi ook in één stap lokale GPT-SoVITS (alleen Windows, pakket van ongeveer 11 GB), Irodori-TTS (Windows / Mac met Apple silicon / Linux, omgeving van 2–6 GB plus een model van ongeveer 3,5 GB), VOICEVOX (ongeveer 1,8 GB) en AivisSpeech (ongeveer 200–330 MB) instellen."
category: "Boeken"
order: 60.5
date: 2026-11-30
lang: nl
---

Heb je een boek maar geen door mensen ingesproken luisterboek, dan kan Fushi het je voorlezen met spraaksynthese (TTS): tik in de lezer op **Luisteren** → **Vanaf hier voorlezen**. De huidige zin wordt gemarkeerd en de pagina's lopen mee, en net als bij een opgenomen luisterboek kun je op woorden tikken om ze op te zoeken en kaarten te maken. De „stemmen” die voorlezen vormen één lijst voor de hele app, en dezelfde stemmen worden gebruikt door **Luisterboek maken**, [ingesproken manga](/faq/voiced-manga.nl) en de [uitspraak-terugvaloptie voor kaarten](/faq/word-audio.nl) wanneer een woord geen opgenomen audio heeft.

Je beheert de lijst onder **Instellingen → Modellen → Spraaksynthese (TTS) → Voorleesstemmen** (het item **Voorleesstemmen** in het menu **Luisteren** van de lezer opent dezelfde pagina). Tik op **Stem toevoegen** en kies een soort in „Kies een spraakdienst”; tik na het aanmaken van de stem op de bewerkpagina op **Test afspelen**, en als je hem goed vindt op **Gebruiken om voor te lezen**.

## Drie soorten stemmen

| Soort | Wat het is | Goed voor |
|---|---|---|
| **Systeemstem** | De ingebouwde stem van dit apparaat, werkt offline. Beschikbaar op alle vijf de platforms; welke stemmen je krijgt en hoe goed ze klinken, hangt af van de stemmen die in het systeem zijn geïnstalleerd | Beginnen zonder iets te installeren |
| **Onlinedienst** | **Microsoft Edge**, **Microsoft Translator** en **Google Translate** hebben geen sleutel nodig; **Microsoft Azure** en **Google Cloud** hebben je eigen sleutel nodig. Ze vereisen een verbinding, en de tekst die wordt voorgelezen wordt naar die dienst verstuurd | Een natuurlijkere stem dan die van het systeem op een telefoon |
| **Externe dienst** | Een spraakdienst die op deze computer of in je lokale netwerk draait; je voert alleen het adres in | Je draait al een eigen spraakdienst, of wilt een bepaalde stem klonen |

Kies na het aanmaken van een stem met een externe dienst op de bewerkpagina onder **Dienst** welke het is. Fushi heeft deze ingebouwd:

- **GPT-SoVITS** (standaardadres `http://127.0.0.1:9880`), **Irodori studio**, **Irodori-TTS (officiële server)** (standaard `:8088`);
- VOICEVOX-compatibele engines: **VOICEVOX**, **AivisSpeech**, **SHAREVOX** (andere compatibele engines werken door het adres te wijzigen);
- **Unsloth Studio**: een lokale Unsloth Studio met een tekst-naar-spraakmodel en je opgeslagen gekloonde stemmen (standaard `http://127.0.0.1:8888`);
- **OpenAI-compatibele spraak-API**: lokale of zelfgehoste servers met `/v1/audio/speech`, bijv. VPTTS (standaard `http://127.0.0.1:8000`);
- **Aangepaste HTTP-API**: elke zelfgehoste TTS die bij geen van de bovenstaande past (GPT-SoVITS-forks en dergelijke), met de plaatshouders `{text}` `{lang}` `{speed}` `{api_key}`;
- **VOICEPEAK**: betaalde software, alleen voor computers. Fushi kan het niet voor je downloaden: koop en installeer het via de officiële site, tik dan op **Geïnstalleerde VOICEPEAK zoeken**, of kies zelf voicepeak.exe.

## Een lokale engine op een computer in één stap instellen

Wil je zelf geen dienst opzetten, dan kan Fushi vier lokale engines in één stap op een computer installeren: het downloadt van de officiële bron, pakt alles uit en configureert het, zonder opdrachtregel. Eenmaal geïnstalleerd start de engine automatisch bij het voorlezen en stopt hij wanneer Fushi sluit. Er zijn twee ingangen:

- Bovenaan „Kies een spraakdienst” (het dialoogvenster dat **Stem toevoegen** opent) vind je „GPT-SoVITS op deze computer instellen”, „Irodori-TTS op deze computer instellen”, „VOICEVOX op deze computer instellen” en „AivisSpeech op deze computer instellen” (items die deze computer niet kan uitvoeren verschijnen niet);
- **Instellingen → Modellen → Spraaksynthese (TTS)** heeft ook de rijen **Lokale GPT-SoVITS** en **Lokale Irodori-TTS**, die laten zien of ze zijn geïnstalleerd en of de dienst draait.

Android en iOS hebben deze niet. Gebruik op een telefoon de systeemstem, een onlinedienst, of een dienst die je zelf op een andere machine in je lokale netwerk draait.

| Engine | Platforms | Download en ruimte | Hardware |
|---|---|---|---|
| **Lokale GPT-SoVITS** | Alleen Windows | Officieel pakket ongeveer 11 GB, uitgepakt ongeveer 19 GB; vereist ongeveer 30 GB vrije ruimte, de download wordt na het uitpakken verwijderd | NVIDIA-videokaart; zonder draait het op de CPU, veel trager |
| **Lokale Irodori-TTS** | 64-bit Windows, Mac met Apple silicon, 64-bit Linux | Eigen Python en PyTorch (2–6 GB) plus het v4.1-model (ongeveer 3,5 GB); vereist ongeveer 6–12 GB vrije ruimte | NVIDIA-GPU (CUDA 12.8), AMD-GPU (ROCm, alleen Linux), Apple silicon (Metal) of CPU |
| **Lokale VOICEVOX** | 64-bit Windows, Mac met Apple silicon, Linux (x64 / ARM64) | Officiële engine 0.26.0, ongeveer 1,8 GB; de NVIDIA-versie ongeveer 3,3 GB | Draait op de CPU; DirectML (elke videokaart) op Windows, NVIDIA-videokaart (CUDA) op Windows en x64-Linux |
| **Lokale AivisSpeech** | 64-bit Windows, Mac met Apple silicon, Linux (x64 / ARM64) | Officiële engine 1.2.0, ongeveer 200–330 MB afhankelijk van het platform; de eerste start downloadt ook het standaard stemmodel | CPU |

Hoe elk ervan is:

- **GPT-SoVITS**: eenmaal geïnstalleerd is een stemvoorbeeld van 3–10 seconden genoeg om in die stem voor te lezen. De installatiepagina herkent je **Grafische kaart** en kiest daarbij de passende **Pakketeditie** (**Standaard** of **RTX 50-serie**); onder **Downloadbron** kun je wisselen tussen **Hugging Face (officieel)** en **ModelScope (spiegel op het Chinese vasteland)**. Heb je het pakket al zelf gedownload en uitgepakt, tik dan op **Een uitgepakt pakket gebruiken** en kies die map (met daarin runtime en api_v2.py) om de download over te slaan.
- **Irodori-TTS**: upload een schone opname van één spreker (van een paar seconden tot twee minuten) en het leest in die stem voor, of beschrijf een stem in woorden; zonder upload leest ook de ingebouwde stem „none” voor. De **Rekenbackend** staat standaard op CUDA wanneer een NVIDIA-kaart wordt herkend en anders op de CPU (op een Mac getoond als Apple silicon (Metal)). Er zijn drie **Model**-keuzes: **v4.1 Small (beste kwaliteit)**, **v4.1 Small MF (meerdere keren sneller, goed voor CPU)** en **v4 Large (stempakketten en offline productie; ongeveer 13 GB, vereist een GPU met veel VRAM)**. De **Downloadbron** kan **Hugging Face (officieel)** of **hf-mirror.com (spiegel op het Chinese vasteland)** zijn.
- **VOICEVOX**: gratis Japanse personagestemmen; kies na het instellen een personage en een stijl en speel een test af. Elk personage heeft eigen gebruiksvoorwaarden, en wanneer je gegenereerde audio publiceert, moet je het vermelden als „VOICEVOX:naam van het personage”.
- **AivisSpeech**: ook gratis Japanse stemmen; elk stemmodel heeft een eigen licentie, controleer die dus voordat je gegenereerde audio publiceert.

Tik na de installatie op de installatiepagina op **Een stem maken met deze dienst**, en er verschijnt een stem die naar de lokale dienst verwijst in je voorleesstemmen. De eerste start laadt de modellen en kan een minuut of twee duren. Om een engine kwijt te raken, tik je op zijn installatiepagina op **Lokale GPT-SoVITS verwijderen** (bij de andere is het „Lokale Irodori-TTS verwijderen” enzovoort): het stopt de dienst en verwijdert de hele installatiemap. Heb je GPT-SoVITS naar een zelf uitgepakt pakket laten verwijzen, dan laat **Dit pakket niet meer gebruiken** Fushi het alleen vergeten en worden er geen bestanden verwijderd.

## Waar vind je het installatielogboek

De knop op de installatiepagina heet **Downloaden en installeren**. Je kunt een download **Annuleren**, en als je na een onderbreking opnieuw op **Downloaden en installeren** tikt, gaat het verder waar het bleef.

- **Lokale Irodori-TTS / VOICEVOX / AivisSpeech**: direct onder **Downloaden en installeren** staat een rij **Installatielogboek**. Die opent een logvenster waaruit je kunt selecteren en kopiëren, met de nieuwste uitvoer onderaan. Als de installatie mislukt, verschijnt er een rode melding op de pagina en staat de eigenlijke foutmelding in het installatielogboek.
- **Lokale GPT-SoVITS**: de installatiepagina heeft geen installatielogboek; bij een mislukking verschijnt alleen de rode melding (zie de tabel hieronder).
- Start de dienst na de installatie niet („De dienst stopte tijdens het starten. Bekijk het logboek.” of „De dienst was niet op tijd gereed. Bekijk het logboek.”), kijk dan bij **Dienstlogboek** op de pagina van de geïnstalleerde engine; alle vier de engines hebben het.

## Wat de foutmeldingen bij de installatie betekenen

| Melding | Wat het betekent en wat te doen |
|---|---|
| De download is mislukt. Controleer je netwerk of kies een andere downloadbron en probeer het opnieuw; hij gaat verder waar hij stopte. | Een weggevallen verbinding, een time-out of een HTTPS-verbinding die niet tot stand kwam, eindigen allemaal hier. Opnieuw proberen zet de download voort; GPT-SoVITS en Irodori-TTS kunnen ook naar een andere **Downloadbron** wisselen. VOICEVOX en AivisSpeech downloaden alleen van de officiële GitHub-releases, dus er is geen bron om naar te wisselen. |
| Het gedownloade bestand kwam niet door de controle en is verwijderd. Probeer het opnieuw. | Het bestand is volledig gedownload maar de controlesom klopte niet (onderweg beschadigd of gewijzigd). Het is verwijderd; download gewoon opnieuw. |
| Kan niet naar de installatielocatie schrijven | De installatiemap is niet beschrijfbaar of in gebruik; kies een andere **Installatielocatie**. |
| Uitpakken mislukt. Zorg dat de schijf genoeg vrije ruimte heeft. | Meestal te weinig ruimte; maak vrij wat de tabel hierboven vermeldt en probeer het opnieuw. |
| Deze versie van Windows kan geen 7z-archieven uitpakken… | GPT-SoVITS pakt uit met een in Windows ingebouwd hulpmiddel, dat oudere versies missen: werk Windows bij, of pak het pakket zelf uit en kies **Een uitgepakt pakket gebruiken**. |
| Er is geen hulpmiddel gevonden om het pakket uit te pakken… | VOICEVOX / AivisSpeech: installeer op Linux unzip (VOICEVOX) of p7zip (AivisSpeech); werk op Windows het systeem bij. |
| Het instellen van de Python-omgeving is mislukt. Bekijk het installatielogboek en probeer het opnieuw. | Irodori-TTS kreeg een fout bij het installeren van zijn eigen Python en PyTorch; de reden staat in het **Installatielogboek**. |
| Deze computer wordt niet ondersteund / Er is geen officieel pakket voor dit platform | Het systeem of de architectuur van deze computer staat niet in de tabel hierboven (bijvoorbeeld Windows op ARM). |

Blijft de download mislukken en noemt de fout een certificaat of een handshake, zie dan [een model of lokale TTS-engine laat zich niet downloaden](/faq/model-download.nl).

## Welke kiezen

- **Gewoon beginnen met luisteren**: de systeemstem of **Microsoft Edge**, niets in te stellen;
- **Japanse personagestemmen op een bescheiden computer**: VOICEVOX of AivisSpeech — kleine downloads die op de CPU draaien;
- **Voorlezen in één bepaalde stem**: GPT-SoVITS (Windows + NVIDIA-kaart) of Irodori-TTS — een stemvoorbeeld is genoeg om hem te klonen;
- **Een heel boek of een manga-deel offline met de beste kwaliteit produceren**: het v4 Large van Irodori-TTS met stempakketten, maar dat vereist een aparte GPU met veel VRAM, en een heel deel kan uren duren.

Fushi levert geen personagestemmen mee; elke stem komt van een engine die je zelf instelt of koppelt. Heb je Fushi nog niet, haal het dan op de [downloadpagina](/nl/download).
