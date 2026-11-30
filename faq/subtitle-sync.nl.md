---
title: "De ondertitels lopen niet synchroon met het beeld (te vroeg of te laat): wat nu?"
description: "Als de ondertitels van begin tot eind een vast aantal seconden afwijken, zijn ondertitel en video verschillende versies (BD vs. WEB, met of zonder de OP); als de afwijking in de loop van de aflevering groter wordt, verschillen de framerates. De speler van Fushi heeft “Ondertitelsynchronisatie” met een schuifregelaar, automatisch uitlijnen en uitlijnen op de golfvorm, per aflevering onthouden; in het ondertitelmenu kun je ook uitlijnen op ingebedde ondertitels of regel voor regel opnieuw timen met een spraakmodel."
category: "Ondertitels & videobasis"
order: 240
date: 2026-11-30
lang: nl
---

Een externe ondertitel is niet gemaakt voor jouw exacte videobestand, dus afwijkingen zijn normaal. Stel eerst vast om wat voor soort afwijking het gaat en los het dan op.

## Twee soorten afwijking

**Een constante afwijking**: van begin tot eind loopt de ondertitel dezelfde paar seconden voor (of achter) op het geluid. De oorzaak zijn **verschillende versies** van ondertitel en video:

- de Blu-ray- en de tv- / WEB-versie verschillen: de BD-versie kan seconden zwart toevoegen, reclameovergangen weglaten, of beginnen met of zonder een cold open vóór de OP;
- de ene versie heeft de OP / ED eruit geknipt terwijl de ondertitel voor de volledige versie is gemaakt.

**Toenemende drift**: aan het begin klopt het, na twintig minuten loopt het twee of drie seconden achter. Dat is de **framerate**: de ondertitel is gemaakt voor een PAL-versie met 25 fps en de video heeft 23,976 fps, of andersom; een paar frames per minuut lopen aan het eind op tot seconden. Een vaste afwijking kan dit niet verhelpen; de ondertitel moet worden uitgerekt.

Er is nog een derde geval: **slechts enkele regels lopen niet synchroon**: de ondertitel zelf is slecht getimed, zoek een andere.

## Aanpassen in Fushi

In de snelle instellingen van de speler staat “Ondertitelsynchronisatie”:

- **Schuifregelaar / stappen**: sleep of verschuif in stappen van ±100 ms en dergelijke. Ondertitel te vroeg → verschuif naar positief (vertragen); te laat → negatief. Breng het moment waarop een regel begint in lijn met het moment waarop de ondertitel verschijnt en je bent klaar.
- **Ondertitel automatisch uitlijnen**: laat Fushi een verschuiving berekenen.
- **Golfvormuitlijning** (lokale video's): opent de volledige audiogolfvorm waarbij het begin van elke regel als lijn is getekend; sleep zijwaarts en leg de lijnen op de spraakpieken. Eén keer op het oog doen is beter dan proberen met de schuifregelaar; op telefoons kan de golfvorm mogelijk niet worden opgebouwd — gebruik daar de schuifregelaar.

De verschuiving wordt **per aflevering onthouden**: van aflevering wisselen of opnieuw openen behoudt hem. Ook bij het maken van kaarten worden audio en beeld geknipt met de verschuiving toegepast, zodat kaarten nooit de naastgelegen regel meepakken.

De **Ondertitelwerkbank** in het ondertitelmenu van de speler (sinds 3.4.0 een scherm op volledig scherm) heeft nog twee uitlijngereedschappen:

- **Uitlijnen op ingebedde ondertitels** (lokale video's): als de video een eigen tekstondertitelspoor bevat (zelfs een Engels), worden de beginmomenten van de regels daarin als referentie gebruikt om je externe ondertitel te timen. Komen ze niet overeen (verkeerde aflevering, andere versie), dan verandert er niets. Wanneer anime-downloads ondertitels koppelen aan een video met ingebed spoor, zijn ze al eenmaal zo uitgelijnd.
- **Opnieuw timen met spraakmodel**: spraakherkenning op het apparaat luistert naar de aflevering en timet elke regel opnieuw, waarbij een nieuw ondertitelbestand ontstaat — het verhelpt vaste afwijkingen en ook de framerate-drift en segmentverschuivingen hieronder, zonder één teken van de tekst of de volgorde te veranderen. Je moet eerst een spraakmodel downloaden en de juiste spraaktaal kiezen, en een hele aflevering kost even tijd.

## Nog steeds drift na het uitlijnen

Dan ligt het aan de framerate en helpt een vaste verschuiving niet. Opties:

- probeer eerst **Opnieuw timen met spraakmodel** in de ondertitelwerkbank — het timet elke regel in plaats van op één verschuiving te vertrouwen;
- haal een ondertitel op [Jimaku](https://jimaku.cc) **voor de versie van jouw video** — vermeldingen noemen vaak zowel BD- als WEB-versies en de bestandsnaam geeft aan welke het is;
- of zoek de videoversie die bij de ondertitel past;
- om het zelf te herstellen gebruik je [Aegisub](https://aegisub.org/) of [Subtitle Edit](https://www.nikse.dk/subtitleedit): “framerateconversie” of “tweepuntssynchronisatie” rekt de ondertitel uit tot de juiste lengte; daarna importeer je hem weer.

## De juiste versie vooraf kiezen scheelt gedoe

Past de ondertitel die de anime-downloads van Fushi hebben gekoppeld via “Ondertitels toevoegen” niet, voeg dan handmatig een ondertitel toe: controleer of de releasenaam **BDRip** of **WEB-DL** zegt ([releasenamen lezen](/faq/release-names.nl)) en importeer de bijpassende versie van Jimaku.
