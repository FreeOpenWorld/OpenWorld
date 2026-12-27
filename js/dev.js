/* Open World: the loader for test builds, dev.html?b=<branch>.

   A test build runs at this site's own address, so it is signed in as you are and can read whatever this browser
   keeps for the site. That makes this page a door, and it only opens for one thing: the newest commit of a branch
   that exists in this repository right now.

   - The name in the address is checked first (letters, digits, dot, dash, underscore, and slashes between such
     words; never ".."). It is never written into the address the files are fetched from.
   - GitHub is asked whether a branch of that name exists here, and which commit it stands at. A commit named by its
     hash is accepted only if some branch of this repository stands at exactly that commit. So a commit that lives
     in somebody's fork, a file from another repository, and an old version that no branch points at any more are
     all refused. Delete a branch once it is merged, and its version cannot be opened here again.
   - The files are then fetched from jsDelivr by the full hash of that commit, which names one exact set of files.
   - The page's own safety line (the Content-Security-Policy in index.html) is kept, and widened by exactly that one
     folder on jsDelivr.

   Before this, the name went straight into the address, and "x/../../somebody/else@main" loaded another repository's
   code as if it were this site. */
(async function () {
  'use strict';
  const REPO = 'FreeOpenWorld/OpenWorld', API = 'https://api.github.com/repos/' + REPO, CDN = 'https://cdn.jsdelivr.net/gh/' + REPO + '@';
  const say = t => { const p = document.getElementById('say'); if (p) p.textContent = t; };
  const HEX = /^[0-9a-f]{40}$/, NAME = /^[A-Za-z0-9][A-Za-z0-9._-]*(?:\/[A-Za-z0-9][A-Za-z0-9._-]*)*$/;
  const b = new URLSearchParams(location.search).get('b') || 'main';
  if (b.length > 120 || !NAME.test(b) || b.includes('..')) return say('That is not the name of a branch. A test build is opened as dev.html?b=<branch>.');
  const ask = async path => { const r = await fetch(API + path, { headers: { Accept: 'application/vnd.github+json' }, credentials: 'omit', referrerPolicy: 'no-referrer' }); if (r.status === 403 || r.status === 429) throw new Error('busy'); return r.ok ? r.json() : null; };
  let sha = null;
  try {
    const br = await ask('/branches/' + b.split('/').map(encodeURIComponent).join('/'));
    if (br && br.commit && HEX.test(br.commit.sha)) sha = br.commit.sha;
    else if (/^[0-9a-f]{7,40}$/i.test(b)) { /* a commit by its hash: only one that a branch of this repository stands at */
      const c = await ask('/commits/' + b), full = c && HEX.test(c.sha) ? c.sha : null, heads = full ? await ask('/commits/' + full + '/branches-where-head') : null;
      if (Array.isArray(heads) && heads.length) sha = full;
    }
  } catch (e) { return say(String(e && e.message) === 'busy' ? 'GitHub is not answering just now (it allows sixty questions an hour from one network address). Try again in a little while.' : 'GitHub could not be asked about that branch. Check your connection and try again.'); }
  if (!sha) return say('No branch of this repository is called that, or stands at that commit. Only the newest commit of a branch that exists here can be opened as a test build.');
  const base = CDN + sha + '/';
  let t; try { const r = await fetch(base + 'index.html', { credentials: 'omit', referrerPolicy: 'no-referrer' }); if (!r.ok) throw new Error('HTTP ' + r.status); t = await r.text(); } catch (e) { return say('The files of that build did not arrive from jsDelivr. Try again in a minute: a new commit can take that long to appear there.'); }
  if (!/<head>/.test(t)) return say('That build has no page to show.');
  /* the build's own safety line stays in force; 'self' in it is widened by this build's folder and nothing else */
  t = t.replace(/(<meta http-equiv="Content-Security-Policy" content=")([^"]*)(")/i, (m, a, policy, z) => a + policy.replace(/'self'/g, "'self' " + base) + z).replace('<head>', '<head><base href="' + base + '">');
  document.open(); document.write(t); document.close();
})();
