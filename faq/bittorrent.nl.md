---
title: "Wat is BitTorrent, en hoe gebruikt Fushi het om anime te downloaden? Heb ik een aparte client nodig?"
description: "BT is downloaden zonder centrale server: iedereen die een bestand ophaalt, deelt het met alle anderen. De torrent / magnetlink is de identiteitskaart van het bestand, en meer seeders betekent snellere downloads. Fushi heeft op Windows, macOS, Linux en Android een ingebouwde libtorrent-engine, dus een aparte client is niet nodig, en het kan ook een externe qBittorrent aansturen. Zoeken gaat via de BT-sites en Torznab-indexers die je zelf toevoegt (Fushi levert geen BT-sites mee), en voltooide downloads krijgen automatisch ondertitels, scraping en een plek in de bibliotheek."
category: "Downloads"
order: 95
date: 2026-11-30
lang: nl
---

## Wat BT is

Een gewone download is „één server verstuurt, jij ontvangt”. **BT** (BitTorrent) draait dat om: **er is geen server — iedereen die het bestand op dat moment downloadt, verstuurt aan alle anderen.** Elk stukje dat je ontvangt kun je meteen doorgeven; je haalt van tientallen mensen een klein beetje en zet het hele bestand in elkaar.

Een paar termen:

- **Torrent (.torrent) / magnetlink (magnet:)**: niet het bestand zelf, maar de „identiteitskaart” ervan: bestandsnaam, grootte en een controlesom voor elk stukje. Daarmee vind je de mensen die het bestand hebben. Een magnetlink perst die informatie in één regel tekst en is makkelijker door te geven dan een .torrent-bestand.
- **Seeden**: online blijven na het downloaden en blijven versturen. Meer **seeders** = sneller; een oude release met 0 seeders komt niet in beweging.
- **Leechen / deelverhouding**: downloaden zonder te uploaden is leechen; deelverhouding = geüpload ÷ gedownload. BT leeft alleen van onderling uploaden.
- **Tracker**: de „telefoonboek”-server die je helpt peers te vinden; **DHT** is de variant zonder tracker waarbij peers elkaar bevragen — met beide aan vind je de meeste mensen.
- **Indexsite / BT-site**: een website die laat zien welke torrents er bestaan, zonder de bestanden op te slaan. **Torznab** is een uniforme index-API waarin tools als Jackett / Prowlarr honderden indexsites vertalen.
- **Poortmapping (UPnP / NAT-PMP)**: laat de router inkomende verbindingen naar jou doorsturen zodat anderen rechtstreeks verbinding kunnen maken; downloaden werkt ook zonder, alleen langzamer.
- **IPv6**: het nieuwere adresseringssysteem. Op IPv4 zitten de meeste mensen achter een router en kunnen ze elkaar zonder poortmapping niet bereiken; op IPv6 heeft elk apparaat een openbaar adres en verbinden seeders rechtstreeks — IPv6 aanzetten levert meestal een hele extra groep seeders op.

BT is slechts een transportprotocol; wat er vervoerd wordt is een aparte zaak — het is hetzelfde of je een Linux-image of een anime-aflevering ophaalt.

## Wat Fushi integreert

Je hebt geen aparte downloadclient nodig; de hele keten zit in de app:

| Schakel | In Fushi |
|---|---|
| Download-engine | **Ingebouwde libtorrent** (Windows / macOS / Linux / Android); of een **externe qBittorrent** (via de WebUI) |
| Zoekbronnen | De **BT-sites** en **Torznab-indexers** (Jackett / Prowlarr) die je zelf toevoegt; Fushi levert geen BT-sites mee |
| Serieherkenning | AniList om de serie te vinden, AniDB om de identiteit te bevestigen; zoektermen worden ingevuld uit originele titels / aliassen |
| Ondertitels | Kies „Ondertitels toevoegen” om Japanse ondertitels op **Jimaku** te koppelen; OpenSubtitles en SubDL zijn ook aangesloten |
| Naar de bibliotheek | Download klaar → ordenen en hernoemen → ondertitels → [scrapen](/faq/scraping.nl) → videobibliotheek, alles automatisch |
| Nieuwe afleveringen | **Abonnementen**: elke 15 minuten gecontroleerd, nieuwe afleveringen downloaden zichzelf |
| Luisterboeken | Downloads uit de luisterboekencatalogus gebruiken dezelfde engine en worden daarna gekoppeld aan uitlijningsbestanden uit de materiaalbibliotheek |
| Koppeling | Abonnementen en downloads kunnen „op de host draaien” — overgedragen aan de pc of NAS waarop fushi_server draait |

## Hoe je het gebruikt

### Ingebouwde engine: één bron toevoegen en gaan

De engine zelf heeft geen instellingen nodig; je hoeft alleen eerst een zoekbron toe te voegen, zoals beschreven onder „Torznab-indexers en BT-sites”. Zoek dan in de onderste balk bij **Bladeren → Ontdekken** het werk, druk op de pagina ervan op **Resources zoeken** en download een release — die komt in de wachtrij (voortgang onder **Bladeren → Downloads**). De eerste keer word je gevraagd of je **Upload / seeding inschakelen** wilt — standaard uit; aan gebruikt het je uploadbandbreedte maar is het vriendelijker voor de swarm.

- **Afspelen tijdens het downloaden**: zodra een taak start, kan hij in de bibliotheek worden gezet en vanuit de videobibliotheek worden geopend.
- Heb je een magnetlink of .torrent-bestand? **Taak toevoegen** rechtsboven bij **Bladeren → Downloads**: plak de magnetlink of kies „Torrentbestand kiezen”; op desktop kun je ook een `.torrent` op het venster slepen.
- De taakdetails tonen peers, trackerstatus en seedtijd.

