---
title: "Kann ich in jeder App auf meinem Computer Wörter nachschlagen? Fushis globales Nachschlagen, schwebende Kugel und Zwischenablage-Suche"
description: "Ja. Unter Windows, macOS und Linux markierst du in einem beliebigen Programm ein Wort und drückst Strg+Alt+D (⌘⌥D auf macOS): Fushis Nachschlagekarte öffnet sich neben dem Mauszeiger, mit verschachteltem Nachschlagen, Wortaudio und Kartenerstellung mit einem Tipp für die Fushi-Wiederholung (oder Anki). Auf Wunsch nimmt sie den ganzen Satz und die letzte Sprachzeile vor dem Nachschlagen mit. Die schwebende Kugel ergänzt Zwischenablage-Suche und Bildschirm-OCR außerhalb der App. Android nutzt das Textmenü des Systems, für Webseiten gibt es die Browser-Erweiterung."
category: "Nachschlagen & Wörterbücher"
order: 124
date: 2026-11-30
lang: de
---

Ja. Fushis Wörterbücher sind nicht auf den eigenen Reader und Player beschränkt: Solange Fushi läuft, kannst du Wörter im Browser, im PDF-Betrachter, in Chat-Apps und in Spielen nachschlagen – in jedem Programm, in dem sich Text markieren lässt. Es erscheint genau dieselbe Nachschlagekarte wie in der App: dieselben Wörterbücher, derselbe Tonhöhenakzent und dieselbe Häufigkeit, dasselbe Plus zum Karten erstellen.

Zuerst die Plattformen:

| Plattform | Was du bekommst |
|---|---|
| **Windows** | Globales Nachschlage-Tastenkürzel, schwebende Kugel außerhalb der App (Zwischenablage-Suche / Bildschirm-OCR), Browser-Erweiterung |
| **macOS** | Wie unter Windows (beim ersten Mal „Bedienungshilfen“ erlauben) |
| **Linux** | Wie unter Windows (seit 3.4.0; erfordert eine X11-Sitzung – das Flatpak läuft auf Wayland-Desktops automatisch über XWayland); Bildschirm-OCR funktioniert auch im Steam-Deck-Spielmodus |
| **Android** | Textmenü des Systems / Nachschlagen über Teilen, schwebende Kugel außerhalb der App, Browser-Erweiterung (Vivaldi) |
| **iOS** | Das System erlaubt es Apps nicht, sich über andere Apps zu legen, daher gibt es kein Nachschlagen außerhalb der App; füge den Text stattdessen auf Fushis Nachschlageseite ein |

## Windows / macOS / Linux: Text markieren, Tastenkürzel drücken

1. **Markiere ein Wort** in einem beliebigen Programm und lass es markiert.
2. Drücke **Strg+Alt+D** (**⌘⌥D** auf macOS).
3. Fushi übernimmt die Markierung und öffnet eine Nachschlagekarte **neben dem Mauszeiger**.

Die wichtigsten Punkte:

- **Die Karte stiehlt keinen Fokus**: Sie schwebt über dem aktuellen Programm, doch dieses bleibt im Vordergrund, sodass Tastatureingaben und Spielsteuerung unberührt bleiben. Mit Esc oder einem Klick außerhalb der Karte schließt du sie.
- **Erneutes Drücken schlägt die neue Markierung nach**: Markiere ein anderes Wort und drücke das Tastenkürzel; die Karte wechselt zum neuen Wort, ohne sich vorher zu schließen.
- **In der Karte kannst du weiter nachschlagen**: Tippe auf ein Wort in einer Definition, und die nächste Karte öffnet sich daneben; so kannst du Ebene für Ebene tiefer gehen (verschachteltes Nachschlagen), genau wie im Popup in der App – siehe [Wie funktioniert das Nachschlage-Popup?](/faq/lookup-popup.de)
- **Audio und Kartenerstellung funktionieren**: Der Lautsprecher spielt das Wortaudio ab, und das Plus erstellt eine Karte, die je nach **Mining-Ziel** unter **Einstellungen → Kartenerstellung** an die [Fushi-Wiederholung](/faq/srs.de) (Standard) oder an Anki geht. Ist das Wort schon erstellt, kannst du über das ✓ eine Karte überschreiben, sie in der Fushi-Wiederholung ansehen / öffnen (bei Anki-Nutzung in Anki öffnen) oder ein Duplikat hinzufügen.
- **Fushi muss laufen**: Das Nachschlagen nutzt die Wörterbücher im Hauptprozess von Fushi; beendest du Fushi, ist das Tastenkürzel weg. Minimiert oder im Hintergrund ist in Ordnung.

