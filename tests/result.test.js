import test from 'node:test';
import assert from 'node:assert/strict';

import {
  formatDuration,
  renderResultMarkdown,
  renderResultSvg,
  renderShare,
  summarize,
} from '../scripts/lib/result.mjs';

const challenges = [
  { slug: 'a', title: 'Alpha', level: 'easy' },
  { slug: 'b', title: 'Beta', level: 'medium' },
  { slug: 'c', title: 'Gamma', level: 'hard' },
];

const state = {
  challenges: {
    a: {
      status: 'passed',
      attempts: 2,
      hintsUsed: 1,
      startedAt: '2026-01-01T10:00:00.000Z',
      completedAt: '2026-01-01T10:01:30.000Z',
    },
    b: {
      status: 'failed',
      attempts: 1,
      hintsUsed: 2,
      startedAt: '2026-01-01T10:02:00.000Z',
    },
  },
};

test('summarizes totals and per-level progress', () => {
  const summary = summarize(challenges, state, '2026-01-01T11:00:00.000Z');

  assert.deepEqual(summary.totals, {
    challenges: 3,
    fixed: 1,
    failed: 1,
    notStarted: 1,
    hintsUsed: 3,
  });
  assert.deepEqual(summary.levels, {
    easy: { fixed: 1, total: 1 },
    medium: { fixed: 0, total: 1 },
    hard: { fixed: 0, total: 1 },
  });
  assert.equal(summary.challenges[0].elapsedMs, 90000);
  assert.equal(summary.challenges[2].status, 'not started');
});

test('renders a result markdown table', () => {
  const summary = summarize(challenges, state, '2026-01-01T11:00:00.000Z');
  const markdown = renderResultMarkdown(summary);

  assert.match(markdown, /1\/3 fixed/);
  assert.match(markdown, /Easy 1\/1 · Medium 0\/1 · Hard 0\/1/);
  assert.match(markdown, /Hints used: 3/);
  assert.match(markdown, /Alpha/);
  assert.match(markdown, /1m 30s/);
  assert.match(markdown, /\| Gamma \| Hard \| not started \| 0 \| - \|/);
});

test('renders a share text without local paths', () => {
  const summary = summarize(challenges, state, '2026-01-01T11:00:00.000Z');
  const text = renderShare(summary);

  assert.match(text, /Wild Bug Hunt/);
  assert.match(text, /1\/3 fixed/);
  assert.match(text, /Hints used: 3/);
  assert.doesNotMatch(text, /\.bug-hunt/);
});

test('renders an accessible svg badge', () => {
  const summary = summarize(challenges, state, '2026-01-01T11:00:00.000Z');
  const svg = renderResultSvg(summary);

  assert.match(svg, /^<svg /);
  assert.match(svg, /role="img"/);
  assert.match(svg, /aria-label="Wild Bug Hunt: 1\/3 fixed/);
  assert.match(svg, /1\/3 fixed/);
});

test('formats elapsed time', () => {
  assert.equal(formatDuration(null), '-');
  assert.equal(formatDuration(0), '0s');
  assert.equal(formatDuration(90000), '1m 30s');
  assert.equal(formatDuration(3660000), '1h 1m');
});
