import { addDays, today } from './dates.mjs';

// The due dates of a weekly item, first one included.
export function weeklyDates(firstDay, weeks) {
  return Array.from({ length: weeks }, (_, week) => addDays(firstDay, week * 7));
}

export function upcoming(items) {
  return items.filter(item => !item.done)
    .sort((a, b) => (a.due || '9999').localeCompare(b.due || '9999') || a.title.localeCompare(b.title));
}

export function dueLabel(item, now = new Date()) {
  if (!item.due) return 'No date';
  const current = today(now);
  if (item.due < current) return 'Overdue';
  if (item.due === current) return 'Today';
  return item.due === addDays(current, 1) ? 'Tomorrow' : item.due;
}