### Tastenkürzel ändern, Maus-Seitentasten oder Gamepad verwenden

Unter **Einstellungen → Allgemein → Tastatur und Gamepad → Tastenkürzel → Global (app-extern)** gibt es drei Einträge:

- **Tastenkürzel zum Nachschlagen außerhalb der App**: die oben beschriebene Aktion, standardmäßig Strg+Alt+D. Ändere es auf eine andere Kombination oder belege eine **Maus-Seitentaste** (zurück / vor) – bei der Maus werden nur Seitentasten akzeptiert, weil die anderen Tasten in anderen Apps ihre normale Bedeutung behalten und daher abgelehnt werden. Auch Gamepad-Tasten lassen sich belegen (standardmäßig keine, weil die Belegung Vorrang vor der Gamepad-Steuerung innerhalb der Seite hat).
- **In den Vordergrund holen und Nachschlageseite öffnen**: standardmäßig Strg+Alt+F. Es übernimmt keine Markierung, sondern holt nur Fushis Hauptfenster auf der Nachschlageseite in den Vordergrund, damit du tippen oder einfügen kannst.
- **Bildschirm-OCR (überall)**: standardmäßig Strg+Alt+O – dasselbe wie „Bildschirm-OCR“ an der schwebenden Kugel (siehe unten), nur ohne vorher auf die Kugel zu klicken.

Unter macOS wird bei allen dreien aus Strg ein ⌘.

Der Einführungsassistent hat einen Schritt „Außerhalb von Fushi nachschlagen“, der das vorführt und die aktuell belegte Taste anzeigt.

### Den ganzen Satz mitnehmen: Auswahlkontext erfassen

Standardmäßig übernimmt das Tastenkürzel nur die markierten Zeichen (Fushi simuliert ein Kopieren, um die Markierung zu lesen). Schaltest du unter **Einstellungen → Nachschlagen → Nachschlage-Auslöser** „**Auswahlkontext erfassen**“ ein, liest Fushi zusätzlich den Text um die Markierung herum aus der Vordergrund-App, zeigt den aktuellen Satz in der Nachschlagekarte an und verwendet ihn beim Erstellen als Beispielsatz (Windows / macOS / Linux).

Die Funktion ist standardmäßig aus: Sie liest Text aus Fenstern anderer Programme, was datenschutzrelevant ist – schalte sie also nur ein, wenn du das willst. Programme, die ihren Text nicht über Bedienungshilfen-Schnittstellen bereitstellen, fallen automatisch auf das Nachschlagen nur der Markierung zurück.

### Die Stimme mitnehmen: Audio anderer Apps aufnehmen

Wenn du beim Ansehen eines Streams, beim Spielen eines Handyspiels oder beim Radiohören etwas nachschlägst, willst du oft auch das Audio dieser Zeile. Schalte „**Audio anderer Apps aufnehmen**“ in der Gruppe „Spielstimme“ unter **Einstellungen → Schwebende Kugel** ein (Windows und Android 10+): Fushi hält die letzten 60 Sekunden Ton im Speicher, und Karten, die aus Nachschlagen außerhalb der App (Tastenkürzel, schwebende Kugel, Bildschirm-OCR) entstehen, erhalten die Sprachzeile unmittelbar vor dem Nachschlagen als Satzaudio. Vor dem Erstellen kannst du das Satzaudio anpassen, indem du beide Enden um die gewünschte Zeile herum ziehst. Windows nimmt den Systemmix auf; Android bittet dich bei jedem Einschalten, die Bildschirmfreigabe zu bestätigen. Manche Spiele blockieren die Aufnahme und liefern Stille.

### macOS: zuerst „Bedienungshilfen“ erlauben

