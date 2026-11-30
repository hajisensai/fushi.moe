---
title: "Kann Fushi das, was ich schaue und lese, mit AniList, MangaBaka und Bangumi synchronisieren? Wie schalte ich das Medientracking ein, und was wird hochgeladen?"
description: "Ja. „Medienverfolgung“ ist ein optionales Modul, das in Fushi 3.4 hinzugekommen ist und standardmäßig ausgeschaltet ist. Schalte es unter Einstellungen → Navigation und Start → Funktionsmodule ein und melde dich dann unter Einstellungen → Medienverfolgung bei Bangumi, AniList oder MangaBaka an. Von da an werden die Folgen, die du in Fushi schaust, sowie die Manga- und Roman-Kapitel bzw. -Bände, die du liest, automatisch an deine Listen auf diesen Seiten gesendet. Dein Gerät kommuniziert direkt mit den Seiten, Anmeldedaten werden verschlüsselt auf dem Gerät gespeichert, und als privat markierte Werke werden nie hochgeladen. Alle drei Seiten funktionieren unter Windows, macOS, Linux und Android; unter iOS ist nur Bangumi verfügbar."
category: "Einrichtung"
order: 57.95
date: 2026-11-30
lang: de
---

Ja. Wenn du auf Bangumi, AniList oder MangaBaka festhältst, welche Anime du schaust und welche Bücher du liest, kann das mit 3.4 hinzugekommene Modul **Medienverfolgung** diese Listen für dich aktualisieren. Sobald du in Fushi eine Folge, ein Kapitel oder einen Band abgeschlossen hast, wird der Fortschritt automatisch an deine Liste auf diesen Seiten gesendet – du musst nichts von Hand nachtragen.

Es ist ein **optionales Modul und standardmäßig ausgeschaltet**. Solange es aus ist, wird nichts an diese Seiten gesendet.

## Welche Seiten und was aufgezeichnet wird

| Seite | Kann verfolgen | Standardmäßig aktive Typen | Anmeldung |
|---|---|---|---|
| **Bangumi** (bgm.tv) | Anime, Manga, Romane, Spiele | Alle | Persönliches Zugriffstoken |
| **AniList** | Anime, Manga, Light Novels | Anime | Einmalig einen eigenen AniList-API-Client registrieren, dann das Token von der Autorisierungsseite einfügen |
| **MangaBaka** | Manga, Romane | Manga, Romane | Persönliches Zugriffstoken |

Unter „Seiten pro Medientyp“ legst du für jeden Medientyp fest, an welche angemeldeten Seiten dein Fortschritt gesendet wird. Anime können zum Beispiel nur an AniList gehen, während Manga sowohl an Bangumi als auch an MangaBaka gehen.

Gesendet wird, **wie weit du gekommen bist**: Folgen bei Anime, Kapitel oder Bände bei Manga und Romanen, dazu der Listenstatus (wird geschaut, abgeschlossen usw.). Fushi hält sich dabei immer an ein paar Regeln:

- **Der Fortschritt sinkt nie**: Zeigt eine Seite bereits mehr Fortschritt als Fushi, wird er nicht verringert.
- **Vorsicht bei „abgeschlossen“**: Ein Eintrag wird nur dann als abgeschlossen markiert, wenn du ihn in Fushi beendet hast und die Gesamtzahl der Folgen bzw. Bände der Seite erreicht ist. Einträge, die auf der Seite bereits als abgeschlossen oder wiederholt markiert sind, behalten ihren Status.

## Einschalten

1. Gehe zu **Einstellungen → Navigation und Start → Funktionsmodule** und schalte „Medienverfolgung“ ein.
2. Melde dich unter **Einstellungen → Medienverfolgung** (in der Gruppe „Verbindungen“) an:
   - **Bangumi**: Folge dem Link zu bgm.tv, erstelle ein persönliches Zugriffstoken mit Schreibrecht und füge es ein.
   - **AniList**: AniList stellt Tokens nur für registrierte API-Clients aus, und Fushi bringt keinen eigenen mit. Registriere beim ersten Mal einen Client bei AniList (beliebiger Name, Weiterleitungs-URL `https://anilist.co/api/v2/oauth/pin`) und gib seine Client-ID in Fushi ein. Fushi öffnet dann die Autorisierungsseite von AniList; bestätige dort und füge das angezeigte Token wieder ein. Die Client-ID wird gemerkt, sodass du dich später nur mit einem neuen Token erneut anmelden musst.
   - **MangaBaka**: Melde dich bei mangabaka.org an, öffne Settings › API and apps, erstelle ein persönliches Zugriffstoken (es beginnt mit `mb-` und wird nur einmal angezeigt) und füge es ein.
3. Danach schaust und liest du einfach wie gewohnt.

Bangumi ist „In Fushi integriert: kann ausgeschaltet, aber nicht entfernt werden“. AniList und MangaBaka sind „Mit Fushi mitgeliefert: kann ausgeschaltet oder entfernt werden“; „Entfernen“ kannst du sie also, wenn du sie nicht willst, und später mit „Wieder hinzufügen“ zurückholen. Nach der Installation, aber vor der Anmeldung, zeigen sie „Nicht in Verwendung, bis du dich anmeldest“ an, und in der Zwischenzeit wird nichts gesendet.

