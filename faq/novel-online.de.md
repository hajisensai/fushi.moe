---
title: "Wie lese ich Webromane in Fushi online mit LNReader-Plugins und lade sie als EPUB in mein Bücherregal herunter?"
description: "Fushi unterstützt LNReader-Roman-Plugins: Füge selbst ein Plugin-Repository hinzu, installiere Romanquellen, suche und lies dann Webromane online – mit Antippen zum Nachschlagen und Kartenerstellung. Oder lade einen Kapitelbereich als EPUB mit Inhaltsverzeichnis und Illustrationen herunter, um ihn offline im Bücherregal zu lesen. Verfügbar unter Windows, macOS, Android und Linux; iOS bietet diese Funktion nicht."
category: "Bücher"
order: 64
date: 2026-11-30
lang: de
---

Du möchtest das Lesen mit japanischen Webromanen üben, ohne Webseiten von Hand zu kopieren? Fushi hat eine eingebaute Laufzeitumgebung für [LNReader](https://github.com/LNReader/lnreader-plugins)-Plugins: Jedes Plugin gehört zu einer Roman-Website, und nach der Installation kannst du direkt in Fushi suchen, Kapitellisten durchstöbern und online lesen. Beim Lesen **tippst du Wörter zum Nachschlagen an und tippst auf das Plus, um Karten zu erstellen** – genau wie bei einem normalen EPUB; Leseposition und Statistiken werden wie gewohnt erfasst. Zum Offline-Lesen lädst du einen Kapitelbereich als ein EPUB in dein Bücherregal herunter.

## Zuerst: Prüfe deine Plattform

- **Windows, macOS, Android**: verfügbar.
- **Linux**: verfügbar; die Plugins laufen auf WPE WebKit (im Flatpak enthalten; der tar.gz-Build nutzt das auf deinem System installierte WPE, und fehlt diese Komponente, sagt dir die Romanquellen-Seite, was fehlt und was zu installieren ist).
- **iOS**: **nicht verfügbar**. Nach den App-Store-Richtlinien enthält die iOS-Version überhaupt keine Online-Quellen (weder Manga-, Video- noch Romanquellen); Bücherregal, lokale Bücher, Nachschlagen und Kartenerstellung sind davon nicht betroffen. Um Webromane unter iOS zu lesen, lade sie am Computer als EPUB herunter und importiere sie, oder lies sie vom Computer aus über die [Fushi-Verknüpfung](/faq/interconnect.de).

## Schritt 1: Ein Plugin-Repository hinzufügen (Fushi bringt keines mit)

LNReader-Plugins sind Skripte von Drittanbietern, die Inhalte von Websites abrufen; Fushi pflegt sie nicht. **Fushi enthält kein einziges Roman-Plugin-Repository**: Beim ersten Öffnen ist die Liste leer, und du musst selbst ein vertrauenswürdiges Repository hinzufügen.

1. Öffne in der unteren Leiste „Durchsuchen → Erweiterungen“ und wähle oben „Romane“ als Inhaltstyp. Der Unter-Tab „Erweiterungen“ bei den Büchern ist dieselbe Seite.
2. Tippe in der Kopfzeile auf „Repositorys“ und dann auf „Erweiterungsshop hinzufügen“.
3. Füge die Index-URL des Repositorys ein. Ein LNReader-Repository-Index ist eine JSON-Datei (meist `plugins.min.json`), die der Autor des Repositorys bereitstellt; ist die Adresse falsch oder der Inhalt kein LNReader-Plugin-Index, erscheint ein Fehler und nichts wird hinzugefügt. Vor dem Hinzufügen warnt Fushi dich, „nur Repositorys hinzuzufügen, denen du vertraust“ – Plugins sind Skripte, die auf deinem Gerät laufen und in deinem Namen Websites besuchen. Füge also keine Repositorys unbekannter Herkunft hinzu.

Wenn ein Repository später Updates hat, tippe auf „Shops aktualisieren“; ändert sich seine Adresse, nutze „Repository-URL bearbeiten“; brauchst du es nicht mehr, „Erweiterungs-Store entfernen“.

Ein Hinweis für langjährige Nutzer: Frühere Versionen hatten das offizielle LNReader-Repository fest eingebaut. Hast du damals Plugins daraus installiert, bleibt es nach dem Upgrade als gewöhnlicher Repository-Eintrag erhalten und lässt sich wie jeder selbst hinzugefügte löschen; hast du es nie benutzt, erscheint es nicht mehr.

„Durchsuchen“ fehlt in der unteren Leiste? „Durchsuchen“ ist ein Funktionsmodul, das du ein- und ausschalten kannst; aktiviere es unter **Einstellungen → Navigation und Start → Funktionsmodule**. Die Unter-Tabs „Quellen“ und „Erweiterungen“ auf der Bücher-Seite hängen nicht von diesem Schalter ab.

## Schritt 2: Romanquellen installieren

Sobald ein Repository hinzugefügt ist, zeigt die Erweiterungsliste die Plugins, die es anbietet. Du kannst nach „Sprache“ filtern (wähle Japanisch, wenn du Japanisch lernst) und Plugin-Namen durchsuchen.

- Tippe auf „Installieren“ für ein einzelnes Plugin oder auf „Massen-Installation“ für mehrere auf einmal;
- Gibt es im Repository eine neuere Version, tippe auf „Aktualisieren“ oder „Alle aktualisieren“.

Installierte Plugins erscheinen unter „Durchsuchen → Quellen“ (wähle „Romane“) und im Unter-Tab „Quellen“ bei den Büchern. Hefte oft genutzte mit „Oben anheften“ an; hat ein Plugin gespeicherte Daten wie Login-Token und du möchtest sie loswerden, nutze „Quellendaten löschen“ (das Plugin selbst bleibt installiert).

## Schritt 3: Online suchen und lesen

Öffne eine Quelle:

- „Beliebt“ / „Neueste“ zeigen die Ranglisten der Website, und „Romane durchsuchen“ oben findet Werke per Stichwort; unterstützt das Plugin es, gibt es auch „Filter“ (Genre, Status usw.).
- Tippst du auf ein Werk, öffnet sich die Detailseite: Cover, Autor, Status (Laufend, Abgeschlossen, Pausiert …), Zusammenfassung und die vollständige Liste „Kapitel (N)“.

Tippe auf „Online lesen“, um es im Fushi-Reader zu öffnen. Beim ersten Online-Öffnen eines Werks legt Fushi das Buch mit Inhaltsverzeichnis und Cover in deinem Bücherregal an und holt den Text eines Kapitels erst von der Website, wenn du dieses Kapitel erreichst – du musst also nicht aufs ganze Buch warten. Gelesene Kapitel werden zwischengespeichert; bist du offline und öffnest ein noch nicht geladenes Kapitel, siehst du „Dieses Kapitel wurde noch nicht geladen“ – öffne das Kapitel erneut, sobald du wieder online bist.

Ein online gelesenes Buch ist einfach ein gewöhnliches Buch in deinem Bücherregal: Seiten-/Scroll-/Visual-Novel-Modus, vertikaler und horizontaler Text, Schriftarten und -größen funktionieren alle (siehe [Welchen Lesemodus soll ich verwenden?](/faq/reader-modes.de) und [Typografie-Einstellungen](/faq/reader-typography.de)), und Nachschlagen, Kartenerstellung und Lesestatistiken sind exakt dieselben wie bei einem normalen EPUB – siehe [Wie lese ich EPUB-Light-Novels in Fushi?](/faq/epub-reader.de).

Möchtest du ein Werk langfristig verfolgen, tippe auf der Detailseite auf „Zum Bücherregal hinzufügen“; bei Werken, die schon im Bücherregal sind, wird die Hauptschaltfläche zu „Weiterlesen“. Brauchst du es nicht mehr? Tippe auf „Aus dem Bücherregal entfernen“ – das löscht auch die zwischengespeicherten Kapitel und deinen Lesefortschritt.

## Schritt 4: Einen Kapitelbereich als EPUB herunterladen

Das Online-Lesen hängt von der Website ab. Um ganz offline zu sein oder auf einem anderen Gerät zu lesen, lade herunter:

1. Tippe auf der Detailseite auf „Herunterladen“, um den Dialog „Kapitel herunterladen“ zu öffnen;
2. Ziehe den Bereichsregler, um erstes und letztes Kapitel zu wählen; der Dialog zeigt „Die Kapitel X–Y (N) werden als ein EPUB in deinem Bücherregal gespeichert“; für das ganze Werk tippe auf „Alle Kapitel“;
3. Tippe auf „Herunterladen“; der Fortschritt zeigt, welches Kapitel gerade geholt wird, dann „EPUB wird erstellt…“; am Ende wirst du informiert, dass es zum Bücherregal hinzugefügt wurde.

Du kannst auch in der Liste neben einem Kapitel auf „Ab diesem Kapitel herunterladen“ tippen, um den Bereich direkt dort zu beginnen.

Das Ergebnis ist ein Standard-EPUB: **Jeder Kapiteltitel kommt ins Inhaltsverzeichnis**, und Cover sowie Illustrationen in den Kapiteln sind eingepackt. Ab dann ist es genau wie ein selbst importiertes Buch – nicht mehr von der Website abhängig, und du kannst es sogar mit einem Hörbuch koppeln. Schlägt mitten im Download ein Kapitel fehl, erfährst du, welches, und kannst ab dort erneut herunterladen; ein Abbruch zwischendurch hinterlässt kein halbes Buch.

## Häufige Situationen

- **Aufforderung zur Website-Überprüfung**: Die Website nutzt eine Menschen-Prüfung wie Cloudflare, und die Anfragen des Plugins wurden blockiert. Tippe auf die erscheinende Schaltfläche „Website-Überprüfung“ und bestehe die Prüfung auf der geöffneten Seite; nachfolgende Anfragen übernehmen das Ergebnis automatisch. Fushi blendet Prüfseiten nie im Hintergrund ein – nur, wenn du auf die Schaltfläche tippst.
- **Die Website verlangt eine Anmeldung**: Tippe im „⋯“-Menü der Quellenliste oder im Menü der Werkseite auf „Anmelden“ und melde dich auf der geöffneten Seite an; die späteren Anfragen des Plugins übernehmen deine Anmeldung automatisch. Am Desktop kannst du außerdem „Aus Browser importieren“ nutzen, um über die Fushi-Browser-Erweiterung eine Sitzung aus deinem System-Browser zu übernehmen.
- **Die Quellen-Seite meldet, dass es noch keine Romanquellen gibt**: Es ist kein Plugin installiert; installiere zuerst eines unter „Erweiterungen“.
- **Die Erweiterungsliste ist leer**: Es wurde noch kein Repository hinzugefügt – siehe Schritt 1.
- **Nichts gefunden / Kapitel laden nicht**: Meist hat sich die Website geändert und das Plugin ist noch nicht angepasst; warte, bis das Repository das Plugin aktualisiert, und tippe auf „Aktualisieren“. Mit „Auf der Website öffnen“ im Menü der Detailseite kannst du außerdem prüfen, ob die Website selbst funktioniert.
- **Urheberrecht**: Plugins helfen nur beim Zugriff auf Websites; die Inhalte stammen von den Quell-Websites. Beachte die Nutzungsbedingungen der jeweiligen Seite und bevorzuge Plattformen, auf denen Autoren ihre Werke selbst veröffentlichen.

Für Manga und Video gibt es ähnliche Online-Quellen-Erweiterungen; wie sie funktionieren, steht unter [Was sind Mihon- / Aniyomi-Erweiterungen?](/faq/mihon.de). Fushi noch nicht installiert? Wähle deine Plattform auf der [Download-Seite](/de/download).
