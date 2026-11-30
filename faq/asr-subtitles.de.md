---
title: "Mein Anime / Video hat keine japanischen Untertitel – kann Spracherkennung sie erzeugen?"
description: "Ja. Untertitel-Menü → \"Untertitel-Werkbank\" → \"Untertitel erzeugen\" im Fushi-Player lässt ein Sprachmodell auf dem Gerät die ganze Folge verarbeiten und erzeugt Textuntertitel, in denen du Wörter antippen und nachschlagen und Anki-Karten erstellen kannst. Nichts wird hochgeladen; beim ersten Mal wird ein Modell heruntergeladen (etwa 160 MB für das leichte japanische), und es funktioniert auf allen fünf Plattformen – nicht nur bei lokalen Videos, sondern auch bei Online-Streams, Web-Videos, DVD / Blu-ray und Dateien außerhalb der Bibliothek."
category: "Video"
order: 83
date: 2026-11-30
lang: de
---

Die ideale Kombination, um mit Anime Japanisch zu lernen, ist „Originalvideo + japanische Untertitel": Untertitel, die du zum Nachschlagen antippen und zu Karten mit dem Originalton und -bild der Zeile machen kannst. Doch viele Videos haben nirgends japanische Untertitel – unbekannte ältere Serien, Dramen, Varieté-Shows, von YouTube gespeicherte Interviews, selbst aufgenommene Vorlesungen. Fushis Antwort: Das Gerät „hört" selbst zu. Ein Spracherkennungsmodell (ASR) auf dem Gerät macht aus dem Dialog der ganzen Folge einen zeitgenauen Textuntertitel, den du wie jeden externen Untertitel verwendest.

Die kurze Antwort: **Es funktioniert, läuft komplett auf deinem Gerät, und es wird kein Audio hochgeladen.** Der Preis ist ein Modell-Download beim ersten Mal, etwas Wartezeit pro Folge und eine geringere Genauigkeit als bei einem von Menschen gemachten Untertitel. Wenn es einen fertigen Untertitel gibt, [such zuerst danach](/faq/subtitle-download.de) – das geht schneller und ist genauer; transkribiere, wenn es nichts zu finden gibt.

## Untertitel im Player erzeugen

1. Öffne das Video, gehe im Player ins **Untertitel**-Menü (die Gruppe der Untertitelspuren) und tippe auf **Untertitel-Werkbank**. Seit 3.4.0 ist das auf allen fünf Plattformen eine Vollbildseite: Auf einer Seite liegt das Referenzmaterial (das aktuelle Bild, eine zeilenweise Tabelle des ganzen Untertitels, Untertitel in anderen Sprachen zum selben Zeitpunkt), auf der anderen die Werkzeuge.
2. Tippe bei den Werkzeugen auf **Untertitel erzeugen** (die Beschreibung sagt, dass Spracherkennung Untertitel zum Nachschlagen und für Karten erstellt, mit optionaler KI-Korrektur und Speichern neben dem Video).
3. Im geöffneten Erzeugen-Panel:
   - **Sprache der Aufnahme**: die im Video gesprochene Sprache – bei Anime Japanisch. Die falsche Sprache liefert Kauderwelsch und ist die häufigste Ursache für Fehlschläge;
   - **Modell**: Jede Sprache hat ein Standardmodell; im Dropdown steht, ob es „Spezialisiert – am genauesten für diese Sprache" oder mehrsprachig ist, ob es für Smartphones oder Desktops passt und wie groß der Download ist;
   - **Beschleunigung**: standardmäßig „Automatisch (GPU, wenn verfügbar)" oder „Nur CPU".
