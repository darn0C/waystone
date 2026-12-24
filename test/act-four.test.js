import assert from 'node:assert/strict';
import test from 'node:test';
import { actFour } from '../app/poe2/act4/checklist-data.js';
import { checklistTasks, nextVisibleTask } from '../app/poe2/checklist.js';

const tasks = checklistTasks(actFour);
const story = tasks.filter((task) => task.required).map((task) => task.id);

function nextId(completed, visibleTasks = tasks) {
  return nextVisibleTask(visibleTasks, new Set(completed))?.id;
}

test('starts in Kingsmarch and ends with the voyage to Oriath', () => {
  assert.equal(nextId([]), 'kingsmarch-intro');
  assert.deepEqual(story.slice(-2), ['tavakai', 'oriath-travel']);
  assert.equal(nextId(story), undefined);
  for (const id of ['dark-mists', 'rescue-matiki', 'silent-hall', 'hinekora-tattoo', 'kaimana-lesson', 'plunders-expedition']) {
    assert.equal(story.includes(id), false);
  }
});

test('returns to earlier weapon-piece islands before sending the player to Arastas', () => {
  assert.equal(nextId(['solitary-confinement-exit', 'goddess-of-justice', 'prisoner-weapon-piece']), 'singing-caverns-exit');

  const islands = tasks.filter((task) => task.required && task.routeGroup === 'weapon-pieces').map((task) => task.id);
  assert.equal(nextId(islands), 'arastas-travel');
});

test('only suggests the Arastas bells when the optional finds are open', () => {
  const arastas = ['arastas-travel', 'arastas-ambush', 'torvian'];
  const openBells = checklistTasks(actFour, new Set(['arastas']));
  assert.equal(nextId(arastas), 'benedictus');
  assert.equal(nextId(arastas, openBells), 'morning-bell');
  assert.equal(nextId([...arastas, 'morning-bell'], openBells), 'evening-bell');
});

test('keeps optional travel and boss steps in order around permanent rewards', () => {
  assert.equal(nextId(['kingsmarch-intro', 'boat-charter']), 'journeys-end-exit');
  assert.equal(nextId(['journeys-end-exit']), 'hartlin-verisium');
  assert.equal(nextId(['hartlin-verisium']), 'dark-mists');
  assert.equal(nextId(['well-of-passing']), 'silent-hall');
  assert.equal(nextId(['ngamahu-tattoo']), 'yama-silver-coin');
  assert.equal(nextId(['yama-silver-coin']), 'hinekora-tattoo');
  for (const id of ['journeys-end-exit', 'hartlin-verisium', 'well-of-passing', 'yama-silver-coin']) {
    assert.equal(story.includes(id), false);
  }
});
