---
title: "Externe, ingebedde en ingebrande ondertitels: welke kan Fushi opzoeken?"
description: "Extern = een apart ondertitelbestand naast de video; ingebed = een omschakelbaar ondertitelspoor in de mkv / mp4; ingebrand = tekst die in het beeld is geschilderd. Externe bestanden en ingebedde tekstsporen kun je in Fushi meteen aantikken om op te zoeken en kaarten te maken; grafische sporen en ingebrande ondertitels zijn slechts pixels en vereisen dat je \"Tekst op het scherm herkennen bij pauzeren\" (OCR) inschakelt voordat je woorden kunt aantikken."
category: "Ondertitels & videobasis"
order: 200
date: 2026-11-30
lang: nl
---

Waar een ondertitel zit bepaalt of hij „tekst” of „beeld” is, en dat bepaalt of Fushi er woorden in kan opzoeken en kaarten uit kan maken.

| | Waar | Omschakelbaar | Is het tekst | Opzoeken in Fushi |
|---|---|---|---|---|
| **Extern** | Een apart bestand naast de video (`.srt` / `.ass`…) | Ja | Ja | ✅ |
| **Ingebed** | Een ondertitelspoor in de mkv- / mp4-container | Ja | Meestal | ✅ (tekstspoor) / OCR-opzoeken bij pauze (grafisch spoor) |
| **Ingebrand** | In de videobeelden geschilderd | Nee | Nee: pixels | Niet direct; OCR-opzoeken bij pauze zodra ingeschakeld |

## Externe ondertitels

Een **apart ondertitelbestand** naast de video, met dezelfde naam en een andere extensie:

```
[Sub] Frieren - 01.mkv
[Sub] Frieren - 01.srt
[Sub] Frieren - 01.ja.ass
```

Wanneer Fushi een video opent, zoekt het automatisch in dezelfde map naar een `.srt` / `.ass` / `.ssa` / `.vtt` met dezelfde naam. Bestanden met een taaltag gaan voor (als je Japans leert, eerst `.ja.srt`), daarna die zonder tag. Je kunt ook handmatig elk ondertitelbestand in de speler importeren, of [Jimaku er een laten zoeken](/faq/anime-download.nl); op beide manieren geïmporteerde ondertitels worden naar Fushi's eigen map gekopieerd en onthouden over afleveringen en herstarts heen.

Extern is de meest flexibele soort: ondertitels vervangen, timen of corrigeren raakt alleen het kleine bestand, nooit de video.

## Ingebedde ondertitels

De ondertitel is **een spoor in de container**, naast de video- en audiostreams; de speler kan het omschakelen of uitzetten. Eén mkv bevat er vaak meerdere: volledig Japans, „Signs & Songs” voor alleen tekst in beeld en songteksten, Engels, Chinees…

Er zijn twee soorten ingebedde sporen, en het verschil is groot:

- **Tekstsporen** (ASS / SRT / WebVTT / mov_text): eronder nog steeds tekst. Wanneer Fushi een video opent, somt het alle ondertitelsporen in de container op; kies er een en het wordt met ffmpeg uitgepakt en gedraagt zich precies als een extern bestand, opzoeken inbegrepen.
- **Grafische sporen** (PGS, VobSub): Blu-ray- en dvd-ondertitels zijn **bitmapafbeeldingen**, één per regel, zonder tekst. Fushi toont ze als ondertitels op het scherm, en het ondertitelmenu labelt zulke sporen als „Grafische ondertitel · op video getoond · opzoeken na pauze (OCR)”: **pauzeer** en Fushi voert OCR uit op de tekst op het scherm zodat je die kunt aantikken om op te zoeken. Deze herkenning staat standaard uit: de eerste keer dat je pauzeert op een grafische ondertitel biedt Fushi „Inschakelen” aan, of je zet „Tekst op het scherm herkennen bij pauzeren” op „Alleen beeldondertitels” in de groep „Ingebrande ondertitels” bij **Instellingen → Video → Ondertitels**. Om tijdens het afspelen op te zoeken herkent „Omzetten naar tekstondertitels (OCR)” het hele spoor één keer, waarna het werkt als een tekstspoor. „Ondertitels genereren” in de „Ondertitelwerkbank” van het ondertitelmenu kan ook een tekstondertitel uit de audio maken.

Zelfgemaakte BDRips en fansub-mkv's hebben meestal tekstsporen; bestanden die rechtstreeks van een Blu-ray zijn geremuxt hebben vaak alleen PGS.

## Ingebrand (hardsubs)

De ondertitel is **tijdens het encoderen in de beelden geschilderd** en is net zo goed een deel van het beeld als de personages en achtergronden: je kunt hem niet uitzetten, vervangen of uitpakken, en er is geen tekst te krijgen. Streaming-rips met vertaalondertitels en de video's van veel onlinesites zijn zo.

Voor Fushi is een ingebrande ondertitel gewoon een afbeelding, dus je kunt hem niet aantikken als een tekstondertitel. Voor een incidentele regel zet je **Instellingen → Video → Ondertitels → „Tekst op het scherm herkennen bij pauzeren”** op „Alle video's”: bij pauzeren voert Fushi OCR uit op de tekst in het beeld en kun je die aantikken om op te zoeken (de knop „Tekst op het scherm herkennen” van de speler of de toets **O** voert het eenmalig op verzoek uit). Om woorden op te zoeken tijdens het afspelen heb je een aparte tekstondertitel nodig: een externe ([Jimaku](https://jimaku.cc) heeft Japanse ondertitels voor de meeste anime) of een uit de audio gegenereerde via „Ondertitels genereren” in de „Ondertitelwerkbank” van het ondertitelmenu. De originele tekst blijft in het beeld; als die in de weg zit, kan het „Ondertitelmasker” in dezelfde groep hem afdekken, en de „Slim”-positionering dekt hem alleen af als er tekst is. Meer in [kunnen grafische ondertitels worden opgezocht](/faq/graphic-subtitles.nl).

## Waarom de namen door elkaar gehaald worden

„Ingebed” en „ingebrand” (in het Chinees 内封 en 内嵌) worden online voortdurend verward: iemands „ingebedde ondertitels” zijn vaak de omschakelbare mkv-soort. Eén test beslist: **als de speler het kan uitzetten, is het ingebed; zo niet, dan is het ingebrand.**

## Kiezen in Fushi

Het ondertitelmenu van de speler toont externe bestanden uit de map en ingebedde sporen uit de container samen; kies er een. Als je Japans leert, geef dan de voorkeur aan het Japanse tekstspoor. Als ondertitels en beeld niet gelijklopen, zie [ondertitels lopen niet synchroon](/faq/subtitle-sync.nl).
