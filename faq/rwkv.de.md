---
title: "Was macht die RWKV-Planung besser? Warum kommen Karten immer wieder und die Wiederholungen stauen sich?"
description: "RWKV ist der Standard-Scheduler der Fushi-Wiederholung. Er sagt das Erinnern deutlich besser voraus als FSRS und SM-2 und braucht kein Training von Parametern. Karten, die den ganzen Tag in Schleife laufen, kein Platz für neue Karten, Tausende Wiederholungen direkt nach dem Wechsel: Fast immer ist die Ziel-Behaltensrate zu hoch eingestellt (zum Beispiel die 90 % von Anki übernommen). Dieser Artikel erklärt, warum, und was du ändern solltest."
category: "Wiederholen & Karten erstellen"
order: 55.6
date: 2026-11-30
lang: de
---

Stapel in der [Fushi-Wiederholung](/faq/srs.de) werden standardmäßig von **RWKV** geplant. Dieser Artikel erklärt zuerst, warum wir RWKV allen empfehlen, und beantwortet dann die Fragen, die nach dem Wechsel am häufigsten auftauchen.

## Warum RWKV statt FSRS oder SM-2?

**RWKV folgt deinem Gehirn**: Es lernt aus deinem gesamten Wiederholungsverlauf, wie du dir Dinge merkst und wie du sie vergisst. FSRS und SM-2 berechnen die Abstände dagegen mit einer vorab festgelegten Formel.

Ein Scheduler hat nur eine Aufgabe: **richtig zu erraten, ob du dich gerade jetzt noch an eine Karte erinnerst.** Gelingt das gut, entgeht dir keine Karte, die du brauchst, und Karten, die du schon kannst, werden nicht umsonst wieder geübt. Der öffentliche Benchmark [srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark) vergleicht Algorithmen anhand der Wiederholungsverläufe von zehntausend echten Anki-Nutzern. In der Tabelle mit Wiederholungen am selben Tag (insgesamt 519 Millionen Wiederholungen):

| Algorithmus | Log Loss (niedriger ist besser) | AUC (höher ist besser) |
|---|---|---|
| **RWKV** | **0.2660** | **0.8450** |
| FSRS-7 (auf deine Daten optimiert) | 0.3206 | 0.7475 |
| FSRS-7 (Standardparameter) | 0.3399 | 0.7283 |
| FSRS-6 (auf deine Daten optimiert; das FSRS von Anki, standardmäßig aus und tief in den Stapeloptionen einzuschalten) | 0.3842 | 0.6830 |
| SM-2 (Ankis Standard)¹ | 0.8144 | 0.5605 |

<p class="table-note">¹ Die Tabellen in der README von srs-benchmark führen SM-2 nicht auf. Diese Zeile ist aus den Ergebnissen pro Nutzer im Repository (<code>result/SM2-short-secs.jsonl</code>) berechnet, gewichtet nach Anzahl der Wiederholungen. Die Methode weicht leicht von den Zeilen darüber ab, aber der Abstand ist viel zu groß, um etwas an der Schlussfolgerung zu ändern.</p>

> Solange du FSRS nicht selbst einschaltest, plant Anki weiterhin mit SM-2: einer festen Formel von vor über 30 Jahren, die überhaupt nicht aus deinem Verlauf lernt.

**Es ist nicht einmal knapp.** Von der 6. zur 7. Generation hat FSRS 0,065 AUC gewonnen; RWKV liegt 0,098 vor FSRS-7, das ist anderthalb Mal so viel wie eine ganze FSRS-Generation, und auch beim Log Loss beträgt der Vorsprung fast eine ganze Generation. FSRS justiert Generation für Generation die Parameter einer Formel; RWKV geht einen völlig anderen Weg: Statt pro Karte eine Vergessenskurve anzupassen, liest ein neuronales Netz direkt deinen gesamten Wiederholungsverlauf.

Woher der Abstand kommt:

- **Es liest deinen ganzen Verlauf, nicht nur diese eine Karte.** FSRS speichert pro Karte zwei oder drei Zahlen (Stabilität, Schwierigkeit) und betrachtet nur die Wiederholungen dieser Karte. RWKV ist ein neuronales Netz, das alle deine Wiederholungen der Reihe nach liest und die Karte, ihre Geschwisterkarten aus derselben Notiz, den Stapel und deine jüngste Gesamtverfassung im Blick behält. Eine aktuelle allgemeine Schwäche, ein insgesamt schwieriger Stapel, eine Geschwisterkarte desselben Worts, die du gerade falsch hattest: Alles zählt.
- **Kein Training, ab dem ersten Tag genau.** FSRS braucht genug eigene Wiederholungen, bevor es seine Parameter optimieren kann, und läuft bis dahin mit Standardwerten. Die Gewichte von RWKV wurden mit Tausenden anderer Nutzer trainiert; im obigen Benchmark **hat es die ausgewerteten Nutzer nie gesehen** und ist trotzdem genauer als FSRS, das auf den eigenen Daten dieser Nutzer optimiert wurde.
- **Auch Wiederholungen am selben Tag werden gut vorhergesagt.** Der Vorsprung von RWKV ist in der Tabelle mit Wiederholungen am selben Tag am größten: Wann eine falsch beantwortete Karte zurückkommt, wird aus ihrer Erinnerungsschätzung berechnet, nicht aus festen Lernschritten.
- **Es passt sich an, wie es dir heute geht.** Jede Antwort aktualisiert es, und wie du andere Karten beantwortest, verändert, wann eine Karte zurückkommt; Fälligkeiten stehen nicht im Moment der Antwort fest.
- **Es sieht auch, wie lange du gebraucht hast.** Ein langsames, zögerliches „Gut“ und ein sofortiges „Gut“ sind für RWKV nicht dasselbe.

Der Standard in Fushi ist ein kleineres Modell aus derselben Linie, auf Speichersparen am Smartphone zugeschnitten (laut den Autoren etwa 0,277 Log Loss bei zurückgehaltenen Nutzern, also auf dem Niveau der Tabelle; die Testsätze sind verschieden, die Zahlen daher nicht direkt vergleichbar). Es rechnet auf allen fünf Plattformen bitgenau dasselbe, sodass Geräte, die denselben Wiederholungsverlauf synchronisieren, dieselbe Warteschlange aufbauen.

Die Nachteile, offen gesagt:

- Wiederholungskarten **haben kein festes Fälligkeitsdatum**; wann sie auftauchen, verschiebt sich mit deinem Gesamtzustand, daher ist „wie viele sind es morgen“ weniger offensichtlich als bei FSRS.
- **Die Ziel-Behaltensrate bedeutet etwas anderes als bei FSRS, und die FSRS-Einstellung zu übernehmen kann die Wiederholungen innerhalb kürzester Zeit explodieren lassen.** Die meisten Fragen unten kommen daher.
- **Genaue Vorhersagen heißen nicht weniger Wiederholungen.** Der Benchmark misst nur, wie gut jeder Algorithmus rät; RWKV kann seine Punktzahl also nicht steigern, indem es zusätzliche Wiederholungen einplant. Er verspricht auch nicht weniger Wiederholungen als FSRS, und es gibt keine Umrechnung wie „RWKV bei 80 % entspricht FSRS bei 80 %“.

## Wie entscheidet RWKV, welche Karten gezeigt werden?

Wenn du das verstanden hast, ergibt sich der Rest der Seite von selbst:

1. Bei jedem Aufbau der Warteschlange berechnet RWKV für jede Wiederholungskarte **die Wahrscheinlichkeit, dass du sie jetzt richtig beantwortest** (ihre Erinnerungswahrscheinlichkeit).
2. Karten, deren Erinnerungswahrscheinlichkeit **auf oder unter der Ziel-Behaltensrate** liegt, werden gezeigt, die niedrigste zuerst; die anderen nicht. **Fälligkeitsdaten werden ignoriert.**
3. Eine Karte, die du heute schon beantwortet hast, kommt erst nach **5 anderen Antworten in derselben Stapelgruppe und 30 Sekunden** zurück (die Standardwerte von „Wiederholungen am selben Tag“).
4. Standardmäßig gilt **erst Wiederholungen, dann neue Karten**: Neue Karten kommen erst, wenn die Wiederholungen aufgebraucht sind.
5. „Wiederholungen pro Tag“ ist der Haltepunkt für heute und wird standardmäßig in Antworten gezählt.

