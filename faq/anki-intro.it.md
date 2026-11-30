---
title: "Che cos'è Anki? Quale installare? Come è fatta una scheda e come si ripassa?"
description: "Per impostazione predefinita Fushi usa il suo ripasso integrato, il ripasso Fushi; Anki è l'alternativa. Anki è un software gratuito di ripetizione spaziata (SRS): se lo scegli, Fushi trasforma le parole che cerchi in schede e Anki pianifica i ripassi in base alla tua curva dell'oblio. Su desktop installa la versione ufficiale da apps.ankiweb.net (i download obsoleti di terze parti bloccano l'importazione), AnkiDroid su Android, AnkiMobile a pagamento su iOS. Include cosa mostrano fronte e retro della scheda Lapis e la routine di ripasso quotidiana."
category: "Ripasso e creazione di schede"
order: 56.7
date: 2026-11-30
lang: it
---

## Che cos'è Anki

**Anki** (dal giapponese 暗記, «memorizzazione») è un software gratuito di **ripetizione spaziata** (SRS): trasformi ciò che vuoi ricordare in schede e lui ti mostra ogni scheda poco prima che tu la dimentichi: quelle che conosci bene compaiono sempre più di rado, quelle che sbagli continuamente tornano spesso. Massima memorizzazione con il minimo tempo di ripasso: la ripetizione spaziata è l'unico pezzo di «studio attivo» di cui l'apprendimento per immersione non può fare a meno, ed è ciò che fa il ripasso Fushi (o Anki).

Il rapporto con Fushi: quando usi Anki, **Fushi crea le schede e Anki le ripassa.** Mentre guardi o leggi, una parola che cerchi diventa, con un tocco sul più, una scheda con frase, audio e screenshot, inviata ad Anki; ogni giorno apri Anki e svolgi ciò che è in scadenza.

**L'impostazione predefinita di Fushi non è Anki ma il suo ripasso integrato, il ripasso Fushi**: dalla 3.4 è incluso in Fushi su tutte e cinque le piattaforme (la scheda «Ripasso»), e con «Destinazione del mining» impostata su «Ripasso Fushi» non ti serve Anki; vedi [Posso ripassare senza Anki?](/faq/srs.it). Anki è l'alternativa, e questo articolo è per chi la sceglie: se sei abituato ad Anki, vuoi AnkiWeb e i mazzi condivisi, o semplicemente vuoi ripassare in AnkiDroid / AnkiMobile / Anki desktop, installalo come indicato sotto.

## Quale installare

