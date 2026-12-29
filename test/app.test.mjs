// Runs on the output of `vura build`: the same files Vura serves.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import hello from '../dist/functions/api_hello/index.js';

test('the home page has a title', async () => {
  const html = await readFile(new URL('../dist/static/index.html', import.meta.url), 'utf8');
  assert.match(html, /<title>[^<]+<\/title>/);
});

test('GET /api/hello greets by name', async () => {
  const response = await hello.fetch(new Request('http://localhost/api/hello?name=Ada'));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { message: 'Hello, Ada!' });
});
