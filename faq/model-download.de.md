---
title: "Ein Spracherkennungsmodell, MOSS oder eine lokale TTS-Engine lässt sich nicht herunterladen – was nun?"
description: "Tippe erneut auf Herunterladen, und es geht dort weiter, wo es aufgehört hat; nichts beginnt von vorn. Den eigentlichen Grund findest du im Fehlertext (Spracherkennungsmodelle, MOSS) oder im Installationsprotokoll (lokales Irodori-TTS, VOICEVOX, AivisSpeech). Erwähnt der Fehler ein Zertifikat, einen Handshake oder CERTIFICATE_VERIFY_FAILED, sind die üblichen Ursachen das HTTPS- bzw. Web-Scannen von Antivirensoftware oder eine falsche Systemuhr."
category: "Fehlerbehebung"
order: 312
date: 2026-11-30
lang: de
---

Einiges in Fushi muss erst auf dein Gerät heruntergeladen werden, bevor es funktioniert: die [Spracherkennungsmodelle](/faq/asr-subtitles.de) für Videountertitel und Hörbuch-Transkription, MOSS (das Segmentierungsmodell für japanische Videountertitel) und die [lokalen TTS-Engines, die du in einem Schritt einrichten kannst](/faq/tts-voices.de) (GPT-SoVITS, Irodori-TTS, VOICEVOX, AivisSpeech). Sie reichen von einigen hundert MB bis weit über 10 GB, daher ist ein Download, der auf halbem Weg abbricht, das häufigste Problem.

## Zuerst erneut versuchen: Es wird fortgesetzt

- **Spracherkennungsmodelle und MOSS**: Der bereits heruntergeladene Teil bleibt erhalten, und erneutes Tippen auf **Modell herunterladen** oder **MOSS herunterladen** macht dort weiter, wo es aufgehört hat. Beim Herunterladen trennt und öffnet Fushi die Verbindung außerdem selbstständig neu, wenn sie stockt oder langsamer wird, und macht weiter. Unter **Einstellungen → Modelle → Spracherkennungsmodelle** ist eine Sprache, die nicht fertig wurde, mit **Teilweise heruntergeladen** markiert.
- **Lokale TTS-Engines**: Unter **Herunterladen und installieren** auf der Einrichtungsseite steht „Unterbrochene Downloads werden an der abgebrochenen Stelle fortgesetzt“; dasselbe gilt, wenn du auf **Abbrechen** getippt hast – die nächste Installation macht weiter.

Bei einer wackeligen Verbindung musst du also nichts löschen und von vorn beginnen; ein paar Mal erneut tippen reicht meist.

## Wo der eigentliche Grund angezeigt wird

Der Satz auf dem Bildschirm erzählt nicht immer die ganze Geschichte. Den rohen Fehler findest du hier:

- **Spracherkennungsmodelle**: Lädst du im Erzeugen-Panel für Untertitel oder im Panel „Transkription auf dem Gerät“ herunter, steht der Fehlertext direkt unter der Download-Schaltfläche; lädst du unter **Einstellungen → Modelle → Spracherkennungsmodelle** herunter, erscheint bei einem Fehler „Download fehlgeschlagen:“ gefolgt vom Grund.
- **MOSS**: in Rot unter **Segmentierung** im Erzeugen-Panel für Untertitel oder auf der Seite **Einstellungen → Modelle → Japanische Videountertitel**.
- **Lokales Irodori-TTS, VOICEVOX, AivisSpeech**: Auf der Einrichtungsseite erscheint eine rote Meldung, und der rohe Fehler steht im **Installationsprotokoll** unter **Herunterladen und installieren** auf derselben Seite – es öffnet ein Protokollfenster, aus dem du auswählen und kopieren kannst, mit den neuesten Zeilen ganz unten.
- **Lokales GPT-SoVITS**: Die Einrichtungsseite zeigt nur die rote Meldung und hat kein Installationsprotokoll. Was die einzelnen Meldungen bedeuten, steht im [Artikel zu den lokalen TTS-Engines](/faq/tts-voices.de).

Wenn du uns ein Download-Problem meldest, füge diesen rohen Fehlertext bei – er lässt sich viel leichter nachverfolgen als „der Download ist fehlgeschlagen“.

## Der Fehler erwähnt ein Zertifikat oder einen Handshake

Enthalten der Fehler oder das Protokoll Wörter wie `HandshakeException`, `CERTIFICATE_VERIFY_FAILED`, Zertifikat oder Handshake, ist die HTTPS-Verbindung bei der Prüfung des Zertifikats gescheitert, noch bevor Daten übertragen wurden. Häufige Ursachen:

- **HTTPS-Scannen oder Webschutz in Antiviren- / Sicherheitssoftware**: Diese Funktionen fangen verschlüsselte Verbindungen ab und legen ein eigenes Zertifikat vor, um den Inhalt prüfen zu können; akzeptiert der Downloader dieses Zertifikat nicht, scheitert der Handshake. Schalte Optionen wie „HTTPS-Scan“, „Scan verschlüsselter Verbindungen“ oder „Webschutz“ in deiner Sicherheitssoftware vorübergehend aus oder füge Fushi zu ihren Ausnahmen hinzu, und schalte sie nach dem Download wieder ein.
- **Eine falsche Systemuhr**: Zertifikate haben ein Beginn- und ein Ablaufdatum, und weicht das Datum des Computers stark ab, wird ein völlig gültiges Zertifikat als „noch nicht gültig“ oder „abgelaufen“ beurteilt. Stelle die Systemzeit auf automatische Synchronisierung, prüfe die Zeitzone und versuche es erneut.
- **Firmen- oder Schulnetzwerke**: Manche Netzwerke prüfen HTTPS-Verkehr, mit derselben Wirkung wie das Scannen oben. Probiere ein anderes Netzwerk (zum Beispiel dein Heimnetz oder einen Smartphone-Hotspot).

Sagt der Fehler, dass die Datei die Prüfung nicht bestanden hat („Die heruntergeladene Datei hat die Prüfung nicht bestanden und wurde gelöscht. Bitte versuche es erneut.“), wurde die Datei fertig heruntergeladen, aber ihr Inhalt war falsch, meist wieder, weil etwas sie unterwegs verändert hat; prüfe dasselbe. Fushi hat die fehlerhafte Datei bereits gelöscht, lade also einfach erneut herunter.

## Weitere häufige Situationen

- **Zu wenig Speicherplatz**: GPT-SoVITS braucht etwa 30 GB frei und Irodori-TTS etwa 6–12 GB; die Größen der Spracherkennungsmodelle und von MOSS stehen auf der Download-Schaltfläche oder in den Einstellungen. Geht der Platz aus, schlagen Download oder Entpacken fehl.
- **Eine beschädigte Modelldatei**: Ist ein Spracherkennungsmodell nicht lesbar, löscht Fushi es automatisch und bittet dich, es erneut herunterzuladen.
- **Es ist einfach langsam**: Ein Modell von mehreren GB braucht eben eine Weile; bewegt sich der Fortschrittsbalken, hab Geduld. Das Schließen des Panels stoppt den Download nicht, und beim erneuten Öffnen wird der Fortschritt wieder angezeigt.
