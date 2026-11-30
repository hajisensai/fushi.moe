---
title: "Hoe maak ik een back-up van Fushi? Hoe stap ik over op een nieuwe telefoon of computer?"
description: "Fushi bewaart je boeken, woordenboeken, leesvoortgang, herhaalgeschiedenis en studiestatistieken op je apparaat. Je kunt ze op drie manieren back-uppen: een .fushi.zip-back-upbestand exporteren, synchroniseren met Google Drive / OneDrive / Dropbox / WebDAV / FTP / SFTP, of Fushi Interconnect gebruiken om de gegevens op je eigen computer of server te houden. Deze pagina loopt stap voor stap door de overstap naar een nieuw apparaat."
category: "Problemen oplossen"
order: 305
date: 2026-11-30
lang: nl
---

Fushi heeft geen account nodig en al je gegevens staan standaard op je eigen apparaten (zie [Waar worden mijn gegevens opgeslagen?](/faq/data.nl)). Dat is goed voor je privacy, maar het betekent ook dat als je telefoon kwijtraakt of je computer opnieuw wordt geïnstalleerd zonder dat je iets hebt ingesteld, je boekenkast, leesvoortgang en studiestatistieken meegaan. Vijf minuten besteden aan een back-upkanaal is de moeite waard.

Alles rond back-ups vind je onder **Instellingen → Synchronisatie & back-up** (ondertitel “Cloud, LAN P2P en lokale back-up”), plus het aparte **Instellingen → Fushi Interconnect**. De onderstaande delen behandelen ze per doel.

## Drie manieren om een back-up te maken: welke gebruik je

| Methode | Geschikt voor | Wat het is |
|---|---|---|
| **Lokaal back-upbestand** (Back-up exporteren) | Eenmalige overstap, een af en toe gemaakte veiligheidskopie | Pakt alles in één `fushi-backup-<datum>.fushi.zip` die je zelf bewaart; geen netwerk nodig |
| **Cloudsynchronisatie** (kies een opslagbackend onder “Cloudsynchronisatie”) | Automatische, doorlopende back-up | Kies Google Drive, OneDrive, Dropbox, WebDAV, FTP of SFTP; inloggegevens blijven op het apparaat |
| **Fushi Interconnect** | Je hebt een computer of NAS die thuis aan blijft staan | Gegevens gaan rechtstreeks naar je eigen computer of een [Fushi-server](/faq/server.nl), nooit via een clouddrive |

Ze sluiten elkaar niet uit: je kunt dagelijks cloudsynchronisatie aan laten staan en toch een back-upbestand exporteren voordat je van apparaat wisselt, voor de zekerheid.

## Methode 1: een back-upbestand exporteren / importeren

### Exporteren

**Instellingen → Synchronisatie & back-up → Lokale back-up → Back-up exporteren**.

Eerst zie je “Kies wat je wilt exporteren”, waarbij je elk onderdeel aan of uit kunt zetten:

- **Woordenboeken** (geïmporteerde woordenboeken en hun bestanden)
- **Boeken** (EPUB en uitgepakte inhoud) — met “Boeken kiezen” neem je maar een deel mee
- **Luisterboekaudio** (luisterboekaudio en uitlijning)
- **Aangepaste lettertypen**
- **Video's** (lokale videobestanden) — eveneens met “Video's kiezen”
- **Lokale audiodatabases** (lokale uitspraakaudiodatabases)
- **Games** (gamebibliotheek, metadatabronnen en covers)
- **Muziek** (afspeellijsten, handmatig gekozen songtekstbronnen, MV-links en afspeelgeschiedenis)
- **Herhaling** (notities van de [Fushi-herhaling](/faq/srs.nl), herhaalgeschiedenis en kaartafbeeldingen en -audio)
- **Leesvoortgang**, **Statistieken**, **Instellingen**, **Profielen**

Video's, luisterboeken en de lokale uitspraakdatabases zijn meestal de grootste onderdelen. Als je alleen je leesgegevens wilt meenemen, zet ze dan uit en de back-up wordt veel kleiner; de grote bestanden kun je zelf kopiëren en later opnieuw importeren.

Let op de opmerking in het dialoogvenster: **als je Boeken uitzet, worden die boeken volledig verwijderd — hun inhoud en gegevens gaan mee**. Met andere woorden: de back-up bevat dan ook de voortgang van dat boek niet. Wil je de voortgang behouden, neem het boek dan ook mee.

