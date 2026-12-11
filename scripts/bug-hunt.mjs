#!/usr/bin/env node

import { spawnSync } from 'node:child_process';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  renderResultMarkdown,
  renderResultSvg,
  renderShare,
  summarize,
} from './lib/result.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const challengesRoot = path.join(root, 'challenges');
const stateDir = path.join(root, '.bug-hunt');
const stateFile = path.join(stateDir, 'progress.json');

function usage() {
  console.log(`Wild Bug Hunt

Usage:
  npm run list
  npm run check -- <slug>
  npm run hint -- <slug>
  npm run result
  npm run share
  npm run solution -- <slug>
  npm test
  npm run validate`);
}

async function readJson(file, fallback) {
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT' && fallback !== undefined) return fallback;
    throw error;
  }
}

async function writeJson(file, value) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, `${JSON.stringify(value, null, 2)}\n`);
}

async function loadState() {
  const state = await readJson(stateFile, { challenges: {} });
  return {
    ...state,
    challenges: state.challenges ?? {},
  };
}

async function saveState(state) {
  await writeJson(stateFile, state);
}

async function loadChallenges() {
  const entries = await readdir(challengesRoot, { withFileTypes: true });
  const challenges = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const directory = path.join(challengesRoot, entry.name);
    const metadata = await readJson(path.join(directory, 'challenge.json'));
    challenges.push({
      ...metadata,
      slug: entry.name,
      directory,
    });
  }

  return challenges.sort((left, right) =>
    left.slug.localeCompare(right.slug, 'en', { numeric: true }),
  );
}

async function findChallenge(slug) {
  const challenges = await loadChallenges();
  const challenge = challenges.find((item) => item.slug === slug);
  if (!challenge) {
    throw new Error(`Unknown challenge: ${slug}`);
  }
  return challenge;
}

async function testFiles(directory) {
  const files = [];
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await testFiles(fullPath)));
    } else if (/\.test\.(c|m)?js$/.test(entry.name)) {
      files.push(fullPath);
    }
  }

  return files.sort();
}

function statusLabel(state, slug) {
  const entry = state.challenges[slug];
  if (!entry) return 'not started';
  return entry.status ?? 'not started';
}

function markResult(state, challenge, status, durationMs) {
  const previous = state.challenges[challenge.slug] ?? {};
  const now = new Date().toISOString();
  state.challenges[challenge.slug] = {
    ...previous,
    status: status === 0 ? 'passed' : 'failed',
    attempts: (previous.attempts ?? 0) + 1,
    lastDurationMs: durationMs,
    lastRunAt: now,
    startedAt: previous.startedAt ?? now,
    ...(status === 0 ? { completedAt: previous.completedAt ?? now } : {}),
  };
}

async function runChallenge(challenge) {
  const files = await testFiles(path.join(challenge.directory, 'test'));
  if (files.length === 0) {
    throw new Error(`No test files found for ${challenge.slug}`);
  }

  const started = Date.now();
  const result = spawnSync(process.execPath, ['--test', ...files], {
    cwd: root,
    stdio: 'inherit',
  });
  const durationMs = Date.now() - started;
  return { status: result.status ?? 1, durationMs };
}

async function listCommand() {
  const [challenges, state] = await Promise.all([loadChallenges(), loadState()]);

  console.log('\nWild Bug Hunt\n');
  console.log(
    `${'ID'.padEnd(34)} ${'LEVEL'.padEnd(8)} ${'STATUS'.padEnd(12)} TITLE`,
  );
  console.log(
    `${'-'.repeat(34)} ${'-'.repeat(8)} ${'-'.repeat(12)} ${'-'.repeat(40)}`,
  );

  for (const challenge of challenges) {
    console.log(
      `${challenge.slug.padEnd(34)} ${String(challenge.level).padEnd(8)} ${statusLabel(state, challenge.slug).padEnd(12)} ${challenge.title}`,
    );
  }

  console.log('\nRun one challenge with: npm run check -- <slug>');
}

async function checkCommand(slug) {
  if (!slug) throw new Error('Missing challenge slug. Run npm run list.');
  const challenge = await findChallenge(slug);
  const state = await loadState();

  console.log(`\nRunning ${challenge.slug}: ${challenge.title}\n`);
  const result = await runChallenge(challenge);
  markResult(state, challenge, result.status, result.durationMs);
  await saveState(state);

  if (result.status === 0) {
    console.log(`\nPassed ${challenge.slug}.`);
  } else {
    console.log(`\nFailed ${challenge.slug}. Inspect the failure and try again.`);
    process.exitCode = 1;
  }
}

