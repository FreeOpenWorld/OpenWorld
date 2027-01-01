# Who has Plus: the one small server

Open World is made of plain files and keeps no secret. Only Stripe knows who has paid for Plus, and it tells that to a server, not
to a page. `worker.js` is that server: a Cloudflare Worker on the free plan with one small table. What it does and what it keeps is
said at its top. The page asks it in `js/plus.js`.

**Plus is paid for once: €10, and it stays.** Until 30 December 2026 it was meant to cost €4 a month. Open World is a place where one sets something
up and comes back when one likes: whoever has brought his things in within the first month would then only pay on for nothing, or cancel. The
server still understands subscriptions, should there ever be something worth paying for every month. The price stands in two places, `PLAN` in
`js/guide.js` and `PRICE` in `worker.js`, and a test holds them together.

**What it gives** (decided on 1 January 2027): the whole group *Build*, *A copy of your data*, and more room. Without it an account has room for 5
exhibitions of 24 pictures, 5 things made of words, 1 path through a life, 1 avatar and 3 simulations. The world and all its layers are free, without an
account, and stay so. The lock falls together with the sale: as long as `selling` is `false`, everything is open to everybody.

**It is set up and Plus is not on sale.** `selling` in `js/config.js` is `false`: nobody is offered Plus, nobody is asked about it, and
everything that works is open to everybody.

## What stands where

| | |
|---|---|
| The Worker | `openworld-plus` in Cloudflare, at `https://openworld-plus.ranaji10.workers.dev` |
| Its table | the D1 database `openworld-plus`, kept inside the European Union, bound to the Worker as `DB` |
| Its variable | `PAYMENT_LINK`, the number of the payment link: `plink_1UsTLpDlNB1nRvTuBgzdT68D`. No secret |
| Its secret | `STRIPE_SIGNING`, the signing secret of the webhook below. Only the keeper ever sees it. It goes straight from Stripe's page into Cloudflare's, never into a chat, a file or this repository |
| In Stripe | the product *Open World Plus* with its price of €10, paid once; the payment link for that price, switched off; and a webhook that reports to `https://openworld-plus.ranaji10.workers.dev/stripe`, switched off too. The older price of €4 a month is still there; its link is switched off and nothing points to it any more |
| In the page | `plus` in `js/config.js`: the addresses of the Worker, of the payment link and of the terms |
| The terms | `terms.html`, at `https://freeopenworld.github.io/OpenWorld/terms.html`. The part about returns and refunds is `terms.html#refund`: that is the link Stripe asks for under *Settings*, *Checkout*, where the policy on returns is shown on the page for paying |

`https://openworld-plus.ranaji10.workers.dev/` says whether the table and the secret are there.

## Putting in the secret (once, by the keeper)

1. Stripe, *Developers*, *Webhooks*: open the one that reports to `openworld-plus`, and reveal and copy its *signing secret* (`whsec_...`).
2. Cloudflare, *Workers & Pages*, `openworld-plus`, *Settings*, *Runtime variables and secrets*: *Add variable*, type *Secret*, name `STRIPE_SIGNING`, paste, *Deploy*.

It has to hear of: `checkout.session.completed`, `checkout.session.async_payment_succeeded` (some ways of paying take days), `charge.refunded`,
`charge.dispute.closed`. And, should there ever be a subscription, of `customer.subscription.created`, `customer.subscription.updated`,
`customer.subscription.deleted`.

## How much room

Worked out on 1 January 2027 from what this runs on, to answer how much one *can* give for ten euros once, and how much one *should*.

| What is scarce | How much there is | What one account may take | So there is room for |
|---|---|---|---|
| Files others may see: pictures, houses, models (Realtime Database, free plan) | 1 GB, of which the rules let 900 MB be filled | 28 MB, about 21 MB of files | 32 accounts that fill theirs, or about 75 that use 12 MB as one would expect: three exhibitions, two houses, a model |
| What is sent out of it | 10 GB a month | no limit for one account | some 2,000 visits a month that look at an exhibition of 5 MB |
| Things (Firestore, free plan) | 1 GiB, 50,000 reads a day | 150 things, mostly 3 KB each | more than 2,000 accounts |

- **Private things cost nothing:** they stay in the browser of whoever made them. So the numbers of *Plus* only have to fit into the 150 places of an account:
  30 exhibitions, 30 things made of words, 20 houses and models, 20 simulations, 6 paths and 6 avatars are 112, and leave room for notes, walks and accounts of other services.