Als de export klaar is:

- **Android / iOS**: het deelmenu van het systeem opent — sla het op in Bestanden of op een clouddrive, of stuur het naar jezelf;
- **Windows / macOS**: er opent een opslagvenster; kies waar je de `.zip` bewaart.

Als de bronbestanden van sommige woordenboeken niet meer op dit apparaat te vinden zijn, zie je “Geëxporteerd, maar N woordenboek(en) overgeslagen”; al het andere wordt gewoon geëxporteerd.

### Importeren

Installeer Fushi op het nieuwe apparaat ([downloadpagina](/nl/download)), ga dan naar **Instellingen → Synchronisatie & back-up → Lokale back-up → Back-up importeren** en kies de `.zip`. Fushi controleert de back-up eerst, toont een voorbeeld en vraagt dan:

- **Importmodus**:
  - **Samenvoegen met huidige bibliotheek** — gebruik dit als het nieuwe apparaat al boeken heeft; je krijgt te zien “Samenvoegen voegt N boeken toe en werkt N leesposities bij”;
  - **Gehele bibliotheek overschrijven** — vervangt alle huidige gegevens door de back-up; voor een verse installatie. Bibliotheek, leesvoortgang en statistieken van vóór het overschrijven blijven 30 dagen bewaard als momentopname en worden daarna automatisch verwijderd; was het overschrijven een vergissing, gebruik dan “Herstellen uit momentopname” onder “Bibliotheek herstellen” in **Instellingen → Opslag** om de boeken en voortgang terug te halen die de momentopname wel heeft en de huidige bibliotheek niet.
- **Deze back-up bevat**: toont elk onderdeel in de back-up; zet er een uit om het over te slaan.
- **Instellingen en profielen importeren**: aan betekent volledig herstel (lettertypen, uiterlijk en profielen komen uit de back-up); uit behoudt de lettertypen / het uiterlijk / de profielen van dit apparaat en herstelt alleen boeken en leesgegevens.

Na je bevestiging start de app vanzelf opnieuw. De synchronisatie-instellingen van dit apparaat (account en inloggegevens) blijven behouden — de back-up overschrijft ze niet.

Meldingen die je kunt zien:

- **“Ongeldig back-upbestand”**: verkeerd bestand of onvolledige download. Oude `*.hibiki.zip`-back-ups uit de Hibiki-tijd kun je nog steeds gewoon importeren.
- **“Deze back-up vereist een nieuwere versie van de app”**: de back-up is geëxporteerd door een nieuwere Fushi. Werk Fushi op dit apparaat eerst bij naar dezelfde of een latere versie.
- Tijdens het importeren staat op het scherm “Je gegevens worden hersteld. Sluit de app niet.” Een grote back-up kan enkele minuten duren; stop niet halverwege.

## Methode 2: cloudsynchronisatie (automatische back-up)

**Instellingen → Synchronisatie & back-up → Cloudsynchronisatie**, zet “Cloudsynchronisatie inschakelen” aan en kies dan er een onder “Opslagbackend”:

- **Google Drive / OneDrive / Dropbox**: tik op “Aanmelden” en geef toestemming in de browser. Op de desktop opent je standaardbrowser; als dat niet gebeurt, of de pagina een fout toont, gebruik dan “Aanmeldlink kopiëren” en open die in een andere browser.
- **WebDAV / FTP / SFTP**: open “Serverinstellingen”, vul serveradres, gebruikersnaam en wachtwoord in (SFTP vraagt ook een privésleutel) en tik op “Verbinding testen”. Elke clouddrive met WebDAV, een NAS zoals Synology of je eigen server werkt.

Kijk dan naar de groepen eronder:

**Wat wordt gesynchroniseerd**

- **Statistieken synchroniseren**: studietijd, tekenaantallen en andere statistieken worden ook gesynchroniseerd.
- **Instellingen synchroniseren**: overdraagbare voorkeuren worden ook tussen apparaten gesynchroniseerd (lokale paden, vensterindeling en dergelijke blijven zoals ze zijn).
- **Boekbestanden uploaden**, **Mangabestanden uploaden**, **Videobestanden uploaden**, **Luisterboekbestanden uploaden**: uploaden de bestanden zelf. Staan ze uit, dan bevat de cloud alleen voortgang en gegevens en importeer je de boeken zelf opnieuw op het nieuwe apparaat; zet ze aan om ook de boeken zelf in de cloud te bewaren (dat kost cloudopslag en bandbreedte).