Der Schlüssel ist Punkt 1: Die Erinnerungsschätzung von RWKV **beginnt nicht bei 100 % und fällt dann ab.** Selbst direkt nach einer richtigen Antwort schätzt es die Erinnerung nahe an deiner tatsächlichen Erfolgsquote bei solchen Karten.

## Dieselben zwölf Karten kommen den ganzen Tag wieder und ich komme nie zu neuen Karten. Warum?

Fast immer, weil **deine Ziel-Behaltensrate höher ist als deine tatsächliche Erfolgsquote bei diesen Karten.**

Was du tun kannst:

1. **Setze die Ziel-Behaltensrate auf 60–80 %.** Der Vorteil von 90 % ist überwiegend psychologisch: Du triffst selten eine Karte, an die du dich nicht erinnerst, und fragst dich daher seltener, ob mit deinem Gedächtnis oder mit der App etwas nicht stimmt. Aber bei zwei bis vier von zehn Karten beim Wiederholen nicht zu wissen, ist normal und soll so sein – genau das ist der richtige Zeitpunkt zum Wiederholen. Wenn du dich an jede einzelne Karte erinnerst, wiederholst du zu früh und verbringst mehr Zeit als nötig.
2. **Stelle „Neue Karten und Wiederholungen“ auf „Gemischt“ oder „Neue zuerst“** (Stapeleinstellungen), damit auch an Tagen mit vielen Wiederholungen neue Karten kommen. RWKV-Stapel kürzen neue Karten nicht wegen der Wiederholungslast; sie zeigen immer die volle Zahl von „Neue Karten pro Tag“.
3. **Betrachte „Wiederholungen pro Tag“ als Haltepunkt für heute**: Hör auf, wenn du ihn erreichst, und lass den Rest für morgen.
4. Eine Karte, die du einfach nicht behältst, **setze aus** oder **lösche** sie. In jedem Stapel gibt es ein paar Karten, die nie haften bleiben; das ist normal und passiert jedem.

## Liegt es daran, dass ich nur „Gut“ drücke und nie „Einfach“?

**Im Grunde nein.** RWKV lernt aus deinen eigenen Tastengewohnheiten: Wenn du nur „Nochmal“ und „Gut“ benutzt, liest es dich über diese beiden Tasten. Deshalb gibt es in Fushi „Schaltflächen ‚Schwer‘ und ‚Einfach‘ ausblenden“ – nur zwei Tasten zu benutzen ist völlig in Ordnung. Die Regel lautet: **„Gut“, wenn du dich erinnert hast, „Nochmal“, wenn nicht.** Drücke nicht „Einfach“, nur damit eine Karte verschwindet; dann überschätzt es dich. Ebenso gilt: **Nimm „Schwer“ nicht anstelle von „Nochmal“.** „Schwer“ heißt, du hast dich mit Mühe erinnert. Wenn du „Schwer“ drückst, obwohl du die Karte tatsächlich nicht abrufen konntest, glaubt das Modell, du hättest dich erinnert.

Der wahre Grund, warum Karten immer wieder kommen, steht im vorigen Abschnitt.

## Ich drücke oft „Nochmal“. Hält RWKV mich für schlecht und überschwemmt mich mit Wiederholungen?

Zur Hälfte richtig. Neben jeder einzelnen Karte verfolgt RWKV auch den ganzen Stapel und deine jüngste Gesamtleistung. Viele „Nochmal“ in einem Stapel sagen ihm, dass der Stapel insgesamt schwierig ist, daher **wird auch die Erinnerung der anderen Karten in diesem Stapel niedriger geschätzt**, mehr Karten fallen unter das Ziel, und die Wiederholungen nehmen zu.

Es bestraft dich nicht, sondern schätzt ehrlich, dass deine Chance, diese Karten gerade richtig zu beantworten, niedrig ist. Drücke „Nochmal“, wenn du es nicht wusstest. Wenn du „Gut“ drückst, um die Arbeit zu verringern, werden seine Schätzungen falsch, und dir entgehen Karten genau dann, wenn sie wiederholt werden müssten. Zur Arbeitslast selbst siehe den vorigen Abschnitt.

## Bei FSRS beenden zwei „Gut“ eine Karte für den Tag. Warum zeigt RWKV sie nach vier oder fünf noch?

Bei FSRS ist eine Karte für den Tag erledigt wegen der **Lernschritte**: Ein paar „Gut“ führen sie durch die Schritte, sie schließt ab und wird auf Tage später terminiert. Das ist eine feste Regel und hat nichts damit zu tun, ob du die Karte wirklich kannst.

