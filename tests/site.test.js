// Guards the static pages: broken links, foreign resources, version drift.
const { test } = require('node:test');
const assert = require('node:assert');
const { createHash } = require('node:crypto');
const { runInNewContext } = require('node:vm');
const { readFileSync, readdirSync, existsSync } = require('node:fs');
const { join } = require('node:path');

const site = join(__dirname, '..', 'site');
const { version } = require('../package.json');
const TOOLS = ['../curriculr-rubriken/', '../curriculr-promptgenerator/', '../curriculr-notenschluessel/', 'klausuruhr.html', 'sitzplan.html'];

for (const name of readdirSync(site).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(join(site, name), 'utf8');
  if (name === 'klausuruhr.html') {
    test('Klausuruhr ist vollständig und verweist zur Übersicht', () => {
      assert.match(html, /Curricu:lr Klausuruhr/);
      assert.match(html, /window.__runSelfTests/);
      assert.match(html, /href="\.\/"[^>]*title="Zurück zur Übersicht"/);
    });
    continue;
  }

  if (name === 'sitzplan.html') continue;

  test(`${name}: Grundgerüst`, () => {
    assert.match(html, /<html lang="de">/);
    assert.match(html, /href="#inhalt"/);
    assert.match(html, /<main id="inhalt"/);
    assert.match(html, /logo\/curriculr-icon\.svg/);
    assert.match(html, /src="theme\.js"/);
    assert.match(html, /<meta charset="utf-8">/);
    assert.match(html, /curriculr-print\.css" media="print"/);
    assert.match(html, new RegExp(`Version ${version.replaceAll('.', '\\.')} `));
  });

  test(`${name}: Verweise funktionieren und laden nichts von außen`, () => {
    for (const [, ref] of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
      if (ref.startsWith('#') || ref === './' || (ref.startsWith('../') && TOOLS.includes(ref))) continue;
      assert.ok(!/^[a-z]+:|^\/\//i.test(ref), `externe Adresse: ${ref}`);
      assert.ok(existsSync(join(site, ref.split(/[?#]/, 1)[0])), `Datei fehlt: ${ref}`);
    }
  });
}

test('index.html: je eine Kachel pro Werkzeug', () => {
  const html = readFileSync(join(site, 'index.html'), 'utf8');
  for (const tool of TOOLS) assert.equal(html.split(`href="${tool}"`).length - 1, 1, tool);
});

test('Sitzplanrechner: Kachel und eigenständige Offline-Datei', () => {
  const overview = readFileSync(join(site, 'index.html'), 'utf8');
  assert.match(overview, /<a href="sitzplan\.html">\s*<img[^>]*src="img\/sitzplan\.jpg"[^>]*width="1600" height="900"/);

  assert.match(overview, /class="tile__note">[^<]*Klarnamen erst nach Bestätigung/);
  assert.match(readFileSync(join(site, 'hilfe.html'), 'utf8'), /Klarnamen sind nach Bestätigung in Stufe 2 möglich/);
  for (const name of ['Klausuruhr', 'Sitzplanrechner']) {
    assert.match(overview, new RegExp(`tile__title">${name} <span class="cl-chip tile__beta">Beta</span>`), name);
  }

  const html = readFileSync(join(site, 'sitzplan.html'), 'utf8');
  assert.match(html, /<title>[^<]*Sitzplanrechner/);
  assert.match(html, /connect-src 'none'/);
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 1);
  const [[tag, attributes, code]] = scripts;
  assert.doesNotMatch(attributes, /\bsrc=/);
  const hash = createHash('sha256').update(code).digest('base64');
  assert.ok(html.includes(`script-src 'sha256-${hash}'`), 'Hash des eingebetteten Skripts');
  const markup = html.replace(tag, '');
  assert.doesNotMatch(markup, /<link[^>]*rel=["'](?:stylesheet|preload|modulepreload)["']/i);
  assert.doesNotMatch(markup, /(?:src|href)=["'](?:https?:)?\/\//i);
  assert.match(code, /href:["']\.\/["']/);
});

test('index.html: Erklärvideo lädt ausdrücklich erst nach dem Klick', () => {
  const html = readFileSync(join(site, 'index.html'), 'utf8');
  const [video] = html.match(/<video\b[^>]*>[\s\S]*?<\/video>/);
  assert.match(video, /preload="none"/);
  assert.doesNotMatch(video, /\b(?:src|poster)\s*=|<source\b|<track\b/);
  assert.match(html, /<summary class="tutorial__summary">[\s\S]*Video und Sprecherstimme sind KI-generiert\.[\s\S]*?<\/summary>/);

  const [, script] = html.match(/<script>([\s\S]*?)<\/script>/);
  const hash = createHash('sha256').update(script).digest('base64');
  assert.ok(html.includes(`script-src 'sha256-${hash}'`));
  const [, cueData] = html.match(/<template id="tutorial-subtitles">([\s\S]*?)<\/template>/);
  const cues = JSON.parse(cueData);
  assert.ok(cues.some(([, , text]) => text.includes('Sitzplanrechner')));
  const [, sitzplanStart] = html.match(/<option value="([\d.]+)">Sitzplanrechner<\/option>/);
  const chapter = { value: '', addEventListener(event, callback) { this[event] = callback; } };
  const navigation = { hidden: true };
  let requests = 0;
  let starts = 0;
  let pauses = 0;
  const play = {
    href: 'media/federmaeppchen-erklaert.mp4?v=sitzplan',
    addEventListener(event, callback) { this[event] = callback; },
    focus() {},
  };
  const player = {
    hidden: true,
    textTracks: [],
    addTextTrack(kind, label, language) {
      const track = { kind, label, language, cues: [], addCue(cue) { this.cues.push(cue); } };
      this.textTracks.push(track);
      return track;
    },
    set src(value) { assert.equal(value, play.href); requests++; },
    addEventListener(event, callback) { this[event] = callback; },
    play() { starts++; return Promise.resolve(); },
    focus() {},
    pause() { pauses++; },
  };
  const error = { hidden: true };
  const tutorial = {
    open: false,
    querySelector(selector) {
      return { '#tutorial-subtitles': { content: { textContent: cueData } }, '#tutorial-navigation': navigation, '#tutorial-chapter': chapter, '#tutorial-play': play, '#tutorial-player': player, '#tutorial-fehler': error }[selector];
    },
    addEventListener(event, callback) { this[event] = callback; },
  };
  class VTTCue {
    constructor(startTime, endTime, text) { Object.assign(this, { startTime, endTime, text }); }
  }
  runInNewContext(script, { document: { querySelector: () => tutorial }, VTTCue });
  tutorial.open = true;
  tutorial.toggle();
  assert.equal(requests, 0);
  assert.equal(player.textTracks.length, 0);
  assert.equal(navigation.hidden, true);
  play.click({ preventDefault() {} });
  assert.equal(requests, 1);
  assert.equal(starts, 1);
  assert.equal(player.hidden, false);
  player.loadedmetadata();
  player.loadedmetadata();
  assert.equal(navigation.hidden, false);
  assert.equal(player.textTracks.length, 1);
  assert.equal(player.textTracks[0].cues.length, cues.length);
  chapter.value = sitzplanStart;
  chapter.change();
  assert.equal(player.currentTime, Number(sitzplanStart));
  tutorial.open = false;
  tutorial.toggle();
  assert.equal(pauses, 1);
});

test('Alle Kopfzeilen haben dieselbe Aktionsleiste ohne Auswahlmenü', () => {
  for (const name of ['index', 'hilfe', 'datenschutz', 'klausuruhr', 'sitzplan']) {
    const html = readFileSync(join(site, name + '.html'), 'utf8');
    assert.match(html, /family-header/, name);
    assert.match(html, /family-actions/, name);
    if (name === 'sitzplan') continue; // Das React-Markup prüft scripts/check-headers.cjs.
    const header = html.match(/<header[\s\S]*?<\/header>/)[0];
    assert.doesNotMatch(header, /<select/);
    if (name !== 'klausuruhr') {
      assert.match(header, /<button[^>]+id="theme"[\s\S]*?<svg/);
      if (name !== 'index') assert.match(header, /href="\.\/"[^>]*><svg/);
      if (name !== 'hilfe') assert.match(header, /href="hilfe.html"[^>]*><svg/);
    }
  }
});
