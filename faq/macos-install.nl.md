---
title: "Hoe installeer ik Fushi op macOS? Werkt het op Intel-Macs?"
description: "Fushi voor macOS ondersteunt alleen Apple Silicon (M-serie) en vereist macOS 13.4 of nieuwer; Intel-Macs worden niet meer ondersteund. Pak de download uit, sleep hem naar Programma's en klik, als Gatekeeper de eerste start blokkeert, op 'Open toch' in Privacy en beveiliging. Daarna werkt hij zichzelf bij, en anime kijken, lezen, woorden opzoeken, kaarten maken en herhalen werken net als op andere platforms."
category: "Installatie & instellingen"
order: 41.3
date: 2026-11-30
lang: nl
---

Controleer eerst je chip: Fushi voor macOS **ondersteunt alleen Apple Silicon** (M1 / M2 / M3 / M4 en andere chips uit de M-serie) — **Intel-Macs worden niet meer ondersteund**. Je hebt **macOS 13.4 of nieuwer** nodig.

Weet je niet welke Mac je hebt? Open het Apple-menu linksboven → 'Over deze Mac'. Staat bij 'Chip' Apple M…, dan is het Apple Silicon; staat er 'Processor Intel …', dan is het een Intel-Mac.

## Kan ik het nog op een Intel-Mac installeren?

Sinds oktober 2026 worden de macOS-app zelf en alle meegeleverde native onderdelen (interconnect-P2P, de ingebouwde BitTorrent-engine, Anki-synchronisatie, de afgeslankte ffmpeg, de Mihon-extensieruntime enzovoort) uitsluitend voor arm64 gebouwd, en de release-pipeline heeft een controle die ervoor zorgt dat er geen andere architectuur in de app sluipt. Eerdere releases waren universele pakketten met zowel Intel- als Apple-Silicon-code; die lijn is gestopt. Nieuwe versies openen niet op een Intel-Mac, en de buildscripts stoppen op een Intel-host met een foutmelding, dus zelf bouwen werkt ook niet.

Het alternatief voor Intel-Mac-gebruikers is een ander apparaat je hoofdapparaat te maken: telefoons en tablets ([Android](/faq/android-install.nl) of [iOS](/faq/ios-limits.nl)) werken allebei. Houd een grote bibliotheek op een Windows-pc of in de [Fushi-server](/faq/server.nl) op een NAS, en gebruik [Fushi Interconnect](/faq/interconnect.nl) om vanaf je telefoon of tablet te bladeren, te streamen en de voortgang te synchroniseren. Let op: de browserextensie van Fushi werkt samen met de desktop-app van Fushi die op dezelfde computer draait (opzoeken gebruikt de woordenboeken van de app), dus ook die helpt niet op een Intel-Mac; zie [Hoe zoek ik woorden op in de browser?](/faq/browser-lookup.nl)

## Installatiestappen

1. Kies op de [downloadpagina](/nl/download) 'Stabiel' of 'Debug' (zie [Stabiele, bèta- en debugbuilds](/faq/channels.nl)) en klik op 'Downloaden' in de macOS-rij. Die rij zegt 'Alleen Apple Silicon (M-serie)'; je krijgt een `.zip`, waarvan de SHA-256 wordt gecontroleerd zodra de download klaar is.
2. Dubbelklik op de zip om `fushi.app` uit te pakken. **Sleep de app naar de map Programma's** voordat je hem opent, in plaats van hem vanuit Downloads te starten — updates in de app vervangen de app waar hij ook staat, en Programma's is daarvoor de eenvoudigste plek.
3. Bij de eerste start opent de introductiewizard: kies taal en thema, kies functies, installeer het aanbevolen pakket en kies 'Hoe je herhaalt'. De standaardkeuze is **Fushi-herhaling**: er hoeft verder niets geïnstalleerd te worden en de kaarten die je maakt gaan direct de herhaling in; zie [Kan ik herhalen zonder Anki?](/faq/srs.nl)
   - **Als je liever Anki blijft gebruiken**: klik in die stap op 'Toch Anki gebruiken…', en de volgende stap verbindt Anki en kiest een stapel en notitietype (op een Mac betekent dat Anki desktop + de AnkiConnect-add-on; zie [Hoe verbind ik Anki?](/faq/anki.nl)).

