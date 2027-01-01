# Open World: how it looks, and why

The world is the picture. Everything else is its caption.

This file is the visual language of the site: what a new page, panel or button has to keep to so that it belongs. The
values live in `css/style.css` (the custom properties at its top); this file says what they mean. The drawn files
are in `brand/`.

## Where it comes from

Sites that were judged the best of their kind, what was measured, and what was taken from each.

- **Persepolis Reimagined** (Getty and Media.Monks; Awwwards Developer Site of the Year 2022, two Webby Awards 2023).
  A real place is the whole screen and the interface stays out of its way. A palette of three colours. The title
  waits while the place appears behind it, so loading is already arriving.
- **Lando Norris** (OFF+BRAND; Awwwards Site of the Year 2025), **Exo Ape** and its **Ottografie** (Webby Award 2026,
  Best Navigation), and **Off Menu** (Awwwards Site of the Day, April 2026). Their menus have the same bones: four names,
  very large; everything else small, below; the one you are on marked; the way out on the very spot of the way in; the
  page you came from still in sight behind. This is the model for the menu, further down.
- **Nielsen Norman Group's research on menus.** Navigation that is hidden is used less than navigation that is seen,
  on phones and on large screens alike. So the things used all the time stay on the picture (a place to go, the
  layers, how you move, the hour, *Enter*), and only what is used now and then goes into the menu. On a large screen
  its first entry stands in sight as well.

## Seven rules

1. **The middle of the picture stays free.** Controls keep to the edges: the name of the world top left, tools top
   right, where you are and how you move bottom left, how high you are down the right edge, whom to thank along the
   bottom.
2. **Two voices.** A serif says what places and things are called. A sans gives readings and takes what you type.
3. **One shape: the ring.** Every button, switch, marker and number is a ring or sits in one.
4. **One colour besides chalk white:** `--sun`, the colour of the sunlight at the place you are looking at. Straw at
   noon, amber at the golden hour, silver at night. It marks what is chosen, what is yours, and what is next.
5. **Nothing moves unless you did something.** The one exception is the name of a place, which is announced in large
   letters when you arrive.
6. **Nothing opens by itself.** Not under a passing pointer, not under a finger. A panel opens at a click and closes
   at a second click, a click elsewhere, Escape, or its own ×.
7. **Plain words.** A button says what it does. An error says what was wrong and what to do about it.

## Typography

| Voice | Typeface | Used for |
|---|---|---|
| Atlas | **Old Standard** (regular, italic), `--serif` | names: the world, a place, a thing, a page, an entry of the menu |
| Instrument | **Sofia Sans** (400 to 700), `--sans` | readings, controls, running text, what you type |

Both are open (SIL Open Font Licence) and served from `fonts/`; the page fetches no font from anywhere else.

**Sizes.** Few, and far apart, so that rank is never in doubt.

| Step | Size and leading | Where |
|---|---|---|
| Title | `clamp(64px, 10.6vw, 176px)` / 0.92, the drawn name | the name of the world on the way in |
| Arrival | `clamp(58px, 8.2vw, 124px)` / 0.94, serif | the name of a place, as you arrive |
| Question | `clamp(38px, 5.9vw, 88px)` / 1.02, serif | one question to a screen; the head of a page uses `clamp(38px, 4.2vw, 60px)` |
| Name | 42px / 1.04, serif | where you are; 34px for who a page is about |
| Entry | 27 to 30px / 1.12, serif | what stands large in the menu |
| Thing | 20 to 27px / 1.15, serif | a card, a tile, a row in a list |
| Page of a book | 20px / 1.56, serif, a new paragraph set in | the journal of an avatar, and nothing else: it is somebody writing |
| Text | 14.5 to 16px / 1.4 to 1.5, sans 500 | everything that is read |
| Fine | 12.5 to 13px / 1.4, sans, `--haze` | what may be skipped |
| Label | 13px / 1.3, sans 600, `--haze`, as a sentence is written | what a field or a group is called |
| Label on the way in | 12px / 1.2, sans 700, capitals, tracked 0.2em | the title, the questions of a first visit and the welcome, nowhere else |

