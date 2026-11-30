---
title: "Kann ich mit Fushi Japanisch anhand von Liedern lernen? Wie funktionieren Musikbibliothek, Liedtext-Suche und animierte Liedtexte?"
description: "Ja. Das Musikmodul von Fushi ist ein Player, der den Liedtext in den Mittelpunkt stellt. Du kannst lokale Musikordner hinzufügen, einen Jellyfin-/Emby-/OpenSubsonic-Server verbinden oder die Bibliothek auf einem anderen deiner Geräte über Fushi Interconnect abspielen. Auf der Liedtext-Seite tippst du Wörter an, um sie nachzuschlagen, wiederholst eine Zeile in einer Schleife und erstellst Karten, die genau diese Liedzeile enthalten. Lieder ohne Liedtext können japanische Untertitel durch Spracherkennung auf dem Gerät bekommen. Version 3.4 bringt 18 animierte Vollbild-Liedtext-Stile, MV-Titel, eine Wiedergabewarteschlange, Audioeffekte (EQ und mehr) sowie Import und Export von .m3u-Playlists. Verfügbar für Windows, macOS, Linux, Android und iOS."
category: "Lernmethode"
order: 405
date: 2026-11-30
lang: de
---

Ja. Liedtexte sind kurz und wiederholen sich, und man hört dieselben Lieder immer wieder – das eignet sich gut, um gesprochenen Wortschatz und ein Gefühl für die Sprache aufzubauen. Fushi hat in der unteren Leiste ein Modul **Musik**. Anders als ein gewöhnlicher Player ist es **auf den Liedtext ausgerichtet**: Jedes Wort darin lässt sich nachschlagen, eine nachgeschlagene Zeile kann zu einer Karte mit dem Liedausschnitt werden (in der Fushi-Wiederholung oder in Anki), und Hörzeit und Liedtext-Zeichen fließen in deine Lernstatistik ein.

Das Musikmodul gibt es für Windows, macOS, Linux, Android und iOS. Falls es in deiner unteren Leiste fehlt, aktiviere „Musik“ unter **Einstellungen → Navigation und Start → Funktionsmodule**.

## Woher die Musik kommt

- **Lokale Dateien**: Auf der Musikseite wählst du „Musikordner hinzufügen“, und Fushi scannt den ganzen Ordner in die Bibliothek. Verlustfreie Formate wie FLAC, ALAC und APE funktionieren, ebenso CUE + Einzeldatei-Rips. Liedtextdateien neben dem Audio und eingebettete Liedtexte werden automatisch erkannt.
- **Medienserver**: Unter „Musikquellen“ auf der Musikseite wählst du „Quelle hinzufügen“ → „Jellyfin-/Emby-/OpenSubsonic-Server“. Seit 3.4 gibt es bei Serverbibliotheken Alben, Favoriten, Server-Liedtexte und **Offline-Downloads** (aufs Gerät laden und ohne Verbindung hören). Wie du einen Anime-Server einrichtest, steht unter [Jellyfin-Anime in Fushi abspielen](/faq/jellyfin-setup.de).
- **Die Bibliothek auf deinem anderen Gerät**: Sobald Handy und Computer über [Fushi Interconnect](/faq/interconnect.de) gekoppelt sind, erhält das Musikmodul des Handys automatisch eine Quelle namens „Fushi-Gerät (Interconnect)“. Sie spielt die Bibliothek des Computers direkt ab, übernimmt deren Liedtexte, MVs und Playlists und kann Titel aufs Handy laden.

## Die Liedtext-Seite: Nachschlagen, Schleife, Karten erstellen

Während etwas läuft, tippst du auf die Leiste „Aktuelle Wiedergabe“, um die Player-/Liedtext-Seite zu öffnen:

- **Tippe ein Wort** im Liedtext an, und es öffnet sich dasselbe Nachschlage-Popup wie bei Büchern und Anime. Aktiviere „Beim Nachschlagen von Wörtern pausieren“, damit die Musik beim Nachschlagen anhält.
- **Diese Zeile wiederholen**, wenn du sie nicht verstanden hast, und mit „Nächste Zeile zur Schleife hinzufügen“ verlängerst du die Schleife.
- **Karten erstellen** mit dem Plus im Popup. Der Satz der Karte ist die Liedzeile, in der du nachgeschlagen hast, das Audio ist der Ausschnitt dieser Zeile aus dem Lied (mit etwas Puffer an beiden Seiten) und das Bild ist das Albumcover.
- **„Übersetzung anzeigen“, „Romanisierung anzeigen“ und „Furigana anzeigen“** funktionieren nur, wenn die Liedtextquelle sie enthält. Furigana stammen immer aus der Liedtextquelle; Fushi erzeugt sie nie selbst.
- **Liedtext durchsuchen** findet ein Wort im Liedtext des aktuellen Liedes, und ein Tipp auf ein Ergebnis springt zu dieser Zeile.
- **Liedtextquelle**: Gibt es keinen lokalen Liedtext, sucht Fushi bei „Online-Liedtexte (LRCLIB)“ nach einem exakten Treffer anhand von Titel, Interpret, Album und Dauer. Klappt das nicht (ein Cover oder ein Titel, der in Wahrheit ein Videotitel ist), öffne „Liedtextquelle wählen“ und suche mit dem echten Liedtitel. Stimmt das Timing nicht, korrigierst du es mit „Liedtext früher“ / „Liedtext später“.

Ist unter **Einstellungen → Allgemein → Lerntimer** die Option „Hören als Lernzeit zählen“ aktiv, fließen Hörzeit und Liedtext-Zeichen (jede Zeile wird einmal gezählt) in deine [Lernstatistik](/faq/stats.de) ein. Ist sie aus, zählen nur die Teile, in denen du auf der Liedtext-Seite ein Wort nachgeschlagen, eine Karte erstellt oder eine Zeile wiederholt hast.

## Kein Liedtext? Auf dem Gerät erzeugen

Anime-Lieder, Drama-CDs und ASMR haben oft nirgendwo einen Liedtext. Du kannst Fushi **japanische Untertitel auf dem Gerät transkribieren** lassen, und zwar an mehreren Stellen: auf der Liedtext-Seite (bei einem Lied ohne Liedtext gibt es dort eine Schaltfläche, auch im Quellenmenü), in den Titeldetails, bei „Untertitel für dieses Album generieren“ eines Albums oder bei „Untertitel für diese Quelle generieren“ einer Musikquelle. Das Ergebnis wird zur Quelle „Generierte Untertitel (ASR auf dem Gerät)“, und du kannst jederzeit zwischen ihr und den Online-Liedtexten wechseln. Es nutzt dieselben Modelle wie die [Generierung von Videountertiteln](/faq/asr-subtitles.de) und die Transkription von Hörbüchern, und es wird nichts hochgeladen. Auch Lieder auf Jellyfin-/Subsonic-Servern lassen sich transkribieren.

Wenn du nur **reinen Liedtext ohne Timing** hast, nutze „Liedtext automatisch mit dem Audio synchronisieren“. Fushi trennt den Gesang ab, transkribiert ihn, legt den reinen Liedtext Zeile für Zeile auf das Timing und speichert das Ergebnis als lokale LRC-Datei.

## Animierte Liedtexte im Vollbild (neu in 3.4)

Tippe in der Werkzeugleiste der Liedtext-Seite auf „**Animierter Liedtext**“, um zu animierten Liedtexten im Vollbild mit **18 Stilen** zu wechseln: Luminous, Mindscape, Metaphor, Lumiere, Hanabi, Nebbia, Diorama, Monet und mehr. Wähle einen in der Auswahl oder aktiviere „Zufälliger Stil für jedes Lied“. Die Animation folgt den Beats, dem Schlagzeug und dem Gesang des Liedes. Diese Analyse läuft auf deinem Gerät: Ohne die Analysemodelle nutzt sie eine einfache Analyse und wird genauer, sobald du die Modelle unter **Einstellungen → Musik** herunterlädst. „Animationsintensität“ reicht von Ruhig über Normal bis Chaotisch, und ein „KI-Design“ kann Farben für jedes Lied erzeugen (weise dafür zuerst unter Einstellungen → KI dieser Funktion einen KI-Anbieter zu).

