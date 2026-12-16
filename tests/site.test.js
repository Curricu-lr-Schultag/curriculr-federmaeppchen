// Guards the static pages: broken links, foreign resources, version drift.
const { test } = require('node:test');
const assert = require('node:assert');
const { readFileSync, readdirSync, existsSync } = require('node:fs');
const { join } = require('node:path');

const site = join(__dirname, '..', 'site');
const { version } = require('../package.json');
const TOOLS = ['../curriculr-rubriken/', '../curriculr-promptgenerator/', '../curriculr-notenschluessel/', 'klausuruhr.html'];

for (const name of readdirSync(site).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(join(site, name), 'utf8');
  if (name === 'klausuruhr.html') {
    test('Klausuruhr ist vollständig und verweist zur Übersicht', () => {
      assert.match(html, /Curricu:lr Klausuruhr/);
      assert.match(html, /window.__runSelfTests/);
      assert.match(html, /\.\.\/curriculr-federmaeppchen\//);
    });
    continue;
  }

  test(`${name}: Grundgerüst`, () => {
    assert.match(html, /<html lang="de">/);
    assert.match(html, /<meta charset="utf-8">/);
    assert.match(html, /curriculr-print\.css" media="print"/);
    assert.match(html, new RegExp(`Version ${version.replaceAll('.', '\\.')} `));
  });

  test(`${name}: Verweise funktionieren und laden nichts von außen`, () => {
    for (const [, ref] of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
      if (ref.startsWith('#') || ref === './' || TOOLS.includes(ref)) continue;
      assert.ok(!/^[a-z]+:|^\/\//i.test(ref), `externe Adresse: ${ref}`);
      assert.ok(existsSync(join(site, ref)), `Datei fehlt: ${ref}`);
    }
  });
}

test('index.html: je eine Kachel pro Werkzeug', () => {
  const html = readFileSync(join(site, 'index.html'), 'utf8');
  for (const tool of TOOLS) assert.equal(html.split(`href="${tool}"`).length - 1, 1, tool);
});
