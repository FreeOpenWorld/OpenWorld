# The tests

Four kinds. The first three never talk to the live site, to the real database, or to any map or other service: they read
files, or they run a copy of the site against stand-ins, with people who do not exist. The fourth opens a copy of the site
in browsers as people have them, over the real network, signed in as nobody.

    cd tests
    npm ci

| | what it is | needs | how long |
|---|---|---|---|
| `npm run test:static` | reads the pages and the code and checks what must stay true: the safety line at the top of each page, no script written into a page, links that leave the page, the loader for test builds; and, without a browser, the parts that read what people bring: solid bodies, the gallery's plan, furniture, Minecraft builds and worlds, the copy of an Instagram account, avatars, stairs in a house (walked up and down with the page's own walls and floors), the way of a raindrop, the flood model against known answers, the stations in a CV, what a talk with an avatar leaves behind, the way of a report from the page to an issue, and what the Blender workshop does to a file before Blender sees it | Node 20 or newer (22 for the report server's database); Python 3 for the workshop | ten seconds |
| `npm run test:rules` | the rules of the two stores (the shelf in Firestore, the files in the Realtime Database), asked every question in their tables by made-up people, on Google's local emulators with a demo project | Java 11 or newer; once, two downloads from Google of 64 and 32 MB, checked against their checksums | a minute |
| `npm run test:sealed` | the whole page in a real browser that can reach nothing but stand-ins | Chrome or Chromium (set `CHROME` to its path if it is not found), `openssl`; `opening`, `regression`, `menu` and `making` also on GitHub's machine, by hand: from the Actions tab (*Sealed tests*) or by a push to the branch `sealed` | half an hour to an hour |
| `browsers/real.mjs` | the site in a real Safari and Firefox on a Mac and in the Safari of a simulated iPhone | a Mac; on GitHub's, by hand: from the Actions tab (*Real browsers*) or with `gh workflow run browsers.yml --ref <branch>`, for single places with `-f only=bridge,walk` | ten to twenty minutes |

## The rules (`rules/`)

`matrix.mjs` is the table: who may read, make, change and remove what. It is run twice.

- `published.test.mjs` runs it against `firestore.rules`, the copy of what is published. The cases marked **GAP** are
  things today's rules allow although the site promises otherwise. They are reported as *todo* and do not fail the
  run, so the gap stays in sight until the rules are changed.
- `proposed.test.mjs` runs it against `rules/firestore.proposed.rules`, where the same cases must pass. That file is
  a proposal. Nothing publishes it; the rules that count are the ones in the Firebase console.

The store for files has rules of its own, `store.rules.json` in the root. They are written by `tools/make-store-rules.mjs`
from a few numbers and sentences that repeat; run that after a change. `store.matrix.mjs` is their table.
`static/store.test.mjs` asks it a small reading of the rules in JavaScript (`sealed/fake-store.mjs`), and
`rules/store.test.mjs` asks Google's emulator.

To change the rules of the shelf: edit the proposal, run the tests, publish it in the console, copy it over `firestore.rules`.

## The sealed browser (`sealed/`)

`make-local.sh` copies the site and puts a demo Firebase project in place of the real one; it stops if the real one
is still named anywhere in the copy. `lab.mjs` starts Chrome with every host name mapped to `world.mjs`, the stand-in,
and with no proxy, so a request that is not answered by the stand-in is answered by nobody. The first test of every
run proves that: it asks for the real database's host name and must get the stand-in's answer.

- `opening.test.mjs`: how the page opens, and what becomes of it while nobody looks: Enter before the map stands, a window minimised while it loads, a line that breaks off half way through an answer, a file that does not arrive, an answer of the database that comes before the last file does, a page thrown away by the phone and loaded anew, the files kept on the device and a new version of them, and that under an aerial photo nothing is painted or asked for that nobody sees.
- `regression.test.mjs`: one test for each thing the review of 26 December 2026 found wrong, and since then for what must not leave the page (the copy an avatar is made from), who sees a thing shown by link, whom one meets of other people's avatars, that what stands round one is found by the squares of the map, and that one comes back from connecting an AI to where one was.
- `places.test.mjs`: the poles, a photographed town in 3D Tiles, windows, a museum whose works hang in their own room, a world from a phone, a city from Cities: Skylines II, the simulations set down before the last day of 2026, the link of a thing with houses round it, and the dress of every page and form.
- `menu.test.mjs`: the menu and its pages used with a finger and with a mouse, signed in and signed out: from each page one step to every other, the phone's Back and the arrow of a page, which take one step and no more, every button of every page within reach on a phone held upright and sideways, the tiles for whoever has no account, the journals, also where nobody lives, and the shelf on which one of two thousand is found, the search for everything (what it proposes, one field for places, sights, layers and what others left, the page with its filters), the way into a house and out again, the strip of the time machine in the bar, giving, buying Plus and taking the contract back, the names beside the marks, and a graphics card that stops at the start.
- `making.test.mjs`: the tiles of *What you can do*, which never move, the page *What others wove in* with and without a database that counts, its switches, which are those in the list of layers, what stands there from other services, off until somebody asks for it, the list of the search over an open panel, the way into a house while the time machine runs, and a house from a drawn plan: measured, built, changed, and furnished with a cupboard out of a photo. Plan and photo are drawn by `tools/plan.mjs`.
- `talking.test.mjs`: a talk with an avatar: only free models are asked, what one tells it is remembered between the two and can be taken back, a stranger's words change it only once its maker agrees, its maker's at once, and without an account or an AI it works too; pictures chosen in Google's window (a stand-in), one by one, with an answer that nobody asked for passed over; a CV as a PDF (written by the test); a newer version of the page, offered once; somebody signed in whom Google is slow to name; and the time machine, in whose picture nothing of today may stand while the old maps are on their way.
- `scenarios/`: the longer walks through the site that the review's findings came from, and since then those that tried
  out something new: a path laid out from a made-up LinkedIn copy (`s11`), roofs and rooms (`s12`), the picture on a phone
  (`s13`), over and under a bridge, down onto it from above, and by the link of somebody who stood there (`s14`), a map
  server that takes its time (`s15`), every page and form opened once in search of a box the browser drew by itself
  (`s16`), the link of a thing with houses round it (`s17`), a path whose first page would stand in a house (`s18`), an avatar made step by step, on a computer and on a phone, with sixty others out in the streets
  (`s19`; `OW_HOME=mapped` lets it move into a house whose rooms are mapped), what it does at home and whether anybody who walks
  along with it ends up in a wall (`s20`), its journal (`s21`), and a stranger who does things in no order at all around
  somebody's house, to see whether the bar below ever says what is not so (`s22`; `OW_HOUSE=mapped` for a house whose rooms
  are mapped, `OW_STEPS` and `OW_SEED` for a longer or another walk), forty avatars on their way through a town, to see
  whether whoever is taken to one stands before it (`s23`; `OW_HOURS=8.4,17.1` for other hours), the strip in the bar on six
  sizes of screen, to see whether anything overlaps or leaves the picture (`s24`), thirty avatars visited at a dozen hours of the day
  whatever they are doing, to see whether there is somebody (`s25`; `OW_HOURS`, and `OW_EACH` for how many of each kind), and a whole round with
  one that came out: there, back, goodbye and in again (`s26`). They print what they saw
  instead of passing or failing: `node sealed/scenarios/s01-fresh-visit.mjs`. To run one against another copy of the
  site, for instance an older commit, give its folder as `OW_ROOT` (and prepare it with `make-local.sh` first).

