---
title: "Wie sichere ich Fushi? Wie ziehe ich auf ein neues Handy oder einen neuen Computer um?"
description: "Fushi speichert deine Bücher, Wörterbücher, deinen Lesefortschritt, die Wiederholungshistorie und die Lernstatistiken auf deinem Gerät. Es gibt drei Wege, sie zu sichern: eine .fushi.zip-Sicherungsdatei exportieren, mit Google Drive / OneDrive / Dropbox / WebDAV / FTP / SFTP synchronisieren oder mit Fushi Interconnect die Daten auf deinem eigenen Computer oder Server halten. Diese Seite führt Schritt für Schritt durch den Umzug auf ein neues Gerät."
category: "Fehlerbehebung"
order: 305
date: 2026-11-30
lang: de
---

Fushi braucht kein Konto, und alle deine Daten liegen standardmäßig auf deinen eigenen Geräten (siehe [Wo werden meine Daten gespeichert?](/faq/data.de)). Das ist gut für den Datenschutz, bedeutet aber auch: Wenn dein Handy verloren geht oder dein Computer neu installiert wird und du nichts eingerichtet hast, sind Bücherregal, Lesefortschritt und Lernstatistiken weg. Fünf Minuten für einen Sicherungsweg lohnen sich.

Alles rund um Sicherungen findest du unter **Einstellungen → Sync & Backup** (Untertitel „Cloud, LAN P2P & lokales Backup“) sowie separat unter **Einstellungen → Fushi Interconnect**. Die folgenden Abschnitte gehen die Möglichkeiten nach Zweck durch.

## Drei Wege zur Sicherung – welcher passt?

| Methode | Geeignet für | Was es ist |
|---|---|---|
| **Lokale Sicherungsdatei** (Backup exportieren) | Einmalige Umzüge, gelegentliche Sicherheitskopie | Packt alles in eine `fushi-backup-<Datum>.fushi.zip`, die du selbst aufbewahrst; kein Netzwerk nötig |
| **Cloud-Sync** (unter „Cloud-Sync“ ein Speicher-Backend wählen) | Automatische, laufende Sicherung | Wähle Google Drive, OneDrive, Dropbox, WebDAV, FTP oder SFTP; Zugangsdaten bleiben auf dem Gerät |
| **Fushi Interconnect** | Du hast einen Computer oder ein NAS, das zu Hause durchläuft | Die Daten gehen direkt an deinen eigenen Computer oder einen [Fushi-Server](/faq/server.de), nie über einen Cloud-Speicher |

Sie schließen sich nicht aus: Du kannst im Alltag Cloud-Sync aktiv lassen und vor einem Gerätewechsel zur Sicherheit trotzdem eine Sicherungsdatei exportieren.

## Methode 1: Sicherungsdatei exportieren / importieren

### Exportieren

**Einstellungen → Sync & Backup → Lokales Backup → Backup exportieren**.

Zuerst erscheint „Wähle aus, was exportiert werden soll“, wobei sich jeder Eintrag an- oder abwählen lässt:

- **Wörterbücher** (importierte Wörterbücher und ihre Dateien)
- **Bücher** (EPUB und extrahierte Inhalte) – mit „Bücher auswählen“ packst du nur einen Teil ein
- **Hörbuch-Audio** (Hörbuch-Audio und Ausrichtung)
- **Eigene Schriften**
- **Videos** (lokale Videodateien) – ebenso mit „Videos auswählen“
- **Lokale Audiodatenbanken** (lokale Aussprache-Audiodatenbanken)
- **Spiele** (Spielebibliothek, Metadatenquellen und Cover)
- **Musik** (Playlists, manuell gewählte Songtext-Quellen, MV-Links und Wiedergabeverlauf)
- **Wiederholung** (Notizen der [Fushi-Wiederholung](/faq/srs.de), Wiederholungshistorie sowie Kartenbilder und -audio)
- **Lesefortschritt**, **Statistiken**, **Einstellungen**, **Profile**

Videos, Hörbücher und die lokalen Aussprachedatenbanken sind meist die größten Posten. Wenn du nur deine Leseaufzeichnungen mitnehmen willst, wähle sie ab, dann wird das Backup deutlich kleiner; die großen Dateien kannst du selbst kopieren und später wieder importieren.

Beachte den Hinweis im Dialog: **Wenn du „Bücher“ abwählst, werden diese Bücher komplett entfernt – Inhalt und Aufzeichnungen gehen mit.** Das Backup enthält dann also auch den Fortschritt dieses Buchs nicht. Willst du den Fortschritt behalten, packe das Buch mit ein.

Wenn der Export fertig ist:

- **Android / iOS**: Das System-Teilen-Menü öffnet sich – speichere die Datei in „Dateien“ oder einem Cloud-Speicher oder schicke sie dir selbst;
- **Windows / macOS**: Ein Speichern-Dialog öffnet sich; wähle, wo die `.zip` abgelegt werden soll.

Wenn die Quelldateien einiger Wörterbücher auf diesem Gerät nicht mehr zu finden sind, siehst du „Exportiert, aber N Wörterbuch/-bücher wurden übersprungen“; alles andere wird normal exportiert.

### Importieren

Installiere Fushi auf dem neuen Gerät ([Download-Seite](/de/download)), dann **Einstellungen → Sync & Backup → Lokales Backup → Backup importieren** und wähle die `.zip`. Fushi prüft das Backup zuerst, zeigt eine Vorschau und fragt dann:

- **Importmodus**:
  - **In aktuelle Bibliothek zusammenführen** – nutze das, wenn das neue Gerät schon Bücher hat; es meldet „Zusammenführen fügt N Bücher hinzu und aktualisiert N Leseposition(en)“;
  - **Gesamte Bibliothek überschreiben** – ersetzt alle aktuellen Daten durch das Backup; für eine frische Installation. Bibliothek, Lesefortschritt und Statistiken von vor dem Überschreiben bleiben 30 Tage als Snapshot erhalten und werden dann automatisch gelöscht; war das Überschreiben ein Fehler, hole mit „Aus Snapshot wiederherstellen“ unter „Bibliothek wiederherstellen“ in **Einstellungen → Speicher** die Bücher und den Fortschritt zurück, die der Snapshot hat und die aktuelle Bibliothek nicht.
- **Diese Sicherung enthält**: listet jeden Eintrag im Backup auf; wähle einen ab, um ihn zu überspringen.
- **Einstellungen & Profile importieren**: An bedeutet vollständige Wiederherstellung (Schriften, Darstellung und Profile kommen aus dem Backup); Aus behält Schriften / Darstellung / Profile dieses Geräts und stellt nur Bücher und Lesedaten wieder her.

Nach der Bestätigung startet die App von selbst neu. Die Sync-Einstellungen dieses Geräts (Konto und Zugangsdaten) bleiben erhalten – das Backup überschreibt sie nicht.

Meldungen, die du sehen kannst:

- **„Ungültige Backup-Datei“**: falsche Datei oder unvollständiger Download. Alte `*.hibiki.zip`-Backups aus Hibiki-Zeiten lassen sich weiterhin importieren.
- **„Dieses Backup erfordert eine neuere Version der App“**: Das Backup wurde von einer neueren Fushi-Version exportiert. Aktualisiere zuerst Fushi auf diesem Gerät auf dieselbe oder eine neuere Version.
- Während des Imports steht auf dem Bildschirm „Deine Daten werden wiederhergestellt. Bitte schließe die App nicht.“ Ein großes Backup kann mehrere Minuten dauern; brich nicht mittendrin ab.

## Methode 2: Cloud-Sync (automatische Sicherung)

**Einstellungen → Sync & Backup → Cloud-Sync**, schalte „Cloud-Sync aktivieren“ ein und wähle dann unter „Speicher-Backend“ eines aus:

- **Google Drive / OneDrive / Dropbox**: Tippe auf „Anmelden“ und autorisiere im Browser. Auf dem Desktop öffnet sich dein Standardbrowser; wenn nicht oder wenn die Seite einen Fehler zeigt, nutze „Anmeldelink kopieren“ und öffne ihn in einem anderen Browser.
- **WebDAV / FTP / SFTP**: Öffne „Servereinstellungen“, trage Serveradresse, Benutzername und Passwort ein (SFTP verlangt zusätzlich einen privaten Schlüssel) und tippe auf „Verbindung testen“. Jeder WebDAV-fähige Cloud-Speicher, ein NAS wie Synology oder dein eigener Server funktioniert.

Dann schau dir die Gruppen darunter an:

**Was synchronisiert wird**

- **Statistiken synchronisieren**: Lernzeit, Zeichenzahlen und andere Statistiken werden ebenfalls synchronisiert.
- **Einstellungen synchronisieren**: Übertragbare Einstellungen werden ebenfalls geräteübergreifend synchronisiert (lokale Pfade, Fensterlayout und Ähnliches bleiben lokal).
- **Buchdateien hochladen**, **Manga-Dateien hochladen**, **Videodateien hochladen**, **Hörbuchdateien hochladen**: Lädt die Dateien selbst hoch. Sind diese aus, liegen in der Cloud nur Fortschritt und Aufzeichnungen, und du importierst die Bücher auf dem neuen Gerät selbst neu; schalte sie ein, um auch die Bücher selbst in der Cloud zu behalten (das kostet Cloud-Speicher und Bandbreite).

