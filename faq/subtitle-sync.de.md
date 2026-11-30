---
title: "Die Untertitel passen nicht zum Bild (zu früh oder zu spät) – was tun?"
description: "Sind die Untertitel durchgehend um dieselben paar Sekunden versetzt, stammen Untertitel und Video aus unterschiedlichen Versionen (BD vs. WEB, mit oder ohne OP); wächst der Versatz im Lauf der Folge, sind die Bildraten verschieden. Der Fushi-Player hat „Untertitel-Synchronisierung“ mit Schieberegler, automatischer Ausrichtung und Wellenform-Ausrichtung, pro Folge gespeichert; im Untertitelmenü lässt sich außerdem an eingebettete Untertitel ausrichten oder Zeile für Zeile mit einem Sprachmodell neu timen."
category: "Untertitel & Video-Grundlagen"
order: 240
date: 2026-11-30
lang: de
---

Ein externer Untertitel wurde nicht exakt für deine Videodatei erstellt, deshalb sind Abweichungen normal. Finde zuerst heraus, um welche Art von Versatz es sich handelt, und behebe ihn dann passend.

## Zwei Arten von Versatz

**Konstanter Versatz**: Von Anfang bis Ende kommt der Untertitel um dieselben paar Sekunden früher (oder später) als der Ton. Die Ursache sind **unterschiedliche Versionen** von Untertitel und Video:

- Die Blu-ray- und die TV-/WEB-Fassung unterscheiden sich – die BD-Version kann Sekunden schwarzes Bild hinzufügen, Werbeübergänge weglassen oder mit bzw. ohne Cold Open vor dem OP beginnen;
- eine Version hat OP / ED herausgeschnitten, während der Untertitel für die vollständige Fassung erstellt wurde.

**Wachsender Drift**: Am Anfang stimmt alles, nach zwanzig Minuten ist es zwei, drei Sekunden zu spät. Das ist die **Bildrate** – der Untertitel wurde für eine PAL-Version mit 25 fps erstellt und das Video hat 23,976 fps, oder umgekehrt; ein paar Bilder pro Minute summieren sich bis zum Ende zu Sekunden. Ein fester Versatz kann das nicht beheben, der Untertitel muss gestreckt werden.

Dazu kommt ein dritter Fall: **Nur einzelne Zeilen sind falsch** – dann ist der Untertitel selbst schlecht getimt, besorge dir einen anderen.

## Anpassen in Fushi

In den Schnelleinstellungen des Players gibt es „Untertitel-Synchronisierung“:

- **Schieberegler / Schritte**: Ziehe ihn oder verschiebe in Schritten von ±100 ms und ähnlichen. Untertitel zu früh → positiv verschieben (verzögern); zu spät → negativ. Bringe den Moment, in dem eine Zeile beginnt, mit dem Moment zusammen, in dem der Untertitel erscheint – fertig.
- **Untertitel automatisch ausrichten**: Fushi berechnet einen Versatz.
- **Wellenform-Ausrichtung** (lokale Videos): öffnet die gesamte Audio-Wellenform, wobei der Anfang jeder Zeile als Linie eingezeichnet ist; ziehe seitwärts und lege die Linien auf die Sprachspitzen. Einmal nach Augenmaß ist besser als Herumprobieren mit dem Schieberegler; auf Smartphones lässt sich die Wellenform eventuell nicht erzeugen – nimm dort den Schieberegler.

Der Versatz wird **pro Folge gespeichert**: Beim Wechseln der Folge oder erneutem Öffnen bleibt er erhalten. Auch beim Kartenerstellen werden Audio und Bild mit angewandtem Versatz ausgeschnitten, sodass Karten nie die Nachbarzeile erwischen.

Die **Untertitel-Werkbank** im Untertitelmenü des Players (seit 3.4.0 eine Vollbildseite) bietet zwei weitere Ausrichtungswerkzeuge:

- **An eingebettete Untertitel ausrichten** (lokale Videos): Enthält das Video eine eigene Text-Untertitelspur (auch eine englische), dienen deren Zeilenanfänge als Referenz, um deinen externen Untertitel zu timen. Passen sie nicht zusammen (falsche Folge, anderer Schnitt), ändert sich nichts. Wenn Anime-Downloads Untertitel zu einem Video mit eingebetteter Spur zuordnen, wurden sie bereits einmal auf diese Weise ausgerichtet.
- **Mit Sprachmodell neu timen**: Eine Spracherkennung auf dem Gerät hört sich die Folge an und timt jede Zeile neu, wodurch eine neue Untertiteldatei entsteht – sie behebt feste Versätze ebenso wie den unten beschriebenen Bildraten-Drift und Segmentverschiebungen, ohne ein einziges Zeichen des Textes oder dessen Reihenfolge zu ändern. Du musst zuerst ein Sprachmodell herunterladen und die richtige Sprache wählen, und eine ganze Folge dauert eine Weile.

## Es driftet auch nach dem Ausrichten

Dann liegt es an der Bildrate, und ein fester Versatz hilft nicht. Möglichkeiten:

- probiere zuerst **Mit Sprachmodell neu timen** in der Untertitel-Werkbank – es timt jede Zeile, statt sich auf einen einzigen Versatz zu stützen;
- hole einen Untertitel auf [Jimaku](https://jimaku.cc) **für die Version deines Videos** – die Einträge nennen oft sowohl BD- als auch WEB-Versionen, und der Dateiname verrät, welche es ist;
- oder besorge dir die Videoversion, die zum Untertitel passt;
- zum Selbstkorrigieren nimm [Aegisub](https://aegisub.org/) oder [Subtitle Edit](https://www.nikse.dk/subtitleedit): „Bildratenkonvertierung“ oder „Zwei-Punkt-Synchronisierung“ streckt den Untertitel auf die richtige Länge; dann importierst du ihn wieder.

## Die richtige Version gleich zu wählen erspart den Ärger

Passt der Untertitel nicht, den die Anime-Downloads von Fushi mit „Untertitel einschließen“ zugeordnet haben, füge einen von Hand hinzu: Prüfe, ob der Release-Name **BDRip** oder **WEB-DL** sagt ([Release-Namen lesen](/faq/release-names.de)), und importiere die passende Version von Jimaku.
