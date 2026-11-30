---
title: "Hoe koppel ik mijn telefoon en pc met Fushi Interconnect en gebruik ik de pc-bibliotheek op de telefoon?"
description: "Zet op de pc de “Hostservice” aan, tik op de telefoon onder “Koppelen en apparaten” op de gevonden pc (of scan de koppelings-QR-code van de pc) en klik op de pc op Toestaan — gekoppeld, en het blijft werken als je niet thuis bent. De telefoon kan dan de anime, boeken en manga van de pc streamen, woorden opzoeken met de woordenboeken en de uitspraakbibliotheek van de pc, kaarten naar de Fushi-herhaling van de pc (of Anki) sturen, en de voortgang wordt in beide richtingen gesynchroniseerd."
category: "Installatie & instellingen"
order: 55
date: 2026-11-30
lang: nl
---

Fushi Interconnect is **een directe verbinding tussen je eigen apparaten** (thuis via het lokale netwerk, en het kan je ook bereiken als je onderweg bent): één apparaat is de **host** (deelt zijn bibliotheek), de andere maken er als **clients** verbinding mee. De meest gebruikelijke opzet is de pc als host — de anime, boeken, manga, het woordenboekpakket van 9,5 GB en de herhalingsbibliotheek staan allemaal daar — en de telefoon als client: in bed kijken, onderweg opzoeken, de kaarten komen in de Fushi-herhaling van de pc (of in het Anki van de pc als je Anki gebruikt), en voortgang en statistieken gaan samen mee.

Een apparaat kan op elk moment host of client zijn, niet allebei. Interconnect en cloudback-up (Google Drive / WebDAV…) zijn aparte kanalen en kunnen tegelijk draaien.

## Voordat je begint

- Voor de eerste koppeling zitten telefoon en pc idealiter op **dezelfde wifi / hetzelfde lokale netwerk** (koppelen over verschillende netwerken kan ook, zie “Niet op hetzelfde lokale netwerk” hieronder).
- Beide draaien dezelfde hoofdversie van Fushi; een oude versie krijgt “Het andere apparaat is te oud”.
- De host is meestal een computer die aan blijft staan (Windows / macOS / Linux) of een [Fushi-server](/faq/server.nl); telefoons en tablets (Android / iOS) maken als client verbinding.

## Stap 1: zet de hostservice aan op de pc

Op de pc: **Instellingen → Fushi Interconnect**

1. Zet **Interconnect inschakelen** aan.
2. Open **Hostservice** en zet **Syncserver inschakelen** aan. De standaardpoort is **38765**, en een apparaat dat voor het eerst host is, zet **Interconnectversleuteling (HTTPS/TLS)** standaard aan — laat dat aan; functies als “kaarten naar de host sturen” en “configuratie van de hostservice synchroniseren” hebben het nodig.
3. Als de status “Actief · poort 38765” zegt, ben je klaar. Windows toont de eerste keer een firewallmelding — sta die toe op privénetwerken.

De host is de passieve kant: die hoeft nooit op “synchroniseren” te drukken; de clients sturen alles aan.

## Stap 2: koppel de telefoon

Op de telefoon: **Instellingen → Fushi Interconnect → Interconnect inschakelen → Koppelen en apparaten**

- De lijst **LAN-apparaten** onderaan vindt pc's op hetzelfde netwerk die als host draaien — **tik erop**;
- op de pc verschijnt een “Koppelverzoek”, klik op **Toestaan**;
- de telefoon toont “Gekoppeld, token automatisch ingevuld”. Klaar.

De pc staat nu op de telefoon onder “Toegevoegde peers” en de telefoon op de pc onder “Gekoppelde apparaten”. Koppelen doe je maar één keer; daarna verbinden ze automatisch.

**Koppelen met QR-code / link / NFC**: druk in de hostservice van de pc op **Koppelings-QR-code tonen** en op de telefoon op **QR-code scannen** — gekoppeld, zonder klik op Toestaan op de pc en zonder een adres in te typen (de code is 5 minuten geldig en koppelt één apparaat). Apparaten die niet kunnen scannen gebruiken “Koppelingslink kopiëren” + “Koppelingslink plakken”. Een al gekoppelde Android-telefoon kan ook **NFC-tag schrijven**; andere telefoons houden dan de tag ertegenaan om het koppelen te starten (de host moet nog steeds bevestigen).

**Staat de pc niet in de lijst?** Meestal heeft de router AP-isolatie aan, of blokkeert de firewall van de pc mDNS. Voeg het adres van de peer dan handmatig toe: zoek het lokale IP-adres van de pc op (Windows: `ipconfig`; macOS: Systeeminstellingen → Wifi → Details) en voer op de telefoon in

