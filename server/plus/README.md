# Who has Plus: the one small server

Open World is made of plain files and keeps no secret. Only Stripe knows who has paid for Plus, and it tells that to a server, not
to a page. `worker.js` is that server: a Cloudflare Worker on the free plan with one small table. What it does and what it keeps is
said at its top. The page asks it in `js/plus.js`.

**It is set up and Plus is not on sale.** `selling` in `js/config.js` is `false`: nobody is offered Plus, nobody is asked about it, and
everything that works is open to everybody.

## What stands where

| | |
|---|---|
| The Worker | `openworld-plus` in Cloudflare, at `https://openworld-plus.ranaji10.workers.dev` |
| Its table | the D1 database `openworld-plus`, kept inside the European Union, bound to the Worker as `DB` |
| Its secret | `STRIPE_SIGNING`, the signing secret of the webhook below. Only the keeper ever sees it. It goes straight from Stripe's page into Cloudflare's, never into a chat, a file or this repository |
| In Stripe | the product *Open World Plus*, its payment link, and a webhook that reports to `https://openworld-plus.ranaji10.workers.dev/stripe` |
| In the page | `plus` in `js/config.js`: the addresses of the Worker, of the payment link, and of the page where one cancels |

`https://openworld-plus.ranaji10.workers.dev/` says whether the table and the secret are there.

## Putting in the secret (once, by the keeper)

1. Stripe, *Developers*, *Webhooks*: open the one that reports to `openworld-plus`, and reveal and copy its *signing secret* (`whsec_...`).
2. Cloudflare, *Workers & Pages*, `openworld-plus`, *Settings*, *Variables and secrets*: *Add*, type *Secret*, name `STRIPE_SIGNING`, paste, *Deploy*.

It hears of: `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`.

## Putting Plus on sale

1. `selling: true` in `js/config.js`. The layers whose sources forbid earning money then go for everybody, and the free limits hold
   (`PLAN` in `js/guide.js`).
2. Before that, read *Before anything is sold* in `licences/CHECKED.md`.

## Changing the Worker

Change `worker.js` here, run `cd tests && node --test static/plus.test.mjs`, then paste the file into *Edit code* in Cloudflare and press *Deploy*.
The copy here is the one that counts.
