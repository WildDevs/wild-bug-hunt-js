import test from 'node:test';
import assert from 'node:assert/strict';

import { dayKey, groupByDay } from '../src/days.js';

test('a late UTC event belongs to the next local day', () => {
  assert.equal(dayKey('2026-01-01T23:30:00Z', 'Europe/Berlin'), '2026-01-02');
});

test('an early UTC event belongs to the current local day', () => {
  assert.equal(dayKey('2026-01-01T22:30:00Z', 'Europe/Berlin'), '2026-01-01');
});

test('events are grouped by local day', () => {
  const groups = groupByDay(
    [
      { id: 'a', at: '2026-01-01T22:30:00Z' },
      { id: 'b', at: '2026-01-01T23:30:00Z' },
    ],
    'Europe/Berlin',
  );

  assert.deepEqual([...groups.keys()], ['2026-01-01', '2026-01-02']);
  assert.deepEqual(groups.get('2026-01-02').map((event) => event.id), ['b']);
});
