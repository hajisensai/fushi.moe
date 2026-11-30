---
title: "Wie installiere ich Wortaudio in Fushi? Wie höre ich es beim Nachschlagen und lege es auf meine Karten?"
description: "Die Aussprache von Wörtern kommt aus Audioquellen: der lokalen Aussprachebibliothek im empfohlenen Paket (Japanisch + Englisch), einer Audiodatenbank im selben Format wie der Local Audio Server von Yomitan, einem eigenen Online-Link oder der Bibliothek deines Computers über Fushi Interconnect. Ist alles eingerichtet, tippst du im Nachschlage-Popup auf den Lautsprecher, um es anzuhören, und erstellte Karten (Fushi-Wiederholung oder Anki) erhalten das Wortaudio automatisch."
category: "Nachschlagen & Wörterbücher"
order: 123
date: 2026-11-30
lang: de
---

Jeder Eintrag im Nachschlage-Popup hat daneben einen **Lautsprecher**: Tippe darauf, um die Standardaussprache des Wortes zu hören. Für Japanisch ist das besonders wichtig – wie ein Kanji-Wort gelesen wird, seine Tonhöhe, lange Vokale und Doppelkonsonanten lassen sich allein aus der Kana-Schreibweise leicht falsch einschätzen und sind nach einmaligem Hören offensichtlich. Wenn du eine Karte erstellst, kommt dieser Clip ebenfalls auf die Karte, sodass du ihn bei der Wiederholung in der Fushi-Wiederholung (oder in Anki) hören kannst.

Der Lautsprecher erzeugt allerdings von selbst keinen Ton; er sucht Audio in deinen **Audioquellen**. Diese Seite erklärt, welche Arten es gibt, wie du sie installierst und wie du sie benutzt.

Zunächst zwei getrennte Dinge: **Wortaudio** ist die Wörterbuch-Ebene, „wie dieses Wort gesprochen wird“, ein kurzer Clip pro Wort; **Satzaudio** ist die Originalzeile aus dem Anime oder Hörbuch, das du gerade konsumierst, direkt aus dem Medium geschnitten. Diese Seite behandelt nur das Erste. Satzaudio braucht keine Einrichtung – Fushi schneidet es aus dem, was beim Erstellen der Karte gerade läuft.

## Der einfache Weg: die lokale Bibliothek im empfohlenen Paket

Wenn du im Einrichtungsassistenten das [empfohlene Paket](/faq/pack.de) installierst, hast du eine **lokale Aussprache-Audiobibliothek** für Japanisch und Englisch. Sie liegt auf deinem Gerät, das Nachschlagen braucht also weder Netzwerk noch Wartezeit – tippe auf den Lautsprecher, und es wird abgespielt. Wenn du nur Japanisch oder Englisch lernst, reicht das Paket völlig.

Wenn du eine andere Sprache lernst oder das (große) Paket nicht willst, lies weiter, um alles selbst einzurichten.

## Arten von Audioquellen

Alles befindet sich unter **Einstellungen → Nachschlagen → Aussprache & Feedback → Audioquellen verwalten** (das „Aussprache-Audio einrichten“ des Einrichtungsassistenten öffnet denselben Dialog). Du kannst mehrere Quellen hinzufügen; sie werden in der Reihenfolge der Liste ausprobiert:

| Quelle | Was es ist | Gut für |
|---|---|---|
| **Lokales Audio** | Eine Audiodatenbank-Datei auf diesem Gerät | Offline, schnell, häufiges Nachschlagen |
| **Remote-Audio** | Eine http(s)-Link-Vorlage, die eine Audiodatei liefert | Einen bestehenden Online-Ausspracheservice |
| **Fushi Interconnect** | Die Aussprachebibliothek auf einem anderen gekoppelten Gerät (meist dein Computer) | Smartphones, auf denen du keine große Datei haben willst |

### Lokale Audiodatenbank

Tippe auf „**Lokale Audiodatenbank hinzufügen**“ und wähle eine Audiodatenbank-Datei. Das Format ist **dasselbe**, das der Local Audio Server von Yomitan verwendet – wenn du diese Daten (Aufnahmen von NHK, Wörterbüchern, jpod, forvo und weiteren) bereits für Yomitan heruntergeladen hast, wähle einfach deren Datenbankdatei (`entries.db`; der Android-Build nutzt häufig `android.db`), und es funktioniert ohne Umwandlung.

