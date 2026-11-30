---
title: "Wie installiere ich Fushi unter Windows? Installer oder portable Version?"
description: "Lade unter Windows den Installer fushi-…-windows-setup.exe herunter. Er braucht keine Administratorrechte, installiert für den aktuellen Benutzer, enthält das Galgame-Audio-Mining und die Textsuche auf dem Desktop und aktualisiert sich innerhalb der App selbst. Hier findest du die Installationsschritte, wo deine Daten liegen, was bei SmartScreen zu tun ist und was aus der portablen Version geworden ist."
category: "Einrichtung"
order: 41.1
date: 2026-11-30
lang: de
---

Es gibt genau einen empfohlenen Weg, Fushi unter Windows zu installieren: Klicke auf der [Download-Seite](/de/download) in der Windows-Zeile auf „Herunterladen“, lade `fushi-<version>-windows-setup.exe` herunter und starte die Datei per Doppelklick. Die Download-Seite beschreibt diese Zeile mit „Enthält Galgame-Audio-Mining und Textsuche auf dem Desktop“ – die Text- und Audioerfassung für Galgames gibt es nur unter Windows.

## Installer oder portable ZIP-Datei?

**Veröffentlicht wird nur noch der Installer.** Auf der Download-Seite gab es früher eine Zeile „Windows (portabel)“ für eine `-windows-x64.zip`, die man nur entpacken und starten musste (keine Verknüpfungen, keine Dateizuordnungen, keine automatische Aktualisierung). Diese Zeile wurde entfernt, und die aktuellen Versionen auf GitHub Releases enthalten nur noch `-windows-setup.exe`. Es gibt also nichts auszuwählen: Nimm den Installer.

Der Installer ist bereits schlank und vermeidet die Dinge, über die man sich meist Sorgen macht:

- **Keine Administratorrechte nötig.** Er installiert pro Benutzer (keine UAC-Abfrage), legt das Programm standardmäßig in `%LOCALAPPDATA%\Fushi` ab und schreibt nur in den Registry-Bereich des aktuellen Benutzers.
- **Er übernimmt nicht deinen Standardplayer.** Der Schritt „Dateizuordnung“ hat zwei optionale Häkchen: Fushi zur Liste „Öffnen mit“ im Kontextmenü für mkv / mp4 und andere Videos hinzufügen sowie für epub / pdf / txt / cbz und andere Buch- und Manga-Dateien. In den Worten des Installers: „Diese Optionen ändern deinen Standardplayer nicht“.
- **Die Desktopverknüpfung ist optional.** „Desktopverknüpfung erstellen“ ist standardmäßig angehakt; nimm das Häkchen heraus, wenn du keine möchtest. Spätere automatische Updates legen sie nicht neu an und verschieben kein Symbol, das du bereits platziert hast.

Wenn du von Hibiki (so hieß Fushi vor der Umbenennung) aktualisierst, starte einfach den neuen Installer – er aktualisiert direkt am selben Ort und übernimmt deine Daten automatisch.

## Installationsschritte

1. Wähle auf der [Download-Seite](/de/download) „Stabil“ (für den täglichen Gebrauch empfohlen) oder „Debug“ (hier landen neue Funktionen zuerst; siehe [Stabile, Beta- und Debug-Builds im Vergleich](/faq/channels.de)) und klicke dann in der Windows-Zeile auf „Herunterladen“. Die Seite lädt die Datei in Teilen parallel aus mehreren Quellen in deinem Browser und prüft anschließend die SHA-256-Prüfsumme; „SHA-256 verified“ bedeutet, dass die Datei vollständig ist. Wenn der Download langsam ist oder fehlschlägt, siehe [Der Download ist langsam oder lässt sich nicht öffnen](/faq/download.de).
2. Starte `setup.exe` per Doppelklick. Der Setup-Assistent folgt der Anzeigesprache von Windows; die Seiten sind der Reihe nach: Installationsort → (nur bei Neuinstallationen) **Speicherort der Daten** → Verknüpfungen und Dateizuordnungen → Installation.
3. Lass auf der letzten Seite „Fushi starten“ angehakt. Beim ersten Start öffnet sich der Einführungsassistent: Wähle deine Funktionen, installiere das empfohlene Paket, wähle „Wie du wiederholst“ – und schon kann es losgehen (Standard ist **Fushi-Wiederholung**, es muss nichts weiter installiert werden; um weiterhin Anki zu verwenden, klicke auf „Stattdessen Anki verwenden…“ und verbinde Anki, siehe [Wie verbinde ich Anki?](/faq/anki.de)). Siehe auch [Ich habe den Einführungsassistenten mittendrin geschlossen. Wie öffne ich ihn wieder?](/faq/onboarding.de)

## Wohin kommt das Programm, wohin kommen meine Daten?

Das sind zwei verschiedene Dinge, und der Installer fragt sie getrennt ab:

- Der **Installationsort** enthält das Programm selbst, das klein ist.
- Der **Speicherort der Daten** enthält Bücher, Manga, Cover, Untertitel, Wörterbücher und die Datenbank. Der Installer warnt: „Diese Daten können viel größer sein als das Programm selbst – wähle einen Speicherort mit viel Platz“. Standard ist ein Ordner `Fushi` unter „Dokumente“. Allein das empfohlene Paket (japanische Wörterbücher + Bibliothek mit Aussprache-Audio) umfasst etwa 9,5 GB. Wenn dein Laufwerk C: knapp ist, wähle also gleich hier ein anderes Laufwerk.

