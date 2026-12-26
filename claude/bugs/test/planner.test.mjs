import test from 'node:test';
import assert from 'node:assert/strict';
import { addDays, weekday } from '../src/dates.mjs';
import { weeklyDates, upcoming, dueLabel } from '../src/schedule.mjs';
import { categoryPercent, courseGrade, neededOnFinal } from '../src/grades.mjs';
import { createStore } from '../src/store.mjs';
import { parseLines, mergeItems } from '../src/importer.mjs';

test('days and weekdays', () => {
  assert.equal(addDays('2027-01-30', 3), '2027-02-02');
  assert.equal(weekday('2027-01-11'), 'Monday');
  assert.deepEqual(weeklyDates('2027-01-11', 3), ['2027-01-11', '2027-01-18', '2027-01-25']);
});

test('upcoming items and labels', () => {
  const items = [{ title: 'B', due: null }, { title: 'A', due: '2027-02-02' }, { title: 'C', due: '2027-01-20', done: true }];
  assert.deepEqual(upcoming(items).map(item => item.title), ['A', 'B']);
  const noon = new Date(2027, 1, 1, 12);
  assert.equal(dueLabel({ due: '2027-02-01' }, noon), 'Today');
  assert.equal(dueLabel({ due: '2027-02-02' }, noon), 'Tomorrow');
  assert.equal(dueLabel({ due: '2027-01-31' }, noon), 'Overdue');
});

test('grades', () => {
  const quizzes = { name: 'Quizzes', weight: 40, dropLowest: true, scores: [{ earned: 5, possible: 10 }, { earned: 9, possible: 10 }] };
  assert.equal(categoryPercent(quizzes), 90);
  const course = { categories: [quizzes, { name: 'Homework', weight: 30, scores: [{ earned: 80, possible: 100 }] },
    { name: 'Final', weight: 30, scores: [] }] };
  assert.equal(Math.round(courseGrade(course) * 10) / 10, 85.7);
  assert.equal(Math.round(neededOnFinal(course, 90)), 100);
});

test('add, remove and undo', () => {
  const store = createStore();
  store.add({ course: 'CS 201', title: 'Program 1' });
  store.add({ course: 'CS 201', title: 'Program 2' });
  store.remove(1);
  assert.equal(store.items.length, 1);
  store.undo();
  assert.equal(store.items.length, 2);
  store.edit(1, { done: true });
  assert.equal(store.items[0].done, true);
});

test('import', () => {
  const { items, problems } = parseLines('CS 201 | Program 1 | 2027-01-29\nsomething else\n');
  assert.equal(items.length, 1);
  assert.equal(problems.length, 1);
  const merged = mergeItems([{ id: 1, course: 'cs 201', title: 'Program 1', due: null, done: false }], items);
  assert.equal(merged.length, 1);
  assert.equal(merged[0].due, '2027-01-29');
});

test('drop lowest leaves out the lowest percent, not the fewest points', () => {
  const scores = [{ earned: 9, possible: 10 }, { earned: 50, possible: 100 }];
  assert.equal(categoryPercent({ dropLowest: true, scores }), 90);
});

test('weekly items keep their weekday when the clocks change', () => {
  const zone = process.env.TZ;
  process.env.TZ = 'America/Chicago';
  try {
    assert.equal(new Date(2026, 9, 26).getTimezoneOffset(), 300);
    assert.deepEqual(weeklyDates('2026-10-26', 3), ['2026-10-26', '2026-11-02', '2026-11-09']);
    assert.deepEqual(weeklyDates('2027-03-08', 3), ['2027-03-08', '2027-03-15', '2027-03-22']);
  } finally {
    if (zone === undefined) delete process.env.TZ;
    else process.env.TZ = zone;
  }
});

test('undo restores an edited item', () => {
  const store = createStore([{ id: 1, course: 'CS 201', title: 'Program 1', done: false }]);
  const before = structuredClone(store.items);
  store.edit(1, { done: true });
  assert.equal(store.items[0].done, true);
  store.undo();
  assert.deepEqual(store.items, before);
});

test('import changes only the due date of a match', () => {
  const existing = [{ id: 1, course: 'CS 201', title: 'Program 1', due: '2027-01-29', done: true, notes: 'Use a heap' }];
  const { items } = parseLines('cs 201 | PROGRAM 1 | 2027-02-05');
  assert.deepEqual(mergeItems(existing, items), [{ ...existing[0], due: '2027-02-05' }]);
});

test('import ignores extra spaces inside names', () => {
  const existing = [{ id: 1, course: 'CS 201', title: 'Program 1', due: null, done: false, notes: '' }];
  const { items } = parseLines('CS  201 | Program   1 | 2027-02-05');
  assert.equal(mergeItems(existing, items).length, 1);
});

test('the needed final score reaches the target while other work is ungraded', () => {
  const homework = { name: 'Homework', weight: 30, scores: [{ earned: 88, possible: 100 }] };
  const project = { name: 'Project', weight: 30, scores: [] };
  const withFinal = scores => ({ categories: [homework, project, { name: 'Final', weight: 40, scores }] });
  const needed = neededOnFinal(withFinal([]), 90);
  assert.ok(Math.abs(needed - 91.5) < 1e-9);
  assert.ok(Math.abs(courseGrade(withFinal([{ earned: needed, possible: 100 }])) - 90) < 1e-9);
});
