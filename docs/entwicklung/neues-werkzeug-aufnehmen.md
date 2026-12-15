# Checkliste: Neues Werkzeug aufnehmen

Ein neues Curricu:lr-Werkzeug erscheint für das Kollegium als Kachel im Federmäppchen. Diese Liste führt von der Idee bis zur Kachel. Rechnen Sie mit etwa einer Stunde.

## Sie brauchen
- Das fertige Werkzeug als Ordner auf Ihrem Rechner. Es muss ohne Server im Browser laufen.
- Einen Namen nach dem Muster „Curricu:lr <Substantiv>“. Das Projekt heißt dann `curriculr-<name>`, klein geschrieben, ohne Umlaute.
- Das Programm `gh`, angemeldet mit Ihrem Konto. Prüfen mit `gh auth status`.
- Schreibrechte in der GitHub-Organisation `Curricu-lr-Schultag`.
- Ein Vorschaubild und einen Kurztext (ein Satz, unter 20 Wörtern, ohne Werbewörter).

## 0. Passt das Werkzeug?
- [ ] Datenklasse 0: keine personenbezogenen Daten. Bei Klasse 1 oder höher stoppen und klären, denn die Seiten sind öffentlich.
- [ ] Läuft ohne Server und ohne Anmeldung. Sonst gilt der Sonderfall am Ende.
- [ ] Der Name ist nicht bereits als Marke vergeben. Suchen im Markenregister des Deutschen Patent- und Markenamts.

## 1. Projekt lokal anlegen
- [ ] Ordner `curriculr-<name>` neben den anderen Projekten anlegen und hineinwechseln.
- [ ] Git einrichten. Der Befehl legt das Projekt mit dem Zweig `main` an:
  ```bash
  git init -b main
  ```
- [ ] Neutralen Autor setzen, bevor Sie den ersten Speicherstand machen. Zuerst den Namen:
  ```bash
  git config user.name "Curricu:lr"
  ```
- [ ] Dann die Adresse:
  ```bash
  git config user.email "noreply@curriculr.invalid"
  ```
- [ ] Gerüst kopieren. Aus dem Promptgenerator (ohne Build) oder aus Rubriken (mit Build). Dieser Befehl kopiert nur Rahmendateien, nicht den Inhalt des Werkzeugs. Das setzt voraus, dass beide Projekte im selben Oberordner liegen. Ersetzen Sie `NAME`:
  ```bash
  cd ../curriculr-promptgenerator && rsync -aR LICENSE .editorconfig .gitignore .claude .github scripts docs/entwicklung site/design site/fonts site/logo CLAUDE.md PRODUCT.md README.md CHANGELOG.md SECURITY.md DATENSCHUTZ.md THIRD_PARTY.md package.json ../curriculr-NAME/
  ```
- [ ] Texte anpassen: `package.json` (Name, Beschreibung, Version `0.1.0`), `README.md`, `PRODUCT.md` (Steckbrief, Datenklasse), `CLAUDE.md`, `DATENSCHUTZ.md`. Im `CHANGELOG.md` den Abschnitt `[Unreleased]` leeren.
- [ ] Reste des alten Projekts suchen. Der Befehl listet jede Stelle, die noch den alten Namen trägt:
  ```bash
  grep -rn -i "promptgenerator" . --exclude-dir=.git
  ```
- [ ] Die Rückkehr-Schaltfläche **Übersicht** einbauen. Sie zeigt auf `../curriculr-federmaeppchen/` und erscheint nur bei einer Internetadresse (`location.protocol.startsWith('http')`). Vorbild: der Promptgenerator.
- [ ] Die Fußzeile prüfen: „Teil der Curricu:lr-Familie · Version X.Y.Z · Datenschutz · Hilfe“.
- [ ] Hilfe, Datenschutz und `docs/anleitung/kurzanleitung.md` schreiben.
- [ ] `npm test` ist grün.
- [ ] Nach persönlichen Angaben suchen: Ihrem Namen, Ihrem Kontonamen und dem Namen Ihrer Schule. Das Ergebnis muss leer sein. Ersetzen Sie die Platzhalter:
  ```bash
  git grep -n -I -i -E "NAME1|NAME2|SCHULE"
  ```

## 2. Auf GitHub anlegen und veröffentlichen
- [ ] Erst alles speichern und `git log` ansehen: Der Autor muss „Curricu:lr“ heißen.
- [ ] Das öffentliche Projekt anlegen. Ohne `--add-readme` und ohne `--license`, sonst entsteht ein Speicherstand unter Ihrem Konto:
  ```bash
  gh repo create Curricu-lr-Schultag/curriculr-NAME --public
  ```
- [ ] Mit dem Ordner verbinden:
  ```bash
  git remote add origin https://github.com/Curricu-lr-Schultag/curriculr-NAME.git
  ```
- [ ] Die erste Fassung hochladen. Sie kommt einmalig direkt als `main`, weil ein Pull Request Ihr Konto zeigen würde. Vermerken Sie das in `PRODUCT.md` unter „Abweichungen“ wie in den anderen Projekten:
  ```bash
  git push -u origin main
  ```