Diese Seite erscheint **nur bei einer Neuinstallation**. Upgrades, Neuinstallationen und automatische Updates in der App fragen nie wieder danach und berühren deine vorhandene Bibliothek nicht. Um deine Daten später zu verschieben, nutze **Einstellungen → Speicher → Datenspeicherort** – Fushi migriert sie und schreibt die in der Datenbank gespeicherten Pfade um. Schneide den Ordner nicht von Hand aus und füge ihn woanders ein. Ob deine Daten auf deinem Gerät bleiben, erklärt [Wo werden meine Daten gespeichert? Wird etwas hochgeladen?](/faq/data.de)

Beim Deinstallieren von Fushi (über Windows „Einstellungen → Apps“) wird der Programmordner entfernt. Dein Datenspeicherort liegt nicht darin; um wirklich alles zu entfernen, musst du diesen Ordner selbst löschen – prüfe vorher, ob du alle nötigen Backups hast.

## „Der Computer wurde durch Windows geschützt“ (SmartScreen) – was nun?

Der Windows-Installer und die Programmdateien von Fushi werden von der Release-Pipeline per Code-Signatur signiert. SmartScreen schaut aber nicht nur auf Signaturen, sondern auch darauf, wie viele Personen eine Datei bereits heruntergeladen haben. Ein brandneues Release beginnt bei null Downloads, daher kann gelegentlich trotzdem der blaue Bildschirm „Der Computer wurde durch Windows geschützt“ erscheinen. Das bedeutet nicht, dass mit der Datei etwas nicht stimmt:

1. Vergewissere dich, dass du sie von der Download-Seite auf fushi.moe oder von [GitHub Releases](https://github.com/hajisensai/Fushi/releases) hast und dass die Download-Seite „SHA-256 verified“ angezeigt hat.
2. Klicke im Hinweisfenster auf „Weitere Informationen“ und dann auf „Trotzdem ausführen“.

Fehlalarme von Virenscannern funktionieren genauso: Die Galgame-Erfassungskomponente (wird mit dem Programm installiert, im Installationsordner unter `voice_hook`) schleust eine DLL in den Spielprozess ein, und Sicherheitssoftware schlägt bei diesem Verhalten gelegentlich an. Sie läuft nur, wenn du die Galgame-Erfassung nutzt; wird sie blockiert, nimm den Installationsordner von Fushi in die Ausnahmeliste deines Virenscanners auf.

## Systemanforderungen und typische Stolperfallen

- **64-Bit-Windows**: Der Installer ist für x64; empfohlen wird Windows 10 / 11. Reader, Nachschlage-Popup und ähnliche Ansichten nutzen die Edge-WebView2-Komponente des Systems, die unter Windows 10 / 11 normalerweise bereits vorhanden ist.
- **Automatische Updates**: Fushi sucht selbst nach Updates. Unter **Einstellungen → System und Info → App-Updates** kannst du den „Update-Kanal“ wechseln, eine „Bevorzugte Downloadquelle“ wählen und manuell „Nach Updates suchen“. Ist „Updates automatisch installieren“ aktiv, wird eine neue Version heruntergeladen, im Hintergrund installiert und Fushi startet neu (dein Computer startet nicht neu). Zur Wahl des Kanals siehe [Stabile, Beta- und Debug-Builds im Vergleich](/faq/channels.de).
- **„Komponente wird verwendet“ beim Update**: Läuft ein Spiel mit angehängter Galgame-Erfassung, meldet das Update, dass die Galgame-Erfassungskomponente in Gebrauch ist – schließe das Spiel und aktualisiere dann. Ist die Player-Komponente `libmpv-2.dll` belegt, schließe die aufgelisteten übrig gebliebenen Fushi-Prozesse; hilft das nicht, starte Windows einmal neu und installiere erneut.
- **Daten auf einem Netzwerk- oder Wechsellaufwerk**: Du kannst den Datenspeicherort auf ein externes Laufwerk legen. Ist dieses beim Start aber nicht angeschlossen, zeigt Fushi „Datenspeicherort antwortet nicht“: Sobald das Laufwerk bereit ist, bringt „Wiederholen“ dich zurück zu deinen Daten, oder „Mit Standardspeicherort starten“ startet nur diese eine Sitzung am Standardort; die Daten am ursprünglichen Ort bleiben unberührt. Verwende nur ein Laufwerk, das immer angeschlossen ist.
- **Neuer Computer**: Exportiere auf dem alten unter **Einstellungen → Sync & Backup** ein Backup, installiere Fushi auf dem neuen und importiere es dort; oder aktiviere das Cloud-Backup oder das [Backup per Verbund](/faq/interconnect.de), damit du keine Dateien von Hand kopieren musst.
- **Smartphones und Tablets**: Um dieselbe Bibliothek auf dem Smartphone zu lesen, mache den Windows-PC mit [Fushi-Verbund](/faq/interconnect.de) zum Host, statt auf jedem Gerät alles neu zu importieren.

Für andere Plattformen siehe [Wie installiere ich Fushi unter Android?](/faq/android-install.de) und [Wie installiere ich Fushi unter macOS?](/faq/macos-install.de); einen Überblick über die Unterschiede zwischen den Plattformen findest du unter [Welche Plattformen werden unterstützt?](/faq/platforms.de)
