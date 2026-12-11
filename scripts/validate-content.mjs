#!/usr/bin/env node

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const challengesRoot = path.join(root, 'challenges');

async function readJson(file) {
  return JSON.parse(await readFile(file, 'utf8'));
}

async function filesIn(directory) {
  const files = [];
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      files.push(...(await filesIn(path.join(directory, entry.name))));
    } else {
      files.push(path.join(directory, entry.name));
    }
  }
  return files;
}

function parseHints(markdown) {
  return markdown.match(/^##\s+Hint\s+\d+\s*$/gim) ?? [];
}

async function main() {
  const entries = await readdir(challengesRoot, { withFileTypes: true });
  const problems = [];

  for (const entry of entries.filter((item) => item.isDirectory())) {
    const directory = path.join(challengesRoot, entry.name);
    const metadataPath = path.join(directory, 'challenge.json');

    try {
      const metadata = await readJson(metadataPath);
      if (metadata.id !== entry.name) {
        problems.push(`${entry.name}: challenge.json id must match the folder`);
      }
      for (const field of ['title', 'level', 'time', 'bugClass']) {
        if (!metadata[field]) {
          problems.push(`${entry.name}: missing ${field}`);
        }
      }
      if (!['easy', 'medium', 'hard'].includes(metadata.level)) {
        problems.push(`${entry.name}: level must be easy, medium or hard`);
      }
      if (!Array.isArray(metadata.concepts) || metadata.concepts.length === 0) {
        problems.push(`${entry.name}: concepts must be a non-empty array`);
      }

      const files = await filesIn(directory);
      const hasSource = files.some((file) => file.startsWith(path.join(directory, 'src') + path.sep));
      const hasTests = files.some((file) => /\.test\.(c|m)?js$/.test(file));
      if (!hasSource) problems.push(`${entry.name}: missing src/`);
      if (!hasTests) problems.push(`${entry.name}: missing test files`);

      const hints = parseHints(await readFile(path.join(directory, 'hints.md'), 'utf8'));
      if (hints.length !== 3) {
        problems.push(`${entry.name}: expected exactly 3 hints, found ${hints.length}`);
      }
    } catch (error) {
      problems.push(`${entry.name}: ${error.message}`);
    }
  }

  if (problems.length > 0) {
    console.error('Challenge validation failed:\n');
    for (const problem of problems) console.error(`- ${problem}`);
    process.exitCode = 1;
    return;
  }

  console.log('Challenge validation passed.');
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
