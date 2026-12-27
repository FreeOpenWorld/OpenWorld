/* The pictures that tests/browsers/real.mjs wrote into a log, as files again:  node tests/browsers/pictures.mjs log.txt folder */
import fs from 'node:fs'; import path from 'node:path';
const [, , log, to = '.'] = process.argv, got = new Map(); for (const l of fs.readFileSync(log, 'utf8').split('\n')) { const m = /PIC ([\w-]+) (\d+)\/(\d+) ([A-Za-z0-9+/=]+)/.exec(l); if (!m) continue; let p = got.get(m[1]); if (!p || +m[2] === 1) got.set(m[1], (p = [])); p[+m[2] - 1] = m[4]; p.n = +m[3]; }
fs.mkdirSync(to, { recursive: true }); for (const [name, p] of got) if (p.filter(Boolean).length === p.n) { fs.writeFileSync(path.join(to, name + '.jpg'), Buffer.from(p.join(''), 'base64')); console.log(name); } else console.log(name, 'is not whole');
