---
title: "Che cos'è il pacchetto consigliato di Fushi? Devo installarlo?"
description: "Il pacchetto consigliato pesa circa 9,5 GB di risorse per il giapponese: dizionari di vocabolario, di accento tonale e di frequenza, più librerie audio locali di pronuncia giapponese / inglese. Consigliato a chi studia giapponese: tocca «Scarica e importa» nel passaggio «Pacchetto consigliato» della procedura guidata iniziale (si scarica in background e si può riprendere). Per le altre lingue, saltalo e importa i tuoi dizionari."
category: "Installazione e configurazione"
order: 40
date: 2026-11-30
lang: it
---

Il pacchetto consigliato pesa circa 9,5 GB e contiene **dizionari giapponesi di vocabolario, accento tonale e frequenza**, più **librerie audio locali di pronuncia giapponese / inglese**. Se studi giapponese, installalo: definizioni, segni dell'accento tonale, badge di frequenza e audio delle parole funzionano subito nel popup di ricerca, e non devi scegliere i dizionari uno per uno. Cosa contiene e cosa puoi aggiungere tu è spiegato in [Come importo i dizionari?](/faq/dictionaries.it).

Se non studi giapponese, puoi saltarlo: le lingue che puoi consultare dipendono dai dizionari che importi, vedi [È solo per il giapponese?](/faq/languages.it).

## Come installarlo

Il modo più semplice: nel passaggio «Pacchetto consigliato» della procedura guidata iniziale, tocca **Scarica e importa**. Scarica da più fonti contemporaneamente in background e importa in automatico al termine; puoi annullare in qualsiasi momento e riprendere più tardi. Poiché va in background, puoi proseguire o chiudere la procedura guidata, poi controllare l'avanzamento, annullare o importare dalla riga «Pacchetto consigliato» in **Impostazioni → Generale → Prestazioni e primi passi**.

Hai già il file del pacchetto (per esempio scaricato su un computer e copiato)? Tocca **Scegli un file pacchetto** nello stesso passaggio. Il pacchetto segue il flusso di importazione dei backup, quindi compare una finestra di conferma con **«Unisci alla libreria corrente»** già selezionato: aggiunge solo i dizionari e le librerie di pronuncia, senza toccare libri, progressi e impostazioni. Non passare a «Sovrascrivi l'intera libreria», che sostituisce tutta la libreria con il pacchetto.

Poco spazio sul telefono? Puoi installare il pacchetto solo sul computer e far usare al telefono i dizionari e l'audio di quel computer tramite l'[interconnessione di Fushi](/faq/interconnect.it).

## Download lento o che non riesce

La sezione del pacchetto consigliato nella [pagina di download](/it/download) offre tre modi:

- **Scaricare il pacchetto completo dal browser** (Chrome / Edge su desktop): chiede dove salvare, poi scarica le 39 parti in ordine e verifica lo SHA-256 di ciascuna. Tieni aperta la pagina: il download web non può riprendere.
- **File a parti su GitHub**: passali a IDM / aria2 o simili, poi uniscili in ordine in un unico file (`copy /b` su Windows, `cat` su macOS / Linux; la pagina di download mostra il comando completo).
- **Pacchetto completo su Google Drive**.

Poi torna nell'app, importa con «Scegli un file pacchetto» e lascia selezionato «Unisci alla libreria corrente» nella finestra.
