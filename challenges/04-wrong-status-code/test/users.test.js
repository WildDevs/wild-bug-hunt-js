import test from 'node:test';
import assert from 'node:assert/strict';

import { createUser, statusForError, ValidationError } from '../src/users.js';

test('a missing email is a client error', () => {
  const response = createUser({});

  assert.equal(response.status, 400);
  assert.equal(response.body.error, 'email is required');
});

test('a valid user is created', () => {
  const response = createUser({ email: 'ada@example.com' });

  assert.equal(response.status, 201);
  assert.deepEqual(response.body, { email: 'ada@example.com' });
});

test('an unexpected error stays a server error', () => {
  assert.equal(statusForError(new Error('database offline')), 500);
  assert.equal(statusForError(new ValidationError('bad input')), 400);
});
