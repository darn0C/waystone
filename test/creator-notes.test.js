import assert from 'node:assert/strict';
import test from 'node:test';
import { decodeGuide, encodeGuide, normalizeNote, noteLimit, noteStorageKey, parseGuide } from '../app/poe2/creator-notes.js';

const clearfellKey = noteStorageKey(1, 'clearfell');
const kethKey = noteStorageKey(2, 'keth');
const zones = new Map([[clearfellKey, [1, 'clearfell']], [kethKey, [2, 'keth']]]);

test('round-trips an entire guide with multiline and Unicode notes across acts', async () => {
  const crossbow = 'Buy a crossbow.\nCheck for +1 gems ⚔️ • 火';
  const ruins = 'Grab the waypoint.';
  const payload = await encodeGuide([[1, 'clearfell', crossbow], [2, 'keth', ruins]]);

  assert.match(payload, /^[\w-]+$/);
  assert.deepEqual(await decodeGuide(payload, zones), new Map([[clearfellKey, crossbow], [kethKey, ruins]]));
});

test('rejects malformed links and guides with unknown, duplicate, or oversized notes', async () => {
  const oversized = 'x'.repeat(noteLimit + 1);
  assert.equal(await decodeGuide('invalid!', zones), null);
  assert.equal(await decodeGuide('YWJj', zones), null);
  assert.equal(await decodeGuide('x'.repeat(24001), zones), null);
  assert.equal(parseGuide([2, [[1, 'clearfell', 'Unknown version']]], zones), null);
  assert.equal(parseGuide([1, [[2, 'clearfell', 'Wrong act']]], zones), null);
  assert.equal(parseGuide([1, [[1, 'clearfell', 'A'], [1, 'clearfell', 'B']]], zones), null);
  assert.equal(parseGuide([1, [[1, 'clearfell', oversized]]], zones), null);
  assert.equal(normalizeNote(' \n '), null);
});

test('stores draft notes separately for each act and zone', () => {
  assert.notEqual(clearfellKey, noteStorageKey(1, 'riverbank'));
  assert.notEqual(clearfellKey, noteStorageKey(2, 'clearfell'));
});