In dem Moment, in dem sie abschließt, beginnt die Vergessenskurve von FSRS bei 100 %: Es berücksichtigt nicht, ob die Karte schwer ist oder ob du sie wirklich gelernt hast. Ein paar Tage später kannst du sie trotzdem falsch haben; du siehst es heute nur nicht.

RWKV verwendet keine Schritte. Es schätzt ehrlich, wie wahrscheinlich du die Karte etwas später noch richtig beantwortest. Solange diese Schätzung unter dem Ziel liegt, kann die Karte noch am selben Tag zurückkommen (jedes Mal mindestens 5 andere Antworten und 30 Sekunden Abstand). Wenn du sie nach vier oder fünf „Gut“ noch siehst, heißt das, dass du sie nach seiner Einschätzung wirklich noch nicht beherrschst.

Die Wurzel des Problems ist also nicht der Algorithmus, sondern diese paar Karten: zu schwer, anderen Karten zu ähnlich oder ein schwacher Beispielsatz. Statt die Ziel-Behaltensrate immer weiter zu senken, kümmere dich um die Karten – **setze sie aus**, **lösche** sie oder erstelle sie mit einem besseren Beispiel neu. Halte die Ziel-Behaltensrate bei 60–80 %.

Außerdem wird für RWKV-Stapel empfohlen, **Lernschritte** und **Neulernschritte** leer zu lassen und RWKV entscheiden zu lassen, wann eine falsch beantwortete Karte zurückkehrt; Stapel, die Schritte aus einer Anki-Voreinstellung übernommen haben, zeigen in den Einstellungen eine Warnung.

## Ich bin gerade auf RWKV gewechselt (oder habe die App heute zum ersten Mal geöffnet) und es erschienen Hunderte oder Tausende Wiederholungen. Was ist passiert?

RWKV **ignoriert die alten Fälligkeitsdaten**. In dem Moment, in dem du wechselst, qualifizieren sich alle Wiederholungskarten mit einer Erinnerung unter dem Ziel auf einmal – auch Karten, die FSRS auf Tage oder Wochen später gelegt hatte. Je höher die Ziel-Behaltensrate, desto mehr erscheinen auf einmal. Deshalb waren Leute, die bei 80 % gewechselt sind, von der Zahl der Wiederholungen schockiert.

Was du tun kannst:

- Senke zuerst die Ziel-Behaltensrate auf 60–80 %; die Zahl sinkt sofort.
- Behalte das tägliche Wiederholungslimit bei (standardmäßig 200 Antworten) und höre jeden Tag auf, wenn du es erreichst. Der Rückstand baut sich in ein paar Tagen ab, und vorn stehen immer die Karten, die du am ehesten vergisst.
- „Mindestwiederholungen pro Tag“ (bei neuen Stapeln standardmäßig 40) füllt die Wiederholungen auf, wenn RWKV denkt, dass du alles weißt; das hat nichts mit einer plötzlichen Flut zu tun.

## Die Fälligkeitszahl ändert sich nach jeder Antwort und steigt manchmal. Warum?

Das ist normal. Die Fälligkeitszahl ist **eine Momentaufnahme des Jetzt**: Nach jeder Antwort schätzt RWKV die Erinnerung deiner übrigen Karten anhand dieser Antwort neu (die Einstellung „RWKV-Warteschlange alle N Antworten aktualisieren“ in den Stapeleinstellungen steht standardmäßig auf 1, also wird nach jeder Antwort im Hintergrund neu berechnet und die neuen Schätzungen gelten ab der nächsten Karte). Antwortest du besser als erwartet, steigen manche Karten über das Ziel und fallen von selbst aus der Warteschlange; antwortest du schlechter, fallen mehr Karten darunter und kommen hinzu.

Wenn 3.000 Karten fällig sind, musst du also nicht 3.000-mal antworten, um sie abzubauen: Die Zahl kann viel schneller als eine pro Antwort sinken oder stattdessen steigen. Ein Sprung von 1.000 auf 3.000 heißt auch nicht, dass sich deine tatsächliche Arbeitslast verdreifacht hat.