Die Auswahl hat die Option „**Originaldatei referenzieren (nicht kopieren)**“: Die Datenbank bleibt, wo sie ist, und wird vom ursprünglichen Pfad gelesen; die Quelle funktioniert nicht mehr, wenn die Datei verschoben oder gelöscht wird. Diese Datenbanken sind oft mehrere GB groß, das Referenzieren erspart dir also eine zweite Kopie. Wenn dir Android nur eine temporäre Kopie übergibt (ohne echten Pfad), siehst du „Die ausgewählte Datei ist eine temporäre Kopie. Stattdessen wird eine dauerhafte Kopie importiert.“ – dann bleibt nur das Kopieren.

Eine Datenbank enthält meist mehrere Aufnahmequellen (verschiedene Wörterbücher, verschiedene Sprecher). Nach dem Hinzufügen wählst du über „**Quellen bearbeiten**“ bei dieser Quelle, welche Unterquellen verwendet werden, und legst die „**Quellenpriorität**“ fest – z. B. NHK vor forvo, damit die Standardlesung des Sprechers Vorrang hat.

Wenn du „Audiodatenbank nicht verfügbar. Wähle die ursprüngliche DB-Datei erneut aus.“ siehst, hast du höchstwahrscheinlich eine referenzierte Datei verschoben oder gelöscht; mit „Audiodatenbank erneut auswählen“ verweist du wieder darauf – deine Einstellungen zu den Unterquellen bleiben erhalten.

### Remote-Audio (eigener Link)

Gib eine http(s)-Adresse mit den Platzhaltern `{term}` (Stichwort) und `{reading}` ein; sie werden beim Nachschlagen durch das aktuelle Wort ersetzt. Der Link muss http(s) sein und einen Term- oder Reading-Platzhalter enthalten, sonst lässt er sich nicht speichern. Der Link kann die Audiodatei selbst liefern oder eine JSON-Liste von Audioquellen im Yomitan-Stil (so wie sie der lokale Audioserver von Yomitan zurückgibt); beides funktioniert.

Links, die auf dieses Gerät zeigen (`127.0.0.1`, `localhost` usw.), lösen eine Warnung aus: Verweise nach einem Gerätewechsel neu. So könntest du zum Beispiel einen selbst betriebenen Yomitan Local Audio Server einbinden – da Fushi diese Datenbank aber direkt lesen kann, ist „Lokales Audio“ oben einfacher.

### Fushi Interconnect

Du willst keine mehreren GB Audio auf dem Smartphone? Sobald auf deinem Computer ein [Fushi Interconnect](/faq/interconnect.de)-Host läuft und das Smartphone gekoppelt ist, füge auf dem Smartphone eine Quelle „**Fushi Interconnect**“ hinzu, und beim Nachschlagen wird das Audio aus der Bibliothek des Computers geholt. Solange der Computer aus ist, kann diese Quelle nicht antworten – ergänze danach also am besten eine Remote-Quelle als Ersatz.

## Anhören beim Nachschlagen

- **Auf den Lautsprecher tippen**: spielt die Standardquelle ab – die erste Quelle in deiner Liste, die das Wort hat.
- **Lautsprecher lange drücken (Touch) / rechtsklicken (Desktop)**: öffnet ein Menü „Audioquelle wählen“, das jede Aufnahme auflistet, die jede aktivierte Quelle für dieses Wort gefunden hat (Quellenname + Sprecher / Variante); tippe auf eine, um sie abzuspielen. Wenn der Lautsprecher den Tastaturfokus hat, öffnen es auch Umschalt+F10 oder die Menütaste. Die Auswahl wirkt **nur für diese Wiedergabe**.
- **Tastenkürzel**: „Wortaudio abspielen“ in der Gruppe „Wörterbuch-Popup“ funktioniert, solange der Mauszeiger über dem Popup ist; belege es unter Einstellungen → Allgemein → Tastatur und Gamepad → Tastenkürzel neu.
- **Wort bei Nachschlagen automatisch vorlesen** (Einstellungen → Nachschlagen → Aussprache & Feedback, standardmäßig an): spielt das Audio der ersten Quelle ab, sobald das Popup sich öffnet. Schalte es aus, wenn es zu laut ist.
- **Nachschlage-Audiolautstärke**: ein Regler in derselben Gruppe, der nur die Lautstärke des Wortaudios festlegt, unabhängig von Videos und Hörbüchern.

Wird nichts gefunden, erscheint neben dem Lautsprecher „Keine Audiowiedergabe verfügbar“. Das ist keine Fehlfunktion: Die Datenbank enthält das Wort nicht, oder Stichwort / Lesung passen nicht (häufig bei Eigennamen, neuen Wörtern und ungewöhnlichen Lesungen).

### Sprachsynthese als letzter Ausweg

