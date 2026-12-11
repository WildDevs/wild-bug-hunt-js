export const LEVELS = ['easy', 'medium', 'hard'];

const LEVEL_LABELS = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

function statusOf(entry) {
  if (!entry) return 'not started';
  return entry.status === 'passed' ? 'passed' : entry.status === 'failed' ? 'failed' : 'not started';
}

function elapsedMs(entry) {
  if (!entry?.startedAt || !entry?.completedAt) return null;
  const started = Date.parse(entry.startedAt);
  const completed = Date.parse(entry.completedAt);
  if (!Number.isFinite(started) || !Number.isFinite(completed)) return null;
  return Math.max(0, completed - started);
}

export function formatDuration(milliseconds) {
  if (milliseconds === null || milliseconds === undefined) return '-';
  const seconds = Math.max(0, Math.round(milliseconds / 1000));
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  if (minutes < 60) return `${minutes}m ${remainingSeconds}s`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ${minutes % 60}m`;
}

export function summarize(challenges, state, generatedAt = new Date().toISOString()) {
  const rows = challenges.map((challenge) => {
    const entry = state.challenges[challenge.slug] ?? {};
    return {
      id: challenge.slug,
      title: challenge.title,
      level: challenge.level,
      status: statusOf(entry),
      hintsUsed: Number(entry.hintsUsed ?? 0),
      attempts: Number(entry.attempts ?? 0),
      elapsedMs: elapsedMs(entry),
    };
  });

  const levels = Object.fromEntries(
    LEVELS.map((level) => [
      level,
      {
        fixed: rows.filter((row) => row.level === level && row.status === 'passed').length,
        total: rows.filter((row) => row.level === level).length,
      },
    ]),
  );

  return {
    schemaVersion: 1,
    product: 'Wild Bug Hunt',
    generatedAt,
    totals: {
      challenges: rows.length,
      fixed: rows.filter((row) => row.status === 'passed').length,
      failed: rows.filter((row) => row.status === 'failed').length,
      notStarted: rows.filter((row) => row.status === 'not started').length,
      hintsUsed: rows.reduce((total, row) => total + row.hintsUsed, 0),
    },
    levels,
    challenges: rows,
  };
}

function levelLine(summary) {
  return LEVELS.map(
    (level) =>
      `${LEVEL_LABELS[level]} ${summary.levels[level].fixed}/${summary.levels[level].total}`,
  ).join(' · ');
}

export function renderResultMarkdown(summary) {
  const rows = summary.challenges
    .map(
      (challenge) =>
        `| ${challenge.title} | ${LEVEL_LABELS[challenge.level]} | ${challenge.status} | ${challenge.hintsUsed} | ${formatDuration(challenge.elapsedMs)} |`,
    )
    .join('\n');

  return `# Wild Bug Hunt

${summary.totals.fixed}/${summary.totals.challenges} fixed

${levelLine(summary)}

Hints used: ${summary.totals.hintsUsed}

| Challenge | Level | Status | Hints | Time |
| --- | --- | --- | --- | --- |
${rows}
`;
}

export function renderShare(summary) {
  return `Wild Bug Hunt
${summary.totals.fixed}/${summary.totals.challenges} fixed
${levelLine(summary)}
Hints used: ${summary.totals.hintsUsed}`;
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function renderResultSvg(summary) {
  const title = `${summary.totals.fixed}/${summary.totals.challenges} fixed`;
  const detail = levelLine(summary);
  const hints = `Hints used: ${summary.totals.hintsUsed}`;
  const label = `${summary.product}: ${title}. ${detail}. ${hints}.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="176" viewBox="0 0 640 176" role="img" aria-label="${escapeXml(label)}">
  <rect width="640" height="176" rx="14" fill="#0b0b0d"/>
  <rect x="24" y="24" width="592" height="128" rx="10" fill="#111114" stroke="#2a2a31"/>
  <text x="48" y="60" fill="#f4512b" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="2">WILD BUG HUNT</text>
  <text x="48" y="106" fill="#f5f5f5" font-family="Arial, Helvetica, sans-serif" font-size="32" font-weight="700">${escapeXml(title)}</text>
  <text x="48" y="128" fill="#a4a4ad" font-family="Arial, Helvetica, sans-serif" font-size="13">${escapeXml(detail)}</text>
  <text x="48" y="148" fill="#77777f" font-family="Arial, Helvetica, sans-serif" font-size="11">${escapeXml(hints)}</text>
</svg>
`;
}
