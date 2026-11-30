---
title: "Glossar: Was bedeuten SRS, Mining, Raw, Furigana, Pitch Accent und Hook?"
description: "Immersion, SRS, Mining, Raw, Furigana, Pitch Accent, Häufigkeit, einsprachiges Wörterbuch, OCR, Transkription, Hook, Scraping, Seeding, Erweiterung / Quelle / Repository, Verbindung zwischen Geräten, Debug-Build … nach Themen gruppiert, je eine Zeile. Komm hierher zurück, wenn ein anderer Artikel ein Wort verwendet, das du nicht kennst."
category: "Über Fushi"
order: 35
date: 2026-11-30
lang: de
---

Nach Themen gruppiert, je ein bis zwei Sätze. Zu verlinkten Begriffen gibt es einen eigenen Artikel.

## Lernmethode

- **Immersion**: eine Sprache erwerben, indem man große Mengen an Inhalten, die einem gefallen, in dieser Sprache anschaut, anhört und liest – statt Regeln auswendig zu lernen und Übungen zu machen. Die ganze App ist darauf ausgelegt; die Theorie steht im [Immersions-Leitfaden](/de/immersion).
- **Verständlicher Input / i+1**: Inhalte, die nur ein wenig über deinem aktuellen Niveau liegen – größtenteils verständlich, mit ein paar unbekannten Stellen – sind der wirksamste Input. Der Maßstab für die Materialauswahl.
- **Aktives Lernen / passive Immersion**: aktiv = nachschlagen, minen, wiederholen; passiv = Anime, der im Hintergrund läuft. Du brauchst beides: das Erste klein und präzise, das Zweite in großer Menge.
- **SRS (Spaced Repetition)**: etwas genau dann wiederholen, bevor man es vergessen würde; die in Fushi eingebaute [Fushi-Wiederholung](/faq/srs.de) und Anki sind beide diese Art von Software.
- **Anki**: kostenlose SRS-Software und die Alternative zur Fushi-Wiederholung: Von Fushi erstellte Karten landen standardmäßig in der Fushi-Wiederholung oder können stattdessen zum Wiederholen an Anki gesendet werden. [Was es ist und was du installieren solltest](/faq/anki-intro.de).
- **FSRS**: Ankis neuerer Planungsalgorithmus, standardmäßig aus – [von Hand einschalten](/faq/anki-basics.de); die Fushi-Wiederholung kann ebenfalls FSRS-7 verwenden.
- **RWKV**: der Standard-Planer der Fushi-Wiederholung; ein neuronales Netz, das aus deinem gesamten Wiederholungsverlauf schätzt, wie gut du dich gerade an jede Karte erinnerst.
- **Mining**: unbekannte Wörter aus dem, was du schaust, in Karten für die Fushi-Wiederholung oder Anki verwandeln. In Fushi ist das das Plus im Nachschlage-Popup. [Was ist Sentence Mining](/faq/sentence-mining.de).
- **Stapel (Deck)**: eine Gruppe von Karten, in der Fushi-Wiederholung wie in Anki; **Notiztyp / Vorlage**: welche Felder eine Karte hat und wie ihre beiden Seiten angezeigt werden. Die Fushi-Wiederholung verwendet standardmäßig „Fushi card“; an Anki gesendete Karten verwenden standardmäßig die Vorlage **Lapis**.
- **Kaishi 1.5k**: ein Starter-Stapel mit 1.500 Wörtern für absolute Anfänger; sobald du einfache Sätze lesen kannst, fang mit Immersion an.

## Japanisch

- **Kana / Gojūon**: Hiragana und Katakana, je 46 Grundlaute, die Grundlage der japanischen Schrift und das Einzige, was du zuerst auswendig lernen musst.
- **Furigana**: kleine Kana-Lesungen über den Kanji. Der Reader und die Wörterbücher von Fushi können sie anzeigen.
- **Pitch Accent**: das Steigen und Fallen der Tonhöhe innerhalb eines Wortes – はし mit unterschiedlicher Tonhöhe ist 箸 oder 橋. Die Akzentmarkierungen im Nachschlage-Popup und das Pitch-Accent-Wörterbuch beziehen sich darauf.
- **Häufigkeit**: wie oft ein Wort in einem Korpus vorkommt; niedrigere Zahl = häufiger. Hilft zu beurteilen, ob ein Wort eine Karte verdient, und [neue Karten zu ordnen](/faq/anki-basics.de).
- **Einsprachig / zweisprachig**: Wörterbücher, eingeteilt nach der Sprache ihrer Definitionen. Einsprachig (J–J) erklärt Japanisch auf Japanisch; zweisprachig fügt eine Übersetzung hinzu. Ab der Mittelstufe sollte das einsprachige dein Hauptwörterbuch sein.
- **Kokugo-Wörterbuch**: ein japanisches Wörterbuch für Japanischsprechende (Meikyō, Daijisen, Shinmeikai und ähnliche).
- **Rōmaji**: Japanisch in lateinischen Buchstaben, `Sousou no Frieren`. [Nutze es bei der Suche nach Releases](/faq/search-tips.de).
- **Raw / Subbed**: das Original ohne übersetzte Untertitel / eine Version mit Untertiteln; für Japanisch willst du Raws. [Mehr Begriffe aus Release-Namen](/faq/release-names.de).

