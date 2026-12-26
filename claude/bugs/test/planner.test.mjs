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

test('drop lowest compares percentages across different point totals', () => {
  const scores = [{ earned: 9, possible: 10 }, { earned: 15, possible: 20 }];
  assert.equal(categoryPercent({ scores, dropLowest: true }), 90);
});

test('weekly Mondays survive the Chicago fall clock change', () => {
  const previous = process.env.TZ;
  try {
    process.env.TZ = 'America/Chicago';
    assert.deepEqual(weeklyDates('2027-11-01', 3), ['2027-11-01', '2027-11-08', '2027-11-15']);
  } finally {
    if (previous === undefined) delete process.env.TZ;
    else process.env.TZ = previous;
  }
});

test('undo restores each edit independently', () => {
  const original = { id: 1, done: false, notes: 'draft' };
  const store = createStore([original]);
  store.edit(1, { done: true });
  store.edit(1, { notes: 'submitted' });
  store.undo();
  assert.deepEqual(store.items, [{ ...original, done: true }]);
  store.undo();
  assert.deepEqual(store.items, [original]);
});

test('reimport changes only the due date', () => {
  const saved = { id: 1, course: 'CS 201', title: 'Lab 1', done: true, notes: 'sent', due: '2027-01-01' };
  const { items } = parseLines('cs 201 | LAB 1 | 2027-01-10');
  assert.deepEqual(mergeItems([saved], items), [{ ...saved, due: '2027-01-10' }]);
});

test('import ignores repeated spaces in class and title', () => {
  const { items } = parseLines('CS 201 | Lab 1 | 2027-01-01\nCS   201 | Lab   1 | 2027-01-10');
  const merged = mergeItems([], items);
  assert.equal(merged.length, 1);
  assert.equal(merged[0].due, '2027-01-10');
});

test('the calculated final reaches the target with an ungraded project', () => {
  const final = { name: 'Final', weight: 20, scores: [] };
  const course = { categories: [
    { name: 'Homework', weight: 30, scores: [{ earned: 88, possible: 100 }] },
    { name: 'Project', weight: 50, scores: [] },
    final
  ] };
  assert.equal(courseGrade(course), 88);
  const needed = neededOnFinal(course, 90);
  assert.equal(needed, 93);
  final.scores.push({ earned: needed, possible: 100 });
  assert.equal(courseGrade(course), 90);
});
