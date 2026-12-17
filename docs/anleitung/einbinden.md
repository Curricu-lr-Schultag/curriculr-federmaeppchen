# Federmäppchen in IServ einbinden

## Sie brauchen
- Die Adresse der veröffentlichten Seite.
- Administrationsrechte in IServ oder die/den Digitalisierungsbeauftragte/n.

## Schritte
1. In der IServ-Verwaltung einen Navigationslink anlegen. (Der genaue Menüpunkt ist ungeprüft.)
2. Als Namen **Federmäppchen** eintragen.
3. Die Adresse der Seite eintragen.
4. Die Gruppe der Lehrkräfte auswählen.

## So prüfen Sie, ob es funktioniert
1. Mit einem Lehrkraft-Konto anmelden.
2. **Federmäppchen** öffnen und jede Kachel anwählen.
3. In jedem Werkzeug einmal kopieren und die Druckvorschau öffnen.

## Häufige Probleme
- **Kopieren oder Drucken reagiert nicht:** Den Link so einstellen, dass er in einem neuen Tab öffnet.

## Verzeichnisstruktur für GitHub Pages und Schulserver

Die Adresse des Federmäppchens muss mit einem Schrägstrich enden. Bei GitHub Pages liegen Portal und drei separat bereitgestellte Werkzeuge als Projektseiten nebeneinander. Auf einem Schulserver können alle vier Verzeichnisse auch unter einem gemeinsamen Unterpfad liegen, etwa `/schule/werkzeuge/`. Laden Sie die Inhalte von `site/` in das Verzeichnis des Federmäppchens.

| Kachel | Ziel relativ zur Übersicht | Bereitstellung |
|---|---|---|
| Promptgenerator | `../curriculr-promptgenerator/` | Nachbarverzeichnis |
| Sitzplanrechner | `sitzplan.html` | Im Verzeichnis des Federmäppchens |
| Rubriken | `../curriculr-rubriken/` | Nachbarverzeichnis |
| Notenschlüssel | `../curriculr-notenschluessel/` | Nachbarverzeichnis |
| Klausuruhr | `klausuruhr.html` | Im Verzeichnis des Federmäppchens |

Prüfen Sie unter der tatsächlichen Bereitstellungsadresse, dass jede Kachel das erwartete Werkzeug öffnet. **Übersicht** in Klausuruhr und Sitzplanrechner führt im Portalbetrieb zurück zum Verzeichnis des Federmäppchens. Bei einer separat geöffneten lokalen Datei wird dieser Rückweg ausgeblendet.

Für direkte Kapitelsprünge im Video sollte der Webserver HTTP-Range-Anfragen für die MP4-Datei unterstützen. Liefern Sie die beiden WebVTT-Dateien mit dem Medientyp `text/vtt` aus.
