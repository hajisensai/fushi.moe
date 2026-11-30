---
title: "Wie nutze ich Hörbücher in Fushi? Wie synchronisiere ich ein japanisches Hörbuch mit dem EPUB-Text und lese mit?"
description: "Ein Hörbuch in Fushi = der Buchtext (EPUB / TXT / PDF) + die gesprochene Audiodatei + eine Untertiteldatei (SRT / VTT / ASS / LRC usw.), die beides aufeinander abstimmt. Mit allen dreien kannst du mitlesen: Der aktuelle Satz wird hervorgehoben, ein Tipp auf einen Satz springt im Audio dorthin, und erstellte Karten enthalten die Sprachaufnahme dieses Satzes. Kein Untertitel? Erzeuge einen per Transkription auf dem Gerät. Kein Buch? Dann eben nur Untertitel + Audio."
category: "Bücher"
order: 60
date: 2026-11-30
lang: de
---

## Was jedes Teil leistet

Ein „Hörbuch“ in Fushi besteht aus drei Dingen:

| | Was es ist | Was es tut |
|---|---|---|
| **Buch** | EPUB (oder TXT und andere in Text umwandelbare Formate; seit 3.4.0 auch PDFs mit Textebene) | Der Text: Layout, Furigana, Kapitel; das Nachschlagen von Wörtern hängt davon ab |
| **Audio** | MP3 / M4B / M4A, eine Datei pro Kapitel oder eine für das ganze Buch | Der Ton |
| **Untertitel** (Ausrichtungsdatei) | SRT / VTT / ASS / SSA / LRC — dieselbe Art Datei wie Video-Untertitel und Liedtexte | **Verbindet Ton und Text**: von Sekunde X bis Sekunde Y wird dieser Satz gesprochen |

Buch und Audio kennen einander nicht — das Buch ist nur Text, das Audio nur Ton. Der Untertitel ist die Brücke: Jede Zeile hat eine Zeit und einen Satz; Fushi findet diesen Satz im EPUB und weiß damit, **bei welcher Sekunde des Audios dieser Satz liegt**.

Woher kommen Untertitel? Anders als bei Videos liegt Hörbüchern selten einer bei. Entweder enthält das Paket, das du bekommen hast, neben dem Audio schon eine ausgerichtete SRT (Communities teilen sie oft zusammen), oder du erzeugst eine mit der Transkription von Fushi.

## Hörbuchmodus: gleichzeitig lesen und hören

Sind alle drei vorhanden, öffne im Reader das Hörbuch-Panel (Tastenkürzel / untere Leiste), und du „hörst beim Lesen“:

- Der **aktuelle Satz wird während der Wiedergabe hervorgehoben**, und die Seiten blättern von selbst;
- **Tippe auf einen beliebigen Satz**, und das Audio springt dorthin; Schaltflächen für vorigen / nächsten Satz, Tastenkürzel und die Lautstärketasten des Handys gehen Satz für Satz weiter;
- Wörter im Satz kannst du weiterhin **per Tipp nachschlagen und mit dem Plus zu Karten machen**; die Karte enthält **das Audio dieses Satzes**;
- Markiere eine Passage, um ein **Clip-Video zu exportieren** (Audio + Text dieser Passage, bis zu 5 Minuten);
- Wenn Stimme und Hervorhebung durchgehend versetzt sind (immer etwas zu früh oder zu spät), passt **A/V-Sync** den Gesamtversatz dieses Buches an (Schritte von ±50 ms / ±1 s); er gilt sofort für Hervorhebung, Tippsprung und Mining-Clips;
- **Liedtext-Modus** (seit 3.4.0 ein eigener Modus): Der Text wird Satz für Satz angeordnet und scrollt mit der Sprachaufnahme, Leseposition und Statistik werden pro Satz gezählt — praktisch, wenn du hauptsächlich zuhörst und nur ab und zu auf die aktuelle Zeile schaust; siehe [den Artikel zu den Lesemodi](/faq/reader-modes.de);
- Auch **PDF-Bücher** können ein Hörbuch bekommen: Während der Wiedergabe wird der aktuelle Satz auf der PDF-Seite hervorgehoben, Sätze über zwei Seiten werden auf beiden gezeichnet, und die Seiten blättern automatisch;
- Mit aktiviertem **Nach Verlassen weiterspielen** läuft die Wiedergabe im Hintergrund weiter, wenn du den Reader verlässt; zusammen mit dem **schwebenden Untertitel** (der aktuelle Satz schwebt über anderen Apps, ist zum Nachschlagen antippbar und wird in den Einstellungen unter „Hören“ aktiviert) und der Medienbenachrichtigung taugt das als reines Hörmaterial.

