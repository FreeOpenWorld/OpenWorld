/* Open World: from a report to an issue.

   Runs at GitHub up to three times an hour (.github/workflows/reports.yml). It fetches what visitors have reported from the small server beside
   this file (worker.js), looks each report over, and makes an issue of it that anybody can read. Three things are looked at first:

   is it a report   mere advertising, letters without sense and single words are set aside: no issue. They stay with the server for thirty days
   is it new        if an open issue says the same, the report goes under that one as a comment, and is counted there
   is it clean      what looks private has been covered twice by now, on the page and by the server; what it says stands in the issue as plain text,
                    so that nobody is called by it (@name) and no address in it can be pressed

   Whether the fault can be seen again nobody knows yet: the issue gets the label "to try", and Claude, who looks at new issues once a day, tries it
   out and writes under it what came of it. In the other direction it tells the server which issues have been closed since, and as what, so
   that whoever sent a report sees on the site that it is mended.

   It needs no key of ours. To the server it shows the pass GitHub signs for this very run; to GitHub the token every run is given, which may
   read this repository and write issues, and nothing else. The log of a run is public: it holds numbers, never what somebody wrote.        */
import { pathToFileURL } from 'node:url';

export const SERVER = 'https://openworld-reports.ranaji10.workers.dev', SITE = 'https://freeopenworld.github.io/OpenWorld/', MOST = 10; // so many new issues in one run at most: what is left comes with the next

/* ---- words, compared ---- */
const SMALL = new Set('the and that this with was were are but not for you your have has had they them then than from into when where what which who how why there here just only very also can could would should will its it is am be been being did does done doing get got went see saw i a an in on of to at as or if so no do my me we our us he she his her'.split(' '));
const words = s => new Set((String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[\p{L}\p{N}]{3,}/gu) || []).filter(w => !SMALL.has(w)).map(w => w.replace(/(?:ing|ed|es|s)$/, '')));
export const alike = (a, b) => { const x = words(a), y = words(b); if (x.size < 3 || y.size < 3) return 0; let n = 0; for (const w of x) if (y.has(w)) n++; return n < 3 ? 0 : n / (x.size + y.size - n); };

/* ---- is it a report? ---- */
const OURS = /^https?:\/\/(?:freeopenworld\.github\.io|ranaji10\.github\.io|github\.com\/FreeOpenWorld|www\.openstreetmap\.org|openstreetmap\.org|[a-z-]+\.wikipedia\.org|commons\.wikimedia\.org)(?:[/?#]|$)/i;
const SELLS = /\b(?:casino|viagra|cialis|crypto ?(?:invest|trad|giveaway)|forex|escort|porn|backlinks?|seo (?:service|agency|expert)|payday loan|telegram channel|whatsapp group|guest post|buy (?:followers|traffic)|earn \$?\d+)\b/i;
export function odd(r) {
  const t = String(r.text || ''), links = (t.match(/https?:\/\/[^\s)>\]]+/gi) || []).filter(u => !OURS.test(u)), plain = t.replace(/https?:\/\/\S+/gi, ' ').replace(/\s+/g, ' ').trim(), letters = (plain.match(/\p{L}/gu) || []).length;
  if (SELLS.test(t) && (links.length || !(r.steps || []).length)) return 'advertising'; if (links.length > 2 || (links.length && plain.length < 25)) return 'advertising';
  if (letters < 5) return r.slips || r.pic ? '' : 'empty'; if (/(.)\1{9,}/u.test(plain) && words(plain).size < 3) return 'no words'; if (/^[a-z]{12,}$/i.test(plain) && !/[aeiouy].*[aeiouy]/i.test(plain)) return 'no words';
  return '';
}

