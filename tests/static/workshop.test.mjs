/* The Blender workshop (workshop/workshop.py) before Blender: no name in a model file leads out of its folder, also not one
   that lies packed in a binary USD file. The checks are Python, as the workshop is; tools/check-workshop.py holds them. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const py = ['python3', 'python'].find(p => spawnSync(p, ['--version']).status === 0);
test('the workshop makes names that point out of the folder harmless, in plain files and in packed ones', { skip: py ? false : 'no Python here' }, () => { const r = spawnSync(py, [fileURLToPath(new URL('../tools/check-workshop.py', import.meta.url))], { encoding: 'utf8' }); assert.equal(r.status, 0, r.stdout + r.stderr); assert.equal((r.stdout.match(/^ok: /gm) || []).length, 13, r.stdout); });
