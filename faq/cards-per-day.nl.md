---
title: "Hoeveel nieuwe kaarten per dag? Hoe lang moet ik herhalen? Wat doe ik met een achterstand?"
description: "Als je kaarten maakt terwijl je anime kijkt, volstaan 5–20 nieuwe kaarten per dag en 15–30 minuten herhalen, en een beoogde retentie van 70–80% verlaagt de herhalingslast merkbaar. Nieuwe kaarten bepalen je herhalingslast twee tot drie weken later, en te veel is de belangrijkste reden om met herhalen te stoppen; bij een achterstand pauzeer je nieuwe kaarten en werk je hem elke dag een beetje weg. Geldt voor de ingebouwde herhaling van Fushi en voor Anki."
category: "Leermethode"
order: 403
date: 2026-11-30
lang: nl
---

Bijna iedereen die met spaced repetition begint ([Fushi-herhaling](/faq/srs.nl) of Anki) maakt dezelfde fout: op een gemotiveerde dag voegen ze tientallen of honderd nieuwe kaarten toe, twee tot drie weken later begint elke sessie met honderden herhalingen die aan de beurt zijn, en op een dag openen ze hun herhalingen gewoon niet meer. Deze pagina behandelt hoeveel kaarten je toevoegt, hoe lang je herhaalt en hoe je herstelt als er een achterstand is ontstaan. De planningsinstellingen staan in [Wat is Fushi-herhaling?](/faq/srs.nl) en [Wat maakt RWKV-planning beter?](/faq/rwkv.nl) (voor Anki zie [Hoe gebruik ik Anki?](/faq/anki-basics.nl)); deze pagina gaat alleen over de hoeveelheid.

## Hoeveel nieuwe kaarten per dag?

**5–20 nieuwe kaarten per dag is de aanbeveling**, hetzelfde bereik als in de [immersiegids](/nl/immersion). Waar je uitkomt hangt af van hoeveel herhaaltijd je elke dag betrouwbaar kunt vinden:

- Weinig tijd of net begonnen: 5–10.
- Ongeveer een half uur herhalen per dag: 10–20.
- Wil je meer: houd het een of twee maanden stabiel, kijk waar je herhalingslast zich stabiliseert en verhoog dan geleidelijk.

In de deckinstellingen van Fushi-herhaling heet dit „Nieuwe kaarten per dag” (in de deckopties van Anki is het Nieuwe kaarten/dag, standaard 20). Het is een maximum, geen quotum dat je moet halen: vandaag maar 5 studeren is helemaal prima.

Waarom zo terughoudend? Omdat **het aantal nieuwe kaarten niet de werklast van vandaag bepaalt, maar je dagelijkse werklast in de weken daarna.** Nadat je een kaart hebt geleerd, komt hij de komende weken meerdere keren terug, met groeiende tussenpozen. Elke extra kaart die je vandaag toevoegt, wordt een reeks herhalingen verspreid over de komende weken. De herhalingslast loopt dus altijd twee tot drie weken achter op de nieuwe kaarten; tegen de tijd dat je denkt „dit zijn veel herhalingen”, zijn de extra kaarten allang aangekomen, en daarom zijn te veel nieuwe kaarten de reden dat de meeste mensen met herhalen stoppen.

## Hoe lang moet ik elke dag herhalen?

**15 tot 30 minuten per dag, en dan goed.** Dat is beter dan af en toe een sessie van twee uur, want spaced repetition draait om herhalen op de dag dat een kaart aan de beurt is; een paar dagen overslaan doet veel meer pijn dan elke dag iets minder doen.

Enkele praktische gewoonten:

- **Eerst herhalingen, dan nieuwe kaarten.** Werk weg wat aan de beurt is en voeg alleen nieuwe kaarten toe als je nog energie hebt.
- **Op een slechte dag maar vijf minuten.** Vijf minuten telt. Langzaam is prima zolang je niet afhaakt: is de gewoonte eenmaal verbroken, dan kost opnieuw beginnen veel meer dan je denkt.
- **Pieker niet tijdens het herhalen.** „Opnieuw” en „Goed” zijn alle knoppen die je nodig hebt; als een kaart je niet te binnen schiet, druk dan op Opnieuw in plaats van er een halve minuut naar te staren.
- **Houd de tijd per kaart in de gaten.** Als een kaart regelmatig eindeloos duurt, ligt het probleem meestal bij de kaart zelf (zin te moeilijk, definitie te lang), niet bij je geheugen.

