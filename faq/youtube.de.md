---
title: "Kann ich mit Fushi Japanisch über YouTube lernen? Kann ich in Online-Videos Wörter nachschlagen?"
description: "Ja. Füge einen YouTube-Link in Fushis „Video importieren“ ein, und das Video läuft im integrierten Player, bis zu 4K; die japanischen Untertitel des Videos (auch automatisch generierte) lassen sich antippen, um Wörter nachzuschlagen, und mit dem Originalton und dem Clip der Zeile in Karten übernehmen (standardmäßig in die Fushi-Wiederholung, alternativ in Anki). Netflix, Bilibili und andere Web-Videos laufen standardmäßig in Fushis eigenem Player und können Untertitel erzeugen; bei YouTube-Livestream-Aufzeichnungen lässt sich die Chat-Wiedergabe anzeigen."
category: "Video"
order: 89
date: 2026-11-30
lang: de
---

YouTube ist eine Fundgrube zum Japanischlernen: Alltags-Vlogs japanischer YouTuber, Gameplay-Kommentare, Nachrichten, Interviews, Kanäle zum Japanischlernen – ein viel breiteres Angebot als Anime, und viele Videos haben japanische Untertitel, entweder vom Ersteller hochgeladen oder von YouTube automatisch erzeugt. Fushi kann YouTube-Videos direkt abspielen und macht aus diesen Untertiteln welche, die du zum Nachschlagen antippen und in Karten übernehmen kannst.

Zuerst die Grenzen: Fushi **ist kein YouTube-Client** – es gibt keine App-interne Suche, keine Abos, Empfehlungen, Kommentare oder Anmeldung. Du suchst das Video auf YouTube und **importierst es Link für Link**. Nach dem Import verhält es sich ähnlich wie ein lokales Video.

## Ein YouTube-Video in Fushi importieren

1. Suche das Video auf YouTube (Web oder Mobile-App) und kopiere den Link. `youtube.com/watch?v=…`, `youtu.be/…`, `shorts/…` und `m.youtube.com/…` werden alle erkannt.
2. Tippe in Fushis Videobibliothek auf **Video importieren**, füge den Link in **Video-Stream-URL** ein und tippe auf **Importieren**.
3. Am Desktop kannst du den Link auch direkt aus der Adressleiste des Browsers in das Fenster der Fushi-Videobibliothek **ziehen**; der Import öffnet sich und wird automatisch abgeschlossen.
4. Das Video wird als Streaming-Eintrag in die Bibliothek aufgenommen: Fushi holt einmalig den echten Titel und das Vorschaubild für das Cover. Egal, wie der Link geschrieben ist, dasselbe Video wird als ein Eintrag erkannt, es gibt also keine Duplikate. Wenn du es später aus der Bibliothek öffnest, geht es dort weiter, wo du aufgehört hast.

Fushi ermittelt den Videostream bei jedem Öffnen neu, du brauchst also ein Netzwerk, das YouTube normal erreichen kann; gelöschte, private oder regional gesperrte Videos lassen sich nicht öffnen.

## Qualität

Fushi spielt YouTubes getrennte Video- und Audiostreams ab, **bis zu 4K**. Die Standardqualität stellst du unter **Einstellungen → Video → Wiedergabe → „YouTube-Qualität“** ein: „Automatisch“ stellt Flüssigkeit an die erste Stelle (bis zu 1080p); wähle 2160p für 4K. Während der Wiedergabe kannst du auch vorübergehend im Qualitätsmenü des Players umschalten. Die wenigen Videos ohne getrennte Streams lassen sich nur in 360p abspielen – das ist eine Einschränkung auf YouTubes Seite.

## Untertitel: Japanische Spur wählen und Wörter antippen

Öffne nach dem Start des Videos im Player das Menü **Untertitel**; jede Untertitelspur, die das Video auf YouTube hat, bekommt eine eigene Zeile:

- **Manuelle Untertitel** (vom Ersteller hochgeladen) stehen zuerst und zeigen nur den Sprachnamen;
- **Automatisch generierte Untertitel** sind hinter dem Sprachnamen mit „(automatisch generiert)“ markiert – YouTube hat sie per Spracherkennung erstellt;
- **Übersetzte Untertitel** sind hinter dem Sprachnamen mit „(übersetzt)“ markiert – YouTubes maschinelle Übersetzung.

