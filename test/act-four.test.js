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
