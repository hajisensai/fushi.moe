---
title: "Mijn anime / video heeft geen Japanse ondertitels – kan spraakherkenning ze maken?"
description: "Ja. Ondertitelmenu → \"Ondertitelwerkbank\" → \"Ondertitels genereren\" in de Fushi-speler laat een spraakmodel op het apparaat de hele aflevering verwerken en maakt tekstondertitels waarop je kunt tikken om woorden op te zoeken en Anki-kaarten te maken. Er wordt niets geüpload; de eerste keer wordt een model gedownload (ongeveer 625 MB voor het Japanse videomodel), en het werkt op alle vijf de platforms – niet alleen met lokale video's, maar ook met online streams, webvideo's, dvd / Blu-ray en bestanden buiten de bibliotheek."
category: "Video"
order: 83
date: 2026-11-30
lang: nl
---

De ideale combinatie om Japans te leren met anime is „originele video + Japanse ondertitels": ondertitels waarop je kunt tikken om iets op te zoeken en die je tot kaarten met het originele geluid en beeld van de zin kunt maken. Maar veel video's hebben nergens Japanse ondertitels: obscure oudere series, dramaseries, variétéshows, van YouTube opgeslagen interviews, colleges die je zelf hebt opgenomen. Het antwoord van Fushi is het apparaat zelf te laten „luisteren": een spraakherkenningsmodel (ASR) op het apparaat zet de dialoog van de hele aflevering om in een getimede tekstondertitel, die je daarna gebruikt zoals elke externe ondertitel.

Het korte antwoord: **het werkt, het draait volledig op je apparaat en er wordt geen audio geüpload**; de prijs is een modeldownload de eerste keer, wat wachttijd per aflevering en een lagere nauwkeurigheid dan een door mensen gemaakte ondertitel. Bestaat er een kant-en-klare ondertitel, [zoek die dan eerst](/faq/subtitle-download.nl): dat is sneller en nauwkeuriger; transcribeer als er niets te vinden is.

## Ondertitels genereren vanuit de speler

1. Open de video, ga in de speler naar het menu **ondertitels** (de groep ondertitelsporen) en tik op **Ondertitelwerkbank**. Sinds 3.4.0 is dit op alle vijf de platforms een pagina op volledig scherm: aan de ene kant referentiemateriaal (het huidige beeld, een regel-voor-regeltabel van de hele ondertitel, ondertitels in andere talen op hetzelfde moment), aan de andere kant de hulpmiddelen.
2. Bovenaan de hulpmiddelen staat **Ondertitels genereren**, waarvan de opties direct in de werkbank zijn ingebed:
   - **Doel**: de huidige aflevering;
   - **Ondertitelbestand opslaan**: standaard aan; het schrijft `<videonaam>.<taal>.srt` naast de video, zodat ook andere spelers het kunnen gebruiken (bij online streams, schijven en andere bronnen waar het niet naast kan worden geschreven, komt het in de eigen ondertitelmap van Fushi);
   - **Taal**: alleen **Japans** en **Mandarijn**; Fushi selecteert er vooraf een op basis van de inhoudstaal van de video, de tags van het audiospoor of de opgehaalde metadata;
   - **Spraakmodel**: of het videospraakmodel van deze taal is gedownload; zo niet, tik dan op **Model downloaden**;
   - **Segmentatie**: zie „Wat doet MOSS onder ‚Japanse video-ondertitels’?” hieronder;
   - **AI-proeflezen**: zie hieronder.
3. Tik op **Starten**. Het paneel toont de voortgang fase voor fase; je kunt halverwege **Annuleren**, en **Doorgaan** gaat later verder vanaf de al voltooide stappen.
4. Als het klaar is, wordt de ondertitel gekoppeld en geselecteerd als externe ondertitel, en verschijnt er een nieuw item in de lijst met ondertitelsporen. Tik op een woord in de ondertitel om het op te zoeken, tik op de plus om [een kaart te maken](/faq/first-card.nl).