## Nachschlagen und Wörterbücher

- **Nachschlage-Popup**: das Wörterbuchfenster, das sich beim Antippen eines Wortes öffnet – Definitionen, Pitch Accent, Häufigkeit, Audio und das Plus sind alle darin.
- **Yomitan**: die Browser-Erweiterung zum Nachschlagen (früher Yomichan); ihr Wörterbuchformat ist zum De-facto-Standard geworden und Fushi liest es direkt. [Was Shift-Nachschlagen ist](/faq/browser-lookup.de).
- **Yomitan-Wörterbücher / MDX / DSL / StarDict**: die Wörterbuchformate, die Fushi akzeptiert, [so importierst du sie](/faq/dictionaries.de).
- **Empfohlenes Paket**: der 9,5 GB große Ein-Tipp-Download im Onboarding – Wörterbücher, Pitch Accent, Häufigkeit, Aussprachebibliothek. [Kann ich es überspringen](/faq/pack.de).
- **Aussprachebibliothek / Audioquellen**: woher das Wortaudio hinter der Lautsprecher-Schaltfläche stammt; lokale Bibliotheken und Online-Quellen lassen sich beide einrichten.
- **Globales Nachschlagen**: Text in einer anderen App markieren und das Nachschlagen von Fushi per Tastenkürzel (Windows / macOS / Linux) oder über das System-Textmenü / den schwebenden Ball (Android) aufrufen. [So benutzt du es](/faq/global-lookup.de).
- **Deflexion**: 食べなかった zurück in 食べる verwandeln, bevor nachgeschlagen wird. Wörterbücher führen Grundformen; deshalb findet jede gebeugte Form den Eintrag.

## Untertitel und Video

- **Extern / eingebettet / eingebrannt**: eine Untertiteldatei neben dem Video / eine in die mkv gepackte Spur / in das Bild gemalter Text. [Welche sich nachschlagen lassen](/faq/subtitle-types.de).
- **SRT / ASS / VTT**: drei Text-Untertitelformate. [Die Unterschiede](/faq/subtitle-formats.de).
- **Primärer / sekundärer Untertitel**: die zwei Untertitelspuren, die Fushi gleichzeitig zeigt – der primäre zum Nachschlagen, der sekundäre als Übersetzungshilfe. [Mit einem sekundären Untertitel den Übergang schaffen](/faq/secondary-subtitle.de).
- **Sync / Offset**: den gesamten Untertitel früher oder später schieben, damit er zum Ton passt. [Wenn er nicht passt](/faq/subtitle-sync.de).
- **Jimaku**: eine von der Community gepflegte Seite für japanische Untertitel; die Anime-Downloads von Fushi können dort automatisch Treffer finden.
- **mkv / mp4, H.264 / HEVC, 1080p, Bitrate**: Container, Codec, Auflösung, Schärfe. [Die Videobegriffe](/faq/video-basics.de).
- **BDRip / WEB-DL / TVRip, Release-Gruppe, Batch**: woher ein Release stammt und wie es veröffentlicht wurde. [Release-Namen lesen](/faq/release-names.de).
- **Scraping**: eine Serie am Dateinamen erkennen und Poster, Inhaltsangabe und Episodenliste aus dem Web holen. [Was es ist und wie man es nutzt](/faq/scraping.de).
- **Metadaten**: die Daten, die das Scraping liefert. **NFO**: das Dateiformat, das sie neben dem Video speichert; Jellyfin / Kodi lesen es ebenfalls.
- **Jellyfin / Emby / Plex**: Medienserver, die auf einem NAS laufen und Video auf deine Geräte streamen; Fushi verbindet sich mit allen dreien direkt. [Was sie sind](/faq/media-servers.de), [wie man sich verbindet](/faq/jellyfin-setup.de).
- **Streaming / Transcodierung**: Abspielen während der Übertragung / der Server wandelt das Video in Echtzeit in ein Format um, das der Client abspielen kann.

## Manga und Bücher

- **OCR**: Text in Bildern erkennen. Manga muss per OCR verarbeitet werden, bevor man Wörter antippen kann; das eingebaute Modell von Fushi läuft auf dem Gerät. [Manga online lesen](/faq/manga-online.de).
- **mokuro / .mokuro**: ein Manga-Format mit OCR-Ergebnissen (Position und Inhalt jeder Zeile auf jeder Seite), auf das sich das Antippen von Manga in Fushi stützt; der eingebaute Mokuro-Katalog liefert Titel bereits fertig verarbeitet mit.
- **EPUB / TXT**: die E-Book-Formate, die Fushi liest; andere (mobi, azw3) mit Calibre konvertieren.
- **Hörbuch / Alignment-Datei**: Sprechaudio plus ein Untertitel, der das Audio mit dem Text abgleicht. [Wie die drei zusammenpassen](/faq/audiobook.de).
- **Transkription (ASR)**: eine Maschine hört Audio ab und schreibt den Text auf. Fushi nutzt das, um Alignment-Dateien für Hörbücher ohne Untertitel zu erzeugen, vollständig auf dem Gerät.
- **Trefferquote**: der Anteil der Cues eines Hörbuchs, die ihren Platz im Text gefunden haben; bei niedrigem Wert das Suchfenster anpassen.