- **What decides is the files.** As it stands, about 75 members of *Plus* fit in: 750 euros, before Stripe's share and tax.
- **When 600 MB are full** (the keeper's desk says how much is), the files have to move. Staying with Firebase would mean to pay: $5 a month for each GB kept and $1 for
  each GB sent. An account that fills its 28 MB would then cost $1.60 a year, and one exhibition that many people look at more than that: ten euros would be used up in a few years, and
  *Plus* is for ever. Cloudflare R2 keeps 10 GB for nothing and takes $0.015 a month for each further GB, and nothing for what is sent: the same account costs less than a cent a year.
  Then 200 MB for each member would do no harm. R2 wants a payment card in the keeper's account, so it waits for him.

Prices as read on 1 January 2027: [Firebase](https://firebase.google.com/docs/database/usage/billing), [R2](https://developers.cloudflare.com/r2/pricing/).

## Giving it away

The payment link takes codes. Whoever should have Plus for less, or for nothing, gets one: Stripe, *Product catalogue*, *Coupons*, then a
*promotion code* that works once. He buys through the page like anybody else and enters it at the till.

## When somebody takes the contract back

From 1 January 2027 the law asks for a button for that on the page itself ([directive (EU) 2023/2673](https://eur-lex.europa.eu/eli/dir/2023/2673/oj),
in Czechia act No. 159/2026 Coll.). It is on the page *Plus*, for fourteen days after somebody has bought it: *Withdraw from the contract here*,
then *Confirm withdrawal*. What was sent stands on the page at once, with the minute it arrived.

The keeper finds it on his desk in the menu, with two links: *Confirm it by mail*, which he should press the same day, and *Send the money back
in Stripe*, within fourteen days. When the money is on its way, Stripe reports it here, Plus ends for that account, and the entry is gone from the desk.

## Putting Plus on sale

Everything is built, tried and switched off. What is left, in this order:

| | Who | What |
|---|---|---|
| 1 | The keeper | Decide who sells it. Whoever sells to people again and again needs a trade licence in Czechia, also when each of them pays only once, and has to charge tax the way each buyer's country wants it, or let Stripe be the seller (*Managed Payments*, 3.5 % more). Ask an accountant first |
| 2 | The keeper | Read `terms.html`, and have somebody read it who knows the law of consumer contracts. It names him and his e-mail address, as he wants it, and holds his promise of 31 December 2026: the money back if Open World closes within a year. What it still lacks is a postal address. Whoever sells to consumers in the European Union at a distance has to give one before they buy ([directive 2011/83/EU](https://eur-lex.europa.eu/eli/dir/2011/83/oj), article 6). If Stripe is the seller (step 1), ask what has to stand there instead |
| 3 | Done | The signing secret is in Cloudflare since 31 December 2026 |
| 4 | The keeper, or whoever he lets into Stripe | Switch on the webhook (*Developers*, *Webhooks*, `openworld-plus`, *Enable*) and the payment link of *Open World Plus*. Then buy it once himself, take it back on the page, and send himself the money: so everything has been tried with real money before anybody else pays |
| 5 | Whoever changes the code | Read *Before anything is sold* in `licences/CHECKED.md`, and write to those who have to be asked |
| 6 | Whoever changes the code | Add to `privacy.html`, under *If you give money*, the words below, and set the summary right (`tests/static/privacy.test.mjs` insists) |
| 7 | Whoever changes the code | Take *Plus is not on sale yet* out of `terms.html`, then `selling: true` in `js/config.js`. `tests/static/plus.test.mjs` refuses that word as long as this, 2 or 6 is missing |

What `selling: true` does: the layers whose sources forbid earning money are gone for everybody, the free limits hold (`PLAN` in `js/guide.js`), and
the menu has a page *Plus*. Whoever has more than the free room already keeps all of it and can only not add to it. The keeper's own
account always has all the room.

The words for `privacy.html`:

> **If you buy Plus,** Stripe tells a small server of ours that your account has paid, or has its money back. That server runs at Cloudflare, its
> table lies in the European Union, and it keeps the number of your account here, the number Stripe gave the payment, and the day. No name,
> no address, no card. If you take the contract back, it also keeps the name and the e-mail address you write into that form, until ninety days
> after your money went back. When you delete your account here, it forgets that you bought it.

## Changing the Worker

Change `worker.js` here, run `cd tests && node --test static/plus.test.mjs`, then paste the file into *Edit code* in Cloudflare and press *Deploy*.
The copy here is the one that counts.
