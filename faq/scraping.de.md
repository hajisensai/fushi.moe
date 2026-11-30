---
title: "Was ist Scraping, und wie funktioniert das Scraping in Fushi?"
description: "Scraping = anhand des Dateinamens herausfinden, aus welcher Serie eine Datei stammt, und dann Poster, Handlung, Bewertung und Episodenliste aus einer Online-Datenbank holen. Videoquellen mit der Einstellung „Nach Werk“ werden automatisch gescrapt – standardmäßig mit AniDB als Hauptquelle (nach dem Vorbild von Shoko) und TMDB als Ergänzung, auf Wunsch auch mit MAL / TMDB als Hauptquelle. Alles Unsichere wartet unter „Bestätigung ausstehend“, bis du es auswählst. Auch Bücher, Manga und Spiele können Cover und Details aus Bangumi, MangaBaka, VNDB, DLsite und weiteren Quellen holen."
category: "Video"
order: 85
date: 2026-11-30
lang: de
---

## Was Scraping ist

Auf deiner Festplatte liegt eine Datei namens

```
[VCB-Studio] Sousou no Frieren [01][Ma10p_1080p][x265_flac].mkv
```

Für einen Computer ist das nur eine Zeichenkette. **Scraping** heißt: Zuerst wird am Dateinamen erkannt, dass es sich um *Frieren: Nach dem Ende der Reise*, Episode 1, handelt. Dann werden **Poster, Handlung, Bewertung, Staffel- und Episodenlisten sowie Ausstrahlungsdaten** der Serie aus einer Online-Datenbank geholt und lokal gespeichert. Danach wird aus deiner Videobibliothek ein Haufen Dateinamen eine Wand aus Covern, und wenn du eine Serie öffnest, siehst du Titel und Vorschaubild jeder Episode.

