# Curricu:lr Federmäppchen

Übersichtsseite mit Kacheln für die Werkzeuge der Familie. Statische Seite aus HTML und CSS ohne Build. Ein kurzes Skript aktiviert das Erklärvideo erst nach dem Klick.
Zweck und Abweichungen: `PRODUCT.md`. Familien-Regeln: `.claude/rules/curriculr/`.

## Befehle
`npm test` · Vorschau: `python3 -m http.server --directory site`

## Zu beachten
- Die Version steht in `package.json`; `scripts/bump-version.mjs` setzt sie in die HTML-Seiten.
- `site/design/` sind Familien-Dateien, hier nicht ändern.
- Der Name „Federmäppchen“ ist ein Arbeitstitel.
- Keine Anmeldung, keine Daten: Das würde die Datenklasse erhöhen.
