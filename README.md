# Curricu:lr Federmäppchen

Eine Übersichtsseite mit Kacheln, über die Lehrkräfte die Werkzeuge der Curricu:lr-Familie öffnen.

![Lizenz](https://img.shields.io/badge/Lizenz-MPL--2.0-blue)

![Übersichtsseite der Werkzeuge](docs/anleitung/bilder/uebersicht.png)

## Funktionen
- Eine Adresse für alle Werkzeuge
- Helles und dunkles Erscheinungsbild nach Geräteeinstellung mit manuellem Umschalter
- Dezente Bewegung, abschaltbar über „Bewegung reduzieren“ im Gerät
- Keine Anmeldung, kein Tracking, keine externen Dienste

## Für wen?
Kollegien, die die Werkzeuge über IServ oder die Schulhomepage erreichen möchten.

## Installation
Die Seite wird über GitHub Pages ausgeliefert. Anschließend verlinkt die Schule die Adresse in IServ.
Die Klausuruhr aus dem Release v0.2.0 und der Sitzplanrechner werden als eigenständige Dateien mitgeliefert (`klausuruhr.html` und `sitzplan.html`). Die anderen Kacheln öffnen `../curriculr-rubriken/`, `../curriculr-promptgenerator/` und `../curriculr-notenschluessel/`.

## Datenschutz
Die Übersicht gehört zur Datenklasse 0. Der Sitzplanrechner kann bei zuordenbaren Klassendaten in Datenklasse 2 fallen. Einzelheiten stehen in [DATENSCHUTZ.md](DATENSCHUTZ.md).

## Hilfe
[Kurzanleitung](docs/anleitung/kurzanleitung.md). Sicherheitslücken bitte wie in [SECURITY.md](SECURITY.md) beschrieben melden.

## Entwicklung
Keine Zusatzprogramme nötig. `npm test` prüft Verweise und Version. Alles Veröffentlichte liegt in `site/`.

Ein neues Werkzeug: in `site/index.html` eine Kachel kopieren, Vorschaubild in `site/img/` ablegen, Adresse in `tests/site.test.js` ergänzen.

## Lizenz
Quellcode: [Mozilla Public License 2.0](LICENSE). Anleitungen und Bilder: CC BY 4.0, soweit in der Übersicht der Fremdbestandteile nichts anderes angegeben ist.
Die Wortmarke Curricu:lr und das Logo sind von der Lizenz ausgenommen.
Fremde Bestandteile stehen in [THIRD_PARTY.md](THIRD_PARTY.md).

---
Teil der Curricu:lr-Familie
