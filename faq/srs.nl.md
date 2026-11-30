---
title: "Wat is Fushi-herhaling? Kan ik herhalen zonder Anki?"
description: "De ingebouwde spaced repetition van Fushi (het tabblad ‘Herhalen’) is de aanbevolen standaardmanier om te herhalen: decks, planning met RWKV / FSRS-7 en synchronisatie tussen apparaten. Kaarten die je maakt gaan rechtstreeks de herhaling in, zonder dat Anki hoeft te worden geïnstalleerd, en je kunt Anki-pakketten (.apkg / .colpkg) en CSV- / TSV- / TXT-bestanden importeren. Sinds 3.4.0 opgenomen in stabiele versies; Anki blijft beschikbaar als alternatief."
category: "Herhalen & kaarten maken"
order: 55.5
date: 2026-11-30
lang: nl
---

Ja. Fushi heeft een eigen spaced repetition, het tabblad **Herhalen** in de navigatiebalk: kaarten die je maakt terwijl je woorden opzoekt, komen rechtstreeks in de decks en worden standaard met RWKV gepland (in de deckinstellingen kun je een deck op FSRS-7 zetten). Je hoeft geen Anki te installeren en niets in te stellen.

**Fushi-herhaling is de aanbevolen standaard.** Anki werkt nog steeds, voor wie het al gebruikt of juist in AnkiDroid / AnkiMobile / Anki op de computer wil herhalen — zie ‘Als je liever Anki blijft gebruiken’ aan het eind.

## Welke versies hebben het?

**Stabiele versies hebben het sinds 3.4.0**, op alle vijf de platforms (inclusief iOS).

- **Nieuwe installatie**: de introductie heeft een stap ‘Hoe je herhaalt’, en **Fushi-herhaling** is de eerste optie. Kies je die, dan wordt de module ingeschakeld en je bestemming voor het maken van kaarten; alleen ‘Toch Anki gebruiken…’ schakelt over naar Anki, en de volgende stap verbindt dan Anki en kiest een deck en notitietype (zie [Hoe verbind ik Anki?](/faq/anki.nl)).
- **Bijgewerkt vanaf een oudere versie**: de herhalingsmodule staat in eerste instantie uit; zet ‘Herhalen’ aan onder **Instellingen → Navigatie en start → Functiemodules**.

## Wat verandert er bij het upgraden van 3.3 naar 3.4?

- **Upgrade van de herhalingsbibliotheek (protocol 4)**: bij de eerste start wordt je herhalingsbibliotheek eenmalig omgezet naar het nieuwe formaat; kaarten, geschiedenis en instellingen blijven behouden. Zodra een 3.4-apparaat met een synchronisatielocatie synchroniseert, synchroniseren oudere versies daar niet meer en kunnen ze de omgezette bibliotheek niet openen — **werk alle apparaten en de Fushi-server tegelijk bij**.
- **Herhalingsgebaren gewijzigd**: omlaag vegen maakt ongedaan; aan de antwoordzijde is naar links vegen Goed en naar rechts vegen Opnieuw; tikken draait de kaart niet meer om. Eigen toewijzingen blijven behouden.
- **Daglimieten tellen nu standaard herhalingen**: decks die kaarten telden krijgen eenmalig een melding, waarbij ‘Kaarten blijven tellen’ het oude gedrag behoudt.
- **RWKV-modelwijziging**: het standaardmodel is nu sm98; RWKV-decks downloaden de nieuwe gewichten en spelen je geschiedenis eenmalig opnieuw af.

## Wat kan het?

- **Werkt direct**: een standaarddeck en het notitietype ‘Fushi Card’ staan klaar, en de zin, screenshot en audio van het kaarten maken komen zoals gewoonlijk op de kaart.
- **RWKV-planning (standaard)**: een neuraal netwerk schat op basis van je hele herhalingsgeschiedenis hoe goed je elke kaart nu nog onthoudt; bij het eerste gebruik wordt een klein model gedownload. Het **Planningsalgoritme** van een deck kan worden omgezet naar **FSRS-7**, dat zijn parameters optimaliseert op basis van je eigen herhalingsgeschiedenis. Wil je geen vier knoppen, zet dan ‘Knoppen ‘Moeilijk’ en ‘Makkelijk’ verbergen’ aan.
- **Weergavevolgorde en daglimieten**: de **Weergavevolgorde** van een deck is aan te passen en kan herhalingen en nieuwe kaarten mengen; de **Limieteenheid** van **Herhalingen per dag** kan Herhalingen, Kaarten of Minuten zijn.
- **Nieuwe kaarten op frequentie**: zet de **Volgorde nieuwe kaarten** van een deck op ‘Op frequentie’ en veelvoorkomende woorden komen eerst (op basis van de frequentieranking die bij het maken op de kaart is opgeslagen).
- **‘Genereren met TTS’ voor audiovelden**: als een kaart geen audio heeft, kun je die synthetiseren tijdens het bewerken van de notitie.
- **Zoek woorden op op de herhalingskaart zelf**; de kaart volgt je huidige designsysteem.
- **Synchronisatie tussen apparaten**: decks en herhalingsvoortgang reizen mee met de synchronisatie, zodat je op je telefoon kunt herhalen en op je computer kaarten kunt maken; als beide kanten dezelfde kaart hebben gewijzigd, laat een conflictpagina je kiezen. De herhalingsstartpagina toont ook de deckbomen van gekoppelde apparaten, en de [Fushi-server](/faq/server.nl) kan ook Fushi-herhaling draaien (herhalen op afstand, RWKV-planning).
- **Statistieken**: het statistiekencentrum heeft een tabblad ‘Herhalen’, inclusief modelkalibratie en UM+-grafieken.
- **Back-ups**: herhalingsgegevens worden na wijzigingen **automatisch geback-upt**, en je kunt ‘Herstellen naar dit punt’. Back-ups blijven op het apparaat, dus bewaar een kopie van de belangrijke ergens anders.

## Waar gaan gemaakte kaarten heen?

**Instellingen → Kaart aanmaken → Bestemming van kaarten** is het een of het ander: **Fushi-herhaling** (aanbevolen) of **Anki**. Een kaart gaat maar naar één van de twee; de bovenbalk van de opzoekpopup kan het ter plekke omschakelen.

## Ik heb al veel kaarten in Anki, of een woordenlijst

Gebruik **Importeren** in de decklijst van het tabblad Herhalen en kies een uit Anki geëxporteerd `.apkg`, of een volledige collectie als `.colpkg`:

- kies of je de planning (herhalingsgeschiedenis, vervaldata) en de deckvoorinstellingen wilt importeren;
- Anki zou bij een `.colpkg` zijn hele collectie vervangen; **Fushi voegt die in plaats daarvan samen** en verwijdert of vervangt nooit kaarten die je al hebt;
- ook de herhalingsgeschiedenis van kaarten die je in Anki al hebt verwijderd blijft behouden;
- je eigen woordenlijsten kunnen worden geïmporteerd uit **CSV / TSV / TXT**, waarbij elke kolom aan een notitieveld wordt gekoppeld;
- andersom brengt **Exporteren (.apkg)** je kaarten terug naar Anki.

## Als je liever Anki blijft gebruiken

Dat kan; Anki is nu het alternatief. Zet de bestemming van kaarten op **Anki** (of laat die zo), of zet de herhalingsmodule gewoon niet aan, en alles werkt zoals voorheen. Je kunt je kaarten ook altijd in Fushi-herhaling importeren, zoals in de vorige sectie. Zie [Hoe verbind ik Anki?](/faq/anki.nl) en [Hoe gebruik ik Anki?](/faq/anki-basics.nl).