### Importieren

Der Dialog **Buch importieren** in der Bibliothek (der Schritt „Ein Buch mit Audio importieren“ im Onboarding ist derselbe) nimmt alle drei auf einmal entgegen: **EPUB auswählen**, **Untertiteldateien auswählen**, **Audiodateien auswählen** / **Audioverzeichnis auswählen** (Mehrfachauswahl, in Dateinamen-Reihenfolge den Kapiteln zugeordnet). Um einem Buch, das schon in der Bibliothek ist, Audio hinzuzufügen, **halte das Buch im Regal gedrückt → Hörbuch importieren** und wähle Audio und Ausrichtungsdatei.

- Standardmäßig wird das Audio in Fushis eigenen Ordner kopiert; aktiviere **Originaldateien referenzieren**, um vom Originalpfad ohne Kopieren abzuspielen — das spart Platz, aber wenn die Dateien verschoben werden, ist das Buch kaputt (behebbar mit „Datei verschieben“).
- Direkt nach dem Import führt Fushi den **Abgleich** aus: Es findet, wo jede Zeile im Text landet, und zeigt im Panel eine Trefferquote. Über 80 % läuft glatt; bei weniger siehe unten.

### Niedrige Trefferquote

Im Tab **Ressourcen** des Hörbuch-Panels gibt es „Abgleich wiederholen“:

- **Suchfenster**: wie viele Zeichen weit voraus im Text jede Zeile suchen darf. Die Standardwerte passen, wenn Untertitel und Text in derselben Reihenfolge laufen; wenn die Sprachaufnahme einen Prolog überspringt oder dem Untertitel ein Stück fehlt, vergrößere es; ist es zu groß, ziehen kurze Störzeilen („はい“, „ええ“) den Cursor vom Kurs.
- **Ähnlichkeitsschwelle**: die Mindestähnlichkeit für unscharfe Treffer. Senke sie, wenn die Sprachaufnahme vom Text abweicht (Zahlen, Kanji-Varianten, umgangssprachliche Änderungen); zu niedrig führt zu Fehlzuordnungen.
- **Automatischer Abgleich**: probiert mehrere Fenster und behält das mit der besten Trefferquote.

„Alle Fenster ergaben 0“ bedeutet meist, dass **Untertitel und Buch nicht zusammengehören** — eine andere Ausgabe oder ein EPUB ohne Kapiteltext (gescannte Bilder).

## Kein Untertitel: einen transkribieren

Nur Buch und Audio, aber keine Ausrichtungsdatei? Lass Fushi **das Audio anhören und den Untertitel schreiben**. Wähle beim Import als Untertitelquelle **Durch Transkription auf dem Gerät erzeugt** oder tippe im Panel auf **Untertitel auf dem Gerät erzeugen**:

1. Wähle die **Sprache der Aufnahme** (ja für Japanisch); beim ersten Mal **lädst du ein Modell herunter**: Das leichte Modell läuft auf Handys und Desktops gleichermaßen; das große Modell ist genauer — Desktop empfohlen, eine dedizierte GPU noch besser. Eine GPU wird automatisch genutzt, die CPU lässt sich erzwingen; auf Mac / iOS kannst du auch **Systemsprache (Apple)** wählen und Fushis Modell überspringen.
2. **Transkription starten**. Ein ganzes Buch dauert eine Weile — auf einer Desktop-GPU ein Vielfaches der Echtzeit, auf einem Handy womöglich langsamer als Echtzeit. Du kannst **pausieren**; der Fortschritt bleibt erhalten, und wenn du später dieselben Audiodateien wählst, geht es weiter.
3. Danach gleichst du mit **Untertitel verwenden** sofort mit dem Text ab; **Untertiteldatei exportieren** behält eine Kopie oder teilt sie. Bei einem bereits eingerichteten Hörbuch kannst du den aktuell verwendeten Untertitel auch später noch als Datei exportieren.

Die Transkription läuft komplett auf dem Gerät; nichts wird hochgeladen. Mit einem eingerichteten [Fushi-Interconnect](/faq/interconnect.de)-Host kann **Ausführen auf** der Host sein, sodass der PC (oder fushi_server auf einem NAS) die Arbeit für das Handy übernimmt.

Der transkribierte Text selbst ist nicht so wichtig — er dient nur dazu, Sätze zu **lokalisieren**; gelesen wird weiterhin das EPUB-Original. Ein paar Erkennungsfehler schaden der Trefferquote nicht.