macOS braucht den Zugriff über die Bedienungshilfen, um den in anderen Apps markierten Text zu lesen; ohne ihn schlägt das Tastenkürzel den aktuellen Text der Zwischenablage nach. Fushi fragt beim ersten Drücken des Tastenkürzels danach, oder du nutzt „**Bedienungshilfen-Berechtigung für das Nachschlagen außerhalb der App erteilen**“ unter **Einstellungen → Nachschlagen → Nachschlage-Auslöser**. Aktiviere Fushi in den Systemeinstellungen unter Datenschutz & Sicherheit > Bedienungshilfen und drücke dann das Tastenkürzel erneut.

### Die Karte aus Screenshots, Aufnahmen und Streams heraushalten

„**Bildschirmaufnahme blockieren**“ unter **Einstellungen → Nachschlagen → Popup-Fenster** nimmt das Nachschlage-Popup-Fenster von Screenshots, Bildschirmaufnahmen und Livestreams aus (Windows / macOS). Standardmäßig ist es aus, sodass Screenshots die Karte erfassen; schalte es ein, wenn du streamst oder Tutorials aufnimmst und deine Zuschauer deine Nachschlagevorgänge nicht sehen sollen.

## Die schwebende Kugel außerhalb der App: Zwischenablage-Suche, Bildschirm-OCR

Manchmal lässt sich Text nicht markieren, oder du tippst lieber auf eine Schaltfläche. Schalte unter **Einstellungen → Schwebende Kugel** „**Über anderen Apps anzeigen**“ ein, dann schwebt die Kugel auch nach dem Wechsel weg von Fushi über anderen Programmen. Ausgeklappt kann sie diese Schaltflächen enthalten:

- **Nachschlagen außerhalb der App**: schlägt den Text nach, der im Vordergrundprogramm gerade markiert ist – dasselbe wie das Tastenkürzel.
- **Zwischenablage nachschlagen**: liest den Text in der Zwischenablage und öffnet neben der Kugel eine Nachschlagekarte. Praktisch für „erst kopieren, dann nachschlagen“ – z. B. wenn ein Tool wie Textractor Spielzeilen in die Zwischenablage kopiert, schlägt ein Tipp auf die Kugel sie nach.
- **Bildschirm-OCR**: nimmt den Bildschirm auf, auf dem sich die Kugel befindet, findet den Text mit der im System integrierten Texterkennung und legt eine eingefrorene Kopie des Bildschirms darüber, sodass du **Zeichen antippen kannst, um sie nachzuschlagen**. Text in Bildern, Spielbildschirme, Videobilder und nicht markierbarer Oberflächentext funktionieren so alle.
- **Nachschlagen**: holt Fushi in den Vordergrund und öffnet die Nachschlageseite.
- **Fushi öffnen**, jetzt synchronisieren und so weiter.

Die ersten drei Nachschlage-Schaltflächen setzen voraus, dass das Modul „Nachschlagen“ aktiviert ist (**Einstellungen → Navigation und Start → Funktionsmodule**). Die Schaltflächen der Kugel werden getrennt je Kontext gewählt (Buch-Reader, Manga-Reader, Videoplayer, andere Seiten, außerhalb der App).

Beachte, dass Fushi **die Zwischenablage nicht im Hintergrund überwacht**: Sie wird nur einmal gelesen, und zwar wenn du auf „Zwischenablage nachschlagen“ tippst. Für ein Spiele-Setup, bei dem jede kopierte Zeile automatisch erscheint, nutze den unten beschriebenen Text-Hook.

## Android: das Textmenü und die schwebende Kugel

Android übergibt markierten Text über das Textmenü oder das Teilen-Menü an Fushi:

1. **Tippe lange auf ein Wort** in einer anderen App und passe die Griffe so an, dass sie es umfassen.
2. Tippe im Textmenü auf **Fushi**, oder tippe auf Teilen und wähle Fushi.
3. Das Nachschlagen öffnet sich über der anderen App; schließe es, um zurückzukehren. Verschachteltes Nachschlagen, Audio und Kartenerstellung funktionieren auch dort.

