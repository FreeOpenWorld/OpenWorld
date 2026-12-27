/* Open World: what looks private is covered before a thing becomes public.

   Anybody can read what stands in the world in public: a note, a page of text, words said beside a thing. People paste
   things without reading them first (a log, a bug report, a letter), and such a text can carry what should not be
   out in the open. So the moment a thing is written to the shelf as public, and again whenever a private thing is
   opened to everybody, its free text passes through here. What is covered, as three dots:

     an e-mail address, a phone number, a card or bank account number, a password or key written after its name
     (password=…, token: …), keys and tokens of well-known shapes, a sign-in inside an address (user:secret@host),
     a private key, a network address, and the user name inside a path such as C:\Users\name.

   Nothing waits for approval and nothing is refused: the thing still becomes public, without those parts. Its owner
   is told what was covered, and keeps the choice of making it private again. A private thing is never touched.
   This is a net with holes, not a promise: it knows shapes, not meanings. A name, an address in words or a story
   about somebody passes through it. privacy.html says so. */
(function () {
  'use strict';
  const H = window.OW.help, DOT = '\u2022\u2022\u2022';
  const luhn = s => { let n = 0, alt = false; for (let i = s.length - 1; i >= 0; i--) { let d = +s[i]; if (alt) { d *= 2; if (d > 9) d -= 9; } n += d; alt = !alt; } return s.length >= 13 && n % 10 === 0; };
  const RULES = [
    ['a private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?(?:-----END [A-Z ]*PRIVATE KEY-----|$)/g],
    ['a sign-in inside an address', /\b([a-z][a-z0-9+.-]*:\/\/)[^\s\/:@]+:[^\s\/@]+@/gi, (m, a) => a + DOT + '@'],
    ['a key or token', /\b(?:sk|pk|rk)[-_][A-Za-z0-9_-]{20,}|\bgh[pousr]_[A-Za-z0-9]{20,}|\bgithub_pat_[A-Za-z0-9_]{20,}|\bAIza[0-9A-Za-z_-]{30,}|\bAKIA[0-9A-Z]{16}\b|\bxox[abprs]-[A-Za-z0-9-]{10,}|\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{4,}|\bya29\.[A-Za-z0-9_-]{20,}|\b[A-Fa-f0-9]{32,}\b/g],
    ['a key or token', /\b(Bearer|Basic)\s+[A-Za-z0-9._~+\/=-]{12,}/g, (m, a) => a + ' ' + DOT],
    ['a password or key', /((?:pass(?:word|wd|phrase)?|pwd|secret|token|api[-_ ]?key|access[-_ ]?key|private[-_ ]?key|auth(?:orization)?|client[-_ ]?secret|session(?:[-_ ]?id)?|cookie|sig(?:nature)?|heslo)["']?\s*[:=]\s*["']?)([^\s"'&,;]{4,})/gi, (m, a, b) => (b === DOT ? m : a + DOT)],
    ['an e-mail address', /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+/g],
    ['a card number', /(?<![\w.])\d(?:[ -]?\d){12,18}(?![\w])/g, m => (luhn(m.replace(/\D/g, '')) ? DOT : m)],
    ['a bank account number', /\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){3,7}(?: ?[A-Z0-9]{1,3})?\b/g],
    ['a network address', /(?<![\w.])(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)(?![\w]|\.\d)|\b(?:[0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}\b|(?<![\w:])(?:[0-9A-Fa-f]{1,4}:){5,7}[0-9A-Fa-f]{1,4}(?![\w:])/g],
    ['a phone number', /(?<![\w.,])(?:\+|00)\d[\d ()./-]{7,17}\d(?![\w])|(?<![\w.,-])\(?\d{3}\)?[ -]\d{3}[ -]\d{3,4}(?![\w-]|[.,]\d)/g],
    ['a user name in a path', /((?:[A-Za-z]:\\+Users\\+|\/Users\/|\/home\/))([^\\\/\s"'<>|:*?]+)/g, (m, a, b) => (b === DOT || /^(?:Public|Shared|Default|All Users)$/i.test(b) ? m : a + DOT)]
  ];
  /* one text: what it reads with the private parts covered, and the kinds of thing that were found in it */
  H.cover = t => { const found = []; if (typeof t !== 'string' || t.length < 6) return { text: t, found }; let s = t; for (const [what, re, by] of RULES) s = s.replace(re, (...a) => { const r = by ? by(...a) : DOT; if (r !== a[0] && !found.includes(what)) found.push(what); return r; }); return { text: s, found }; };
  /* A thing on the shelf, or words said beside one: its free text is covered in place. What names a source (an account,
     an address, a picture) is left as it is, because a handle such as name@server is not a secret and the thing would
     stop working; an address only loses a sign-in or a key written into it. */
  const LINKS = /^(?:ref|url|link|src|img|pic|picture|thumb|href|id|key|kind|form|owner|from|to|weave|about|re|by)$/;
  const inAddress = u => { const found = []; let s = u; for (const i of [1, 4]) { const [what, re, by] = RULES[i]; s = s.replace(re, (...a) => { const r = by(...a); if (r !== a[0] && !found.includes(what)) found.push(what); return r; }); } return { text: s, found }; };
  H.coverAll = (d, depth = 0, found = []) => { if (!d || typeof d !== 'object' || depth > 6) return found; for (const k of Object.keys(d)) { const v = d[k]; if (typeof v === 'string') { if (LINKS.test(k) && !/^https?:/i.test(v)) continue; const r = /^https?:\/\/\S+$/i.test(v) ? inAddress(v) : LINKS.test(k) ? { found: [] } : H.cover(v); if (r.found.length) { d[k] = r.text; for (const f of r.found) if (!found.includes(f)) found.push(f); } } else if (v && typeof v === 'object') H.coverAll(v, depth + 1, found); } return found; };
  H.covered = found => (found && found.length ? `Covered before it went public: ${found.join(', ')}. Make it private again if more of it should not be read.` : '');
})();
