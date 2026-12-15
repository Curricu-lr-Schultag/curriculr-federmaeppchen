# Curricu:lr Federmäppchen – Produktbeschreibung

## Steckbrief
| | |
|---|---|
| Zweck | Eine Adresse, über die Lehrkräfte alle Werkzeuge öffnen |
| Zielgruppe | Kollegium, iPad oder Laptop, zwischen zwei Stunden |
| Datenklasse | 0 |
| Dichte | Planungsansicht |
| Technik | statische Seite (HTML, CSS) |
| Läuft auf | GitHub Pages, eingebunden in IServ |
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
| Schalter für helles/dunkles Design | fehlt | folgt der Geräteeinstellung; kein JavaScript nötig |
| Einführungstour | fehlt | zwei Kacheln erklären sich selbst |
| Druckfuß mit Datum | nur Version | Seiten ohne JavaScript |
| Kontrastprüfung in der CI | fehlt | nur Familien-Farben, dort geprüft |
| Nach `main` nur per Pull Request | einmal übergangen | Die erste Fassung wurde direkt als `main` veröffentlicht, um keine persönlichen Kontodaten zu zeigen. Spätere Änderungen laufen über Pull Requests. |
