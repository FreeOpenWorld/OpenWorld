# The tests

Three kinds. None of them talks to the live site, to the real database, or to any map or other service: they read
files, or they run a copy of the site against stand-ins, with people who do not exist.

    cd tests
    npm ci

| | what it is | needs | how long |
|---|---|---|---|
| `npm run test:static` | reads the pages and the code and checks what must stay true: the safety line at the top of each page, no script written into a page, links that leave the page, the loader for test builds | Node 20 or newer | a second |
| `npm run test:rules` | the database rules, asked every question in the permissions table by made-up people, on Google's local emulator with a demo project | Java 11 or newer; once, a 64 MB download from Google, checked against its checksum | half a minute |
| `npm run test:sealed` | the whole page in a real browser that can reach nothing but stand-ins | Chrome or Chromium (set `CHROME` to its path if it is not found), `openssl` | ten minutes |

## The rules (`rules/`)

`matrix.mjs` is the table: who may read, make, change and remove what. It is run twice.

- `published.test.mjs` runs it against `firestore.rules`, the copy of what is published. A case marked **GAP** is a
  thing the published rules allowed although the site promised otherwise; it is reported as *todo* and does not fail
  the run, so that a gap stays in sight until the rules are changed. The five found on 26 December 2026 are closed
  in the rules published that day.
- `proposed.test.mjs` runs it against `rules/firestore.proposed.rules`, where every case must pass. That file is
  where a change is tried first. Nothing publishes it; the rules that count are the ones in the Firebase console.

To change the rules: edit the proposal, run the tests, publish it in the console, copy it over `firestore.rules`.

## The sealed browser (`sealed/`)

`make-local.sh` copies the site and puts a demo Firebase project in place of the real one; it stops if the real one
is still named anywhere in the copy. `lab.mjs` starts Chrome with every host name mapped to `world.mjs`, the stand-in,
and with no proxy, so a request that is not answered by the stand-in is answered by nobody. The first test of every
run proves that: it asks for the real database's host name and must get the stand-in's answer.

- `regression.test.mjs`: one test for each thing the review of 26 December 2026 found wrong.
- `scenarios/`: the longer walks through the site that the review's findings came from. They print what they saw
  instead of passing or failing: `node sealed/scenarios/s01-fresh-visit.mjs`. To run one against another copy of the
  site, for instance an older commit, give its folder as `OW_ROOT` (and prepare it with `make-local.sh` first).

The stand-in database in `world.mjs` follows a reading of the rules written in JavaScript. It is there so that the
page behaves as it would, not as proof of what the real database refuses. That proof is `rules/`.