## Online-Quellen und Downloads

- **Erweiterung / Quelle / Repository**: Eine Erweiterung ist eine APK mit einer oder mehreren Online-Quellen (Adapter für eine Website); ein Repository ist die Adresse, die installierbare Erweiterungen auflistet. Fushi ist mit **Mihon**- (Manga) und **Aniyomi**-Erweiterungen (Video) kompatibel und nutzt für Romane **LNReader**-Plugins. [Installation](/faq/mihon.de).
- **Stream (Hoster)**: die verschiedenen Wiedergabequellen derselben Episode in einer Videoquelle, die sich in Qualität und Verfügbarkeit unterscheiden.
- **BT / Torrent / Magnet-Link / Seeding / Tracker / DHT**: alles erklärt im [BT-Artikel](/faq/bittorrent.de).
- **BT-Seite**: eine Index-Website, die Torrents auflistet. Fushi liefert keine BT-Seiten mit; du fügst eigene unter Einstellungen → Onlinedienste → Ressourcen-Indexer hinzu. **Torznab**: eine einheitliche API für Index-Seiten, bereitgestellt von Jackett / Prowlarr, die am selben Ort hinzugefügt wird.
- **Durchsuchen**: ein Modul in der unteren Leiste mit Entdecken, Online-Quellen, Erweiterungen und Download-Aufgaben (unter iOS nicht vorhanden).
- **KI-Download**: Du nennst einer KI den Titel, und sie findet das Werk, wählt ein Release aus und lädt es herunter oder abonniert es – über einen KI-Anbieter, den du einrichtest. [Wie es funktioniert](/faq/ai-download.de).
- **qBittorrent**: ein verbreiteter BT-Client, den Fushi extern steuern kann.
- **Abonnement**: Fushi prüft regelmäßig auf neue Episoden und lädt sie automatisch herunter.
- **AniList / MAL / AniDB / VNDB / Bangumi**: Datenbanken von Werken, die Fushi nutzt, um Serien zu erkennen, Details zu holen und den Fortschritt festzuhalten.

## Galgames

- **Galgame / Visual Novel (VN)**: Spiele, die über Text, Charakterbilder und Sprachausgabe voranschreiten – das reichhaltigste Immersionsmaterial überhaupt. [Ein Spiel in Fushi einhängen](/faq/galgame.de).
- **Hook / Texthooker**: den aktuell angezeigten Dialog aus dem Spielprozess herausziehen. **Spezialcode (H-Code)**: eine von Hand geschriebene Erfassungsregel für ein bestimmtes Spiel, wenn die Engine nicht erkannt wird.
- **Text-Thread**: die mehreren Textströme, die ein Hook erfasst; du wählst den mit dem sauberen Dialog.
- **Locale-Wechsel / Locale Emulator**: alte Spiele mit japanischer Locale starten, ohne die Systemsprache zu ändern, um unleserlichen Text zu vermeiden.
- **Hochskalieren / Magpie**: ein Werkzeug, das ein niedrig aufgelöstes Spielfenster auf Vollbild vergrößert.

## Fushis Eigenes

- **Verbindung zwischen Geräten (Interconnect)**: direkte Verbindung zwischen Fushi-Geräten, eines als **Host**, der seine Bibliothek teilt, die anderen als **Clients**; zu Hause per LAN, von außerhalb wählt es automatisch eine funktionierende Route oder geht über einen P2P-Tunnel. [Einrichtung](/faq/interconnect.de).
- **fushi_server / Fushi-Server**: ein Fushi-Host ohne GUI, der auf einem NAS oder Server läuft und für deine Geräte herunterlädt, transkribiert, OCR durchführt und die Fushi-Wiederholung ausführt. [Bereitstellung](/faq/server.de).
- **Stable / Debug**: die beiden Download-Kanäle; Debug bekommt neue Funktionen zuerst. [Der Unterschied](/faq/channels.de).
- **Onboarding**: der Einrichtungsassistent beim ersten Start; über Einstellungen → Allgemein → Erste-Schritte-Anleitung erneut ausführbar. [Die Schritte](/faq/onboarding.de).
- **Vertonter Manga**: einen Manga-Band in eine mehrstimmige Audioversion verwandeln, die du beim Lesen hören kannst. [So erstellst du einen](/faq/voiced-manga.de).
- **Medien-Tracking**: ein optionales Modul, das synchronisiert, was du in Fushi schaust und liest, mit AniList, MangaBaka und Bangumi. [Einschalten](/faq/media-tracking.de).
- **Browser-Erweiterung**: Fushis eigene Erweiterung zum Nachschlagen auf jeder Webseite. [Shift-Nachschlagen](/faq/browser-lookup.de).
- **Cloud-Backup / Sync & Backup**: Daten bei Google Drive / WebDAV oder in einer lokalen Datei sichern, [wo deine Daten liegen](/faq/data.de).
