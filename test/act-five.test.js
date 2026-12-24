import assert from 'node:assert/strict';
import test from 'node:test';
import { actFive } from '../app/poe2/act5/checklist-data.js';
import { checklistTasks, nextVisibleTask } from '../app/poe2/checklist.js';

const tasks = checklistTasks(actFive);
const story = tasks.filter((task) => task.required).map((task) => task.id);

test('tracks the Oriath story separately from all four permanent upgrades', () => {
  assert.equal(story[0], 'free-cedrus');
  assert.deepEqual(story.slice(-2), ['lumerius', 'oriath-aftermath']);
  assert.deepEqual(actFive.flatMap(({ upgrades = [] }) => upgrades.map(({ id, reward }) => [id, reward])), [
    ['restoring-the-supply', '+5% Maximum Life'],
    ['dear-veronica', '+2 Weapon Set Passives'],
    ['gemcrust-skull', '+40 Spirit'],
    ['pleasure-and-pain', '+2 Weapon Set Passives'],
  ]);
  for (const { upgrades = [] } of actFive) {
    for (const { id } of upgrades) assert.equal(story.includes(id), false);
  }
});

test('starts Dear Veronica in the plaza and enters the Pantheon after the arena', () => {
  const completed = new Set(['plaza-of-patrons-waypoint']);
  const setup = nextVisibleTask(tasks, completed);
  assert.equal(setup?.id, 'dear-veronica-start');
  assert.equal(setup?.stopId, 'plaza-of-patrons');
  assert.equal(Boolean(setup?.required), false);

  completed.add(setup.id);
  const reward = nextVisibleTask(tasks, completed);
  assert.equal(reward?.id, 'dear-veronica');
  assert.equal(reward?.stopId, 'the-grand-arena');

  completed.add(reward.id);
  const entrance = nextVisibleTask(tasks, completed);
  assert.equal(entrance?.id, 'eternal-pantheon-exit');
  assert.equal(entrance?.stopId, 'eternal-pantheon');
});

test('returns to unfinished story steps after a side area upgrade', () => {
  const detours = [
    ['dear-veronica', 'plaza-of-patrons-waypoint', 'eternal-pantheon-exit'],
    ['gemcrust-skull', 'gardens-of-cecilia-exit', 'fallen-estates-exit'],
    ['pleasure-and-pain', 'cradle-of-the-nine-exit', 'choosing-ceremony'],
  ];

  for (const [upgrade, parentStep, followingStep] of detours) {
    assert.equal(nextVisibleTask(tasks, new Set([upgrade]))?.id, parentStep);
    assert.equal(nextVisibleTask(tasks, new Set([parentStep, upgrade]))?.id, followingStep);
  }
});

test('offers the Den after the Undercroft and allows continuing straight to the Cradle', () => {
  const completed = new Set(['cradle-of-the-nine-exit']);
  const entrance = nextVisibleTask(tasks, completed);
  assert.equal(entrance?.id, 'den-of-pleasure-entrance');
  assert.ok(!entrance?.required);

  const enteredDen = new Set([...completed, 'den-of-pleasure-entrance']);
  assert.equal(nextVisibleTask(tasks, enteredDen)?.id, 'pleasure-and-pain');

  completed.add('choosing-ceremony');
  assert.equal(nextVisibleTask(tasks, completed)?.id, 'paulius');
});

test('tracks the Blighted Crypt entrance as an optional Hallowed Tombs checkpoint', () => {
  const completed = new Set(['gardens-of-cecilia-exit']);
  const entrance = nextVisibleTask(tasks, completed);
  assert.equal(entrance?.id, 'blighted-crypt-entrance');
  assert.equal(entrance?.stopId, 'hallowed-tombs');
  assert.ok(!entrance?.required);

  completed.add(entrance.id);
  assert.equal(nextVisibleTask(tasks, completed)?.id, 'gemcrust-skull');
});

test('only suggests the Blighted Crypt gem turn-in when its optional finds are open', () => {
  const completed = new Set(['gardens-of-cecilia-exit', 'gemcrust-skull']);
  const openCrypt = checklistTasks(actFive, new Set(['blighted-crypt']));
  assert.equal(nextVisibleTask(tasks, completed)?.id, 'fallen-estates-exit');
  assert.equal(nextVisibleTask(openCrypt, completed)?.id, 'blighted-gem');
});
