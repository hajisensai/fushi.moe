---
title: "Wo finde ich japanische Untertitel für Anime? Kann Fushi Untertitel suchen und herunterladen?"
description: "Ja. Tippe im Untertitelmenü des Players auf „Untertitel online suchen“, und Fushi durchsucht Jimaku, OpenSubtitles, SubDL und die AJATT-Untertitelbibliothek gleichzeitig, ordnet die Dateien den Folgen zu und kann eine ganze Staffel auf einmal herunterladen. Heruntergeladene Untertitel werden automatisch an die eingebettete Untertitelspur des Videos angeglichen und sind bereit zum Nachschlagen von Wörtern und zum Erstellen von Karten für die Fushi-Wiederholung oder Anki."
category: "Video"
order: 84
date: 2026-11-30
lang: de
---

Wer Japanisch mit Anime lernt, braucht zuerst Untertitel: Nur mit japanischen Untertiteln kannst du Wörter antippen, nachschlagen und Zeile für Zeile Karten erstellen. Rohe Videos enthalten meist keine japanischen Untertitel, du brauchst also einen separaten externen Untertitel. Fushi baut die ganze Kette – finden → herunterladen → Folgen zuordnen → Timing angleichen – in den Player ein, sodass du nicht selbst Websites durchsuchen, Dateien herunterladen, entpacken und umbenennen musst.

Dieser Artikel erklärt, wie es funktioniert, welche Quellen es gibt und was jede braucht, und was du tun kannst, wenn das Timing eines Downloads nicht stimmt. Falls es nirgends japanische Untertitel gibt, kannst du als letzten Ausweg [einen mit Spracherkennung erzeugen](/faq/asr-subtitles.de).

## Zuerst die Untertitelquellen einrichten

Die Untertitelquellen werden an einer einzigen Stelle konfiguriert: **Einstellungen → Onlinedienste → Untertitelquellen**. Es gibt vier:

| Quelle | Geeignet für | Was sie braucht |
|---|---|---|
| **Jimaku** | Japanische Untertitel für Anime und japanische Realfilme – die erste Wahl für Lernende | Einen kostenlosen API-Schlüssel: bei Jimaku registrieren oder anmelden, auf der Kontoseite (jimaku.cc/account) einen erzeugen und einfügen |
| **OpenSubtitles** | Mehrsprachige Untertitel für Filme und Serien | Ein API-Schlüssel ist in die App eingebaut, es funktioniert also sofort; optional kannst du dich mit deinem eigenen Konto anmelden, um dein persönliches Download-Kontingent zu nutzen, oder einen eigenen Schlüssel eingeben; gewünschte Sprachen kannst du als kommagetrennte Codes angeben, z. B. `ja,en` |
| **SubDL** | Englische und mehrsprachige Untertitel für Filme und Serien, zugeordnet über IMDb-/TMDB-ID | Einen kostenlosen API-Schlüssel (subdl.com/panel/api); Downloads nutzen ein anonymes Tageskontingent pro IP |
| **AJATT** | Eine kostenlose japanische Untertitelbibliothek (ein Kitsunekko-Mirror) | Nichts – standardmäßig aktiviert; die Untertiteldateien werden von GitHub heruntergeladen |

Jede Quelle hat einen eigenen Schalter; ist er aus, wird sie nicht durchsucht, auch wenn ein Schlüssel eingetragen ist. Außerdem gibt es unter **Einstellungen → Video → Untertitel → Abrufen und Ausrichten** die Option „**Sprache für die Untertitelsuche**“: Standardmäßig richtet sie sich nach der Sprache des Videos selbst (Tonspur / abgerufene Metadaten); wähle eine Sprache, um sie immer zu bevorzugen – stelle sie auf Japanisch, wenn du das lernst, dann stehen japanische Ergebnisse ganz oben.

API-Zugangsdaten werden nie in Backups exportiert; wenn du die [Fushi-Verbindung](/faq/interconnect.de) nutzt, können sie mit gekoppelten Geräten synchronisiert werden, sodass du sie auf dem anderen Gerät nicht erneut eingeben musst.

## Untertitel für eine Folge im Player suchen

