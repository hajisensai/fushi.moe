---
title: "Wat zijn Jellyfin, Emby en Plex, en wat hebben ze met Fushi te maken?"
description: "Jellyfin, Emby en Plex zijn 'mediaservers': geïnstalleerd op een NAS of een pc die altijd aan staat, ordenen ze de video's op je schijven tot een bibliotheek met posters die telefoons, tv's en andere computers kunnen streamen. Fushi werkt als client voor alle drie (ondertitels blijven aanraakbaar voor opzoeken en kaarten, de voortgang wordt met de server gesynchroniseerd) en verbindt ook met SFTP / WebDAV / AList, Kavita, Audiobookshelf en OPDS, of met een andere Fushi via koppeling."
category: "Ondertitels & videobasis"
order: 250
date: 2026-11-30
lang: nl
---

## Wat een mediaserver is

Als je genoeg anime hebt verzameld, loop je tegen een probleem aan: de bestanden staan op de studie-pc (of een NAS), en je wilt kijken op de tv in de woonkamer, de telefoon in bed of de laptop op het werk, zonder ze elke keer rond te kopiëren.

Een **mediaserver** lost dat op: een programma dat draait op de machine met de bestanden en drie dingen doet:

1. Het **scant** je videomappen, herkent series aan de bestandsnamen, [haalt](/faq/scraping.nl) posters, samenvattingen en afleveringslijsten van het web en ordent alles in een muur van covers;
2. Het **serveert** dat: andere apparaten maken verbinding via het netwerk, bladeren door de muur, tikken op een serie en die wordt afgespeeld, zonder kopiëren, gestreamd tijdens het afspelen;
3. Het **onthoudt de voortgang per apparaat**: een halve aflevering op de telefoon, op de tv ga je verder.

De machine waarop de server draait is de **serverkant**; de apparaten die verbinden zijn **clients**: de eigen apps van het project, een webpagina, een tv-box of Fushi.

## De drie namen

| | Jellyfin | Emby | Plex |
|---|---|---|---|
| Prijs | Helemaal gratis, open source | Basis gratis, premiumfuncties vereisen Emby Premiere | Basis gratis, veel functies vereisen Plex Pass |
| Accounts | Alleen lokale accounts, maakt nooit contact met buiten | Lokale accounts + optioneel Emby Connect | Plex-account vereist, inloggen loopt via de servers van Plex |
| Clientdekking | Alle grote platforms, veel clients van derden | Alle grote platforms | Het breedst, beste tv- / settopboxondersteuning |
| Anime / fansub-releases | Via plug-ins (AniDB / AniList) en scrapers van de community | Heeft anime-plug-ins | Niet vriendelijk voor fansub-bestandsnamen |
| Standaardpoort | 8096 | 8096 | 32400 |

**Jellyfin** splitste zich in 2018 af van de open-sourcecode van Emby, waarna Emby closed source werd. Hun API's zijn tot op de dag van vandaag grotendeels compatibel, en daarom ondersteunen veel clients (Fushi inbegrepen) beide met één codebase. **Plex** is een aparte lijn: commerciëler en minder onderhoud, maar accounts en sommige functies hangen af van de eigen diensten van Plex en de API verschilt.

Om anime te kijken en Japans te leren is **Jellyfin** meestal de beste keuze: gratis, geen account, goede afhandeling van ondertitelsporen en externe ondertitels, en veel plug-ins voor het scrapen van anime.

## Termen die je tegenkomt

