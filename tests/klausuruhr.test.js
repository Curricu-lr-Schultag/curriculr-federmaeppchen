const { createHash } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const assert = require('node:assert/strict');
const test = require('node:test');

const html = readFileSync(join(__dirname, '../site/klausuruhr.html'), 'utf8');
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(([, code]) => code);

test('Klausuruhr: CSP erlaubt genau die beiden eingebetteten Skripte', () => {
  assert.equal(scripts.length, 2);
  const hashes = scripts.map((code) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`);
  assert.ok(html.includes(`script-src ${hashes.join(' ')};`));
});

test('Klausuruhr: Rückweg bleibt im Bereitstellungsverzeichnis', () => {
  const match = scripts[1].match(/location\.protocol === 'file:'\s+\? ''\s+: `<a href="([^"]+)"/);
  assert.ok(match);
  const nested = new URL('https://example.test/team/apps/pruefung/klausuruhr.html');
  assert.equal(new URL(match[1], nested).pathname, '/team/apps/pruefung/');
});

function clockTest(code) {
  runInNewContext(scripts[0] + code, { assert });
}

test('Klausuruhr: Engine-Prüfungen', () => {
  clockTest(`
    const results = runSelfTests();
    assert.ok(results.length > 10);
    for (const result of results) assert.equal(typeof result, "string");
  `);
});

test('Klausuruhr: Neuladen erhält Uhrzeiten und Pausen, gefilterte Vorlagen enthalten keine individuellen Zugaben', () => {
  clockTest(`
    const room = defaultRoom();
    room.roomTitle = 'PRIVATE_ROOM';
    room.globalNotice = 'PRIVATE_NOTICE';
    const track = room.tracks[0];
    track.title = 'PRIVATE_COURSE';
    track.allowedAids.push('PRIVATE_AID');
    track.phase1 = { name: 'PRIVATE_PHASE', durationMinutes: 10, mode: 'hard_collect', autoTransition: false };
    track.ntaList.push({ label: 'Gruppe B', type: 'minutes', value: 15, applyToPhase1: false });
    const base = 1800000000000;
    const minute = 60000;
    let active = ExamEngine.step(track, base, 'start', base);
    active = ExamEngine.step(active, base + 2 * minute, 'ntaPause', 0);
    active = ExamEngine.step(active, base + 4 * minute, 'pause');
    active.runtime.auditLog.push({ text: 'PRIVATE_LOG' });
    active.runtime.absences = [{ seat: 874, leftAtMs: base }];
    room.tracks[0] = active;
    const json = JSON.stringify(clockSnapshot(room));
    assert.doesNotMatch(json, /PRIVATE_|"seat"|"auditLog"|"absences"|"earlyHandIns"|Gruppe B|mediationLogged|afterLogged|finishedNtaIndices/);
    const template = JSON.stringify(timeConfig(room));
    assert.doesNotMatch(template, /PRIVATE_|"value":15|Gruppe B/);
    const restored = loadClock(JSON.parse(json), room);
    assert.equal(restored.tracks[0].runtime.auditLog.length, 0);
    const now = base + 8 * minute;
    for (const key of ['remaining', 'phaseRemaining', 'deadline', 'end']) {
      assert.equal(ExamEngine.view(active, now)[key], ExamEngine.view(restored.tracks[0], now)[key], key);
    }
    const before = ExamEngine.step(active, now, 'resume');
    const after = ExamEngine.step(restored.tracks[0], now, 'resume');
    const collectingAt = base + 20 * minute;
    const resumed = ExamEngine.step(after, collectingAt);
    assert.equal(resumed.runtime.status, 'collecting');
    assert.equal(ExamEngine.view(resumed, collectingAt).nta[0].end,
      ExamEngine.view(ExamEngine.step(before, collectingAt), collectingAt).nta[0].end);
    restored.tracks[0] = resumed;
    const collecting = loadClock(JSON.parse(JSON.stringify(clockSnapshot(restored))), room).tracks[0];
    const released = ExamEngine.step(collecting, collectingAt + minute, 'release');
    assert.equal(released.runtime.status, 'phase2');
    assert.equal(released.runtime.phase2StartedAtMs, collectingAt + minute);
  `);
});

test('Klausuruhr: vergangene Zeitgrenzen werden beim Neuladen aus dem Zeitstand ermittelt', () => {
  clockTest(`
    const room = defaultRoom();
    const track = room.tracks[0];
    const start = 1800000000000;
    const min = 60000;
    track.phase1 = { name: 'Teil 1', durationMinutes: 10, mode: 'hard_collect', autoTransition: true };
    track.mediationMinutes = 10;
    track.afterMinutes = 5;
    track.ntaList.push({ label: 'Gruppe B', type: 'minutes', value: 15, applyToPhase1: false });
    room.tracks[0] = ExamEngine.step(ExamEngine.step(track, start, 'start', start), start + 12 * min);
    const snapshot = () => JSON.parse(JSON.stringify(clockSnapshot(room)));
    const resumed = loadClock(snapshot(), room, start + 22 * min).tracks[0];
    assert.equal(resumed.runtime.mediationLogged, true);
    assert.equal(resumed.runtime.afterLogged, false);
    room.tracks[0] = ExamEngine.step(resumed, start + 66 * min);
    const finished = loadClock(snapshot(), room, start + 81 * min).tracks[0];
    assert.equal(finished.runtime.status, 'finished');
    assert.equal(finished.runtime.finishedNtaIndices[0], 0);
    assert.equal(ExamEngine.step(finished, start + 81 * min).runtime.auditLog.length, 0);
  `);
});