function parseHints(markdown) {
  const hints = [];
  let current = null;

  for (const line of markdown.split(/\r?\n/)) {
    const heading = line.match(/^##\s+Hint\s+(\d+)\s*$/i);
    if (heading) {
      current = { number: Number(heading[1]), body: [] };
      hints.push(current);
    } else if (current) {
      current.body.push(line);
    }
  }

  return hints.map((hint) => ({
    ...hint,
    body: hint.body.join('\n').trim(),
  }));
}

async function hintCommand(slug) {
  if (!slug) throw new Error('Missing challenge slug. Run npm run list.');
  const challenge = await findChallenge(slug);
  const state = await loadState();
  const entry = state.challenges[challenge.slug] ?? {};
  const hints = parseHints(
    await readFile(path.join(challenge.directory, 'hints.md'), 'utf8'),
  );

  if (hints.length === 0) {
    throw new Error(`No hints found for ${challenge.slug}`);
  }

  const used = Number(entry.hintsUsed ?? 0);
  if (used >= hints.length) {
    console.log(`All ${hints.length} hints for ${challenge.slug} are used.`);
    return;
  }

  const hint = hints[used];
  console.log(`\n${challenge.slug} · Hint ${hint.number}/${hints.length}\n`);
  console.log(hint.body);

  state.challenges[challenge.slug] = {
    ...entry,
    hintsUsed: used + 1,
    startedAt: entry.startedAt ?? new Date().toISOString(),
  };
  await saveState(state);
}

async function resultCommand() {
  const [challenges, state] = await Promise.all([loadChallenges(), loadState()]);
  const summary = summarize(challenges, state);
  const resultJson = path.join(stateDir, 'result.json');
  const resultMarkdown = path.join(stateDir, 'result.md');
  const resultSvg = path.join(stateDir, 'result.svg');

  await writeJson(resultJson, summary);
  await writeFile(resultMarkdown, renderResultMarkdown(summary));
  await writeFile(resultSvg, renderResultSvg(summary));

  console.log('\nResult written:\n');
  for (const file of [resultJson, resultMarkdown, resultSvg]) {
    console.log(`  ${path.relative(root, file)}`);
  }
  console.log(`\n${summary.totals.fixed}/${summary.totals.challenges} fixed.`);
}

async function shareCommand() {
  const [challenges, state] = await Promise.all([loadChallenges(), loadState()]);
  console.log(`\n${renderShare(summarize(challenges, state))}\n`);
}

async function solutionCommand(slug) {
  if (!slug) throw new Error('Missing challenge slug. Run npm run list.');
  const challenge = await findChallenge(slug);
  const target = path.join(challenge.directory, 'SOLUTION.md');

  try {
    await readFile(target, 'utf8');
    console.log(`\n${path.relative(root, target)} already exists.\n`);
    return;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }

  const template = await readFile(path.join(root, 'docs', 'solution-template.md'), 'utf8');
  const content = template
    .replaceAll('{{id}}', challenge.slug)
    .replaceAll('{{title}}', challenge.title)
    .replaceAll('{{level}}', challenge.level);
  await writeFile(target, content);
  console.log(`\nCreated ${path.relative(root, target)}. Fill it in and commit it in your fork.\n`);
}

async function testCommand() {
  const challenges = await loadChallenges();
  const state = await loadState();
  let failed = 0;

  for (const challenge of challenges) {
    console.log(`\nRunning ${challenge.slug}: ${challenge.title}\n`);
    const result = await runChallenge(challenge);
    markResult(state, challenge, result.status, result.durationMs);
    if (result.status !== 0) failed += 1;
  }

  await saveState(state);
  console.log(
    `\n${challenges.length - failed}/${challenges.length} challenges passed.`,
  );
  if (failed > 0) {
    console.log('A fresh checkout is expected to have failing challenges.');
    process.exitCode = 1;
  }
}

async function main() {
  const [command, argument] = process.argv.slice(2);

  switch (command) {
    case 'list':
      await listCommand();
      break;
    case 'check':
      await checkCommand(argument);
      break;
    case 'hint':
      await hintCommand(argument);
      break;
    case 'result':
      await resultCommand();
      break;
    case 'share':
      await shareCommand();
      break;
    case 'solution':
      await solutionCommand(argument);
      break;
    case 'test':
      await testCommand();
      break;
    case 'help':
    case undefined:
      usage();
      break;
    default:
      usage();
      process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(`\n${error.message}`);
  process.exitCode = 1;
});
