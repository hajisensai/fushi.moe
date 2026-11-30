---
title: "Fushi stabiel vs. bèta vs. debug: welke krijgt de nieuwste functies?"
description: "Stabiele versies zijn getest en verschijnen om de paar weken: de aanbevolen keuze voor dagelijks gebruik. Debug-builds worden automatisch gemaakt na elke code-merge, dus nieuwe functies en fixes komen daar het eerst, maar ze zijn niet volledig getest. Bèta is een met de hand gepubliceerde voorversie vóór een stabiele release. De downloadpagina biedt Stabiel en Debug; na installatie wissel je tussen alle drie via Instellingen → Systeem en info → App-updates → „Updatekanaal”."
category: "Installatie & instellingen"
order: 42
date: 2026-11-30
lang: nl
---

Installeer voor dagelijks gebruik **Stabiel**. Wil je nieuwe functies zodra ze er zijn en vind je het niet erg een bug te melden, installeer dan **Debug**. Bovenaan de [downloadpagina](/nl/download) wissel je tussen deze twee kanalen.

| | Stabiel | Bèta | Debug |
|---|---|---|---|
| Herkomst | Een geteste reeks wijzigingen, om de paar weken met de hand gepubliceerd | Een met de hand gepubliceerde voorversie vóór de volgende stabiele | Automatisch gebouwd na elke merge, bijna dagelijks |
| Nieuwe functies | Wachten op de volgende stabiele | Eén stap voor op stabiel | **Komen hier als eerste** |
| Stabiliteit | Heeft een testronde doorlopen | Grotendeels definitief, in een proefperiode | Niet volledig getest; je kunt een bug van gisteren tegenkomen |
| Waar te krijgen | Downloadpagina, „Stabiel” | In de app overschakelen naar „Bèta” | Downloadpagina, „Debug”, of in de app overschakelen naar „Debug” |
| Voor wie | Mensen die gewoon rustig willen kijken en lezen | Mensen die de volgende release vroeg willen zonder dagelijks te updaten | Mensen die nieuwe dingen meteen willen en bugs melden |

Debug-versienummers bevatten `debug` (bijvoorbeeld `3.4.2-debug.33327`); bèta-nummers bevatten `beta`.

## Wisselen

- **Vóór de installatie**: kies bovenaan de [downloadpagina](/nl/download) „Stabiel” of „Debug” en download het pakket voor jouw platform. Debug heeft op Android één arm64-pakket, zie [Hoe installeer ik Fushi op Android?](/faq/android-install.nl); op iOS lopen beide kanalen via TestFlight.
- **Na de installatie**: ga naar **Instellingen → Systeem en info → App-updates** en kies onder „Updatekanaal” „Stabiel”, „Bèta” of „Debug”; met „Controleren op updates” zoekt de app daarna naar nieuwe versies in dat kanaal. De Linux-Flatpak volgt de branch die je hebt geïnstalleerd: om van kanaal te wisselen installeer je de andere branch, zie [Draait Fushi op Linux?](/faq/linux.nl).

Exporteer vóór het wisselen een back-up via **Instellingen → Synchronisatie & back-up**. Normaal blijven je gegevens behouden, maar een debug-build kan het databaseformaat al hebben geüpgraded; oudere stabiele builds kunnen een geüpgradede database niet openen, en updates in de app brengen je nooit terug naar zo'n versie. Na het terugstappen van Debug naar Stabiel krijg je daarom vaak pas een update bij de volgende stabiele release; op Android kun je ook geen oudere versie over een nieuwere heen installeren: terug betekent een back-up maken, verwijderen, de oudere versie installeren en de back-up importeren.

## Tips voor debuggebruikers

- Als de FAQ zegt dat een functie „alleen in debug” zit, is ze nog niet in stabiel terechtgekomen; de volgende stabiele release neemt haar automatisch mee.
- Een probleem? Controleer eerst of je de nieuwste build hebt: debug-bugs zijn vaak de volgende dag opgelost, dus update en probeer opnieuw.
- Vermeld bij een melding de versie (Instellingen → Systeem en info → Over) en de stappen om het te reproduceren; het makkelijkst is „Terugkoppeling” in de app, zie [Waar meld ik een bug?](/faq/feedback.nl).
- Een back-up kan nooit kwaad: exporteer er een via Instellingen → Synchronisatie & back-up, of zet cloudsynchronisatie / [Fushi Interconnect](/faq/interconnect.nl) aan.
