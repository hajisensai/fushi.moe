---
title: "Mein Anime / Video hat keine japanischen Untertitel – kann Spracherkennung sie erzeugen?"
description: "Ja. Untertitel-Menü → \"Untertitel-Werkbank\" → \"Untertitel erzeugen\" im Fushi-Player lässt ein Sprachmodell auf dem Gerät die ganze Folge verarbeiten und erzeugt Textuntertitel, in denen du Wörter antippen und nachschlagen und Anki-Karten erstellen kannst. Nichts wird hochgeladen; beim ersten Mal wird ein Modell heruntergeladen (etwa 625 MB für das japanische Videomodell), und es funktioniert auf allen fünf Plattformen – nicht nur bei lokalen Videos, sondern auch bei Online-Streams, Web-Videos, DVD / Blu-ray und Dateien außerhalb der Bibliothek."
category: "Video"
order: 83
date: 2026-11-30
lang: de
---

Die ideale Kombination, um mit Anime Japanisch zu lernen, ist „Originalvideo + japanische Untertitel": Untertitel, die du zum Nachschlagen antippen und zu Karten mit dem Originalton und -bild der Zeile machen kannst. Doch viele Videos haben nirgends japanische Untertitel – unbekannte ältere Serien, Dramen, Varieté-Shows, von YouTube gespeicherte Interviews, selbst aufgenommene Vorlesungen. Fushis Antwort: Das Gerät „hört" selbst zu. Ein Spracherkennungsmodell (ASR) auf dem Gerät macht aus dem Dialog der ganzen Folge einen zeitgenauen Textuntertitel, den du wie jeden externen Untertitel verwendest.

Die kurze Antwort: **Es funktioniert, läuft komplett auf deinem Gerät, und es wird kein Audio hochgeladen.** Der Preis ist ein Modell-Download beim ersten Mal, etwas Wartezeit pro Folge und eine geringere Genauigkeit als bei einem von Menschen gemachten Untertitel. Wenn es einen fertigen Untertitel gibt, [such zuerst danach](/faq/subtitle-download.de) – das geht schneller und ist genauer; transkribiere, wenn es nichts zu finden gibt.

## Untertitel im Player erzeugen

1. Öffne das Video, gehe im Player ins **Untertitel**-Menü (die Gruppe der Untertitelspuren) und tippe auf **Untertitel-Werkbank**. Seit 3.4.0 ist das auf allen fünf Plattformen eine Vollbildseite: Auf einer Seite liegt das Referenzmaterial (das aktuelle Bild, eine zeilenweise Tabelle des ganzen Untertitels, Untertitel in anderen Sprachen zum selben Zeitpunkt), auf der anderen die Werkzeuge.
2. Ganz oben bei den Werkzeugen steht **Untertitel erzeugen**, dessen Optionen direkt in der Werkbank eingebettet sind:
   - **Ziel**: die aktuelle Folge;
   - **Untertiteldatei speichern**: standardmäßig an; es schreibt `<Videoname>.<Sprache>.srt` neben das Video, damit auch andere Player sie nutzen können (bei Online-Streams, Discs und anderen Quellen, neben die nicht geschrieben werden kann, landet sie in Fushis eigenem Untertitelordner);
   - **Sprache**: nur **Japanisch** und **Mandarin**; Fushi wählt eine anhand der Inhaltssprache des Videos, der Tags der Tonspur oder der abgerufenen Metadaten vor;
   - **Sprachmodell**: ob das Videosprachmodell dieser Sprache heruntergeladen ist; falls nicht, tippe auf **Modell herunterladen**;
   - **Segmentierung**: siehe „Was macht MOSS unter ‚Japanische Videountertitel‘?“ unten;
   - **KI-Korrekturlesen**: siehe unten.
3. Tippe auf **Starten**. Das Panel zeigt den Fortschritt Phase für Phase; du kannst zwischendurch **Abbrechen**, und **Fortsetzen** macht später bei den bereits abgeschlossenen Schritten weiter.
4. Nach Abschluss wird der Untertitel als externer Untertitel angehängt und ausgewählt, und in der Liste der Untertitelspuren erscheint ein neuer Eintrag. Tippe auf ein Wort im Untertitel, um es nachzuschlagen, und auf das Plus, um [eine Karte zu erstellen](/faq/first-card.de).