Wenn weder lokales noch Online-Audio das Wort hat, greift Fushi auf Sprachsynthese (TTS) zurück, um die Aussprache des Wortes zu erzeugen, und auch Karten nutzen sie. Standardmäßig wird die **Systemstimme** verwendet (die in jede Plattform eingebaute Sprachengine); in der Gruppe „Aussprache-Ersatz“ unter **Einstellungen → Modelle → Sprachsynthese (TTS)** kannst du eine andere unter „Vorlesestimmen“ eingerichtete Stimme wählen oder „Kein TTS verwenden“ und eine eigene „Geschwindigkeit der Ersatzstimme“ festlegen. Bei einer Online-Stimme wird der Text des Eintrags an diesen Dienst gesendet. Synthetisierte Aussprache ist kein Ersatz für echte Aufnahmen – besonders der Tonhöhenakzent kann danebenliegen –, betrachte sie also nur als Notlösung.

## Wie das Wortaudio auf die Karten kommt

Wenn du mit dem Plus erstellst, kommt das Wortaudio automatisch auf die Karte. Die standardmäßige [Fushi-Wiederholung](/faq/srs.de) nutzt den fertigen Notiztyp „Fushi Card“: Das Audio wird direkt eingefügt und in der Wiederholungsbibliothek gespeichert, es gibt nichts zu konfigurieren.

### Wenn du lieber bei Anki bleibst

Das Wortaudio füllt das Feld, das `{audio}` zugeordnet ist, und die Audiodatei wird in der Medienkollektion von Anki gespeichert – die Karte spielt es also auch außerhalb von Fushi ab.

- Beim **Lapis-Stapel**, den Fushi mit einem Tippen erstellt, ist `ExpressionAudio` bereits `{audio}` zugeordnet; es ist nichts einzurichten.
- Bei deinem eigenen Notiztyp ordnest du das Audiofeld unter **Einstellungen → Kartenerstellung → Feldzuordnungen** `{audio}` zu.
- Beim Erstellen wird die **Standardquelle** verwendet (derselbe Clip, den der Lautsprecher abspielt), nicht eine, die du vorübergehend im Menü des langen Drückens gewählt hast. Damit Karten immer eine bestimmte Aufnahmequelle nutzen, schiebe sie unter „Audioquellen verwalten“ / „Quellen bearbeiten“ ganz nach oben.
- Die Karte erhält auch das **Satzaudio** (`{sentence-audio}`, die Originalzeile) – verwechsle die beiden nicht.

Ob das Wortaudio auf die Vorderseite der Karte gehört, ist eine Frage der Lernmethode; wir empfehlen, es von der Vorderseite fernzuhalten und auf der Rückseite zu hören – die Gründe stehen in [Was sollte ich in Anki einrichten, nachdem ich verbunden habe?](/faq/anki-basics.de) (dieselbe Überlegung gilt für die Fushi-Wiederholung).

## Plattformen und häufige Probleme

- **Zu wenig Speicher auf dem Smartphone**: Nutze „Originaldatei referenzieren“, um das Kopieren zu vermeiden, oder verwende einfach eine „Fushi Interconnect“-Quelle und lass das Smartphone den Computer fragen.
- **Auswahl einer großen Datenbank unter Android ist langsam / schlägt fehl**: Stelle sicher, dass du die Datenbankdatei selbst gewählt hast, kein Archiv; ist „Originaldatei referenzieren (nicht kopieren)“ angehakt und ein echter Dateipfad verfügbar, legt Fushi keine weitere Kopie von mehreren GB an.
- **Diese Datei ist keine verwendbare Audiodatenbank**: falsche Datei (keine Local-Audio-Server-Datenbank, oder sie enthält kein Audio).
- **Remote-Quelle läuft in Timeout / Host nicht auflösbar**: Der Link ist falsch, der Dienst läuft nicht oder das Netzwerk erreicht ihn nicht; lösche nicht benutzte Remote-Quellen, damit das Nachschlagen nicht auf sie wartet.
- **Nur manche Wörter haben Audio**: Keine Bibliothek deckt jedes Wort ab. Eine weitere Quelle (eine andere Datenbank oder eine Online-Quelle) schließt einige Lücken, aber jage nicht den 100 % hinterher.
- Tonhöhenakzent und Audio funktionieren am besten zusammen; siehe [Wie zeige ich den japanischen Tonhöhenakzent an](/faq/pitch-accent.de). Die übrigen Schaltflächen des Popups werden in [Wie funktioniert das Nachschlage-Popup?](/faq/lookup-popup.de) behandelt.