```
https://192.168.1.23:38765
```

Gebruik `https://` als de host TLS aan heeft, `http://` zo niet (een kaal `IP:poort` wordt als http behandeld) — als je het verkeerd doet, zegt Fushi welke je moet gebruiken.

### Niet op hetzelfde lokale netwerk (onderweg, Tailscale, openbare netwerken…)

Na het koppelen leert de telefoon automatisch alle adressen van de pc (lokaal netwerk, IPv6, virtuele adapters zoals Tailscale en elk openbaar adres dat je invoert), probeert ze bij elke verbinding allemaal tegelijk en gebruikt het adres dat werkt — zonder handmatig schakelen:

- als de pc een openbaar adres of een reverse-proxydomein heeft, voer dat in bij **Openbare adressen / reverse proxy** van de hostservice en gekoppelde apparaten nemen het over;
- als geen van beide een openbaar IP heeft, zet dan **Verbindingen op afstand via een P2P-tunnel toestaan** aan: als geen directe route werkt, loopt het verkeer via een P2P-tunnel (met de relay- en discoveryservers van iroh; video kan via een relay trager zijn; je kunt ook zelfgehoste relays invoeren).

Voor een eerste koppeling over netwerken heen is de koppelings-QR-code het eenvoudigst; je kunt ook een adres invoeren dat de telefoon kan bereiken (bijvoorbeeld als beide [Tailscale](https://tailscale.com/) draaien), wat één stap extra toevoegt — een **pincode**: nadat de pc op “Toestaan” heeft geklikt, blijft een pincode van 6 cijfers op het scherm staan; typ die op de telefoon in. De pincode gaat nooit over het netwerk; hij voorkomt dat iemand zich voor jouw apparaat uitgeeft.

Bij de eerste verbinding onthoudt de telefoon de certificaatvingerafdruk van de pc; als het certificaat later verandert (Fushi opnieuw geïnstalleerd op de pc), krijg je “Certificaat gewijzigd” — als het je eigen herinstallatie was, kies dan “Opgeslagen vingerafdruk wissen en opnieuw vertrouwen” en koppel opnieuw.

## Stap 3: wat de telefoon nu kan

Op de telefoon hoef je verder niets in te stellen; dingen verschijnen gewoon op de juiste plekken:

**Gebruik wat op de pc staat**

- Video, boeken en manga krijgen elk een bron **Fushi Interconnect** in hun bronnenlijsten — dat is de bibliotheek van de pc: video's worden gestreamd, boeken geopend, manga (inclusief mokuro dat de pc al met OCR heeft verwerkt) gelezen.
- Offline gewenst? **Naar dit apparaat downloaden**.
- Zet bij een zwakke verbinding in de interconnectinstellingen van de pc **Video transcoderen voor peers** aan: de pc codeert in realtime opnieuw naar een lagere bitrate terwijl de telefoon zijn video's afspeelt (vereist ffmpeg, gebruikt de CPU van de pc).
- **Externe items tonen** in de synchronisatie-instellingen (standaard aan) toont boeken en video's die de pc heeft en de telefoon niet als plaatsaanduidingskaarten met een wolkbadge, direct in de boekenkast — tik om te streamen of te downloaden.

**Gebruik de woordenboeken en audio van de pc**

- **Opzoeken → Woordenboekservers**: kies de gekoppelde pc, en woorden die de telefoon lokaal niet vindt, worden op de pc opgezocht. Geen pakket van 9,5 GB op de telefoon, maar alle op de pc geïnstalleerde woordenboeken zijn beschikbaar.
- **Audiobronnen beheren → Fushi Interconnect**: uitspraken van woorden komen uit de lokale uitspraakbibliotheek van de pc.

**Kaarten gaan naar de pc**

- Zet op de telefoon onder **Fushi Interconnect → Delegeren naar het gekoppelde apparaat** **Kaarten naar gekoppeld apparaat sturen** aan (dezelfde schakelaar staat ook in de instellingen voor het maken van kaarten) en zet “Opslaan in” op de [Fushi-herhaling](/faq/srs.nl) van de pc (of het Anki van de pc als je Anki gebruikt): kaarten die je op de telefoon maakt, lopen via de pc en gebruiken de deck- en veldinstellingen van de pc. AnkiDroid / AnkiMobile is niet nodig op de telefoon; als de pc offline is, wachten de kaarten in de wachtrij op de telefoon.
- De manga-OCR-engine kan ook worden overgedragen aan de **gekoppelde host**, zodat de telefoon helemaal geen model downloadt.

**Laat de pc het werk doen**

- Zet “Downloaden op” / “Downloaden op apparaat” van een download op de pc en anime, boeken enzovoort worden daar gedownload; ook [AI-download](/faq/ai-download.nl) kan aan de pc worden overgedragen.
- Galgames op de pc kunnen [naar een Android-telefoon worden gestreamd](/faq/galgame.nl) om te spelen en woorden op te zoeken.

**Voortgang en statistieken synchroniseren automatisch**

- Lees- / kijkpositie, lees- en kijktijd, aantallen opzoekingen en gemaakte kaarten, en favoriete woorden en zinnen worden **in beide richtingen samengevoegd** (“Automatisch synchroniseren” op de pagina Fushi Interconnect doet het samenvoegen; “Statistieken delen” en “Favorieten delen” onder “Delen met gekoppelde apparaten” staan standaard aan).
- Sinds 3.4.0 synchroniseert manga die in hoofdstukken is opgesplitst (zoals gedownload van online bronnen) de voortgang per hoofdstuk, en pdf-boeken synchroniseren mee met hun leesvoortgang; items van online bronnen en gestreamde boeken synchroniseren ook tussen apparaten.
- Als je de Fushi-herhaling gebruikt, toont het herhalingsstartscherm de deckbomen van je gekoppelde apparaten; de herhalingsbibliotheek reist mee met de synchronisatie, en na de upgrade naar protocol 4 moeten alle apparaten en de server op 3.4 zitten om te blijven synchroniseren — zie [Kan ik herhalen zonder Anki?](/faq/srs.nl).
- Je **muziekbibliotheek** kan ook via interconnect met je andere apparaten worden gedeeld, zodat een ander apparaat de nummers van de host kan afspelen.

**Van telefoon naar pc**

- **Uploaden naar interconnectpeer** heeft vier schakelaars — upload boek- / manga- / luisterboek- / videobestanden — **standaard allemaal uit**: vink aan wat je van de telefoon naar de pc wilt sturen; de rijen voor woordenboeken, lokale audiodatabases en lettertypen in dezelfde groep worden met de hand geüpload of gedownload.
- **Interconnect als back-upbackend gebruiken**: richt het cloudback-upkanaal op de pc in plaats van op een clouddrive.

## De pc kan ook client zijn

Rollen liggen niet vast: desktop als host, laptop als client, en de laptop streamt de anime van de desktop en gebruikt de woordenboeken ervan op dezelfde manier. De enige regel is dat een apparaat niet tegelijk host kan zijn en verbinding kan maken met een andere host — zet de hostservice uit voordat je van rol wisselt.

## Geen pc die altijd aanstaat? Gebruik de headless server

Op een NAS / thuisserver / VPS kun je [fushi_server](/faq/server.nl) draaien: een Fushi-host zonder GUI, met een WebUI; telefoons en pc's maken er allemaal als client verbinding mee. Koppelen gaat hetzelfde (Instellingen → Fushi Interconnect → Koppelen en apparaten → voeg `<host>:38765` handmatig toe; de pincode staat in de terminal en op de WebUI-pagina “Koppelen”), en hij kan manga-OCR voor hele delen, ondertiteltranscriptie, anime-downloads en -abonnementen, roman- / manga- / luisterboekdownloads en AI-download overnemen en een luisterboekbibliotheek hosten.

## Veelvoorkomende situaties

- **LAN-apparaten blijft “Geen apparaten gevonden” zeggen**: controleer of het dezelfde wifi is en of de hostservice van de pc echt “Actief” zegt; AP-isolatie / gastnetwerken blokkeren het opsporen — voer het adres handmatig in.
- **Handmatig adres maakt geen verbinding**: blokkeert de firewall van de pc poort 38765? Komen `https://` / `http://` overeen met de TLS-schakelaar van de host?
- **TLS-schakelaar van de host omgezet**: gekoppelde apparaten moeten opnieuw koppelen (de hostpagina meldt dat).
- **Externe video laadt niet**: is de peer online? Een pc in slaapstand betekent een gestopte host. Geen verbinding als je onderweg bent? Controleer of bij de host een openbaar adres is ingevoerd of de P2P-tunnel aan staat.
- **Een apparaat verwijderen**: op de host **Hostservice → Gekoppelde apparaten → Verwijderen**; op de client verwijder je het onder “Toegevoegde peers”.
- **“Opnieuw koppelen”**: elk apparaat in de peerlijst heeft deze knop; als het token ooit stukgaat, start één tik het koppelen opnieuw.
