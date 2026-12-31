#!/bin/sh
# Make an isolated local copy of the site for the sealed tests: the files of the given folder (default: the repository
# this folder lies in), with the Firebase project replaced by a demo one, so that no test can name the real project.
set -eu
SRC="${1:?source folder}"; DST="${2:?target folder}"
rm -rf "$DST"; mkdir -p "$DST"
(cd "$SRC" && git ls-files -z --cached --others --exclude-standard | grep -z -v -E '^(tests/|\.github/)' | xargs -0 -I{} cp --parents {} "$DST")
python3 - "$DST" <<'PY'
import re, sys, os
root = sys.argv[1]
new = "firebase: { apiKey: 'demo-key-not-real', authDomain: 'demo-openworld.firebaseapp.com', projectId: 'demo-openworld', appId: 'demo-app', files: 'https://demo-openworld-default-rtdb.europe-west1.firebasedatabase.app' } };"
goog = "google: { client: 'demo-client.apps.googleusercontent.com', at: 'https://openworld.test/' },"
pag = r"google: \{ client: '[^']+', at: '[^']+' \},"
pat = r"firebase: \{ apiKey: '[^']+', authDomain: '[^']+', projectId: '[^']+', appId: '[^']+'(?:, files: '[^']+')? \} \};"
done = 0
for f in ('js/config.js', 'index.html'):
    p = os.path.join(root, f)
    if not os.path.exists(p): continue
    s = open(p, encoding='utf8').read(); s2, n = re.subn(pat, new, s)
    s2 = re.sub(pag, goog, s2)
    if n: open(p, 'w', encoding='utf8').write(s2); done += n
assert done == 1, 'the Firebase block was not found exactly once'
bad = []
for base, _, files in os.walk(root):
    for f in files:
        if f.endswith(('.js', '.html')):
            t = open(os.path.join(base, f), encoding='utf8', errors='ignore').read()
            if re.search(r"AIzaSy|588424615897|projectId: 'open-world-earth'|open-world-earth-default-rtdb", t): bad.append(os.path.join(base, f))
assert not bad, 'production identifiers left in: %s' % bad
print('local copy ready in', root, '- demo project only')
PY
