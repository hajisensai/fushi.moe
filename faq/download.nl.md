---
title: "De Fushi-download is traag, mislukt steeds of de downloadpagina opent niet – wat nu?"
description: "De downloadpagina van Fushi kiest automatisch een werkende bron tussen de Cloudflare-mirror en GitHub, en \"Downloaden\" haalt het bestand op in parallelle delen en controleert de SHA-256. Nog steeds traag? Gebruik de link \"Rechtstreeks via GitHub\" met IDM / aria2, of download rechtstreeks van GitHub Releases. Na de installatie kun je bij app-updates een \"Voorkeursbron voor downloads\" kiezen."
category: "Problemen oplossen"
order: 310
date: 2026-11-30
lang: nl
---

Probeer eerst wat de [downloadpagina](/nl/download) al biedt en wissel daarna van bron:

1. **De pagina kiest een bron voor je**: bij het laden test ze de Cloudflare-mirror en GitHub en gebruikt degene die antwoordt (je kunt zelf ook „Cloudflare-mirror” of „Rechtstreeks via GitHub” kiezen).
2. **„Downloaden” haalt het bestand in parallelle delen op**: de browser splitst het bestand in stukken, downloadt ze tegelijk, voegt ze samen en controleert de SHA-256 uit het release-manifest – „SHA-256 geverifieerd” betekent dat het bestand compleet is. Browsers die dit niet kunnen, vallen terug op een gewone download.
3. **Nog steeds traag of valt steeds weg**: gebruik de link „Rechtstreeks via GitHub” naast de knop en geef hem aan een downloadmanager met meerdere threads, zoals IDM of aria2.
4. **De downloadpagina opent helemaal niet**: ga rechtstreeks naar [GitHub Releases](https://github.com/hajisensai/Fushi/releases) en kies het bestand voor jouw platform (de bestandsnamen staan in de artikelen over [Android](/faq/android-install.nl), [Windows](/faq/windows-install.nl), [macOS](/faq/macos-install.nl) en [Linux](/faq/linux.nl)). Voor iOS is er geen bestand om te downloaden – het wordt via TestFlight geïnstalleerd, zie [Hoe installeer ik de iOS-versie?](/faq/ios-limits.nl).

Zodra Fushi is geïnstalleerd, heb je de downloadpagina niet meer nodig: Fushi controleert zelf op updates, en onder **Instellingen → Systeem en info → App-updates** kan de „Voorkeursbron voor downloads” „Automatisch (aanbevolen)”, „Cloudflare-mirror” of „Rechtstreeks via GitHub” zijn; is die bron niet beschikbaar, dan valt Fushi automatisch terug op de andere.

Het aanbevolen pakket van 9,5 GB heeft eigen links voor deelbestanden en voor het volledige pakket, zie [Wat is het aanbevolen pakket?](/faq/pack.nl).
