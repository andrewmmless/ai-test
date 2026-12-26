import test from 'node:test';
import assert from 'node:assert/strict';
import { weeklyDates } from '../src/schedule.mjs';
import { categoryPercent, courseGrade, neededOnFinal } from '../src/grades.mjs';
import { createStore } from '../src/store.mjs';
import { parseLines, mergeItems } from '../src/importer.mjs';

test('drop the lower percentage even when it earned more points', () => {
  const scores = [{ earned: 5, possible: 5 }, { earned: 6, possible: 10 }];
  assert.equal(categoryPercent({ scores, dropLowest: true }), 100);
});

test('Monday repeats across the Chicago fall clock change', t => {

  const previous = process.env.TZ;
  t.after(() => {
    if (previous === undefined) delete process.env.TZ;
    else process.env.TZ = previous;
  });
  process.env.TZ = 'America/Chicago';
  assert.deepEqual(weeklyDates('2027-11-01', 2), ['2027-11-01', '2027-11-08']);
});

test('undo restores an unchecked item', () => {
  const store = createStore([{ id: 1, done: false }]);
  store.edit(1, { done: true });
  store.undo();
  assert.deepEqual(store.items, [{ id: 1, done: false }]);
});

test('import ignores repeated spaces and updates only the date', () => {
  const original = { id: 1, course: 'CS 201', title: 'Lab 1', done: true, notes: 'Submitted' };
  const { items } = parseLines('cs   201 | LAB  1 | 2027-01-29');
  assert.deepEqual(mergeItems([original], items), [{ ...original, due: '2027-01-29' }]);
});

test('the predicted final reaches the target with an ungraded project', () => {
  const final = { name: 'Final', weight: 30, scores: [] };
  const course = { categories: [
    { name: 'Homework', weight: 30, scores: [{ earned: 88, possible: 100 }] },
    { name: 'Project', weight: 40, scores: [] },
    final,
  ] };
  assert.equal(courseGrade(course), 88);
  final.scores.push({ earned: neededOnFinal(course, 90), possible: 100 });
  assert.equal(courseGrade(course), 90);
});