- **NAS**: netwerkopslag; in feite een kleine, altijd aanstaande computer vol schijven (Synology, QNAP, zelfbouw). De gebruikelijke plek voor een mediaserver.
- **Direct play vs. transcoderen**: als de client het bestand kan decoderen, streamt de server het ongewijzigd (direct play) met vrijwel geen CPU-belasting; kan de client dat niet (een tv zonder HEVC 10-bit), dan codeert de server het in realtime om naar iets wat wel werkt, wat zwaar is voor CPU / GPU. Fushi gebruikt libmpv, decodeert alles en speelt normaal gesproken direct af vanaf Jellyfin / Emby / Plex.
- **Scraper / metadata**: het onderdeel dat series herkent en posters ophaalt, zie [wat scrapen is](/faq/scraping.nl).
- **SMB / WebDAV / SFTP**: geen mediaservers maar protocollen voor **netwerkbestandsdeling**: ze delen een map zonder posterwand of voortgang, maar zijn eenvoudig. Servers als Jellyfin lezen hun bestanden vaak zelf van een SMB-share. De netwerkbronnen van Fushi ondersteunen **SFTP, WebDAV en AList / OpenList** (video en muziek worden ter plekke gestreamd; boeken en manga ondersteunen ook FTP en worden gedownload en daarna geïmporteerd). SMB-shares kunnen niet rechtstreeks worden toegevoegd.
- **OPDS**: de equivalente standaard voor boeken. Bibliotheekservers als Calibre-Web, Komga en Kavita publiceren hun catalogus via OPDS en lezers maken verbinding om te downloaden.
- **DLNA**: een ouder casting-protocol voor het lokale netwerk dat tv's en luidsprekers ondersteunen; weinig functies, vooral behouden voor compatibiliteit.

## Hoe dit met Fushi samenhangt

Fushi is geen mediaserver; het is een speler plus leermiddel: **woorden in ondertitels aantikken om ze op te zoeken en kaarten te maken** is de kern. Maar het kan video halen uit al het bovenstaande:

- **Jellyfin / Emby / Plex**: log in op je server in Fushi en blader door de mappen in het onderdeel 'Mediaservers' van de videobibliotheek; video's worden bij het aantikken gestreamd, ondertitelsporen blijven aanraakbaar en de kijkvoortgang wordt in beide richtingen met de server gesynchroniseerd. Instellen: [Hoe speel ik anime af van een Jellyfin- / Emby- / Plex-server in Fushi?](/faq/jellyfin-setup.nl) Muziekbibliotheken op de server kunnen ook in de muziekmodule van Fushi worden afgespeeld, zie [muziek](/faq/music.nl).
- **SFTP / WebDAV / AList**: voeg een netwerkbron toe via de importpagina van video, muziek, boeken of manga ('Bron toevoegen › Netwerk'); video en muziek worden ter plekke gestreamd, boeken en manga worden gedownload en geïmporteerd (ze ondersteunen ook FTP).
- **AList / OpenList**: je kunt ook sites toevoegen onder **Instellingen → Onlinediensten → AList / OpenList-sites** om hun bestanden te bekijken en te downloaden op de pagina 'Ontdekken'.
- **Kavita**: voeg het toe onder **Instellingen → Onlinediensten → Kavita-servers** om de manga en boeken van de server online te lezen, te downloaden en de leesvoortgang in beide richtingen te synchroniseren.
- **Audiobookshelf**: een zelf gehoste luisterboekenserver, toegevoegd onder **Instellingen → Onlinediensten → Audiobookshelf-servers**; stream de luisterboeken en podcasts op het tabblad Audiobookshelf van de bibliotheek.
- **OPDS**: voeg Calibre-Web, Komga, Kavita en vergelijkbare servers toe onder **Instellingen → Onlinediensten → OPDS-catalogi**, en blader en download dan boeken en manga op de pagina 'Ontdekken'.
- **Fushi-koppeling**: helemaal geen server nodig; de Fushi op je pc wordt met één schakelaar de 'host', en de Fushi op je telefoon maakt er verbinding mee om de anime, boeken en manga van de pc te bekijken en de woordenboeken en Anki te gebruiken; servers waarop de host is ingelogd (Jellyfin, Plex, Kavita enzovoort) kunnen ook met je eigen andere apparaten worden gedeeld, zodat je niet opnieuw hoeft in te loggen. Zie [Fushi-koppeling](/faq/interconnect.nl).

Plex logt anders in dan de andere twee: autoriseer met je Plex-account in de browser, of voer het serveradres en een X-Plex-Token met de hand in; zie [het installatieartikel](/faq/jellyfin-setup.nl).