Der Begriff stammt aus Medienbibliothek-Software wie Jellyfin / Plex / Kodi (ein „Scraper“ kratzt Informationen von Webseiten ab). Die Datenbanken sind Seiten wie [TMDB](https://www.themoviedb.org/), [MAL](https://myanimelist.net/), [AniDB](https://anidb.net/), [Bangumi](https://bgm.tv/) und [VNDB](https://vndb.org/).

## Was Fushi scrapt

| Typ | Datenquelle | Was du bekommst |
|---|---|---|
| **Video** (Anime, Serien, Filme) | Standardmäßig zuerst AniDB (Titel plus optionale Erkennung per Datei-Hash), TMDB ergänzt Poster und Handlung; stattdessen können auch MAL oder TMDB die Hauptquelle sein | Poster, Handlung, Bewertung, Staffel- / Episodenlisten, Ausstrahlungsinfos |
| **Bücher, Manga** | Bangumi, MangaBaka, AniList, DLsite, openBD, NDL, Rakuten Books (braucht deine eigene Application-ID) | Cover (bei Manga Cover pro Band) |
| **Spiele** (Galgame) | VNDB, Bangumi, DLsite | Cover, Handlung, Veröffentlichungsdatum und mehr |

Bei Video ist Scraping am wichtigsten; der Rest dieses Artikels dreht sich hauptsächlich darum.

## Video: standardmäßig automatisch

Beim Import eines lokalen Ordners gibt es zwei Arten, ihn zu organisieren:

- **Nach Werk** (Standard): Serien und Episoden werden anhand der Dateinamen erkannt, dann werden die Daten der Serie zugeordnet – **das ist das Scraping**.
- **Nach Ordner**: eine Sammlung pro Unterordner der obersten Ebene, nur Organisation. Für Ordner, die nach Schwierigkeit, Kurs oder Thema sortiert sind.

Bei „Nach Werk“ startet Fushi das Scraping, sobald der Scan fertig ist („Nach dem Scannen abrufen“ der Quelle und das globale „Serieninfo automatisch abrufen“ sind beide standardmäßig an). Videos aus Anime-Downloads werden ebenfalls gescrapt, bevor sie in die Bibliothek kommen (`Download → Organisieren → Untertitel → Scrapen → Bibliothek`). Dann folgt noch ein Schritt: **Untertitel nach dem Scrapen automatisch abrufen** holt für Videos, die noch keine Untertitel haben, einen Untertitel aus deinen eingerichteten Online-Quellen.

Das Scraping arbeitet mit **Konfidenz**: Nur ein **einzelner exakter Treffer** für den erkannten Titel wird automatisch übernommen. Bei mehreren gleichnamigen Kandidaten oder wenn auf beiden Seiten nichts gefunden wird, rät Fushi nicht – der Eintrag landet unter **Bestätigung ausstehend**, und du entscheidest. Die Videobibliothek zeigt ein Banner „Bei N Werken muss die Identität noch bestätigt werden“ mit einer Schaltfläche „Bestätigen“.

## Bestätigung ausstehend: die Serie selbst wählen

Das Fenster **Hintergrundaufgaben** auf der Videoquellen-Seite hat drei Tabs: **Aktuelle Aufgabe / Bestätigung ausstehend / Letzte Aufgaben**. Öffne unter „Bestätigung ausstehend“ eine Serie:

- **Nach Titel**: Die Ergebnisse kommen mit Covern und Jahren; ein Klick auf einen Treffer verknüpft ihn.
- **Nach ID**: MAL, TMDB-Film oder TMDB-TV wählen und die ID eingeben – oder einfach die URL der offiziellen Seite des Werks einfügen.

Auch eine falsch gescrapte Serie lässt sich korrigieren: Sammlungsmenü → **Metadaten und Cover erneut scrapen** → den richtigen Eintrag wählen. Eine manuelle Verknüpfung ist geschützt – spätere automatische Läufe ändern sie nicht; auch selbst gesetzte Cover (ein von dir gewähltes lokales Bild, ein mit dem Ordner mitgeliefertes Poster) werden nie überschrieben.

Landet eine einzelne Episode in der falschen Staffel / Folge, nutze im Menü dieser Episode **An Staffel/Folge anheften…**; die Fixierung bleibt bei jedem späteren Scraping erhalten. Mehrere Staffeln in einer Sammlung vermischt? Das Sammlungsmenü bietet **Nach Staffel aufteilen**.

## Dateien so benennen, dass sie erkannt werden

Der Dateinamen-Parser von Fushi folgt der Linie von Jellyfin / anitomy: Er entfernt Fansub-Tags, Qualitäts- und Codec-Angaben und versteht `S01E01`, `第2季`, `2nd Season`, `Season 2`. Eine zuverlässige Struktur:

```
Anime/
  Sousou no Frieren/
    [VCB-Studio] Sousou no Frieren [01][Ma10p_1080p].mkv
    [VCB-Studio] Sousou no Frieren [02][Ma10p_1080p].mkv
  Hibike! Euphonium/
    Season 2/
      Hibike! Euphonium - 01.mkv
```

Ein paar Faustregeln:

- **ein Ordner pro Serie**; die Staffelnummer darf allein im Unterordner stehen (`Season 2` / `S02` / `第2季`);
- **Episodennummern mit führender Null** (`01`, nicht `1`) – ob `Show 2.mkv` Staffel 2 oder Episode 2 ist, ist ein Münzwurf; bei einem Stapel wie `Show 1 … Show 12` in einem Ordner ermittelt Fushi die Episodennummern allerdings, indem es die Nachbardateien vergleicht;
- **den Originaltitel oder den offiziellen englischen Titel** verwenden statt eines selbst ausgedachten Spitznamens;
- wenn ein Dateiname nicht erkannt wird und du ihn nicht umbenennen willst, nutze **Erkennungsregeln** (unten) oder aktiviere die AniDB-Dateierkennung.

## Erweiterte Einstellungen

Hauptquelle, Kennwörter und Metadatensprache findest du unter **Einstellungen → Video → Bibliothek**; das AniDB-Konto und der TMDB-API-Schlüssel stehen unter **Einstellungen → Onlinedienste → Metadaten-Scraping**; und jede Quelle hat ihre eigenen **Quellen-Abrufeinstellungen**:

- **Primäre Metadatenquelle**: standardmäßig AniDB (Hash-Erkennung + Anime-XML), wobei Staffeln und Episoden nach AniDB-Art organisiert werden und TMDB immer ergänzt; alternativ lassen sich MAL (über Jikan) oder TMDB wählen. Hat die Hauptquelle keinen einzelnen exakten Treffer oder ist sie nicht verfügbar, springt automatisch eine andere Quelle ein. Das Umstellen der Hauptquelle erkennt bereits erkannte Werke nicht neu. Die Metadatensprache (Handlung, Sprache der TMDB-Poster) lässt sich pro Quelle festlegen.
- **Erkennungsregeln**: Dateinamen vor der Erkennung umschreiben, eine Regel pro Zeile – Blockieren ist ein einfacher regulärer Ausdruck; Ersetzen `A => B`; Episodenversatz `before <> after >> EP+1` (zum Beispiel, um eine zweite Staffel, die ab 13 zählt, auf 1 zurückzusetzen).
- **Dateien mit AniDB ED2K identifizieren**: Serie und Episode anhand des Datei-Hashs bei AniDB bestimmen – funktioniert, egal wie verunstaltet der Dateiname ist. Der Schalter ist standardmäßig an, läuft aber erst, wenn dein AniDB-Benutzername, das Passwort und der **AniDB-UDP-API-Schlüssel** (selbst festzulegen in deinem AniDB-Profil → Einstellungen → Konto) eingetragen sind. Gesendet werden nur Dateigröße und Hash, der UDP-Login ist Ende-zu-Ende-verschlüsselt, und der Schlüssel selbst verlässt dein Gerät nie. „AniDB-Anmeldung testen“ prüft die Einrichtung.
- **TMDB-API-Schlüssel**: Einer ist eingebaut; trage nur dann einen eigenen ein, wenn das Scraping nicht mehr funktioniert oder du dein eigenes Kontingent nutzen willst.
- **NFO- und Bild-Schreibrichtlinie**: Gescrapte Daten können als `.nfo`-Dateien und `poster.jpg` neben die Videos geschrieben werden – Jellyfin / Kodi lesen dasselbe Format. Standard ist „Nur wenn fehlend“; Dateien von Dritten und von dir bearbeitete Dateien sind geschützt und werden nie überschrieben.
- **Gesperrte Felder**: Sperre Titel, Cover und andere Felder in den Details des Werks, damit ein erneutes Scraping deine Werte beibehält.
- **Alle Scrape-Einträge löschen**: löscht Details, Verknüpfungen und die von Fushi erzeugten NFO-Dateien / Cover; Videodateien, Wiedergabefortschritt und Untertitel bleiben erhalten.

## Bücher, Manga, Spiele

- **Bücher / Manga**: **Cover online zuordnen** im Bearbeitungsdialog: eine Quelle wählen und nach Titel / Autor suchen (openBD braucht eine ISBN), dann das richtige Ergebnis „Verwenden“; bei Manga bietet MangaBaka auch Cover pro Band.
- **Spiele**: **Metadaten abrufen** im Kartenmenü durchsucht VNDB / Bangumi / DLsite sofort beim Öffnen mit dem aktuellen Namen; das Suchfeld akzeptiert auch eine Quellen-ID (etwa eine DLsite-RJ-Nummer), um den genauen Eintrag festzulegen, und Spiele, deren Ordnername eine RJ-Nummer enthält, werden direkt über diese Nummer abgerufen. Kandidaten zeigen Cover, und „Verwenden“ schreibt Cover und Handlung zusammen.
- **Bibliotheks-Kurator** (seit 3.4.0): „Gesamte Bibliothek jetzt ordnen“ ergänzt fehlende Metadaten und Cover, räumt Sammlungen auf und verknüpft dasselbe Werk medienübergreifend; unsichere Treffer landen gesammelt in einer Liste zur Bestätigung. Einige Schritte nutzen den Anbieter, den du unter „Einstellungen › KI“ zugewiesen hast, und senden ihm Titel, Autoren, Jahre und Ähnliches; ohne KI laufen nur die Schritte ohne KI.
- **Alle abrufen** im Bibliotheksmenü läuft als Stapel: Videos werden nach Titel, Jahr und mehr bewertet; Bücher und Spiele brauchen einen eindeutigen, exakten Titeltreffer, um automatisch übernommen zu werden; der Rest geht in die Bestätigung.

## Mit Fushi Interconnect

Wenn ein Handy Remote-Videos von einem PC-Host abspielt, sind die gescrapten Daten des Hosts maßgeblich und werden automatisch aufs Handy synchronisiert; bei einer Serie, die noch nicht gescrapt wurde, kann das Handy **Auf dem Host scrapen** oder **Lokal scrapen und auf den Host zurückschreiben** wählen. Siehe [Fushi Interconnect](/faq/interconnect.de).

## Häufige Situationen

- **Falsche Serie erkannt**: unter „Bestätigung ausstehend“ bzw. per erneutem Scraping manuell auswählen; bei einem Dateinamen, der immer wieder scheitert, eine Erkennungsregel hinzufügen.
- **Eine Serie in mehrere aufgeteilt**: meist uneinheitliche Staffel- / Episodenschreibweise in den Dateinamen (hier `S02E01`, dort `- 13`) – vereinheitliche sie oder nutze die Episodenversatz-Regel; einzelne Episoden mit „An Staffel/Folge anheften…“ fixieren.
- **Poster in der falschen Sprache**: die „Metadatensprache“ der Quelle ändern.
- **Suche schlägt fehl / Ratenbegrenzung**: AniDB und MAL (über Jikan) sind beide ratenbegrenzt, und AniDB sperrt Clients, die zu oft anfragen, vorübergehend – dass Massen-Scraping etwas dauert, ist also normal; lässt sich vorerst keine Verbindung herstellen, versuche es etwas später erneut.
- **Scraping vs. „Bangumi-Sync“**: Scraping holt Daten herein; der Bangumi-Sync überträgt deinen Anschau- / Lesefortschritt in dein Bangumi-Konto.