Sieh die Fälligkeitszahl als Orientierung, nicht als Zahl, die du heute auf null bringen musst: Höre auf, wenn du die „Wiederholungen pro Tag“ erreicht hast, und lass den Rest für morgen. Weniger zu wiederholen kann bedeuten, einen kleineren Anteil deiner Karten zu behalten; wie du Wiederholungszeit und Behaltensrate abwägst, entscheidest du.

## Ich weiß alles, warum werden trotzdem Karten gezeigt?

Prüfe **Mindestwiederholungen pro Tag** in den Stapeleinstellungen: Bis du heute so viele wiederholt hast, wird aus den Karten mit der niedrigsten Erinnerung aufgefüllt, auch wenn alle Karten über dem Ziel liegen. Neue Stapel haben standardmäßig 40 (ein Fünftel des täglichen Wiederholungslimits); setze es auf 0, wenn du das nicht möchtest.

## Die Erinnerung einer Karte liegt unter der Ziel-Behaltensrate, aber sie wird nicht gezeigt. Ist das normal?

Meistens ja. Prüfe zuerst diese Fälle:

- **Du siehst nicht die Erinnerung von RWKV.** Die „Erinnerungsrate“ unter „Durchsuchen“ wird aus der FSRS-Vergessenskurve berechnet (dem FSRS-7-Gedächtniszustand, der im Hintergrund aktuell gehalten wird), nicht von RWKV. RWKV-Stapel reihen nur nach der eigenen Schätzung von RWKV, und beide können weit auseinanderliegen: FSRS sagt vielleicht 60 %, während RWKV 85 % schätzt. Die Zahlen von RWKV findest du im RWKV-Bereich der Startseite unter „Erinnerung jetzt“ und „Unter dem Ziel“.
- **Du hast sie heute schon beantwortet.** „Wiederholungen am selben Tag“ hält die Karte zurück, bis es in den Stapeln mit denselben Einstellungen 5 andere Antworten gab und 30 Sekunden vergangen sind. Fehlt nur noch Zeit, kommt sie von selbst; fehlen noch Antworten, beantworte zuerst andere Karten.
- **Die „Wiederholungen pro Tag“ sind für heute aufgebraucht** (das Limit eines übergeordneten Stapels zählt auch). Fällige Karten kommen mit der niedrigsten Erinnerung zuerst; was über dem Limit liegt, wartet bis morgen.
- **Die Karte ist ausgesetzt oder zurückgestellt** („Aussetzen“ / „Bis morgen zurückstellen“): Sie wird nicht gezeigt, egal wie niedrig ihre Erinnerung ist.
- **Du wiederholst einen anderen Stapel.** Eine Wiederholung, die in einem Unterstapel gestartet wird, zeigt nur Karten aus diesem Unterstapel.

## „Unter dem Ziel“ auf der Startseite stimmt nicht mit der Fälligkeitszahl des Stapels überein, und zwei Geräte weichen um ein oder zwei Karten ab?

„Unter dem Ziel“ im RWKV-Panel der Startseite ist **die Zahl der Karten, die gerade jetzt unter dem Ziel liegen** – eine Messung. Die Fälligkeitszahl des Stapels ist **das, was heute tatsächlich in der Warteschlange steht**: Sie addiert die durch „Mindestwiederholungen pro Tag“ aufgefüllten Karten und zieht gerade beantwortete, wartende Karten und durch das Tageslimit abgeschnittene Karten ab. Die beiden Zahlen sollen sich unterscheiden.

Wenn zwei Geräte um eine oder zwei Karten abweichen, liegt meist eine Karte genau auf der Ziellinie, die ein winziger Zeitunterschied darüber schiebt. Prüfe außerdem, dass beide Geräte in den Stapeleinstellungen dieselbe **Modellgröße** verwenden.

## Liest RWKV, was auf meinen Karten steht?

Nein. Es liest nur deine Wiederholungsdaten: welche Taste du gedrückt hast, wie lange die letzte Wiederholung zurücklag, wie lange du für die Antwort gebraucht hast, ob die Karte im Lernen oder in der Wiederholung war und zu welcher Karte, Notiz, welchem Stapel und welcher Voreinstellung jede Antwort gehört. Text, Bilder und Audio deiner Karten bekommt es nie zu sehen.

