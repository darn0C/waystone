import assert from 'node:assert/strict';
import test from 'node:test';
import { actSix } from '../app/poe2/act6/checklist-data.js';
import { checklistTasks, nextVisibleTask } from '../app/poe2/checklist.js';

const tasks = checklistTasks(actSix);
const story = tasks.filter(({ required }) => required).map(({ id }) => id);

function nextId(completed, visibleTasks = tasks) {
  return nextVisibleTask(visibleTasks, new Set(completed))?.id;
}

test('returns to unfinished rescue dreams before opening Oriana’s Dream', () => {
  const asala = ['asalas-dream-entry', 'divine-sekhema', 'free-asala'];
  const doryani = ['doryanis-dream-entry', 'prodigium', 'free-doryani'];
  const tavakai = ['tavakais-dream-entry', 'ngakuramakoi', 'free-tavakai'];

  assert.equal(nextId(tavakai), 'asalas-dream-entry');
  assert.equal(nextId([...tavakai, ...asala]), 'doryanis-dream-entry');
  for (const order of [
    [asala, doryani, tavakai],
    [tavakai, asala, doryani],
    [doryani, tavakai, asala],
  ]) {
    assert.equal(nextId(order.flat()), 'orianas-dream-entry');
  }
});

test('directs players to both permanent books as they advance through the finale', () => {
  assert.equal(nextId([]), 'corrupted-expanse-exit');
  assert.deepEqual(story.slice(-3), ['the-beast', 'nexus-doryani', 'ziggurat-refuge-travel']);
  assert.equal(nextId(['church-of-the-fractured', 'oriana-the-fractured']), 'orianas-book');
  assert.equal(nextId(story), 'doryanis-book');
  assert.equal(nextId([...story, 'doryanis-book']), undefined);
  assert.deepEqual(
    actSix.flatMap(({ upgrades = [] }) => upgrades.map(({ reward }) => reward)),
    ['+2 Weapon Set Passives', '+2 Weapon Set Passives'],
  );
});

test('includes Essence crystals and Strongboxes in Next up when their finds are open', () => {
  const openFinds = checklistTasks(actSix, new Set(['domain-of-the-beast', 'nexus-of-nightmare']));
  assert.equal(nextId(['nexus-of-nightmare-exit']), 'the-beast');
  assert.equal(nextId(['nexus-of-nightmare-exit'], openFinds), 'domain-essences');
  assert.equal(nextId(['the-beast', 'nexus-doryani']), 'ziggurat-refuge-travel');
  assert.equal(nextId(['the-beast', 'nexus-doryani'], openFinds), 'nexus-strongboxes');
});
