---
title: "Kann ich die Galgames von meinem PC auf dem Handy oder iPad spielen und dabei Wörter nachschlagen und Karten erstellen?"
description: "Ja, mit dem Spiele-Streaming von Fushi (experimentell): Das Spiel und der Text-Hook bleiben auf dem Windows-PC, während Bild, Ton und Dialoge an ein gekoppeltes Handy oder Tablet gestreamt werden. Tippe auf den Dialog, um Wörter nachzuschlagen (mit den Wörterbüchern des PCs) und Karten zu erstellen (der PC erzeugt sie und schreibt sie in seine eigene Fushi-Wiederholung oder in Anki). Touch- und Gamepad-Eingaben gehen zurück ans Spiel, und du kannst PC-Spiele sogar per Handy aus der Ferne starten."
category: "Spiele"
order: 87.5
date: 2026-11-30
lang: de
---

Das Text-Hooking für Galgames funktioniert nur unter Windows (siehe [Wie hake ich ein Galgame in Fushi ein?](/faq/galgame.de)), aber viele spielen lieber im Liegen mit dem Handy oder einem iPad. Genau dafür ist das **Spiele-Streaming** von Fushi gedacht: Das Spiel läuft weiter auf dem PC, der Hook erfasst weiterhin die Dialoge auf dem PC, und Fushi schickt Bild und Ton des Spielfensters zusammen mit den abgefangenen Dialogen an ein anderes Gerät. Dort siehst und hörst du das Spiel, tippst auf Wörter, um sie nachzuschlagen und Karten zu erstellen, und deine Touch- und Gamepad-Eingaben werden an das Spiel auf dem PC zurückgeschickt.

Die Funktion ist derzeit **experimentell**: Bild und Ton, Dialog-Synchronisierung und Nachschlagen wurden mit echten Spielen auf Android-Geräten getestet, aber die durchgehende Prüfung, ob Eingaben tatsächlich ankommen, sowie Fernstart und das echte Schreiben von Karten sind noch nicht vollständig abgeschlossen. Problemberichte sind über das [Feedback](/faq/feedback.de) willkommen.

## Wie funktioniert das, und wer macht was?

Wenn du die Aufgabenteilung kennst, ersparst du dir viel Verwirrung:

- **Der Windows-PC (Host)**: führt das Spiel aus, injiziert den Hook, nimmt Bild des Spielfensters und Spielton auf, hält die Wörterbücher bereit – und erstellt die Karten und schreibt sie in das Ziel des PCs (standardmäßig Fushi-Wiederholung, oder das mit dem PC verbundene Anki, wenn du Anki nutzt);
- **Das Handy / Tablet (Empfänger)**: zeigt nur das Bild, spielt den Ton ab, zeigt den Dialog an und sendet Eingaben. Auf dem Empfänger müssen **keine Wörterbücher installiert sein** – das angetippte Wort wird an den PC geschickt, mit den Wörterbüchern des PCs nachgeschlagen und das Ergebnis zurückgesendet;
- **Die Verbindung**: Die beiden Geräte werden per [Fushi Interconnect](/faq/interconnect.de) gekoppelt, handeln über eine verschlüsselte Verbindung alles aus und streamen Bild und Ton dann direkt über das **lokale Netzwerk**. Streaming über das Internet wird derzeit nicht unterstützt (es gibt keinen Relay-Server), Handy und PC müssen also im selben LAN sein.

Gestreamt wird **dieses eine Spielfenster**, nicht der ganze Desktop: Der Stream läuft weiter, wenn andere Fenster das Spiel verdecken (beim Minimieren stoppt er). Ein Stream bedient jeweils ein empfangendes Gerät.

## Welche Geräte können Empfänger sein?

Das Modul „Spiele“ gibt es je nach Plattform in zwei Formen:

- **Windows**: die lokale Spielebibliothek plus der Text-Hook-Arbeitsbereich; die Spieleseite hat außerdem einen Bereich **Stream**, sodass ein Windows-PC als Empfänger für einen anderen Windows-PC dienen kann;
- **Android, iOS / iPadOS, macOS** (und der Linux-Build): Das Modul „Spiele“ ist der Streaming-Client mit dem Untertitel „Starte Spiele auf deinem PC und streame sie hierher“.

