---
title: "Was ist vertonter Manga? Wie mache ich in Fushi aus einem Manga-Band eine mehrstimmige Audioversion und höre beim Lesen zu?"
description: "Vertonter Manga ist neu in Fushi 3.4: Halte einen lokalen Manga-Band im Regal gedrückt und öffne die „Audio-Manga-Werkstatt“. Sie führt OCR auf den Dialogen aus, lässt die KI die Seiten lesen und markieren, wer welche Zeile spricht, lässt dich jeder Figur eine TTS-Stimme zuweisen und erzeugt den ganzen Band. Danach kannst du ihn Zeile für Zeile prüfen und neu erzeugen. Zeilen können auch ein passendes Hörbuch desselben Werks wiederverwenden oder aus einer Hörspiel-CD bzw. Anime-Tonspur geschnitten werden. Dann tippst du im Manga-Reader auf „Vorlesen“ und hörst beim Lesen zu; erstellte Karten enthalten die vertonte Zeile. Es funktioniert auf allen fünf Plattformen; das KI-Tagging braucht deinen eigenen KI-Anbieter mit einem Modell, das Bilder versteht."
category: "Manga"
order: 74
date: 2026-11-30
lang: de
---

Vertonter Manga macht aus einem Manga-Band eine **Audioversion**. Die Wiedergabe läuft Seite für Seite und hebt jede Sprechblase hervor, während sie gelesen wird. Verschiedene Figuren bekommen verschiedene Stimmen, und Seiten ohne Dialog bleiben einen Moment stehen, damit du das Bild ansehen kannst. Wenn der Band fertig ist, kannst du beim Lesen zuhören. Wörter in den Zeilen lassen sich weiterhin per Tippen nachschlagen und in Karten übernehmen, und die Karte enthält die Stimmaufnahme dieser Zeile.

Das ist neu in 3.4. Zum Öffnen gehst du ins Regal und **hältst einen Manga-Band gedrückt (oder klickst mit rechts) → „Audio-Manga-Werkstatt“**. Am Desktop zeigt auch die Schnellansicht in der Manga-Seitenleiste für Bände ohne Audio eine Schaltfläche „Audio hinzufügen“, die dieselbe Werkstatt öffnet.

## Was du zuerst brauchst

| Was | Hinweise |
|---|---|
| **Ein lokaler Manga-Band** | Nur **lokale Bände** funktionieren (siehe [Lokale Manga importieren](/faq/manga-local.de)). Online-Kapitel, die nicht heruntergeladen sind, lassen sich nicht vertonen. |
| **Der Dialogtext (OCR)** | Der erste Schritt der Werkstatt führt OCR über den ganzen Band aus und überspringt Seiten, die schon erledigt sind. Wenn die Erkennung schlecht ist, siehe [Wenn die Manga-OCR sich verliest](/faq/manga-ocr-tips.de). |
| **Ein KI-Anbieter** (nur für den Weg „KI-Tagging + Synthese“) | Richte unter **Einstellungen → KI** einen Anbieter ein und weise ihn der Funktion „Manga-Audioregie“ zu. Das Modell muss Bilder akzeptieren. Beim Tagging eines Bands sendet Fushi jede Seite mit Text als verkleinertes JPEG zusammen mit dem OCR-Text an diesen Anbieter, und der Anbieter berechnet dir seine eigenen Preise. Fushi fragt beim ersten Mal nach deiner Einwilligung und zeigt vor jedem Lauf die ungefähre Anzahl der Anfragen. Wenn du ablehnst, wird nichts hochgeladen. |
| **TTS-Stimmen** (nur für die Synthese) | Es sind dieselben Stimmen wie beim Vorlesen von Hörbüchern: die Systemstimme, Online-Dienste wie Microsoft Edge und Dienste auf deinem eigenen Rechner oder im LAN wie VOICEVOX, GPT-SoVITS oder Irodori-TTS. Auf dem Computer kann Fushi Irodori-TTS auch in einem Schritt für dich installieren (64-Bit-Windows, Mac mit Apple Silicon oder 64-Bit-Linux). Wie sich die Engines unterscheiden und wie du sie installierst: [Vorlesestimmen und lokale TTS-Engines](/faq/tts-voices.de). |

