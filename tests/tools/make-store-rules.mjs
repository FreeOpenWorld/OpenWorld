/* Writes store.rules.json, the rules of the store for files (js/files.js), from named pieces.

   The rules of a Realtime Database are one JSON file whose conditions cannot be given names, so the same long expression
   has to stand in several places. Here each piece is written once and put where it belongs. Change this file, run it
   (node tests/tools/make-store-rules.mjs), run the tests, then publish the result in the Firebase console, under Realtime
   Database, Rules. A static test checks that the file in the repository is what this script writes.

   What is kept
     files/<name>      one file: o (whose), t (j: a picture, g: a model), n (what it counts), a (when), d (its bytes, base64)
     room/<account>    how much an account keeps: b (the sum), last (the file that was made or taken out last), f (its files)
     all               the same sum for everybody: b, last

   What holds
     Whoever knows the name of a file, 24 random letters, can read it. Nobody can list them.
     A file is made by somebody signed in, under their own name, once, and never changed.
     It is taken out by its owner, or by the keeper.
     Each time the two sums move by exactly what the file counts, in the same step, or nothing happens at all. So nobody can
     keep more than the limit, nobody can set a sum by hand, and the store as a whole stays within what is free. */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
export const KEEPER = 'KbhGDa094jXLdFYQrUQIi7piZnD3', EACH = 28000000, ALL = 900000000, LONGEST = 9800000, FEE = 1000;

export function rules() {
  const after = 'newData.parent().parent()', keeper = `auth.uid === '${KEEPER}'`;
  /* at files/$f */
  /* the sums must move in this very step. That last names the file is not enough: it still names it from the time before */
  const old = p => `(root.child('${p}').child('b').exists() ? root.child('${p}').child('b').val() : 0)`, oldOf = u => `(root.child('room').child(${u}).child('b').exists() ? root.child('room').child(${u}).child('b').val() : 0)`;
  const make = ['!data.exists()', 'newData.exists()', '$f.matches(/^[A-Za-z0-9]{24}$/)', "newData.child('o').val() === auth.uid", "(newData.child('t').val() === 'j' || newData.child('t').val() === 'g')", "newData.child('d').isString()", `newData.child('d').val().length > 0`, `newData.child('d').val().length <= ${LONGEST}`, `newData.child('n').val() === newData.child('d').val().length + ${FEE}`, "newData.child('a').val() === now",
    `${after}.child('room').child(auth.uid).child('last').val() === $f`, `${after}.child('all').child('last').val() === $f`,
    `${after}.child('room').child(auth.uid).child('b').val() === ${oldOf('auth.uid')} + newData.child('n').val()`, `${after}.child('all').child('b').val() === ${old('all')} + newData.child('n').val()`];
  const take = ['data.exists()', '!newData.exists()', `(data.child('o').val() === auth.uid || ${keeper})`, `${after}.child('room').child(data.child('o').val()).child('last').val() === $f`, `${after}.child('all').child('last').val() === $f`,
    `${after}.child('room').child(data.child('o').val()).child('b').val() === ${oldOf("data.child('o').val()")} - data.child('n').val()`, `${after}.child('all').child('b').val() === ${old('all')} - data.child('n').val()`];
  /* at room/$u: the file that was made or taken out is the one named by last */
  const last = "newData.child('last').val()", was = `root.child('files').child(${last})`, is = `${after}.child('files').child(${last})`, sum = "(data.child('b').exists() ? data.child('b').val() : 0)";
  const named = ['newData.exists()', "newData.child('last').isString()", `${last}.length === 24`, "newData.child('b').isNumber()"];
  const more = ['auth.uid === $u', `!${was}.exists()`, `${is}.child('o').val() === $u`, `newData.child('b').val() === ${sum} + ${is}.child('n').val()`, `newData.child('b').val() <= ${EACH}`, `newData.child('f').child(${last}).val() === ${is}.child('n').val()`];
  const less = [`(auth.uid === $u || ${keeper})`, `${was}.child('o').val() === $u`, `!${is}.exists()`, `newData.child('b').val() === data.child('b').val() - ${was}.child('n').val()`, `!newData.child('f').child(${last}).exists()`];
  const gone = ['auth.uid === $u', '!newData.exists()', "data.child('b').val() === 0"]; /* whoever leaves for good takes the empty count along */
  /* at all */
  const top = 'newData.parent()', wasA = `root.child('files').child(${last})`, isA = `${top}.child('files').child(${last})`;
  const moreA = [`!${wasA}.exists()`, `${isA}.exists()`, `newData.child('b').val() === ${sum} + ${isA}.child('n').val()`, `newData.child('b').val() <= ${ALL}`], lessA = [`${wasA}.exists()`, `!${isA}.exists()`, `newData.child('b').val() === data.child('b').val() - ${wasA}.child('n').val()`];
  const and = l => l.join(' && '), no = { '.validate': false };
  return { rules: {
    '.read': false, '.write': false,
    files: { $f: { '.read': true, '.write': `auth != null && ((${and(make)}) || (${and(take)}))`, o: { '.validate': 'newData.isString()' }, t: { '.validate': 'newData.isString()' }, n: { '.validate': 'newData.isNumber()' }, a: { '.validate': 'newData.isNumber()' }, d: { '.validate': 'newData.isString()' }, $other: no } },
    room: { $u: { '.read': 'auth != null && auth.uid === $u', '.write': `auth != null && ((${and(named)} && ((${and(more)}) || (${and(less)}))) || (${and(gone)}))`, b: { '.validate': 'newData.isNumber()' }, last: { '.validate': 'newData.isString()' }, f: { $g: { '.validate': "newData.isNumber() && (data.exists() || newData.parent().parent().child('last').val() === $g)" } }, $other: no } },
    all: { '.read': 'auth != null', '.write': `auth != null && ${and(named)} && ((${and(moreA)}) || (${and(lessA)}))`, b: { '.validate': 'newData.isNumber()' }, last: { '.validate': 'newData.isString()' }, $other: no },
  } };
}
export const text = () => JSON.stringify(rules(), null, 2) + '\n';
const out = fileURLToPath(new URL('../../store.rules.json', import.meta.url));
if (process.argv[1] && fileURLToPath(import.meta.url) === fs.realpathSync(process.argv[1])) { fs.writeFileSync(out, text()); console.log('store.rules.json written,', text().length, 'letters'); }
