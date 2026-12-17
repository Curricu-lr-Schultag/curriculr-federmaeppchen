# Curricu:lr Federmäppchen

Eine Übersichtsseite mit Kacheln, über die Lehrkräfte die Werkzeuge der Curricu:lr-Familie öffnen.

![Lizenz](https://img.shields.io/badge/Lizenz-MPL--2.0-blue)

![Übersichtsseite der Werkzeuge](docs/anleitung/bilder/uebersicht.png)

## Funktionen
- Eine Adresse für alle Werkzeuge
- Helles und dunkles Erscheinungsbild nach Geräteeinstellung mit manueller Auswahl für die Dauer der Tab-Sitzung
- Dezente Bewegung, abschaltbar über „Bewegung reduzieren“ im Gerät
- Übersicht ohne Anmeldung und Tracking mit lokal bereitgestellten Schriften und Medien

## Für wen?
Kollegien, die die Werkzeuge über IServ oder die Schulhomepage erreichen möchten.

## Installation
Die Übersicht lässt sich über GitHub Pages oder einen Schulserver bereitstellen und in IServ verlinken. Die [Einbindungsanleitung](docs/anleitung/einbinden.md) beschreibt die nötige Verzeichnisstruktur.
Die Klausuruhr und der Sitzplanrechner werden als eigenständige Dateien mitgeliefert (`klausuruhr.html` und `sitzplan.html`). Die anderen Kacheln öffnen `../curriculr-rubriken/`, `../curriculr-promptgenerator/` und `../curriculr-notenschluessel/`.

## Datenschutz
Die Übersicht gehört zur Curricu:lr-Datenklasse 0. Für die Werkzeuge ist entscheidend, welche Daten verarbeitet werden. Der Sitzplanrechner erlaubt Klarnamen nach Bestätigung in Stufe 2. Die Klausuruhr speichert Zeitdaten zur Wiederherstellung im Sitzungsspeicher. [Technische Datenschutzhinweise](DATENSCHUTZ.md)

## Hilfe
[Kurzanleitung](docs/anleitung/kurzanleitung.md) und [Handreichung für Schulleitungen](docs/anleitung/schulleitung.md). Sicherheitslücken bitte wie in [SECURITY.md](SECURITY.md) beschrieben melden.

## Entwicklung
Keine Zusatzprogramme nötig. `npm test` prüft Verweise und Version. Alles Veröffentlichte liegt in `site/`.

Die optionale Sichtprüfung setzt Chromium und ein für Node erreichbares `@playwright/test` voraus. Bei lokal unter `http://127.0.0.1:8080/` bereitgestelltem Verzeichnis `site/` prüft `node scripts/check-headers.cjs http://127.0.0.1:8080/ /tmp/kopfzeilen` alle fünf Kopfzeilen in Hell und Dunkel bei fünf Breiten. Der letzte Parameter gibt das optionale Ziel für Screenshots an.

Für ein neues Werkzeug in `site/index.html` eine Kachel ergänzen, das Vorschaubild in `site/img/` ablegen und das Ziel in `tests/site.test.js` aufnehmen. Einsatz und Datenverarbeitung auch in Hilfe und Datenschutzhinweisen ergänzen.

## Lizenz
Quellcode: [Mozilla Public License 2.0](LICENSE). Anleitungen und Bilder: CC BY 4.0, soweit in der Übersicht der Fremdbestandteile nichts anderes angegeben ist.
Die Wortmarke Curricu:lr und das Logo sind von der Lizenz ausgenommen.
Fremde Bestandteile stehen in [THIRD_PARTY.md](THIRD_PARTY.md).

---
Teil der Curricu:lr-Familie
