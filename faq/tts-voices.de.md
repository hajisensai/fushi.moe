---
title: "Welche Stimme soll vorlesen? Wie installiere ich lokale TTS-Engines wie GPT-SoVITS, Irodori-TTS und VOICEVOX?"
description: "Das Vorlesen von Büchern, der vertonte Manga und die Aussprache-Ersatzfunktion für Karten in Fushi teilen sich eine Liste von „Vorlesestimmen“: die Systemstimme (auf allen fünf Plattformen, funktioniert offline), Online-Dienste von Microsoft und Google sowie externe Dienste auf deinem Computer oder im LAN. Am Computer kann Fushi außerdem lokales GPT-SoVITS (nur Windows, Paket etwa 11 GB), Irodori-TTS (Windows / Mac mit Apple Silicon / Linux, 2–6 GB Umgebung plus ein Modell von etwa 3,5 GB), VOICEVOX (etwa 1,8 GB) und AivisSpeech (etwa 200–330 MB) in einem Schritt einrichten."
category: "Bücher"
order: 60.5
date: 2026-11-30
lang: de
---

Hast du ein Buch, aber kein von Menschen gesprochenes Hörbuch, kann Fushi es dir per Sprachsynthese (TTS) vorlesen: Tippe im Reader auf **Anhören** → **Ab hier vorlesen**. Der aktuelle Satz wird hervorgehoben und die Seiten laufen mit, und wie bei einem aufgenommenen Hörbuch kannst du Wörter antippen, um sie nachzuschlagen und Karten zu erstellen. Die „Stimmen“, die vorlesen, sind eine App-weite Liste; dieselben Stimmen nutzen auch **Hörbuch erstellen**, der [vertonte Manga](/faq/voiced-manga.de) und die [Aussprache-Ersatzfunktion für Karten](/faq/word-audio.de), wenn ein Wort keine Aufnahme hat.

Die Liste verwaltest du unter **Einstellungen → Modelle → Sprachsynthese (TTS) → Vorlesestimmen** (der Eintrag **Vorlesestimmen** im **Anhören**-Menü des Readers öffnet dieselbe Seite). Tippe auf **Stimme hinzufügen** und wähle unter „Sprachdienst wählen“ eine Art; tippe nach dem Anlegen der Stimme auf ihrer Bearbeitungsseite auf **Test abspielen**, und wenn sie dir gefällt, auf **Zum Vorlesen verwenden**.

## Drei Arten von Stimmen

| Art | Was es ist | Geeignet für |
|---|---|---|
| **Systemstimme** | Die in dieses Gerät eingebaute Stimme, funktioniert offline. Auf allen fünf Plattformen verfügbar; welche Stimmen du bekommst und wie gut sie klingen, hängt von den im System installierten Stimmen ab | Einstieg, ohne etwas zu installieren |
| **Online-Dienst** | **Microsoft Edge**, **Microsoft Translator** und **Google Translate** brauchen keinen Schlüssel; **Microsoft Azure** und **Google Cloud** brauchen deinen eigenen Schlüssel. Sie benötigen eine Verbindung, und der vorgelesene Text wird an diesen Dienst gesendet | Eine natürlichere Stimme als die des Systems auf dem Smartphone |
| **Externer Dienst** | Ein Sprachdienst auf diesem Computer oder in deinem LAN; du gibst nur seine Adresse ein | Du betreibst schon einen eigenen Sprachdienst oder willst eine bestimmte Stimme klonen |

Hast du eine Stimme mit externem Dienst angelegt, wählst du auf ihrer Bearbeitungsseite unter **Dienst** aus, welcher es ist. Fushi bringt diese mit:

- **GPT-SoVITS** (Standardadresse `http://127.0.0.1:9880`), **Irodori-Studio**, **Irodori-TTS (offizieller Server)** (Standard `:8088`);
- VOICEVOX-kompatible Engines: **VOICEVOX**, **AivisSpeech**, **SHAREVOX** (andere kompatible Engines funktionieren, indem du die Adresse änderst);
- **Unsloth Studio**: ein lokales Unsloth Studio mit einem Text-to-Speech-Modell und deinen gespeicherten geklonten Stimmen (Standard `http://127.0.0.1:8888`);
- **OpenAI-kompatible Sprach-API**: lokale oder selbst gehostete Server mit `/v1/audio/speech`, z. B. VPTTS (Standard `http://127.0.0.1:8000`);
- **Eigene HTTP-API**: jedes selbst gehostete TTS, das zu keinem der obigen passt (GPT-SoVITS-Forks und Ähnliches), mit den Platzhaltern `{text}` `{lang}` `{speed}` `{api_key}`;
- **VOICEPEAK**: kostenpflichtige Software, nur für Computer. Fushi kann sie nicht für dich herunterladen: Kaufe und installiere sie auf der offiziellen Website, tippe dann auf **Installiertes VOICEPEAK suchen** oder wähle voicepeak.exe selbst aus.

## Eine lokale Engine am Computer in einem Schritt einrichten

Möchtest du lieber keinen Dienst selbst einrichten, kann Fushi vier lokale Engines in einem Schritt auf einem Computer installieren: Es lädt aus der offiziellen Quelle herunter, entpackt und konfiguriert alles, ganz ohne Kommandozeile. Nach der Installation startet die Engine beim Vorlesen automatisch und wird beendet, wenn Fushi beendet wird. Es gibt zwei Wege dorthin:

- Ganz oben in „Sprachdienst wählen“ (dem Dialog, den **Stimme hinzufügen** öffnet) findest du „GPT-SoVITS auf diesem Computer einrichten“, „Irodori-TTS auf diesem Computer einrichten“, „VOICEVOX auf diesem Computer einrichten“ und „AivisSpeech auf diesem Computer einrichten“ (Einträge, die dieser Computer nicht ausführen kann, erscheinen nicht);
- Unter **Einstellungen → Modelle → Sprachsynthese (TTS)** gibt es außerdem die Zeilen **Lokales GPT-SoVITS** und **Lokales Irodori-TTS**, die zeigen, ob sie installiert sind und ob der Dienst läuft.

Android und iOS haben diese nicht. Nutze auf dem Smartphone die Systemstimme, einen Online-Dienst oder einen Dienst, den du selbst auf einem anderen Rechner in deinem LAN betreibst.

| Engine | Plattformen | Download und Speicherplatz | Hardware |
|---|---|---|---|
| **Lokales GPT-SoVITS** | Nur Windows | Offizielles Paket etwa 11 GB, entpackt etwa 19 GB; braucht etwa 30 GB freien Platz, der Download wird nach dem Entpacken gelöscht | NVIDIA-Grafikkarte; ohne sie läuft es auf der CPU, was viel langsamer ist |
| **Lokales Irodori-TTS** | 64-Bit-Windows, Mac mit Apple Silicon, 64-Bit-Linux | Eigenes Python und PyTorch (2–6 GB) plus das Modell v4.1 (etwa 3,5 GB); braucht etwa 6–12 GB freien Platz | NVIDIA-GPU (CUDA 12.8), AMD-GPU (ROCm, nur Linux), Apple Silicon (Metal) oder CPU |
| **Lokales VOICEVOX** | 64-Bit-Windows, Mac mit Apple Silicon, Linux (x64 / ARM64) | Offizielle Engine 0.26.0, etwa 1,8 GB; die NVIDIA-Version etwa 3,3 GB | Läuft auf der CPU; DirectML (jede Grafikkarte) unter Windows, NVIDIA-Grafikkarte (CUDA) unter Windows und x64-Linux |
| **Lokales AivisSpeech** | 64-Bit-Windows, Mac mit Apple Silicon, Linux (x64 / ARM64) | Offizielle Engine 1.2.0, je nach Plattform etwa 200–330 MB; beim ersten Start wird außerdem das Standard-Stimmmodell heruntergeladen | CPU |

Wie sich die einzelnen anfühlen:

- **GPT-SoVITS**: Nach der Installation genügt eine Stimmprobe von 3–10 Sekunden, damit es in dieser Stimme vorliest. Die Einrichtungsseite erkennt deine **Grafikkarte** und wählt die passende **Paketedition** (**Standard** oder **RTX-50-Serie**); unter **Downloadquelle** kannst du zwischen **Hugging Face (offiziell)** und **ModelScope (Mirror in Festlandchina)** wechseln. Hast du das Paket schon selbst heruntergeladen und entpackt, tippe auf **Entpacktes Paket verwenden** und wähle diesen Ordner (er muss runtime und api_v2.py enthalten), um den Download zu überspringen.
- **Irodori-TTS**: Lade einen sauberen Ausschnitt eines Sprechers hoch (einige Sekunden bis zwei Minuten), und es liest in dieser Stimme vor, oder beschreibe eine Stimme in Worten; ohne Upload liest auch die eingebaute Stimme „none“ vor. Das **Rechen-Backend** steht standardmäßig auf CUDA, wenn eine NVIDIA-Karte erkannt wird, sonst auf der CPU (auf einem Mac als Apple Silicon (Metal) angezeigt). Es gibt drei **Modell**-Optionen: **v4.1 Small (beste Qualität)**, **v4.1 Small MF (um ein Mehrfaches schneller, gut für CPU)** und **v4 Large (Stimmpakete und Offline-Produktion; etwa 13 GB, braucht eine GPU mit viel VRAM)**. Als **Downloadquelle** stehen **Hugging Face (offiziell)** oder **hf-mirror.com (Mirror in Festlandchina)** zur Wahl.
- **VOICEVOX**: kostenlose japanische Figurenstimmen; wähle nach der Einrichtung eine Figur und einen Stil und spiele einen Test ab. Jede Figur hat eigene Nutzungsbedingungen, und wenn du erzeugtes Audio veröffentlichst, musst du sie als „VOICEVOX:Figurenname“ nennen.
- **AivisSpeech**: ebenfalls kostenlose japanische Stimmen; jedes Stimmmodell hat eine eigene Lizenz, prüfe sie also, bevor du erzeugtes Audio veröffentlichst.

Tippe nach der Installation auf der Einrichtungsseite auf **Stimme mit diesem Dienst erstellen**, und eine Stimme, die auf den lokalen Dienst zeigt, erscheint in deinen Vorlesestimmen. Der erste Start lädt die Modelle und kann ein bis zwei Minuten dauern. Um eine Engine loszuwerden, tippe auf ihrer Einrichtungsseite auf **Lokales GPT-SoVITS löschen** (bei den anderen heißt es „Lokales Irodori-TTS löschen“ usw.): Der Dienst wird beendet und der gesamte Installationsordner gelöscht. Hast du GPT-SoVITS auf ein selbst entpacktes Paket verwiesen, lässt **Dieses Paket nicht mehr verwenden** Fushi es nur vergessen und löscht keine Dateien.

## Wo das Installationsprotokoll zu finden ist

Die Schaltfläche auf der Einrichtungsseite heißt **Herunterladen und installieren**. Einen Download kannst du mit **Abbrechen** stoppen, und wenn du nach einer Unterbrechung erneut auf **Herunterladen und installieren** tippst, geht es dort weiter, wo er aufgehört hat.

- **Lokales Irodori-TTS / VOICEVOX / AivisSpeech**: Direkt unter **Herunterladen und installieren** steht die Zeile **Installationsprotokoll**. Sie öffnet ein Protokollfenster, aus dem du auswählen und kopieren kannst, mit der neuesten Ausgabe ganz unten. Schlägt die Installation fehl, erscheint auf der Seite eine rote Meldung, und der eigentliche Fehlertext steht im Installationsprotokoll.
- **Lokales GPT-SoVITS**: Seine Einrichtungsseite hat kein Installationsprotokoll; bei einem Fehler erscheint nur die rote Meldung (siehe die Tabelle unten).
- Startet der Dienst nach der Installation nicht („Der Dienst wurde beim Starten beendet. Prüfe das Protokoll.“ oder „Der Dienst wurde nicht rechtzeitig bereit. Prüfe das Protokoll.“), sieh dir **Dienstprotokoll** auf der Seite der installierten Engine an; alle vier Engines haben es.

