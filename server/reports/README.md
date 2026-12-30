# Reports of faults: from anybody, without an account

Whoever finds something wrong says so in the menu, under *Report a problem*. No account is needed, neither here nor at GitHub.
Within a day, mostly sooner, it is an issue in this repository, checked, and its sender can see on the same page what becomes of it.

## The way of a report

1. **The page** (`js/report.js`) shows a field for the words, takes a picture of the view or a screenshot if one likes, and adds what
   helps to find the fault again: the spot, the version, the browser, the screen, the layers that are on, the last buttons pressed
   and what the page itself noticed (`js/trail.js`). The visitor sees all of it and can leave it out. On a title that is stuck
   stands *Tell us*, which opens the same page.
2. **The server** (`worker.js`) takes it: a Cloudflare Worker on the free plan with one small database. It covers what looks private,
   lets through what a report may contain and nothing else, and counts, so that nobody can flood it.
3. **The job** (`take.mjs`, run by `.github/workflows/reports.yml` at 11, 31 and 51 minutes past every hour, though GitHub leaves out most of these in a quiet repository, and once a day by the task of the next step) fetches what waits and looks it
   over: empty words, advertising and letters without sense are set aside; what says the same as an open issue is added to that one;
   everything else becomes an issue with the labels `report` and `to try`.
4. **Somebody tries it out.** Once a day a scheduled task of the keeper's (Claude) starts the job, reads the issues labelled `to try`, tries the
   fault on the site, writes under the issue what it found, and changes the label: `seen` (it happens here too) or `not seen` (it could not
   be made to happen). It mends nothing by itself: that is done when the keeper asks for it, and the issue is closed when it is published.
5. **The sender** is told by the page: waiting, on the list, tried out, mended. The job carries the state of the issues back; the page asks for it by the
   name of the report, 22 letters that only this browser knows.

If the server does not answer, the words stay in the form, and the same report can go out by mail or be written at GitHub.

## What stands where

| | |
|---|---|
| The Worker | `openworld-reports` in Cloudflare, at `https://openworld-reports.ranaji10.workers.dev` |
| Its database | the D1 database `openworld-reports`, kept inside the European Union, bound to the Worker as `DB` |
| Its secret | none. The job shows the pass that GitHub signs for each of its runs (OIDC), and the Worker lets in only the one of this workflow, in this repository, on `main` |
| Its logs | switched off in Cloudflare (*Settings*, *Observability*): every line would carry the internet address of a visitor |
| In the page | `reports` in `js/config.js`: the address of the Worker. Leave it out in a copy of this world, and the page offers mail and GitHub only |

`https://openworld-reports.ranaji10.workers.dev/` says whether the database is there and how many reports wait.

## What is kept

The report as it was sent, until ninety days after its issue was closed; one that was set aside for thirty days, without its picture.
No name and no address. The number of the network is scrambled with a word that is drawn anew each day and forgotten the day after,
to count: 6 reports an hour and 15 a day from one network, 200 a day from everybody. The issue itself stays at GitHub, as public as any
other. `privacy.html` says the same to the visitors; a change here has to be told there.

If somebody asks to have a report taken away: delete the issue at GitHub, and in Cloudflare, *D1*, `openworld-reports`, *Console*:
`DELETE FROM reports WHERE issue = <its number>`. The picture goes with it.

## If something stands still

- **The job fails.** It says so by GitHub's mail to the keeper, once a day at most when only the server is silent. Its log holds numbers and
  never what somebody wrote, because it is public.
- **GitHub switches it off.** It does that with every timed job of a repository in which nothing was changed for sixty days. *Actions*, *Reports from
  visitors*, *Enable workflow*. The reports wait at the server until then.
- **Too much nonsense.** `odd()` in `take.mjs` decides what is set aside. To shut the door altogether, empty `reports` in `js/config.js`.

## Changing the Worker

Change `worker.js` here, run `cd tests && node --test static/reports.test.mjs`, then paste the file into *Edit code* in Cloudflare and press *Deploy*.
The copy here is the one that counts.
