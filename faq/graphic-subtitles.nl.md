---
title: "Kan ik woorden opzoeken in beeldondertitels zoals Blu-ray-PGS of dvd-VobSub?"
description: "Ja. Als \"Tekst op het scherm herkennen bij pauzeren\" aanstaat, voert Fushi OCR uit wanneer je pauzeert op het ondertitelbeeld en legt de tekst terug op zijn plek, zodat je op een woord kunt tikken om het op te zoeken en een Anki-kaart kunt maken die de audio en de clip van de regel bevat. \"Omzetten naar tekstondertitels (OCR)\" herkent het hele spoor één keer, zodat je tijdens het afspelen kunt opzoeken. PGS, VobSub en DVB worden ondersteund, bij lokaal en extern afspelen."
category: "Video"
order: 87
date: 2026-11-30
lang: nl
---

De ondertitels op Blu-ray-schijven, BDRips en dvd's zijn vaak geen tekst maar **afbeeldingen**: Blu-ray gebruikt PGS (`.sup`), dvd gebruikt VobSub (`dvd_subtitle`) en Europese tv-uitzendingen gebruiken DVB-ondertitels. De speler tekent die afbeeldingen rechtstreeks op het beeld, dus ze zien eruit als tekstondertitels, maar het spoor bevat helemaal geen tekstgegevens: gewone spelers kunnen ze tonen, maar er niets in selecteren of opzoeken.

De aanpak van Fushi is **OCR (optische tekenherkenning)**: de tekens van het ondertitelbeeld aflezen en omzetten in tekst waarop je kunt tikken. Er zijn twee manieren om het te gebruiken; kies wat je het beste uitkomt. Voor het verschil tussen de formaten zelf zie [ondertitelformaten](/faq/subtitle-formats.nl) en [ingebouwde, externe en ingebrande ondertitels](/faq/subtitle-types.nl).

## Zo herken je een beeldondertitel

In het ondertitelmenu van de speler hebben beeldondertitelsporen een afbeeldingspictogram, en de ondertitel wordt beschreven als "Grafische ondertitel · op video getoond · opzoeken na pauze (OCR)" of "Beeldondertitels worden bij pauze met OCR herkend; tik op een woord om het op te zoeken. Gebruik "Omzetten naar tekstondertitels" hieronder om tijdens het afspelen op te zoeken." Na selectie blijft de speler de ondertitel gewoon op het beeld tekenen.

Tekstondertitels (SRT / ASS / WebVTT, tekstsporen in een mkv) hebben dit allemaal niet nodig: je kunt direct op hun woorden tikken.

## Optie 1: pauzeren en op een woord tikken

Herkenning bij pauzeren staat standaard uit (elke pauze voert OCR uit, en bij de Google Lens-engine wordt het beeld geüpload), dus zet het één keer aan: de eerste keer dat je pauzeert op een beeldondertitel toont Fushi "Beeldondertitels hebben OCR nodig om met een tik op te zoeken"; tik op **Inschakelen**. Of zet "**Tekst op het scherm herkennen bij pauzeren**" op "Alleen beeldondertitels" in de groep "Ingebrande ondertitels" onder **Instellingen → Video → Ondertitels** ("Alle video's" laat je op deze manier ook ingebrande tekst en bordjes opzoeken). Daarna:

1. Selecteer het beeldondertitelspoor en kijk gewoon;
2. Als je iets wilt opzoeken, **pauzeer**. Fushi legt het huidige beeld vast samen met het ondertitelbeeld en voert er OCR op uit; onder de bovenbalk verschijnt "Ondertitel lezen…";
3. Als het klaar is, toont het "Ondertitel herkend · tik op een woord" en wordt de herkende tekst op de oorspronkelijke plek over het ondertitelbeeld gelegd. **Tik op een willekeurig teken om vanaf daar op te zoeken**, en hetzelfde zoekvenster verschijnt als bij gewone ondertitels;
4. Tik op de plus in het venster om een [kaart te maken](/faq/first-card.nl). De kaart is dezelfde als een kaart uit een tekstondertitel: de **zinsaudio** van de regel, de gesynchroniseerde videoclip / bewegende afbeelding en de schermafbeelding komen allemaal uit de werkelijke begin- en eindtijden van die ondertitel op het scherm.

Is er in het huidige beeld geen ondertitel, dan staat er "Hier geen ondertiteltekst".

Deze modus herkent **alleen de regel die je nodig hebt, op het moment dat je hem nodig hebt**, dus je hoeft vooraf niet te wachten; het nadeel is dat je alleen kunt opzoeken tijdens een pauze, en functies die een volledige teksttijdlijn nodig hebben, zoals de ondertitellijst en automatisch pauzeren, zijn niet beschikbaar.

## Optie 2: het hele spoor omzetten naar tekst en opzoeken tijdens het afspelen

Voor precies dezelfde ervaring als bij een tekstondertitel (tijdens het afspelen op woorden tikken, in de ondertitellijst tussen regels springen, na elke regel automatisch pauzeren) zet je het spoor één keer om:

1. In het ondertitelmenu staat onder het beeldondertitelspoor **Omzetten naar tekstondertitels (OCR)** ("Herken het hele spoor één keer; tik daarna tijdens het afspelen op woorden om ze op te zoeken");
2. Een venster legt uit dat elke regel van het spoor wordt herkend met je OCR-instellingen (gedeeld met manga-OCR) en dat grote bestanden even duren om te lezen. Tik op **Starten**; om eerst de herkenningsengine te wisselen, tik je op **OCR-instellingen**;
3. Linksboven verschijnt een voortgangskaart: eerst "OCR-engine voorbereiden…", daarna wordt er herkend terwijl het ondertitelspoor wordt gelezen ("Lezen x% · n regels klaar, speelt mee"), en dan "Herkennen x/y". **Regels bij de afspeelpositie worden eerst herkend**, en elke herkende regel wordt meteen een ondertitel waarop je kunt tikken, dus je kunt al beginnen met opzoeken voordat het hele spoor klaar is;
4. De voortgangskaart kan worden **ingeklapt** tot een klein pictogram met een voortgangsring, zodat hij het beeld niet bedekt; tik op annuleren als je wilt stoppen;
5. Als het klaar is, wordt het resultaat gekoppeld en geselecteerd als externe tekstondertitel. Vanaf dan is het een gewone externe ondertitel: tik op woorden om ze op te zoeken en gebruik de [ondertitellijst](/faq/video-shortcuts.nl), automatisch pauzeren, timingcorrectie en tweede ondertitels.

Herkenning is snel: elk ondertitelbeeld is al een bijgesneden tekstregel, dus Fushi herkent het als "een regel tekst" in plaats van het als een hele manga-pagina te behandelen, voert meerdere herkenningssessies parallel uit en herkent elk verschillend ondertitelbeeld maar één keer. Het ondertitelspoor lezen betekent het hele videobestand één keer doorlopen, dus bij grote bestanden, trage schijven of een NAS duurt die stap even.

## Nauwkeurigheid en herkenningsengines

De OCR-instellingen worden gedeeld met manga-OCR (**Instellingen → Modellen → OCR**, of tik op **OCR-instellingen** op de voortgangskaart of in het startvenster om er direct heen te gaan). Opties:

- **Automatisch (uploadt nooit naar Lens)**: geeft de voorkeur aan een offline-engine die je al hebt ingesteld;
- **Lokale ONNX**: volledig offline; het gekozen model wordt bij het eerste gebruik gedownload, en snelheid en nauwkeurigheid hangen af van het model en de hardware;
- **OCR van apparaat**: de ingebouwde tekstherkenning van het systeem, zonder download, volledig offline en er wordt niets geüpload;
- **Google Lens**: heeft een verbinding nodig en uploadt het beeld naar Google, zonder modeldownload;
- Met [Fushi-koppeling](/faq/interconnect.nl) kun je het werk ook overdragen aan een gekoppelde koppelingsserver.

Ondertitels zijn gedrukt en netjes opgemaakt, dus meestal makkelijker te lezen dan manga-tekstballonnen; maar gestileerde letters met sterke contouren en schaduwen, effectondertitels en ondertitels over een druk beeld kunnen foute tekens opleveren, en ondertitels met veel furigana verdienen een nauwkeuriger blik. Je kunt ook **AI-herkenning** aanzetten (ook in de OCR-instellingen, standaard uit): na de lokale herkenning worden de tekens waarvan hij niet zeker was (of alle) ter herlezing gestuurd naar het vision-model dat je onder "Instellingen › AI" hebt toegewezen. De herlezing houdt het lokale resultaat nooit op: de lokale tekst verschijnt eerst en de herlezing vervangt die zodra hij terugkomt. Hierbij worden de bijgesneden ondertitelbeelden geüpload naar de aanbieder die je hebt toegewezen, die ook de kosten in rekening brengt; zonder toegewezen aanbieder wordt er niets verstuurd.

Controleer voordat je een kaart maakt of de herkende regel overeenkomt met het beeld; verbeter foute tekens in de kaarteditor voordat je opslaat.

## Extern afspelen, ondertitels afdekken en andere details

- **Ondersteunde formaten**: alle drie de beeldondertitelformaten (PGS, VobSub en DVB) werken zowel voor opzoeken na pauze als voor omzetten van het hele spoor.
- **Extern afspelen werkt ook**: als je via Fushi-koppeling een video op een ander apparaat bekijkt, haalt die host het hele ondertitelspoor eruit en stuurt het terug, zodat je telefoon niet de hele film hoeft te lezen; bij afspelen vanaf een [mediaserver](/faq/media-servers.nl) of netwerkadres wordt het spoor uit de stream gehaald. Elke regel heeft echte begin- en eindtijden, dus kaarten bevatten nog steeds zinsaudio. Zeer oude koppelingshosts kunnen geen hele sporen sturen; het omzetten van het hele spoor meldt dan een fout, terwijl opzoeken na pauze blijft werken met de tijden die tijdens het afspelen zijn vastgelegd.
- **Ondertitels afdekken**: de optie "Ondertitels verbergen" voor luisteroefening (vervagen / verbergen) vervaagt beeldondertitels precies waar het ondertitelbeeld staat, in plaats van de hele onderkant van het beeld te vervagen; zie [tweede ondertitels als brug gebruiken](/faq/secondary-subtitle.nl).
- **Herkenning draait op de CPU**: in tests leverde GPU-versnelling geen voordeel op bij ondertitelbeelden waarvan de breedte per regel verschilt, dus ondertitel-OCR draait bewust op de CPU; de regel "Engine: …" op de voortgangskaart toont de engine die daadwerkelijk wordt gebruikt.
- **Eerdere conversies hebben dubbele regels**: vroege versies van het omzetten van het hele spoor konden dezelfde regel meerdere keren herhalen, vermengd met furigana-fragmenten. Dat is opgelost, maar een oude omgezette ondertitel behoudt het oude resultaat: voer "Omzetten naar tekstondertitels" gewoon opnieuw uit.

## Kies liever een tekstondertitel als die er is

Hoe nauwkeurig ook, OCR blijft herkenning. Als je voor hetzelfde werk een Japanse tekstondertitel kunt vinden (de meeste anime hebben er een op Jimaku), is die gebruiken eenvoudiger; zie [Japanse ondertitels voor anime vinden](/faq/subtitle-download.nl).

Heb je Fushi nog niet, haal het dan op de [downloadpagina](/nl/download).