4. Ist das Modell noch nicht heruntergeladen, tippe auf **Modell herunterladen** und dann auf **Transkription starten**. Das Panel zeigt Fortschritt, verstrichene Zeit, geschätzte Restzeit und die Geschwindigkeit relativ zur Echtzeit.
5. Nach Abschluss wird der Untertitel als externer Untertitel angehängt und ausgewählt, und in der Liste der Untertitelspuren erscheint ein neuer Eintrag. Tippe auf ein Wort im Untertitel, um es nachzuschlagen, und auf das Plus, um [eine Karte zu erstellen](/faq/first-card.de).

Du kannst zwischendurch **Pause** machen; der Fortschritt wird an Kontrollpunkten gespeichert, und **Transkription fortsetzen** macht später dort weiter, wo es aufgehört hat, statt von vorn zu beginnen. Der erzeugte Untertitel wird pro Folge gespeichert und ist beim nächsten Öffnen noch da.

Das Panel bietet außerdem optional **KI-Korrekturlesen**: Es erstellt zuerst ein Glossar der Eigennamen des Werks, korrigiert dann falsch verstandene Wörter und ergänzt Satzzeichen, wobei Zeilenzahl und Timing erhalten bleiben. Der erkannte Text geht an den Anbieter, den du unter „Einstellungen › KI" dem „Untertitel-Korrekturlesen" zugewiesen hast; beim ersten Einschalten wird erklärt, was gesendet wird. Lässt du es aus, wird nichts hochgeladen.

Welche Videos funktionieren: jede lokale Videodatei; seit 3.4.0 auch Online-Streams, in Webseiten abgespielte Videos, DVD- / Blu-ray-Discs und Dateien, die nicht in der Bibliothek liegen – Fushi holt die vollständige Tonspur der Folge und transkribiert sie lokal. Wenn du ein Video von einem anderen Gerät über die [Fushi-Verbindung](/faq/interconnect.de) schaust, schneidet der Host die vollständige Tonspur der Folge heraus und schickt sie herüber; die Transkription läuft lokal.

## Weitere Werkzeuge in der Untertitel-Werkbank

- **Japanisch aus zweisprachigen Untertiteln extrahieren**: Hast du nur einen chinesisch-japanischen zweisprachigen Untertitel, speichert es nur die japanischen Zeilen als neuen Untertitel und wechselt dorthin; das Original bleibt unberührt;
- **Mit Sprachmodell neu timen**: bringt jede Zeile zeitlich zum Ton, siehe „Neu timen" unten;
- **An eingebettete Untertitel ausrichten**: richtet einen externen Untertitel an der Text-Untertitelspur des Videos selbst aus.

Stören eingebrannte chinesische Untertitel, kann die „Untertitelmaske" in der Gruppe „Eingebrannte Untertitel" unter **Einstellungen → Video → Untertitel** sie abdecken; im Positionierungsmodus **Intelligent** findet sie den eingebrannten Text per OCR auf dem Gerät und deckt nur ab, solange Text im Bild ist. Fushis eigene Untertitel erscheinen weiterhin über der Maske.

## Wie groß sind die Modelle und wo liegen sie

Die Modelle sind nach Sprache getrennt; du lädst nur herunter, was du brauchst:

- **Japanisch** nutzt das k2-v2-Modell von ReazonSpeech, ein spezielles Japanisch-Modell. Smartphones und Computer ohne nutzbare GPU verwenden die int8-quantisierte Version mit insgesamt etwa 160 MB; unter Windows mit nutzbarer GPU kommt die fp32-Version zum Einsatz, deren Encoder allein etwa 590 MB hat.
- **Englisch, Mandarin, Kantonesisch, Koreanisch, Russisch, Vietnamesisch und Thai** haben je ein eigenes Modell.
- **Deutsch, Spanisch, Französisch, Italienisch, Niederländisch, Portugiesisch, Türkisch, Indonesisch und Arabisch** teilen sich ein mehrsprachiges Modell (Omnilingual, in der Größenordnung von 1 GB) – breite Abdeckung, aber pro Sprache weniger genau als ein spezielles Modell; das Panel kennzeichnet es mit „Groß – am besten mit Desktop-GPU".

