---
title: "Wie verbinde ich Handy und PC mit Fushi Interconnect und nutze die PC-Bibliothek auf dem Handy?"
description: "Aktiviere am PC den „Host-Dienst“, tippe am Handy unter „Kopplung & Geräte“ auf den gefundenen PC (oder scanne den Kopplungs-QR-Code des PCs) und klicke am PC auf „Zulassen“ – schon bist du gekoppelt, und es funktioniert auch unterwegs. Das Handy kann dann Anime, Bücher und Manga des PCs streamen, Wörter mit den Wörterbüchern und der Aussprachebibliothek des PCs nachschlagen, Karten an die Fushi-Wiederholung des PCs (oder Anki) senden, und der Fortschritt wird in beide Richtungen synchronisiert."
category: "Einrichtung"
order: 55
date: 2026-11-30
lang: de
---

Fushi Interconnect ist **eine direkte Verbindung zwischen deinen eigenen Geräten** (im Heimnetz per LAN, und es kann dich auch unterwegs erreichen): Ein Gerät fungiert als **Host** (teilt seine Bibliothek), die anderen verbinden sich als **Clients** damit. Der häufigste Aufbau ist der PC als Host – Anime, Bücher, Manga, das 9,5 GB große Wörterbuchpaket und die Wiederholungsbibliothek liegen alle dort – und das Handy als Client: im Bett schauen, unterwegs nachschlagen, die Karten landen in der Fushi-Wiederholung des PCs (oder im Anki des PCs, falls du Anki nutzt), und Fortschritt und Statistiken wandern mit.

Ein Gerät kann zu einem Zeitpunkt Host oder Client sein, aber nicht beides. Interconnect und Cloud-Backup (Google Drive / WebDAV …) sind getrennte Kanäle und können gleichzeitig laufen.

## Bevor du anfängst

- Bei der ersten Kopplung sollten Handy und PC idealerweise im **selben WLAN / LAN** sein (eine Kopplung über Netzwerkgrenzen hinweg ist auch möglich, siehe „Nicht im selben LAN“ unten).
- Auf beiden läuft dieselbe Hauptversion von Fushi; bei einer alten Version erscheint „Das andere Gerät ist zu alt“.
- Der Host ist meist ein Computer, der durchläuft (Windows / macOS / Linux), oder ein [Fushi-Server](/faq/server.de); Handys und Tablets (Android / iOS) verbinden sich als Clients.

## Schritt 1: Host-Dienst am PC aktivieren

Am PC: **Einstellungen → Fushi Interconnect**

1. Schalte **Interconnect aktivieren** ein.
2. Öffne **Host-Dienst** und schalte **Sync-Server aktivieren** ein. Der Standardport ist **38765**, und ein Gerät, das zum ersten Mal als Host dient, schaltet **Interconnect-Verschlüsselung (HTTPS/TLS)** standardmäßig ein – lass das so; Funktionen wie „Karten an den Host senden“ und „Host-Dienst-Konfiguration synchronisieren“ brauchen es.
3. Wenn der Status „Läuft · Port 38765“ lautet, bist du fertig. Windows zeigt beim ersten Mal eine Firewall-Abfrage – erlaube sie in privaten Netzwerken.

Der Host ist die passive Seite: Er muss nie „Synchronisieren“ drücken; die Clients steuern alles.

## Schritt 2: Handy koppeln

Am Handy: **Einstellungen → Fushi Interconnect → Interconnect aktivieren → Kopplung & Geräte**

- Die Liste **LAN-Geräte** unten findet PCs im selben Netzwerk, die als Host laufen – **tippe darauf**;
- am PC erscheint eine „Kopplungsanfrage“, klicke auf **Zulassen**;
- das Handy zeigt „Gekoppelt, Token automatisch eingetragen“. Fertig.

Der PC erscheint jetzt am Handy unter „Hinzugefügte Geräte“ und das Handy am PC unter „Gekoppelte Geräte“. Die Kopplung ist einmalig; danach verbinden sich die Geräte automatisch.

**Kopplung per QR-Code / Link / NFC**: Tippe im Host-Dienst des PCs auf **Kopplungs-QR-Code anzeigen** und am Handy auf **QR-Code scannen** – gekoppelt, ohne Klick auf „Zulassen“ am PC und ohne eine Adresse einzutippen (der Code ist 5 Minuten gültig und koppelt ein Gerät). Geräte, die nicht scannen können, nutzen „Kopplungslink kopieren“ + „Kopplungslink einfügen“. Ein bereits gekoppeltes Android-Handy kann außerdem **NFC-Tag beschreiben**; andere Handys halten dann den Tag an, um die Kopplung zu starten (der Host muss weiterhin bestätigen).

**Der PC steht nicht in der Liste?** Meist hat der Router die AP-Isolation aktiviert, oder die Firewall des PCs blockiert mDNS. Füge die Gegenstelle stattdessen manuell hinzu: Ermittle die LAN-IP des PCs (Windows: `ipconfig`; macOS: Systemeinstellungen → WLAN → Details) und gib am Handy Folgendes ein:

```
https://192.168.1.23:38765
```

Verwende `https://`, wenn beim Host TLS aktiv ist, sonst `http://` (eine bloße `IP:Port` wird als http behandelt) – bei einem Fehler sagt dir Fushi, welche Variante richtig ist.

### Nicht im selben LAN (unterwegs, Tailscale, öffentliche Netzwerke …)

Nach der Kopplung lernt das Handy automatisch alle Adressen des PCs (LAN, IPv6, virtuelle Adapter wie Tailscale und jede öffentliche Adresse, die du einträgst), probiert bei jeder Verbindung alle gleichzeitig aus und nimmt die, die funktioniert – ohne manuelles Umschalten:

- Hat der PC eine öffentliche Adresse oder eine Reverse-Proxy-Domain, trage sie im Host-Dienst unter **Öffentliche Adressen / Reverse-Proxy-Adressen** ein, und gekoppelte Geräte übernehmen sie;
- hat keine Seite eine öffentliche IP, aktiviere **Remote-Verbindungen über einen P2P-Tunnel erlauben**: Wenn keine direkte Route funktioniert, läuft der Verkehr durch einen P2P-Tunnel (über die Relay- und Discovery-Server von iroh; Video kann über ein Relay langsamer sein; du kannst auch selbst gehostete Relays eintragen).

