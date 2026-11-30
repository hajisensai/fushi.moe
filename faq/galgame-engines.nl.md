---
title: "Welke engines ondersteunt de galgame-teksthook van Fushi? Hoe werkt hij, en hoe verschijnt de opzoekkaart op het spelscherm?"
description: "Op Windows vangt Fushi galgame-dialogen op met een geïsoleerde injectiehelper en meegeleverde LunaHook, en gebruikt daarna adapters per engine voor spraak per regel en opzoekkaarten in het spel. De ondersteuningsstatus volgt het engine-ondersteuningsmanifest: SiglusEngine en Unity IL2CPP zijn geverifieerd, KiriKiri, TyranoScript en andere gedeeltelijk, de rest is geïmplementeerd maar niet geverifieerd."
category: "Games"
order: 87.6
date: 2026-11-30
lang: nl
---

[Hoe koppel ik een galgame aan Fushi?](/faq/galgame.nl) behandelt het gebruik; dit artikel beantwoordt de vragen op een lager niveau: hoe haalt Fushi de dialoog uit een spel, waarom werkt het alleen op Windows, welke engines worden ondersteund en in welke mate, en hoe werkt "direct op het spelscherm op de tekst tikken om op te zoeken"?

Kort samengevat: **tekst-hooking werkt alleen op Windows**, en "ondersteund" kent meerdere niveaus. De engine-lijst hieronder is overgenomen uit het engine-ondersteuningsmanifest in de Fushi-repository (`native/galgame_hook/engine-support.yaml`), en alles wat niet op een echt spel is geverifieerd, is gelabeld als "niet geverifieerd".

## Hoe het werkt: injectiehelper + LunaHook + engine-adapters

Wanneer je op **Starten en opnemen** drukt (of **Koppelen en opnemen** voor een spel dat al draait), doet Fushi grofweg het volgende:

