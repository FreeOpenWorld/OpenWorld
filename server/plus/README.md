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

Everything is built, tried and switched off. What is left, in this order:

| | Who | What |
|---|---|---|
| 1 | The keeper | Decide who sells it. Whoever sells to people every month needs a trade licence in Czechia, and has to charge tax the way each buyer's country wants it, or let Stripe be the seller (*Managed Payments*, 3.5 % more). Ask an accountant first |
| 2 | The keeper | Fill in what stands in square brackets in `TERMS.md`, have it read, and make `terms.html` of it. `terms: 'terms.html'` in `js/config.js` |
| 3 | The keeper | Put the signing secret into Cloudflare (above) |
| 4 | The keeper, or whoever he lets into Stripe | Switch on the webhook (*Developers*, *Webhooks*, `openworld-plus`, *Enable*) and the payment link of *Open World Plus* |
| 5 | Whoever changes the code | Read *Before anything is sold* in `licences/CHECKED.md`, and write to those who have to be asked |
| 6 | Whoever changes the code | Add to `privacy.html`, under *If you give money*, the words below, and set the summary right (`tests/static/privacy.test.mjs` insists) |
| 7 | Whoever changes the code | `selling: true` in `js/config.js`. `tests/static/plus.test.mjs` refuses that word as long as 2 or 6 is missing |

What `selling: true` does: the layers whose sources forbid earning money are gone for everybody, the free limits hold (`PLAN` in `js/guide.js`), and
the menu has a page *Plus*. Whoever has more than the free room already keeps all of it and can only not add to it. The keeper's own
account always has all the room.

The words for `privacy.html`:

> **If you have Plus,** Stripe tells a small server of ours that the subscription of your account began, went on or ended, and until when it is
> paid. That server runs at Cloudflare, its table lies in the European Union, and it keeps the number of your account here, the number Stripe
> gave the subscription, and these dates. No name, no address, no card. When you delete your account here, it forgets them too.

## Changing the Worker

Change `worker.js` here, run `cd tests && node --test static/plus.test.mjs`, then paste the file into *Edit code* in Cloudflare and press *Deploy*.
The copy here is the one that counts.