Beim Öffnen des Videos hängt Fushi automatisch zuerst die passendste Spur an (manuelle Untertitel haben Vorrang vor automatisch generierten); ist es nicht die gewünschte Sprache, wechsle im Menü.

Wähle eine japanische Spur, und der Untertitel erscheint im Bild: **Tippe auf Wörter, um sie nachzuschlagen, und auf das Plus, um eine Karte zu erstellen** – genau wie bei Anime. Eine Spur wird erst heruntergeladen, wenn du sie wählst, das Öffnen eines Videos lädt also nicht alle Sprachen auf einmal. Wenn eine Spur meldet, dass sie keinen Text enthält, probiere eine andere.

Ein paar Tipps:

- **Bevorzuge manuelle japanische Untertitel** – sie sind am genauesten. Viele japanische YouTuber untertiteln ihre Videos selbst, besonders Kanäle zum Japanischlernen;
- **Automatisch generierte Untertitel** sind brauchbar, enthalten aber falsche Schriftzeichen, und auch die Zeilenumbrüche stimmen nicht immer – gut genug, wenn du nur ein paar Wörter nachschlagen willst; gleiche sie vor dem Erstellen einer Karte mit dem Ton ab und korrigiere Fehler im Karteneditor;
- Übersetzte Untertitel taugen nur für einen schnellen Blick zur Orientierung – lerne nicht daraus;
- Hat ein Video gar keine japanischen Untertitel, kannst du über **Untertiteldatei importieren…** im Untertitelmenü trotzdem eine eigene Untertiteldatei anhängen.

Beim Erstellen einer Karte werden Satzaudio und animiertes Bild / Clip der Karte anhand des Timings der Zeile direkt aus YouTubes echten Video- und Audiostreams geschnitten – keine Bildschirmaufnahme, Ton und Bild haben also Originalqualität. Mehr zum Erstellen von Karten: [deine erste Karte erstellen](/faq/first-card.de); zum Nachschlag-Popup: [so benutzt du das Nachschlag-Popup](/faq/lookup-popup.de).

## Keine japanischen Untertitel? Erzeuge sie

Seit 3.4.0 können auch Online-Streams wie YouTube in der **Untertitel-Werkbank** **Untertitel erzeugen**: Fushi holt das Audio der Folge auf dein Gerät, transkribiert es mit dem Sprachmodell auf dem Gerät und löscht das temporäre Audio, sobald der Untertitel gespeichert ist; siehe [keine japanischen Untertitel – was tun?](/faq/asr-subtitles.de). **An eingebettete Untertitel ausrichten** in der Werkbank muss eine Referenzspur aus einer lokalen Videodatei extrahieren und funktioniert deshalb bei YouTube nicht; wenn ein Werkzeug das benötigte Audio oder die Datei nicht bekommt, nennt die Werkbank den Grund darunter.

Bei **Livestream-Aufzeichnungen** mit Chat-Wiedergabe kann der Player ein Panel **Chat-Wiedergabe** öffnen, dessen Nachrichten der Wiedergabeposition folgen; mit „Zurück zu jetzt“ kehrst du in die Gegenwart zurück. Unter **Einstellungen → Video** kannst du wählen, ob das Chat-Panel automatisch geöffnet wird, wenn eine Aufzeichnung Chat hat, und ob Benutzernamen angezeigt werden.

Alles Übrige im Player – zeilenweises Springen, die aktuelle Zeile wiederholen, automatische Pause, die Untertitelliste, Geschwindigkeit – funktioniert wie gewohnt; siehe [effiziente Steuerung zum Lernen mit Video](/faq/video-shortcuts.de).

## Und Netflix, Bilibili und andere Videoseiten?