In een paar gevallen (bijvoorbeeld wanneer het audiospoor van de huidige Blu-ray-titel niet kan worden gelezen) toont de werkbank geen ingebedde opties, maar alleen een rij **Ondertitels genereren**; als je erop tikt, wordt uitgelegd waarom, of het hieronder beschreven transcriptiepaneel wordt direct geopend.

### Geen Japans of Mandarijn? Zet „Ondertitelbestand opslaan” uit

Met **Ondertitelbestand opslaan** uit houdt Ondertitels genereren alleen **Doel**, **Ondertitelbestand opslaan** en **AI-proeflezen** over, en **Starten** opent het paneel **Transcriptie op apparaat**. Deze route is bedoeld voor gebruik binnen Fushi en ondersteunt meer spraaktalen en engines; daarna kun je in het transcriptiepaneel nog steeds een bestand opslaan met **Ondertitelbestand exporteren**:

- **Spraaktaal**: de taal die in de video wordt gesproken. De verkeerde taal geeft onzin en is de meest voorkomende oorzaak van mislukking;
- **Model**: elke taal heeft een standaardmodel; de keuzelijst zegt of het „Specifiek — meest nauwkeurig voor deze taal” of meertalig is, of het bij telefoons of desktops past en hoe groot de download is;
- **Versnelling**: standaard „Automatisch”, of „Alleen CPU”.

Is het model nog niet gedownload, tik dan op **Model downloaden** en daarna op **Transcriptie starten**. Het paneel toont voortgang, verstreken tijd, geschatte resterende tijd en de snelheid ten opzichte van realtime. Je kunt halverwege **Pauzeren**; de voortgang wordt bij controlepunten opgeslagen, en **Transcriptie hervatten** gaat later verder waar het bleef in plaats van opnieuw te beginnen. De gegenereerde ondertitel wordt per aflevering opgeslagen, dus hij is er de volgende keer dat je opent nog.

De modellijst van het transcriptiepaneel heeft ook **Cloud (Whisper API)**: die uploadt de audio naar de provider die je onder „Instellingen › AI” aan „Cloudtranscriptie” hebt toegewezen en die je daarvoor in rekening brengt; kies je die niet, dan wordt er geen audio geüpload.

**AI-proeflezen** is optioneel. Met opslaan van het ondertitelbestand aan bouwt het eerst een glossarium van de eigennamen van het werk, verbetert daarna namen en verkeerd verstane woorden en voegt interpunctie toe; met opslaan uit verbetert de AI na de transcriptie typefouten en interpunctie. Geen van beide verandert het aantal regels of de timing; beide sturen de herkende tekst naar de provider die je onder „Instellingen › AI” aan „Ondertitels nalezen” hebt toegewezen, en leggen de eerste keer dat je ze aanzet uit wat ze versturen; laat je het uit, dan wordt er niets geüpload.

Welke video's werken: elk lokaal videobestand; sinds 3.4.0 ook online streams, video's die in webpagina's worden afgespeeld, dvd- / Blu-ray-schijven en bestanden die niet in de bibliotheek staan – Fushi haalt de volledige audio van de aflevering op en genereert de ondertitel lokaal.

Als je een video van een ander apparaat bekijkt via [Fushi-koppeling](/faq/interconnect.nl), zijn er twee gevallen:

- **Ondertitelbestand opslaan aan** (de standaard): de hele generatie draait op de host die de video heeft, en het paneel zegt „Draait op `<host>`”. Het spraakmodel, MOSS en AI-proeflezen zijn die van de host (AI-proeflezen gebruikt de provider die op de host aan „Ondertitels nalezen” is toegewezen); de ondertitel wordt naast de video op de host geschreven, daarna teruggehaald en bij jou als externe ondertitel gekoppeld. Is Fushi op de host te oud, dan vraagt het paneel je eerst de host bij te werken.
- **Ondertitelbestand opslaan uit**: de host knipt het volledige huidige audiospoor van de aflevering eruit en stuurt het over, en het wordt in het transcriptiepaneel op dit apparaat getranscribeerd.