1. Öffne die Folge, gehe im **Untertitel**-Menü des Players auf **Untertitel online suchen**, um die Vollbild-Untertitelsuche zu öffnen, und wähle den Bereich **Diese Folge**.
2. Serienname und Folge werden aus dem Titel und den abgerufenen Metadaten vorausgefüllt; korrigiere sie bei Bedarf: Trage den Namen des Werks unter **Serienname** ein (probiere Japanisch, Englisch oder Rōmaji) und lasse **Folge (optional)** leer, um alle Folgen aufzulisten.
3. Jimaku bestätigt zuerst die **Reihe** bei AniList, damit gleichnamige Staffeln nicht durcheinandergeraten; wenn das nicht gelingt, warnt es, dass die Ergebnisse direkt nach Titel gesucht wurden und andere Staffeln der Serie enthalten können.
4. Tippe auf **Untertitel suchen**, wähle unten einen Quelleneintrag und dann in den Ergebnissen eine Datei zum Herunterladen. Die Ergebnisse lassen sich nach **Sprache** und Typ filtern, und mit einem Stichwort in **Ergebnisse filtern (z. B. WEBRip, BD)** filterst du nach Version.
5. Nach dem Download wird der Untertitel an die Folge angehängt und ausgewählt; der externe Untertitel erscheint in der Liste der Untertitelspuren, und du kannst Wörter antippen, um sie nachzuschlagen.

Tipp: Untertitelseiten haben oft sowohl ein **BD**- als auch ein **WEB**-Timing für dieselbe Serie; wenn du das passende zur Version deines Videos wählst, sparst du den Großteil der Angleichung ([Release-Namen lesen](/faq/release-names.de)). **Staffelpakete** von Fansub-Gruppen funktionieren ebenfalls: Fushi extrahiert diese Folge anhand der Folgennummer aus dem Paket. ZIP-Pakete werden direkt entpackt; RAR-/7z-Pakete kann Fushi noch nicht entpacken – lade sie von der Seite herunter, entpacke sie manuell und hänge die Datei mit **Untertiteldatei importieren…** an.

## Eine ganze Staffel auf einmal herunterladen

Wenn du eine ganze Serie schaust, musst du nicht Folge für Folge suchen. Stelle auf der Untertitelsuche den Bereich auf **Gesamte Sammlung** um (das Rechtsklickmenü einer Sammlung in der Bibliothek und die Detailseite der Sammlung haben ebenfalls den Eintrag **Untertitel für Sammlung abrufen**):

- Verknüpfe die Serie und wähle eine Untertitelquelle; Fushi ordnet jede Folge anhand der Folgennummer im Dateinamen einer Untertiteldatei zu und teilt Untertitel aus Staffelpaketen automatisch auf;
- Tippe auf **Alle herunterladen**, um jede Folge herunterzuladen und anzuhängen; am Ende wird gemeldet, wie viele abgerufen wurden;
- Mit den **Untertitel-Einstellungen der Sammlung** kannst du nur für dieses Werk eine **Standard-Untertitelsprache** (leer = der Sprache des Videos selbst folgen) und eine **bevorzugte Version** festlegen – Stapel-Downloads wählen diese Version zuerst, sodass die ganze Staffel ein einheitliches Timing hat, statt bei einer Folge BD und bei der nächsten WEB.

## Keine Lust auf Handsuche: automatische Untertitel

Zwei automatische Wege, beide nur aktiv, sobald eine Untertitelquelle konfiguriert ist:

- **Untertitel beim Anime-Download**: Wenn du mit Fushi [Anime herunterlädst](/faq/anime-download.de) und Untertitel einschließt, werden nach dem Download japanische Untertitel von Jimaku zugeordnet und Folge für Folge gepaart.
- **Untertitel nach dem Scrapen automatisch abrufen**: Ist „Untertitel nach dem Scrapen automatisch abrufen“ unter **Einstellungen → Video → Untertitel → Abrufen und Ausrichten** aktiviert, erhalten Videos, die nach dem [Scrapen](/faq/scraping.de) noch keinen Untertitel haben, automatisch einen aus deinen konfigurierten Online-Untertitelquellen. Ein vorhandener Untertitel wird **nie überschrieben**.

