---
title: "Hoe koppel ik een galgame aan Fushi om woorden op te zoeken en kaarten te maken (Windows)?"
description: "Sleep op Windows de exe van de game naar de gamebibliotheek en druk op ‘Starten en opnemen’: Fushi haakt de dialoog uit de game en toont die in een zwevend venster. Tik op tekens om op te zoeken, tik op de plus om een kaart te maken; de kaart krijgt automatisch de stem van die regel en een screenshot mee. Games die de hook niet kan bereiken kunnen de OCR-modus gebruiken, die de dialoog van het scherm afleest. Fushi kan ook automatisch de landinstellingen omschakelen en de vensters van oude games opschalen met Magpie; experimenteel kun je games ook naar je telefoon of andere apparaten streamen om te spelen en op te zoeken."
category: "Games"
order: 86
date: 2026-11-30
lang: nl
---

Galgames zijn bijna perfect immersiemateriaal: geluid, beeld en tekst, waarbij de tekst regel voor regel wordt geleverd. Vroeger moest je daarvoor Textractor + Yomitan + ShareX / GSM aan elkaar rijgen; Fushi vouwt die hele keten samen in één module (**alleen Windows**).

## Stap 1: de game toevoegen

Onderste balk **Spel** → **Spel toevoegen**, kies de exe van de game, of sleep de exe rechtstreeks naar de gamebibliotheek. Toegevoegde games krijgen automatisch een cover (uit de gamemap of het programmapictogram), en met **Metadata ophalen** haal je de synopsis en cover op van VNDB, Bangumi of DLsite, of plak je de link van een werkpagina op een van die sites om precies het juiste item te kiezen (zie [scraping](/faq/scraping.nl)).

## Stap 2: starten en opnemen

Druk op **Starten en opnemen**: Fushi start de game, injecteert zijn hookcomponent en begint dialoog te verzamelen. Draait de game al, gebruik dan **Koppelen en opnemen**.

Bij het starten handelt Fushi twee dingen er zijdelings bij af:

- **Japanse landinstellingen**: Fushi beoordeelt of de game een wissel van landinstellingen nodig heeft (aanwijzingen voor Shift-JIS in de map / het uitvoerbare bestand) en start hem dan via de ingebouwde Locale Emulator met Japanse landinstellingen — alleen 32-bits games. Kapotte tekst of scriptfouten? Zet in de instellingen van die game ‘Japanse landinstellingen’ van ‘Automatisch’ op ‘Altijd aan’ of ‘Uit’; Chinees / Engels gepatchte versies moeten op ‘Uit’ staan, anders crasht de game bij het opstarten.
- **Venster opschalen**: oude games hebben een lage native resolutie; zet ‘Spelvensteropschaling’ in de instellingen van de game op **Automatisch** en Fushi gebruikt zijn meegeleverde Magpie om het venster naar volledig scherm te schalen (draait Magpie al op je computer, dan wordt die van jou gebruikt; kies ‘Alleen geïnstalleerd’ om alleen je eigen Magpie te gebruiken). Werkt het niet automatisch, druk dan op **Win+Shift+A**. Het gebruikt de GPU en wordt per game ingesteld.

## Stap 3: de dialoogthread kiezen

De meeste engines leveren bij het eerste contact meerdere **tekstthreads** (dialoog, namen van personages, systeemberichten, teken-voor-teken herhalingsartefacten…); kies in het sessiepaneel de **schone dialoogthread** en het opnemen begint echt. Degene die is gemarkeerd met ‘N lines with audio’ is meestal de dialoog; negeer de threads die zijn gemarkeerd met ‘artifact’.

Voor games die de engine niet herkent (geïnjecteerd maar geen tekst vóór de time-out) kun je een **speciale code** plakken (een H-code in Textractor-stijl zoals `/HQN4@4CE90:game.exe`, meestal te vinden in de community; hij wordt aan die exe gebonden en de volgende keer hergebruikt). Ook geen code? Dan wordt de engine nog niet ondersteund — wacht op een update of gebruik de OCR-modus hieronder.

## Stap 4: lezen, opzoeken en kaarten maken in het zwevende venster

De dialoog verschijnt in de **dialoogoverlay** die boven het gamevenster zweeft:

- **tik op een teken om het op te zoeken**, met dezelfde popup als de lezer;
- **plus om een kaart te maken**: de kaart bevat de regel, **de stem ervan** en een screenshot van dat moment, rechtstreeks in de Fushi-herhaling (of in Anki, als je Anki gebruikt);
- knoppen van de overlay: nieuwe regels volgen / positie vergrendelen / bovenaan houden / klikken doorlaten naar de game / achtergrond omschakelen (transparant, in de stijl van desktoptekst) / de stem van deze regel opnieuw afspelen / stem opnieuw opnemen (gemist? speel de regel in de game opnieuw af) / de **opnamewerkbank** openen (alle regels van deze sessie nalopen en daaruit kaarten maken);
- lettertype, grootte, kleur, omtrek en dekking van de achtergrond vind je in de groepen ‘Galgame-bijschriftoverlay’ onder **Instellingen → Spel**;
- om de huidige regel door spraaksynthese te laten voorlezen (handig voor regels zonder stem), koppel je de globale sneltoets ‘Galgame: huidige regel voorlezen’, die werkt terwijl de game op de voorgrond staat (onder **Instellingen → Sneltoetsen → Globaal (app-extern)**).

