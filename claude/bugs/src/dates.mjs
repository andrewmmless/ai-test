// Calendar days as YYYY-MM-DD strings.
const pad = n => String(n).padStart(2, '0');

export function toDay(date) {
  return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
}

export function addDays(day, count) {
  const [year, month, date] = day.split('-').map(Number);
  return toDay(new Date(new Date(year, month - 1, date).getTime() + count * 24 * 60 * 60 * 1000));
}

export function weekday(day) {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(year, month - 1, date).toLocaleDateString('en-US', { weekday: 'long' });
}

export function today(now = new Date()) {
  return now.toISOString().slice(0, 10);
}
