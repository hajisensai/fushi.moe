---
title: "Der Fushi-Download ist langsam, bricht immer wieder ab oder die Download-Seite öffnet sich nicht – was tun?"
description: "Die Fushi-Download-Seite wählt automatisch eine funktionierende Quelle zwischen dem Cloudflare-Spiegel und GitHub aus, und \"Herunterladen\" lädt die Datei in parallelen Teilen und prüft ihren SHA-256. Immer noch langsam? Nutze den \"GitHub direkt\"-Link mit IDM / aria2 oder lade direkt von GitHub Releases. Nach der Installation kannst du bei In-App-Updates eine \"Bevorzugte Downloadquelle\" wählen."
category: "Fehlerbehebung"
order: 310
date: 2026-11-30
lang: de
---

Probiere zuerst, was die [Download-Seite](/de/download) schon bietet, und wechsle dann die Quelle:

1. **Die Seite wählt die Quelle für dich**: Beim Laden testet sie den Cloudflare-Spiegel und GitHub und nimmt, was antwortet (du kannst auch selbst „Cloudflare-Spiegel“ oder „GitHub direkt“ auswählen).
2. **„Herunterladen“ lädt in parallelen Teilen**: Der Browser zerlegt die Datei in Abschnitte, lädt sie gleichzeitig herunter, setzt sie zusammen und prüft den SHA-256 aus dem Release-Manifest – „SHA-256 geprüft“ bedeutet, dass die Datei vollständig ist. Browser, die das nicht können, laden ganz normal herunter.
3. **Immer noch langsam oder bricht ab**: Nimm den „GitHub direkt“-Link neben der Schaltfläche und gib ihn an einen Download-Manager mit mehreren Threads wie IDM oder aria2.
4. **Die Download-Seite öffnet sich gar nicht**: Gehe direkt zu [GitHub Releases](https://github.com/hajisensai/Fushi/releases) und wähle die Datei für deine Plattform (die Dateinamen stehen in den Artikeln zu [Android](/faq/android-install.de), [Windows](/faq/windows-install.de), [macOS](/faq/macos-install.de) und [Linux](/faq/linux.de)). Für iOS gibt es keine Datei zum Herunterladen – die Installation läuft über TestFlight, siehe [Wie installiere ich die iOS-Version?](/faq/ios-limits.de).

Sobald Fushi installiert ist, brauchst du die Download-Seite nicht mehr: Fushi sucht selbst nach Updates, und unter **Einstellungen → System und Info → App-Updates** kann die „Bevorzugte Downloadquelle“ „Automatisch (empfohlen)“, „Cloudflare-Spiegel“ oder „GitHub direkt“ sein; ist die gewählte Quelle nicht erreichbar, wird automatisch auf die anderen ausgewichen.

Das 9,5 GB große empfohlene Paket hat eigene Links für Teildateien und Komplett-Downloads, siehe [Was ist das empfohlene Paket?](/faq/pack.de).