/* ---- the issue ---- */
/* whatever came from outside stands between fences longer than any in it, or as code in a table: GitHub then calls nobody and links nothing */
const fence = s => { const n = Math.max(3, ...(String(s).match(/`+/g) || ['']).map(x => x.length + 1)); return '`'.repeat(n) + 'text\n' + s + '\n' + '`'.repeat(n); };
const cell = s => { const t = String(s).replace(/[\r\n|]+/g, ' ').trim(), n = Math.max(1, ...(t.match(/`+/g) || ['']).map(x => x.length + 1)); return t ? `${'`'.repeat(n)} ${t} ${'`'.repeat(n)}` : ''; };
export const title = r => { const one = String(r.text || '').split('\n').map(s => s.trim()).find(s => /\p{L}/u.test(s)) || (r.slips || ['Something went wrong'])[0], s = one.split(/(?<=[.!?])\s/)[0].replace(/https?:\/\/\S+/g, '…').replace(/@(?=\w)/g, '@\u200b').replace(/[\s.]+$/, ''); return (s.length > 80 ? s.slice(0, 78).replace(/\s+\S*$/, '') + '…' : s) || 'Something went wrong'; };
const said = '**What the visitor wrote**', markOf = r => `<!-- report ${r.mark} -->`;
export function page(r, server = SERVER) {
  const at = r.spot ? r.spot.split(',') : null, rows = [['Where', at ? `[${at[0]}, ${at[1]}](${SITE}#${r.spot})` : ''], ['Version', cell(r.version || '') + (r.build ? ' (a test build)' : '')], ['Device', cell(r.device || '')], ['Screen', cell(r.screen || '')], ['Language', cell(r.lang || '')], ['At that moment', cell(r.now || '')], ['Layers on', cell(r.on || '')], ['Sent', new Date(r.at).toISOString().slice(0, 16).replace('T', ' ') + ' UTC']].filter(x => x[1]);
  const p = [markOf(r), said, '', fence(r.text || '(no words)'), '']; if (r.pic) p.push(`![The picture that came with it](${server}/picture/${r.mark}.jpg)`, ''); p.push('| | |', '|---|---|', ...rows.map(x => `| ${x[0]} | ${x[1]} |`), '');
  if (r.steps) p.push('**The last steps before it**', '', fence(r.steps.join('\n')), ''); if (r.slips) p.push('**What the page itself noticed**', '', fence(r.slips.join('\n')), ''); return p.join('\n');
}
const FOOT = '\n---\nSent from the site by a visitor, without an account. Looked over automatically: it reads like a report, nothing private was found in it, and no open issue says the same. **It has not been tried out yet.**';
export const issue = (r, server) => ({ title: title(r), body: page(r, server) + FOOT, labels: ['report', 'to try'] });
/* what a visitor wrote in an issue that this file once made */
export const wrote = body => { const i = String(body || '').indexOf(said); if (i < 0) return ''; const m = /(`{3,})text\n([\s\S]*?)\n\1/.exec(String(body).slice(i)); return m ? m[2] : ''; };
const firstSlip = body => { const i = String(body || '').indexOf('**What the page itself noticed**'); if (i < 0) return ''; const m = /(`{3,})text\n([^\n]*)/.exec(String(body).slice(i)); return m ? m[2].replace(/^\S+ s\s+/, '') : ''; };
/* the open issue that says the same, if there is one: in nearly the same words, or with the same error of the page and some words in common */
export function same(r, open) {
  let best = null, top = 0; for (const i of open) { const w = wrote(i.body), e = r.slips && r.slips[0] ? r.slips[0].replace(/^\S+ s\s+/, '') : '', v = alike(r.text, w || i.title) + (e && e.length > 12 && firstSlip(i.body) === e ? 0.35 : 0); if (v > top) { top = v; best = i; } } return top >= 0.5 ? best : null; }

