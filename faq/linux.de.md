---
title: "Läuft Fushi unter Linux? Gibt es ein Linux-Paket?"
description: "Ja: Seit 3.4.1 enthalten die regulären Releases die Linux-Desktop-App, vor allem als offizielles Flatpak (x86_64) mit WPE WebKit, mpv und den übrigen Abhängigkeiten darin, das sich in der App aktualisieren lässt und auf der Download-Seite erhältlich ist, dazu ein portables tar.gz auf GitHub Releases; du kannst die App auch aus dem Quellcode bauen. Um Fushi auf einem Linux-Server oder NAS zu betreiben, nimm den headless fushi_server, für den es ebenfalls offizielle Linux-Pakete gibt."
category: "Einrichtung"
order: 41.5
date: 2026-11-30
lang: de
---

Es gibt zwei Antworten, je nachdem, was du meinst:

- **Die Linux-Desktop-App**: Es gibt offizielle Pakete, vor allem ein **Flatpak (x86_64)** in der Linux-Zeile der [Download-Seite](/de/download), außerdem ein portables **tar.gz** für Distributionen ohne Flatpak, das nur auf [GitHub Releases](https://github.com/hajisensai/Fushi/releases) liegt. Reguläre Releases enthalten es ab 3.4.1, und jeder Debug-Build liefert eines mit. Wenn du möchtest, kannst du die App auch selbst aus dem Quellcode bauen (siehe unten).
- **Linux-Server / NAS**: Es gibt ein offizielles Paket. Der headless Server **fushi_server** wird als Linux-x64-Build ausgeliefert, den du auf einem Heimserver, NAS oder VPS als Medienbibliotheks-Host für Fushi auf deinen Handys und Computern installierst; siehe [Was ist der Fushi-Server (fushi_server)?](/faq/server.de)

## Wie installiere ich das Flatpak?

1. Du brauchst Flatpak auf dem System (die meisten Distributionen bringen es mit oder installieren es mit einem Befehl; im Desktop-Modus des Steam Deck ist es eingebaut).
2. Lade `fushi-<version>-linux-x86_64.flatpak` von der Download-Seite herunter und führe `flatpak install --user fushi-<version>-linux-x86_64.flatpak` aus. Die benötigte GNOME-Runtime wird automatisch von Flathub geholt.
3. Oder du überspringst die Datei und installierst direkt aus Fushis Flatpak-Repository: `flatpak install --user https://hajisensai.github.io/Fushi/app.fushi.reader.flatpakref` (Beta- und Debug-Builds: `app.fushi.reader.beta.flatpakref` und `app.fushi.reader.debug.flatpakref`).

Danach öffnest du Fushi über das Anwendungsmenü. Updates: „Nach Updates suchen“ in der App holt die neue Version über das Flatpak-Portal und startet neu; alternativ führst du einfach `flatpak update` aus. Der Update-Kanal folgt dem Branch, den du installiert hast (`stable` für reguläre Releases, `beta` für Betas, `debug` für Debug-Builds); um den Kanal zu wechseln, installiere den anderen Branch.

Das Flatpak bringt bereits **WPE WebKit** (die WebView hinter Reader, Nachschlage-Popup und Romanquellen) und **mpv** (Videowiedergabe) mit, du musst diese Distributionspakete also nicht selbst installieren.

## Ohne Flatpak: das portable tar.gz

`fushi-<version>-linux-x64.tar.gz` auf [GitHub Releases](https://github.com/hajisensai/Fushi/releases) (nicht auf der Download-Seite) ist der komplette Programmordner; entpacke es und starte darin `fushi`. Es gibt keinen Installer in der App: Findet „Nach Updates suchen“ eine neue Version, öffnet es nur die Release-Seite, und du ersetzt den Ordner selbst durch das neue Paket. Es wird unter Debian 13 (trixie) gebaut, daher braucht das Zielsystem mindestens diese glibc – Debian 13, Ubuntu 25.04, Fedora 42 oder neuer, oder eine Rolling-Distribution wie Arch / SteamOS – und die Laufzeitbibliotheken installierst du wie bei einem Quellcode-Build selbst (siehe „Weitere Laufzeitabhängigkeiten“ und den Abschnitt zu WPE WebKit unten).

## Wie unterscheidet es sich von den anderen Desktop-Versionen?

Funktional ist es im Wesentlichen dasselbe wie die Desktop-Apps für Windows / macOS: EPUB-Light-Novels, Manga, lokale Anime, Nachschlagen und Kartenerstellung (Fushis integrierte Wiederholung oder Anki Desktop + AnkiConnect), Nachschlagen außerhalb der App und Bildschirm-OCR, Mihon-Erweiterungen, Interconnect und Cloud-Backup sind alle dabei. **Die Erfassung von Galgame-Text / -Sprache gibt es nur unter Windows**; unter Linux ist die Seite „Spiele“ ein Streaming-Client, der Spiele auf einem gekoppelten Windows-PC starten und zu dir streamen kann. Releases werden nicht auf jeder Linux-Distribution einzeln getestet; wenn etwas nur unter Linux kaputtgeht, sind Rückmeldungen und Fixes willkommen.

## Aus dem Quellcode bauen: Wovon hängen Reader und Nachschlage-Popup ab? (WPE WebKit)

Die nächsten Abschnitte gelten für einen Build, den **du selbst aus dem Quellcode kompilierst**; auch das tar.gz braucht dieselben Laufzeitbibliotheken. Das Flatpak bringt diese Abhängigkeiten bereits mit.

Fushis EPUB-Reader, das Nachschlage-Popup, die LNReader-Romanquellen und ähnliche Ansichten laufen in einer WebView. Unter Linux ist diese WebView **WPE WebKit**, und sie ist eine **optionale** Laufzeitabhängigkeit:

- **Mit installiertem WPE**: Alles funktioniert. Unter Debian / Ubuntu ab 25.04 installierst du `libwpewebkit-2.0-1 libwpebackend-fdo-1.0-1`, unter Fedora / Arch `wpewebkit`.
- **Ohne WPE**: Die App startet trotzdem, und alles, was keine WebView braucht, funktioniert; wo Reader / Nachschlage-Popup / Romanquellen wären, zeigt sie stattdessen den Grund und einen Installationshinweis, statt abzustürzen.
- **Vorsicht bei Ubuntu 24.04**: Die offiziellen Repositories haben WPE **nicht**. Zudem schränkt AppArmor ab Ubuntu 24.04 unprivilegierte User-Namespaces standardmäßig ein, und die Sandbox von WPE braucht sie – ist das eingeschränkt, ist auch die WebView nicht verfügbar (Fushi zeigt den Grund). Docker-Container haben standardmäßig ebenfalls keine User-Namespaces.

Beim Bauen gilt dasselbe: Die WebView-Implementierungsbibliothek wird nur gebaut, wenn auf dem Build-Rechner die WPE-Entwicklungspakete installiert sind; ohne sie bekommst du trotzdem einen startfähigen Build, nur ohne WebView.

## Weitere Laufzeitabhängigkeiten (Quellcode-Builds)

Der Rechner, auf dem ein selbst kompilierter Build läuft, braucht diese Distributionspakete:

- **GTK 3**, **libmpv2** (Videowiedergabe), **libkeybinder-3.0** (globale Tastenkürzel);
- **ffmpeg / ffprobe** im PATH (der Linux-Build bündelt das abgespeckte ffmpeg nicht, sondern nutzt das System-ffmpeg);
- **parecord** (Aufnahme; kommt von PulseAudio oder PipeWire-pulse);
- optional: **Open JTalk** (letzter Ausweg für Wortaudio auf Karten, kann Kanji lesen; unter Debian / Ubuntu: `open-jtalk open-jtalk-mecab-naist-jdic hts-voice-nitech-jp-atr503-m001`) oder **espeak-ng** (nur Kana).

Die Bibliothek der integrierten BitTorrent-Engine wird nur gebündelt, wenn sie vorhanden ist: Fehlt sie in deinem Build, weichen Downloads auf ein externes qBittorrent aus; siehe [Was ist BitTorrent?](/faq/bittorrent.de)

## Wie baue ich es aus dem Quellcode?

Die vollständigen Schritte stehen im [Abschnitt „Building“ des GitHub-Repositorys](https://github.com/hajisensai/Fushi#building); Linux-Besonderheiten (Abhängigkeitsliste, Hinweise zum Paketieren, Prüfung in Docker) stehen in `docs/agent/build.md` des Repositorys, Abschnitt „Linux 桌面（源码构建）“ (Linux-Desktop, Build aus dem Quellcode). Grob:

1. Installiere **Flutter 3.50.0** (das Repository ist auf diese Version festgelegt; mit 3.44 und früher lässt es sich nicht bauen).
2. Installiere die Build-Abhängigkeiten. Unter Debian trixie zum Beispiel: `clang cmake ninja-build make pkg-config g++` (g++ 14 oder neuer), `libgtk-3-dev liblzma-dev libmpv-dev libsecret-1-dev libkeybinder-3.0-dev`; für die WebView kommen `libwpewebkit-2.0-dev libwpebackend-fdo-1.0-dev libwpe-1.0-dev libepoxy-dev libwayland-dev` hinzu.
3. Führe im Stammverzeichnis des Repositorys `bash tool/bootstrap.sh` aus (holt die Abhängigkeiten und wendet die Patches in einem Rutsch an), dann in `fushi/` `flutter build linux --release`.
4. Das Ergebnis liegt in `build/linux/x64/release/bundle/`. Kopiere zum Ausführen das ganze Bundle-Verzeichnis, nicht nur die ausführbare Datei.

Das Repository enthält keine `.desktop`-Datei; für Dateizuordnungen und `fushi://`-Links musst du also selbst eine schreiben und registrieren. Fushi läuft pro Sitzung nur einmal: Ein erneuter Start übergibt die zu öffnende Datei an das bereits laufende Fenster.

## Mein Build startet auf einem anderen Rechner nicht – was tun?

Läuft er auf dem Build-Rechner einwandfrei, auf einem anderen aber nicht, fehlt fast immer eine Laufzeitbibliothek. Prüfe in dieser Reihenfolge:

1. Führe im Bundle-Verzeichnis auf dem Zielrechner `ldd ./fushi | grep "not found"` aus; was dort steht, fehlt. Normalerweise sollten nur die Distributionspakete aus „Weitere Laufzeitabhängigkeiten“ oben fehlen – installiere sie.
2. Führe `find lib -xtype l` aus, um sicherzustellen, dass unter `lib/` keine kaputten Links auf den Build-Rechner zeigen. Behalte beim Kopieren die gesamte Verzeichnisstruktur des Bundles bei: Fushis Wörterbuch-Engine, BitTorrent-Engine, pdfium und andere native Bibliotheken werden per absolutem Pfad aus dem `lib/` neben der ausführbaren Datei geladen.
3. Beachte, dass Prüfungen auf dem Build-Rechner immer grün sind: Plugins speichern beim Build Bibliothekssuchpfade, die zurück ins Build-Verzeichnis zeigen. Um sicher zu sein, dass ein Paket wirklich weitergegeben werden kann, prüfe es auf einem sauberen Rechner oder in einem Container.
4. Startet es, aber Reader oder Nachschlage-Popup sind leer, lies den dort angezeigten Grund: Meist ist WPE nicht installiert, oder das System verbietet unprivilegierte User-Namespaces (siehe oben).

Wenn du es für die Community paketierst (zum Beispiel für ein Distributions-Repository), deklariere diese Laufzeitabhängigkeiten im Paket und lege eine `.desktop`-Datei bei, damit Nutzer es gleich nach der Installation über das Menü öffnen können.

## Du willst es nur auf einem Linux-Server? Nimm fushi_server

Wenn dein Linux-Rechner ein NAS oder Server in der Ecke ist und du die Desktop-App nicht brauchst, nimm direkt **fushi_server**:

- Lade `fushi_server-…-linux-x64.tar.gz` von [hajisensai/fushi-server](https://github.com/hajisensai/fushi-server/releases) herunter (reguläre, Beta- und Debug-Kanäle werden alle automatisch zusammen mit der App veröffentlicht) und entpacke es – es gibt auch ein offizielles Docker-Image; die integrierte BitTorrent-Engine und die für OCR / Untertitelerkennung genutzte onnxruntime sind enthalten;
- er braucht glibc 2.35 oder neuer (Debian 12 / Ubuntu 22.04 und neuer) sowie ffmpeg / ffprobe im PATH oder deren Pfade in der Konfiguration;
- er hat eine WebUI und kann deine Video-, Buch- und Manga-Ordner zu einer Bibliothek einlesen, ganze Manga-Bände per OCR erfassen, Untertitel erkennen und in deinem Auftrag herunterladen; Fushi auf deinen Handys und Computern koppelt sich über [Fushi Interconnect](/faq/interconnect.de) mit ihm und durchsucht und streamt direkt von ihm.

Die Schritte zur Einrichtung findest du unter [Was ist der Fushi-Server (fushi_server)?](/faq/server.de) Für andere Plattformen siehe [Welche Plattformen werden unterstützt?](/faq/platforms.de) und [Wie installiere ich Fushi unter Windows?](/faq/windows-install.de)
