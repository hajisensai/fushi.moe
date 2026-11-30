---
title: "Wie importiere ich Wörterbücher (Yomitan / MDX)? Welche brauche ich für Japanisch?"
description: "Fushi liest Yomitan-Wörterbuch-ZIPs, MDict .mdx / .mdd, Lingvo .dsl und StarDict; das empfohlene Paket richtet bereits Vokabel-, Tonhöhenakzent- und Frequenzwörterbücher sowie eine Aussprachebibliothek ein. Eigene Ergänzungen: ein bis zwei einsprachige Wörterbücher, ein zweisprachiges, eines für Tonhöhenakzent, eines für Frequenz, eines für Grammatik – zu viele machen die Suche nur langsamer. Die Aussprachebibliothek nutzt dieselbe Datenbank wie der lokale Audioserver von Yomitan."
category: "Einrichtung"
order: 52
date: 2026-11-30
lang: de
---

Fushi akzeptiert diese Wörterbuchformate, alle werden unverändert und ohne Konvertierung importiert:

- **Yomitan-(Yomichan-)Wörterbuch-ZIPs** – das gängige Format des Browser-Nachschlage-Ökosystems; jede für Yomitan aufbereitete Wörterbuchsammlung funktioniert auch in Fushi;
- **MDict `.mdx`** – das Format der riesigen Bibliothek an GoldenDict-/Eudic-/DictTango-Wörterbüchern; solche mit Bildern oder Audio haben eine gleichnamige `.mdd`, wähle sie mit aus;
- **Lingvo `.dsl`**;
- **StarDict**.

Yomitan-Wörterbücher haben die reichhaltigsten strukturierten Felder (Tonhöhenakzent, Frequenz, Flexionen); MDX punktet mit schierer Menge – viele einsprachige und zweisprachige Wörterbücher gibt es nur als MDX.

## Was das empfohlene Paket schon mitbringt

Wenn du das [empfohlene Paket](/faq/pack.de) (etwa 9,5 GB) über das Onboarding installierst, hast du:

- **Japanische Vokabelwörterbücher** (Japanisch–Japanisch / Japanisch–Chinesisch);
- **ein Tonhöhenakzent-Wörterbuch** (die Akzentmarkierungen im Nachschlage-Popup);
- **Frequenzwörterbücher** (das Frequenz-Abzeichen neben den Einträgen; das [Umsortieren neuer Karten nach Frequenz](/faq/anki-basics.de) beruht darauf);
- **lokale Aussprachebibliotheken** (Japanisch + Englisch) – die Lautsprecher-Schaltfläche beim Nachschlagen und das Wort-Audio auf Karten.

Wenn du nur Anime schaust und auf Japanisch liest, reicht das Paket sehr lange; es eilt nicht, mehr hinzuzufügen.

## Eigene hinzufügen

**Einstellungen → Nachschlagen → Wörterbücher**, per Dateiauswahl importieren (Mehrfachauswahl ist möglich, der Import läuft im Hintergrund) oder `.zip`-/`.mdx`-/`.dsl`-Dateien direkt auf die Wörterbuchseite ziehen (seit 3.4.0 lassen sich auch `.7z`-/`.rar`-Wörterbuchpakete ablegen; verschlüsselte fragen nach dem Passwort, und rar benötigt 7-Zip, das der Windows-Installer mitbringt); das CSS, das zu einem MDX-Wörterbuch gehört, muss zusammen mit dem Wörterbuchpaket importiert werden. Importierte Wörterbücher werden nach Kategorien gruppiert – einsprachig / Japanisch–Englisch / zweisprachig / Grammatik / Frequenz / Kanji / Namen / ergänzend – und jedes lässt sich:

- **umsortieren**: Definitionen erscheinen im Popup in dieser Reihenfolge, also stell die am häufigsten gelesenen nach vorn;
- **ausblenden**: Wörterbücher, die du vorerst nicht brauchst, werden nicht geladen und kosten keine Suchzeit;
- **einklappen**: standardmäßig zugeklappt, per Tippen aufklappbar.

Keine Lust, Dateien zu suchen? Mit **Wörterbücher herunterladen** in der Wörterbuchverwaltung wählst du fertige Wörterbücher nach „Lernsprache“ und „Deine Sprache“ und lädst sie in einem Rutsch herunter. Wörterbücher mit einer Online-Update-URL (die meisten Yomitan-Wörterbücher) lassen sich mit **Alle Wörterbücher aktualisieren** gesammelt auffrischen.

Wie viele reichen? Yomitan-Poweruser betreiben siebzig oder achtzig, aber jedes zusätzliche Wörterbuch macht die Suche etwas langsamer und das Popup etwas länger. Ein Set, das weit trägt:

| Kategorie | Wie viele | Wofür |
|---|---|---|
| Einsprachig (J–J) | 1–2 | Das Arbeitstier. Kleine Lernerwörterbücher haben einfache Definitionen und Furigana; mittelgroße decken mehr Wörter ab |
| Zweisprachig | 1 | Rückfalloption, wenn dich der einsprachige Eintrag abhängt; mit der Zeit seltener nötig |
| Tonhöhenakzent | 1 | Hoch-/Tief-Markierungen im Popup, nötig fürs Shadowing |
| Frequenz | 1–2 | Entscheiden, ob ein Wort eine Karte wert ist, neue Karten umsortieren |
| Grammatik | 1 | Muster wie 〜てならない nachschlagen, ohne ein Grammatikbuch aufzuschlagen |
| Kanji | 0–1 | Ergänzen, wenn du Strichfolge und On-/Kun-Lesungen willst |

Zweisprachige und kommerzielle Wörterbücher (物書堂 und Co.) sind urheberrechtlich geschützt, deshalb nenne ich keine Bezugsquellen; die frei gepflegten Yomitan-Community-Wörterbücher (die JMdict-Familie, Frequenzlisten, Grammatikwörterbücher, Wikipedia-Zusammenfassungen usw.) genügen, um dieses Grundgerüst aufzubauen. Du hast noch MDX-Wörterbücher aus GoldenDict- oder Eudic-Zeiten? Zieh sie einfach hinein – eine Yomitan-Version musst du nicht suchen.

## Woher die Aussprache kommt

**Einstellungen → Nachschlagen → Audioquellen verwalten**: Mehrere Quellen können konfiguriert werden und werden der Reihe nach probiert:

- **Lokale Audiodatenbank**: Die Aussprachebibliothek im empfohlenen Paket ist eine davon; sie hat **dasselbe Datenbankformat** wie der „lokale Audioserver“ von Yomitan (das Set aus NHK / Shinmeikai / JPod / Forvo). Wenn du diese Daten schon für Yomitan heruntergeladen hast, funktioniert „Lokale Audiodatenbank hinzufügen“ mit deren `entries.db` direkt, wahlweise mit Verweis auf die Originaldatei ohne Kopieren.
- **Eigene URL**: jede http(s)-Adresse, die Audio liefert, mit den Platzhaltern `{term}` / `{reading}`.
- **Fushi-Verbund**: Nutze die Aussprachebibliothek des Desktops vom Handy aus, ohne die 9,5 GB zu installieren, siehe [Verbund](/faq/interconnect.de).

Ist „Audio beim Nachschlagen automatisch abspielen“ aktiv, spielt das Popup die Aussprache der ersten Quelle ab, sobald es sich öffnet.

## Häufige Situationen

- **Wörterbuchformat nicht erkannt**: Yomitan-Wörterbücher müssen eine ZIP-Datei sein (mit `index.json` darin; alte Yomichan-Wörterbücher werden ebenfalls akzeptiert); bei MDX wähle nur die `.mdx` (plus die danebenliegende `.mdd`) – vorher nichts entpacken.
- **MDX-Wörterbuch ohne Bilder / Audio**: Die gleichnamige `.mdd` fehlte; importiere sie noch einmal.
- **„Wörterbuchformat aktualisieren?“ nach einem Update**: Seit 3.4.0 nutzen Wörterbücher einen schnelleren Index, und vorhandene werden nach Rückfrage an Ort und Stelle aktualisiert (viel kleinerer Index, exakter Abgleich pro Schlüssel). Ältere Fushi-Versionen können aktualisierte Wörterbücher nicht lesen; der Weg zurück erfordert einen erneuten Import. Wählst du „Später“, bleibt ein Hinweis auf der Wörterbuchseite.
- **Lange Wendungen werden nicht gefunden / Suche fühlt sich langsam an**: „Länge des Scanfensters“ unter **Einstellungen → Nachschlagen** legt fest, wie viele Zeichen ab dem Cursor als längster Kandidat versucht werden (8–32, Standard 16). Größere Werte finden längere Wendungen, machen aber jede Suche langsamer.
- **Suche wurde langsam / Popup zu lang**: Blende nicht genutzte Wörterbücher aus oder klappe sie ein.
- **Dasselbe Wort mehrfach in mehreren Wörterbüchern**: Schiebe zweisprachige ans Ende und klappe sie ein; lies zuerst den einsprachigen Eintrag.
- **Schriften, Farben, Layout im Popup**: „Wörterbuch-Gestaltung“ unter Einstellungen → Nachschlagen, pro Wörterbuch einstellbar; „Wörterbuchstile vereinheitlichen“ (standardmäßig an) färbt Tags, Hervorhebungen und Rahmen, die importierte Wörterbücher mitbringen, in die Akzentfarbe des aktuellen Themes um – schalte es aus, um das Eigenleben jedes Wörterbuchs zu behalten.
