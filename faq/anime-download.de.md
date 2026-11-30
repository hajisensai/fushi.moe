---
title: "Anime in Fushi streamen oder herunterladen? Was soll ich wählen, und wie bekomme ich japanische Untertitel?"
description: "Streaming: Eine Videoquellen-Erweiterung installieren und auf Wiedergabe drücken. Herunterladen: Zuerst eine eigene BT-Seite oder einen Torznab-Indexer hinzufügen, dann das Werk unter Durchsuchen → Entdecken finden, auf \"Ressourcen suchen\" tippen und eine Veröffentlichung wählen (oder einfach die KI zum Herunterladen bitten); Wiedergabe schon während des Downloads, automatische Zuordnung japanischer Jimaku-Untertitel, Abo für neue Folgen. Fürs Nachschlagen und Kartenerstellen ist der Download besser. Verfügbar unter Windows, macOS, Linux und Android, nicht unter iOS."
category: "Downloads"
order: 90
date: 2026-11-30
lang: de
---

In Fushi gibt es zwei Wege, Anime zu schauen, und beide haben ihren eigenen Zweck:

| | Streaming (Videoquellen-Erweiterungen) | Herunterladen |
|---|---|---|
| Vorgehen | Eine Aniyomi-Videoquellen-Erweiterung installieren und auf Wiedergabe drücken | Werk finden → Veröffentlichung (BitTorrent) wählen → herunterladen → wird zur Bibliothek hinzugefügt |
| Untertitel | Was der Stream mitbringt, nicht unbedingt Japanisch | Japanische [Jimaku](https://jimaku.cc)-Untertitel, automatisch Folge für Folge zugeordnet |
| Bibliothek / offline | Kann zur Bibliothek hinzugefügt oder heruntergeladen werden | In der Bibliothek, nach Serie gruppiert, Metadaten automatisch abgerufen |
| Neue Folgen | Von Hand prüfen | Abonnieren: Neue Folgen werden heruntergeladen und von selbst ins Regal gestellt |
| Am besten für | Mal kurz reinschauen | Ernsthaftes Immersionslernen + Karten erstellen |

Wenn du Japanisch lernst und Wörter antippen und Karten erstellen willst, **lade zuerst herunter**: Rohvideo plus Jimaku-Untertitel ist die reibungsloseste Kombination zum Nachschlagen und für Karten. Streaming wird in [Wie streame ich Anime über eine Videoquelle?](/faq/anime-online.de) behandelt; der Rest hier dreht sich ums Herunterladen.

**Windows, macOS, Linux und Android; die iOS-Version hat wegen der App-Store-Regeln keine Suche und keinen Download.**

## Zuerst eine Ressourcenquelle hinzufügen

Fushi **liefert keine BT-Seiten mit**. Bevor du herunterlädst, sagst du ihm also, wo gesucht werden soll: **Einstellungen → Onlinedienste → Ressourcen-Indexer**, dann unter „BT-Seiten“ auf „BT-Seite hinzufügen“ und die Adresse einer Seite eingeben, die du nutzt (Fushi findet beim Hinzufügen selbst heraus, wie man sie durchsucht; bei nicht erkannten Seiten kannst du eine Parser-Regel einfügen). Oder verbinde unter „Torznab-Indexer“ Jackett / Prowlarr. Wenn du von einer älteren Version aktualisiert hast, wurden die früheren eingebauten Quellen automatisch in deine eigenen BT-Seiten umgewandelt. Details stehen im [BitTorrent-Artikel](/faq/bittorrent.de).

## Das Werk finden

Untere Leiste **Durchsuchen → Entdecken** (der Tab „Entdecken“ der Videobibliothek funktioniert genauso): Suche nach Filmen, Serien und Anime oder wähle aus den beliebten Titeln, den Anime der aktuellen Saison oder dem Ausstrahlungskalender. Auf der Seite eines Werks:

- **Ressourcen suchen**: Fushi durchsucht die von dir hinzugefügten BT-Seiten und Torznab-Indexer mit dem Originaltitel / den Aliasen des Werks (jede BT-Seite lässt sich auf Anime, Filme, Serien usw. einstellen). Die Ergebnisse werden nach Release-Gruppe und Auflösung zu „Versionen“ zusammengefasst; mit „Alle Veröffentlichungen“ siehst du die Rohliste.
- **Abonnieren**: Bei einer laufenden Serie verfolgst du neue Folgen von der gewählten Release-Gruppe und in der gewählten Auflösung.
- **Untertitel suchen**: Untertitel für dieses Werk separat suchen.
- **⋯ → KI bitten, ein Werk herunterzuladen**: Ein Satz genügt, und die KI findet das Werk und wählt eine Veröffentlichung – siehe [Was ist KI-Download?](/faq/ai-download.de).

Wenn du fehlende Folgen einer Sammlung in deiner Bibliothek ergänzt oder über „Verwandte Werke“ herunterlädst, öffnet sich der Dialog **Anime-Download**: Wähle das Werk auf AniList, und die „BT-Suchbegriffe“ werden mit dem Originaltitel gefüllt. Die Ergebnisse lassen sich nach **Roh / Englisch übersetzt / Nicht-Englisch** filtern (für Japanisch „Roh“ wählen), auf **Nur vertrauenswürdige** beschränken und nach **Seeder / Veröffentlicht / Größe** sortieren; Staffelpakete sind mit „Sammelpaket“ markiert.

Wenn nichts auftaucht, liegt es meist an den Suchbegriffen – siehe [Ich finde einen Anime nicht](/faq/search-tips.de).

## Herunterladen

Wähle eine Veröffentlichung und lade sie herunter; die Aufgabe kommt in die Warteschlange, den Fortschritt siehst du unter **Durchsuchen → Downloads**. libtorrent ist eingebaut, ein separater Client ist nicht nötig; du kannst auch qBittorrent verbinden und Aufgaben per „Download übertragen“ übergeben.

- **Während des Downloads abspielen**: Sobald eine Aufgabe gestartet ist, kann sie ins Regal gestellt und aus der Videobibliothek abgespielt werden.
- Fertige Downloads werden automatisch hinzugefügt, nach Serie / Ordner gruppiert und mit Metadaten versehen.
- Das Hochladen (Seeding) ist standardmäßig aus; um etwas an den Schwarm zurückzugeben, aktiviere in den Download-Einstellungen „Upload / Seeding aktivieren“.
- Du hast einen Magnet-Link oder eine Torrent-Datei? Tippe oben rechts unter **Durchsuchen → Downloads** auf **Aufgabe hinzufügen** – füge den Magnet-Link ein oder wähle „Torrent-Datei auswählen“; am Desktop kannst du auch eine `.torrent`-Datei ins Fenster ziehen.
- Ist die [Fushi-Verbindung](/faq/interconnect.de) eingerichtet, kann „Herunterladen auf“ auf den Verbindungs-Host zeigen, sodass dein Computer oder Fushi-Server stellvertretend für das Handy lädt.

## Untertitel

Wähle **Untertitel einschließen** (oder „Untertitel erforderlich“), und Fushi ordnet die japanischen Untertitel der Serie von Jimaku zu und weist nach dem Download die Dateien den Folgen zu; trägt das Video bereits eine eingebettete Untertitelspur, wird auch das Timing automatisch daran korrigiert. Zuvor brauchst du unter **Einstellungen → Onlinedienste → Untertitelquellen** einen Jimaku-API-Schlüssel (kostenlos auf der Jimaku-Website). Folgen ohne Treffer lassen sich von Hand ergänzen.

Mit Untertiteln tippst du bei der Wiedergabe Wörter zum Nachschlagen an und das Plus zum Kartenerstellen; die Karte enthält Bild und Ton der jeweiligen Zeile.

## Abos

**Abonniere** auf der Seite des Werks oder in den Suchergebnissen: „Laufend“ prüft regelmäßig auf neue Folgen und reiht sie bei einem Treffer ein, lädt sie herunter und stellt sie ins Regal; „Einmalig“ holt nur den aktuellen Stapel. Den Status pro Folge findest du unter **Durchsuchen → Downloads → Abonnements**.

Du hast schon Videodateien? Dann musst du nicht suchen – importiere sie aus einem lokalen Ordner oder einer Remote-Quelle wie WebDAV in die Videobibliothek.