## Heruntergeladener Untertitel läuft nicht synchron: an die eingebettete Spur angleichen

Ein externer Untertitel wurde nicht für genau deine Videodatei erstellt, daher sind ein paar Sekunden Abweichung nach vorn oder hinten üblich. Viele Videos haben eine eigene Text-Untertitelspur (auch eine englische oder chinesische), deren Zeileneinsätze exakt zu diesem Video passen, und Fushi nutzt sie als Referenz:

- **Automatisch**: **Heruntergeladene Untertitel automatisch ausrichten** unter **Abrufen und Ausrichten** (standardmäßig aktiv) gleicht heruntergeladene Untertitel an die Untertitelspur des Videos an – es ändert nur etwas, wenn die Anhaltspunkte stark sind, sonst bleibt der Untertitel unverändert;
- **Manuell**: Öffne während der Wiedergabe im Untertitelmenü die **Untertitel-Werkbank** und tippe bei den Werkzeugen auf **An eingebettete Untertitel ausrichten**. Passt es, wird ein neuer, angeglichener Untertitel gespeichert (das Original bleibt unberührt); ist das Ergebnis unsicher, zeigt ein Dialog die vorgeschlagene Verschiebung und lässt dich entscheiden; passt es nicht (falsche Folge, anderer Schnitt), sagt es dir das und lässt alles, wie es war;
- Wurde dieser Untertitel beim Download automatisch angeglichen, bietet dieselbe Schaltfläche **Original wiederherstellen** an und stellt das ursprüngliche Timing als neuen Untertitel wieder her.

Hat das Video keine Text-Untertitelspur als Referenz, korrigiere Zeile für Zeile mit dem Sync-Regler, **Untertitel automatisch ausrichten**, **Wellenform-Ausrichtung** oder **Mit Sprachmodell neu timen** – siehe [Untertitel passen nicht zum Bild](/faq/subtitle-sync.de).

## Häufige Situationen

- **Die Suche meldet, dass keine Untertitelquelle konfiguriert ist oder alle Online-Untertitelquellen aus sind**: Gehe zu **Einstellungen → Onlinedienste → Untertitelquellen** und aktiviere mindestens eine. Zum bloßen Ausprobieren brauchen AJATT und OpenSubtitles keine Eingaben.
- **Eine Quelle „hat den API-Schlüssel abgelehnt“**: Der Schlüssel ist falsch oder abgelaufen; erzeuge beim jeweiligen Dienst einen neuen und füge ihn erneut ein.
- **„Keine Untertitel für Folge N gefunden“**: Leere das Folgenfeld, um alle Ergebnisse zu sehen – manche Untertiteldateien haben keine Folgennummer, und Fushi weist dann auf unmarkierte Dateien hin, die du probieren kannst; oder probiere eine andere Schreibweise des Titels (japanisches Original / Englisch) oder eine andere Quelle.
- **Die Ergebnisse gehören zu einer anderen Staffel**: Wähle im Serienfeld die richtige Staffel oder ergänze die Staffel im Seriennamen.
- **Chinesisch / Englisch als Referenz daneben**: Lade eine davon als sekundären Untertitel herunter – siehe [Sekundäre (zweisprachige) Untertitel als Brücke nutzen](/faq/secondary-subtitle.de).
- **Du hast bereits eine Untertiteldatei lokal**: Ein externer Untertitel im selben Ordner mit demselben Namen wird automatisch erkannt; bei abweichend benannten Dateien nutze **Untertiteldatei importieren…** im Untertitelmenü. Zu den Unterschieden der Untertitelformate siehe [Untertitelformate](/faq/subtitle-formats.de).
- **Eingebrannte chinesische Untertitel stören die japanischen**: Aktiviere „Untertitelmaske“ in der Gruppe „Eingebrannte Untertitel“ unter **Einstellungen → Video → Untertitel** und stelle die Positionierung auf **Intelligent**; sie nutzt die OCR auf dem Gerät und verdeckt den eingebrannten Text nur, solange Text im Bild ist.

Falls du Fushi noch nicht hast, lade es auf der [Download-Seite](/de/download) herunter.