1. **Start een geïsoleerde injector**: de injectiecomponenten zijn apart gebouwde x86- en x64-helpers (een injector-exe plus een hook-DLL) die **niet in het Fushi-programma zijn gelinkt**: het hoofdprogramma start de injector alleen als kindproces. Beide helpers worden bij het bouwen met het Windows-installatieprogramma in de programmamap geplaatst, en er wordt tijdens het gebruik niets gedownload. 32-bits spellen gebruiken de x86-set en 64-bits spellen de x64-set; Fushi kiest per spel.
2. **Injecteert de hook in het spelproces**: de helper bundelt de opensource-LunaHook (afkomstig uit een release van [LunaTranslator](https://github.com/HIllya51/LunaTranslator), GPLv3 net als Fushi) voor algemene tekstopname. Die kent de tekstfuncties van heel veel engines en verdeelt wat hij opvangt in "tekstthreads", en daarom kies je de eerste keer in het sessiepaneel de schone dialoogthread.
3. **Vult de rest aan met engine-adapters**: LunaHook behandelt alleen tekst. Spraak per regel en opzoeken in het spel hangen af van adapters die Fushi voor elke engine schrijft: de originele spraak van **deze regel** uit de spraakarchieven van het spel of de decoder ervan halen, of PCM opvangen bij de audio-uitvoer van de engine (XAudio2 / DirectSound). Alleen als niets daarvan lukt, valt het terug op het opnemen van de systeemmix (loopback, die achtergrondmuziek en geluidseffecten bevat).
4. **Geeft alles terug via gedeeld geheugen**: de helper schrijft dialoog, spraak en status naar gedeeld geheugen; het Fushi-hoofdprogramma leest dat uit, koppelt "deze regel + de spraak van deze regel + een screenshot van dat moment" en laat je in de dialoogoverlay op woorden tikken en kaarten maken.

Engines worden herkend aan **hun eigen structurele kenmerken** (geëxporteerde functies, plug-in-interfaces, runtimemodules, archiefformaten enzovoort), niet aan de bestandsnaam of titel van een spel. Dat betekent dat andere spellen op dezelfde engine meestal ook profiteren, en omgekeerd kan een nieuwere of ingepakte build van dezelfde engine die de structuur wijzigt een eigen aanpassing nodig hebben.

## Waarom alleen Windows?

Veruit de meeste galgames zijn Windows-programma's, en tekst-hooking komt er in de kern op neer dat je code in het spelproces injecteert en de functieaanroepen onderschept, wat alleen kan op de Windows-pc waarop het spel draait. De hook, helpers en engine-adapters van Fushi zijn alleen voor Windows (x86 / x64); Android, iOS, macOS en Linux hebben geen teksthook en daar wordt geen ondersteuning geclaimd.

Wil je op een telefoon of iPad spelen, laat dan het spel en de hook op de Windows-pc en gebruik **game-streaming** om beeld, geluid en dialoog naar de telefoon te sturen, om daar op te zoeken en kaarten te maken. Zie [Kan ik de galgames op mijn pc spelen vanaf een telefoon of iPad?](/faq/game-streaming.nl).

## Welke engines worden ondersteund? De werkelijke status in het manifest

Het manifest beoordeelt elke engine op vier niveaus:

- **Geverifieerd**: de genoemde mogelijkheden zijn geverifieerd op het oorspronkelijke startpad van een echt spel; dit geldt alleen voor de vastgelegde versies en mogelijkheden.
- **Gedeeltelijk**: minstens één opnamepad is op een echt spel geverifieerd, maar belangrijke mogelijkheden zijn nog beperkt of niet geverifieerd.
- **Geïmplementeerd, niet geverifieerd**: de code bestaat, maar er is onvoldoende bewijs uit echte spellen, dus het **telt niet als ondersteund**.
- **Niet beschikbaar**: er is nog niets geïmplementeerd.

**Geverifieerd** ("verified" in het manifest):

- **SiglusEngine**: op anemoi (volledige release, x86) zijn spraak per regel (originele Ogg-items in de OVK-spraakarchieven onder koe, byte-voor-byte identiek aan de bron) en DirectSound-opname geverifieerd; de tekstopname en het opzoeken in het spel zelf staan nog als niet geverifieerd.
- **Unity IL2CPP**: op manosaba (x64) zijn de generieke tekstopname van LunaHook, TextMeshPro-tekstgebeurtenissen en het koppelen van AudioClip-spraakbronnen geverifieerd. Unity Mono is een aparte vermelding, zie hieronder.
- **Generieke XAudio2- / DirectSound-opname**: geen engine maar de generieke audio-opnamelaag; die ving niet-stille PCM op bij de KiriKiriZ- en Siglus-voorbeelden. Let op: wat hij opvangt kan de hele softwarematig gemixte uitvoer zijn, niet per se schone spraak.

**Gedeeltelijk** ("partial"):

- **KiriKiri2 / KiriKiri Z**: de generieke opname leverde PCM op, maar het geverifieerde voorbeeld mengt spraak, achtergrondmuziek en geluidseffecten in één uitvoer; de archief- en decoderhooks werden op een officiële demo geïnstalleerd, maar er is nog geen ingesproken regel afgespeeld, dus **schone spraak per regel wordt niet geclaimd**.
- **TyranoScript / NW.js**: bij het gratis, volledig ingesproken spel "かえりみち" (x64) kwam de geëxporteerde spraak per regel byte voor byte overeen met de bron van het spel; alleen de conventie `data/sound/v_*` met OGG- / M4A-bestanden wordt herkend, geen eigen spraakmappen of versleutelde archieven.
- **Artemis Engine (PF8)**: op de demo van "アマナツ" (x64) is Ogg-spraak in `sound/vo` van het PF8-archief geverifieerd; het parsen van PF6 is geïmplementeerd maar nog niet op een echt voorbeeld uitgevoerd.
- **CatSystem2 (KIF / INT)**: geverifieerd met Ogg in onversleutelde `pcm_*.int`, met de officiële "CatSystem2 入門セット" en lokaal gegenereerde spraak; versleutelde commerciële archieven met `__key__.dat` worden bewust geweigerd, en voor commerciële titels wordt geen spraakondersteuning geclaimd.
- **QLIE (FilePack)**: op de demo van "美少女万華鏡 -理と迷宮の少女-" (x86) is gedecodeerde PCM, gescheiden per audiobron, geverifieerd; alleen die gemeten versie wordt gedekt.

**Geïmplementeerd, niet geverifieerd** ("implemented_unverified": de code bestaat maar het bewijs niet, dus het is geen ondersteuning): elf AI6, RealLive / oud VisualArt's, CMVS (Purple Software), Ren'Py / FFmpeg, BGI / Ethornell, Malie System (LIBP), Leaf / AQUAPLUS (één exact WHITE ALBUM2-profiel, niet het hele merk), HUNEX GGE, smash / fzmedia (TYPE-MOON), M2 wind3d11 (STEINS;GATE RE:BOOT), Unreal Engine (IoStore), AOS / SFA, Unity (Mono), YU-RIS, FVP, de Hy-engine van Kogado, SoftPal ADV System, AliceSoft System 4 (nieuw in 3.4.0; alleen de 32-bits SACT2-generatie, geen spraakkoppeling), Nitroplus N2System (nieuw in 3.4.0; alleen Kikokugai uit 2011 is gemeten, geen opzoeken in het spel), LucaSystem, knife (de pc-port van Tsukihime -A piece of blue glass moon-), EntisGLS (alleen tekst). De TyranoScript-adapter bereikte met 3.4.0 ook de stabiele releases (status onder "Gedeeltelijk" hierboven).

**Wanneer de hook er niet in komt**: onlinegames, emulators en spellen buiten het manifest die geen tekst opleveren kunnen de **OCR-modus** gebruiken (sinds 3.4.0): zonder injectie, die blijft het dialoogvak herkennen dat je op het scherm hebt aangegeven; zie [Hoe koppel ik een galgame aan Fushi?](/faq/galgame.nl).

**Engines die niet in het manifest staan**: de generieke tekstopname van LunaHook probeert het nog steeds, en veel spellen leveren op die manier tekst op; ze hebben alleen geen eigen spraak- of opzoekadapter, dus de spraak valt terug op generieke opname of de systeemmix. Komt er geen tekst, probeer dan een **speciale code** (H-code); zie [Hoe koppel ik een galgame aan Fushi?](/faq/galgame.nl).

## Hoe verschijnt de opzoekkaart op het spelscherm?

Naast de dialoogoverlay werkt Fushi aan **opzoeken in het spel**: in plaats van naar de overlay te kijken, tik je in het spel zelf op de tekst en verschijnt de opzoekkaart boven het spel. Er zijn twee lastige onderdelen:

1. **Weten waar elk teken op het scherm staat** (geometrie). Er zijn drie bronnen: de runtime-lay-outinformatie van de engine, de exacte interne tekstlay-out van de engine en **handmatige kalibratie**: druk in het sessiepaneel bij "Opzoeken in het spel" op **Kalibreren** en volg de aanwijzingen om in het spel op het eerste, een middelste en het laatste teken te klikken; Fushi legt het tekstvak en het tekenraster vast. Opzoeken in het spel **gebruikt geen OCR** en verwerkt momenteel alleen horizontale lopende tekst. De modi zijn "Automatisch / Alleen gekalibreerde laag / Alleen native / Uit".
2. **Het spel niet laten doorgaan als je tikt om op te zoeken**. Klikken op het spelscherm betekent normaal "volgende regel", dus Fushi's "invoerschild" moet die klik opvangen als je iets opzoekt; in spellen waar het niet alles kan opvangen, kan een kale linkerklik tegelijk de dialoog laten doorgaan of een keuze activeren, en het paneel waarschuwt voor het klikrisico.

De kaart zelf wordt door Fushi gerenderd: bij sommige engines (zoals KiriKiri) tekent de hook de kaart in de eigen laag van het spel; anders is het een Fushi-venster boven het spelvenster dat het spel de voorgrond niet afneemt. Aanraaktikken, lang indrukken en vegen mogen het spel evenmin laten doorgaan of de voorgrond stelen: dat is een verplicht onderdeel van de adaptertests.

**De eerlijke stand van zaken**: voor elke engine in het manifest is opzoeken in het spel (geometrie, invoerschild, klikrisico) nog "geïmplementeerd, niet geverifieerd". Je kunt het proberen, maar bij geen enkele engine is gegarandeerd dat het verhaal nooit doorgaat als je op een woord tikt. De veilige keuze blijft opzoeken in de dialoogoverlay, of opslaan voordat je gaat experimenteren.

## Wat telt als een geslaagde aanpassing?

Fushi heeft een duidelijke definitie van een "succesvol aangepast" spel: **alle vier deze punten gelden tegelijk** op het echte startpad van de gebruiker, en als er één ontbreekt is het slechts een gedeeltelijke aanpassing:

1. **Tekst**: de tekst van de huidige regel wordt opgevangen en de gekozen thread is schone dialoog;
2. **Audio**: de bij die regel horende spraak wordt verkregen (uit engine-bronnen of engine-PCM; de systeemmix alleen telt niet);
3. **Opzoeken in het spel**: er verschijnt een Fushi-opzoekkaart in het spelbeeld;
4. **Tikken om op te zoeken laat het spel niet doorgaan**: op een woord tikken met de muis of met Windows-aanraking laat het spel niet doorgaan.

Aanpassing gebeurt bovendien **alleen op engineniveau**: als één spel een probleem heeft, komt de oplossing in de algemene criteria van de engine, nooit in een hardgecodeerde uitzondering voor dat ene spel. Als jouw spel niet werkt, is de nuttigste informatie dus **de enginenaam, de spelversie, 32/64-bits en hoe je het start**; stuur die via de [feedback in de app](/faq/feedback.nl).

Voor veelvoorkomende problemen (injectie geblokkeerd door antivirus, rechten, bitness-mismatch, onleesbare tekens) zie het gedeelte "Veelvoorkomende situaties" van [Hoe koppel ik een galgame aan Fushi?](/faq/galgame.nl); de Windows-build staat op de [downloadpagina](/nl/download).