- [ ] GitHub Pages einschalten:
  ```bash
  gh api -X POST repos/Curricu-lr-Schultag/curriculr-NAME/pages -f build_type=workflow
  ```
- [ ] Die Veröffentlichung anstoßen. Der erste Lauf ist ohne eingeschaltetes Pages fehlgeschlagen:
  ```bash
  gh workflow run pages.yml -R Curricu-lr-Schultag/curriculr-NAME
  ```
- [ ] Den Meldeweg für Sicherheitslücken einschalten:
  ```bash
  gh api -X PUT repos/Curricu-lr-Schultag/curriculr-NAME/private-vulnerability-reporting
  ```
- [ ] Den Ablauf ansehen. Er soll nach ein bis zwei Minuten „success“ zeigen:
  ```bash
  gh run list -R Curricu-lr-Schultag/curriculr-NAME --limit 3
  ```
- [ ] Die Adresse `https://curricu-lr-schultag.github.io/curriculr-NAME/` im Browser öffnen.

## 3. Kachel im Federmäppchen ergänzen
- [ ] Im Ordner `curriculr-federmaeppchen` einen neuen Zweig anlegen:
  ```bash
  git checkout -b feat/kachel-NAME
  ```
- [ ] Vorschaubild erzeugen: 1200 × 750 Pixel (16:10), ohne Text im Bild, im Stil der vorhandenen Bilder.
- [ ] Als JPEG unter 100 KB in `site/img/NAME.jpg` ablegen.
- [ ] In `site/index.html` eine vorhandene Kachel (`<li class="tile cl-keep">`) kopieren.
- [ ] Darin ändern: Adresse `../curriculr-NAME/`, Bild, Titel, Text und Symbol. Symbole: Lucide, 24 Pixel, Strich 1,75.
- [ ] In `tests/site.test.js` die Adresse `'../curriculr-NAME/'` in die Liste `TOOLS` eintragen.
- [ ] In `README.md` die Nachbarn der Kacheln ergänzen.
- [ ] Texte mit „zwei Kacheln“ anpassen (README, `PRODUCT.md`).
- [ ] In `CHANGELOG.md` unter `[Unreleased]` → **Neu** eintragen: „Kachel für Curricu:lr <Name>.“
- [ ] `npm test` ist grün.
- [ ] Seite lokal ansehen: hell, dunkel und in Handybreite (375 Pixel). Die Kachel führt lokal ins Leere, weil das Werkzeug nicht daneben liegt.
- [ ] Das Übersichtsbild `docs/anleitung/bilder/uebersicht.png` aktualisieren.
- [ ] Speichern, hochladen und den Pull Request anlegen:
  ```bash
  git push -u origin feat/kachel-NAME
  ```
- [ ] Auf github.com den Pull Request öffnen, grüne Häkchen abwarten und **Merge pull request** wählen.
- [ ] Eine Nebenversion vorbereiten, sobald Sie veröffentlichen wollen: Neue Kachel heißt neue Funktion. Dazu gilt die [Release-Checkliste](release-checkliste.md). Tag und Release nur auf Ihre ausdrückliche Anweisung.

## So prüfen Sie, ob es funktioniert
1. Öffnen Sie `https://curricu-lr-schultag.github.io/curriculr-federmaeppchen/`. Die neue Kachel ist da.
2. Klicken Sie die Kachel an. Das Werkzeug öffnet sich.
3. Klicken Sie im Werkzeug auf **Übersicht**. Sie landen wieder auf der Startseite.
4. Öffnen Sie die Entwicklerwerkzeuge des Browsers (`F12`). Die Konsole zeigt keine Fehler.
5. Öffnen Sie auf GitHub die Liste der Speicherstände. Als Autor steht „Curricu:lr“.
6. Prüfen Sie Kopieren und Drucken in IServ, falls das Werkzeug beides hat.

## Häufige Probleme
- **Die Kachel führt zu einer Fehlerseite (404).** Der Ablauf „Pages“ ist noch nicht fertig, oder GitHub Pages ist nicht eingeschaltet. Warten Sie zwei Minuten, dann wiederholen Sie die Befehle zu Pages.
- **Der erste Pages-Ablauf ist rot.** Er lief, bevor Pages eingeschaltet war. Starten Sie ihn erneut mit `gh workflow run`.
- **Ein Test meldet „externe Adresse“.** Die Kachel nutzt eine Adresse mit `https://`. Das ist nur im Sonderfall erlaubt.
- **Ein Test meldet „Datei fehlt“.** Der Bildname in der Kachel stimmt nicht mit der Datei in `site/img/` überein.
- **Der Autor ist Ihr persönlicher Name.** Die Einstellung aus Abschnitt 1 fehlte. Hochgeladene Stände nicht allein ändern, sondern erst klären, wie sie bereinigt werden.

## Sonderfall: Werkzeug mit Server
Läuft ein Werkzeug auf einem Server (zum Beispiel mit Docker), liegt es nicht neben den anderen. Die Kachel braucht dann eine andere Adresse. Das verlangt Änderungen an `tests/site.test.js` und `DATENSCHUTZ.md`. Klären Sie vorher die Datenklasse und die Content Security Policy. Nicht ohne Rücksprache umsetzen.