Heruntergeladene Modelle verwaltest du unter **Einstellungen → Modelle → Spracherkennungsmodelle**: Pro Sprache steht, ob sie heruntergeladen ist und wie viel Platz sie belegt, wie viel sie braucht oder dass sie nur teilweise heruntergeladen ist. Lösche nicht genutzte Modelle, um Platz freizugeben; beim nächsten Transkribieren dieser Sprache wirst du aufgefordert, sie erneut herunterzuladen. Ist eine Modelldatei beschädigt und nicht lesbar, entfernt Fushi sie automatisch und bittet dich, sie erneut herunterzuladen.

Wenn du gern mit Modellen herumexperimentierst, bietet das Panel auch **Lokales Modell hinzufügen…**: Wähle einen Ordner mit einem sherpa-onnx-Export (das Trio aus encoder / decoder / joiner oder ein einzelnes CTC-Modell, plus tokens.txt). Die Dateien bleiben, wo sie sind, und werden nicht kopiert.

## Wie lange dauert eine Folge

Das hängt vom Gerät und der Beschleunigung ab. Grob:

- **Windows mit dedizierter GPU**: Automatisch führt das fp32-Modell auf der GPU (DirectML) aus, die schnellste Kombination. Das Panel zeigt „Läuft auf …", sodass du siehst, ob GPU oder CPU arbeitet, und sagt dir, wenn die GPU nicht verfügbar war und auf die CPU ausgewichen wurde;
- **macOS / Windows ohne GPU / Linux**: Automatisch nutzt int8 auf der CPU, was schnell genug ist. macOS bietet auch die Beschleunigungsoption **CoreML (FP32)**, die im Test beim japanischen Modell aber nicht unbedingt schneller als die CPU war und daher nicht der Standard ist;
- **Android / iOS**: Das leichte japanische Modell läuft auch auf Smartphones, aber merklich langsamer und mit mehr Akkuverbrauch und Wärme – schließ das Ladegerät an und lass es laufen. Das große mehrsprachige Modell ist mit „Groß – läuft auf Smartphones, aber langsam" gekennzeichnet.

Die Angabe „×N Geschwindigkeit" im Panel ist die aktuelle Geschwindigkeit relativ zur Audiolänge; ein Blick genügt, um die Wartezeit einzuschätzen.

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

## Du hast schon einen Untertitel, der nur nicht synchron ist? Nimm „Neu timen"

Hast du einen japanischen Untertitel, dessen Timing nicht zu dieser Videoversion passt (BD- vs. WEB-Schnitt oder ein Bildratenunterschied, der mit der Zeit weiter abdriftet), musst du nicht von Grund auf transkribieren. **Mit Sprachmodell neu timen** in der Untertitel-Werkbank hört die Folge ab und korrigiert anhand der Erkennung als Referenz das Timing jeder Zeile – **ohne ein einziges Zeichen des Textes oder seine Reihenfolge zu ändern** – und speichert das Ergebnis als neuen Untertitel, die Originaldatei bleibt unangetastet. Passen nur wenige Zeilen, sagt es dir, du sollst die gesprochene Sprache prüfen und ob dieser Untertitel zu dieser Folge gehört. Weitere Wege, das Timing zu korrigieren: [Untertitel passen nicht zum Bild](/faq/subtitle-sync.de).

## Hörbücher nutzen dieselbe Transkription

Dieselbe Transkription auf dem Gerät treibt auch Hörbücher an: Beim Import eines Hörbuchs kannst du Untertitel auf dem Gerät erzeugen, die dann mit dem Text abgeglichen werden und die zeilenweise Hervorhebung ermöglichen – siehe [So funktionieren Hörbücher](/faq/audiobook.de).

Wenn du Fushi noch nicht hast, hol es dir auf der [Download-Seite](/de/download); die Transkription auf dem Gerät funktioniert unter Android, iOS, Windows, macOS (Apple Silicon) und Linux.
