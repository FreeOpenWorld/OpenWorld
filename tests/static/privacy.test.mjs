/* The privacy page says everything twice: in short at the top, and in full below. This holds the two together, and holds both
   to plain words.

   Whenever the text below the summary is changed, the first test here fails. Then: read the summary again beside the new text,
   put right what is no longer so, write the day and what is new into its last line, and put the new number the test names into
   data-of. The number is worked out from the words alone; the line with the version does not count. */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto'; import fs from 'node:fs'; import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url)), html = fs.readFileSync(root + 'privacy.html', 'utf8');
const words = h => h.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const at = html.indexOf('</section>'), short = html.slice(html.indexOf('<section class="short"'), at), full = html.slice(at + 10, html.indexOf('<p class="fine">')), number = crypto.createHash('sha256').update(words(full)).digest('hex').slice(0, 12);

describe('the privacy page', () => {
  test('begins with a short summary, before anything else is explained', () => { assert.ok(at > 0, 'the summary is gone'); assert.ok(html.indexOf('<section class="short"') < html.indexOf('<h2>If you only look around'), 'it does not come first'); const n = words(short).split(' ').length; assert.ok(n > 90 && n < 260, `${n} words are no summary`); });
  test('the summary was read again after the last change of the text below it', () => { const had = (/data-of="([0-9a-f]+)"/.exec(short) || [])[1]; assert.equal(had, number, `The text of privacy.html has changed. Read the summary at its top again beside it, put right what is no longer so, write into its last line when it was changed and what is new, and then set data-of="${number}"`); });
  test('it says when it was last changed, and what is new', () => assert.match(words(short), /Last changed on \d{1,2} (?:January|February|March|April|May|June|July|August|September|October|November|December) 20\d\d: \S.{20,}/));
  test('the summary names everybody who gets to see something, and how to take it away', () => { for (const w of [/internet address/, /sign in/, /Private/, /By link/, /Public/, /Google/, /European Union/, /United States/, /Stripe/, /OpenRouter/, /delete/]) assert.match(words(short), w); });
  test('whoever is asked for something by the page or gets something from it is named in the text', () => { for (const w of ['GitHub', 'GeoJS', 'BigDataCloud', 'Overture Maps', 'Photon', 'Wikidata', 'Nominatim', 'Google', 'Firebase', 'Stripe', 'OpenRouter']) assert.ok(words(full).includes(w), w + ' is missing'); });
  test('names the version it was written for', () => { const v = (/js\/config\.js\?v=([\w-]+)/.exec(fs.readFileSync(root + 'index.html', 'utf8')) || [])[1]; assert.equal((/For version ([\w-]+)\./.exec(words(html)) || [])[1], v); });
  test('plain words and short sentences, in both', () => {
    /* what only lawyers say, with what one says instead */ const HARD = { controller: 'who runs it', processor: 'who works for us', pursuant: 'under', hereby: '', thereof: '', herein: 'here', aforementioned: 'this', 'third parties': 'others', 'third party': 'somebody else', 'personal data': 'what is kept about you', 'data subject': 'you', 'legitimate interest': 'a good reason, and say which', retention: 'how long', 'transfer of data': 'sent to', utilise: 'use', utilize: 'use', facilitate: 'help', 'prior to': 'before', subsequently: 'then', terminate: 'end', 'in order to': 'to', notwithstanding: '' };
    for (const [w, say] of Object.entries(HARD)) assert.ok(!new RegExp('\\b' + w + '\\b', 'i').test(words(html)), `“${w}” stands in it${say ? '; say: ' + say : ''}`);
    /* a list of services or fields is no sentence; everything else is measured */ const said = h => h.replace(/<details>[\s\S]*?<\/details>/g, ' ').replace(/<table>[\s\S]*?<\/table>/g, ' ').replace(/<\/(?:li|p|h2)>/g, '. '), list = h => words(said(h)).split(/(?<=[.!?:;])\s+/).map(s => s.split(/\s+/).filter(w => /[\p{L}\d]/u.test(w)).length).filter(Boolean), mean = l => l.reduce((a, b) => a + b, 0) / l.length;
    assert.ok(mean(list(short)) < 13, `the sentences of the summary have ${mean(list(short)).toFixed(1)} words on average`); assert.ok(mean(list(full)) < 14, `those of the text ${mean(list(full)).toFixed(1)}`); const long = Math.max(...list(short), ...list(full)); assert.ok(long <= 40, `one sentence has ${long} words`); });
});
