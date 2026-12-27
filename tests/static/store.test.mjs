/* The rules of the store for files, asked in JavaScript (no proof, but it takes a second; the proof is tests/rules/store.test.mjs),
   and the file they are published from, which must be what its script writes. */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Store } from '../sealed/fake-store.mjs';
import { CASES } from '../rules/store.matrix.mjs';
import { text } from '../tools/make-store-rules.mjs';
const file = fs.readFileSync(new URL('../../store.rules.json', import.meta.url), 'utf8');
describe('the store for files (store.rules.json)', () => {
  test('the rules are what tests/tools/make-store-rules.mjs writes', () => assert.equal(file, text()));
  for (const [what, seed, ask, right] of CASES) test(`${right ? 'allowed' : 'refused'}: ${what}`, () => { const s = new Store(JSON.parse(file)); s.data = JSON.parse(JSON.stringify(seed)); const got = ask({ read: (p, who) => s.read(p.split('/').filter(Boolean), who).code === 200, patch: (u, who) => s.patch([], u, who).code === 200 }); assert.equal(got, right); });
});