Nieuwere versies op GitHub Releases hebben naast de zip ook een `.dmg` met dezelfde naam: open hem en sleep fushi.app naar het Programma's-pictogram ernaast. Het installeert dezelfde app.

## 'Apple kan niet verifiëren…' bij de eerste start — wat nu?

De macOS-build is nog niet door Apple genotariseerd (hij is ad hoc ondertekend), dus Gatekeeper blokkeert de eerste start met 'Apple kan niet controleren of fushi.app vrij is van malware die je Mac kan beschadigen of je privacy in gevaar kan brengen'. Het pakket is niet kapot; je moet het gewoon één keer toestaan, op een van deze twee manieren:

1. Sleep fushi.app naar Programma's en dubbelklik er één keer op (het wordt geblokkeerd). Open dan **Systeeminstellingen → Privacy en beveiliging**, scrol omlaag, zoek fushi en klik op 'Open toch', en bevestig.
2. Of voer dit uit in Terminal:

   ```bash
   xattr -dr com.apple.quarantine /Applications/fushi.app
   ```

   Daarna dubbelklik je zoals gewoonlijk.

Je hoeft dit maar één keer te doen; latere updates in de app hebben het niet opnieuw nodig. De dmg bevat een bestand '打开说明 How to open.txt' met dezelfde stappen.

## Welke systeemmachtigingen heeft het nodig?

Fushi vraagt er alleen om wanneer je de functie gebruikt die ze nodig heeft; gebruik je die niet, dan hoef je niets toe te staan:

- **Toegankelijkheid**: opzoeken buiten de app (tekst in een andere app selecteren en op de sneltoets drukken om het op te zoeken) moet de in andere apps geselecteerde tekst kunnen lezen, dus schakel Fushi in onder 'Privacy en beveiliging → Toegankelijkheid'. Zonder dit zoekt de sneltoets alleen de tekst op het klembord op. Zie [globaal opzoeken](/faq/global-lookup.nl) voor het gebruik.
- **Schermopname**: de scherm-OCR van de zwevende bol vereist dat Fushi is toegestaan onder 'Systeeminstellingen → Privacy en beveiliging → Schermopname'.

Deze machtigingen blijven behouden bij updates in de app, dus je hoeft ze na elke update niet opnieuw aan te vinken.

## Updates en overige opmerkingen

- **Updates in de app**: met **Instellingen → Systeem en info → App-updates** kun je het 'Updatekanaal' wisselen, een 'Voorkeursbron voor downloads' kiezen en 'Controleren op updates'. Met 'Updates automatisch installeren' aan wordt een nieuwe versie gedownload, vervangt hij fushi.app in `/Applications` en opent opnieuw; mislukt het vervangen, dan gaat hij terug naar de oude versie, zodat je nooit blijft zitten met een half geïnstalleerde app die niet opent.
- **Upgraden vanaf een oude versie vereist één handmatige stap**: toen de builds alleen voor Apple Silicon werden, veranderde de pakketnaam van `-macos.zip` in `-macos-arm64.zip`. De updater van oude versies herkent alleen de oude naam, dus hij kan 'Je hebt de nieuwste versie' melden. Download in dat geval de nieuwe versie één keer van de downloadpagina en zet hem in Programma's over de oude heen; vanaf dan werken automatische updates normaal.
- **Opslaglocatie van gegevens**: op desktop verplaatst **Instellingen → Opslag → Dataopslaglocatie** boeken, manga, woordenboeken en de database naar een externe schijf of een andere map, en Fushi migreert de in de database opgeslagen paden mee. Het aanbevolen pakket is ongeveer 9,5 GB, dus het is het overwegen waard als de interne schijf van je Mac klein is.
- **Galgame-opname is alleen voor Windows**: op een Mac is de pagina 'Games' een streamingclient — hij kan games starten op een gekoppelde Windows-pc en ze naar je toe streamen; zie [game-streaming](/faq/game-streaming.nl).

Voor andere platforms, zie [Hoe installeer ik Fushi op Windows?](/faq/windows-install.nl) en [Hoe installeer ik de iOS-versie, en waarom ontbreken sommige functies?](/faq/ios-limits.nl); voor alle verschillen tussen platforms, zie [Welke platforms worden ondersteund?](/faq/platforms.nl)
