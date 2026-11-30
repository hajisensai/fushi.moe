---
title: "Fushi può sincronizzare ciò che guardo e leggo con AniList, MangaBaka e Bangumi? Come attivo il tracciamento media e cosa viene caricato?"
description: "Sì. Il «Tracciamento media» è un modulo opzionale aggiunto in Fushi 3.4 ed è disattivato per impostazione predefinita. Attivalo in Impostazioni → Navigazione e Home → Moduli funzionalità, poi accedi a Bangumi, AniList o MangaBaka in Impostazioni → Tracciamento media. Da quel momento, gli episodi che guardi e i capitoli / volumi di manga e romanzi che leggi in Fushi vengono inviati automaticamente alle tue liste su quei siti. Il tuo dispositivo comunica direttamente con i siti, gli accessi sono salvati cifrati sul dispositivo e le opere contrassegnate come private non vengono mai caricate. Tutti e tre i siti funzionano su Windows, macOS, Linux e Android; su iOS è disponibile solo Bangumi."
category: "Installazione e configurazione"
order: 57.95
date: 2026-11-30
lang: it
---

Sì. Se tieni traccia degli anime che guardi e dei libri che leggi su Bangumi, AniList o MangaBaka, il modulo **Tracciamento media** aggiunto nella 3.4 può aggiornare quelle liste al posto tuo. Finisci un episodio, un capitolo o un volume in Fushi e l'avanzamento viene inviato automaticamente alla tua lista su quei siti, così non devi aggiornarla a mano.

È un **modulo opzionale e disattivato per impostazione predefinita**. Finché è disattivato, non viene inviato nulla a nessuno di questi siti.

## Quali siti e cosa viene registrato

| Sito | Cosa può tracciare | Tipi attivi per impostazione predefinita | Accesso |
|---|---|---|---|
| **Bangumi** (bgm.tv) | Anime, manga, romanzi, giochi | Tutti | Token di accesso personale |
| **AniList** | Anime, manga, light novel | Anime | Registra una sola volta il tuo client API di AniList, poi incolla il token dalla pagina di autorizzazione |
| **MangaBaka** | Manga, romanzi | Manga, romanzi | Token di accesso personale |

In «Siti per tipo di media» scegli, per ogni tipo di media, quali siti con accesso effettuato ricevono il tuo avanzamento. Per esempio, gli anime possono andare solo ad AniList mentre i manga vanno sia a Bangumi sia a MangaBaka.

Ciò che viene inviato è **a che punto sei arrivato**: gli episodi per gli anime, i capitoli o i volumi per manga e romanzi, più lo stato nella lista (in corso, completato e così via). Fushi segue sempre alcune regole:

- **L'avanzamento non scende mai**: se un sito mostra già più avanzamento di Fushi, non viene ridotto.
- **Attenzione a «completato»**: una voce viene contrassegnata come completata solo quando l'hai finita in Fushi e il numero totale di episodi o volumi del sito è stato raggiunto. Le voci già contrassegnate come completate o in rivisione sul sito mantengono il loro stato.

## Come attivarlo

1. Vai in **Impostazioni → Navigazione e Home → Moduli funzionalità** e attiva «Tracciamento media».
2. In **Impostazioni → Tracciamento media** (nel gruppo «Connessioni»), accedi:
   - **Bangumi**: segui il link a bgm.tv, crea un token di accesso personale con permesso di scrittura e incollalo.
   - **AniList**: AniList rilascia token solo a client API registrati e Fushi non ne include uno proprio. La prima volta, registra un client su AniList (qualsiasi nome, con URL di reindirizzamento `https://anilist.co/api/v2/oauth/pin`) e inserisci il suo ID client in Fushi. Fushi aprirà poi la pagina di autorizzazione di AniList; approvala e incolla il token mostrato dalla pagina. L'ID client viene ricordato, quindi per accedere di nuovo in seguito basta un nuovo token.
   - **MangaBaka**: accedi a mangabaka.org, apri Settings › API and apps, crea un token di accesso personale (inizia con `mb-` e viene mostrato una sola volta) e incollalo.
3. Poi guarda e leggi come al solito.

Bangumi è «Integrato in Fushi: puoi disattivarlo, ma non rimuoverlo». AniList e MangaBaka sono «Incluso con Fushi: puoi disattivarlo o rimuoverlo», quindi puoi «Rimuovere» quelli che non vuoi e «Riaggiungere» più tardi se cambi idea. Dopo l'installazione ma prima dell'accesso mostrano «Non in uso finché non accedi» e nel frattempo non viene inviato nulla.