Die Werkstatt selbst läuft unter Windows, macOS, Linux, Android und iOS. Welche Stimmen du nutzen kannst, hängt von der Plattform ab. Das lokale Irodori-TTS gibt es nur am Desktop, daher nutzen Smartphones meist die Systemstimme, Online-Stimmen oder einen Dienst auf einem anderen Rechner im LAN.

## Drei Wege, einem Band Stimmen zu geben

Du kannst für jedes Werk einen anderen Weg wählen:

1. **KI-Tagging + Synthese**: der allgemeine Weg, im nächsten Abschnitt ausführlich beschrieben.
2. **Ein Hörbuch wiederverwenden**: Wenn das Hörbuch zum Original-Roman in deiner Bibliothek liegt und ausgerichtet ist, füge es unter „Hörbuchquelle“ → „Hörbuch hinzufügen“ hinzu. Fushi sucht jede Manga-Zeile im Roman und verwendet für jede gefundene Zeile den passenden Abschnitt der Aufnahme. Die „Richtlinie für die Audioquelle“ hat drei Einstellungen: **Hörbuch zuerst** (Aufnahme verwenden, wo gefunden, den Rest synthetisieren), **Nur Hörbuch** (nicht gefundene Zeilen bleiben stumm) und **Nur Synthese**. Ist die lokale Irodori-Engine installiert, verwenden synthetisierte Zeilen die Stimme des Hörbuch-Sprechers. Dieser Weg braucht außerdem ein Regieskript, also markiere den Band zuerst.
3. **Hörspiel- bzw. Anime-Tonspur**: Füge unter „Drama-/Anime-Tonspur“ Hörspiel-CD-Tracks oder Anime-Videos in Abspielreihenfolge hinzu und tippe auf „Transkribieren und zuordnen“. Fushi transkribiert die Sprache auf deinem Gerät und ordnet sie Seite für Seite dem Band zu, sodass die Seiten bei der Wiedergabe von selbst umblättern. Nicht zugeordnete Teile werden trotzdem abgespielt, nur ohne Hervorhebung. Dieser Weg braucht das Spracherkennungsmodell auf dem Gerät (wird beim ersten Mal in den Einstellungen heruntergeladen) und FFmpeg, aber **keinen KI-Anbieter**.

„Manga-Audio importieren“ in der Werkstatt und im Menü der Buchkarte registriert ein fertiges Audio-Manifest, das du schon hast.

## KI-Tagging + Synthese, Schritt für Schritt

Die Werkstatt zeigt vier Schritte, auf breiten Bildschirmen in einer Seitenleiste, auf schmalen oben, jeweils mit dem aktuellen Fortschritt:

1. **Zeilen erkennen**: OCR für den ganzen Band. Sie läuft im Hintergrund weiter, wenn du die Seite verlässt.
2. **Regieskript**: Tippe auf „Diesen Band annotieren“. Die KI betrachtet die Seitenbilder und markiert für jede Zeile **Sprecher**, **Art** (Erzähltext, Gedanke, gesprochen, Ruf, Gemurmel, überspringen …), **Ton** und **Lesereihenfolge**. OCR liefert Textblöcke oft in falscher Lesereihenfolge, und dieser Schritt bringt sie wieder in Ordnung. Soundeffekte und handschriftliche Randbemerkungen werden als „überspringen“ markiert. Bei einer Reihe mit mehreren Bänden übernimmt „Ganze Reihe annotieren“ die Figuren von Band zu Band. Danach öffnest du „Zeilen auf der Seite prüfen“: Dort stehen Zeilen mit „unbekanntem“ Sprecher und Zeilen, die die KI mit „Geringe Sicherheit“ markiert hat, zuerst, und du korrigierst die Sprecher anhand der Originalseite. **Zeilen, die du bearbeitest, bleiben erhalten, wenn der Band erneut annotiert wird.**
3. **Figuren & Stimmen**: Tippe auf „Stimmen zuweisen“ und wähle für jede Figur eine Stimme, auch für den Erzähltext. Die Auswahl wird standardmäßig für die **ganze Reihe** gespeichert, spätere Bände übernehmen sie also automatisch. Aktiviere „Nur dieser Band“, um nur den aktuellen Band zu ändern.
4. **Vorschau & Export**: Tippe auf „Diesen Band erzeugen“, um alles zu synthetisieren, oder auf „Ganze Reihe verarbeiten“. Danach kannst du die Zeilen im Studio einzeln abspielen.