## Deine Werke den Seiteneinträgen zuordnen

Fushi muss wissen, welcher Eintrag auf der Seite zu dem Anime passt, den du schaust, oder zu dem Buch, das du liest, bevor etwas gesendet werden kann.

- **Automatische Verknüpfungen**: Wurde ein Werk [gescrapt](/faq/scraping.de) und hat eine Anime-Datenbank-ID, oder ist sein Titel eindeutig genug, verknüpft Fushi es beim Schauen oder Lesen und zeigt einen Hinweis, den du „Überprüfen“ oder rückgängig machen kannst. Bis dieser Hinweis geschlossen ist, wird nichts gesendet. Bei manueller Verknüpfung genügt ein Klick auf ein Suchergebnis; auch dann wird nichts gesendet, solange du es noch rückgängig machen kannst.
- **Werke ohne Treffer** erscheinen unter **Einstellungen → Medienverfolgung → „Tracking-Seite“** bei „Erfordert Aufmerksamkeit“, jeweils mit dem Grund („Keine gescrapten Infos zum Abgleichen“, „Mehrere mögliche Übereinstimmungen“, „Letzte Sendung fehlgeschlagen“ usw.). Öffne einen Eintrag, suche nach Titel, ID oder Link und verknüpfe ihn von Hand.
- **Bücher und Manga**: Im Menü der Buchkarte gibt es „Verfolgen“; dort siehst oder änderst du, mit welchem Eintrag ein Band verknüpft ist und als welche Bandnummer er zählt. Die Seite einer Manga-Reihe enthält die Verknüpfung für die gesamte Reihe, sodass auch später hinzugefügte Bände mitgezählt werden.
- **Sammlungen mit mehreren Staffeln**: Tracking-Seiten führen jede Staffel als eigenen Eintrag. Teile die Sammlung daher zuerst auf ihrer Seite nach Staffeln auf und verknüpfe jede Staffel.

Um ein Werk auszuschließen, nutze „Nicht tracken“ (oder „Reihe nicht tracken“). Es wandert zu „Ignoriert“ und wird nie wieder gesendet oder automatisch verknüpft.

Die Tracking-Seite hat vier Tabs: **Erfordert Aufmerksamkeit**, **Verknüpft**, **Aktivität** (die letzten 500 gesendeten Aktualisierungen, neueste zuerst) und **Ignoriert**. Fehlgeschlagene Aktualisierungen bleiben in der Warteschlange und werden erneut gesendet, sobald die Verbindung wieder da ist oder du dich neu angemeldet hast. Du kannst auch „Jetzt synchronisieren“ drücken.

## Datenschutz: Wohin die Daten gehen

- **Nur an die Seiten, bei denen du angemeldet bist**: Dein Gerät sendet Anfragen direkt an die APIs von Bangumi / AniList / MangaBaka; nichts läuft über einen Fushi-Server (Fushi hat keinen eigenen Server). Die Plugins für AniList und MangaBaka laufen in einer Sandbox auf deinem Gerät und können nur die Domains der Seiten erreichen, die sie angeben; diese werden bei der Installation aufgelistet.
- **Anmeldedaten bleiben auf deinem Gerät**, werden verschlüsselt gespeichert und gelöscht, wenn du das Plugin entfernst oder dich abmeldest.
- **Nur Fortschritt und Status werden gesendet**: welcher Eintrag, bis zu welcher Folge / welchem Kapitel / welchem Band du gekommen bist, und der Listenstatus. Deine Notizen, Nachschlagevorgänge und Karten werden nie gesendet.
- **Private Werke werden nie hochgeladen**: Der Fortschritt von Werken, die du unter „Privatsphäre“ des Werks oder der Sammlung auf **Privat** gestellt hast, wird nicht an diese Seiten gesendet, und diese Werke werden auch nicht für den Suchabgleich verwendet.
- **Jederzeit beenden**: Bei ausgeschaltetem Modul „Medienverfolgung“ wird nichts aufgezeichnet oder gesendet. Deine Verknüpfungen, wartenden Aktualisierungen und Anmeldedaten bleiben erhalten, sodass du beim erneuten Einschalten dort weitermachst, wo du aufgehört hast. Wenn du die Verknüpfung eines Werks löst oder ein Plugin entfernst, **bleibt bereits gesendeter Fortschritt auf der Seite**; lösche ihn dort selbst, wenn du ihn weghaben möchtest.

Was Fushi sonst noch auf deinem Gerät speichert und ob davon etwas hochgeladen wird, steht unter [Wo werden meine Daten gespeichert?](/faq/data.de).

## Unterschiede zwischen den Plattformen

- **Windows, macOS, Linux, Android**: Alle drei Seiten funktionieren, und über „Aus Datei installieren“ lassen sich Tracking-Plugins von Drittanbietern für weitere Seiten hinzufügen (installiere nur Plugins von Personen, denen du vertraust).
- **iOS**: Die App-Store-Regeln erlauben es nicht, Plugins auszuführen, daher ist dort nur das integrierte Bangumi verfügbar (Zugriffstoken eingeben und „Verbinden und prüfen“ drücken). Unter iOS gibt es weder AniList noch MangaBaka noch die Installation von Plugins; warum, steht unter [Die Einschränkungen unter iOS](/faq/ios-limits.de).