Verder geldt, waar de video ook staat: biedt een gekoppelde interconnect-host transcriptie aan, dan krijgt het transcriptiepaneel een keuze **Uitvoeren op**: **Dit apparaat** of „`<host>` (interconnect-host)”, waarmee de audio aan die host wordt overgedragen om te transcriberen.

## Andere hulpmiddelen in de ondertitelwerkbank

- **Japans uit tweetalige ondertitels halen**: heb je alleen een Chinees-Japanse tweetalige ondertitel, dan slaat het alleen de Japanse regels op als nieuwe ondertitel en schakelt erheen, zonder het origineel aan te raken;
- **Opnieuw timen met spraakmodel**: timet elke regel op zijn audio, zie „Opnieuw timen" hieronder;
- **Uitlijnen op ingebedde ondertitels**: lijnt een externe ondertitel uit op het teksttondertitelspoor van de video zelf.

Storen ingebrande Chinese ondertitels, dan kan het „Ondertitelmasker" in de groep „Ingebrande ondertitels" onder **Instellingen → Video → Ondertitels** ze afdekken; met de positioneringsmodus **Slim** zoekt het de ingebrande tekst met OCR op het apparaat en dekt het alleen af zolang er tekst in beeld is, en de eigen ondertitels van Fushi blijven boven het masker zichtbaar.

## Hoe groot zijn de modellen en waar staan ze

Modellen zijn per taal opgesplitst; je downloadt alleen wat je gebruikt:

- **Japans** voor video gebruikt NVIDIA Parakeet TDT-CTC 0.6B ja, een speciaal Japans model: bij anime en ander geluid dat met muziek en geluidseffecten is gemengd, ligt de leesfoutenratio ongeveer half zo hoog als die van ReazonSpeech. Telefoons en computers zonder bruikbare GPU draaien de int8-gekwantiseerde versie, ongeveer 625 MB; op Windows met een GPU met minstens 4 GB videogeheugen wordt de fp32-versie gebruikt, ongeveer 2,5 GB. ReazonSpeech' k2-v2 (als int8 ongeveer 160 MB) is het Japanse model voor schone spraak zoals luisterboeken.
- **Engels, Mandarijn, Kantonees, Koreaans, Russisch, Vietnamees en Thai** hebben elk een eigen model.
- **Duits, Spaans, Frans, Italiaans, Nederlands, Portugees, Turks, Indonesisch en Arabisch** delen één meertalig model (Omnilingual, in de orde van 1 GB) – brede dekking, maar per taal minder nauwkeurig dan een speciaal model; het transcriptiepaneel markeert het als „Groot — het best op een desktop-GPU".

Gedownloade modellen beheer je onder **Instellingen → Modellen → Spraakherkenningsmodellen**: per taal staat of die gedownload is en hoeveel ruimte hij inneemt, hoeveel hij nodig heeft, of dat hij gedeeltelijk gedownload is. Verwijder wat je niet gebruikt om ruimte vrij te maken; de volgende keer dat je in die taal transcribeert, wordt je gevraagd opnieuw te downloaden. Is een modelbestand beschadigd en onleesbaar, dan verwijdert Fushi het automatisch en vraagt je het opnieuw te downloaden. Mislukt een download of wordt hij nooit klaar, zie [een model laat zich niet downloaden](/faq/model-download.nl).

Als je graag met modellen sleutelt, biedt het transcriptiepaneel ook **Lokaal model toevoegen…**: kies een map met een sherpa-onnx-export (het trio encoder / decoder / joiner, of één enkel CTC-model, plus tokens.txt). De bestanden blijven waar ze zijn en worden niet gekopieerd.

## Hoe lang duurt een aflevering

Dat hangt af van het apparaat en de versnelling. Ruwweg:

- **Windows met een aparte GPU**: Automatisch draait het fp32-model op de GPU (DirectML), de snelste combinatie. Het transcriptiepaneel zegt „Draait op …" zodat je ziet of de GPU of de CPU wordt gebruikt, en meldt het wanneer de GPU niet beschikbaar was en op de CPU is teruggevallen;
- **macOS / Windows zonder GPU / Linux**: Automatisch gebruikt int8 op de CPU, wat snel genoeg is. macOS biedt ook de versnellingsoptie **CoreML (FP32)**, maar in tests was die bij het Japanse model niet per se sneller dan de CPU, dus het is niet de standaard;
- **Android / iOS**: het lichte Japanse model draait ook op telefoons, maar merkbaar trager en met meer batterijverbruik en warmte – sluit de oplader aan en laat het draaien. Het grote meertalige model is gemarkeerd als „Groot — draait op telefoons, maar langzaam".

Het getal „×N snelheid" in het transcriptiepaneel is de huidige snelheid ten opzichte van de lengte van de audio; in één oogopslag zie je hoe lang je moet wachten.

Op iOS 26 / macOS 26 bevat de modellijst ook **Systeemspraak (Apple)**: die gebruikt het eigen spraakmodel van het systeem in plaats van dat van Fushi te downloaden, al downloadt het systeem de eerste keer dat je een taal gebruikt wel zijn eigen taalbestanden (door het systeem bewaard en gedeeld tussen apps). Deze engine kan niet halverwege een bestand pauzeren; stoppen gooit de voortgang van het huidige bestand weg.

## Hoe nauwkeurig is het, en wanneer wordt het slechter

Spraakherkenning is geen menselijke transcriptie – stel je verwachtingen daarop af:

- Scènes met **duidelijke dialoog en rustige muziek** (slice-of-life-anime, drama's, interviews, podcastachtige inhoud) komen nauwkeurig uit; alledaagse woordenschat klopt in principe en is ruim goed genoeg om op te zoeken en kaarten van te maken;
- Scènes met **veel muziek en geluidseffecten** (gevechten, OP / ED, insertsongs) laten eerder regels vallen of krijgen tekens fout;
- **Door elkaar pratende stemmen, schreeuwen, dialecten en mompelen** lijden er ook onder;
- Namen, eigennamen en verzonnen woorden worden vaak als homofoon geschreven – die kon je toch niet opzoeken, dus het maakt weinig uit;
- Verwacht niet veel van liedjes.

Praktische tips:

- **Kies de juiste taal** – de verkeerde is de gebruikelijke reden voor „het kwam als onzin eruit";
- Zet bij Blu-rays / films met meerdere audiosporen de speler eerst op het Japanse spoor; Fushi transcribeert het op dat moment geselecteerde audiospoor;
- Controleer voor je een kaart maakt of de regel overeenkomt met wat je hoorde; staat er een fout teken in, verbeter het dan in de kaarteditor voor het opslaan in plaats van een herkenningsfout te onthouden;
- Regels in een gegenereerde ondertitel worden bij spraakpauzes afgekapt, dus hun lengte verschilt van een door mensen gemaakte ondertitel – dat is normaal.

## Wat doet MOSS onder „Japanse video-ondertitels”?

Voordat het spraakmodel een aflevering kan transcriberen, moet het geluid in korte stukken worden geknipt. Deze stap heet **segmentatie**. Hoe dat gebeurt kies je onder **Instellingen → Modellen → Japanse video-ondertitels**, en het generatiepaneel heeft dezelfde keuze **Segmentatie**:

- **Schuivend venster**: knipt het geluid in vaste vensters van 15 seconden. Het werkt op elk apparaat, maar de knippen negeren wie er spreekt en waar een zin eindigt;
- **MOSS**: een apart model, MOSS-Transcribe-Diarize (uitgevoerd via audio.cpp), luistert eerst naar de hele aflevering en splitst die op in zinnen die per spreker zijn gelabeld; het Japanse videomodel Parakeet transcribeert ze daarna één voor één. De tekst die MOSS zelf hoorde, blijft bewaard als tweede concept waarmee het AI-proeflezen vergelijkt als dat aanstaat;
- **Automatisch** (standaard): gebruikt MOSS wanneer deze computer het kan uitvoeren en de MOSS-bestanden al zijn gedownload, anders het schuivende venster, en het paneel zegt waarom MOSS niet is gebruikt (bijvoorbeeld „MOSS niet beschikbaar: het MOSS-model is niet gedownload”). Kies je **MOSS** expliciet en kan het niet draaien, dan stopt het genereren met een fout in plaats van stilletjes terug te vallen.

MOSS is niet beperkt tot Japans: het segmenteert beide keuzes onder **Taal** in het generatiepaneel, **Japans** en **Mandarijn**. Bij Mandarijn worden de zinnen die MOSS knipt niet door Parakeet maar door het model X-ASR zipformer getranscribeerd.

Waarom het de moeite waard is: in tests met 12 anime-afleveringen was de overstap van het schuivende venster naar MOSS-segmentatie de grootste enkele nauwkeurigheidswinst (de leesfoutenratio vóór het AI-proeflezen daalde van ongeveer 14% naar ongeveer 11%), en regels breken af waar de dialoog afbreekt.

Welke apparaten het kunnen gebruiken:

- **Windows met een NVIDIA-videokaart**: RTX 20-serie of nieuwer met stuurprogramma R580 of nieuwer; Automatisch draait het op CUDA;
- **Linux (x64)**: wanneer een GPU wordt gedetecteerd, draait Automatisch het op Vulkan;
- Op Windows met een AMD- of Intel-videokaart kun je onder **MOSS-backend** handmatig Vulkan (niet getest) of CPU kiezen;
- **macOS, Android en iOS** hebben geen MOSS en gebruiken altijd het schuivende venster. Draait het genereren op een gekoppelde host (het paneel zegt „Draait op …”), dan hangt het van de videokaart van die host af of MOSS wordt gebruikt.

MOSS is een aparte download en zit niet in het spraakherkenningsmodel: tik op **MOSS downloaden** onder **Instellingen → Modellen → Japanse video-ondertitels**, of onder **Segmentatie** in het generatiepaneel. Op Windows met CUDA is het ongeveer 2 GB inclusief de CUDA-runtime; met Vulkan of CPU ongeveer 1,2 GB. Als je het niet meer gebruikt, geeft **MOSS-bestanden verwijderen** de ruimte weer vrij.

## Heb je al een ondertitel die alleen niet synchroon loopt? Gebruik „Opnieuw timen"

Heb je een Japanse ondertitel waarvan de timing niet bij deze versie van de video past (BD- versus WEB-montage, of een framerateverschil dat steeds verder afdrijft), dan hoef je niet helemaal opnieuw te transcriberen. **Opnieuw timen met spraakmodel** in de ondertitelwerkbank luistert naar de aflevering en gebruikt de herkenning als referentie om de timing van elke regel te corrigeren – **zonder één teken van de tekst of de volgorde te wijzigen** – en slaat het resultaat op als nieuwe ondertitel, zonder het originele bestand aan te raken. Komen maar een paar regels overeen, dan zegt het dat je de gesproken taal moet controleren en of deze ondertitel bij deze aflevering hoort. Meer manieren om de timing te herstellen: [ondertitels lopen niet synchroon met het beeld](/faq/subtitle-sync.nl).

## Luisterboeken gebruiken dezelfde transcriptie

Dezelfde transcriptie op het apparaat drijft ook luisterboeken aan: bij het importeren van een luisterboek kun je ondertitels op het apparaat genereren, die daarna met de tekst worden uitgelijnd voor markering regel voor regel – zie [hoe luisterboeken werken](/faq/audiobook.nl).

Heb je Fushi nog niet, haal het dan op de [downloadpagina](/nl/download); transcriptie op het apparaat werkt op Android, iOS, Windows, macOS (Apple Silicon) en Linux.
