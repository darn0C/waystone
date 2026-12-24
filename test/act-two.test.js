import assert from 'node:assert/strict';
import test from 'node:test';
import { actTwo } from '../app/poe2/act2/checklist-data.js';
import { checklistTasks, nextVisibleTask } from '../app/poe2/checklist.js';

const tasks = checklistTasks(actTwo, new Set(['lightless-passage']));
const required = tasks.filter((task) => task.required).map((task) => task.id);
const hornBranches = tasks.filter((task) => task.routeGroup === 'horn-parts' && task.required);

function nextId(...completed) {
  return nextVisibleTask(tasks, new Set(completed))?.id;
}

test('starts in the Outskirts and ends the required route at Jamanra', () => {
  assert.equal(nextId(), 'rathbreaker');
  assert.equal(required.at(-1), 'jamanra-the-abomination');
  assert.equal(nextId(...required), undefined);
  for (const id of ['travel-to-sekhemas', 'first-ascendancy', 'kabala', 'ancient-vows', 'final-letter', 'sisters-of-garukhan']) {
    assert.equal(tasks.find((task) => task.id === id)?.visible, true);
    assert.equal(required.includes(id), false);
  }
});

test('visits the closed gates after rescuing Risu and before entering Traitor’s Passage', () => {
  assert.equal(nextId('rudja', 'rescue-risu'), 'closed-gates-report');
  assert.equal(nextId('rudja', 'rescue-risu', 'closed-gates-report'), 'halani-gates-exit');
});

test('goes to the Trial of the Sekhemas before attempting the first Ascendancy', () => {
  assert.equal(nextId('open-halani-gates', 'risen-king'), 'travel-to-sekhemas');
  assert.equal(nextId('open-halani-gates', 'risen-king', 'travel-to-sekhemas'), 'first-ascendancy');
});

test('returns to unfinished Horn branches when the Valley is done first', () => {
  assert.equal(nextId('ancient-seals', 'zalmarath'), 'lost-city-exit');
  assert.equal(nextId(...hornBranches.map((task) => task.id)), 'sound-the-horn');
});

test('continues through a multi-zone detour before returning to its unfinished parent', () => {
  assert.equal(nextId('well-of-souls-exit'), 'abyss-crafting');
  assert.equal(nextId('well-of-souls-exit', 'abyss-crafting'), 'bone-pits-exit');
  assert.equal(nextId('bone-pits-exit', 'well-of-souls-exit', 'abyss-crafting'), 'mastodon-tusks');
});