Zwei Dinge solltest du wissen:

- Animierte Liedtexte **brauchen zeitsynchronisierte Liedtexte**. Mit reinem Liedtext lassen sie sich nicht öffnen.
- Die Vollbild-Animation ist **nur zum Anschauen**, Wörter lassen sich dort also nicht nachschlagen. Ein Tipp, Esc oder die Zurück-Taste bringt dich zur normalen Liedtext-Seite zurück – dort schlägst du nach.

## MV-Titel

Seit 3.4 werden Videodateien in Musikordnern als **MV-Titel** in die Bibliothek aufgenommen (in Listen mit „MV“ gekennzeichnet). Verschiebe Videos, die keine Musikvideos sind, deshalb vorher aus diesen Ordnern. Unter „Musikvideo“ in den Titeldetails kannst du „Lokales MV suchen“, eines von Hand „Verknüpfen“ und „MV abspielen“. Ist „MV hinter dem Liedtext zeigen“ aktiv, spielen die Liedtext-Seite und der animierte Liedtext das MV des Liedes stummgeschaltet im Hintergrund ab, passend zum Audio der Bibliothek.

In der Videobibliothek gibt es bei lokalen Videos außerdem „Anhören (nur Audio)“. Sie laufen im Musikplayer als Audio, auch im Hintergrund, und kommen als MVs in die Musikbibliothek. Füge sie einer Playlist hinzu, um eine Hörliste zu führen.

## Wiedergabewarteschlange, Audioeffekte, Playlists

- **Wiedergabewarteschlange**: Öffne sie über die Leiste „Aktuelle Wiedergabe“ oder die Liedtext-Seite, um die Reihenfolge der nächsten Titel zu ändern.
- **Audioeffekte**: Equalizer (EQ), Bässe/Höhen, Kanalbalance, Stereobreite, Mono und ein Limiter gegen Übersteuern. Stehen alle Regler auf null oder ist „Audioeffekte aktivieren“ aus, wird kein Filter eingefügt und die Wiedergabe bleibt bitgenau.
- **Playlists**: Nutze „Neue Playlist“. „Playlist-Datei importieren“ akzeptiert .m3u / .m3u8, und „Als .m3u8 exportieren“ nimmt eine Playlist in andere Player mit.

## Nicht dasselbe wie der „Liedtext-Modus“ bei Hörbüchern

Hörbücher im Regal haben einen Lesemodus namens „**Liedtext-Modus**“ (seit 3.4 ein eigener Lesemodus). Er setzt den Text Satz für Satz, hält den aktuellen Satz in der Mitte und scrollt mit der Erzählung mit, und auch dort kannst du Wörter antippen, um sie nachzuschlagen. Er gehört zu den [Hörbüchern](/faq/audiobook.de) und ist von der Liedtext-Seite des Musikmoduls getrennt.

## Unterschiede zwischen den Plattformen

- Wiedergabe, Liedtexte, Nachschlagen, Karten erstellen, animierte Liedtexte, Medienserver und Interconnect-Freigabe gibt es auf allen fünf Plattformen.
- **Plugins für Online-Musikquellen** (Drittanbieter-Quellen, die aus .fushiplug-Dateien installiert werden) gibt es unter iOS nicht. Warum, steht unter [Die Einschränkungen unter iOS](/faq/ios-limits.de).
- Das Erzeugen von Liedtexten braucht Spracherkennung auf dem Gerät, und die zugehörigen Schaltflächen erscheinen nur auf Geräten, die sie unterstützen.
