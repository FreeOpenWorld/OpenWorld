# Open World: how it looks, and why

The world is the picture. Everything else is its caption.

This file is the visual language of the site: what a new page, panel or button has to keep to so that it belongs. The
values live in `css/style.css` (the custom properties at its top); this file says what they mean. The drawn files
are in `brand/`.

## Where it comes from

Three sites that were judged the best of their kind, and what was taken from each.

- **Persepolis Reimagined** (Getty and Media.Monks; Awwwards Developer Site of the Year 2022, two Webby Awards 2023).
  A real place is the whole screen and the interface stays out of its way. A palette of three colours. The title
  waits while the place appears behind it, so loading is already arriving.
- **GitHub's profile page.** Who the page is about stands down the left: a face, a name, a few figures. Its parts are
  tabs across the top, with a count where a count says something. The avatar in the top right corner opens a panel
  down the right edge with everything that is yours, in short groups. This is the model for the menu and for the
  page behind it.
- **Nielsen Norman Group's research on menus.** Navigation that is hidden is used less than navigation that is seen,
  on phones and on large screens alike. So the things used all the time stay on the picture (a place to go, the
  layers, how you move, the hour), and only what is used now and then goes into the menu. The menu button carries
  the word Menu beside its sign, stands where people expect it, and opens a panel whose entries are plain names.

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
| Thing | 20 to 27px / 1.15, serif | a card, a tile, an entry of the menu, a row in a list |
| Text | 14.5 to 16px / 1.4 to 1.5, sans 500 | everything that is read |
| Fine | 12.5 to 13px / 1.4, sans, `--haze` | what may be skipped |
| Label | 10.5 to 12px / 1.2, sans 700, capitals, tracked 0.2em | a small line over a title, a group in a list, Soon on a tile |

**Rules.**

- Serif for what a thing *is called*, sans for what it *says or does*. A button is sans, always.
- Large serif is set tight: tracking -0.005em at 42px down to -0.022em at title size. Small capitals are set wide:
  0.2em.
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
data*), the words what one does here (*Explore. Live. Simulate.*). The way in shows both, one above the name and one below.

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
- **The one thing to do next** (`.ring.next`): chalk, 52px, capitals, an arrow. One to a screen at most.
- **Quiet** (`.quiet`): an underlined word, for the lesser choice beside a button.
- **Panel**: glass, a hairline round it, the edge towards the middle in sun. Layers come from the left, the menu from
  the right, a card stands on the right, whom to thank opens upward from the bottom line.
- **Page** (`#profile`): paper. Who it is about down the left, tabs across the top, the part you chose beside them.
- **Tab** (`.tab`): sans 600, underlined in sun when it is the one you are on, a count in a pill.
- **Tile** (`.tile`): a name in serif and a fold mark. One opens at a time, across the whole row. Whoever is not signed in
  sees only the tiles that work without an account, and one line that says what an account adds.
- **Steps** (`.steps`): the order you take them in, each number in a ring, a hairline from one to the next.
- **What goes back and forth** (`.goes`, `.thread`): your words to the right in a ring of sun, the world's answer to
  the left. Use it wherever a thing takes more than one exchange, and show an example of the exchange before it
  starts.

## Movement

Ease `cubic-bezier(.2, .8, .2, 1)`. A panel slides in 0.5 to 0.6s, a ring fills in 0.5s, a line of text changes in
0.2s. Whoever asked their device for less motion gets none.

## On a phone

- The same parts, fewer of them: the name of the world steps aside for the search box, the word Menu for its sign,
  the ? for an entry in the menu.
- Everything that can be tapped is at least 44px high.
- The bottom line has one thing to tap. Its list opens as a sheet with its own ×.
- A page is one column: who it is about in one line, the tabs in a row that scrolls sideways.

## Before a new page goes in

- Does the middle of the picture stay free, or is this a page of its own?
- Is every name in the serif and every control in the sans?
- Is there one colour besides chalk?
- Does anything open or move by itself? Then it must not.
- Is it right at 390px wide, with a finger?
- Does it reach by the Tab key, and does Escape leave it?
- No style written into a tag: the page's safety line refuses it. Looks go into `css/style.css`.
