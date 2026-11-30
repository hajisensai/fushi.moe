---
title: "Was sind Mihon- / Aniyomi-Erweiterungen? Wie füge ich Repositorys hinzu und installiere Quellen?"
description: "Manga, Video und Novels nutzen ein gemeinsames Erweiterungssystem für Online-Quellen: Mihon-Erweiterungen für Manga, Aniyomi-Erweiterungen für Video (beides APKs) und LNReader-Plugins für Novels. Alle werden unter „Durchsuchen → Quellen → Erweiterungen“ installiert: Fushi bringt keine Repositorys mit, also zuerst selbst eine Repository-URL hinzufügen (oder eine lokale APK importieren) und dann aus der Liste installieren. Verfügbar unter Windows, macOS, Linux und Android, nicht unter iOS."
category: "Erweiterungen (Mihon / Aniyomi)"
order: 100
date: 2026-11-30
lang: de
---

Fushi hat ein eingebautes, zu [Mihon](https://mihon.app/) kompatibles Erweiterungssystem, das von Manga und Video gemeinsam genutzt wird, sowie ein separates für Novels:

- **Manga**: Installiere Mihon-Erweiterungs-APKs (Tachiyomi-Familie) für Manga-Quellen.
- **Video**: Installiere Aniyomi-Erweiterungs-APKs für Videoquellen (extensions-lib 14–17); die Episoden werden im eingebauten Player abgespielt.
- **Novels**: Installiere [LNReader](https://github.com/LNReader/lnreader-plugins)-Plugins, um online zu lesen oder Kapitel als EPUB in dein Regal herunterzuladen.

Eine **Erweiterung** ist eine APK mit einer oder mehreren **Quellen** (Adapter für eine bestimmte Website). Sobald du eine Erweiterung installierst, erscheinen ihre Quellen in der Liste der Online-Quellen; Suche und Abruf der Kapitel- / Episodenlisten übernimmt die Quelle direkt bei der Website. Erweiterungen werden nicht von Fushi gepflegt – sie stammen aus **Erweiterungs-Repositorys** der Community.

**Windows, macOS, Linux und Android werden unterstützt; die iOS-Version hat wegen der App-Store-Richtlinien keine Online-Quellen-Funktionen.**

## Schritt 1: Erweiterungsliste öffnen

Untere Leiste **Durchsuchen → Quellen**, rechts auf **Erweiterungen** umschalten und oben Novels / Manga / Video wählen. Der Tab „Quellen“ oben in der Manga-Bibliothek, der Video-Bibliothek und im Bücherregal ist dieselbe Seite.

Bei keinem der drei ist **ein Erweiterungs-Repository eingebaut** (nach einer Neuinstallation ist die Repository-Liste leer; Repositorys, die du vor dem Upgrade benutzt hast, bleiben als normale Einträge erhalten und lassen sich löschen). Um eine Quelle zu installieren, tippe in der Kopfzeile auf **Repositorys** und wähle eine von zwei Möglichkeiten:

- **Erweiterungsshop hinzufügen**: Füge die URL eines Mihon- / Aniyomi-kompatiblen Repositorys ein (meist ein Link, der auf `index.min.json` endet). „This repository returned 0 extensions“ bedeutet meistens, dass die URL auf einen Index im alten Format zeigt; verwende die neue URL, die das Repository bereitstellt.
- **Lokale APK importieren**: Du hast schon die Erweiterungs-APK einer Quelle? Importiere die Datei direkt.

## Schritt 2: Quelle installieren

Die Erweiterungsliste lässt sich nach **Sprache** filtern (wenn du Japanisch lernst: nach Japanisch filtern, meist `ja`) und nach Beliebtheit (Anzahl der Downloads) sortieren; jede Erweiterung lässt sich aufklappen und zeigt die enthaltenen Quellen.

- Tippe auf **Installieren**. Bei der ersten Erweiterung eines Signierers erscheint „Erweiterungssignierer vertrauen?“ mit dem SHA-256 des Signierers – Erweiterungen führen Code mit den Berechtigungen von Fushi aus, installiere also nur Quellen, denen du vertraust.
- Unsicher? Nutze zuerst die **Vorschau**: Sie führt die Quelle vor der Installation aus und zeigt Suchergebnisse sowie Kapitel- / Episodenlisten; die Vorschau ist schreibgeschützt und schreibt nichts in deine Bibliothek, bis du dich für die Installation entscheidest.
- Mehrere auf einmal? Nutze **Massen-Installation**; gibt es im Repository neuere Versionen, **Alle aktualisieren**.

Installierte Quellen erscheinen unter **Durchsuchen → Quellen → Quellen**; deaktiviere oder deinstalliere Erweiterungen, die du nicht brauchst. Einstellungen wie Qualität und Sprache findest du in den „Quelleneinstellungen“ der jeweiligen Erweiterung.

## Nach der Installation

- Manga: finden → online lesen oder zum Regal hinzufügen → Text erkennen, siehe [Wie lese ich Manga online und erkenne den Text per OCR zum Karten erstellen?](/faq/manga-online.de)
- Video: finden → Episode antippen → abspielen, siehe [Wie streame ich Anime über eine Videoquelle?](/faq/anime-online.de)
- Novels: „Online lesen“ auf der Werkseite, oder eine Reihe von Kapiteln als ein EPUB in dein Regal „Herunterladen“.

## Häufige Situationen

- **Website-Verifizierung**: Manche Websites liegen hinter Cloudflare und zeigen eine Prüfseite; bestehe sie einmal im Inneren, danach lädt es automatisch weiter.
- **Websites mit Login**: Die Quelle hat „Anmelden“ – melde dich auf der Website an und tippe auf „Fertig“, um die Sitzung zu behalten; am Desktop kannst du auch eine bereits angemeldete Sitzung „Aus Browser importieren“.
- **Nichts gefunden / Laden fehlgeschlagen**: Prüfe zuerst, ob sich die Website selbst öffnen lässt. „Quellendaten löschen“ löscht die Einstellungen und Cookies einer Quelle, ohne die Erweiterung zu deinstallieren.
- **Erweiterungs-Updates**: Gibt es im Repository eine neuere Version, markiert die Erweiterungsliste sie – tippe auf Aktualisieren (ist die Update-Erinnerung für Manga-Erweiterungen aktiv, informiert dich auch das Update-Center); eine geänderte Repository-URL wirkt sich nicht auf bereits installierte Erweiterungen aus.