/* ---- one run ---- */
export async function run({ server = SERVER, repo = 'FreeOpenWorld/OpenWorld', token, pass, get = fetch, log = console.log, now = new Date() }) {
  const ask = async (u, o = {}) => { const r = await get(u, { ...o, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw Object.assign(new Error(`${new URL(u).host} says ${r.status}`), { code: r.status }); return r.status === 204 ? null : r.json(); };
  const gh = (path, o = {}) => ask('https://api.github.com/repos/' + repo + path, { ...o, headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'openworld-reports', ...(o.body ? { 'Content-Type': 'application/json' } : {}) } });
  const auth = { Authorization: 'Bearer ' + pass }; let w; try { w = await ask(server + '/waiting', { headers: auth }); } catch (e) { log(`The server did not answer: ${e.message}`); /* a failed run is mailed to the keeper: once a day is enough */ return { quiet: !(now.getUTCHours() === 6 && now.getUTCMinutes() < 20) && !e.code, failed: true }; }
  const list = w.list || [], made = [], done = [], states = []; let added = 0, aside = 0;
  const known = list.length || (w.open || []).length ? (await gh('/issues?labels=report&state=all&sort=created&direction=desc&per_page=100')).filter(i => !i.pull_request) : [], open = known.filter(i => i.state === 'open');
  for (const r of list) {
    const had = known.find(i => String(i.body || '').includes(markOf(r))); if (had) { done.push({ id: r.id, state: 'open', issue: had.number }); continue; } /* made in a run that could not tell the server any more */
    const why = odd(r); if (why) { aside++; done.push({ id: r.id, state: 'set aside', why }); continue; }
    try { const twin = same(r, open);
      if (twin) { await gh(`/issues/${twin.number}/comments`, { method: 'POST', body: JSON.stringify({ body: `**Reported once more.**\n\n<details><summary>The report</summary>\n\n${page(r, server)}\n</details>` }) }); added++; done.push({ id: r.id, state: 'open', issue: twin.number, why: 'said before' }); continue; }
      if (made.length >= MOST) continue; const i = await gh('/issues', { method: 'POST', body: JSON.stringify(issue(r, server)) }); made.push(i.number); open.push({ ...i, body: i.body || issue(r, server).body }); done.push({ id: r.id, state: 'open', issue: i.number }); } catch (e) { log(`GitHub took no issue: ${e.message}`); break; } }
  for (const n of w.open || []) { let i = known.find(x => x.number === n); if (!i) try { i = await gh('/issues/' + n); } catch (e) { continue; } if (i.state === 'closed') { states.push({ issue: n, state: 'closed', why: i.state_reason === 'completed' ? 'mended' : i.state_reason === 'duplicate' ? 'said before' : 'closed' }); continue; }
    /* somebody has tried it out: whoever sent it is told that too */ const l = (i.labels || []).map(x => x.name || x), tried = l.includes('seen') ? 'seen' : l.includes('not seen') ? 'not seen' : ''; if (tried && (w.told || {})[n] !== tried) states.push({ issue: n, state: 'open', why: tried }); }
  states.sort((a, b) => (a.state === 'closed' ? 0 : 1) - (b.state === 'closed' ? 0 : 1)); states.splice(20); /* what the server takes at once; the rest comes with the next run */
  if (done.length || states.length) await ask(server + '/done', { method: 'POST', headers: { ...auth, 'Content-Type': 'application/json' }, body: JSON.stringify({ done, states }) });
  const closed = states.filter(s => s.state === 'closed').length;
  log(`${list.length} waiting. ${made.length} new issues${made.length ? ' (' + made.map(n => '#' + n).join(', ') + ')' : ''}, ${added} added to one that says the same, ${aside} set aside, ${closed} closed since, ${states.length - closed} tried out since.`); return { made, added, aside, closed, tried: states.length - closed, done };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const E = process.env, u = new URL(E.ACTIONS_ID_TOKEN_REQUEST_URL); u.searchParams.set('audience', 'openworld-reports'); const pass = (await (await fetch(u, { headers: { Authorization: 'Bearer ' + E.ACTIONS_ID_TOKEN_REQUEST_TOKEN } })).json()).value; console.log('::add-mask::' + pass);
  const r = await run({ token: E.GITHUB_TOKEN, repo: E.GITHUB_REPOSITORY, pass }); process.exit(r.failed && !r.quiet ? 1 : 0);
}