Für eine erste Kopplung über Netzwerkgrenzen hinweg ist der Kopplungs-QR-Code am einfachsten; du kannst auch eine Adresse eingeben, die das Handy erreicht (zum Beispiel wenn beide [Tailscale](https://tailscale.com/) nutzen), was einen zusätzlichen Schritt bringt – eine **PIN**: Nachdem der PC auf „Zulassen“ geklickt hat, bleibt eine 6-stellige PIN auf seinem Bildschirm; tippe sie am Handy ein. Die PIN wird nie über das Netzwerk gesendet; sie verhindert, dass sich jemand als dein Gerät ausgibt.

Bei der ersten Verbindung merkt sich das Handy den Zertifikat-Fingerabdruck des PCs; ändert sich das Zertifikat später (Fushi wurde am PC neu installiert), erscheint „Zertifikat geändert“ – war es deine eigene Neuinstallation, wähle „Gespeicherten Fingerabdruck löschen und erneut vertrauen“ und koppel neu.

## Schritt 3: Was das Handy jetzt kann

Am Handy ist nichts weiter einzustellen; die Dinge tauchen einfach an den passenden Stellen auf:

**Nutzen, was auf dem PC liegt**

- Video, Bücher und Manga erhalten in ihren Quellenlisten jeweils eine Quelle **Fushi Interconnect** – das ist die Bibliothek des PCs: Videos werden gestreamt, Bücher geöffnet, Manga (auch mokuro, das der PC bereits per OCR verarbeitet hat) gelesen.
- Offline gewünscht? **Auf dieses Gerät herunterladen**.
- Bei schwacher Verbindung schalte in den Interconnect-Einstellungen des PCs **Video für Peers transkodieren** ein: Der PC kodiert in Echtzeit mit niedrigerer Bitrate neu, während das Handy seine Videos abspielt (benötigt ffmpeg und beansprucht die CPU des PCs).
- **Remote-Einträge anzeigen** in den Sync-Einstellungen (standardmäßig an) zeigt Bücher und Videos, die der PC hat und das Handy nicht, als Platzhalterkarten mit Wolken-Symbol direkt im Regal – tippen zum Streamen oder Herunterladen.

**Wörterbücher und Audio des PCs nutzen**

- **Nachschlagen → Wörterbuchserver**: Wähle den gekoppelten PC, und Wörter, die das Handy lokal nicht findet, werden auf dem PC nachgeschlagen. Kein 9,5-GB-Paket auf dem Handy, und trotzdem stehen alle auf dem PC installierten Wörterbücher zur Verfügung.
- **Audioquellen verwalten → Fushi Interconnect**: Wortaussprachen kommen aus der lokalen Aussprachebibliothek des PCs.

**Karten gehen an den PC**

- Schalte am Handy unter **Fushi Interconnect → An das gekoppelte Gerät delegieren** die Option **An gekoppeltes Gerät senden** ein (derselbe Schalter steht auch in den Einstellungen zur Kartenerstellung) und stelle „Speichern in“ auf die [Fushi-Wiederholung](/faq/srs.de) des PCs (oder das Anki des PCs, falls du Anki nutzt): Karten, die du am Handy erstellst, laufen über den PC und verwenden dessen Deck- und Feldeinstellungen. AnkiDroid / AnkiMobile ist am Handy nicht nötig; ist der PC offline, werden die Karten am Handy in die Warteschlange gestellt.
- Die Manga-OCR-Engine lässt sich ebenfalls an den **gekoppelten Host** übergeben, sodass das Handy überhaupt kein Modell herunterlädt.

**Den PC die Arbeit machen lassen**

- Stelle bei einem Download „Herunterladen auf“ / „Auf Gerät herunterladen“ auf den PC, dann laden Anime, Bücher usw. dort herunter; auch der [KI-Download](/faq/ai-download.de) kann an den PC übergeben werden.
- Galgames auf dem PC lassen sich zum Spielen und Nachschlagen [auf ein Android-Handy streamen](/faq/galgame.de).

**Fortschritt und Statistiken werden automatisch synchronisiert**

- Lese- / Wiedergabeposition, Lese- und Wiedergabezeit, Nachschlage- und Mining-Zahlen sowie favorisierte Wörter und Sätze werden **in beide Richtungen zusammengeführt** („Automatisch synchronisieren“ auf der Seite Fushi Interconnect erledigt das; „Statistiken teilen“ und „Favoriten teilen“ unter „Mit gekoppelten Geräten teilen“ sind standardmäßig an).
- Seit 3.4.0 synchronisiert in Kapitel aufgeteilter Manga (wie aus Online-Quellen heruntergeladen) den Fortschritt pro Kapitel, und PDF-Bücher werden samt Lesefortschritt synchronisiert; auch Elemente aus Online-Quellen und gestreamte Bücher werden geräteübergreifend synchronisiert.
- Wenn du die Fushi-Wiederholung nutzt, zeigt die Wiederholungs-Startseite die Deck-Bäume deiner gekoppelten Geräte; die Wiederholungsbibliothek wandert mit der Synchronisierung, und nach dem Upgrade auf Protokoll 4 müssen alle Geräte und der Server auf 3.4 sein, damit die Synchronisierung weiterläuft – siehe [Kann ich ohne Anki wiederholen?](/faq/srs.de).
- Deine **Musikbibliothek** lässt sich über Interconnect ebenfalls mit deinen anderen Geräten teilen, sodass ein anderes Gerät die Songs des Hosts abspielen kann.

**Vom Handy zum PC**

- **Zum Interconnect-Peer hochladen** hat vier Schalter – Buch- / Manga- / Hörbuch- / Videodateien hochladen – **alle standardmäßig aus**: Hake an, was vom Handy auf den PC geschoben werden soll; die Zeilen für Wörterbücher, lokale Audiodatenbanken und Schriftarten in derselben Gruppe werden von Hand hoch- oder heruntergeladen.
- **Interconnect als Sicherungs-Backend verwenden**: Richte den Cloud-Backup-Kanal statt auf einen Cloud-Speicher auf den PC.

## Auch der PC kann Client sein

Die Rollen sind nicht fest: Desktop als Host, Laptop als Client – und der Laptop streamt die Anime des Desktops und nutzt dessen Wörterbücher genauso. Die einzige Regel: Ein Gerät kann nicht gleichzeitig Host sein und sich mit einem anderen Host verbinden – schalte den Host-Dienst aus, bevor du die Rolle wechselst.

## Kein PC, der immer läuft? Nimm den Headless-Server

Auf einem NAS / Heimserver / VPS kannst du [fushi_server](/faq/server.de) betreiben: ein Fushi-Host ohne GUI, mit WebUI; Handys und PCs verbinden sich alle als Clients damit. Die Kopplung läuft gleich (Einstellungen → Fushi Interconnect → Kopplung & Geräte → `<Host>:38765` manuell hinzufügen; die PIN erscheint in seinem Terminal und auf der WebUI-Seite „Kopplung“), und er kann Manga-OCR für ganze Bände, Untertitel-Transkription, Anime-Downloads und -Abos, Roman- / Manga- / Hörbuch-Downloads und KI-Download übernehmen sowie eine Hörbuchbibliothek hosten.

## Häufige Situationen

- **LAN-Geräte zeigt ständig „Keine Geräte gefunden“**: Prüfe, ob es dasselbe WLAN ist und der Host-Dienst des PCs wirklich „Läuft“ anzeigt; AP-Isolation / Gastnetzwerke blockieren die Erkennung – gib die Adresse manuell ein.
- **Manuelle Adresse verbindet nicht**: Blockiert die Firewall des PCs Port 38765? Passen `https://` / `http://` zum TLS-Schalter des Hosts?
- **TLS-Schalter des Hosts umgelegt**: Gekoppelte Geräte müssen neu koppeln (die Host-Seite weist darauf hin).
- **Remote-Video lädt nicht**: Ist die Gegenstelle online? Ein schlafender PC bedeutet einen gestoppten Host. Keine Verbindung unterwegs? Prüfe, ob beim Host eine öffentliche Adresse eingetragen oder der P2P-Tunnel aktiviert ist.
- **Ein Gerät entfernen**: Am Host unter **Host-Dienst → Gekoppelte Geräte → Entfernen**; am Client unter „Hinzugefügte Geräte“ löschen.
- **„Neu koppeln“**: Jedes Gerät in der Peer-Liste hat diese Schaltfläche; wenn das Token einmal kaputtgeht, startet ein Tipp die Kopplung erneut.
