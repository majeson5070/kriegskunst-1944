# Kriegskunst 1944

Echtzeit-Strategiespiel für den Browser aus dem Zweiten Weltkrieg. Das ganze Spiel ist eine einzige HTML-Datei und läuft ohne Installation und ohne Internet.

Versionssiegel im Hauptmenü: **KRIEGSKUNST 1944 · VERSION 28.11.2026 · V21**

## Spielen

Es gibt zwei Wege:

1. **Über den Spiel-Link (GitHub Pages):** Nach dem ersten automatischen Seitenbau ist das Spiel über die Web-Adresse des Repos erreichbar. Auf dem iPhone: Link in Safari öffnen, dann Teilen und Zum Home-Bildschirm. Das Spiel liegt dann wie eine App auf dem Startbildschirm.
2. **Offline:** Die Datei `index.html` herunterladen und in einem Browser öffnen. Alles funktioniert ohne Internet, der Spielstand wird im Browser gespeichert.

## Was drin ist

- Einzelschlachten mit Karten-Generator: Jede Karte ist neu gewürfelt (Flüsse mal senkrecht, mal quer, mal mäandernd, Orte an wechselnden Plätzen), sieben Kartentypen, auch gedreht von unten oder oben angreifen
- Kartentyp Küstenland (Meer, Strand, Landungsboote) und Polderland (grade Kanäle, viele Brücken)
- Brücken nur, wo sie hingehören: Viele Karten kommen ganz ohne Brücken aus, Bäche versickern in Seen und Moor
- Neuer Kartentyp Heide und Moor: weite Heide, Moorflecken, Bäche, niemals Brücken
- Ausgebrannte Panzer-Wracks als Look der vorangegangenen Kämpfe
- Gefechts-Grafik im Stil alter Frontkarten: Feldparzellen und Hecken, Einschusskrater, kaputte Straßen, Ufer mit Schilf, Trümmer in den Orten, Wetter-Stimmung je Karte
- Karriere-Modus 1942 bis 1945 mit fünf Kriegsschauplätzen, Strategie-Karte mit schrägen Zügen und sichtbaren Wehrmacht-Bewegungen
- iPad quer: Strategie-Karte passt jetzt in den Bildschirm, RUNDE BEENDEN ist immer erreichbar
- Wehrmacht-Züge live: Nach RUNDE BEENDEN marschiert jede deutsche Division sichtbar über die Karte, erst danach beginnen die Gefechte (keine Pfeile mehr)
- Sound-Kulisse: 🔊-Knopf oben, synthetische Klänge ohne Dateien (Schüsse, Kanonen, Explosionen, Marsch-Trommel, Sieg- und Niederlage-Melodie), stummschaltbar, speichert die Einstellung
- Wetter je Gefecht: klar, Dämmerung, bedeckt, Herbstlicht, Regen mit fallenden Strichen, Nacht mit dunklem Schleier und erleuchteten Fenstern in den Orten. Bei Regen und Nacht sehen alle Truppen ein Feld weniger
- Feldzug-Ereignisse: Nachschub (+5 Stärke), Sanitäts-Team (+8), Partisanen (Wehrmacht -10), Regenfront und Störschlag (nächstes Gefecht im Regen oder bei Nacht)
- Sterne-Bewertung und Bonus-Ziele je Gefecht
- Ränge: Karriere-Leiter (Leutnant bis Brigadegeneral) und eigene Einsatz-Leiter für die Einzelschlacht
- Sechs Orden je Schauplatz, zum Beispiel Blitz-Orden, Ehren-Orden, Sturm-Orden, Härte-Orden
- Einheiten: Schützen, MG, Panzerabwehr, Panzer, Haubitze mit Zielsicht, Buffalo, Sanitäter, Pionier, Kommandant
- Bau-System: Hauptquartier, Kaserne, Werkstatt, Nachschubhaus, Bunker, Wachturm
- Nebel je Schwierigkeit, Verstärkung, zwei Reihen beim Gruppenmarsch

## Ordnerinhalt

| Datei | Zweck |
| --- | --- |
| `index.html` | Das komplette Spiel (eine Datei, direkt spielbar) |
| `CANVAS.md` | Master-Datei des Spiels (daraus wird index.html erzeugt) |
| `game.js` | Spiel-Code, aus CANVAS.md extrahiert (für die Tests) |
| `strict_head.js` | Browser-Mock für die automatischen Tests |
| `career_tail.js` | Die Testsuite (226 Prüfungen, 16 Abschnitte) |
| `run-tests.sh` | Startet die Tests mit einem Befehl |
| `docs/gedaechtnis-games-entwicklung.md` | Entwickler-Gedächtnis: alle Runden, Entscheidungen und Fallstricke |

## Tests laufen lassen

Voraussetzung: Node.js 22 oder neuer.

```sh
sh run-tests.sh
```

Erwartetes Ergebnis: `CHECKS 226 PASS (Sektionen 16)`. Der gleiche Lauf läuft automatisch bei jedem Push (siehe `.github/workflows/tests.yml`).

## Wie eine neue Spiel-Version entsteht

1. Änderungen werden in `CANVAS.md` gemacht (die Master-Datei).
2. `index.html` und `game.js` werden daraus erzeugt.
3. Die Testsuite muss grün sein.
4. Alles wird committet und gepusht. Der Seitenbau veröffentlicht die neue Version automatisch.

## Spieldaten

Der Spielstand (Rang, Orden, Siege, Einstellungen) liegt im lokalen Speicher des Browsers (localStorage). Wer den Browser-Speicher löscht, verliert die Sammlung.
