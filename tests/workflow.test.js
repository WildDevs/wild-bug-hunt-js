#!/usr/bin/env node

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const packageJson = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
);
const workflow = readFileSync(
  new URL('../.github/workflows/ci.yml', import.meta.url),
  'utf8',
);

assert.equal(packageJson.engines.node, '>=24');
assert.ok(packageJson.scripts.result);
assert.ok(packageJson.scripts.share);
assert.ok(packageJson.scripts.solution);
assert.ok(packageJson.scripts['test:cli']);
assert.match(workflow, /refs\/heads\/solutions/);
assert.match(workflow, /run: npm test/);

console.log('CLI and workflow contract passed.');
