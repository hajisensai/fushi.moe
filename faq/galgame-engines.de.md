---
title: "Welche Engines unterstützt der Galgame-Text-Hook von Fushi? Wie funktioniert er, und wie erscheint die Nachschlagekarte auf dem Spielbildschirm?"
description: "Unter Windows erfasst Fushi Galgame-Dialoge mit einem isolierten Injektions-Helper und dem mitgelieferten LunaHook und nutzt dann Adapter pro Engine für zeilengenaue Sprachausgabe und Nachschlagekarten im Spiel. Der Unterstützungsstatus folgt dem Engine-Support-Manifest: SiglusEngine und Unity IL2CPP sind verifiziert, KiriKiri, TyranoScript und andere teilweise, der Rest ist implementiert, aber unverifiziert."
category: "Spiele"
order: 87.6
date: 2026-11-30
lang: de
---

[Wie binde ich ein Galgame in Fushi ein?](/faq/galgame.de) erklärt die Bedienung. Dieser Artikel beantwortet die tiefer liegenden Fragen: Wie holt Fushi den Dialog aus einem Spiel, warum funktioniert das nur unter Windows, welche Engines werden in welchem Umfang unterstützt, und wie funktioniert „direkt auf dem Spielbildschirm auf den Text tippen und nachschlagen“?

Kurzfassung: **Text-Hooking gibt es nur unter Windows**, und „unterstützt“ hat mehrere Stufen. Die Engine-Liste unten ist aus dem Engine-Support-Manifest im Fushi-Repository (`native/galgame_hook/engine-support.yaml`) übernommen, und alles, was nicht an einem echten Spiel verifiziert wurde, ist als „unverifiziert“ gekennzeichnet.

## So funktioniert es: Injektions-Helper + LunaHook + Engine-Adapter

Wenn du **Starten und aufnehmen** (oder bei einem bereits laufenden Spiel **Anhängen und aufnehmen**) drückst, geht Fushi ungefähr so vor:

1. **Startet einen isolierten Injektor**: Die Injektionskomponenten sind getrennt gebaute x86- und x64-Helper (eine Injektor-EXE plus eine Hook-DLL), die **nicht in das Fushi-Programm gelinkt sind**. Das Hauptprogramm startet den Injektor lediglich als Kindprozess. Beide Helper werden beim Build mit dem Windows-Installer in den Programmordner gelegt, zur Laufzeit wird nichts heruntergeladen. 32-Bit-Spiele nutzen den x86-Satz, 64-Bit-Spiele den x64-Satz; Fushi wählt pro Spiel.
2. **Injiziert den Hook in den Spielprozess**: Der Helper bündelt das Open-Source-Projekt LunaHook (aus einem Release von [LunaTranslator](https://github.com/HIllya51/LunaTranslator), GPLv3 wie Fushi) für die allgemeine Texterfassung. Es kennt die Textfunktionen sehr vieler Engines und teilt das Erfasste in „Text-Threads“ auf. Deshalb wählst du beim ersten Mal im Sitzungsfenster den sauberen Dialog-Thread aus.
3. **Ergänzt den Rest mit Engine-Adaptern**: LunaHook kümmert sich nur um Text. Sprachausgabe pro Zeile und das Nachschlagen im Spiel hängen von Adaptern ab, die Fushi für jede Engine schreibt: Sie holen die Originalsprache **genau dieser Zeile** aus den Spracharchiven des Spiels oder dessen Decoder oder erfassen PCM an der Audioausgabe der Engine (XAudio2 / DirectSound). Nur wenn nichts davon klappt, wird auf die Aufnahme des System-Mixes (Loopback, der Hintergrundmusik und Soundeffekte enthält) zurückgegriffen.
4. **Gibt alles über Shared Memory zurück**: Der Helper schreibt Dialog, Sprache und Status in den Shared Memory. Das Fushi-Hauptprogramm liest ihn aus, ordnet „diese Zeile + die Sprache dieser Zeile + ein Screenshot dieses Moments“ zu und lässt dich im Dialog-Overlay Wörter antippen und Karten erstellen.

Engines werden an **ihren eigenen strukturellen Merkmalen** erkannt (exportierte Funktionen, Plugin-Schnittstellen, Laufzeitmodule, Archivformate usw.), nicht am Dateinamen oder Titel eines Spiels. Das heißt: Andere Spiele derselben Engine profitieren meist ebenfalls. Umgekehrt kann ein neuerer oder gepackter Build derselben Engine, der die Struktur ändert, eine eigene Anpassung brauchen.

## Warum nur Windows?

Die allermeisten Galgames sind Windows-Programme, und Text-Hooking bedeutet im Kern, Code in den Spielprozess einzuschleusen und dessen Funktionsaufrufe abzufangen. Das geht nur auf dem Windows-PC, auf dem das Spiel läuft. Hook, Helper und Engine-Adapter von Fushi gibt es nur für Windows (x86 / x64). Android, iOS, macOS und Linux haben keinen Text-Hook, und dort wird auch keine Unterstützung behauptet.

Wenn du auf dem Handy oder iPad spielen willst, lass Spiel und Hook auf dem Windows-PC und schicke Bild, Ton und Dialog per **Game-Streaming** aufs Handy, um dort nachzuschlagen und Karten zu erstellen. Siehe [Kann ich die Galgames von meinem PC auf dem Handy oder iPad spielen?](/faq/game-streaming.de).

## Welche Engines werden unterstützt? Der tatsächliche Stand laut Manifest

Das Manifest bewertet jede Engine auf vier Stufen:

- **Verifiziert**: Die aufgeführten Fähigkeiten wurden auf dem originalen Startweg eines echten Spiels verifiziert. Das gilt nur für die dokumentierten Versionen und Fähigkeiten.
- **Teilweise**: Mindestens ein Erfassungsweg wurde an einem echten Spiel verifiziert, aber wichtige Fähigkeiten sind noch eingeschränkt oder unverifiziert.
- **Implementiert, unverifiziert**: Der Code existiert, aber es gibt nicht genug Belege aus echten Spielen, daher **zählt es nicht als unterstützt**.
- **Nicht verfügbar**: Noch nichts implementiert.

**Verifiziert** („verified“ im Manifest):

- **SiglusEngine**: An anemoi (Vollversion, x86) wurden die Sprache pro Zeile (originale Ogg-Einträge in den OVK-Spracharchiven unter koe, byteidentisch mit der Quelle) und die DirectSound-Erfassung verifiziert. Die Texterfassung und das Nachschlagen im Spiel selbst sind noch als unverifiziert markiert.
- **Unity IL2CPP**: An manosaba (x64) wurden die generische Texterfassung von LunaHook, TextMeshPro-Textereignisse und die Zuordnung von AudioClip-Sprachressourcen verifiziert. Unity Mono ist ein eigener Eintrag, siehe unten.
- **Generische XAudio2- / DirectSound-Erfassung**: Keine Engine, sondern die generische Audio-Erfassungsschicht. Sie hat bei den Mustern von KiriKiriZ und Siglus nicht stumme PCM-Daten erfasst. Beachte, dass dabei möglicherweise die gesamte softwaregemischte Ausgabe erfasst wird, nicht zwingend saubere Sprache.

**Teilweise** („partial“):

- **KiriKiri2 / KiriKiri Z**: Die generische Erfassung lieferte PCM, aber das verifizierte Muster mischt Sprache, Hintergrundmusik und Soundeffekte in einer Ausgabe. Die Archiv- und Decoder-Hooks ließen sich an einer offiziellen Demo installieren, aber es wurde noch keine vertonte Zeile abgespielt, daher wird **keine saubere Sprache pro Zeile behauptet**.
- **TyranoScript / NW.js**: Beim kostenlosen, vollvertonten Spiel „かえりみち“ (x64) stimmte die exportierte Sprache pro Zeile Byte für Byte mit der Ressource des Spiels überein. Erkannt wird nur die Konvention `data/sound/v_*` mit OGG- / M4A-Dateien, keine eigenen Sprachordner und keine verschlüsselten Archive.
- **Artemis Engine (PF8)**: An der Demo von „アマナツ“ (x64) wurde Ogg-Sprache in `sound/vo` des PF8-Archivs verifiziert. Das Parsen von PF6 ist implementiert, wurde aber noch nicht an einem echten Muster ausgeführt.
- **CatSystem2 (KIF / INT)**: Mit dem offiziellen „CatSystem2 入門セット“ und einer lokal erzeugten Sprachdatei wurde Ogg in unverschlüsselten `pcm_*.int` verifiziert. Verschlüsselte kommerzielle Archive mit `__key__.dat` werden bewusst abgelehnt, und für kommerzielle Titel wird keine Sprachunterstützung behauptet.
- **QLIE (FilePack)**: An der Demo von „美少女万華鏡 -理と迷宮の少女-“ (x86) wurde dekodiertes, pro Audioquelle getrenntes PCM verifiziert. Abgedeckt ist nur diese gemessene Version.

**Implementiert, unverifiziert** („implemented_unverified“ – der Code existiert, aber die Belege fehlen, also keine Unterstützung): elf AI6, RealLive / altes VisualArt's, CMVS (Purple Software), Ren'Py / FFmpeg, BGI / Ethornell, Malie System (LIBP), Leaf / AQUAPLUS (ein einziges genaues WHITE-ALBUM2-Profil, nicht die ganze Marke), HUNEX GGE, smash / fzmedia (TYPE-MOON), M2 wind3d11 (STEINS;GATE RE:BOOT), Unreal Engine (IoStore), AOS / SFA, Unity (Mono), YU-RIS, FVP, Kogados Hy-Engine, SoftPal ADV System, AliceSoft System 4 (neu in 3.4.0; nur die 32-Bit-Generation SACT2, keine Sprachzuordnung), Nitroplus N2System (neu in 3.4.0; nur Kikokugai von 2011 wurde gemessen, kein Nachschlagen im Spiel), LucaSystem, knife (der PC-Port von Tsukihime -A piece of blue glass moon-), EntisGLS (nur Text). Der TyranoScript-Adapter ist mit 3.4.0 ebenfalls in die stabilen Releases gelangt (Status siehe oben unter „Teilweise“).

**Wenn der Hook nicht hineinkommt**: Bei Online-Spielen, Emulatoren und Spielen außerhalb des Manifests, die keinen Text liefern, hilft der **OCR-Modus** (seit 3.4.0): ohne Injektion, er erkennt fortlaufend den Dialogbereich, den du auf dem Bildschirm markiert hast. Siehe [Wie binde ich ein Galgame in Fushi ein?](/faq/galgame.de).

**Engines außerhalb des Manifests**: Die generische Texterfassung von LunaHook versucht es trotzdem, und viele Spiele liefern auf diese Weise Text. Es gibt nur keinen eigenen Sprach- oder Nachschlage-Adapter, daher fällt die Sprache auf die generische Erfassung oder den System-Mix zurück. Kommt kein Text, probiere einen **Spezialcode** (H-Code). Siehe [Wie binde ich ein Galgame in Fushi ein?](/faq/galgame.de).

## Wie erscheint die Nachschlagekarte auf dem Spielbildschirm?

Neben dem Dialog-Overlay arbeitet Fushi am **Nachschlagen im Spiel**: Statt auf das Overlay zu schauen, tippst du direkt im Spiel auf den Text, und die Nachschlagekarte erscheint über dem Spiel. Es gibt zwei harte Probleme:

1. **Wissen, wo jedes Zeichen auf dem Bildschirm liegt** (Geometrie). Dafür gibt es drei Quellen: die Layoutinformationen der Engine zur Laufzeit, das exakte interne Textlayout der Engine und die **manuelle Kalibrierung**. Drücke im Sitzungsfenster unter „Nachschlagen im Spiel“ auf **Kalibrieren** und klicke den Anweisungen folgend im Spiel auf das erste, ein mittleres und das letzte Zeichen. Fushi merkt sich dann das Textfeld und das Zeichenraster. Das Nachschlagen im Spiel **nutzt kein OCR** und verarbeitet derzeit nur waagerechten Fließtext. Die Modi sind „Automatisch / Nur kalibrierte Ebene / Nur nativ / Aus“.
2. **Das Spiel beim Antippen zum Nachschlagen nicht weiterschalten.** Ein Klick auf den Spielbildschirm bedeutet normalerweise „nächste Zeile“, deshalb muss Fushis „Eingabeschild“ diesen Klick abfangen, wenn du nachschlägst. In Spielen, in denen es nicht alles abfangen kann, kann ein bloßer Linksklick gleichzeitig den Dialog weiterschalten oder eine Auswahl auslösen, und das Fenster weist auf das Klickrisiko hin.

Die Karte selbst wird von Fushi gerendert: Bei manchen Engines (etwa KiriKiri) zeichnet der Hook die Karte in die eigene Ebene des Spiels, sonst liegt ein Fushi-Fenster über dem Spielfenster, das dem Spiel nicht den Vordergrund nimmt. Auch Touch-Taps, langes Drücken und Wischen dürfen das Spiel weder weiterschalten noch den Vordergrund stehlen. Das ist ein verpflichtender Teil der Adapter-Tests.

**Der ehrliche Stand**: Für jede Engine im Manifest ist das Nachschlagen im Spiel (Geometrie, Eingabeschild, Klickrisiko) noch „implementiert, unverifiziert“. Du kannst es ausprobieren, aber bei keiner Engine ist garantiert, dass die Story beim Antippen eines Wortes nie weiterläuft. Sicherer ist weiterhin das Nachschlagen im Dialog-Overlay oder vorher zu speichern, bevor du experimentierst.

## Was gilt als erfolgreiche Anpassung?

Fushi definiert klar, wann ein Spiel „erfolgreich angepasst“ ist: **Alle vier Punkte gelten gleichzeitig** auf dem echten Startweg des Nutzers. Fehlt auch nur einer, ist es nur eine teilweise Anpassung.

1. **Text**: Der Text der aktuellen Zeile wird gehookt, und der gewählte Thread ist sauberer Dialog.
2. **Audio**: Die zur Zeile passende Sprache wird gewonnen (aus Engine-Ressourcen oder Engine-PCM; der System-Mix allein zählt nicht).
3. **Nachschlagen im Spiel**: Eine Fushi-Nachschlagekarte erscheint im Spielbild.
4. **Antippen zum Nachschlagen schaltet nicht weiter**: Das Antippen eines Wortes mit der Maus oder per Windows-Touch schaltet das Spiel nicht weiter.

Außerdem wird nur **auf Engine-Ebene** angepasst: Hat ein Spiel ein Problem, fließt die Korrektur in die allgemeinen Kriterien seiner Engine ein, nie in eine fest codierte Sonderbehandlung für dieses eine Spiel. Wenn dein Spiel nicht funktioniert, sind daher **Engine-Name, Spielversion, 32/64 Bit und die Art, wie du es startest** die hilfreichsten Angaben. Schicke sie über das [In-App-Feedback](/faq/feedback.de).

Zu häufigen Problemen (Injektion vom Virenscanner blockiert, Berechtigungen, Bitness-Konflikt, kaputte Zeichen) siehe den Abschnitt „Häufige Situationen“ in [Wie binde ich ein Galgame in Fushi ein?](/faq/galgame.de). Den Windows-Build gibt es auf der [Download-Seite](/de/download).