Der Host ist also immer ein Windows-PC, der Empfänger kann ein Handy, ein Tablet oder ein Mac sein. Android-Geräte mit zweitem Display (Dual-Screen-Handhelds wie das AYN Thor oder ein Handy mit angeschlossenem Monitor) können unter „Steuerung konfigurieren“ außerdem „Zweiter Bildschirm“ auf „Automatisch“ stellen: Das Spiel füllt dann diesen Bildschirm, und die aktuelle Zeile samt Wörterbuch wandert auf den anderen. Dem iOS-Build fehlen aus Gründen der App-Store-Konformität einige Online-Funktionen (siehe [Was fehlt in der iOS-Version?](/faq/ios-limits.de)), der Spiele-Streaming-Client bleibt aber erhalten.

## Wie verbinde ich mich beim ersten Mal?

1. **Koppeln**: Koppele Handy und PC wie in [Fushi Interconnect](/faq/interconnect.de) beschrieben. Wenn auf der Spieleseite des Empfängers steht, dass noch kein gekoppelter Windows-Host vorhanden ist, tippe auf **Interconnect-Einstellungen öffnen**.
2. **Verschlüsselung am Host einschalten**: Aktiviere in den Interconnect-Einstellungen unter Windows **Interconnect-Verschlüsselung (HTTPS/TLS)**. Ohne sie meldet der Empfänger, dass auf dem Host HTTPS ausgeschaltet ist.
3. **Das Modul „Spiele“ am Host eingeschaltet lassen**: Auf der Windows-Seite muss das Modul „Spiele“ aktiviert sein, sonst meldet der Empfänger, dass der Host keine Spielebibliothek hat.
4. **Streaming am PC starten**: Starte ein Spiel wie gewohnt mit **Starten und aufnehmen** (gestreamt werden kann erst, wenn der Hook verbunden ist – andernfalls wirst du aufgefordert, zuerst ein Spiel mit aktiver Hook-Sitzung zu starten) und drücke dann im Aufnahme-Arbeitsbereich auf **Streaming starten**; der Status wechselt zu „Streaming ist aktiviert. Warte auf ein gekoppeltes Gerät.“
5. **Am Handy beitreten**: Öffne die Seite **Spiele** des Empfängers. Sie listet jeden Host („Online · N Spiele“) und die Sitzungen auf, die **gerade streamen** – tippe auf **Beitreten**.

In den Interconnect-Einstellungen von Fushi gibt es außerdem den Eintrag „Spiel-Stream beitreten“.

## PC-Spiele direkt vom Handy starten

Wenn du nicht jedes Mal zum PC laufen und „Starten und aufnehmen“ drücken willst, schalte in den Interconnect-Einstellungen unter Windows **Remote-Start erlauben** ein (standardmäßig aus): Gekoppelte Geräte können dann ein Spiel aus der Bibliothek des Hosts auswählen und es direkt starten und streamen. Das Handy zeigt nacheinander „Spiel wird gestartet…“, „Warte auf das Spielfenster…“ und „Verbindung zum Stream wird hergestellt…“ an.

Einige häufige Meldungen:

- „Remote-Start ist auf diesem Host ausgeschaltet“: Schalte den oben genannten Schalter am PC ein; auch ohne ihn kannst du weiterhin Streams beitreten, die am PC gestartet wurden;
- „Der Host führt bereits ein anderes Spiel aus“: Es läuft immer nur ein Spiel – schließe es am PC oder tritt einfach seinem Stream bei;
- „Dem Host fehlt sein Aufnahme-Helfer“: Fushi muss auf dem PC neu installiert oder aktualisiert werden;
- „Das Spiel wurde gestartet, aber sein Fenster ist nicht rechtzeitig erschienen“: Das passiert bei Spielen mit Launcher, Update-Hinweis oder langer Ladezeit; schau am PC nach.

Eine per Fernstart gestartete Sitzung ist für das Gerät reserviert, das sie gestartet hat.

## Wie spiele, schlage ich nach und erstelle Karten auf dem Handy?