In einigen Fällen (zum Beispiel wenn die Tonspur des aktuellen Blu-ray-Titels nicht gelesen werden kann) zeigt die Werkbank keine eingebetteten Optionen, sondern nur eine Zeile **Untertitel erzeugen**; ein Tippen darauf erklärt den Grund oder öffnet direkt das unten beschriebene Transkriptions-Panel.

### Nicht Japanisch oder Mandarin? Schalte „Untertiteldatei speichern“ aus

Ist **Untertiteldatei speichern** aus, behält Untertitel erzeugen nur **Ziel**, **Untertiteldatei speichern** und **KI-Korrekturlesen**, und **Starten** öffnet das Panel **Transkription auf dem Gerät**. Dieser Weg ist für die Nutzung innerhalb von Fushi gedacht und unterstützt mehr Sprachen und Engines; danach kannst du im Transkriptions-Panel mit **Untertiteldatei exportieren** trotzdem eine Datei speichern:

- **Sprache der Aufnahme**: die im Video gesprochene Sprache. Die falsche Sprache liefert Kauderwelsch und ist die häufigste Ursache für Fehlschläge;
- **Modell**: Jede Sprache hat ein Standardmodell; im Dropdown steht, ob es „Spezialisiert – am genauesten für diese Sprache" oder mehrsprachig ist, ob es für Smartphones oder Desktops passt und wie groß der Download ist;
- **Beschleunigung**: standardmäßig „Automatisch“ oder „Nur CPU“.

Ist das Modell noch nicht heruntergeladen, tippe auf **Modell herunterladen** und dann auf **Transkription starten**. Das Panel zeigt Fortschritt, verstrichene Zeit, geschätzte Restzeit und die Geschwindigkeit relativ zur Echtzeit. Du kannst zwischendurch **Pause** machen; der Fortschritt wird an Kontrollpunkten gespeichert, und **Transkription fortsetzen** macht später dort weiter, wo es aufgehört hat, statt von vorn zu beginnen. Der erzeugte Untertitel wird pro Folge gespeichert und ist beim nächsten Öffnen noch da.

Die Modellliste des Transkriptions-Panels enthält außerdem **Cloud (Whisper API)**: Es lädt das Audio zu dem Anbieter hoch, den du unter „Einstellungen › KI“ der „Cloud-Transkription“ zugewiesen hast, und dieser stellt es dir in Rechnung; wählst du es nicht, wird kein Audio hochgeladen.

**KI-Korrekturlesen** ist optional. Bei eingeschaltetem Speichern der Untertiteldatei erstellt es zuerst ein Glossar der Eigennamen des Werks, korrigiert dann Namen und falsch verstandene Wörter und ergänzt Satzzeichen; bei ausgeschaltetem Speichern korrigiert die KI nach der Transkription Tippfehler und Satzzeichen. Keines von beiden ändert Zeilenzahl oder Timing; beide senden den erkannten Text an den Anbieter, den du unter „Einstellungen › KI“ dem „Untertitel-Korrekturlesen“ zugewiesen hast, und erklären beim ersten Einschalten, was gesendet wird; lässt du es aus, wird nichts hochgeladen.

Welche Videos funktionieren: jede lokale Videodatei; seit 3.4.0 auch Online-Streams, in Webseiten abgespielte Videos, DVD- / Blu-ray-Discs und Dateien, die nicht in der Bibliothek liegen – Fushi holt die vollständige Tonspur der Folge und erzeugt den Untertitel lokal.

Wenn du ein Video von einem anderen Gerät über die [Fushi-Verbindung](/faq/interconnect.de) schaust, gibt es zwei Fälle:

- **Untertiteldatei speichern an** (der Standard): Die gesamte Erzeugung läuft auf dem Host, der das Video hat, und das Panel sagt „Läuft auf `<Host>`“. Sprachmodell, MOSS und KI-Korrekturlesen sind die des Hosts (das KI-Korrekturlesen nutzt den Anbieter, der auf dem Host dem „Untertitel-Korrekturlesen“ zugewiesen ist); der Untertitel wird neben das Video auf dem Host geschrieben, dann zurückgeholt und bei dir als externer Untertitel angehängt. Ist Fushi auf dem Host zu alt, bittet das Panel dich, zuerst den Host zu aktualisieren.
- **Untertiteldatei speichern aus**: Der Host schneidet die vollständige aktuelle Tonspur der Folge heraus und schickt sie herüber, und sie wird im Transkriptions-Panel auf diesem Gerät transkribiert.

