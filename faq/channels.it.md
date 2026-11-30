---
title: "Fushi stabile, beta o debug: quale riceve per prima le novità?"
description: "Le versioni stabili sono testate e escono ogni poche settimane: sono la scelta consigliata per l'uso quotidiano. Le build debug vengono prodotte automaticamente dopo ogni merge del codice, quindi nuove funzioni e correzioni arrivano prima lì, ma non sono testate a fondo. La beta è una versione preliminare pubblicata a mano prima di una stabile. La pagina di download offre Stabile e Debug; una volta installata, puoi passare da una all'altra e alla beta in Impostazioni → Sistema e informazioni → Aggiornamenti dell'app → «Canale di aggiornamento»."
category: "Installazione e configurazione"
order: 42
date: 2026-11-30
lang: it
---

Per l'uso quotidiano, installa **Stabile**. Se vuoi le novità appena esistono e non ti dispiace segnalare un bug, installa **Debug**. In cima alla [pagina di download](/it/download) puoi passare da un canale all'altro.

| | Stabile | Beta | Debug |
|---|---|---|---|
| Provenienza | Un gruppo di modifiche testato, pubblicato a mano ogni poche settimane | Una versione preliminare pubblicata a mano prima della prossima stabile | Compilata automaticamente dopo ogni merge, quasi ogni giorno |
| Nuove funzioni | Aspettano la prossima stabile | Un passo avanti rispetto alla stabile | **Arrivano prima qui** |
| Stabilità | Ha superato un giro di test | Quasi definitiva, in periodo di prova | Non testata a fondo; potresti incappare in un bug introdotto ieri |
| Dove trovarla | Pagina di download, «Stabile» | Passa a «Beta» dentro l'app | Pagina di download, «Debug», oppure passa a «Debug» dentro l'app |
| Per chi | Chi vuole solo guardare e leggere in pace | Chi vuole la prossima versione in anticipo senza aggiornare ogni giorno | Chi vuole le novità subito e segnalerà i bug |

I numeri di versione debug contengono `debug` (ad esempio `3.4.2-debug.33327`); quelli beta contengono `beta`.

## Come passare da un canale all'altro

- **Prima dell'installazione**: scegli «Stabile» o «Debug» in cima alla [pagina di download](/it/download), poi scarica il pacchetto per la tua piattaforma. Debug ha un solo pacchetto arm64 su Android, vedi [Come installo Fushi su Android?](/faq/android-install.it); su iOS entrambi i canali passano da TestFlight.
- **Dopo l'installazione**: vai su **Impostazioni → Sistema e informazioni → Aggiornamenti dell'app** e scegli «Stabile», «Beta» o «Debug» in «Canale di aggiornamento»; «Controlla aggiornamenti» cerca poi nuove versioni su quel canale. Il Flatpak per Linux segue il ramo che hai installato: per cambiare canale installa l'altro ramo, vedi [Fushi funziona su Linux?](/faq/linux.it).

Prima di cambiare, esporta un backup in **Impostazioni → Sincronizzazione e backup**. Di solito i dati si conservano, ma una build debug potrebbe aver già aggiornato il formato del database; le build stabili più vecchie non riescono ad aprire un database aggiornato e gli aggiornamenti dentro l'app non ti riportano mai a una versione del genere. Per questo, tornando da Debug a Stabile spesso non riceverai aggiornamenti fino alla prossima versione stabile; su Android non puoi nemmeno installare una versione più vecchia sopra una più recente: per tornare indietro devi fare un backup, disinstallare, installare la versione precedente e importare il backup.

## Consigli per chi usa debug

- Quando le FAQ dicono che una funzione è «solo debug», significa che non è ancora arrivata nella stabile; la prossima versione stabile la includerà automaticamente.
- Hai un problema? Controlla prima di avere l'ultima build: i bug della debug spesso vengono corretti il giorno dopo, quindi aggiorna e riprova.
- Quando segnali un problema, indica la versione (Impostazioni → Sistema e informazioni → Informazioni) e i passaggi per riprodurlo; il modo più semplice è «Segnalazioni» nell'app, vedi [Dove segnalo un bug?](/faq/feedback.it).
- Un backup non fa mai male: esportane uno in Impostazioni → Sincronizzazione e backup, oppure attiva la sincronizzazione cloud / [Fushi Interconnect](/faq/interconnect.it).