- **Dialog**: Neben dem Bild liegt das Feld **Aktuelle Zeile** – im Querformat als seitliche Leiste, im Hochformat als Feld unten. Du kannst die Größe per Ziehen ändern oder es mit „Wörterbuch ein- oder ausblenden“ einklappen, um nur das Bild zu sehen.
- **Nachschlagen**: Tippe auf ein Zeichen in der Zeile, und der Text ab dieser Stelle wird an die Wörterbücher des PCs übergeben; das Popup ist dasselbe wie bei Video-Untertiteln. Mit angeschlossener Tastatur kannst du den Cursor auch durch die Zeile bewegen und mit Enter nachschlagen.
- **Karten erstellen**: Tippe im Ergebnis auf das Plus, und die Karte wird vom **PC** erstellt und in das **Ziel des PCs** (Fushi-Wiederholung oder Anki) geschrieben – du siehst „Karte auf dem Host erstellt“. Die Karte verwendet den Screenshot, der zu dieser Zeile aufgenommen wurde, und deren Stimme (falls vorhanden); gibt es keine passende Stimme, wird die Karte ohne Satz-Audio geschrieben, nie mit der Stimme einer anderen Zeile. Ist die Zeile schon lange vorbei, wirst du darauf hingewiesen, dass sie auf dem Host abgelaufen ist, und aufgefordert, die aktuelle Zeile nachzuschlagen.
- **Touch**: Es gibt zwei Modi, die du über das Menü umschaltest – **direkte Berührung** (wo du berührst, wird im Spiel geklickt; ein Zwei-Finger-Tipp ist ein Rechtsklick, ein Zwei-Finger-Zug scrollt) und **Trackpad** (den Cursor bewegen wie auf einem Laptop-Trackpad, Tippen für Linksklick).
- **Gamepad**: Ein Bildschirm-Gamepad lässt sich einblenden („Steuerung ein- oder ausblenden“), und unter **Steuerung konfigurieren** kannst du die Tasten nur für diese Streaming-Sitzung neu belegen; physische Gamepads und Hardware-Tastaturen funktionieren ebenfalls, und es gibt eine Bildschirmtastatur. Manche Spiele akzeptieren keine Touch-Klicks – dann wirst du aufgefordert, die Pad-Tasten zu benutzen. Der Chip „Spiel / Nachschlagen“ auf dem Bildschirm schaltet um, was das Gamepad bewirkt: Im Modus **Nachschlagen** bewegt ←→ durch die Zeile, A schlägt nach, ↑↓ wechselt Einträge, Y erstellt eine Karte, X spielt Audio ab und B geht zurück zum Spiel.
- **Ton**: Du kannst den Spielton jederzeit stummschalten oder abspielen; die Stream-Einstellungen enthalten außerdem **Stream-Lautstärke** (verstärkt leisen Spielton nur auf diesem Gerät) und **Host-PC stummschalten** (schaltet die Lautsprecher des PCs stumm, während der Stream seinen Ton behält).

## Das Bild ruckelt oder Eingaben reagieren nicht – was kann ich einstellen?

Die **Stream-Einstellungen** (mit einer Schaltfläche „Empfohlen“, die alles zurücksetzt) bieten:

- **Auflösungslimit**: 360p bis 4K, Standard 1080p, nie höher skaliert als die Größe des Spielfensters auf dem Host;
- **Bildrate**: 30 / 60 / 90 / 120, Standard 60; Galgame-Bildschirme sind meist statisch, 30 reicht daher in der Regel;
- **Bitrate**: 0,5–150 Mbit/s, Standard 20 Mbit/s; **Adaptive Bitrate** ist standardmäßig an und startet mit der halben Bitrate und steigert sich dann;
- **Bei knapper Bandbreite**: Ausgewogen / Bildrate beibehalten / Auflösung beibehalten, Standard Auflösung beibehalten – bei textlastigen Spielen bleibt die Schrift so scharf;
- **Video-Codec**: Automatisch / H.264 / VP8 / VP9 / AV1, gilt ab der nächsten Verbindung und fällt automatisch zurück, wenn das Gerät ihn nicht dekodieren kann;
- **Eingabe im Spielfenster**: Standard ist **Nur Fenster** (das Spiel kann im Hintergrund bleiben, und die Eingabe geht direkt an sein Fenster); manche Engines ignorieren Eingaben im Hintergrund – wenn Touch nichts bewirkt, wechsle zu **In den Vordergrund holen**.

Schalte „Leistungsstatistik anzeigen“ ein, um tatsächliche Auflösung, Bildrate, Bitrate, Paketverlust und verworfene Frames zu sehen. Wenn „Eingabe wurde nicht zugestellt“ erscheint, schau auf den Grund, der danach genannt wird: Das Spielfenster ist minimiert oder verdeckt, oder es muss in den Vordergrund geholt werden. Der Stream stoppt automatisch, wenn das Fenster am PC minimiert wird, das Spiel geschlossen wird, die Hook-Sitzung endet oder 10 Minuten lang kein Empfänger aktiv war.

Noch kein Fushi? Sowohl der Windows-Host als auch die Handy-Apps stehen auf der [Download-Seite](/de/download). Wenn die Nachschlagekarte lieber direkt auf dem Spielbildschirm am PC erscheinen soll, siehe [Welche Engines unterstützt der Galgame-Text-Hook von Fushi?](/faq/galgame-engines.de).