## De werklast sturen met de beoogde retentie

Planners hebben een retentie-instelling: het aandeel kaarten dat je wilt onthouden wanneer ze verschijnen. Hoe hoger je haar zet, hoe vaker kaarten terugkomen en hoe groter de werklast; zet je haar iets lager, dan worden de intervallen langer en de herhalingen minder, ten koste van meer kaarten die je je niet herinnert wanneer ze verschijnen.

De immersiegids stelt voor om **haar op 70–80% te zetten**. De redenering: als je leert terwijl je kijkt, krijg je buiten je herhalingen enorm veel input en kom je veel van deze woorden steeds weer tegen in series en boeken, dus de herhalingen hoeven niet alleen elke kaart op een zeer hoog herinneringspercentage te houden. Geef dat deel van het werk aan input en herhalen wordt een stuk lichter. Zodra de planner het overneemt, stop je met het handmatig aanpassen van het schema en vertrouw je de berekende intervallen.

**Fushi-herhaling** ([Wat is Fushi-herhaling?](/faq/srs.nl)): „Beoogde retentie” in de deckinstellingen is deze parameter, en zowel de standaard RWKV als de optionele FSRS-7 plannen ernaar; „Nieuwe kaarten per dag” staat op dezelfde pagina. Bij FSRS-7-decks kun je „Nieuwe kaarten aanpassen aan herhalingslast” aanzetten, zodat er minder nieuwe kaarten komen als er veel aan de beurt is; RWKV-decks passen zich niet aan de last aan en tonen altijd de volledige limiet aan nieuwe kaarten, en een beoogde retentie boven je echte slagingspercentage laat de herhalingen exploderen, zie [Wat maakt RWKV-planning beter?](/faq/rwkv.nl).

**Als je liever Anki blijft gebruiken**: gebruik je nog het oude standaardalgoritme van Anki, schakel dan eerst over op **FSRS** (stappen in [Hoe gebruik ik Anki?](/faq/anki-basics.nl)). FSRS voorspelt op basis van je eigen herhaalgeschiedenis wanneer je iets vergeet en haalt dezelfde retentie met minder herhalingen; in Anki heet de bovenstaande instelling „gewenste retentie” (desired retention).

## Fushi-functies die helpen de hoeveelheid te sturen

- **Eerst veelvoorkomende woorden**: zet bij Fushi-herhaling de „Volgorde nieuwe kaarten” van het deck op „Op frequentie”, en nieuwe kaarten komen in de frequentierang die bij het maken op elke kaart is opgeslagen, veelvoorkomende woorden eerst. Zo zijn de tien à twaalf kaarten die je elke dag leert altijd de meest voorkomende woorden en schuiven zeldzame naar achteren; ze later of nooit leren kost weinig. Bij Anki herschrijft „Nieuwe kaarten herschikken op frequentie” onder **Instellingen → Kaarten maken** de leervolgorde van de nieuwe kaarten van een deck zodat veelvoorkomende woorden eerst komen; herhaalkaarten worden nooit aangeraakt. De frequentiebron kan je geïnstalleerde frequentiewoordenboeken zijn of het FreqSort-veld van Lapis; je kunt eerst een voorbeeld bekijken en zo nodig „Laatste herschikking ongedaan maken”, en met „Automatisch herpositioneren na het maken van kaarten” aan herschikt Fushi het deck ongeveer 30 seconden na je laatst gemaakte kaart. Aan de Anki-kant werken beide alleen met AnkiConnect (desktop-Anki); bovendien heeft herschikken geen effect als de deckopties van Anki een willekeurige volgorde voor nieuwe kaarten gebruiken: zet de verzamel-/sorteervolgorde van nieuwe kaarten op opeenvolgend.
- **Batchmining** (Anki): als dit aan staat, worden kaarten eerst op het apparaat opgeslagen en later gezamenlijk naar Anki gestuurd. Handig om op je telefoon kaarten te maken terwijl je kijkt en ze later op de computer af te handelen, en om uit impuls gemaakte kaarten te verwijderen voordat ze worden verstuurd.
- **Meerdere regels in één kaart**: als een regel meerdere ondertitels beslaat, selecteer ze dan samen in de ondertitellijst en maak één keer een kaart in plaats van meerdere.
- **Maak minder kaarten**: de meest effectieve sturing van de hoeveelheid gebeurt op het moment dat je minet. Mine alleen zinnen waarin precies één woord onbekend is en sla zinnen over die je helemaal niet begrijpt, zie [Wat is sentence mining?](/faq/sentence-mining.nl)

