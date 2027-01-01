# The server that looks whether an account is yours

Who brings posts, photos or projects from another service names an account there. Until 1 January 2027 that was all, and a script could have filled the world with names, as could a hand. Now a thing that
names an account is only kept with a proof, and nobody gets to see one without.

`worker.js` is a Cloudflare Worker, `openworld-proofs`. There are two ways.

**By signing in there**, at Bluesky and at every server of Mastodon's kind:

1. The page (`js/proofs.js`, the step *Is it yours?*) opens a window and asks the Worker where to go (`/begin`). The Worker finds out where the account lives: for Bluesky by the number behind the name and the card of that number, for the others by their WebFinger.
2. In the window stands **their own page**. It asks whether Open World may know the name of the account: the scope `atproto` at Bluesky, `profile` at Mastodon since 4.3 and `read:accounts` before. Nothing else is asked for.
3. It sends the visitor back to `signin.html` with a ticket that is good once. That page tells the tab that asked, which hands the ticket to the Worker (`/finish`). The Worker asks the service whose it is, gives the pass back at once, and signs a **proof** if it is the account that was named.

The number of the question only counts for the account here that asked and in the tab in which it was asked, so a link that somebody sends to another person brings him nothing. To Bluesky this site introduces itself with `signin.json`; a server of Mastodon's kind gives it a name when the first one signs in there (`/api/v1/apps`), which is asked for anew after twenty hours, because such a server forgets it after a day.

**With a code**, everywhere else, for Threads, and for whoever would rather not sign in:

1. The page asks it for a **code**. The code follows from the account here, the service and the name there, so nobody can use somebody else's, and none has to be kept.
2. The visitor puts the code where **only the owner can write**: the description of a profile, the bio at GitHub, the title of a playlist, his own user page, a cell of his own table.
3. He presses *Check*. The server reads that one public page, and if the code stands there it hands out a **proof**: a line that says who showed what and when, signed with its key. He can take the code out again.
4. The proof is kept with the thing (`proof` in the database). **Every browser that shows a thing of somebody else checks it**, with the public half of the key out of `js/config.js`. So whoever writes names straight into the database writes for nobody.
5. The rules of the database take a new thing of that kind only with a proof beside it. They cannot tell whether it holds: that is what step 4 is for.

Who does not want to show anything, or looks at an account that is not his, presses *Only look at it*: it stands there for this visit, for him alone, and nothing is kept.

| | |
|---|---|
| The Worker | `openworld-proofs` in Cloudflare, at `https://openworld-proofs.ranaji10.workers.dev` |
| Its database | the D1 database `openworld-proofs`, kept inside the European Union, bound to the Worker as `DB`. Four small tables, which it makes itself: its key; who asked when, for an hour; who is on his way to sign in, for a quarter of an hour; the names this site goes by at servers of Mastodon's kind, for a day |
| Its clock | *Settings*, *Triggers*, *Cron*: `*/15 * * * *`. It throws out what has had its time; without it that only happens with the next question |
| Its secret | none to set. The key is made at the first question and never leaves the table. **If that table is lost, every proof is worth nothing**, and everybody has to show his accounts again: do not delete it |
| Its logs | switched off in Cloudflare (*Settings*, *Observability*): every line would carry the internet address of a visitor |
| In the page | `proofs` in `js/config.js`: the address of the Worker, and the public half of its key, as `https://openworld-proofs.ranaji10.workers.dev/key` gives it. Without them nothing is asked and everything is shown, as before |

**Against misuse.** Only who is signed in with Google can ask, and twelve times an hour. It goes to the address each service has for a profile, and for a feed to the address that was typed in, if it is one of the open web; it follows three redirects at most, reads 2 MB at most, and tells only whether the code stands there.

**How the way to Bluesky was tried.** With Bluesky's own server, whose source is open: `tests/tools/signin.mjs` starts one with two made-up people, signs in there in a browser, and hands in the ticket rightly and wrongly. Of Mastodon only a made-up one has been asked so far (`tests/static/proofs.test.mjs`), built after its documentation.

**To change it.** Change `worker.js` here, run the tests (`tests/static/proofs.test.mjs`), paste the new text into Cloudflare's editor (*Edit code*), deploy. A new service needs a place in `LOOK` there, in `WHERE` in `js/proofs.js` and in `foreign` in the rules of the database; a test holds the three together.

**To see whether it lives.** `https://openworld-proofs.ranaji10.workers.dev/` answers `{"ok":true,"table":true,"key":true}`.

**What it costs.** Nothing on the free plan: up to 100,000 questions a day. One account takes two or three.

**What would be stronger still.** The database itself could refuse a proof that does not hold if the server wrote the things instead of the page. That needs a key of the Firebase project on the server, which could then write anything. It has not been worth that so far.