Een stap verder is **opzoeken in het spel**: je laat de overlay achterwege en tikt direct op tekens op het gamescherm. Dit is nog **experimenteel en bij geen enkele engine geverifieerd**: voor KiriKiri (krkr), SiglusEngine en andere is er een implementatie, CMVS ondersteunt opzoeken met Shift ingedrukt, en de werkelijke status per engine staat in [Welke engines ondersteunt de galgame-tekst-hook van Fushi?](/faq/galgame-engines.nl). Sommige games hebben een eenmalige kalibratie van het tekstgebied nodig (tik in de game op drie testtekens), en een kale linkerklik kan ook de dialoog laten doorgaan of een keuze activeren, dus houd rekening met dat risico voordat je het gebruikt. Het gedeelte ‘Opzoeken in het spel’ van het sessiepaneel toont de status voor de huidige engine.

## Games die de hook niet kan bereiken: OCR-modus

Onlinegames, games die in emulators draaien en games waarvan de engine niet wordt ondersteund en die geen speciale code hebben, kunnen de **OCR-modus** gebruiken (sinds 3.4.0): in plaats van in de game te injecteren, herkent Fushi voortdurend een vast dialoogvlak op het scherm. Kies in de opnamewerkbank **Regels lezen met OCR** en sleep een kader over het dialoogvenster (je kunt het later bijstellen); de regels komen nog steeds binnen in de overlay, waar je kunt tikken om op te zoeken en kaarten te maken. Worden omlijnde of contrastarme teksten verkeerd gelezen, zet dan ‘Tekst binariseren’ aan; dit wordt per game onthouden.

## Waar de stem vandaan komt

De zinsaudio op kaarten wordt eerst uit de eigen stem van de game gehaald (de resourcebestanden of de afspeelbuffer van de engine — schoon, zonder achtergrondmuziek); alleen als geen van beide lukt, valt Fushi terug op het opnemen van de systeemmix. Regels zonder stemacteren worden gewoon tot kaart gemaakt, alleen zonder audio.

## PC-games spelen op je telefoon

**Gamestreaming** (experimenteel): de game en de hook blijven op de Windows-pc; beeld en geluid worden samen met de dialoog naar een ander apparaat gestreamd (Android, iOS / iPadOS, macOS, Linux of een andere Windows-pc). De dialoog kun je aantikken om op te zoeken (met de woordenboeken van de pc) en om kaarten te maken (de pc maakt de kaart en zet die in zijn Fushi-herhaling of in Anki), terwijl invoer via aanraking en gamepad terug naar de game gaat.

1. Koppel de twee eerst met [Fushi Interconnect](/faq/interconnect.nl), op hetzelfde lokale netwerk;
2. doe op de pc zoals gewoonlijk ‘Starten en opnemen’ en druk in de opnamewerkruimte op **Streamen starten**;
3. open op het ontvangende apparaat **Spel** (op alle platforms behalve Windows is dat de streamingclient; op Windows is het het streamgedeelte van de gamepagina): daar staan de gamebibliotheek van elke host en de lopende streams — tik op **Deelnemen**. Heeft de pc ‘Starten op afstand toestaan’ aanstaan, dan kun je ook vanuit de bibliotheekweergave op je telefoon een game starten en meteen streamen.

Resolutie, framerate, bitrate, codec en gamepadtoetsen zijn aan te passen in de streaminstellingen, en aanraking, muis en gamepad werken allemaal. Voor de volledige koppelstappen en hoe je kwaliteit en invoer afstemt, zie [Kan ik de galgames op mijn pc vanaf een telefoon of iPad spelen?](/faq/game-streaming.nl).

## Gezondheid

Het gedeelte **Gezondheidsstatus** van het sessiepaneel laat in één oogopslag zien welke schakel ontbreekt: gameproces / gamevenster / tekstbron / audiobron / hookhulp / venster opschalen / Anki-uitvoer. Wat rood is, open het voor de reden.

## Veelvoorkomende situaties

- **Injectie geblokkeerd / component reageert niet**: zet Fushi en de game op de whitelist van je antivirus en controleer de quarantaine.
- **De game draait met hogere rechten**: start Fushi als beheerder en start daarna de game.
- **Bitbreedte of versie komt niet overeen**: sluit de game volledig af en start hem opnieuw; helpt dat niet, voer dan het Fushi-installatieprogramma opnieuw uit (de game stond open tijdens de laatste update, dus het componentbestand kon niet worden vervangen).
- **Geïnjecteerd maar geen tekst**: engine wordt nog niet ondersteund — probeer een speciale code (stap 3), schakel anders over op de OCR-modus of wacht op ondersteuning.
- **Kapotte tekst**: zet de Japanse landinstellingen op ‘Altijd aan’; 64-bits games kunnen niet worden omgeschakeld — installeer systeembrede Japanse landinstellingen.
- **Een eerdere opnamesessie hangt nog**: start de game één keer opnieuw.
- **‘Venster nog niet gevonden, kan geen screenshot maken’**: normaal; zodra het venster verschijnt, wordt het gekoppeld.