Auch Android hat eine schwebende Kugel außerhalb der App: Schalte „Über anderen Apps anzeigen“ unter **Einstellungen → Schwebende Kugel** ein; damit sie auf dem Bildschirm bleibt, braucht sie die Berechtigung zum Anzeigen über anderen Apps. Unter Android bietet die Kugel „Nachschlagen außerhalb der App“ (öffnet ein Nachschlagefenster mit Suchleiste, ohne die Haupt-App zu betreten), „Zwischenablage nachschlagen“, „Bildschirm-OCR“ und „Foto nachschlagen“ (fotografiere ein Papierbuch, ein Schild oder den Bildschirm eines anderen Geräts und tippe dann auf den Text).

## Browser, Spiele und andere Tools

- **Webseiten**: Halte Shift und fahre auf einer beliebigen Seite über ein Wort, wenn du Fushis Browser-Erweiterung verwendest (Chrome, Edge und andere Chromium-Browser am Computer, Vivaldi unter Android) – oder öffne die Seite im integrierten Browser-Modul von Fushi und tippe einfach auf Wörter. Die Installationsschritte stehen in [Wie schlage ich Wörter im Browser nach?](/faq/browser-lookup.de) Die Erweiterung teilt sich ihre Wörterbücher mit dem globalen Nachschlagen und ist auf Webseiten flüssiger als das Tastenkürzel.
- **Galgames**: Unter Windows kann Fushi den Dialog des Spiels direkt abgreifen, sodass du in einem Overlay Wörter antippen und Karten erstellen kannst; siehe [Wie binde ich ein Galgame in Fushi ein?](/faq/galgame.de)
- **Text-Grabber wie Textractor / LunaTranslator / mpv**: „Texthooker (Text empfangen)“ in der Gruppe „Externe Integrationen“ unter **Einstellungen → Nachschlagen** verbindet sich mit deren WebSocket; die Zeilen werden an Fushi gesendet, wo du Wörter antippst, um sie nachzuschlagen.
- **Tools, die das yomitan-api-Protokoll sprechen, wie GameSentenceMiner**: Schalte den „Fushi-API-Server“ unter **Einstellungen → Lokale Dienste** ein, damit sie stattdessen Fushis Wörterbücher abfragen.
- **Wörterbuch-Querverweise auf Anki-Karten**: Beim Erstellen schreibt Fushi wörterbuchinterne Links in Definitionen in `fushi://lookup`-Links um; unter Windows und Android öffnet ein Klick darauf Fushi und schlägt das Wort nach.

## Häufige Probleme

- **Das Tastenkürzel tut nichts**: Stelle sicher, dass Fushi läuft und das Modul „Nachschlagen“ nicht ausgeschaltet ist; das Tastenkürzel kann mit einem anderen Programm kollidieren – wähle unter Einstellungen → Allgemein → Tastatur und Gamepad → Tastenkürzel → Global (app-extern) eine andere Kombination.
- **Es schlägt ein anderes Wort nach / das, was ich zuletzt kopiert habe**: Manche Programme reagieren nicht auf das simulierte Kopieren, sodass die Markierung nicht erfasst wurde. Probiere ein anderes Programm aus, oder kopiere manuell und nutze „Zwischenablage nachschlagen“ der schwebenden Kugel.
- **Unter macOS wird nur die Zwischenablage nachgeschlagen**: Die Bedienungshilfen sind nicht erlaubt; siehe oben.
- **Kein Beispielsatz in der Karte**: „Auswahlkontext erfassen“ ist standardmäßig aus; wenn es an ist und trotzdem nichts erscheint, stellt das Programm den umgebenden Text nicht bereit.
- **Bildschirm-OCR erkennt den Text nicht**: Die Texterkennung des Systems tut sich mit winziger Schrift, stilisierten Schriftarten und niedrigem Kontrast schwer; wenn sich der Text markieren lässt, nimm lieber das Tastenkürzel.
- **Das Tastenkürzel-Nachschlagen oder die schwebende Kugel erscheint unter Linux nicht**: Sie brauchen eine X11-Sitzung. Starte bei einem selbst gebauten Build oder dem tar.gz auf einem Wayland-Desktop Fushi mit `GDK_BACKEND=x11` (das Flatpak tut das bereits); die Plattformunterschiede stehen in [Welche Plattformen werden unterstützt?](/faq/platforms.de)