The stand-in database in `world.mjs` follows a reading of the rules written in JavaScript. It is there so that the
page behaves as it would, not as proof of what the real database refuses. That proof is `rules/`.

Without a browser, `static/` also walks through the parts that reckon: water (`flood`; against exact solutions, digit by digit against a kept result, its files read back), the walls on a drawn plan and the house built from them (`plans`), furniture out of a photo, and the server that reads a shop's page, with a made-up shop (`pieces`), posts that become animals (`fauna`), bridges and their decks (`bridges`), standing on a
photographed street (`street`), roofs from Overture's lines (`houses`), reading a LinkedIn copy, finding the place that goes with
a name and laying a path out (`path`), what an AI's answer is made into and how the connection to it is kept (`ai`), the archive of the time machine with the national grids its pictures are cut along (`archive`; the
numbers come from `tools/grids.py`, which needs `pyproj`), avatars (`avatar`: made-up copies of thirteen services, of which
nothing private may be opened; four hundred lives, each day of which must hold together; bodies, houses and what stands in
them), what an avatar decides for itself, its journal and its way round the furniture (`life`), a report from the server to the issue and back, with a made-up
GitHub, passes signed by the wrong hand, advertising, and what must not get through (`reports`; the server is the real one, its database a
stand-in on Node's own SQLite, `tools/d1.mjs`), height pictures unpacked by hand (`webp`; made with the reference
encoder by `tools/make-webp.py`), and where one is set down before a thing (`visit`).

