---
title: "Draait Fushi op Linux? Is er een Linux-pakket?"
description: "Ja: reguliere releases bevatten sinds 3.4.1 de Linux-desktop-app, vooral als officiële Flatpak (x86_64) met WPE WebKit, mpv en de andere afhankelijkheden erin, die zichzelf in de app bijwerkt en op de downloadpagina staat, plus een draagbare tar.gz op GitHub Releases; je kunt de app ook zelf uit de broncode bouwen. Om Fushi op een Linux-server of NAS te draaien, gebruik je de headless fushi_server, die ook officiële Linux-pakketten heeft."
category: "Installatie & instellingen"
order: 41.5
date: 2026-11-30
lang: nl
---

Er zijn twee antwoorden, afhankelijk van wat je bedoelt:

- **De Linux-desktop-app**: er zijn officiële pakketten, vooral een **Flatpak (x86_64)** in de Linux-rij van de [downloadpagina](/nl/download), plus een draagbare **tar.gz** voor distributies zonder Flatpak, die alleen op [GitHub Releases](https://github.com/hajisensai/Fushi/releases) staat. Reguliere releases bevatten hem vanaf 3.4.1, en elke debugbuild levert er een mee. Wil je liever, dan kun je hem nog steeds zelf uit de broncode bouwen (zie hieronder).
- **Linux-servers / NAS**: er is een officieel pakket. De headless server **fushi_server** levert een Linux x64-build die je installeert op een thuisserver, NAS of VPS als mediabibliotheekhost voor Fushi op je telefoons en computers; zie [Wat is de Fushi-server (fushi_server)?](/faq/server.nl)

## Hoe installeer ik de Flatpak?

1. Je hebt Flatpak nodig op het systeem (de meeste distributies leveren het mee of installeren het met één commando; de desktopmodus van de Steam Deck heeft het ingebouwd).
2. Download `fushi-<version>-linux-x86_64.flatpak` van de downloadpagina en voer `flatpak install --user fushi-<version>-linux-x86_64.flatpak` uit. De GNOME-runtime die hij nodig heeft, wordt automatisch van Flathub gehaald.
3. Of sla het bestand over en installeer direct vanuit de Flatpak-repository van Fushi: `flatpak install --user https://hajisensai.github.io/Fushi/app.fushi.reader.flatpakref` (beta- en debugbuilds: `app.fushi.reader.beta.flatpakref` en `app.fushi.reader.debug.flatpakref`).

Open Fushi daarna via je applicatiemenu. Updates: «Controleren op updates» in de app haalt de nieuwe versie op via het Flatpak-portaal en start opnieuw op, of voer gewoon `flatpak update` uit. Het updatekanaal volgt de branch die je hebt geïnstalleerd (`stable` voor reguliere releases, `beta` voor bèta's, `debug` voor debugbuilds); om van kanaal te wisselen, installeer je de andere branch.

De Flatpak bevat al **WPE WebKit** (de WebView achter de lezer, het opzoekvenster en de romanbronnen) en **mpv** (videoweergave), dus die distributiepakketten hoef je niet zelf te installeren.

## Zonder Flatpak: de draagbare tar.gz

`fushi-<version>-linux-x64.tar.gz` op [GitHub Releases](https://github.com/hajisensai/Fushi/releases) (niet op de downloadpagina) is de hele programmamap; pak hem uit en voer daarin `fushi` uit. Er is geen installatieprogramma in de app: als «Controleren op updates» een nieuwe versie vindt, opent het alleen de releasepagina en vervang je de map zelf door het nieuwe pakket. Hij wordt gebouwd op Debian 13 (trixie), dus het doelsysteem heeft minstens die glibc nodig — Debian 13, Ubuntu 25.04, Fedora 42 of nieuwer, of een rollende distributie zoals Arch / SteamOS — en de runtimebibliotheken installeer je zelf, net als bij een build uit de broncode (zie «Overige runtime-afhankelijkheden» en de sectie over WPE WebKit hieronder).

## Hoe verschilt het van de andere desktopversies?

Qua functies is het in wezen hetzelfde als de desktop-apps voor Windows / macOS: EPUB-lightnovels, manga, lokale anime, opzoeken en kaarten maken (Fushi's ingebouwde herhaling, of Anki desktop + AnkiConnect), opzoeken buiten de app en scherm-OCR, Mihon-extensies, interconnect en cloudback-up zijn allemaal aanwezig. **Het vastleggen van galgame-tekst / -spraak werkt alleen op Windows**; op Linux is de pagina «Games» een streamingclient die games kan starten op een gekoppelde Windows-pc en naar je toe kan streamen. Releases worden niet op elke Linux-distributie afzonderlijk getest; als iets alleen op Linux misgaat, zijn feedback en fixes welkom.

## Zelf bouwen uit de broncode: waar zijn de lezer en het opzoekvenster van afhankelijk? (WPE WebKit)

De volgende paragrafen gelden voor een build die **jij zelf uit de broncode compileert**, en ook de tar.gz heeft dezelfde runtimebibliotheken nodig; de Flatpak bevat deze afhankelijkheden al.

Fushi's EPUB-lezer, het opzoekvenster, de LNReader-romanbronnen en vergelijkbare schermen draaien in een WebView. Op Linux is die WebView **WPE WebKit**, en het is een **optionele** runtime-afhankelijkheid:

- **Met WPE geïnstalleerd**: alles werkt. Installeer op Debian / Ubuntu 25.04 en later `libwpewebkit-2.0-1 libwpebackend-fdo-1.0-1`; op Fedora / Arch installeer je `wpewebkit`.
- **Zonder WPE**: de app start nog steeds en alles wat geen WebView nodig heeft, werkt; op de plek van de lezer / het opzoekvenster / de romanbronnen toont hij de reden en een installatietip in plaats van te crashen.
- **Let op bij Ubuntu 24.04**: de officiële repositories hebben WPE **niet**. Bovendien beperkt AppArmor vanaf Ubuntu 24.04 standaard niet-geprivilegieerde user namespaces, en de sandbox van WPE heeft die nodig; als ze beperkt zijn, is de WebView ook niet beschikbaar (Fushi toont de reden). Ook Docker-containers hebben standaard geen user namespaces.

Hetzelfde geldt voor het bouwen: de bibliotheek met de WebView-implementatie wordt alleen gebouwd als de bouwmachine de WPE-ontwikkelpakketten heeft; zonder die pakketten krijg je nog steeds een build die start, maar zonder WebView.

## Overige runtime-afhankelijkheden (builds uit de broncode)

De machine waarop een zelf gecompileerde build draait, heeft deze distributiepakketten nodig:

- **GTK 3**, **libmpv2** (videoweergave), **libkeybinder-3.0** (globale sneltoetsen);
- **ffmpeg / ffprobe** in het PATH (de Linux-build bundelt de afgeslankte ffmpeg niet, maar gebruikt die van het systeem);
- **parecord** (opnemen; geleverd door PulseAudio of PipeWire-pulse);
- optioneel: **Open JTalk** (laatste redmiddel voor woordaudio op kaarten, kan kanji voorlezen; op Debian / Ubuntu: `open-jtalk open-jtalk-mecab-naist-jdic hts-voice-nitech-jp-atr503-m001`) of **espeak-ng** (alleen kana).

De bibliotheek van de ingebouwde BitTorrent-engine wordt alleen gebundeld als ze aanwezig is: als je build haar niet bevat, vallen downloads terug op een externe qBittorrent; zie [Wat is BitTorrent?](/faq/bittorrent.nl)

## Hoe bouw ik het uit de broncode?

De volledige stappen staan in de [Building-sectie van de GitHub-repository](https://github.com/hajisensai/Fushi#building); Linux-specifieke zaken (afhankelijkhedenlijst, pakketnotities, verifiëren in Docker) staan in `docs/agent/build.md` van de repository, sectie «Linux 桌面（源码构建）» (Linux-desktop, build uit de broncode). Grofweg:

1. Installeer **Flutter 3.50.0** (de repository is aan deze versie vastgezet; met 3.44 en eerder lukt het bouwen niet).
2. Installeer de bouwafhankelijkheden. Op Debian trixie bijvoorbeeld: `clang cmake ninja-build make pkg-config g++` (g++ 14 of nieuwer), `libgtk-3-dev liblzma-dev libmpv-dev libsecret-1-dev libkeybinder-3.0-dev`; voor de WebView voeg je `libwpewebkit-2.0-dev libwpebackend-fdo-1.0-dev libwpe-1.0-dev libepoxy-dev libwayland-dev` toe.
3. Voer `bash tool/bootstrap.sh` uit in de hoofdmap van de repository (haalt afhankelijkheden op en past patches in één keer toe), en voer daarna in `fushi/` `flutter build linux --release` uit.
4. Het resultaat staat in `build/linux/x64/release/bundle/`. Kopieer de hele bundlemap om het uit te voeren, niet alleen het uitvoerbare bestand.

De repository bevat geen `.desktop`-bestand, dus voor bestandskoppelingen en `fushi://`-links moet je er zelf een schrijven en registreren. Fushi is binnen een sessie single-instance: opnieuw starten geeft het te openen bestand door aan het venster dat al draait.

## Mijn build start niet op een andere machine, wat nu?

Als hij op de bouwmachine prima draait maar op een andere niet, ontbreekt er bijna altijd een runtimebibliotheek. Controleer in deze volgorde:

1. Voer in de bundlemap op de doelmachine `ldd ./fushi | grep "not found"` uit; wat daar staat, ontbreekt. Normaal gesproken zouden alleen de distributiepakketten uit «Overige runtime-afhankelijkheden» hierboven moeten ontbreken: installeer ze.
2. Voer `find lib -xtype l` uit om zeker te weten dat er onder `lib/` geen kapotte links zijn die naar de bouwmachine terugwijzen. Behoud bij het kopiëren de hele mapstructuur van de bundle: Fushi's woordenboekengine, BitTorrent-engine, pdfium en andere native bibliotheken worden via een absoluut pad geladen uit de `lib/` naast het uitvoerbare bestand.
3. Let op dat controles op de bouwmachine altijd groen zijn: plugins leggen bij het bouwen zoekpaden voor bibliotheken vast die terugwijzen naar de buildmap. Om zeker te weten dat een pakket echt verspreid kan worden, controleer je het op een schone machine of in een container.
4. Als hij start maar de lezer of het opzoekvenster leeg is, lees dan de reden die op die plek staat: meestal is WPE niet geïnstalleerd, of het systeem verbiedt niet-geprivilegieerde user namespaces (zie hierboven).

Als je het voor de community verpakt (bijvoorbeeld in een distributierepository), declareer deze runtime-afhankelijkheden dan in het pakket en voeg een `.desktop`-bestand toe, zodat gebruikers het direct na installatie via het menu kunnen openen.

## Wil je het alleen op een Linux-server? Gebruik fushi_server

Als je Linux-machine een NAS of server in een hoekje is en je de desktop-app niet nodig hebt, gebruik dan direct **fushi_server**:

- Download `fushi_server-…-linux-x64.tar.gz` van [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases) (reguliere, beta- en debugkanalen worden allemaal automatisch samen met de app uitgebracht) en pak het uit; er is ook een officiële Docker-image; de ingebouwde BitTorrent-engine en de onnxruntime voor OCR / ondertitelherkenning zijn gebundeld;
- hij heeft glibc 2.35 of nieuwer nodig (Debian 12 / Ubuntu 22.04 en later), en ffmpeg / ffprobe in het PATH of hun paden in de configuratie;
- hij heeft een WebUI en kan je video-, boeken- en mangamappen scannen tot een bibliotheek, hele mangadelen met OCR verwerken, ondertitels herkennen en namens jou downloaden; Fushi op je telefoons en computers koppelt ermee via [Fushi Interconnect](/faq/interconnect.nl) en bladert en streamt er rechtstreeks uit.

Voor de installatiestappen, zie [Wat is de Fushi-server (fushi_server)?](/faq/server.nl) Voor andere platforms, zie [Welke platforms worden ondersteund?](/faq/platforms.nl) en [Hoe installeer ik Fushi op Windows?](/faq/windows-install.nl)
