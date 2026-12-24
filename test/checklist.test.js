import assert from 'node:assert/strict';
import test from 'node:test';
import { actOne } from '../app/poe2/act1/checklist-data.js';
import { checklistTasks, nextVisibleTask, parseSavedProgress } from '../app/poe2/checklist.js';

const tasks = checklistTasks(actOne);

function nextId(ids, visibleTasks = tasks) {
  return nextVisibleTask(visibleTasks, new Set(ids))?.id;
}

test('returns to Clearfell after Ogham Manor to finish the route', () => {
  assert.equal(nextId([]), 'starter-weapon');
  const required = tasks.filter((task) => task.required).map((task) => task.id);
  assert.deepEqual(required.slice(-2), ['geonor', 'vastiri']);
  assert.equal(nextId(required.slice(0, -1)), 'candlemass');
  assert.equal(nextId([...required.slice(0, -1), 'candlemass']), 'vastiri');
  assert.equal(nextId(required), undefined);
});

test('fills a required gap in the current zone before advancing', () => {
  assert.equal(nextId(['bloated-miller']), 'starter-weapon');
  assert.equal(nextId(['bloated-miller', 'starter-weapon']), 'renly-intro');
});

test('allows a player to join the route mid-act and undo back to an earlier checkpoint', () => {
  const checked = new Set(['renly-intro', 'rust-obelisks']);
  assert.equal(nextVisibleTask(tasks, checked)?.id, 'renly-spikes');
  checked.delete('rust-obelisks');
  assert.equal(nextVisibleTask(tasks, checked)?.id, 'grelwood-exit');
  assert.deepEqual([...checked], ['renly-intro']);
});

test('includes permanent upgrades and skips collapsed optional finds', () => {
  assert.equal(nextId(['grelwood-exit']), 'beira');
  assert.equal(nextId(['grelwood-exit', 'beira']), 'find-tree');
  const openMudBurrow = checklistTasks(actOne, new Set(['mud-burrow']));
  assert.equal(nextId(['grelwood-exit', 'beira'], openMudBurrow), 'devourer');
  const expanded = checklistTasks(actOne, new Set(['clearfell', 'mud-burrow']));
  assert.equal(nextId(['grelwood-exit', 'beira'], expanded), 'clearfell-stash');
});

test('a detour returns to its unfinished main route', () => {
  assert.equal(nextId(['revive-hooded-one', 'king-in-the-mists']), 'farmlands-exit');
  assert.equal(nextId(['devourer']), 'grelwood-exit');
  assert.equal(nextId(['revive-hooded-one', 'farmlands-exit', 'king-in-the-mists']), 'village-exit');
});

test('finishes visible detour finds before returning', () => {
  const expanded = checklistTasks(actOne, new Set(['freythorn']));
  assert.equal(nextId(['revive-hooded-one', 'king-in-the-mists'], expanded), 'spirit-gem');
  assert.equal(nextId(['revive-hooded-one', 'king-in-the-mists', 'spirit-gem'], expanded), 'farmlands-exit');
});

test('preserves the restored town visit and drops unknown IDs', () => {
  const stored = parseSavedProgress('["renly-intro","beira","missing-step","renly-intro",123]', tasks);
  assert.deepEqual([...stored], ['renly-intro', 'beira']);
  assert.equal(nextVisibleTask(tasks, stored)?.id, 'grelwood-exit');
  assert.deepEqual([...parseSavedProgress('["geonor","vastiri"]', tasks)], ['geonor', 'vastiri']);
});

test('handles an empty save and rejects malformed or missing data', () => {
  assert.deepEqual([...parseSavedProgress('[]', tasks)], []);
  for (const raw of [null, '{', '{"starter-weapon":true}']) {
    assert.equal(parseSavedProgress(raw, tasks), null);
  }
});