Andere Videoseiten als YouTube (Netflix, Bilibili, niconico, Prime Video, TVer usw.) liefern eine Webplayer-Seite statt einer Videodatei. Seit 3.4.0 **laufen solche Web-Videos standardmäßig in Fushis eigenem Player**: Öffne die Seite in Fushis **Browser** (Tab „Browser“, auf allen fünf Plattformen), und die Wiedergabeseite wird an Fushis Player übergeben – mit Fushi-Untertiteln, Nachschlagen und Wiedergabefortschritt; Vollbild und Drehung steuert Fushi. Wenn du das für eine Seite nicht möchtest, wähle im Seitenmenü „Videos dieser Website nicht mehr in Fushi abspielen“. Unter Windows öffnet das Einfügen einer solchen Adresse in „Video importieren“ ebenfalls den integrierten Webplayer (auf anderen Plattformen öffnest du sie über den Browser). Auch Web-Videos können in der Untertitel-Werkbank Untertitel erzeugen, und die Mining-Warteschlange zeigt, warum eine Karte fehlgeschlagen ist, und lässt dich sie einzeln erneut versuchen.

Du kannst weiterhin die **Fushi-Browser-Erweiterung** nutzen: Spiele das Video wie gewohnt im Browser deines Computers ab, und die Erweiterung blendet Untertitel über dem Video ein, sodass du ein Wort antippen oder mit gedrückter Umschalttaste darüberfahren kannst, um es nachzuschlagen, dazu eine Untertitel-Seitenleiste für die ganze Folge; das Erstellen der Karten übernimmt die Fushi-Desktop-App. So kannst du auch YouTube im Browser ansehen, was sich für Videos eignet, die du lieber im Web schauen als importieren möchtest. Siehe [Wörter mit der Browser-Erweiterung nachschlagen](/faq/browser-lookup.de).

Für Seiten, bei denen du die Adresse der Videodatei direkt bekommst (mp4, HLS- / m3u8-Direktlinks), füge sie wie einen YouTube-Link in **Video-Stream-URL** ein und trage bei Bedarf unter „Erweitert (Anti-Leech-Header)“ Referer / User-Agent ein.

## Häufige Situationen

- **Nach dem Import lädt es ständig oder meldet einen Fehler**: Prüfe zuerst im Browser, ob das Video selbst noch läuft (nicht gelöscht, nicht privat, keine Regions- oder Altersbeschränkung), dann, ob dein aktuelles Netzwerk YouTube normal öffnen kann;
- **Das Untertitelmenü hat gar keine YouTube-Spuren**: Das Video hat auf YouTube schlicht keine Untertitel (auch keine automatisch generierten); es bleibt nur, eine Untertiteldatei manuell zu importieren;
- **Ruckelnde Wiedergabe**: Stelle unter **Einstellungen → Video → Wiedergabe → „YouTube-Qualität“** von 2160p auf „Automatisch“ zurück oder schalte im Qualitätsmenü des Players vorübergehend eine Stufe herunter – 4K fordert Netzwerk und Dekodierung stark;
- **Die Bibliothek zeigt ein Platzhalter-Cover**: Der Download des Vorschaubilds ist beim Import fehlgeschlagen (es wird einmal erneut versucht, dann gibt es einen Platzhalter); die Wiedergabe ist nicht betroffen.

## Tipps zum Japanischlernen mit YouTube

- **Fang mit Inhalten an, die dir ohnehin Spaß machen**: Gameplay, Kochen, Reise-Vlogs, Kanäle von Synchronsprechern oder VTubern, die du magst – dranzubleiben ist wichtiger als alles andere;
- **Beginne mit Videos mit manuellen japanischen Untertiteln** und wechsle zu Videos nur mit automatischen Untertiteln, sobald dein Hörverstehen besser wird;
- Bei schnellen Sprechern drücke **[**, um eine Stufe langsamer zu stellen, und kombiniere es mit **Strg+Umschalt+P** „Nach jeder Zeile pausieren“, um Zeile für Zeile zu hören;
- Ein paar der nützlichsten Zeilen pro Video als Karten reichen völlig aus – mach nicht für jedes neue Wort eine Karte.

Wenn du Fushi noch nicht hast, hol es dir auf der [Download-Seite](/de/download); mehr zum Immersionslernen findest du unter [Immersion](/de/immersion).