Außerdem gilt unabhängig davon, wo das Video liegt: Bietet ein gekoppelter Interconnect-Host Transkription an, erhält das Transkriptions-Panel eine Auswahl **Ausführen auf**: **Dieses Gerät** oder „`<Host>` (Interconnect-Host)“, wodurch das Audio zum Transkribieren an diesen Host übergeben wird.

## Weitere Werkzeuge in der Untertitel-Werkbank

- **Japanisch aus zweisprachigen Untertiteln extrahieren**: Hast du nur einen chinesisch-japanischen zweisprachigen Untertitel, speichert es nur die japanischen Zeilen als neuen Untertitel und wechselt dorthin; das Original bleibt unberührt;
- **Mit Sprachmodell neu timen**: bringt jede Zeile zeitlich zum Ton, siehe „Neu timen" unten;
- **An eingebettete Untertitel ausrichten**: richtet einen externen Untertitel an der Text-Untertitelspur des Videos selbst aus.

Stören eingebrannte chinesische Untertitel, kann die „Untertitelmaske" in der Gruppe „Eingebrannte Untertitel" unter **Einstellungen → Video → Untertitel** sie abdecken; im Positionierungsmodus **Intelligent** findet sie den eingebrannten Text per OCR auf dem Gerät und deckt nur ab, solange Text im Bild ist. Fushis eigene Untertitel erscheinen weiterhin über der Maske.

## Wie groß sind die Modelle und wo liegen sie

Die Modelle sind nach Sprache getrennt; du lädst nur herunter, was du brauchst:

- **Japanisch** bei Videos nutzt NVIDIA Parakeet TDT-CTC 0.6B ja, ein spezielles Japanisch-Modell: Bei Anime und anderem Ton, der mit Musik und Geräuschen gemischt ist, liegt seine Lesefehlerrate etwa halb so hoch wie die von ReazonSpeech. Smartphones und Computer ohne nutzbare GPU verwenden die int8-quantisierte Version mit etwa 625 MB; unter Windows mit einer GPU mit mindestens 4 GB Grafikspeicher kommt die fp32-Version zum Einsatz, etwa 2,5 GB. ReazonSpeechs k2-v2 (als int8 etwa 160 MB) ist das Japanisch-Modell für saubere Sprache wie Hörbücher.
- **Englisch, Mandarin, Kantonesisch, Koreanisch, Russisch, Vietnamesisch und Thai** haben je ein eigenes Modell.
- **Deutsch, Spanisch, Französisch, Italienisch, Niederländisch, Portugiesisch, Türkisch, Indonesisch und Arabisch** teilen sich ein mehrsprachiges Modell (Omnilingual, in der Größenordnung von 1 GB) – breite Abdeckung, aber pro Sprache weniger genau als ein spezielles Modell; das Transkriptions-Panel kennzeichnet es mit „Groß – am besten mit Desktop-GPU".

Heruntergeladene Modelle verwaltest du unter **Einstellungen → Modelle → Spracherkennungsmodelle**: Pro Sprache steht, ob sie heruntergeladen ist und wie viel Platz sie belegt, wie viel sie braucht oder dass sie nur teilweise heruntergeladen ist. Lösche nicht genutzte Modelle, um Platz freizugeben; beim nächsten Transkribieren dieser Sprache wirst du aufgefordert, sie erneut herunterzuladen. Ist eine Modelldatei beschädigt und nicht lesbar, entfernt Fushi sie automatisch und bittet dich, sie erneut herunterzuladen. Schlägt ein Download fehl oder wird nie fertig, siehe [Ein Modell lässt sich nicht herunterladen](/faq/model-download.de).

Wenn du gern mit Modellen herumexperimentierst, bietet das Transkriptions-Panel auch **Lokales Modell hinzufügen…**: Wähle einen Ordner mit einem sherpa-onnx-Export (das Trio aus encoder / decoder / joiner oder ein einzelnes CTC-Modell, plus tokens.txt). Die Dateien bleiben, wo sie sind, und werden nicht kopiert.

## Wie lange dauert eine Folge

Das hängt vom Gerät und der Beschleunigung ab. Grob:

- **Windows mit dedizierter GPU**: Automatisch führt das fp32-Modell auf der GPU (DirectML) aus, die schnellste Kombination. Das Transkriptions-Panel zeigt „Läuft auf …", sodass du siehst, ob GPU oder CPU arbeitet, und sagt dir, wenn die GPU nicht verfügbar war und auf die CPU ausgewichen wurde;
- **macOS / Windows ohne GPU / Linux**: Automatisch nutzt int8 auf der CPU, was schnell genug ist. macOS bietet auch die Beschleunigungsoption **CoreML (FP32)**, die im Test beim japanischen Modell aber nicht unbedingt schneller als die CPU war und daher nicht der Standard ist;
- **Android / iOS**: Das leichte japanische Modell läuft auch auf Smartphones, aber merklich langsamer und mit mehr Akkuverbrauch und Wärme – schließ das Ladegerät an und lass es laufen. Das große mehrsprachige Modell ist mit „Groß – läuft auf Smartphones, aber langsam" gekennzeichnet.

Die Angabe „×N Geschwindigkeit" im Transkriptions-Panel ist die aktuelle Geschwindigkeit relativ zur Audiolänge; ein Blick genügt, um die Wartezeit einzuschätzen.

Unter iOS 26 / macOS 26 enthält die Modellliste außerdem **Systemsprache (Apple)**: Sie nutzt das systemeigene Sprachmodell, statt Fushis Modell herunterzuladen, wobei das System bei der ersten Nutzung einer Sprache dennoch eigene Sprachdaten herunterlädt (vom System verwaltet und zwischen Apps geteilt). Diese Engine kann mitten in einer Datei nicht pausieren; beim Stoppen geht der Fortschritt der aktuellen Datei verloren.

## Wie genau ist es, und wann wird es schlechter

Spracherkennung ist keine menschliche Transkription – stelle deine Erwartungen darauf ein:

- Szenen mit **klarem Dialog und leiser Musik** (Slice-of-Life-Anime, Dramen, Interviews, podcastartige Inhalte) werden genau erkannt; Alltagswortschatz stimmt im Grunde und reicht zum Nachschlagen und für Karten mehr als aus;
- Szenen mit **lauter Musik und Soundeffekten** (Kämpfe, OP / ED, Einlagesongs) lassen eher Zeilen aus oder erkennen Zeichen falsch;
- **Sich überlappendes Sprechen, Schreien, Dialekte und Nuscheln** leiden ebenfalls;
- Namen, Eigennamen und erfundene Wörter werden oft als Homophon geschrieben – nachschlagen könntest du sie ohnehin nicht, daher spielt das kaum eine Rolle;
- Von Liedern solltest du nicht viel erwarten.

Praktische Tipps:

- **Wähle die richtige Sprache** – die falsche ist der übliche Grund für „es kam Kauderwelsch heraus";
- Schalte bei Blu-rays / Filmen mit mehreren Tonspuren den Player zuerst auf die japanische Spur; Fushi transkribiert die aktuell gewählte Tonspur;
- Prüfe vor dem Erstellen einer Karte, ob die Zeile mit dem Gehörten übereinstimmt; steckt ein falsches Zeichen drin, korrigiere es vor dem Speichern im Karteneditor, statt einen Erkennungsfehler zu lernen;
- Die Zeilen eines erzeugten Untertitels werden an Sprechpausen geschnitten, ihre Längen unterscheiden sich daher von einem menschlich gemachten Untertitel – das ist normal.

## Was macht MOSS unter „Japanische Videountertitel“?

Bevor das Sprachmodell eine Folge transkribieren kann, muss der Ton in kurze Stücke geschnitten werden. Dieser Schritt heißt **Segmentierung**. Wie das geschieht, wählst du unter **Einstellungen → Modelle → Japanische Videountertitel**, und das Erzeugen-Panel hat dieselbe Auswahl **Segmentierung**:

- **Gleitendes Fenster**: schneidet den Ton in feste 15-Sekunden-Fenster. Es funktioniert auf jedem Gerät, aber die Schnitte ignorieren, wer spricht und wo ein Satz endet;
- **MOSS**: ein eigenes Modell, MOSS-Transcribe-Diarize (über audio.cpp ausgeführt), hört sich zuerst die ganze Folge an und teilt sie in Sätze auf, die nach Sprecher beschriftet sind; das japanische Videomodell Parakeet transkribiert sie dann einzeln. Den Text, den MOSS selbst gehört hat, behält es als zweiten Entwurf, mit dem die KI-Korrektur vergleicht, wenn sie aktiviert ist;
- **Automatisch** (Standard): nutzt MOSS, wenn dieser Computer es ausführen kann und die MOSS-Dateien schon heruntergeladen sind, sonst das gleitende Fenster, und das Panel sagt, warum MOSS nicht verwendet wurde (zum Beispiel „MOSS nicht verfügbar: das MOSS-Modell ist nicht heruntergeladen“). Wählst du **MOSS** ausdrücklich und es kann nicht laufen, bricht das Erzeugen mit einem Fehler ab, statt stillschweigend auszuweichen.

MOSS ist nicht auf Japanisch beschränkt: Es segmentiert beide Optionen unter **Sprache** im Erzeugen-Panel, **Japanisch** und **Mandarin**. Bei Mandarin transkribiert statt Parakeet das Modell X-ASR zipformer die von MOSS geschnittenen Sätze.

Warum es sich lohnt: In Tests mit 12 Anime-Folgen war der Wechsel vom gleitenden Fenster zur MOSS-Segmentierung der größte einzelne Genauigkeitsgewinn (die Lesefehlerrate vor der KI-Korrektur sank von etwa 14 % auf etwa 11 %), und die Zeilen brechen dort um, wo der Dialog es tut.

Welche Geräte es nutzen können:

- **Windows mit NVIDIA-Grafikkarte**: RTX-20-Serie oder neuer mit Treiber R580 oder neuer; Automatisch führt es auf CUDA aus;
- **Linux (x64)**: Wird eine GPU erkannt, führt Automatisch es auf Vulkan aus;
- Unter Windows mit AMD- oder Intel-Grafikkarte kannst du unter **MOSS-Backend** manuell Vulkan (ungetestet) oder CPU wählen;
- **macOS, Android und iOS** haben kein MOSS und nutzen immer das gleitende Fenster. Läuft das Erzeugen auf einem gekoppelten Host (das Panel sagt „Läuft auf …“), hängt es von der Grafikkarte dieses Hosts ab, ob MOSS verwendet wird.

MOSS ist ein eigener Download und im Spracherkennungsmodell nicht enthalten: Tippe unter **Einstellungen → Modelle → Japanische Videountertitel** oder unter **Segmentierung** im Erzeugen-Panel auf **MOSS herunterladen**. Unter Windows mit CUDA sind es etwa 2 GB einschließlich der CUDA-Laufzeit, mit Vulkan oder CPU etwa 1,2 GB. Wenn du es nicht mehr nutzt, gibt **MOSS-Dateien löschen** den Platz wieder frei.

## Du hast schon einen Untertitel, der nur nicht synchron ist? Nimm „Neu timen"

Hast du einen japanischen Untertitel, dessen Timing nicht zu dieser Videoversion passt (BD- vs. WEB-Schnitt oder ein Bildratenunterschied, der mit der Zeit weiter abdriftet), musst du nicht von Grund auf transkribieren. **Mit Sprachmodell neu timen** in der Untertitel-Werkbank hört die Folge ab und korrigiert anhand der Erkennung als Referenz das Timing jeder Zeile – **ohne ein einziges Zeichen des Textes oder seine Reihenfolge zu ändern** – und speichert das Ergebnis als neuen Untertitel, die Originaldatei bleibt unangetastet. Passen nur wenige Zeilen, sagt es dir, du sollst die gesprochene Sprache prüfen und ob dieser Untertitel zu dieser Folge gehört. Weitere Wege, das Timing zu korrigieren: [Untertitel passen nicht zum Bild](/faq/subtitle-sync.de).

## Hörbücher nutzen dieselbe Transkription

Dieselbe Transkription auf dem Gerät treibt auch Hörbücher an: Beim Import eines Hörbuchs kannst du Untertitel auf dem Gerät erzeugen, die dann mit dem Text abgeglichen werden und die zeilenweise Hervorhebung ermöglichen – siehe [So funktionieren Hörbücher](/faq/audiobook.de).

Wenn du Fushi noch nicht hast, hol es dir auf der [Download-Seite](/de/download); die Transkription auf dem Gerät funktioniert unter Android, iOS, Windows, macOS (Apple Silicon) und Linux.
