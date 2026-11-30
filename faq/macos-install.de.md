---
title: "Wie installiere ich Fushi auf macOS? Läuft es auch auf Intel-Macs?"
description: "Fushi für macOS unterstützt nur Apple Silicon (M-Serie) und benötigt macOS 13.4 oder neuer; Intel-Macs werden nicht mehr unterstützt. Download entpacken, in „Programme“ ziehen und, falls Gatekeeper den ersten Start blockiert, unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“ klicken. Danach aktualisiert sich die App selbst, und Anime schauen, Lesen, Wörter nachschlagen, Karten erstellen und wiederholen funktionieren wie auf den anderen Plattformen."
category: "Einrichtung"
order: 41.3
date: 2026-11-30
lang: de
---

Prüfe zuerst deinen Chip: Fushi für macOS **unterstützt nur Apple Silicon** (M1 / M2 / M3 / M4 und weitere Chips der M-Serie) — **Intel-Macs werden nicht mehr unterstützt**. Erforderlich ist **macOS 13.4 oder neuer**.

Du weißt nicht, welchen Mac du hast? Öffne das Apple-Menü oben links → „Über diesen Mac“. Steht in der Zeile „Chip“ Apple M…, ist es Apple Silicon; steht dort „Prozessor Intel …“, ist es ein Intel-Mac.

## Kann ich Fushi noch auf einem Intel-Mac installieren?

Seit Oktober 2026 werden die macOS-App selbst und alle mitgelieferten nativen Komponenten (Interconnect-P2P, die eingebaute BitTorrent-Engine, Anki-Sync, das abgespeckte ffmpeg, die Mihon-Erweiterungslaufzeit usw.) ausschließlich für arm64 gebaut, und in der Release-Pipeline sorgt eine Prüfung dafür, dass keine andere Architektur in die App gelangt. Frühere Releases waren Universal-Pakete mit Intel- und Apple-Silicon-Code; diese Linie wurde eingestellt. Neue Versionen lassen sich auf einem Intel-Mac nicht öffnen, und die Build-Skripte brechen auf einem Intel-Host mit einem Fehler ab, sodass auch Selbstbauen nicht funktioniert.

Die Alternative für Intel-Mac-Nutzer: ein anderes Gerät zum Hauptgerät machen. Smartphones und Tablets ([Android](/faq/android-install.de) oder [iOS](/faq/ios-limits.de)) funktionieren beide. Bei einer großen Bibliothek bewahrst du sie auf einem Windows-PC oder im [Fushi-Server](/faq/server.de) auf einem NAS auf und nutzt [Fushi Interconnect](/faq/interconnect.de), um sie auf dem Smartphone oder Tablet zu durchsuchen, zu streamen und den Fortschritt zu synchronisieren. Beachte, dass die Browser-Erweiterung von Fushi mit der Desktop-App von Fushi zusammenarbeitet, die auf demselben Rechner läuft (Nachschlagen nutzt die Wörterbücher der App); auf einem Intel-Mac hilft sie also ebenfalls nicht. Siehe [Wie schlage ich Wörter im Browser nach?](/faq/browser-lookup.de)

## Installationsschritte

1. Wähle auf der [Download-Seite](/de/download) „Stabil“ oder „Debug“ (siehe [Stabile, Beta- und Debug-Builds im Vergleich](/faq/channels.de)) und klicke in der macOS-Zeile auf „Herunterladen“. Diese Zeile trägt den Hinweis „Nur Apple Silicon (M-Serie)“; du erhältst eine `.zip`-Datei, deren SHA-256 nach dem Download geprüft wird.
2. Doppelklicke auf die ZIP-Datei, um `fushi.app` zu entpacken. **Ziehe die App in den Ordner „Programme“**, bevor du sie öffnest, statt sie aus „Downloads“ zu starten — In-App-Updates ersetzen die App an ihrem jeweiligen Ort, und „Programme“ ist dafür der einfachste Platz.
3. Beim ersten Start öffnet sich der Einrichtungsassistent: Sprache und Design wählen, Funktionen auswählen, das empfohlene Paket installieren und unter „Wie du wiederholst“ eine Wahl treffen. Standard ist **Fushi-Wiederholung**: Es muss nichts weiter installiert werden, und die erstellten Karten landen direkt in der Wiederholung; siehe [Kann ich auch ohne Anki wiederholen?](/faq/srs.de)
   - **Wenn du lieber bei Anki bleiben möchtest**: Klicke in diesem Schritt auf „Stattdessen Anki verwenden…“; im nächsten Schritt wird Anki verbunden und ein Stapel samt Notiztyp gewählt (auf dem Mac heißt das Anki-Desktop + AnkiConnect-Add-on; siehe [Wie verbinde ich Anki?](/faq/anki.de)).

