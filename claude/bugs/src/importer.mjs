// Import from lines like "CS 201 | Program 1 | 2027-01-29".
export function parseLines(text) {
  const items = [], problems = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const [course, title, due] = line.split('|').map(part => part.trim());
    if (!course || !title || (due && !/^\d{4}-\d{2}-\d{2}$/.test(due))) { problems.push(line); continue; }
    items.push({ course, title, due: due || null, done: false, notes: '' });
  }
  return { items, problems };
}

const clean = text => text.trim().replace(/\s+/g, ' ').toLowerCase();
const keyOf = item => clean(item.course) + '|' + clean(item.title);

// The full list after an import.
export function mergeItems(existing, incoming) {
  const merged = existing.map(item => ({ ...item }));
  for (const item of incoming) {
    const match = merged.find(entry => keyOf(entry) === keyOf(item));
    if (match) match.due = item.due || match.due;
    else merged.push({ ...item });
  }
  return merged;
}
