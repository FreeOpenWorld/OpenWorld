/* The permissions of the store for files, as a list of questions: who may read, make and take out what.
   It is asked twice: of the rules run in JavaScript (tests/static/store.test.mjs, a second, no proof) and of Google's own
   emulator (tests/rules/store.test.mjs, the proof). ask is { read(path, who), patch(updates, who) }; both answer true for
   allowed and false for refused. seed puts data in place past the rules. */
export const KEEPER = 'KbhGDa094jXLdFYQrUQIi7piZnD3', ALICE = 'alice-made-up', BOB = 'bob-made-up';
export const EACH = 28000000, ALL = 900000000, FEE = 1000;
export const name = k => (k + 'ABCDEFGHJKLMNPQRSTUVWXYZabcdef').slice(0, 24), inc = n => ({ '.sv': { increment: n } });
export const make = (id, uid, d = 'QUJD', more = {}) => { const n = d.length + FEE; return { ['files/' + id]: { o: uid, t: 'j', n, a: { '.sv': 'timestamp' }, d, ...more.file }, [`room/${uid}/b`]: inc(n), [`room/${uid}/last`]: id, [`room/${uid}/f/${id}`]: n, all: { b: inc(n), last: id }, ...more.also }; };
export const take = (id, uid, n = 4 + FEE, more = {}) => ({ ['files/' + id]: null, [`room/${uid}/b`]: inc(-n), [`room/${uid}/last`]: id, [`room/${uid}/f/${id}`]: null, all: { b: inc(-n), last: id }, ...more });
const A1 = name('a1'), A2 = name('a2'), B1 = name('b1'), without = (o, ...ks) => Object.fromEntries(Object.entries(o).filter(([k]) => !ks.some(q => k === q || (q.endsWith('*') && k.startsWith(q.slice(0, -1))))));
const held = (uid, ...ids) => ({ files: Object.fromEntries(ids.map(i => [i, { o: uid, t: 'j', n: 1004, a: 1, d: 'QUJD' }])), room: { [uid]: { b: 1004 * ids.length, last: ids[ids.length - 1], f: Object.fromEntries(ids.map(i => [i, 1004])) } }, all: { b: 1004 * ids.length, last: ids[ids.length - 1] } });
/* [what is asked, what stands there before, the question, the answer that is right] */
export const CASES = [
  ['anybody reads a file whose name they know', held(ALICE, A1), a => a.read('files/' + A1 + '/d', null), true],
  ['nobody lists the files', held(ALICE, A1), a => a.read('files', null), false],
  ['nobody lists the files, not even signed in', held(ALICE, A1), a => a.read('files', BOB), false],
  ['nobody reads the whole store', held(ALICE, A1), a => a.read('', KEEPER), false],
  ['what an account keeps is read by that account', held(ALICE, A1), a => a.read('room/' + ALICE, ALICE), true],
  ['what an account keeps is not read by another', held(ALICE, A1), a => a.read('room/' + ALICE, BOB), false],
  ['nor by somebody who is not signed in', held(ALICE, A1), a => a.read('room/' + ALICE, null), false],
  ['a first file is made', {}, a => a.patch(make(A1, ALICE), ALICE), true],
  ['a second file is made', held(ALICE, A1), a => a.patch(make(A2, ALICE), ALICE), true],
  ['a model is made', {}, a => a.patch(make(A1, ALICE, 'QUJD', { file: { t: 'g' } }), ALICE), true],
  ['a file is made beside those of others', held(BOB, B1), a => a.patch(make(A1, ALICE), ALICE), true],
  ['no file without signing in', {}, a => a.patch(make(A1, ALICE), null), false],
  ['no file under the name of another', {}, a => a.patch(make(A1, BOB), ALICE), false],
  ['no file of an unknown kind', {}, a => a.patch(make(A1, ALICE, 'QUJD', { file: { t: 'h' } }), ALICE), false],
  ['no file with a field more', {}, a => a.patch(make(A1, ALICE, 'QUJD', { file: { html: '<b>' } }), ALICE), false],
  ['no file that counts for less than it weighs', {}, a => { const m = make(A1, ALICE, 'QUJD'.repeat(500)); m['files/' + A1].n = 1004; m[`room/${ALICE}/b`] = inc(1004); m[`room/${ALICE}/f/${A1}`] = 1004; m.all.b = inc(1004); return a.patch(m, ALICE); }, false],
  ['no file dated by hand', {}, a => a.patch(make(A1, ALICE, 'QUJD', { file: { a: 5 } }), ALICE), false],
  ['no file whose name is not 24 letters', {}, a => a.patch(make('short', ALICE), ALICE), false],
  ['no empty file', {}, a => a.patch(make(A1, ALICE, ''), ALICE), false],
  ['no file without its count', {}, a => a.patch(without(make(A1, ALICE), 'room/*'), ALICE), false],
  ['no file without the count of all', {}, a => a.patch(without(make(A1, ALICE), 'all'), ALICE), false],
  ['no file that is missing from the list of its owner', {}, a => a.patch(without(make(A1, ALICE), `room/${ALICE}/f/${A1}`), ALICE), false],
  ['no count lower than what the file adds', {}, a => a.patch({ ...make(A1, ALICE), [`room/${ALICE}/b`]: inc(1) }, ALICE), false],
  ['no count of all lower than what the file adds', {}, a => a.patch({ ...make(A1, ALICE), all: { b: inc(1), last: A1 } }, ALICE), false],
  ['no two files in one step', {}, a => a.patch({ ...make(A1, ALICE), ...make(A2, ALICE), ['files/' + A1]: make(A1, ALICE)['files/' + A1] }, ALICE), false],
  ['a file is not made twice', held(ALICE, A1), a => a.patch(make(A1, ALICE), ALICE), false],
  ['a file is not changed by its owner', held(ALICE, A1), a => a.patch({ [`files/${A1}/d`]: 'WFla' }, ALICE), false],
  ['a file is not changed by another', held(ALICE, A1), a => a.patch({ [`files/${A1}/d`]: 'WFla' }, BOB), false],
  ['a file does not change hands', held(ALICE, A1), a => a.patch({ [`files/${A1}/o`]: BOB }, ALICE), false],
  ['up to the limit of an account', { room: { [ALICE]: { b: EACH - 1004, last: A2 } }, all: { b: EACH, last: A2 } }, a => a.patch(make(A1, ALICE), ALICE), true],
  ['not over the limit of an account', { room: { [ALICE]: { b: EACH - 1003, last: A2 } }, all: { b: EACH, last: A2 } }, a => a.patch(make(A1, ALICE), ALICE), false],
  ['up to the limit of the whole store', { all: { b: ALL - 1004, last: A2 } }, a => a.patch(make(A1, ALICE), ALICE), true],
  ['not over the limit of the whole store', { all: { b: ALL - 1003, last: A2 } }, a => a.patch(make(A1, ALICE), ALICE), false],
  ['its owner takes a file out', held(ALICE, A1), a => a.patch(take(A1, ALICE), ALICE), true],
  ['its owner takes one of two out', held(ALICE, A1, A2), a => a.patch(take(A1, ALICE), ALICE), true],
  ['the keeper takes a file out', held(ALICE, A1, A2), a => a.patch(take(A1, ALICE), KEEPER), true],
  ['another does not take it out', held(ALICE, A1), a => a.patch(take(A1, ALICE), BOB), false],
  ['nor does somebody who is not signed in', held(ALICE, A1), a => a.patch(take(A1, ALICE), null), false],
  ['a file is not taken out without its count', held(ALICE, A1), a => a.patch({ ['files/' + A1]: null }, ALICE), false],
  ['a name used before is not used again without its count', { room: { [ALICE]: { b: 0, last: A1 } }, all: { b: 0, last: A1 } }, a => a.patch({ ['files/' + A1]: make(A1, ALICE)['files/' + A1] }, ALICE), false],
  ['a name used before may be used again with it', { room: { [ALICE]: { b: 0, last: A1 } }, all: { b: 0, last: A1 } }, a => a.patch(make(A1, ALICE), ALICE), true],
  ['a file is not taken out with only one of the two counts', held(ALICE, A1), a => a.patch(without(take(A1, ALICE), 'all'), ALICE), false],
  ['nor with only the other', held(ALICE, A1), a => a.patch(without(take(A1, ALICE), 'room/*'), ALICE), false],
  ['nor by the keeper without its count', held(ALICE, A1), a => a.patch({ ['files/' + A1]: null }, KEEPER), false],
  ['nor with a count that falls too far', held(ALICE, A1, A2), a => a.patch(take(A1, ALICE, 2008), ALICE), false],
  ['a count is not set by hand', held(ALICE, A1), a => a.patch({ [`room/${ALICE}/b`]: 0 }, ALICE), false],
  ['a count is not lowered by naming a file that stays', held(ALICE, A1), a => a.patch({ [`room/${ALICE}/b`]: inc(-1004), [`room/${ALICE}/last`]: A1 }, ALICE), false],
  ['the count of all is not set by hand', held(ALICE, A1), a => a.patch({ all: { b: 0, last: A1 } }, ALICE), false],
  ['a count is not removed while files are kept', held(ALICE, A1), a => a.patch({ ['room/' + ALICE]: null }, ALICE), false],
  ['an empty count is removed by its owner', { room: { [ALICE]: { b: 0, last: A1 } }, all: { b: 0, last: A1 } }, a => a.patch({ ['room/' + ALICE]: null }, ALICE), true],
  ['an empty count is not removed by another', { room: { [ALICE]: { b: 0, last: A1 } }, all: { b: 0, last: A1 } }, a => a.patch({ ['room/' + ALICE]: null }, BOB), false],
  ['nothing else is slipped into the count', {}, a => a.patch(make(A1, ALICE, 'QUJD', { also: { [`room/${ALICE}/x`]: 'junk' } }), ALICE), false],
  ['no made-up files are slipped into the list', {}, a => a.patch(make(A1, ALICE, 'QUJD', { also: { [`room/${ALICE}/f/${A2}`]: 7 } }), ALICE), false],
  ['nothing is written anywhere else', {}, a => a.patch({ 'elsewhere/x': 1 }, KEEPER), false],
  ['a file is not made in the room of another', held(BOB, B1), a => { const m = make(A1, ALICE); return a.patch({ ['files/' + A1]: m['files/' + A1], [`room/${BOB}/b`]: inc(1004), [`room/${BOB}/last`]: A1, [`room/${BOB}/f/${A1}`]: 1004, all: m.all }, ALICE); }, false],
];