## Associare le tue opere alle voci dei siti

Prima di poter inviare qualcosa, Fushi deve sapere quale voce del sito corrisponde all'anime che stai guardando o al libro che stai leggendo.

- **Collegamenti automatici**: quando un'opera è stata [recuperata](/faq/scraping.it) e ha un ID di database anime, oppure il suo titolo è abbastanza chiaro, Fushi la collega mentre guardi o leggi e mostra un avviso che puoi «Rivedere» o annullare. Non viene inviato nulla finché l'avviso non si chiude. Quando colleghi a mano, un clic su un risultato di ricerca crea il collegamento e, anche qui, non viene inviato nulla finché puoi ancora annullare.
- **Le opere senza corrispondenza** compaiono in «Necessita attenzione» in **Impostazioni → Tracciamento media → «Pagina di tracciamento»**, ciascuna con il motivo («Nessuna informazione recuperata da cui cercare corrispondenze», «Diverse corrispondenze possibili», «Ultimo invio non riuscito» e così via). Aprine una per cercare per titolo, ID o link e collegarla a mano.
- **Libri e manga**: il menu della scheda del libro ha «Traccia», che mostra o cambia la voce a cui è collegato un volume e a quale numero di volume corrisponde. La pagina di una serie manga contiene il collegamento per l'intera serie, così vengono conteggiati anche i volumi aggiunti in seguito.
- **Raccolte con più stagioni**: i siti di tracciamento elencano ogni stagione come voce separata, quindi dividi prima la raccolta per stagione nella sua pagina e collega ogni stagione.

Per escludere un'opera, usa «Non tracciare» (o «Non tracciare la serie»). Passa in «Ignorati» e non verrà più inviata né collegata automaticamente.

La pagina di tracciamento ha quattro schede: **Necessita attenzione**, **Collegati**, **Attività** (gli ultimi 500 aggiornamenti inviati, dal più recente) e **Ignorati**. Gli aggiornamenti non riusciti restano in coda e vengono reinviati quando la connessione torna o quando accedi di nuovo. Puoi anche premere «Sincronizza ora».

## Privacy: dove vanno i dati

- **Solo ai siti a cui accedi**: il tuo dispositivo invia le richieste direttamente alle API di Bangumi / AniList / MangaBaka e nulla passa da un server di Fushi (Fushi non ha un server proprio). I plugin di AniList e MangaBaka vengono eseguiti in una sandbox sul tuo dispositivo e possono raggiungere solo i domini dei siti che dichiarano, elencati al momento dell'installazione.
- **Gli accessi restano sul tuo dispositivo**, salvati cifrati, e vengono cancellati quando rimuovi il plugin o esci.
- **Vengono inviati solo avanzamento e stato**: quale voce, a quale episodio / capitolo / volume sei arrivato e lo stato nella lista. Le tue note, ricerche e schede non vengono mai inviate.
- **Le opere private non vengono mai caricate**: l'avanzamento delle opere che imposti come **Privato** in «Privacy» dell'opera o della raccolta non viene inviato a questi siti, e quelle opere non vengono usate per cercare corrispondenze.
- **Puoi fermarti quando vuoi**: con il modulo «Tracciamento media» disattivato, non viene registrato né inviato nulla. I tuoi collegamenti, gli aggiornamenti in coda e gli accessi vengono conservati, quindi riattivandolo riprendi da dove avevi lasciato. Quando scolleghi un'opera o rimuovi un plugin, **l'avanzamento già inviato resta sul sito**; eliminalo tu stesso lì se vuoi che sparisca.

Per sapere cos'altro Fushi conserva sul tuo dispositivo e se qualcosa viene caricato, vedi [dove sono archiviati i miei dati?](/faq/data.it).

## Differenze tra piattaforme

- **Windows, macOS, Linux, Android**: tutti e tre i siti funzionano e «Installa da file» aggiunge plugin di tracciamento di terze parti per altri siti (installa solo plugin di persone di cui ti fidi).
- **iOS**: le regole dell'App Store non consentono di eseguire plugin, quindi lì è disponibile solo Bangumi integrato (inserisci il token di accesso e premi «Connetti e verifica»). Su iOS non ci sono AniList, MangaBaka né l'installazione di plugin; per il motivo vedi [i limiti di iOS](/faq/ios-limits.it).
