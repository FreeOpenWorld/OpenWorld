# The server that reads a shop's page, and feeds

`worker.js` is a Cloudflare Worker, `openworld-links`. It is asked when somebody who furnishes a house (*What you can do*, *Furnish a house*, *A piece from a photo or a shop's page*) gives the address of a page on which a piece is sold. It fetches that page, takes out its name, what it says of the measures, one line of description and the number of its pictures, and forgets the rest. The pictures are asked for one by one, by number. What it does not do stands at the head of the file.

Since 1 January 2027 it also hands on **feeds** (`/feed`): most blogs let no other page read them, and a visitor who gave such an address was told to save the file. The text of an RSS, Atom, JSON, GPX or CSV file comes back as it is, at most 4 MB of it. From a page that names its feed, as the front page of nearly every blog does, it goes on to that. Any other page is refused. `js/weave.js` asks it only when the browser may not read the address itself. Whoever runs the blog then sees this server and not the visitor.

It needs nothing: no key, no database, no setting.

**To put it up.** In Cloudflare: *Workers & Pages*, *Create*, *Worker*, name `openworld-links`, *Deploy*; then *Edit code*, replace everything with `worker.js`, *Deploy*. Under *Settings*, *Observability*, logs stay off, because every line of them would carry the address of the visitor's network. Its address stands as `links` in `js/config.js`. An empty address there switches the feature off: then a piece can only be made from a photo.

**To change it.** Change `worker.js` here, run the tests (`tests/static/pieces.test.mjs`, `tests/static/feeds.test.mjs`), paste the new text into Cloudflare's editor, deploy. The function `measures` is the same as in `js/pieces.js`; a test holds the two together.

**To see whether it lives.** `https://openworld-links.ranaji10.workers.dev/` answers `{"ok":true}`.

**What it costs.** Nothing on the free plan: up to 100,000 questions a day. One piece takes two or three.