Heruntergeladene Hörbücher bestehen oft nur aus Audio. Aktiviere unter **Einstellungen → Hören** „Heruntergeladene Hörbücher automatisch transkribieren“, und solche Downloads werden zur Transkription auf dem Gerät eingereiht und danach automatisch der Bibliothek hinzugefügt (ausgerichtet, wenn ein Buchtext vorhanden ist, sonst als Untertitel-Buch aufgebaut; ein fehlendes Sprachmodell wird automatisch heruntergeladen), mit Fortschritt in den Aufgaben unter **Durchsuchen → Downloads**.

## Kein Buch: nur Untertitel + Audio

Auch umgekehrt — Audio und Untertitel, aber kein EPUB — lässt sich lesen: Wähle in „Buch importieren“ nur Untertitel und Audio und vergib einen Titel, und Fushi **baut aus dem Untertiteltext ein Buch** (abgelegt unter „Untertitel-Hörbücher“). Blättern, Hervorheben, Nachschlagen und Mining funktionieren alle; es fehlen nur das Originallayout und die Furigana, und Tippfehler im Untertitel erscheinen unverändert. Bekommst du das EPUB später, kannst du im Buchmenü das echte Buch einsetzen und erneut abgleichen; ein neuer Untertitel wird mit „Erneut importieren“ übernommen, was den Text neu aufbaut.

## Kein Hörbuch: einfach lesen

Auch das Buch allein ist völlig brauchbar: EPUB importieren und ganz normal lesen — Nachschlagen, Mining und Fortschrittssynchronisierung funktionieren, nur Ton und Satzverfolgung fehlen. Füge später Audio und Untertitel hinzu, oder füge Audio hinzu und transkribiere — dein Fortschritt und deine erstellten Karten bleiben erhalten.

## Nebenbei: Stapel-Zuordnung

Wenn du einen Ordner mit Untertitel- / Textdateien hast, füge ihn unter **Einstellungen → Hören → Hörbuch-Materialbibliothek** hinzu, mit nach Werk-ID benannten Dateien; von da an sucht Fushi nach jedem abgeschlossenen Hörbuch-Download dort nach dem passenden Untertitel und Text und ordnet sie zu — ohne manuellen Import pro Buch.

## Wo es Material gibt

Fushi liest **DRM-freie** EPUB / TXT und normale Audiodateien. Legale Quellen fallen in drei Gruppen:

- **Kaufen**: Dateien aus den großen E-Book- und Hörbuch-Shops (BookWalker, Kindle, honto, Audible …) haben meist DRM, das Fushi nicht öffnen kann; stelle vor dem Kauf sicher, dass du **DRM-freie** EPUB- und Audiodateien herunterladen kannst — zum Beispiel Werke auf BOOTH oder in den eigenen Shops mancher Verlage.
- **Gemeinfrei**: [Aozora Bunko](https://www.aozora.gr.jp/) für den Text plus [LibriVox](https://librivox.org/) / [Aozora Roudoku](https://aozoraroudoku.jp/) für die Sprachaufnahme — die meisten Klassiker sind dort, ideal zum Üben von Transkription und Ausrichtung.
- **Selbst machen**: Jedes Buch mit jeder Sprachaufnahme (auch einer Freundin oder einem Freund, der vorliest) lässt sich per Transkription ausrichten.

## Häufige Situationen

- **„Nur Audio — zum Öffnen als Buch wird noch eine Ausrichtungsdatei (Untertitel) benötigt“**: Der Download hat nur Audio gebracht; tippe auf „Ausrichtungsdatei hinzufügen“ und wähle einen Untertitel, oder transkribiere einen.
- **Audiodatei fehlt**: Im Referenzmodus wurden die Originaldateien verschoben; zeige mit „Datei verschieben“ erneut darauf.
- **Hervorhebung springt bei der Wiedergabe in einen anderen Absatz**: Die Trefferquote ist zu niedrig — gleiche im Tab „Ressourcen“ erneut ab, oder Untertitel und Buch sind verschiedene Ausgaben.
- **Hörbuch löschen** entfernt nur das von Fushi kopierte Audio und den Ausrichtungsuntertitel; das Buch selbst, sein Lesefortschritt und die beim Import gewählten Originaldateien bleiben bestehen.

Auch Manga kann eine vertonte Fassung bekommen — siehe [Was ist vertonter Manga?](/faq/voiced-manga.de).
