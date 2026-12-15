# Federmäppchen – Plan und Entscheidungen (14.12.2026)

## Ziel
Lehrkräfte erreichen alle Curricu:lr-Werkzeuge über **eine** Adresse in IServ.

## Entscheidungen
- Jedes Werkzeug hat ein eigenes öffentliches Repository und eine eigene GitHub-Pages-Seite.
- Die Kacheln verweisen relativ (`../curriculr-<produkt>/`). Alle Seiten müssen unter derselben Adresse liegen.
- Die Kacheln öffnen das Werkzeug im selben Fenster. Der Rückweg heißt **Übersicht**.
- Kein Server, keine Anmeldung, keine Datenhaltung. „Backend“ bedeutet hier nur die Auslieferung über GitHub.
- Reines HTML und CSS ohne Build und ohne Fremdbibliotheken.
- Bewegung: Kacheln erscheinen nacheinander und heben sich beim Überfahren. Bei „Bewegung reduzieren“ entfällt das.

## Verworfen
| Weg | Grund |
|---|---|
| WordPress-Erweiterung auf der Schulhomepage | mehr Bau- und Pflegeaufwand |
| Ein Sammel-Repository nur mit fertigen Dateien | Kopieren bei jedem Update wird leicht vergessen |

## Offen
- Name „Federmäppchen“ ist ein Arbeitstitel.
- Verhalten eingebettet in IServ (Kopieren, Drucken, Herunterladen) ist ungeprüft.
- Weitere Kacheln für andere Werkzeuge der Familie.