test('Klausuruhr: historische Vorlagen-IDs bleiben zugeordnet', () => {
  clockTest(`
    assert.ok(unverified(presets[4]));
    assert.ok(unverified(presets[15]));
    assert.equal(neutralPresetId, 25);
    assert.equal(presets[26].title, 'EF · Klausur');
    const room = defaultRoom();
    room.tracks[0] = trackFrom(15, 1);
    const loaded = parseConfig(JSON.stringify(timeConfig(room)));
    assert.equal(loaded.tracks[0].presetId, 15);
  `);
});

function storageFixture(data = {}, blocked = false) {
  const values = new Map(Object.entries(data));
  return {
    values,
    getItem(key) {
      if (blocked) throw Error('Speicher gesperrt');
      return values.get(key) ?? null;
    },
    setItem(key, value) {
      if (blocked) throw Error('Speicher gesperrt');
      values.set(key, value);
    },
    removeItem(key) {
      if (blocked) throw Error('Speicher gesperrt');
      values.delete(key);
    },
  };
}

function storageApp(localStorage, sessionStorage) {
  let confirmed = false;
  const legacy = { hidden: true, querySelector: () => ({}) };
  const privacy = {};
  const elements = { legacy, privacy };
  const subsystem = scripts[1].slice(0, scripts[1].indexOf('      async function keepAwake'));
  const app = runInNewContext(scripts[0] + subsystem + `
    let welcome = !restored;
    function render() {}
    ({
      legacyAction,
      start(now) {
        welcome = false;
        room.tracks[0] = ExamEngine.step(room.tracks[0], now, 'start', now);
        save();
      },
      reset() {
        resetRoom(room);
        save();
      },
      room,
    });
  `, {
    window: {},
    document: { getElementById: (id) => elements[id] },
    matchMedia: () => ({ matches: false }),
    alert: () => {},
    confirm: () => confirmed,
    localStorage,
    sessionStorage,
  });
  return { ...app, legacy, privacy, confirmRemoval: () => { confirmed = true; } };
}

test('Klausuruhr: Altdaten bleiben bis zur bestätigten Löschung erhalten', () => {
  const previous = 'curriculr.klausuruhr.v1';
  const legacyData = JSON.stringify({ theme: 'dark', seconds: 'always', warningThresholdMinutes: 5, globalNotice: 'PRIVAT' });
  const persistent = storageFixture({ [previous]: legacyData, [previous + '.templates']: 'beschädigt' });
  const session = storageFixture();
  let app = storageApp(persistent, session);
  assert.equal(app.legacy.hidden, false);
  assert.equal(app.room.theme, 'light');
  app.legacyAction('legacyLater');
  assert.equal(app.legacy.hidden, true);
  assert.equal(persistent.values.size, 2);
  app = storageApp(persistent, session);
  assert.equal(app.legacy.hidden, false);
  app.legacyAction('legacyImport');
  assert.equal(app.room.theme, 'dark');
  assert.equal(persistent.getItem(previous), legacyData);
  assert.equal(persistent.getItem('curriculr.klausuruhr.v2.preferences'),
    '{"theme":"dark","seconds":"always","warningThresholdMinutes":5}');
  app.legacyAction('legacyRemove');
  assert.equal(persistent.values.size, 3);
  app.confirmRemoval();
  app.legacyAction('legacyRemove');
  assert.equal(persistent.values.size, 1);
  assert.equal(app.legacy.hidden, true);
});

test('Klausuruhr: Sitzung lässt sich zurücksetzen und bei gesperrtem Speicher starten', () => {
  const local = storageFixture();
  const session = storageFixture();
  const now = 1800000000000;
  let app = storageApp(local, session);
  app.start(now);
  assert.equal(session.values.size, 1);
  app = storageApp(local, session);
  assert.equal(app.room.tracks[0].runtime.startedAtMs, now);
  app.room.roomTitle = 'PRIVAT';
  app.room.globalNotice = 'PRIVAT';
  app.room.tracks[0].title = 'PRIVAT';
  app.room.tracks[0].allowedAids.push('PRIVAT');
  app.reset();
  assert.equal(session.values.size, 0);
  assert.doesNotMatch(JSON.stringify(app.room), /PRIVAT/);
  assert.equal(storageApp(local, session).room.tracks[0].runtime.status, 'idle');
  app = storageApp(storageFixture({}, true), storageFixture({}, true));
  app.start(now);
  assert.equal(app.room.tracks[0].runtime.status, 'phase2');
  assert.match(app.privacy.textContent, /Sitzungsspeicher nicht verfügbar/);
});
