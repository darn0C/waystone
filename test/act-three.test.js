import assert from 'node:assert/strict';
import test from 'node:test';
import { actThree } from '../app/poe2/act3/checklist-data.js';
import { checklistTasks, nextVisibleTask } from '../app/poe2/checklist.js';

const tasks = checklistTasks(actThree);
const required = tasks.filter((task) => task.required).map((task) => task.id);

function nextId(...completed) {
  return nextVisibleTask(tasks, new Set(completed))?.id;
}

test('starts at Sandswept Marsh and finishes with the voyage to Kingsmarch', () => {
  assert.equal(nextId(), 'ziggurat-exit');
  assert.deepEqual(required.slice(-2), ['doryani', 'kingsmarch-travel']);
  assert.equal(nextId(...required), undefined);
});

test('takes the Large Soul Core back to Jungle Ruins before draining the Waterways', () => {
  assert.equal(nextId('xyclucian', 'machinarium-exit', 'sanctum-generators', 'large-soul-core', 'travel-to-chaos', 'chaos-ascendancy'), 'matlan-waterways-exit');
  assert.equal(nextId('matlan-waterways-exit'), 'drain-waterways');
});

test('only includes Mystic Refuge in Next up when its finds are open', () => {
  const completed = new Set(['chimeral-wetlands-exit']);
  assert.equal(nextVisibleTask(tasks, completed)?.id, 'xyclucian');
  const expanded = checklistTasks(actThree, new Set(['mystic-refuge']));
  assert.equal(nextVisibleTask(expanded, completed)?.id, 'scrying-pool');
});

test('guides players through the Machinarium and Sanctum before the Trial of Chaos', () => {
  assert.equal(nextId('xyclucian', 'chimeral-ultimatum'), 'machinarium-exit');
  assert.equal(nextId('xyclucian', 'chimeral-ultimatum', 'machinarium-exit'), 'machinarium-first-door');
  assert.equal(nextId('sanctum-generators', 'large-soul-core'), 'travel-to-chaos');
});

test('keeps the Venom Crypts, trial, and Azak Bog optional and returns to their parent route', () => {
  assert.equal(nextId('venom-draught'), 'infested-barrens-exit');
  assert.equal(nextId('xyclucian', 'travel-to-chaos'), 'chaos-ascendancy');
  assert.equal(nextId('xyclucian', 'travel-to-chaos', 'chaos-ascendancy'), 'machinarium-exit');
  assert.equal(nextId('ignagduk'), 'drain-waterways');

  for (const id of ['silverfist', 'venom-draught', 'chaos-ascendancy', 'blackjaw', 'ignagduk', 'blood-sacrifice']) {
    const task = tasks.find((item) => item.id === id);
    assert.equal(task?.visible, true);
    assert.equal(required.includes(id), false);
  }
});