Neuere Versionen auf GitHub Releases enthalten neben der ZIP-Datei auch eine gleichnamige `.dmg`: Öffne sie und ziehe fushi.app auf das daneben liegende Programme-Symbol. Es wird dieselbe App installiert.

## „Apple konnte … nicht überprüfen“ beim ersten Start — was tun?

Der macOS-Build ist noch nicht von Apple notarisiert (er ist ad-hoc signiert), weshalb Gatekeeper den ersten Start mit „Apple konnte nicht überprüfen, ob fushi.app frei von Schadsoftware ist, die Schäden auf deinem Mac verursachen oder deine Privatsphäre gefährden könnte“ blockiert. Das Paket ist nicht defekt; du musst es nur einmal erlauben, auf einem von zwei Wegen:

1. Ziehe fushi.app in „Programme“ und doppelklicke einmal darauf (es wird blockiert). Öffne dann **Systemeinstellungen → Datenschutz & Sicherheit**, scrolle nach unten, suche fushi, klicke auf „Dennoch öffnen“ und bestätige.
2. Oder führe im Terminal Folgendes aus:

   ```bash
   xattr -dr com.apple.quarantine /Applications/fushi.app
   ```

   Danach öffnest du die App wie gewohnt per Doppelklick.

Das ist nur einmal nötig; spätere In-App-Updates brauchen es nicht erneut. Die dmg enthält die Datei „打开说明 How to open.txt“ mit denselben Schritten.

## Welche Systemberechtigungen braucht Fushi?

Fushi fragt nur dann, wenn du die Funktion nutzt, die sie braucht; wenn du sie nicht nutzt, musst du nichts erlauben:

- **Bedienungshilfen**: Das Nachschlagen außerhalb der App (Text in einer anderen App markieren und per Tastenkürzel nachschlagen) muss den in anderen Apps markierten Text lesen. Aktiviere Fushi daher unter „Datenschutz & Sicherheit → Bedienungshilfen“. Ohne diese Berechtigung schlägt das Kürzel nur den Text in der Zwischenablage nach. Zur Verwendung siehe [globales Nachschlagen](/faq/global-lookup.de).
- **Bildschirmaufnahme**: Die Bildschirm-OCR des schwebenden Balls erfordert, dass Fushi unter „Systemeinstellungen → Datenschutz & Sicherheit → Bildschirmaufnahme“ erlaubt ist.

Diese Berechtigungen bleiben bei In-App-Updates erhalten, du musst sie also nicht nach jedem Update erneut aktivieren.

## Updates und weitere Hinweise

- **In-App-Updates**: Unter **Einstellungen → System und Info → App-Updates** kannst du den „Update-Kanal“ wechseln, eine „Bevorzugte Downloadquelle“ wählen und „Nach Updates suchen“. Ist „Updates automatisch installieren“ aktiv, wird eine neue Version heruntergeladen, ersetzt fushi.app in `/Applications` und startet neu; schlägt das Ersetzen fehl, wird auf die alte Version zurückgesetzt, sodass nie eine halb installierte App übrig bleibt, die sich nicht öffnen lässt.
- **Das Upgrade von einer alten Version erfordert einen manuellen Schritt**: Als die Builds auf Apple Silicon beschränkt wurden, änderte sich der Paketname von `-macos.zip` zu `-macos-arm64.zip`. Der Updater alter Versionen erkennt nur den alten Namen und meldet daher eventuell „Du hast die neueste Version“. Lade in diesem Fall die neue Version einmal von der Download-Seite herunter und lege sie über die alte in „Programme“; danach funktionieren automatische Updates normal.
- **Speicherort der Daten**: Auf dem Desktop verschiebt **Einstellungen → Speicher → Datenspeicherort** Bücher, Manga, Wörterbücher und die Datenbank auf ein externes Laufwerk oder in einen anderen Ordner; die in der Datenbank gespeicherten Pfade migriert Fushi dabei mit. Das empfohlene Paket ist etwa 9,5 GB groß, das ist also einen Gedanken wert, wenn das interne Laufwerk deines Macs klein ist.
- **Galgame-Erfassung gibt es nur unter Windows**: Auf dem Mac ist die Seite „Spiele“ ein Streaming-Client — sie kann Spiele auf einem gekoppelten Windows-PC starten und zu dir streamen; siehe [Spiele-Streaming](/faq/game-streaming.de).

Zu anderen Plattformen siehe [Wie installiere ich Fushi unter Windows?](/faq/windows-install.de) und [Wie installiere ich die iOS-Version, und warum fehlen manche Funktionen?](/faq/ios-limits.de); alle Unterschiede zwischen den Plattformen findest du unter [Welche Plattformen werden unterstützt?](/faq/platforms.de)
