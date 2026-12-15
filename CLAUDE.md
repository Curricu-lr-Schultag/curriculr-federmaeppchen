# Curricu:lr Federmäppchen

Übersichtsseite mit Kacheln für die Werkzeuge der Familie. Reines HTML und CSS, kein Build, kein JavaScript.
Zweck und Abweichungen: `PRODUCT.md`. Familien-Regeln: `.claude/rules/curriculr/`.

## Befehle
`npm test` · Vorschau: `python3 -m http.server --directory site`

## Zu beachten
- Die Version steht in `package.json`; `scripts/bump-version.mjs` setzt sie in die HTML-Seiten.
- `site/design/` sind Familien-Dateien, hier nicht ändern.
- Der Name „Federmäppchen“ ist ein Arbeitstitel.
- Keine Anmeldung, keine Daten: Das würde die Datenklasse erhöhen.
