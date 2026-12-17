# Curricu:lr Federmäppchen – Produktbeschreibung

## Steckbrief
| | |
|---|---|
| Zweck | Eine Adresse, über die Lehrkräfte alle Werkzeuge öffnen |
| Zielgruppe | Kollegium, iPad oder Laptop, zwischen zwei Stunden |
| Datenklasse | 0 für die Übersicht. Für die Werkzeuge hängt die Einordnung von den verarbeiteten Daten ab, etwa Stufe 2 für zuordenbare Klassendaten im Sitzplanrechner. |
| Dichte | Planungsansicht |
| Technik | statische Seite (HTML, CSS, JavaScript) |
| Läuft auf | GitHub Pages oder Schulserver, verlinkt in IServ |
| Status | Erprobung (< 1.0); Name ist Arbeitstitel |

## Erfolg sieht so aus
- Im IServ steht ein Eintrag statt eines Eintrags je Werkzeug.
- Vom Öffnen bis zum Werkzeug braucht es einen Klick.

## Nicht-Ziele
- Keine Anmeldung, keine Rechte, keine Verwaltung der Kacheln in der Oberfläche.
- Kein eigener Server.

## Abweichungen vom Guide (mit Begründung)
| Regel | Stand | Begründung |
|---|---|---|
| Einführungstour | fehlt | Die Kacheln führen direkt zu den Werkzeugen |
| Druckfuß mit Datum | nur Version | Die Druckfassung übernimmt die Portalversion |
| Kontrastprüfung in der CI | fehlt | Familien-Farbvariablen und Sichtprüfung |
| Nach `main` nur per Pull Request | einmal übergangen | Die erste Fassung wurde direkt als `main` veröffentlicht, um keine persönlichen Kontodaten zu zeigen. Spätere Änderungen laufen über Pull Requests. |

## Einsatz und Daten

Die Übersicht öffnet die Werkzeuge und merkt sich bei manueller Umschaltung den Farbwunsch im Sitzungsspeicher des Tabs. Beim Abruf erhält der Webhost technische Verbindungsdaten. Werkzeuge unter demselben Origin nutzen den gemeinsamen Browser-Speicherbereich mit eigenen Schlüsseln.

- Promptgenerator und Rubriken für Übungsdaten oder neutrale Angaben verwenden. Prompts fachlich prüfen und keine personenbezogenen Angaben an KI-Dienste senden.
- Der Sitzplanrechner beginnt mit Nummern. Stufe 2 erfordert Bestätigung. Namen bleiben im Arbeitsspeicher und können in ausdrücklich erstellten Projektdateien und Ausdrucken enthalten sein.
- Der Notenschlüssel hält Notenspiegelwerte im Arbeitsspeicher. Ein gewählter Export erstellt eine lokale Datei.
- Die Klausuruhr stellt nach Neuladen Zeitdaten aus dem Sitzungsspeicher wieder her. Frei- und Protokolltexte sowie Aufsichts- und Platzbezüge bleiben im Arbeitsspeicher. Anzeigeeinstellungen und neutrale Zeitvorlagen können im Browserspeicher verbleiben.

Die [Datenschutzhinweise](DATENSCHUTZ.md) beschreiben die Datenflüsse und offenen Betreiberangaben. Informationen für die schulische Abstimmung stehen in der [Handreichung für Schulleitungen](docs/anleitung/schulleitung.md).