## Wat doe ik met een achterstand?

Honderden of duizenden herhalingen opgestapeld? Geen paniek, en verwijder het deck niet om opnieuw te beginnen. Werk het in deze volgorde af:

1. **Stop eerst nieuwe kaarten.** Zet de limiet voor nieuwe kaarten per dag van het deck voorlopig op 0, of stop een tijdje met kaarten maken in Fushi. Zolang er nieuwe kaarten blijven komen, groeit de achterstand alleen maar.
2. **Stel een dagelijkse herhaalhoeveelheid in** en werk die in enkele dagen tot een of twee weken weg. Honderden kaarten op één dag wegwerken is uitputtend en nodigt uit tot slordige antwoorden; je normale herhaaltijd is genoeg.
3. **Doe eerst de kaarten die het laatst aan de beurt kwamen.** Kaarten die al lang over tijd zijn, zijn waarschijnlijk al vergeten en een dag of twee extra maakt weinig uit; kaarten die net aan de beurt zijn, hebben het meeste baat bij een tijdige herhaling. RWKV-decks van Fushi-herhaling negeren vervaldatums en tonen de kaarten die je het meest waarschijnlijk vergeet al eerst, dus daar kun je deze stap overslaan.
4. **Druk op Opnieuw als je het niet wist.** Na een achterstand komen veel kaarten niet terug: dat is normaal. Druk niet op Goed om ze maar niet meer te zien. De planner (RWKV, FSRS) plant opnieuw op basis van je echte antwoorden.
5. **Ruim nutteloze kaarten op.** Als een kaart de moeite niet meer lijkt te waard (te zeldzaam, zin te moeilijk, per ongeluk gemaakt), zet hem dan in Fushi-herhaling (of Anki) op pauze of verwijder hem in plaats van er herhaaltijd aan te besteden.
6. **Haal nieuwe kaarten terug als de achterstand weg is**, en begin lager dan eerst: zat je op 20, begin dan met 10 en verhoog als alles stabiel is.

Een achterstand komt bijna altijd door te veel nieuwe kaarten of een pauze van een paar dagen. Als hij weg is, ga dan voor elke dag een beetje in plaats van de limiet weer vol te maken.

## Veelgestelde vragen

- **Tellen kant-en-klare decks en mijn eigen kaarten apart?** Tel ze samen. Of de kaarten nu uit een beginnersdeck zoals Kaishi komen of uit het minen van anime, houd het totale aantal nieuwe kaarten per dag tussen 5 en 20. In het begin mag het kant-en-klare deck de meeste plekken innemen; zodra je basiswoordenschat er staat, geef je ze geleidelijk aan je eigen kaarten.
- **Mag ik in het weekend meer studeren?** Kijk gerust meer en doe meer input op, maar verdubbel niet in één keer het aantal nieuwe kaarten: ze komen twee tot drie weken later allemaal tegelijk terug op een paar dagen.
- **Is het normaal dat de herhaaltijd blijft groeien?** Aan het begin stijgt de herhalingslast een tijdje mee met de nieuwe kaarten en vlakt daarna geleidelijk af. Blijft hij stijgen voorbij wat je aankunt, verlaag dan de limiet voor nieuwe kaarten.