Es „trainiert“ auch nicht auf deinem Gerät. Die Gewichte des Modells wurden vorab trainiert; Fushi liest nur deinen Wiederholungsverlauf, um sein Bild von deinem Gedächtnis zu aktualisieren. Du musst also nicht warten, bis es genug Daten gesammelt oder dich erst „gelernt“ hat.

## Beeinflussen Wiederholungen in einem Stapel andere Stapel?

Ja. RWKV liest alle Wiederholungen in allen Stapeln desselben Profils und weiß, aus welchem Stapel und welcher Voreinstellung jede stammt. So kann es deinen Gesamtzustand nutzen (etwa ein aktuelles Tief auf ganzer Linie) und trotzdem einen schweren von einem leichten Stapel unterscheiden. Deshalb senkt häufiges „Nochmal“ auch die Erinnerung anderer Karten im selben Stapel, wie oben beschrieben.

Das gehört zu seiner Genauigkeit, und normalerweise musst du nichts trennen. Wenn zwei Kartenmengen sich wirklich gar nicht beeinflussen sollen, lege sie in verschiedene Profile: Jedes Profil hat eigene Karten, einen eigenen Wiederholungsverlauf und einen eigenen RWKV-Zustand.

## Wenn ich vorerst zu FSRS-7 zurückgehe, verliere ich etwas?

Nein. RWKV-Stapel halten den FSRS-7-Gedächtniszustand und die Fälligkeit jeder Karte im Hintergrund aktuell. Wenn du also den **Planungsalgorithmus** des Stapels auf FSRS-7 umstellst, plant er anhand dieser Fälligkeiten. Dein Wiederholungsverlauf bleibt vollständig erhalten, und wenn du zu RWKV zurückwechselst, wird alles daraus neu berechnet.

## Empfohlene Einstellungen im Überblick

| Einstellung (Stapeleinstellungen) | Empfehlung | Warum |
|---|---|---|
| Ziel-Behaltensrate | 60–80 %; nicht Ankis Standard von 90 % | Die Abrufwahrscheinlichkeit von RWKV startet nicht bei 100 % und fällt dann ab; selbst direkt nach einer richtigen Antwort liegt sie nahe deiner echten Erfolgsquote. Setzt du das Ziel darüber, liegen gerade beantwortete Karten weiter darunter, dieselbe Gruppe kommt immer wieder und die Wiederholungen explodieren. Dass du bei zwei bis vier von zehn Karten nicht mehr weißt, ist der normale Rhythmus |
| Wiederholungen pro Tag | Standard 200 Antworten, das Zehnfache der standardmäßigen neuen Karten pro Tag (20); ändere das Limit für neue Karten, skaliere diesen Wert im gleichen Verhältnis | Die Fälligkeitszahl von RWKV ändert sich mit jeder Antwort, und immer wieder fallen Karten unter das Ziel; ohne Limit machst du womöglich endlos weiter. Das Limit ist der Haltepunkt für heute: Die Karten kommen nach niedrigster Abrufwahrscheinlichkeit zuerst; hör auf, wenn du es erreichst, und lass den Rest für morgen |
| Lernschritte / Neulernschritte | Leer lassen | Schritte sind eine feste Regel: Antworte oft genug, und die Karte schließt ab. Sie werden meist nur von Fälligkeitsplanern wie FSRS genutzt. RWKV schätzt selbst, wann eine falsch beantwortete Karte wiederkommen soll; lässt du die Schritte leer, überlässt du diesen Zeitpunkt ganz ihm |
| Mindestwiederholungen pro Tag | Standard 40, ein Fünftel des täglichen Wiederholungslimits. Bis du heute so viele Wiederholungen gemacht hast, wird aus den Karten mit der niedrigsten Abrufwahrscheinlichkeit aufgefüllt, auch wenn alle Karten über dem Ziel liegen; setze auf `0`, wenn du das nicht willst | RWKV aktualisiert seine Schätzungen nur anhand neuer Antworten. Direkt nach dem Abbau eines Rückstaus zeigt es zum Beispiel vielleicht nur ein bis zwei Dutzend Karten pro Tag; antwortest du zu wenig, bekommt es keine neuen Informationen, und auch spätere Karten tauchen nicht auf. Wenn du täglich mindestens 25–50 Karten mit der niedrigsten Abrufwahrscheinlichkeit beantwortest, erhält es eine frische Stichprobe, und die Karten, die wiederholt werden müssen, kommen nach und nach durch |