| Dispositivo | Cosa installare | Note |
|---|---|---|
| Windows / macOS / Linux | **Anki desktop** | Dal sito ufficiale [apps.ankiweb.net](https://apps.ankiweb.net/), gratis; poi aggiungi il componente aggiuntivo [AnkiConnect](https://ankiweb.net/shared/info/2055492159), che Fushi usa per inviare le schede |
| Android | **AnkiDroid** | Google Play o [GitHub](https://github.com/ankidroid/Anki-Android/releases), gratis |
| iOS / iPadOS | **AnkiMobile** | App Store, a pagamento con acquisto unico (qualche decina di dollari): è così che il progetto ufficiale finanzia lo sviluppo |

**Scarica solo dal sito ufficiale e dai luoghi sopra indicati.** I risultati dei motori di ricerca portano spesso a mirror di terze parti con versioni **vecchie di anni**; le conseguenze classiche: un mazzo condiviso (`.apkg`) non si importa, il mazzo Lapis creato da Fushi non viene riconosciuto, l'interruttore FSRS non si trova da nessuna parte. Se è successo, disinstalla e reinstalla dal sito ufficiale; i tuoi dati si salvano (sono in `collection.anki2`, che la reinstallazione mantiene; per sicurezza esporta prima un backup con File → Esporta in Anki).

Più dispositivi: crea un account **AnkiWeb** gratuito, accedi su desktop e telefono e sincronizza dopo ogni sessione. Le schede create da Fushi sul PC si potranno così ripassare sul telefono.

Una volta installato, collegalo a Fushi: [Come collego Anki?](/faq/anki.it)

## Com'è fatta una scheda

Il mazzo che Fushi crea con un tocco usa il tipo di nota **Lapis** (uno dei modelli di schede di giapponese più diffusi nella community dell'immersione). Una scheda ha due lati:

**Fronte**: una parola, con sotto, come indizio, la frase da cui l'hai ricavata (il tipo di scheda predefinito di Fushi, «parola + frase»).

```
   気配
 （ふと誰かの気配を感じた。）
```

Il tuo compito: guardare la parola e ricordare lettura e significato; la frase ti ricorda solo dove l'hai incontrata. **Il fronte non ha di proposito né audio né definizione**: quando incontri la parola nei sottotitoli o in un libro, hai anche lì solo la parola e la sua frase. Per un fronte con la sola parola, vedi i tipi di scheda nel [modello Lapis](/faq/lapis-template.it).

**Retro** (dopo aver girato la scheda, dall'alto in basso):

- la parola + furigana + segni dell'**accento tonale** (dove il tono sale e scende);
- **pronuncia**: l'audio della parola, dalla tua libreria di pronunce;
- **la frase**: la battuta o il testo da cui l'hai ricavata, con la parola evidenziata, accanto allo **screenshot** di quel momento e all'**audio** di quella battuta;
- **definizione**: la voce del dizionario scelto nel popup di ricerca o, se non ne hai scelto uno, del primo;
- frequenza e altre informazioni di supporto.

La posizione di frase, immagine e audio sul retro e il modo in cui vengono evidenziati si regolano in **Impostazioni → Creazione schede** di Fushi, sotto «Stile carte Lapis»: non serve toccare il codice del modello di Anki. Lapis supporta anche le «schede frase» (la frase intera sul fronte, da indovinare la parola in grassetto); è un interruttore di campo del modello per più avanti.

## Il ripasso quotidiano

1. Apri Anki e tocca il mazzo creato da Fushi.
2. Ti propone **le schede in scadenza oggi** e **un numero fisso di schede nuove** (20 nuove al giorno per impostazione predefinita, modificabile nelle opzioni del mazzo; 10–20 è un buon intervallo: la costanza vale più della quantità).
3. Per ogni scheda: guarda il fronte e ricorda → gira → premi «Ancora» o «Buono» (quale pulsante e quando: [Come si usa Anki?](/faq/anki-basics.it)).
4. Quando il mazzo segna 0, hai finito: di solito 15–30 minuti. Hai creato troppe schede? Riduci le nuove; l'importante è non smettere.

**Le schede nascono sempre da ciò che guardi e leggi tu stesso.** Non scaricare il «mazzo di vocabolario N1» di qualcun altro come dieta principale: quelle parole arrivano senza il tuo contesto e sono un lavoro lento e noioso; l'unica eccezione è un mazzo di partenza per principianti assoluti come [Kaishi 1.5k](/it/immersion).

## Situazioni comuni

- **Errore di importazione del mazzo / «formato file non supportato»**: un Anki obsoleto da un sito di terze parti; reinstalla l'ultima versione dal sito ufficiale.
- **Fushi dice di non riuscire a raggiungere Anki**: su desktop Anki deve essere in esecuzione con AnkiConnect installato; per i telefoni vedi [collegare Anki](/faq/anki.it).
- **Le schede arrivano vuote / campi spostati**: riassocia i campi in **Impostazioni → Creazione schede** di Fushi, oppure lascia che Fushi ricrei il mazzo Lapis.
- **I ripassi si sono accumulati a centinaia**: riduci le schede nuove, attiva [FSRS](/faq/anki-basics.it) e prosegui normalmente: un arretrato è l'aspetto di un'abitudine spezzata, non un problema del software.