### Einzelne Zeilen prüfen und neu erzeugen

- **Eine Zeile klingt falsch**: Öffne „Stimme dieser Zeile bearbeiten“, um Sprecher, Art, Ton und Intensität zu ändern. Du kannst auch einen „Vortragshinweis“ schreiben (zum Beispiel 「おずおずと」), den Stimmen, die Anweisungen verstehen, umsetzen, oder mit „Vorzulesenden Text eingeben“ einen OCR-Tippfehler korrigieren. Nur diese Zeile wird neu erzeugt, nicht der ganze Band.
- **Du willst eine andere Version**: „Neuer Seed“ erzeugt eine frische Version, die du dann „Behalten“ oder „Zurücksetzen“ kannst.
- **Zeilen, deren Synthese fehlgeschlagen ist**, stehen unter „Unvertonte Zeilen“ und sind im fertigen Audio vorerst stumm. Nutze „Mit anderer Stimme erneut versuchen“ (das nacheinander deine „Ausweichstimmen“ durchgeht), „Stimme wählen“ oder „Text eingeben“.

Auch Emotionen fließen in die Synthese ein. Stimmen mit Emotionssteuerung nutzen sie direkt, andere Stimmen drücken sie durch Änderung von Tempo, Tonhöhe und Lautstärke aus.

## Zuhören und Karten erstellen

- Sobald das Audio fertig ist, öffne den Band und tippe in der Reader-Symbolleiste auf „**Vorlesen**“. Es spielt das fertige Audio ab der Seite, auf der du gerade bist. Die Wiedergabeleiste hat einen Scrubber und den Schalter „Seiten folgen“: Schalte ihn aus, um selbst umzublättern, ohne dass das Audio springt.
- Fertiges Audio nutzt denselben Wiedergabekanal wie Hörbücher und läuft daher auch im Hintergrund weiter.
- Schlage während der Wiedergabe wie gewohnt nach und erstelle Karten. Das Satz-Audio der Karte stammt, wenn möglich, aus dieser vertonten Zeile.

Ohne fertiges Audio funktioniert „Vorlesen“ wie bisher: Einstimmige Synthese in Echtzeit, ganz ohne Werkstatt.

## Auf ein anderes Gerät umziehen: Audio-Manga-Pakete

„Manga-Audio-Paket exportieren“ in der Werkstatt bündelt Seitenbilder, OCR, Regieskript, fertiges Audio und die Besetzung der Reihe in einer Datei. Führe auf einem anderen Gerät „Manga-Audio-Paket importieren“ aus (in der Werkstatt oder im Manga-Importdialog), und es lässt sich sofort abspielen, ohne dass etwas neu erzeugt werden muss. Diese Pakete sind nur dafür gedacht, Audio zwischen **deinen eigenen Geräten** zu übertragen.

## Häufige Situationen

- **„Weise zuerst unter Einstellungen › KI der Manga-Audioregie einen KI-Anbieter zu“**: Der Funktion ist noch keine KI zugewiesen. Siehe die Tabelle oben.
- **„Die OCR wurde erneut ausgeführt; das Skript muss neu annotiert werden“**: Das Skript ist an OCR-Textblöcke gebunden. Nach einer erneuten Erkennung ändern sich die Blocknummern, also annotiere erneut und erzeuge danach neu (deine von Hand bearbeiteten Zeilen bleiben erhalten).
- **Die Erzeugung ist langsam**: Die Geschwindigkeit hängt ganz von der TTS-Engine ab. Online- und Systemstimmen sind schnell. Das große Modell von lokalem Irodori klingt am besten, braucht aber eine dedizierte GPU mit viel VRAM, und ein ganzer Band kann Stunden dauern. Die Erzeugung läuft in einer Hintergrundwarteschlange, du kannst also währenddessen etwas anderes tun.
- **Fushi liefert keine Figurenstimmen mit**: Alle Stimmen stammen aus TTS-Engines oder Stimmpaketen, die du selbst einrichtest.