**Wanneer wordt gesynchroniseerd**

- **Automatisch synchroniseren**: als dit aan staat, uploadt Fushi automatisch wanneer de app opent, naar de achtergrond gaat of een boek wordt gesloten;
- **Nu synchroniseren**: voert handmatig een volledige synchronisatie in beide richtingen uit;
- **Gegevens vergelijken**: toont “Lokaal vs. extern” naast elkaar; per boek kun je lokaal gebruiken, extern gebruiken of overslaan — handig als twee apparaten het oneens zijn over de voortgang.

**Overdracht van woordenboeken, audio en lettertypen**

Woordenboeken, lokale uitspraakdatabases en lettertypen zijn groot en **worden niet automatisch gesynchroniseerd**. Tik in deze groep op “Overdragen” en kies “Uploaden” (stuurt wat dit apparaat heeft en de andere kant niet) of “Downloaden” (haalt op wat de andere kant heeft en dit apparaat niet). Op een nieuw apparaat is het downloaden van je woordenboeken hier het eerste wat je moet doen — dat is beter dan het aanbevolen pakket opnieuw te downloaden.

Een paar opmerkingen:

- Inloggegevens voor de cloud staan alleen op het apparaat en een back-upherstel overschrijft ze nooit.
- Versies die je zelf uit de broncode compileert, missen mogelijk de ingebouwde Google-inloggegevens en melden “Google-synchronisatiegegevens zijn niet geconfigureerd in deze build”; gebruik dan WebDAV of een andere backend.
- Is de clouddrive vol, dan zie je “Cloudopslag is vol”; zet het uploaden van manga-, video- of luisterboekbestanden uit of ruim de drive op.

## Methode 3: op je eigen computer bewaren met Fushi Interconnect

Als je je telefoon en computer al hebt gekoppeld volgens de [Interconnect-handleiding](/faq/interconnect.nl), kun je clouddrives helemaal overslaan:

- **Automatisch synchroniseren**: bij het openen van de app, bij het naar de achtergrond gaan en periodiek tijdens het draaien worden lees- / kijkvoortgang, statistieken, favorieten en collecties in beide richtingen samengevoegd; “Statistieken delen” en “Favorieten delen” onder “Delen met gekoppelde apparaten” staan standaard aan. Valt één apparaat uit, dan heeft het andere nog alle gegevens.
- **Uploaden naar interconnectpeer**: vier schakelaars — boek-, manga-, luisterboek- en videobestanden uploaden — standaard allemaal uit; vink aan wat je van de telefoon naar de computer wilt kopiëren. De rijen “Woordenboeken”, “Lokale audiodatabases” en “Lettertypen en lettertype-instellingen” in dezelfde groep draag je handmatig over: open er een en upload of download.
- **Interconnect als back-upbackend gebruiken**: tik in de Interconnect-instellingen op “Instellen als back-upbackend”, en de back-up en synchronisatie die eerst naar een clouddrive gingen, gaan naar de gekoppelde computer of server.
- **Configuratiebestanden**: “Configuratie uploaden naar host” / “Configuratie downloaden van host” verplaatst een heel profiel (lezer-, opzoek- en kaartinstellingen) naar een ander apparaat, waar het als nieuw profiel aankomt zonder bestaande te overschrijven.

Geen computer die aan blijft staan? Draai een [Fushi-server](/faq/server.nl) op een NAS als die “machine thuis”.

## Overstappen op een nieuwe telefoon of computer: aanbevolen stappen