## Was die Fehlermeldungen bei der Installation bedeuten

| Meldung | Was sie bedeutet und was zu tun ist |
|---|---|
| Der Download ist fehlgeschlagen. Prüfe dein Netzwerk oder wechsle die Downloadquelle und versuche es erneut; er wird an der abgebrochenen Stelle fortgesetzt. | Eine abgebrochene Verbindung, eine Zeitüberschreitung oder eine HTTPS-Verbindung, die nicht aufgebaut werden konnte, enden alle hier. Ein erneuter Versuch setzt den Download fort; bei GPT-SoVITS und Irodori-TTS kannst du auch eine andere **Downloadquelle** wählen. VOICEVOX und AivisSpeech laden nur von den offiziellen GitHub-Releases herunter, daher gibt es keine Quelle zum Wechseln. |
| Die heruntergeladene Datei hat die Prüfung nicht bestanden und wurde gelöscht. Bitte versuche es erneut. | Die Datei wurde fertig heruntergeladen, aber ihre Prüfsumme stimmte nicht (unterwegs beschädigt oder verändert). Sie wurde gelöscht; lade einfach erneut herunter. |
| Am Installationsort kann nicht geschrieben werden | Der Installationsordner ist nicht beschreibbar oder in Benutzung; wähle einen anderen **Installationsort**. |
| Entpacken fehlgeschlagen. Stelle sicher, dass genug freier Speicher vorhanden ist. | Meist zu wenig Platz; schaffe den in der Tabelle oben genannten Platz und versuche es erneut. |
| Diese Windows-Version kann keine 7z-Archive entpacken… | GPT-SoVITS entpackt mit einem in Windows eingebauten Werkzeug, das älteren Versionen fehlt: Aktualisiere Windows oder entpacke das Paket selbst und wähle **Entpacktes Paket verwenden**. |
| Kein Werkzeug zum Entpacken des Pakets gefunden… | VOICEVOX / AivisSpeech: Installiere unter Linux unzip (VOICEVOX) oder p7zip (AivisSpeech); unter Windows aktualisiere das System. |
| Die Einrichtung der Python-Umgebung ist fehlgeschlagen. Prüfe das Installationsprotokoll und versuche es erneut. | Irodori-TTS ist beim Installieren seines eigenen Python und PyTorch auf einen Fehler gestoßen; der Grund steht im **Installationsprotokoll**. |
| Dieser Computer wird nicht unterstützt / Für diese Plattform gibt es kein offizielles Paket | Das System oder die Architektur dieses Computers steht nicht in der Tabelle oben (zum Beispiel Windows auf ARM). |

Schlägt der Download immer wieder fehl und die Fehlermeldung erwähnt ein Zertifikat oder einen Handshake, siehe [Ein Modell oder eine lokale TTS-Engine lässt sich nicht herunterladen](/faq/model-download.de).

## Welche wählen

- **Einfach loshören**: die Systemstimme oder **Microsoft Edge**, nichts einzurichten;
- **Japanische Figurenstimmen auf einem bescheidenen Computer**: VOICEVOX oder AivisSpeech – kleine Downloads, die auf der CPU laufen;
- **Mit einer bestimmten Stimme vorlesen**: GPT-SoVITS (Windows + NVIDIA-Karte) oder Irodori-TTS – eine Stimmprobe reicht, um sie zu klonen;
- **Ein ganzes Buch oder einen Manga-Band offline in bester Qualität erzeugen**: Irodori-TTS v4 Large mit Stimmpaketen, das aber eine dedizierte GPU mit viel VRAM braucht, und ein ganzer Band kann Stunden dauern.

Fushi liefert keine Figurenstimmen mit; jede Stimme stammt von einer Engine, die du selbst einrichtest oder anbindest. Hast du Fushi noch nicht, hole es dir auf der [Download-Seite](/de/download).
