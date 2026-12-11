#!/usr/bin/env node

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const challengesRoot = path.join(root, 'challenges');
const expectedLevels = ['easy', 'medium', 'hard'];
const expectedPerLevel = 3;

async function readJson(file) {
  return JSON.parse(await readFile(file, 'utf8'));
}

async function filesIn(directory) {
  const files = [];
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await filesIn(fullPath)));
    } else {
      files.push(fullPath);
    }
  }

  return files;
}

function hintSections(markdown) {
  const sections = [];
  let current = null;

  for (const line of markdown.split(/\r?\n/)) {
    const heading = line.match(/^##\s+Hint\s+(\d+)\s*$/i);
    if (heading) {
      current = { number: Number(heading[1]), body: [] };
      sections.push(current);
    } else if (current) {
      current.body.push(line);
    }
  }

  return sections.map((section) => ({
    ...section,
    body: section.body.join('\n').trim(),
  }));
}

function hasText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

async function main() {
  const entries = await readdir(challengesRoot, { withFileTypes: true });
  const challengeEntries = entries.filter((item) => item.isDirectory()).sort((a, b) => a.name.localeCompare(b.name));
  const problems = [];
  const ids = new Set();
  const levelCounts = Object.fromEntries(expectedLevels.map((level) => [level, 0]));

  for (const entry of challengeEntries) {
    const id = entry.name;
    const directory = path.join(challengesRoot, id);
    const metadataPath = path.join(directory, 'challenge.json');

    if (ids.has(id)) problems.push(`${id}: duplicate challenge id`);
    ids.add(id);

    try {
      const metadata = await readJson(metadataPath);
      if (metadata.id !== id) {
        problems.push(`${id}: challenge.json id must match the folder`);
      }
      for (const field of ['title', 'level', 'time', 'bugClass']) {
        if (!hasText(metadata[field])) problems.push(`${id}: missing ${field}`);
      }
      if (!expectedLevels.includes(metadata.level)) {
        problems.push(`${id}: level must be easy, medium or hard`);
      } else {
        levelCounts[metadata.level] += 1;
      }
      if (!/^\d+-\d+ min$/.test(metadata.time ?? '')) {
        problems.push(`${id}: time must look like "10-20 min"`);
      }
      if (
        !Array.isArray(metadata.concepts) ||
        metadata.concepts.length === 0 ||
        metadata.concepts.some((concept) => !hasText(concept))
      ) {
        problems.push(`${id}: concepts must be a non-empty array of strings`);
      }
      if (!hasText(metadata.bugClass)) {
        problems.push(`${id}: missing bugClass`);
      }

      const files = await filesIn(directory);
      const relative = (file) => path.relative(directory, file);
      const names = new Set(files.map(relative));
      for (const required of ['README.md', 'README.de.md', 'hints.md', 'challenge.json']) {
        if (!names.has(required)) problems.push(`${id}: missing ${required}`);
      }
      if (!files.some((file) => relative(file).startsWith(`src${path.sep}`))) {
        problems.push(`${id}: missing src/`);
      }
      if (!files.some((file) => /\.test\.(c|m)?js$/.test(file))) {
        problems.push(`${id}: missing test files`);
      }

      const readme = await readFile(path.join(directory, 'README.md'), 'utf8');
      const readmeDe = await readFile(path.join(directory, 'README.de.md'), 'utf8');
      for (const [name, text] of [
        ['README.md', readme],
        ['README.de.md', readmeDe],
      ]) {
        if (!text.includes(`npm run check -- ${id}`)) {
          problems.push(`${id}: ${name} must name the run command`);
        }
      }

      const hints = hintSections(await readFile(path.join(directory, 'hints.md'), 'utf8'));
      if (hints.length !== 3) {
        problems.push(`${id}: expected exactly 3 hints, found ${hints.length}`);
      }
      for (const hint of hints) {
        if (!hint.body) problems.push(`${id}: hint ${hint.number} is empty`);
      }
    } catch (error) {
      problems.push(`${id}: ${error.message}`);
    }
  }

  if (challengeEntries.length !== expectedPerLevel * expectedLevels.length) {
    problems.push(
      `expected ${expectedPerLevel * expectedLevels.length} challenges, found ${challengeEntries.length}`,
    );
  }

  for (const level of expectedLevels) {
    if (levelCounts[level] !== expectedPerLevel) {
      problems.push(`${level}: expected ${expectedPerLevel} challenges, found ${levelCounts[level]}`);
    }
  }

  if (problems.length > 0) {
    console.error('Challenge validation failed:\n');
    for (const problem of problems) console.error(`- ${problem}`);
    process.exitCode = 1;
    return;
  }

  console.log(
    `Challenge validation passed: ${challengeEntries.length} challenges (${expectedLevels
      .map((level) => `${levelCounts[level]} ${level}`)
      .join(', ')}).`,
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