1. **Op het oude apparaat**: als je cloudsynchronisatie of Interconnect gebruikt, voer dan één keer “Nu synchroniseren” uit en daarna “Back-up exporteren” om ook een bestand te bewaren.
2. **Op het nieuwe apparaat**: installeer Fushi. Als je je woordenboeken van het oude apparaat wilt meenemen, wacht dan met het [aanbevolen pakket](/faq/pack.nl) tot het herstel klaar is en kijk wat er ontbreekt.
3. Herstel met de methode die je gebruikt:
   - Back-upbestand: **Back-up importeren → Gehele bibliotheek overschrijven** (als het nieuwe apparaat nog geen gegevens heeft);
   - Cloudsynchronisatie: kies dezelfde opslagbackend, meld je aan met hetzelfde account, tik op “Nu synchroniseren” en “Downloaden” daarna je woordenboeken en uitspraakdatabases onder “Overdracht van woordenboeken, audio en lettertypen”;
   - Interconnect: na het koppelen toont de Fushi Interconnect-bron in je boekenkast / videobibliotheek wat er op de computer staat, en de voortgang wordt automatisch samengevoegd.
4. Controleer herhaling en kaarten maken: bij de ingebouwde [Fushi-herhaling](/faq/srs.nl) is de herhaalbibliotheek het onderdeel “Herhaling” in de back-up en wordt die ook tussen apparaten gesynchroniseerd via een synchronisatielocatie of Interconnect; als je voor Anki hebt gekozen, staan je kaarten in Anki en niet in de back-up van Fushi — koppel Anki op het nieuwe apparaat opnieuw onder **Instellingen → Kaart aanmaken** (zie [Hoe koppel ik Anki?](/faq/anki.nl)) en verplaats de Anki-stapels met de eigen synchronisatie van Anki (AnkiWeb of een zelfgehoste synchronisatieserver).
5. Instellingen van AI-aanbieders zijn lokaal per apparaat en zitten niet in back-ups of synchronisatie; voer ze op het nieuwe apparaat opnieuw in onder **Instellingen → AI**.

### Overstappen vanaf een andere lezer

- **Hoshi Reader**: **Instellingen → Synchronisatie & back-up → Lokale back-up → Import van derden**, kies dan de `.hoshi`-bibliotheekback-up die Hoshi Reader heeft geëxporteerd; boeken, leesposities en statistieken worden geïmporteerd, en dezelfde back-up twee keer importeren telt niet dubbel.
- **De oude Hibiki-app (Android)**: op Android heeft deze groep “Importeren vanuit Hibiki”, waarmee gegevens uit de oude Hibiki-app worden geïmporteerd.

## Veelgestelde vragen

- **Waar staat het back-upbestand?** Waar je het bij het exporteren hebt gekozen; Fushi bewaart geen kopie voor je. Blijft er een tijdelijk pakket van een export achter, dan verschijnt het als “Achtergebleven back-uparchieven” onder **Instellingen → Opslag**, waar je het kunt wissen.
- **Kan de gegevensmap op een andere schijf staan?** Ja — **Instellingen → Opslag** (datalocatie en schijfgebruik). Is de schijf met de datalocatie tijdelijk onbereikbaar, dan meldt Fushi “Datalocatie reageert niet”; je kunt het opnieuw proberen of “Starten met standaardlocatie” kiezen — je oorspronkelijke gegevens worden niet gewijzigd.
- **Twee apparaten tonen verschillende voortgang**: los het op met “Gegevens vergelijken” of tik op beide op “Nu synchroniseren”.
- **Werken back-ups platformoverschrijdend?** Ja. Een back-up die op Android is geëxporteerd, kun je op Windows / macOS / iOS importeren, en andersom.
- **Vermoed je een databaseprobleem (onleesbare statistieken, het wordt trager)?** **Database controleren** in de groep “Databaseonderhoud” onder **Instellingen → Opslag** controleert de integriteit, herstelt bekende foute gegevens en comprimeert de database; het schrijft eerst een volledige back-up naast de database en draait alles terug als een stap mislukt. Een volle schijf wordt nu gemeld als gebrek aan ruimte in plaats van te worden aangezien voor een beschadigde database.
- **Je schijfruimte raakt op**: **Alle caches wissen** op dezelfde pagina verwijdert met één tik caches die opnieuw gemaakt of gedownload kunnen worden; boeken, woordenboeken, video's, covers, back-ups, instellingen en leergegevens blijven ongemoeid.
- **Boeken in de bibliotheek tonen “bestand ontbreekt”**: sinds 3.4.2 vult het opnieuw importeren van de originele bestanden (scan van de bibliotheekbron, handmatig importeren of bulkimport) ze ter plekke weer aan, met behoud van leesvoortgang, statistieken en collecties.