**Rules.**

- Serif for what a thing *is called*, sans for what it *says or does*. A button is sans, always.
- Large serif is set tight: tracking -0.005em at 42px down to -0.022em at title size. Small capitals are set wide:
  0.2em, and belong to the way in alone: on the menu, its pages and the picture a label is written like a sentence.
- Land is upright and water is italic, as on a map. Italic also marks a section inside a page.
- Numbers that change are tabular (`font-variant-numeric: tabular-nums`), so they do not dance.
- A line of text is at most about 62 characters long.
- No bold serif. Weight belongs to the sans; the serif has size.

## The name

**Open World** is always written in two lines, flush left, in Old Standard regular:

    Open
    World

- **One stroke belongs to both words.** The stem of the **p** has no foot and the last stroke of the **W** has no
  head: the stem comes down between the lines, bends, and runs to the point of the W. That stroke is the mark. The
  letters never merely touch: two serifs that brush against each other look like a mistake, one shared stroke does not.
- It is a drawing, not a setting. `brand/make-name.py` makes it from Old Standard's own outlines and writes the font
  `fonts/openworld-name.woff2` and the drawn files; every measure is named at its top. Change it there, nowhere else.
  Do not set the name in Old Standard by hand, loosen its leading, centre its lines or put it in one line.
- The serif of the W stands exactly on the left edge of the text below it; the O stands a little to the right.
- In the page it is the class `.wordmark` with one `<span>` to a line, at whatever size the place gives it: 21px in
  the top left corner, 19px at the head of a page, title size on the way in. Where the font does not arrive, plain
  letters stand in its place.
- Outside the page use the drawn files, which need no font: `brand/wordmark-chalk.svg` on dark,
  `brand/wordmark-umber.svg` on light.
- Leave half the height of the **O** free on every side.

**The sign** is the ring with a point in the middle: the Earth, and you on it. It stands where there is no room for
the name: the browser tab (`favicon.svg`), a phone's home screen (`apple-touch-icon.png`), the place of a face when
nobody is signed in. `brand/mark.svg` is the drawing.

**The picture for a shared link** (`preview.jpg`, 1200 by 630) is the name over the world itself, with a shade
behind it. Apps cut this picture to squares and other shapes, so everything written in it stands in the middle square;
only the ground runs to the edges. It carries the credit of the photograph. `brand/make-preview.mjs` draws it and refuses
to if something leaves the middle. `index.html` names it for Open Graph and Twitter, with words of at most 40 letters.
Picture and words are seen together, so they say different things: the picture what this is (*The real Earth, from open
data*), the words what one does here (*Live. Explore. Simulate.*). The way in shows both, one above the name and one below.

## Colour

| Name | Value | For |
|---|---|---|
| `--chalk` | `#f4efe6` | lettering |
| `--haze` | `#adbac4` | lettering that may be skipped |
| `--sun` | follows the light; `#f0c690` at rest | what is chosen, what is yours, what is next |
| `--umber` | `#33271b` | lettering on sun or chalk |
| `--warn` | `#f6a48d` | something went wrong |
| `--glass` | `rgba(27, 25, 23, .94)` | a panel over the world |
| paper | `#191715` | a whole page over the world |
| `--line` | `rgba(244, 239, 230, .17)` | a rule between two things |

No blurred glass: it costs a blur for every picture drawn, and the world must stay at speed. Lettering that stands
on the world itself carries a soft shadow (`--lit`) and sits on a shade in its corner.

## Shapes and parts

- **Ring button** (`.ring`, `.act`): 38px high, a line of sun round it. Under the pointer or when chosen it fills
  from the middle, like an iris opening.
- **The one thing to do next** (`.ring.next`): chalk. One to a screen at most. On the way in 52px, capitals, an arrow; on
  the menu and its pages 44px and plain.
