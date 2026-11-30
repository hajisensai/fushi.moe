---
title: "SRT, ASS, VTT: wat is het verschil tussen ondertitelformaten?"
description: "SRT is alleen tijden en tekst, het eenvoudigste en meest universele formaat; ASS voegt lettertypen, kleuren, posities en effecten toe en is de fansub-standaard; VTT is de webversie van SRT. Fushi leest ze allemaal, en opzoeken en kaarten gebruiken de gewone tekst zonder opmaak."
category: "Ondertitels & videobasis"
order: 210
date: 2026-11-30
lang: nl
---

Elke tekstondertitel is in de kern een tabel: **deze regel wordt getoond van deze seconde tot die seconde.** De formaten verschillen in hoeveel de tabel verder nog kan bevatten.

| Formaat | Extensie | Kan bevatten | Typische bron |
|---|---|---|---|
| SubRip | `.srt` | tijden + tekst, hooguit vet / cursief | streaming-rips, Jimaku, automatisch gegenereerd |
| SubStation Alpha | `.ass` / `.ssa` | lettertypen, kleuren, contouren, posities, animatie, karaoke | fansubgroepen, BDRips |
| WebVTT | `.vtt` | tijden + tekst, een beetje opmaak | webspelers, online bronnen |

## SRT: de eenvoudigste

```
12
00:01:04,520 --> 00:01:07,180
魔法使いといえば、たったひとつ。
```

Volgnummer, begin- en eindtijd, tekst: dat is alles. Geen lettertypen, geen posities; hoe het eruitziet, bepaalt volledig de speler. Omdat er niets extra's in zit, **werkt het overal en kan iedereen het bewerken**: een typfout herstellen of alles twee seconden opschuiven is een klus voor Kladblok.

Japanse ondertitels van Jimaku en ondertitels die uit Netflix en andere streamingdiensten zijn gehaald, zijn meestal SRT.

## ASS: de fansub-standaard

```
[V4+ Styles]
Style: Default,Noto Sans JP,60,&H00FFFFFF,...

[Events]
Dialogue: 0,0:01:04.52,0:01:07.18,Default,,0,0,0,,{\an8}魔法使いといえば、たったひとつ。
```

Een ASS-bestand definieert eerst **stijlen** (lettertype, grootte, kleur, contour, schaduw) en elke regel verwijst naar een stijl; in de tekst kunnen ook **override-tags** staan zoals `{\an8}`: de regel bovenaan het scherm plaatsen, de kleur wijzigen, in- en uitfaden, karaokekleuring teken voor teken. Het vertalen van bordjes, tekstberichten en OP/ED-teksten steunt hier allemaal op, dus vrijwel elke fansub-release is ASS. `.ssa` is de oudere versie; elke speler die het ene leest, leest ook het andere.

De prijs is dat het meer van de speler vraagt: hetzelfde ASS-bestand kan in verschillende spelers anders eruitzien, en een ontbrekend lettertype valt terug op een standaardlettertype.

## VTT: SRT voor het web

```
WEBVTT

00:01:04.520 --> 00:01:07.180
魔法使いといえば、たったひとつ。
```

Bijna identiek aan SRT, ontworpen voor het `<video>`-element van de browser (een punt in plaats van een komma in de tijden, een `WEBVTT`-kop). Webspelers en de ondertitelsporen die bij online bronnen van Aniyomi horen, zijn bijna altijd VTT.

## Wat is het verschil in Fushi?

**Geen enkel dat ertoe doet**: Fushi leest alle vier (SRT, ASS, SSA, VTT), of het nu externe bestanden zijn of ingebedde mkv-sporen. **LRC** (het songtekstformaat: alleen tijdstempels en tekst) wordt ook ondersteund, voor audioboeken en muziek in plaats van videoondertitels.

Het eerste wat Fushi met een ondertitel doet, is **opmaak van tekst scheiden**: opzoeken, kaarten maken en wat er op de kaart wordt geschreven (in het herhalen van Fushi of in Anki) is gewone tekst; tags zoals `{\an8}` lekken nooit in een zin. Een deel van de ASS-opmaak wordt weergegeven (uitlijning `\an`, `\pos`, cursief en vet, kleur, grootte, regeleinden); karaoke, animatie en vectortekeningen worden stilzwijgend weggelaten: de ondertitels van Fushi zijn een laag van aantikbare tekens en kunnen niet in het beeld worden geschilderd zoals mpv dat doet, anders zou aantikken niet meer werken.

Kies voor Japans dus **niet op formaat**, maar op inhoud: één Japanse ondertitel waarvan de regels bij de dialoog passen, is meer waard dan welk effect ook. De fraai opgemaakte Engelse ASS van een fansubgroep is slechts een naslagwerk; voor het maken van kaarten heb je de Japanse nodig.

## Terzijde: grafische ondertitels

PGS (Blu-ray) en VobSub (dvd) zijn geen tekst maar bitmaps en hebben eigenlijk geen «formaat»: Fushi toont ze en past OCR toe zodra je pauzeert, zodat je kunt tikken om op te zoeken, of zet het hele spoor met OCR om in een tekstondertitel; zie [externe, ingebedde en ingebrande ondertitels](/faq/subtitle-types.nl).
