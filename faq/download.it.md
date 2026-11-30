---
title: "Il download di Fushi è lento, continua a fallire o la pagina di download non si apre: che fare?"
description: "La pagina di download di Fushi sceglie automaticamente una fonte funzionante tra il mirror Cloudflare e GitHub, e \"Scarica\" recupera il file in parti parallele e ne verifica lo SHA-256. Ancora lento? Usa il link \"GitHub diretto\" con IDM / aria2, oppure scarica direttamente da GitHub Releases. Dopo l'installazione, gli aggiornamenti nell'app ti permettono di scegliere una \"Fonte di download preferita\"."
category: "Risoluzione dei problemi"
order: 310
date: 2026-11-30
lang: it
---

Prova prima ciò che la [pagina di download](/it/download) offre già, poi cambia fonte:

1. **La pagina sceglie la fonte per te**: al caricamento verifica il mirror Cloudflare e GitHub e usa quello che risponde (puoi anche scegliere tu «Mirror Cloudflare» o «GitHub diretto»).
2. **«Scarica» recupera il file in parti parallele**: il browser divide il file in porzioni, le scarica contemporaneamente, le riunisce e controlla lo SHA-256 del manifest della release: «SHA-256 verificato» significa che il file è completo. I browser che non ne sono capaci ripiegano su un download normale.
3. **Ancora lento o si interrompe**: usa il link «GitHub diretto» accanto al pulsante e passalo a un download manager multi-thread come IDM o aria2.
4. **La pagina di download non si apre affatto**: vai direttamente su [GitHub Releases](https://github.com/hajisensai/Fushi/releases) e scegli il file per la tua piattaforma (i nomi dei file sono elencati negli articoli [Android](/faq/android-install.it), [Windows](/faq/windows-install.it), [macOS](/faq/macos-install.it) e [Linux](/faq/linux.it)). Per iOS non c'è alcun file da scaricare: si installa tramite TestFlight, vedi [Come installo la versione iOS?](/faq/ios-limits.it).

Una volta installato Fushi, la pagina di download non ti serve più: Fushi controlla da solo gli aggiornamenti e in **Impostazioni → Sistema e informazioni → Aggiornamenti dell'app** la «Fonte di download preferita» può essere «Automatica (consigliata)», «Mirror Cloudflare» o «GitHub diretto»; se quella fonte non è disponibile, passa automaticamente alle altre.

Il pacchetto consigliato da 9,5 GB ha link separati per le parti e per il download completo, vedi [Che cos'è il pacchetto consigliato?](/faq/pack.it).