- **Quiet** (`.quiet`): an underlined word, for the lesser choice beside a button.
- **Panel**: glass, a hairline round it, the edge towards the middle in sun. Layers come from the left, a card stands on the
  right, whom to thank opens upward from the bottom line.
- **Page** (`#profIn`): paper, between the menu and a strip of the world. One page at a time, and no navigation of its own.
- **Tile** (`.tile`): a small drawn picture of what one gets (`js/plates.js`), a name in serif, a few words. A touch chooses it and
  nothing else happens on the page: **a tile never moves**, so what lies under the pointer stays what it was. What there is to know
  is said in the **pane** (`.pane`), always at the same spot, beside the tiles or at the lower edge of a phone, with the button that
  begins it in the same corner each time. Tiles stand in groups under a heading, at most ten to a group. Everybody sees all of
  them. What needs an account is dimmed for whoever has none, with a lock; it can be read, and ends in *Sign in to do this*, which
  leads back to that tile. On *What others wove in* a tile stands for a sort of thing: under
  it how many are near and how many there are in all, in the corner of its picture the switch that shows or hides that sort in the world. It is
  the same switch as the one in the list of layers, in the same colour, and there each sort is one row, never each thing by itself.
- **The small pictures** are drawn in the colours of the page, 160 by 96, the ground at the same height in all of them. Each shows the
  result, never the act, and no two have the same outline: people find a thing by a picture of its own shape a good third
  faster than by words alone, and by an icon that says little no faster at all
  ([Nielsen Norman Group](https://www.nngroup.com/articles/)). A list that belongs to a tile shows the same picture in front of each row, never a
  second sign for the same thing; a person has its own face there. Such a row has three lines and always the same height: the name, cut
  short where it is too long, what it is, and where it stands. Of a person the second line says what it is doing at that moment.
  What one list of a page shows, the next one leaves out.
- **Step by step** (`js/steps.js`, `#making`): for what is made once or twice, not every day. Three to five steps, one question to
  each, in a panel beside the world; what was chosen stands in the world meanwhile. Back lower left, the next step lower right,
  always. Any step one has been to can be gone back to. Nothing is kept before the last button. A form that is used often is no
  place for this: there, steps are only in the way ([study](https://www.nngroup.com/articles/wizards/)).
- **Steps** (`.steps`): the order you take them in, each number in a ring, a hairline from one to the next.
- **Shelf** (`js/journals.js`): rows of one kind to choose from, however many there are: a small drawn face, the name in serif, one
  line that tells it from its neighbours. Above it one field and the few ways to order it, below it *Show more*. Never pages with
  numbers, and never a list that is fetched whole.
  The page *Find* (`js/find.js`) is the same shelf for things of every kind; each kind has a drawn sign in a ring where the journals have a face.
- **What goes back and forth** (`.goes`, `.thread`): your words to the right in a ring of sun, the world's answer to
  the left. Use it wherever a thing takes more than one exchange, and show an example of the exchange before it
  starts.

## The way in

The button does not wait for the world. It stands under the title as soon as the page can answer it, beside the line that shows
how far the world is; whoever presses it early is let in as soon as there is ground to stand on. The first picture of the ground
is rough and comes at once, the fine one follows in place, and nothing jumps. A page that comes back after the phone had put it
away shows the last picture and no title: it is a return, not an arrival.

What is still on its way has one sign, the sign of Open World: a ring with a point in it, whose line closes as the pieces arrive, in
the colour of the light. It breathes, so that one sees that it is at work while nothing comes for a moment. Beside it stand two or three
words, never a number: *Loading houses*. On the title it stands beside the button, in the world on the line of the hour (on a phone
below it), always at the same spot, and nothing moves when it comes or goes. It goes by what the picture really lacks, not by the
clock, never runs back, and shows in the world only when much is missing: whoever walks always has a piece or two under way, and that
is no loading. If nothing arrives for a quarter of a minute it goes, for a sign that never ends says nothing.

There is no second sign for loading anywhere. On a page, in a form, in a talk, in the list of layers the same ring stands before the line that
says what is coming, and turns, because there nobody knows how much is left (`data-tone="load"`). A picture that has not come yet has it in
its middle. A layer that is switched on and takes a while is named by the ring in the world, too.

What stands in for a thing that is still loading must not be taken for it. While the ground goes back to another year nothing of today is
shown in its place: until the old map is there the land turns to paper, and so does whatever no old map covers.

## The menu

One list, the same over the picture and inside every page (`#index`, `js/menu.js`). It was drawn anew on 29 December 2026,
because one had to go back to the map to get from one page to another.

| | Large screen | Phone |
|---|---|---|
| The button | top right, sign and word | lower right, under the thumb, sign and word |
| The list | a panel at the right edge | a sheet from the bottom edge, over a veil |
| The page | comes out to the left of the list, which stays | the whole screen; a bar at its foot has the same button on the same side |
| One step back | an arrow at the head of the page, with the name of what it leads to | the same arrow in the bar at the foot, where the thumb is; the phone's own Back |
| The way out | × on the very spot of the button, Escape, a click on the strip of world | × in the same bar, a touch beside the sheet |

- **Two ranks and no third.** What one comes for stands large, at most five of them (six for the keeper). What is needed now
  and then stands small below. No groups, no headings, no list inside a list: every page is one step from every other.
- **Each large entry says what goes on there at this moment**, in one line: what your avatar is doing, what you added last,
  how many sources are in the picture. That line is what one remembers of this menu. It is never a description that could stand
  there on any other day, unless there is nothing to tell.
- **Where one is** carries the sign of Open World, the ring with you in it, and the colour of the light.
- Two columns for the small ones on a phone, so that all of it stands on one screen from 640px of height.
- **Rings are for the keys.** Whoever opens the list with a key begins on an entry and sees the ring round it. Opened by a finger or
  the mouse, nothing is marked but where one is (`byhand`, `js/ui.js`): Safari would ring an entry that nobody chose.

What it rests on. In Nielsen Norman Group's study of 179 people a menu that is hidden was used by 57 % on phones and by 27 % on
large screens; shown in part, by 86 % and 50 %. Hidden navigation made people slower, on large screens by 39 % and more
([study](https://www.nngroup.com/articles/hamburger-menus/)). Their rules for sheets from the bottom: a visible way to close,
Back must work, never one sheet on another, short visits only ([rules](https://www.nngroup.com/articles/bottom-sheet/)).
Google Maps went from full pages to sheets that keep the map in sight in 2025. For what cannot be used yet: show it, and say
why and how to get it ([Smashing Magazine](https://smashingmagazine.com/2024/05/hidden-vs-disabled-ux)). Targets are 44px where a
finger is meant; WCAG 2.2 asks for 24.

## The way back

*Back* is one step, whoever is asked: the arrow on the page, the arrow in a panel, the browser's own button and the gesture of a phone
all do the same (`js/back.js`). Until 31 December 2026 the arrow of a page led to the world, however deep one was in it.

- **A step is what one sees as one**: another page, a list behind a tile, an entry in it, the next step of a form, a card behind a card, and also
  what lies over a page. People expect Back to lead to whatever they took for the last page, and more so on a phone
  ([Baymard](https://baymard.com/blog/back-button-expectations)). It leads to the same place in the list, not to its beginning
  ([Baymard](https://baymard.com/research-articles/return-same-place)).
- **The arrow says where it leads**: *The world*, *What others wove in*, *All journals*. It stands at the leading edge, as the
  standard sign ([Apple](https://developer.apple.com/design/human-interface-guidelines/toolbars)); on a large screen at the head of the page, on a phone in the bar at its foot.
- **Up and Back are one here**, as Android asks for within one app, and the arrow never leaves the site
  ([Android](https://developer.android.com/guide/navigation/principles)). Out of it altogether leads only the browser's own button, from the bare world.
- **The way to the world** is another button, ×: from any depth, at once. A thing one was taken to from a page has the arrow back to that page on its card.

## The search

One field, at the top of the picture, for everything there is (`js/find.js`). It was drawn anew on 30 December 2026. Until then it knew
places only, and before anything was typed it offered up to four houses with mapped rooms by their distance alone, all with the same words,
and eight sights out of fifty at random.

- **Nobody is asked first what he looks for.** No scope beside the field, no form behind it called *advanced*. The kinds are pills
  on the page *Find*, after the question, with *All* chosen; the filters that follow are only those that make sense for that kind.
- **Signing in opens nothing here.** Whoever has an account has one pill more, *Yours*. A better search is no reward.
- **Before anything is typed the field shows what there is**, not what one typed last: near here and far away, of different kinds, and each
  row says why it stands there. A number is given in words (*Read about 511,000 times a year*), never as stars or a rank.
- **What is near is near.** Three famous sights at most, by lot, so that another click shows others. A house without a name is not offered.
- **Nothing moves under the finger.** The answers are drawn once; what the database adds comes below. The way to the page with the filters
  stays at the foot of the list.
- **A kind can be asked for**, alone or with a place: *castles near Vienna*, *playgrounds near me*, *people in Kraków*. The best known of
  our own list stand there at once, the nearest on the map below them, and last whatever is merely called like that. Where nothing
  of the kind is near, the best known of the world take its place, and the heading says so.
- **On its way is not the same as nothing.** Until an answer is there the list says *Looking*, and only then *Nothing found*.
- A layer and a page of the menu lie nowhere: they have a ring instead of the arrow, and no distance.

What it rests on. Nielsen Norman Group has seen for twenty years that hardly anybody opens an advanced search, that those who do
mostly use it wrongly, and that a scope chosen beforehand is forgotten and hides what one looks for; filters after the answers do the
same work. Baymard found the same in shops, and that kinds are best proposed while somebody types. Google Earth, Second Life and
iNaturalist, which come nearest to this world, all ended with one field over places, people and things. In Second Life visitors asked for
one thing more: that what is new does not vanish behind what is popular. So one row is always something that somebody left near by.

## Movement

Ease `cubic-bezier(.2, .8, .2, 1)`. A panel slides in 0.5 to 0.6s, a ring fills in 0.5s, a line of text changes in
0.2s. Whoever asked their device for less motion gets none.

## On a phone

- Upright, where you are stands at the top under the search. Everything one touches comes down to the thumb, from the bottom edge
  up: whom to thank, how you move and the menu, the hour, what you stand before with *Enter*, and over them the stick and the arrows.
- What one turns again and again stands in a strip in that same place, above the hour: the year of the time machine, the height of
  the water, the pace of a drop (`#dial`, a layer's `strip`). The panel of such a layer would cover the picture that it changes, so on
  a phone it opens only for whoever presses *More*. The strip has its own way to run and to switch off, and it is there again after
  anything that was opened over it. Until 30 December 2026 the panel was the only place, and whoever flew up or closed it needed four
  or five presses to find the year again.
- Indoors one walks: *Walk*, *Fly*, *Drive* and the arrows for height step aside until one is out again.
- Held sideways, the place stands top left, and all the rest in one row along the bottom. The heights of the right edge step aside.
- The name of the world steps aside for the search box, the ? for an entry in the menu.
- Everything that can be tapped is at least 44px high. The few smaller ones have that much room round them.
- The bottom line has one thing to tap. Its list opens as a sheet with its own ×.
- A page is one column and scrolls wherever the finger lands. A map in it must not hold the finger: up and down belong to the
  page, sideways and two fingers to the map (`touch-action: pan-y`).

## Before a new page goes in

- Does the middle of the picture stay free, or is this a page of its own?
- Is every name in the serif and every control in the sans?
- Is there one colour besides chalk?
- Does anything open or move by itself? Then it must not.
- Is it right at 360 by 640, at 390 wide and at 740 by 360, with a finger? Can the last button of the page be reached?
- Does it reach by the Tab key, and does Escape leave it?
- No style written into a tag: the page's safety line refuses it. Looks go into `css/style.css`.
