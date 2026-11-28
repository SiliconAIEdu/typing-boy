import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { CHINESE_UNITS, CARDS } from '../src/content.js';
import { PINYIN } from '../src/pinyin-data.js';
import { fresh, complete, encodeProgress, decodeProgress, weeklySummary } from '../src/engine.js';
import { KEY_LESSONS } from '../src/content.js';
import { handsMarkup } from '../src/fingering.js';

test('every Chinese text has one pinyin slot per character', () => {
  for (const u of CHINESE_UNITS)
    for (const text of [...u.words, ...u.sentences, ...u.stories.flatMap(s => s.text)]) {
      assert.ok(PINYIN[text], text);
      const slots = PINYIN[text].split(' ');
      assert.equal(slots.length, [...text].length, text);
      [...text].forEach((c, i) => assert.equal(/[㐀-鿿]/.test(c), slots[i] !== '', text + ': ' + c));
    }
});

test('progress codes round-trip and reject damaged input', async () => {
  let p = fresh();
  p = complete(p, {
    runId: 'r1',
    lessonId: KEY_LESSONS[0].id,
    title: 'F/J',
    date: '2026-11-17T12:00:00Z',
    accuracy: 95,
    correct: 120,
    mistakes: 6,
    seconds: 90,
    cpm: 80,
    errors: { f: 2 },
    hintedKeys: 10,
    physical: true,
    finished: true,
  }).progress;
  const code = await encodeProgress(p);
  assert.match(code, /^MK1\.[A-Za-z0-9_-]+$/);
  assert.deepEqual(await decodeProgress('  ' + code.slice(0, 20) + '\n' + code.slice(20) + ' '), p);
  await assert.rejects(decodeProgress('hello'), /不是/);
  await assert.rejects(decodeProgress(code.slice(0, -12)), /不完整/);
});

test('weekly summary counts minutes, days, accuracy and speed within seven Beijing days', () => {
  let p = fresh();
  const run = (id, date, extra = {}) =>
    (p = complete(p, {
      runId: id,
      lessonId: KEY_LESSONS[0].id,
      title: 'F/J',
      date,
      accuracy: 90,
      correct: 100,
      mistakes: 10,
      seconds: 120,
      cpm: 60,
      errors: { j: 3 },
      hintedKeys: 0,
      physical: true,
      finished: true,
      ...extra,
    }).progress);
  run('a', '2026-11-20T02:00:00Z');
  run('b', '2026-11-21T02:00:00Z', { accuracy: 100, cpm: 80 });
  run('old', '2026-11-01T02:00:00Z');
  const w = weeklySummary(p, new Date('2026-11-21T08:00:00Z'));
  assert.equal(w.perDay.length, 7);
  assert.equal(w.minutes, 4);
  assert.equal(w.activeDays, 2);
  assert.equal(w.runs, 2);
  assert.equal(w.accuracy, 95);
  assert.equal(w.cpm, 70);
  assert.equal(w.keyLessonsPassed, 1);
  assert.deepEqual(w.weak, ['j']);
});

test('every card has a Chinese name and a short story', () => {
  for (const c of CARDS) {
    assert.ok(c.zh && c.zh.length <= 10, c.id);
    assert.ok(c.story && c.story.length <= 24, c.id);
  }
  assert.equal(new Set(CARDS.map(c => c.zh)).size, 36);
});

test('finger badges remember their home-row letter so they can show the target key', () => {
  const labels = [...handsMarkup().matchAll(/data-default-label="([^"]+)"/g)].map(m => m[1]);
  assert.equal(labels.length, 10);
});

test('painted card atlases exist, are compressed, and no source PNGs are published', async () => {
  const { THEME } = await import('../src/themes.js');
  for (const file of Object.values(THEME.atlases)) {
    const url = new URL('../' + file.replace('./', ''), import.meta.url);
    assert.ok(fs.statSync(url).size > 20_000 && fs.statSync(url).size < 300_000, file);
  }
  assert.ok(!fs.readdirSync(new URL('../public/art/', import.meta.url)).some(f => f.endsWith('.png')));
});

test('every typing key belongs to a finger colour, and the hands use the same colours', async () => {
  const { fingerColors, fingerForKey, handsMarkup } = await import('../src/fingering.js');
  assert.equal(fingerColors.length, 10);
  for (const k of "abcdefghijklmnopqrstuvwxyz0123456789,./;'[]-= ") assert.ok(fingerForKey(k) >= 0, k);
  for (const id of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
    assert.ok(handsMarkup().includes(`--finger:${fingerColors[id]}`), id);
  assert.equal(fingerForKey('f'), 3);
  assert.equal(fingerForKey('j'), 4);
});

test('three series of twelve cards, each with a story and vector art', async () => {
  const { POOLS } = await import('../src/content.js');
  const { maxCardSvg, mascotSvg, packIconSvg } = await import('../src/max-art.js');
  const { draw, parseProgress } = await import('../src/engine.js');
  assert.deepEqual(
    POOLS.map(p => p.subtitle),
    ['篮球系列', '足球系列', '小狗系列'],
  );
  assert.deepEqual(
    POOLS.map(p => p.cost),
    [90, 90, 130],
  );
  for (const c of CARDS) {
    assert.match(c.id, /^max-[123]-\d+$/);
    const svg = maxCardSvg(c);
    assert.ok(svg.startsWith('<svg') && !/undefined|NaN/.test(svg), c.id);
  }
  assert.match(mascotSvg(), /aria-label="小狗 Max"/);
  for (const t of [1, 2, 3]) assert.ok(packIconSvg(t).startsWith('<svg'));
  let p = fresh();
  p.diamonds = 10000;
  for (let i = 0; i < 12; i++) p = draw(p, 2, 0.3).progress;
  assert.throws(() => draw(p, 2, 0.3), /集齐/);
  assert.deepEqual(parseProgress(JSON.stringify(p)), p);
  assert.throws(() =>
    parseProgress({ ...p, cards: { 'cat-1-0': { date: p.draws[0].date, favorite: false } } }),
  );
});

test('saves are kept apart from the sister game on the same site', async () => {
  const { STORAGE } = await import('../src/engine.js');
  assert.equal(STORAGE, 'max-and-keys:v1');
});

test('every icon renders and no decorative glyphs remain in the interface', async () => {
  const { ic, ICON_NAMES } = await import('../src/icons.js');
  for (const name of ICON_NAMES)
    assert.ok(ic(name).startsWith('<svg') && !ic(name).includes('undefined'), name);
  const app = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.equal(/[✧❀✿☾♫♪♡♥◇▧⌂]/.test(app), false);
  for (const used of app.matchAll(/ic\('([a-z-]+)'/g)) assert.ok(ICON_NAMES.includes(used[1]), used[1]);
});