Details over het gebruik (ruwe filter, Alleen vertrouwd, batches, abonnementen): [Anime streamen of downloaden?](/faq/anime-download.nl)

### Externe qBittorrent

Als je al een altijd aanstaande machine met qBittorrent hebt (typisch voor een NAS) en die het downloaden wilt laten doen:

Zet onder **Instellingen → Downloads → Engine en seeden** de download-engine op **Externe qBittorrent**, vul de **qBittorrent WebUI-URL** in (bijv. `http://192.168.1.10:8080`), gebruikersnaam en wachtwoord, en eventueel een **qBittorrent-categorie** (Fushi's taken krijgen die als label zodat je ze in qB kunt onderscheiden).

Als qBittorrent op een andere machine draait, zijn de paden die het ziet anders dan die van dit apparaat, dus stel **qBittorrent padmappings** in: koppel de downloadroot van qB (zeg `/downloads`) aan een locatie die dit apparaat kan bereiken (`\\nas\downloads` of een gekoppelde schijf) zodat Fushi de bestanden kan vinden en ze na afloop in de bibliotheek kan zetten.

Zoekresultaten bieden ook **Download doorsturen** om een taak direct aan qB over te dragen; de rest van het proces is identiek.

### Instellingen voor engine en seeden

Alles onder **Instellingen → Downloads → Engine en seeden**:

- **Upload / seeding**: schakelaar, uploadlimiet, limiet voor deelverhouding, limiet voor seedtijd — zet het aan om iets terug te geven; bij de limiet stopt het vanzelf.
- **Snelheidslimieten**: download / upload in KB/s; standaard **gelden ze niet op het lokale netwerk** (gekoppelde peers gaan op volle snelheid).
- **Luisterpoort** (standaard 6881), **UPnP / NAT-PMP**-poortmapping, **DHT**, **Lokale peerontdekking (LSD)**: de standaardwaarden zijn verstandig; zie je weinig verbindingen, controleer dan of de router de poort blokkeert.
- **Anti-leech**: weert clients die alleen downloaden of hun voortgang vervalsen.
- **Tracker-abonnement**: geef een URL van een trackerlijst op en nieuwe taken krijgen die trackers toegevoegd — helpt bij oude releases met weinig seeders.
- **Geheugenlimiet**, **max. actieve downloads / seeds**: zet ze lager op telefoons.

### Torznab-indexers en BT-sites

Fushi levert geen BT-sites mee; elke zoekbron voeg je zelf toe onder **Instellingen → Onlinediensten → Resource-indexers**:

- **BT-sites**: druk op „BT-site toevoegen” en voer het adres van de site in; Fushi zoekt bij het toevoegen uit hoe er gezocht moet worden. Vink bij „Gebruiken voor” aan wat de site dekt (anime, films, series, manga, romans, luisterboeken, games) en probeer „Testzoekopdracht”. Sites die inloggen vereisen, accepteren een login-cookie; voor sites die Fushi niet herkent, plak je een „Parserregel” („Hoe schrijf je een regel” bevat een sjabloon).
- **Torznab-indexers**: „Indexer toevoegen”, vul dan het endpoint en de API-sleutel van Jackett / Prowlarr in, optioneel categorie-ID's en een prioriteit. Sleutels worden nooit met back-ups geëxporteerd en via de koppeling gesynchroniseerd naar gekoppelde apparaten (uit te zetten).

Als je van een oudere versie bent bijgewerkt, zijn de vroegere ingebouwde bronnen eenmalig omgezet naar je eigen BT-sites (met behoud van hun aan/uit-status) en lopen abonnementen gewoon door. Zonder enige bron staat op de pagina van een werk: „Er zijn nog geen BT-bronnen voor deze titel. Voeg een BT-bron toe om naar resources te zoeken.”

## Veelvoorkomende situaties

- **Downloadt niet / snelheid 0**: controleer eerst de seeders — bij 0 zoek je een andere release; dan of de router de luisterpoort blokkeert en of UPnP aan staat; probeer een tracker-abonnement in te schakelen. Iets wat makkelijk over het hoofd wordt gezien: **IPv6 staat uit**. Veel seeders zijn tegenwoordig alleen via IPv6 bereikbaar; zodra IPv6 op zowel router als systeem is ingeschakeld (de meeste providers bieden het), springt het aantal seeders waarmee je verbinding kunt maken vaak met een veelvoud omhoog — en IPv6-peers kunnen jou bereiken zonder enige poortmapping.
- **Niets gevonden**: controleer eerst of je een BT-site / Torznab-indexer hebt toegevoegd en of „Gebruiken voor” van de site de juiste categorie bevat (een site die alleen voor anime is aangevinkt, doet niet mee aan filmzoekopdrachten); voor hoe je de zoekopdracht formuleert, zie [Kun je een anime niet vinden?](/faq/search-tips.nl).
- **Doorsturen naar qBittorrent mislukt**: WebUI-adres, inloggegevens en of qB de „Webgebruikersinterface” heeft ingeschakeld; zonder padmappings tussen machines kunnen voltooide bestanden niet gevonden worden.
- **Gestopt met seeden na hernoemen**: hernoemen / verplaatsen binnen Fushi loopt via de engine en behoudt het seeden; hernoemen in een bestandsbeheerder breekt het.
- **iOS**: geen zoeken of downloaden volgens de App Store-regels (de hele module Bladeren ontbreekt).
- **„Deze installatie mist de runtime van de ingebouwde engine”**: een onvolledig pakket — installeer opnieuw met het volledige installatieprogramma of schakel over op een externe qB.