`tools/` holds the scripts that made the synthetic Minecraft builds and worlds, the moving model and the USD files in the
folders `fixtures`, a small `.zip` writer, a writer of map tiles, a made-up city from Cities: Skylines II, two made-up towns in
3D Tiles (`make-tiles.mjs`), a made-up town with streets, a park and cafés (`town.mjs`), made-up copies of what the services hand
out (`copies.mjs`, `linkedin.mjs`), and the house without a browser that `static/stairs.test.mjs` walks through. Nothing in them comes
from a real person or a real world. `make-nga.py` is no test: it made `data/nga.js` from the gallery's own files. Nor is `make-sights.mjs`: it makes
`data/sights.js` in two steps, of which the first runs at GitHub (`.github/workflows/sights.yml`) and the second here; whoever runs the second reads through what it prints.

What reads the Bedrock edition (`js/bedrock.js`) was written against made-up worlds (`make-bedrock.mjs`). On 27 December 2026 it was
also held against the outside world once: against a database written by the real LevelDB (12,322 entries, none wrong or
missing); against three real worlds that the R package rbedrock ships for its own tests (1.16.100, 1.19.70, 1.21.72); and
against the names of PyMCTranslate 1.2.40 (21,558 states of blocks: the same colour for 93.0 in a hundred, the same shape for
89.8; most of the rest are upper halves of doors, hanging signs and the blocks of the school edition). The reader of Cities:
Skylines II was only ever given the made-up city: no real export was at hand.

## Real browsers (`browsers/`)

`real.mjs` serves this commit from the Mac it runs on, leads the browser through its own door for tests (WebDriver, with plain
requests), and visits some fifteen places: the start as a stranger from far away, Dejvice from above and on foot, Helsinki,
the Louvre, Amsterdam on an old map, Prague from the air in 1953, a bridge over the Seine, the South Pole, a simulation,
files from the device, somebody at work who comes out, the menus, the page to report a problem, the halls of a castle, the menu opened four times over a city (how long the longest pictures took), and a flood, whose digits must be the same as in Node (`flood.json`). It fails if an error is written, the safety line is crossed, the walker does not stand on
the ground or on the bridge, or something stands outside the screen. Pictures go into the log as text; `pictures.mjs` makes files
of them again: `gh api repos/FreeOpenWorld/OpenWorld/actions/jobs/<number>/logs > log.txt; node browsers/pictures.mjs log.txt out`.

`look.mjs` looks at the live site instead, in a Chrome or a Firefox on GitHub's Linux machine, of which there are always enough, with the real map: it opens a spot, does there what it is told
(press this, wait, take a picture) and writes down every error. It is for trying out what somebody has reported, from wherever one
works: `gh workflow run look.yml --ref main -f at='…' -f do="…"`; how is said at the top of `.github/workflows/look.yml`.

`sources.mjs` tries out map services before one of them becomes a row of a list: on a page of the site's own address, so that a service which
lets no other website read its pictures fails as it would in the world. It writes one line for each piece and one sheet with all of them as a
picture. It also reads lists of houses or trees (`data`: how many things, which columns are filled) and cities in 3D (`model`: down the tree to one
piece, and whether this page can read it). How is said at the top of `tests/browsers/sources.mjs`; what was found country by country stands in `licences/COUNTRIES.md`,
city by city in `licences/CITIES.md`.

Three things to know when a run looks bad. Safari on GitHub's Macs shows no 3D picture at all, not even a plain green square,
so its pictures of the screen are black where the world should be; `safari-…-world` is the world as the graphics card holds
it. In the same way it sometimes falls silent for a quarter of a minute whenever a flat canvas is asked for: that is the
machine, not the page. And GitHub can run out of Macs: a job that finds none for a quarter of an hour is given up and shown
as cancelled. Start it again.
