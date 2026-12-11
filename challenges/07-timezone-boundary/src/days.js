export function dayKey(value, timeZone) {
  const date = value instanceof Date ? value : new Date(value);
  return date.toISOString().slice(0, 10);
}

export function groupByDay(events, timeZone) {
  const groups = new Map();

  for (const event of events) {
    const key = dayKey(event.at, timeZone);
    const bucket = groups.get(key) ?? [];
    bucket.push(event);
    groups.set(key, bucket);
  }

  return groups;
}