**Wann synchronisiert wird**

- **Automatisch synchronisieren**: Wenn aktiv, lädt Fushi automatisch hoch, sobald die App geöffnet wird, in den Hintergrund geht oder ein Buch geschlossen wird;
- **Jetzt synchronisieren**: führt manuell eine vollständige Zwei-Wege-Synchronisierung aus;
- **Daten vergleichen**: zeigt „Lokal vs. Remote“ nebeneinander; für jedes Buch kannst du lokal verwenden, Remote verwenden oder überspringen – praktisch, wenn zwei Geräte beim Fortschritt uneinig sind.

**Übertragung von Wörterbüchern, Audio und Schriften**

Wörterbücher, lokale Aussprachedatenbanken und Schriften sind groß und werden daher **nicht automatisch synchronisiert**. Tippe in dieser Gruppe auf „Übertragen“ und wähle „Hochladen“ (sendet, was dieses Gerät hat und die Gegenseite nicht) oder „Herunterladen“ (holt, was die Gegenseite hat und dieses Gerät nicht). Auf einem neuen Gerät ist das Herunterladen deiner Wörterbücher hier das Erste, was du tun solltest – das geht schneller, als das empfohlene Paket erneut zu laden.

Ein paar Hinweise:

- Cloud-Zugangsdaten liegen nur auf dem Gerät, und eine Wiederherstellung aus einem Backup überschreibt sie nie.
- Selbst aus dem Quellcode gebaute Versionen haben eventuell keine eingebauten Google-Anmeldedaten und melden „Google-Sync-Zugangsdaten sind in diesem Build nicht konfiguriert“; nutze dann WebDAV oder ein anderes Backend.
- Ist der Cloud-Speicher voll, siehst du „Cloud-Speicher ist voll“; schalte den Upload von Manga-, Video- oder Hörbuchdateien aus oder räume den Speicher auf.

## Methode 3: Mit Fushi Interconnect auf dem eigenen Computer halten

Wenn du Handy und Computer bereits nach der [Interconnect-Anleitung](/faq/interconnect.de) gekoppelt hast, kannst du Cloud-Speicher ganz überspringen:

- **Automatisch synchronisieren**: Beim Öffnen der App, beim Wechsel in den Hintergrund und regelmäßig während der Laufzeit werden Lese- / Anschauen-Fortschritt, Statistiken, Favoriten und Sammlungen in beide Richtungen zusammengeführt; „Statistiken teilen“ und „Favoriten teilen“ unter „Mit gekoppelten Geräten teilen“ sind standardmäßig an. Fällt ein Gerät aus, hat das andere noch die vollständigen Daten.
- **Zum Interconnect-Peer hochladen**: vier Schalter – Buch-, Manga-, Hörbuch- und Videodateien hochladen – standardmäßig alle aus; wähle die aus, die vom Handy auf den Computer kopiert werden sollen. Die Zeilen „Wörterbücher“, „Lokale Audiodatenbanken“ und „Schriften und Schrifteinstellungen“ in derselben Gruppe überträgst du von Hand: Öffne eine und lade hoch oder herunter.
- **Interconnect als Backup-Backend verwenden**: Tippe in den Interconnect-Einstellungen auf „Als Sicherungs-Backend festlegen“, dann gehen Sicherung und Sync, die bisher an einen Cloud-Speicher liefen, an den gekoppelten Computer oder Server.
- **Konfigurationsdateien**: „Konfiguration auf den Host hochladen“ / „Konfiguration vom Host herunterladen“ überträgt ein ganzes Profil (Reader-, Nachschlage- und Kartenerstellungs-Einstellungen) auf ein anderes Gerät, wo es als neues Profil landet, ohne vorhandene zu überschreiben.

Kein Computer, der durchläuft? Betreibe einen [Fushi-Server](/faq/server.de) auf einem NAS als diesen „Rechner zu Hause“.

## Umzug auf ein neues Handy oder einen neuen Computer: empfohlene Schritte

1. **Auf dem alten Gerät**: Wenn du Cloud-Sync oder Interconnect nutzt, führe einmal „Jetzt synchronisieren“ aus und dann „Backup exportieren“, um zusätzlich eine Datei zu haben.
2. **Auf dem neuen Gerät**: Installiere Fushi. Wenn du deine Wörterbücher vom alten Gerät mitbringen willst, warte mit dem [empfohlenen Paket](/faq/pack.de), bis die Wiederherstellung durch ist, und schau dann, was fehlt.
3. Stelle mit der Methode wieder her, die du nutzt:
   - Sicherungsdatei: **Backup importieren → Gesamte Bibliothek überschreiben** (wenn das neue Gerät noch keine Daten hat);
   - Cloud-Sync: Wähle dasselbe Speicher-Backend, melde dich mit demselben Konto an, tippe auf „Jetzt synchronisieren“ und lade dann unter „Übertragung von Wörterbüchern, Audio und Schriften“ deine Wörterbücher und Aussprachedatenbanken „Herunterladen“;
   - Interconnect: Nach dem Koppeln zeigt die Fushi-Interconnect-Quelle in Bücherregal / Videobibliothek, was auf dem Computer liegt, und der Fortschritt wird automatisch zusammengeführt.
4. Prüfe Wiederholung und Kartenerstellung: Bei der eingebauten [Fushi-Wiederholung](/faq/srs.de) ist die Wiederholungsbibliothek der Eintrag „Wiederholung“ im Backup und wird außerdem über einen Sync-Ort oder Interconnect zwischen Geräten synchronisiert; wenn du dich für Anki entschieden hast, liegen deine Karten in Anki und nicht im Fushi-Backup – verbinde Anki auf dem neuen Gerät unter **Einstellungen → Kartenerstellung** erneut (siehe [Wie verbinde ich Anki?](/faq/anki.de)) und übertrage die Anki-Stapel mit der eigenen Synchronisierung von Anki (AnkiWeb oder ein selbst gehosteter Sync-Server).
5. Die Einstellungen der KI-Anbieter sind pro Gerät lokal und weder in Backups noch im Sync enthalten; gib sie auf dem neuen Gerät unter **Einstellungen → KI** erneut ein.

### Wechsel von einem anderen Reader

- **Hoshi Reader**: **Einstellungen → Sync & Backup → Lokales Backup → Import von Drittanbietern**, dann das von Hoshi Reader exportierte `.hoshi`-Bibliotheksbackup wählen; Bücher, Leseposition und Statistiken werden importiert, und dasselbe Backup zweimal zu importieren zählt nicht doppelt.
- **Die alte Hibiki-App (Android)**: Unter Android hat diese Gruppe „Aus Hibiki importieren“, das von der alten Hibiki-App exportierte Daten importiert.

## Häufige Fragen

- **Wo liegt die Sicherungsdatei?** Dort, wo du sie beim Export gewählt hast; Fushi behält keine Kopie für dich. Bleibt ein temporäres Paket eines Exports übrig, erscheint es unter **Einstellungen → Speicher** als „Übrig gebliebene Backup-Archive“ und lässt sich dort löschen.
- **Kann der Datenordner auf einem anderen Laufwerk liegen?** Ja – **Einstellungen → Speicher** (Datenspeicherort und Speichernutzung). Ist das Laufwerk mit dem Datenspeicherort vorübergehend nicht erreichbar, meldet Fushi „Datenspeicherort antwortet nicht“; du kannst es erneut versuchen oder „Mit Standardspeicherort starten“ wählen – deine ursprünglichen Daten werden nicht verändert.
- **Zwei Geräte zeigen unterschiedlichen Fortschritt**: Kläre das mit „Daten vergleichen“ oder tippe auf beiden auf „Jetzt synchronisieren“.
- **Funktionieren Backups plattformübergreifend?** Ja. Ein auf Android exportiertes Backup lässt sich unter Windows / macOS / iOS importieren und umgekehrt.
- **Verdacht auf ein Datenbankproblem (wirre Statistiken, es wird langsamer)?** **Datenbank prüfen** in der Gruppe „Datenbankwartung“ unter **Einstellungen → Speicher** prüft die Integrität, repariert bekannte fehlerhafte Daten und verdichtet die Datenbank; vorher schreibt es ein vollständiges Backup neben die Datenbank und macht alles rückgängig, wenn ein Schritt fehlschlägt. Eine volle Festplatte wird jetzt als Platzmangel gemeldet und nicht mehr mit einer beschädigten Datenbank verwechselt.
- **Der Speicherplatz wird knapp**: **Alle Caches leeren** auf derselben Seite entfernt mit einem Tipp Caches, die sich neu erzeugen oder erneut laden lassen; Bücher, Wörterbücher, Videos, Cover, Backups, Einstellungen und Lerndaten bleiben unberührt.
- **Bücher in der Bibliothek zeigen „Datei fehlt“**: Seit 3.4.2 füllt ein erneuter Import der Originaldateien (Scan der Bibliotheksquelle, manueller Import oder Stapelimport) sie an Ort und Stelle wieder auf und behält Lesefortschritt, Statistiken und Sammlungen.
