# Open World

The real Earth in a browser window, built only from open data. Walk, fly, or pull back until you see the whole planet. The ground and the roofs are the aerial photo of the country you are over, wherever that country has opened one. 95 more layers are waiting as switches, and a stream of your own can be woven in.

**It is online: https://freeopenworld.github.io/OpenWorld/**

No installation and no server of its own: everything is plain files in this folder. You look around without an account. Only weaving in something of your own asks you to sign in.

## Open it

Use the address above, or double-click `index.html` in this folder. You need an internet connection and a browser with graphics acceleration on. It was tested in Brave on Windows, and in Firefox and Safari on a Mac and in the Safari of a simulated iPhone on GitHub's machines (`tests/browsers`).

A title comes first, and with it the button **Enter**; the map unfolds behind it meanwhile, and whoever presses early is let in as soon as there is ground to stand on. On a first visit three short screens follow, one question each: where to begin (your own town, a famous place, or any place you type), what is true of that place this minute (weather, sunset, how many layers of open data it has, what people left nearby), and how you would like to go about (on foot, flying, by car). Back and Skip stand in the corners. After that visit the title alone remains. You start above your own town, with the weather, sun and moon of this very minute. From there the whole Earth is open. An address that somebody sent you skips the title and opens at its spot.

The world never asks where you are. It uses your browser's location only if you allowed that on an earlier visit. Otherwise it takes the town your internet address points to, and failing that the city your clock is set to. If nothing can be read, you start above Dejvice in Prague, where this world began.

## Move around

| | |
|---|---|
| Drag | look around. From high above, a drag moves the Earth under you instead, and Shift with a drag looks around |
| W A S D or arrows | move, with Shift to go faster |
| E and Q | rise and sink |
| Scroll | zoom, all the way out to orbit |
| Double-click | go to that spot. From orbit it brings the spot into the middle and comes closer |
| Click on a thing | opens what it has to say and takes you to it |
| N | north up, with the middle of the picture kept where it is |
| F | switch between walking and flying |
| G | get into the car, or out of it. W and S are its pedals, A and D steer, Shift goes faster |
| Enter | into the house or the room before you |
| M | the menu, open or shut |
| Page Up, Page Down | one floor up or down, inside a house |
| P | show speed and detail numbers |

The scale on the right jumps between street, rooftops, city, country and orbit, and shows how high you are. Each jump keeps the spot in the middle of the picture where it is, and the street stop sets you down on it, so going up to orbit and down again brings you back. Zooming out and in again does the same. The line at the bottom is the day: bright where the sun is up at this place, dim where it is night. Slide along it to change the hour; **Now** brings back the present.

**Drive**, beside Walk and Fly, sets a small car down where you are. It follows the ground anywhere on Earth, houses stop it, and you ride behind it and can look round. On a phone the stick becomes pedals and wheel.

**The compass**, top right, shows where north is and turns you to it when pressed.

**Walk, Fly and Drive look for room.** Walk sets you down on open ground near the spot below you, facing the open view, never inside a hedge or a tree. Fly rises from a spot with open sky above it; from inside a house it first takes you out by the door you came in. Leave brings you out by that same door.

**The world as a plane photographed it** is a layer (*Aerial photo of this country*, on from the start). Switch it off for the drawn map.

**Something new** takes you to a thing somebody wove into the world that you have not seen yet: first among the streams that are on, then by opening one you have never opened. You stop where all of it can be seen, before its door if it is a home, and are taken round what arrives late and stands in the way. An avatar that is out and about is met on its way: it comes towards you, stops and says a word, and your eyes go with it when it walks on. A note left in a bush of a photographed city stands above the leaves. When you go on, nothing of it stays behind: the bar goes as you turn away from a door, and the card once you are kilometres off.

**Search the world** is one field for everything (`js/find.js`): a town or an address, a castle, somebody who lives here, a word out of a note, a layer, a page of the menu, or coordinates (latitude first, such as `50.10, 14.39`). You need not say which of these you mean. The key `/` leads to it.

Before you type it proposes. *Near here*: a few of the best known sights round the spot you are at, drawn by lot, the better known the more often; a house you can walk into; somebody who lives near, and what he does just now; something a visitor left. *Somewhere else*: places all over the world. Each has an arrow that shows which way it lies from where you look. How well known a sight is, nobody here counts: [QRank](https://qrank.toolforge.org) adds up how often the articles about it are opened in a year, in all languages of Wikipedia, and that stands beside it: *Castle. Read about 511,000 times a year*. The list came with the page, so nobody is told what was proposed to you.

It understands a kind, alone or with a place: *castles*, *waterfalls near Oslo*, *lighthouses in Portugal*, *playgrounds near me*, *people in Kraków*. The best known stand first; the nearest, however small, come from OpenStreetMap below them. The last row leads to the page *Find*, which is in the menu as well: there the same question can be narrowed, by kind, by near or far, and for what visitors left by sort and age. What is public can be found by its words, but not by who left it.

**Where I am now** asks your browser for your position and tells nobody else. As long as you stay about there, the address bar gives the spot only to about a kilometre, so an address you copy does not tell where you live.

**Layers** opens the switches. They slide in from the left, and a click anywhere else closes them again. The list is a list and nothing more: a row is a switch, and while its layer is on, one line of what it found. The small *i* in a row opens the layer's panel on the other side of the picture: what the layer is, what it says right now, its settings (the year of the time machine, how a stream is shown), where to see it, and whom to thank for it. A layer whose one setting is turned again and again (the year of the time machine, how high the water stands, how fast a drop runs) has it in a strip at the foot of the picture as well, with a button that lets it run, one that switches it off, and *More* for its panel: there one can walk and fly and turn it at the same time. A layer that has settings opens its panel as it is switched on, and while it runs it is named in the caption at the lower left, under the weather, so its settings are one click away without a trip through the list. The list follows the place: a layer that has nothing to show where you are steps back, and a line at the foot of the list brings all of them back. A layer whose source is free for personal use only says so in its row.

**The credits** at the bottom are one line: OpenStreetMap, and how many more open sources are in the picture. Point at it, or press it, and it opens into all of them.

**Every view has an address.** Once you move, the address bar holds your spot, and the layers that are on whenever they differ from the start, like `#35.67200,139.75000,1300,20,-45&on=timemachine,aerial`. Bookmark it or send it to a friend, and it opens exactly there.

**Both poles** can be stood on. Type *South Pole* or *North Pole* into the search. Every way leads north there, or south: walk over the pole and you go on straight while the compass turns. The height of the ice is measured, its look is drawn. In winter it is dark for months; the card of either pole offers its longest day.

## Solid houses, and houses you can walk into

Houses are solid. You cannot walk or fly through a wall: you slide along it. Roofs carry you, so you can land on one, walk across it, and fall off its edge. Passages under houses can be walked through.

Where somebody has mapped the inside of a house in OpenStreetMap (rooms, corridors, doors, each with its floor), the house is open. A **lit doorway** in its wall and a sign above it mark each way in. Walk through, touch the doorway, or press **Enter** in the bar below, which appears as soon as you walk up to a door and see it before you, and walks you in. From the air or at the wheel it appears only close by. The house you have just left is not offered again until you turn round to it. Inside, the same bar offers the next room (*Enter corridor*), lists all **Rooms**, takes you to the other floors with its arrows (on the narrowest phones the list does that), and lets you out by the door you came in with **Leave** (`js/enter.js`). You walk between the real walls and through the real doors, at a pace that fits the size of the room, and the rooms carry their names. **Stairs can be climbed** where they are mapped: a line of steps between two floors is built as it is drawn, and a room that is only marked as a stairwell gets flights that fit into it (`js/stairs.js`). The floor above is open over them, with a rail. Libraries, stations, shopping centres and universities are the most likely to be mapped. The National Technical Library, a short walk from where you start, is one. *Go to a place* lists the nearest houses you can walk into.

**What a house holds hangs on its walls.** When the house is known to Wikidata (a museum, a library, a gallery), the works that Wikidata says are kept there, and photographs from the house's own category on Wikimedia Commons, hang in frames on the walls of the floor you are on, each with a plate that names it, its maker and its licence. Only freely licensed pictures are used. Where nothing is known, the walls stay bare.

Roofs have the shape that OpenStreetMap gives them, and where nobody has written one down, a shape that fits the outline of the house and the part of the world it stands in. Churches have tall arched windows; mosques, temples and tombs have blind arches, and none of them storeys. A cathedral is mapped in dozens of parts of which none says what it belongs to, so the whole is asked (`roofs` in `js/worker.js`); the Taj Mahal, of which nobody says it, is known by its domes.

**A museum's own list goes first.** Where a museum has opened its own collection as data, its works hang in the very rooms, on the very walls and in the size its own records give. That is so for the National Gallery of Art in Washington: 1,025 paintings in 94 rooms. Elsewhere Wikidata knows the room of some works (the *Mona Lisa*, in the Salle des États of the Louvre), and those hang there; the rest hang where there is room.

**Windows.** A mapped room that touches the outer wall has windows. You see the real street through them, from the real floor, and daylight falls on the boards. Nobody has mapped where the windows are, so they are set as such houses usually have them.

**Names on the doors.** Inside a mapped house the name of a shop, an office or a reading room stands on a plate over its door.

**What people set down is solid too.** A model of a house, a gallery, a build from Minecraft: its walls stop you, its floors and stairs carry you, its roof keeps the rain off. Whoever set it down can switch that off on its card (*Its walls*).

**Nobody's server is asked to search.** What is mapped inside houses is gathered once a month for everybody by [FreeOpenWorld/rooms](https://github.com/FreeOpenWorld/rooms): some 330,000 rooms in 13,000 squares of the map, as small files that a browser fetches when somebody comes near. Roofs come from the files of the [Overture Maps Foundation](https://overturemaps.org). Until December 2026 every visitor's browser put these questions to the public Overpass servers, which volunteers run for the people who make the map. Now only a few layers ask them, when a visitor switches such a layer on.

**Bridges carry you.** The map says where a bridge is, and the land under it is a river or a valley. Each bridge near you gets a deck that runs from bank to bank, with a parapet and piers, and you can walk, drive and pass below it. In a city that stands as photographed the bridge is there already, and its deck is read from the photo. How high a deck really lies nobody has mapped: it is worked out from the land at both ends, so a bridge that rises to a hump in the middle is drawn too flat.

**Where the map is thin, the houses come from the air.** In much of India and many other places volunteers have drawn only a few of the houses. There the world adds the outlines that computers traced from aerial and satellite photos, gathered by [Overture Maps](https://overturemaps.org). They are asked for only in blocks where the map holds few houses, and only those that OpenStreetMap does not have. Their height is often a guess.

## A city as photographed, in 3D

Some cities have had themselves photographed from all sides and built into one textured surface: every roof, wall and tree as it stood that summer. Where such a model is open data and a web page may read it, the layer *The city in 3D, as photographed* shows it in place of the drawn houses and trees. It is on from the start, together with the aerial photo.

- **Open today**, each read live from the city's own server: **Prague**, **Helsinki**, **Hamburg**, **Lyon**, **Riga** (a part of the centre), **Melbourne**, some twenty towns of **Brandenburg**, among them Potsdam, and, houses only, **Rotterdam** and about three hundred cities and wards of **Japan**, Tokyo among them. From the air the city is itself. On foot it is the real place too, though parked cars and trees are frozen lumps, as in every model made from aerial photos.
- **On a phone** the pieces come fewer and with smaller pictures at first. A phone that shows for a while that it keeps up with ease gets them nearly as fine as a computer, and the picture itself grows sharper too, from 1.5 dots to a pixel of the page up to 2.25 (`js/main.js`, `tune`). What a device can carry is found out by trying and remembered in its browser; if the graphics card gives up, it goes back and stays there.
- **How it stays fast.** The model is a tree of pieces. What decides which pieces are drawn is how large they appear on the screen, so the picture holds about the same number at any height (70 to 90 on a laptop). Workers fetch and unpack them; the page hands the graphics card two a picture at most; pieces not looked at are forgotten.
- **It opens round you.** What stops you in such a city is its houses and nothing else. So that this can be seen and not only found out, everything that is no house (parked cars, hedges, the crown of a tree) is left out of the picture in a small round space about a walker and about a car, with a stippled edge.
- **Steps before a door.** Where a flight of steps in the photo leads up to the door of a house that can be entered, the whole house is lifted to its threshold, and its lit doorway stands at the head of the steps. One goes up them, and they stay in the picture (`js/indoor.js`, `stoop`). They are felt for once the photo is fine enough.
- **What steps aside.** The land is not drawn where a piece of the model is in the picture. Drawn houses and trees leave by the sixteenth of a block, once fine pieces stand over all of it. Until a piece has arrived, the drawn world is simply still there. Houses stay solid: what stops you is their outline.
- **It steps aside itself** while another map is laid on the ground (the time machine, parcels, a track), because the model would hide it, and when the aerial photo is switched off.
- **Another city is one line** in the table at the top of `js/mesh.js`, if its model is open data and comes in one of two forms: an Esri I3S scene service holding an integrated mesh (version 1.7 or later), or 3D Tiles, the open form that most cities use (`js/tiles.js`). Models that are only offered as downloads (Berlin, Polish cities) need converting and a place to host them first.

## Layers that know where you are

Wherever a country or city has opened its own data, the world uses it, and credits it at the bottom of the screen. Everywhere else a worldwide source steps in.

- **Time machine.** Old maps and photographs under your feet: Prague from 1791, and all of Czechia as its first flight saw it about 1953; the Netherlands on their newest maps of nearly every year since 1815, Switzerland for every single year since 1844; France from 1756, Belgium from 1712, Spain, Estonia and Norway on their old surveys; western Germany from 1836, Schleswig-Holstein from 1878, Saxony and Brandenburg on their map sheets, Hamburg street by street in every decade since 1925; from the air Berlin in 1928 and 1938, Vienna from 1938, Tyrol from 1940, Sardinia from 1940, Toronto from 1939, Japan from 1945, New York in 1924, 1951, 1996 and every second or third year since, and New Zealand since the middle of the nineties, put together flight by flight (`layers/flights.js`): Christchurch before the earthquake of 2011, two days after it, and built again. Under an old photograph the houses wear the roofs of that day. Anywhere else it looks for old maps that volunteers have pinned to the ground on Wikimedia Commons. Where houses have dates, only those already built stand up.
- **How old is each house?** From registers in Czechia and New York, and from OpenStreetMap everywhere else. Amsterdam is complete.
- **Aerial photo of this country**, on from the start. The survey's own photo in 25 countries and territories, whole or in part, on the ground and on the roofs of the houses; in the United States that of the state or the town where one is open (New York, a dozen states and Washington), and the government's everywhere else. Where no survey's photo is open, the world asks [OpenAerialMap](https://openaerialmap.org) whether somebody photographed this very town, from a drone or after a disaster from a satellite, and gave the photo away: Stone Town on Zanzibar, Kathmandu, Beirut, Nairobi and Fort Kochi in Kerala look like that. Each is looked at once, small, before it is shown: one full of clouds stays away, and so does one that was made for machines and is black to an eye. Elsewhere a satellite shows the land from high up. Near the ground the drawn map takes over there, bare land such as desert, rock and open country keeps the colours the satellite saw, and every roof takes the hue the satellite saw at that house (ten metres to a dot, so a hue and no more). The sharpest picture of the whole world that is open is that satellite's; anything sharper is a country's own photo.
- **Rings of growth**, **Where the water has been**, **The land without houses** and **Infrared eyes** work on the whole planet, and are sharper in Prague.
- **River levels** in nine countries, and the flow of any river on Earth by a click.
- **Property boundaries** in twelve countries, among them nearly all of Germany, four states of Australia and British Columbia. **Live cameras** on three continents.

- **What if the water rose** lays a sheet of water over the land at a height you choose, above the spot you look at or above the sea. It is a level and nothing more: no flow, no walls, no forecast. The address bar carries it, so a link shows the same water.
- **Follow a raindrop** lets a drop fall where you are looking and rides along with it: down the slope, filling every hollow until it spills, into the first stream, and from there down the rivers of the map to the sea. From Dejvice that is 884 kilometres by way of the Vltava and the Elbe to the North Sea. It works on every continent, and says so where water has no way out. The way is worked out in the browser, in a few seconds, from the terrain and from the direction in which OpenStreetMap's rivers are drawn (`js/runoff.js`). It knows nothing of drains, pipes and pumps.

## Good switches to try first

1. **AIgorithmic Butterfly Effect**, the first of the *Streams woven in*, at the end of the list. Each mark left in that artwork is a butterfly that set out from Prague. Choose *come to me*, or let it take you to the nearest one.
2. **Time machine**, then **Watch the place grow**. Try the signs to Paris, Bern and Tokyo.
3. **Trams, buses and trains**, with **Street lamps** in the evening.
4. **Edges of the continental plates** with **Earthquakes** and **Volcanoes**, from orbit.
5. **Photos where they were taken**, then walk among them.
6. **Radio whispers** and **World radio** from orbit.

Every switch shows its source, its licence and signs that take you to good spots to see it.

## Weave in a stream of your own

A stream is anything of yours that was never meant for a map: your posts, your photos, the places you mapped, a feed, a note. Press **Sign in**, or **Weave something in** at the foot of *Streams woven in*, and sign in with Google. Then choose a way:

| Way | What you give | What appears |
|---|---|---|
| Posts on Bluesky | a handle | a butterfly for every post |
| Posts on Mastodon or Threads | a full account name, like `@name@mastodon.social` or `@name@threads.net` | a butterfly for every post |
| Nature recorded on iNaturalist | a user name | every plant and animal where it was met |
| Photos given to Wikimedia Commons | a user name | photos with a position stand there, the others fly |
| Places mapped in OpenStreetMap | a user name | a sign wherever that person improved the map |
| Articles worked on in Wikipedia | a user name, with the language in front for any but English: `cs:Name` | each article at the place it is about |
| Music listened to, by ListenBrainz | a user name. ListenBrainz is an open diary of listening that Spotify and others can write into | a butterfly for every song |
| Work done in the open on GitHub | a user name | a butterfly for whatever was pushed, opened and released lately |
| A feed or a table on the web | the address of a blog, a podcast, a newsletter, a Google Sheet published to the web | placed where it carries a position, butterflies otherwise |
| A 3D model | the address of a `.glb` file on the web | the model itself, standing where you were looking |
| A note, left right here | a few words, and a link if you like | a page standing at the spot you are looking at |
| Pictures, as an exhibition | links, one to a line: a picture or a whole folder shared from Google Drive (*Anyone with the link*), a category on Wikimedia Commons, or the address of any picture on the web. Or pictures from this device, one, several or a whole folder | boards in a ring where you stand. Pictures from the device that carry their position inside them (most phone photos do) stand where they were taken |
| An avatar that lives here | a name; the copy of your data from almost any service, if you like; an address | a small person with a home and a mind of its own, and a journal to read. See [Avatars](#avatars) |
| A simulation of your own | a few rules, chosen in a form: what there is, how it begins, what becomes of what | a square of the real map on which it runs, for everybody you show it to |
| Furniture for a house | pieces from a list of 28 | rooms you can walk through, in up to six layouts to compare |
| A file from this computer | RSS, Atom, JSON, CSV, GeoJSON, GPX, a list, a text, a 3D model (`.glb`), a Minecraft build (`.schem`, `.schematic`, `.litematic`, `.nbt`) or a whole Minecraft world (its folder, a `.zip`, or the `.mcworld` of a phone or console), a city from Cities: Skylines II | the same as a feed; a text becomes one page, a model stands where you were looking. You can also drop the file or the folder onto the world |
| The copy of your data from Instagram | the `.zip` files it came in, all at once, or the folder it was unpacked into | every picture and film of your posts, stories and reels laid out small; what you pick hangs as an exhibition, with its words, and at its place where Instagram knows it |

- **Private or public.** Each time you weave, you are asked who may see it. *Private* is for you alone, on every device you sign in on. *Public* puts it in the list of streams of every visitor, with a name of your choice beside it. You can change your mind at any time in your profile (your name, at the top), and take the stream out again there.
- **By link.** The third choice, in your profile: whoever has the address of the thing sees it, signed in or not, and it is listed nowhere. Copy the address there and send it. Whoever opens it is set down where the thing can be seen, also when houses stand round it. Switch it off and the address opens nothing more. It works for pictures and models chosen as files as well, see the next line.
- **What is kept.** For a stream from an account or an address, only the name or address you gave, the title, your choice of private or public, and the spot you stood on. The posts and photos themselves are read afresh from their home each time. Notes are kept as you wrote them. A file stays in the browser you chose it in. Only if you show the thing to others, by link or publicly, are its pictures or its model copied to a store of their own (Firebase Realtime Database, in Belgium), and they are taken out of it again when you make it private or remove it. There is room for about 20 MB from each person. Pictures are made smaller before they go, and lose what the camera wrote into them.
- **Things that carry a position** are set down where they belong, and tracks are drawn on the ground. **Everything else becomes a butterfly**, with a wing pattern drawn from its own words. At first they all stay around you. Let them go, and each one starts from where you stood on the day it was written, and wanders off at the pace of a real one.
- **Each thing is shown as what it is.** A thing with a place is a sign there. A note is a page standing at its spot. A text (a letter, a report) stays whole and becomes one page where you wove it in, to walk up to and read. Pictures without a place become an exhibition: boards in a ring. Only what is left becomes butterflies. A list is still a list: lines that begin with a dash or a number, or a column of short lines.
- **What a machine wrote becomes a cloth.** A system log, a stack trace, a dump of data is not a page to read. It is woven into a cloth that hangs between two poles where you stood: its lines are the threads, errors glow red, warnings amber, times silver. The card tells what it is made of and keeps the full text folded away.
- **Google Photos albums** cannot be read by a web page: Google gives album links to no site but its own. Share the pictures from Google Drive instead, or choose them from the device.
- **Shown as.** In the panel of your stream (the small *i* in its row), or in your profile, you can ask for another form: butterflies, signs in a ring, an exhibition, pages, a cloth. When you weave you can also say it in plain words ("as an exhibition, public"); the page listens for a few words, and passes anything else to an AI if you have connected one.
- **A 3D model** is read by the page itself and lit by the same sun as everything else. Its size, the way it faces, its height above the ground and a little life (standing, turning, floating, or wandering about and resting at night) are set where it stands: click the model, and its card holds the sliders. The same are numbers in your profile. A model from a file stays in your browser; one given by its address can be public, and any place that lets other pages read the file will do (a public GitHub repository does, by the file's raw or jsDelivr address). Read: plain `.glb` files with colours, one picture per material (holes in a picture stay holes) and colours per corner. A model of hundreds of parts is gathered into a few as it is read, so it costs the graphics card little. Not yet: moving skeletons, and files packed with Draco or Meshopt. For those, for other formats and for models that are too heavy there is the workshop, see below.
- **A model that moves.** A `.glb` that carries movements (a skeleton, or parts that turn and slide) plays them. Its card has a list of them, *It moves*.
- **An exhibition has three places to hang.** Boards in the open; a gallery with a door, a skylight and white walls, as large as the pictures need; or the facade you are looking at. Inside a mapped house the pictures hang on its own walls. *Where they hang* on its card or in your profile changes it.
- **Furnishing.** *Furnish a house* opens a panel with sofas, beds, tables, a kitchen, a piano and the rest, in their usual sizes. Choose one, drag it along the floor, turn it, colour it. *Another layout, from this one* copies the room so that two ideas can be compared; whoever visits switches between them on the card.
- **A build from Minecraft** is read in your browser from the file that WorldEdit, Litematica or a structure block writes, and stands one metre to a block, in plain colours. A **whole world** can be brought too: choose its folder (under `saves`) or that folder as a `.zip`, say which spot of it and how much land, and that piece is cut out, its caves without daylight closed, and laid on the ground before you. Worlds of the Java edition are read from version 1.8 on. Those of the Bedrock edition (phones, consoles, Windows) are read from the `.mcworld` file the game exports, and its builds from `.mcstructure`.
- **A city from Cities: Skylines II.** The game's own saves are closed. The free mod [Carto](https://github.com/taipei-native/Carto) writes a city out as GeoJSON; choose those files and its houses and roads are set down as a model. How high a house is Carto does not say, so that is worked out from what kind of house it is and how many live or work there. Tried with a made-up city only, not yet with a real one. The first Cities: Skylines is not read.
- **A simulation of your own.** A square of the real map is cut into cells. What stands there comes from the map: woods, meadows, streets, houses, waters, the slope of the ground, and the wind of this minute. A handful of rules say what becomes of what. Eight are ready to begin with: a fire in the wood, a town left to its plants, a cold, a rumour, lava, the Game of Life, frost, three that chase each other. Change the kinds, the rules, the size and the pace, and watch it in a small picture before you set it down. Chance is thrown with a seed, so everybody sees the same runs. The rules are data and never code (`js/sim.js`), and it is a game, not a forecast.
- **An avatar from your own data.** Any copy of your data can become somebody who lives in this world by itself. See [Avatars](#avatars).
- **Versions of a model.** One design drawn several ways (a house as it stands, with the extension, with the other roof) can share one spot. Add the further versions in your profile, each by its address or, for a model kept in the browser, as a file. They stand there one at a time; whoever looks at the model switches between them on its card, and the version you chose last is the one a visitor meets first.
- **The world does not fill up.** Everything woven in passes through one curator (`js/crowd.js`). The picture holds a fixed number of woven marks, however many there are; where several fall on one spot, one stands for all and says how many; every weaver gets a first mark in before anybody gets a second; and what you have not seen comes before what you have. A thing counts as seen once you have opened it or stood by it; that is remembered in your browser only, as check marks, and sent nowhere.
- **Notes people left.** Every public note stands in the world for every visitor, as part of one layer that is on from the start.
- **By neighbourhood.** A public thing names the squares of the map it stands in, some six kilometres wide. A browser asks for the newest ninety things of the whole world once, and then for whatever stands in the nine squares round you, each once in ten minutes. So nothing that stands where you are is ever left out, however much the world holds elsewhere (`js/weave.js`).
- **Talking about what was left.** Whoever is signed in can answer a public thing from its card: *Say something here* puts words beside it for every visitor, under a name; *Write to* sends a letter that only its writer and the person who left the thing can read. Nothing goes by post: a number beside your name, at the top, says letters wait, and you read and answer them in your profile. What you wrote you can remove; the owner of a thing can remove what was said beside it.
- **The keeper.** One account looks after what stands in public. A visitor who finds something wrong tells the keeper from the same sheet. The keeper's desk (a part of the keeper's profile) shows those reports, the public shelf and the public words, and can take a thing off the shelf (it stays its owner's, private), remove a note or remove words. It cannot read letters or private streams.
- **Also kept with your account:** one private entry that holds whether the welcome has been shown. Deleting the account deletes it too.
- **Your profile.** The menu leads to pages of your own over the world, with room to work in. *What you wove in* lists every thing of yours and opens each into what can be changed: its name, private or public, the name shown beside it, how it is shown, where its home is. A note can be reworded, given a link, moved to where you are looking or taken out by itself; so can each picture of an exhibition, and more pictures can be hung. *Letters* shows the threads on one side and the one you are reading beside them. *Account* holds the name you sign with, the welcome, the AI, what this browser remembers of what you have seen, the side of the stick on a touch screen, signing out and deleting the account. Every change is kept the moment you make it. A thing of your own also says so on its card in the world, with *Change it*, which opens the profile at that thing.
- **Your account** is your Google name and picture, nothing more. In your profile, under *Account*, you can sign out, or delete the account together with everything you wove in. *Save as a file*, in the menu, keeps a copy first: opened again later, here or on another account, it offers to put back what is no longer on your shelf, each thing private until you say otherwise.
- **A path through a life.** The places somebody lived, learned and worked, in the order of the years (`js/path.js`). At each stands a page to walk up to and read, and a thread of light runs from one to the next. Write the stations down, or take them from the copy of your data that LinkedIn or Facebook hands out. Each name is looked for in the town you give, on OpenStreetMap (through Photon) and then on Wikidata, and its station stands at that very spot (`js/seek.js`). No field has to be filled in: one press looks for all of them once and lays the path down. What was not found stands at the likeliest spot, in the middle of its town or beside the station before it, and says on its page, on its card and in the list that it is a guess; under *What you wove in* another answer can be chosen, the pin put down by hand, or the guess called right. Whoever wants to look the places over first can. What you have begun waits in the tab until it is set down. Of LinkedIn's copy only the lists of jobs, schools, certificates, prizes, posts and visible recommendations are opened, of Facebook's only the schools, jobs and towns of the profile.
- **Instagram, Facebook, TikTok, LinkedIn and Spotify** let a page read what you posted there only after they have approved that page, and this one is not approved by any of them. Until then, ask them for the copy of your data that they must hand you, in the JSON format, and choose that copy here. What a copy holds besides posts, stories, reels and their pictures (messages, comments, what you archived or deleted, lists of people) is never opened. The reader for Instagram was made after a real copy of December 2026; those for Facebook and TikTok still follow their own descriptions.

A public stream appears for everybody at once, and nobody reads it first. Every visitor who is signed in can tell the keeper that something is wrong with it, and the keeper can take it off the shelf from the keeper's desk.

To build a stream into the world for everyone, add one block to `layers/streams.js`. The Butterfly Effect there is the example, and the tools are described at the top of `js/weave.js`.

## Avatars

An avatar is a small person who lives in this world by itself, whether or not anybody looks. You say who it is and where it lives. What it does with its days it decides for itself. It is made in five steps, in a panel beside the world.

1. **Who is it?** A name, up to three words for its nature (curious, calm, homely, a night owl), what it likes, a wish if it has one. It can begin from the copy of your data that a service must hand you: LinkedIn, Instagram, Facebook, TikTok, X, Spotify, YouTube, Netflix, Letterboxd, Goodreads, StoryGraph, Strava, Reddit, Claude or ChatGPT. A copy is read in your browser and sent nowhere, and only the files named in `js/traits.js` are opened: never messages, contacts, searches, logins or payments. Beside each proposal stands where it comes from.
2. **How does it look?** Asked, not guessed. Only the coat takes the colour that comes back most in your pictures.
3. **Where does it live?** *Look for an address*, or *Create new*. In a house whose rooms are mapped it lives in those very rooms. In any other a flat is laid out behind the front, with its door onto the street. *Create new* sets down a small house of its own. If it goes to work, you say where and when; places it should see can be shown to it.
4. **What is it like inside?** The colours, and what hangs on the walls: certificates, records, film posters, pictures, a map of its places. The furniture can be moved.
5. **Who may meet it?** Only you, whoever has its link, or every visitor. Others see where it lives and when it is out, so do not give it your own house.

**A mind of its own.** Each morning it wakes in some mood, with what it has missed lately (something new, people, air, something to think about) and with the memory of every place it has been to. Those it took to it goes back to; those it did not it never sees again. Out of that it makes its day, now and then against its plan (`js/life.js`).

**A sense of space.** At home it sits on the sofa with its back to the backrest, at the desk with its hands on the table, before the television while it watches a film. From one piece to the next it walks round the furniture and through the doors (`js/within.js`, `js/home.js`). *Walk along* on its card takes you with it: through its rooms, out of its door, and never through a wall; where it takes the tram you fly ahead to its stop (`js/folk.js`).

**Whoever you are taken to is there.** An avatar at work, over a coffee, in a museum or on a tram is indoors or away, and nobody could see it. So it comes out to whoever is brought to it, or waits before its door on foot: it stands there, greets, and if you walk along it shows you round, to some place near by and back, says goodbye and goes in again. That is between the two of you. Everybody else sees it where its day has it, its journal knows nothing of it, and if it is late afterwards it catches up. One that works on a square or in a park is there for all to see. Only one that sleeps does not come to the door.

**Its journal** is in the menu, under *Journals*: a page for every day since it moved in, written by the avatar itself and in the voice of its nature. A curious one asks, a shy one is short, an orderly one looks at the clock, a dreamy one loses the thread. It says how it woke, where it went and why, how that was, how it felt, what it noticed, and what it has in mind for tomorrow. What can be known in it is true: the places, the hours, how often and how far, the weather of that day, the moon, the length of the day. What it thinks about that is its own, out of some five hundred sentences (`js/diary.js`). Beside the text lies a small map with the way it took. Move along the day, play it, or touch a place in the text to see it on the map and go there (`js/journal.js`, `js/atlas.js`). Nothing of it is stored, and it reads the same for everybody. Whoever has no avatar reads those of the avatars near by, or, where nobody lives, a page that could be from there.

**All journals** stand on one shelf, and the way to it is at the head of each (`js/journals.js`). Whoever has no avatar and has nobody living near opens *Journals* on this shelf, at the newest. There one goes through those near here or through the newest all over the world, or looks for one by the beginning of a word of its name, its town or what it likes, with or without accents; and *Surprise me* draws one by lot. It shows two dozen at a time and asks for no more than those, so it works the same with a few and with many thousands. The squares next to the spot are asked about first and what lies further out all at once, and whoever is certain to be the nearest stands there meanwhile: nobody looks at an empty shelf because the line is slow. At the foot of every journal stand those of the next neighbours, so one can go from door to door. So that it can be found, the beginnings of its words are kept with every avatar that is open to everybody, and go when it is made private.

With an AI of your own connected you can ask it something: the AI gets what stands on its card and nothing else.

**How it can live without a server.** Nobody computes its life. A day follows from the avatar itself, from the date, from the clock of its town and from the days before, back to the one it moved in. So every browser works out the same, for as many avatars as there are, its journal can be read back to the first page, and nothing is ever written to the database. The ways through the streets are found in the map that is there already (`js/worker.js`).

**How many there can be.** An avatar is kept under the square of the map its door lies in (a tile of zoom 14). A browser asks for the nine squares round it, and for sixteen more if few live there, never for the whole world, and each square once in ten minutes. What a house looks like inside is fetched only when somebody comes near. Of those within a kilometre the nearest sixty are drawn (28 on a phone), as one body the graphics card moves (`js/figure.js`). So neither the picture nor the free database notices how many live in other towns.

## The workshop: any 3D model, made ready with Blender

The page reads plain `.glb` files. Everything else goes through the workshop first: other formats (`.fbx .obj .ply .stl .usd .usdz .abc .blend`, and `.gltf` or `.glb` files that are packed), models that are too heavy, models with pictures that are too large. It is a script that runs inside [Blender](https://www.blender.org/) on your own computer, without Blender's window. It uses no network and touches nothing outside its own folder. Names in a model file that point elsewhere (a drive, a share, a web address) are made harmless before Blender reads it, also where they lie packed in a binary USD file or a packed `.blend`.

1. Have Blender on the computer (tried with versions 5.3 and 5.4). On Windows, a copy in a folder `BlenderSoftware` beside `workshop/` is found by itself; so is an installed one.
2. Double-click `workshop/start-workshop.bat`. A window opens and stays open. On another system, run `blender --background --factory-startup --python workshop/workshop.py` yourself.
3. Put a model into `workshop/in`. A model that needs other files (pictures, `.mtl`, `.bin`) is dropped together with them, as one folder or one `.zip`.
4. A little later its `.glb` lies in `workshop/out`, and the original has moved to `done`. What could not be converted moves to `failed`, with a note beside it that says why.

What it does to a model: more than 300,000 triangles are thinned to that; pictures larger than 2,048 pixels are made smaller, and only the colour picture is kept; a skeleton is stood as its first movement begins and the movements are left out (a plain `.glb` with movements needs no workshop: the page plays it as it is); several hundred parts are joined; a heavy mesh with flat faces is smoothed where the faces meet at less than 40 degrees, which makes the file three times lighter. The numbers stand in `workshop/settings.txt`, and a `settings.txt` inside a dropped folder counts for that folder alone: `tall = 9` makes the model nine metres tall, `scale = 0.01` mends a file drawn in centimetres. `workshop/out/results.txt` lists what was made, with triangles, parts, pictures and size in metres.

The workshop keeps running until its window is closed. It starts a fresh Blender for every lot, and starts again by itself when `workshop.py` is replaced by a newer one.

## The menu, what you can do, and making things with words

- **The menu** is one list, the same over the picture and inside every page. On a large screen its button is at the top right; the page you choose opens beside the list, and the list stays, so that every page is one step from every other, with a strip of the world in sight. On a phone the button is at the lower right, under the thumb, and the list comes up from the bottom edge, over the picture and over a page alike. Four entries stand large, each with a line that says what is going on there just now; the rest stands small below them. The things used all the time are not in the menu; they stay on the picture. `js/menu.js` holds the list and the world's own pages, `js/profile.js` the page itself and the parts that are yours. Why it is built this way is in [DESIGN.md](DESIGN.md).
- **Away and back.** A page that is minimised while it opens goes on opening, and stands ready. What was under way when a phone's screen went dark is asked for anew when somebody is back. The screen stays on while one flies, walks along with somebody or watches a day go by. And if the phone has thrown the page away meanwhile, or it is loaded anew, it comes back to the same spot with the same page open, behind the last picture (`js/awake.js`).
- **Back** on a phone closes what is open (the menu, a page, a card, the layers), one thing at a time, and only then leaves the site (`js/back.js`).
- **Report a problem** needs no account. The page takes the words, a picture if one likes, and what helps to find the fault again, which it shows first. The report becomes an issue in this repository within a day, and the page says later what became of it (`js/report.js`, `js/trail.js`; the way behind it is in `server/reports/README.md`). A title that is stuck has a button *Tell us* for the same.
- **What you can do** is a page of tiles, the same for everybody. One opens at a time and says how the thing goes. Without an account four of them can be started (drive, see what others left, follow a raindrop, go back in time); the others are grey, can be opened and read, and end in *Sign in to do this*, which leads back to that very tile. The list is `THINGS` in `js/guide.js`: `open: true` for what needs no account, `steps` or `talk` for how it goes, `know` for what only the AI is told, and `soon: true` until it is built.
- **Make it with words.** Describe something that should stand somewhere ("a tribute to the lighthouse keepers, in the middle of the harbour square") and it is built from simple shapes, set down at the place you named, and you are taken to stand before it. Then say what should be different, on the page or on the thing's own card in the world: taller, in bronze, twelve round it. There are twenty shapes (among them a star, a heart, a crescent, stairs, a bowl, a helix). Give the address of a picture (`https://…`, a shared Google Drive file works too) and it hangs on a board beside the thing, up to eight; say *no pictures* to take them down. A picture is fetched from its address each time the thing is built, so it must be one that other websites may read. The box opens once the visitor has connected an AI of their own (an OpenRouter account, free to open), which designs the plan. Should that AI fail, the page reads the words for what they are about and composes a plan itself (`js/make.js`), and says so. A plan is a short list of shapes and is kept on the shelf with the thing, so it follows you to every device and can be opened to every visitor. It is read with care whoever wrote it: only known shapes, every number within bounds, nothing run.
- **An AI of your own.** The site has none. A visitor who has an OpenRouter account connects it with one click (OAuth with PKCE: no key to copy, no server of ours). Their browser then asks a free model there directly: to design what was described, to answer how something is done here, to write the rules of a simulation, or to read a wish. Each connection makes a key in the visitor's own OpenRouter account. It is asked for with a limit of one dollar and an end after ninety days, lies encrypted in the browser, belongs to the account that connected it, and is forgotten at *Disconnect* and when that account signs out. No page can delete the key at OpenRouter itself: *Disconnect* says so and links to that very key. Free models differ from one moment to the next, so they are asked with care (`AI.ask` in `js/guide.js`): without thinking first, which brings an answer within seconds; a second one if nothing has come after sixteen seconds; and each is shown a worked example. A question is answered from the tiles of *What you can do* as they stand on the page, with the button it is about under the answer. An answer is never run, and it can never make anything public.
- **The welcome.** The first time somebody signs in they are shown one screen about private and public, and from there the tiles. It is shown once per account, on whatever device (the account remembers it).
- **Plus.** Open World is free. A few things cost its keeper storage or work and will be part of Plus: larger exhibitions, public 3D models, more versions of one model, more installations made from words and more simulations of one's own. Nothing is on sale yet: `OW.plan.preview` in `js/guide.js` is `true`, and while it is, everything that works is open to everybody. The limits per plan stand in the same line.

## Good to know

- **Some things need a website.** *Weather balloons in flight* and *Railways in detail* refuse pages opened from a disk, and so does Google's sign-in. They work at the address above.
- **Starlink swarm** comes from a list that CelesTrak gives out once every two hours. If you clear the browser data in between, wait a little.
- **What is real and what is not.** Streets, building outlines, terrain and everything in the layers are real data. So are roof shapes, wall and roof materials and heights wherever OpenStreetMap has them, and the rooms, doors and floors of the houses you can enter. Where an aerial photo is on, what you see on the ground and on the roofs is the photo itself: the roofs read it from straight above, so a tall house can wear its picture a few metres off. Over a photo the trees keep their leaves all year, because the photo was taken in summer. Invented to fill the gaps: facades and windows, the trees in parks, a roof shape where none is mapped, and the height of a house nobody has measured (it takes the usual height of the measured houses round it). Inside a house the height of a storey, the colours, the ceilings and the places of the windows are invented, and a room without a mapped door gets one towards the corridor. A house without a mapped entrance gets one, and its sign says so. A butterfly's journey is invented too: only its words and its birthday are real.
- **The far north and south.** Map tiles end at 85 degrees. Beyond, the land is drawn from measured heights (`data/poles.js`), as snow and sea ice; how far the northern ice reaches is invented, it changes every week. No house is mapped at the South Pole, so its station is a sign.
- **Thin places.** Where few volunteers have mapped, towns have fewer houses and layers have less to show. The world says so instead of pretending.
- **If the picture stutters**, the world lowers its own detail after a few seconds, checks whether that helped, and takes the step back if it did not. If your graphics card resets, it picks up where you were.
- **What is still on its way.** You are let in as soon as there is ground to stand on, long before everything has arrived. A small ring with a point in it closes as the ground, the houses and the city in 3D come in, on the title and beside the hour, with two or three words that say what is coming; when it is closed it goes (`js/coming.js`). In the world it shows only when much is missing, as after a flight to another town.
- **Roofs and interiors arrive a moment after the houses.** They are asked from servers that volunteers run, one question at a time and only while you are low and unhurried, and every answer is kept in your browser for eight days. If no server answers, nothing breaks: roofs stay guessed and houses stay shut.

## How it looks, and why

The world is the picture and the interface is its caption. It keeps to the edges, so the middle stays free. The whole visual language, with its typography, the name and its sign, and what a new page must keep to, is written down in **`DESIGN.md`**. In short:

- **Two voices.** An atlas serif, Old Standard, says what places and things are called. An instrument sans, Sofia Sans, gives readings and controls. Water is set in italics and land upright, as on a map.
- **The name** is always two lines with one stroke through both: the stem of the p is the last stroke of the W (`.wordmark`; drawn by `brand/make-name.py` into a font of its own and the files in `brand/`).
- **One shape.** The ring: every button, switch and marker, the reading on the height scale, the handle on the day line. A ring that is chosen fills from the middle, like an iris opening. The ring with a point in it is the sign of the site (`favicon.svg`).
- **One colour** besides chalk white: the colour of the sunlight where you are. Straw at noon, amber at the golden hour, silver at night.
- **A place is announced when you arrive**, in large letters for a few seconds, the way a film titles a new scene. Nothing else moves unless you did something, and nothing opens by itself: whom to thank, at the bottom, opens at a click only.
- **The picture is treated like film:** soft edges, a little glow round bright light, darker corners. Its grain is only as much as keeps the sky from showing bands.
- **Photographed where it can be, drawn where it cannot.** Nothing brings a place home like its own roofs, lawns and tram tracks, so the photo comes first. The walls are still invented, and beside a photo they are kept plain, so they do not shout over what is real. The drawn map remains one press away, and it is what you see wherever no country has opened its photo.

## How it is published

The folder is the website. It lives in the repository [FreeOpenWorld/OpenWorld](https://github.com/FreeOpenWorld/OpenWorld), and GitHub Pages serves the `main` branch as it is, at no cost. To publish a change, commit it to `main`. In `index.html`, every file name ends in `?v=` and a date: replace that date everywhere in the file when you publish, so returning visitors never get a mix of old and new files.

`https://ranaji10.github.io/openworld-test/?b=<branch>` runs the world from another branch of this repository, to try a change before it goes live. Test builds have an address of their own since 27 December 2026: a test build is unpublished code, so it does not run where visitors are signed in. Nobody can sign in at the test address, so what needs an account is tried in the sealed browser (`tests/sealed`) or after publishing. `dev.html?b=<branch>` on the site itself only sends on to that address. The page there is a copy of the loader (`js/dev.js`; when it changes, copy it to `openworld-test/dev.js` in the repository `ranaji10/ranaji10.github.io`), and it opens one thing only: the newest commit of a branch that exists in this repository right now, fetched by the full hash of that commit. A commit can also be named by its hash, if a branch stands at it. Anything else is refused: another repository, a commit in somebody's fork, an old version no branch points at. So delete a branch once it is merged; while it exists, its version can still be opened this way. Add `&first` (or `?first` on the site itself) to be shown the way in again as on a first visit.

**Accounts and the shelf of streams** are the only part that is not a plain file. They live in a Firebase project, `open-world-earth`, on Google's no-cost Spark plan, which has no billing account and so cannot charge anything: if a free quota runs out, weaving pauses until the next day. Sign-in is Firebase Authentication with Google as the only provider. The streams are documents in Cloud Firestore, kept in the European Union. The files of pictures and models that are shown to others lie apart, in a Firebase Realtime Database in Belgium, because that has a free allowance of its own: a rush on files can use that up and the shelf still answers. Who may read and write what is decided by the rules in `firestore.rules` and `store.rules.json`; the copies in this folder are for reading, and the ones that count are published in the Firebase console. (`store.rules.json` is written by `tests/tools/make-store-rules.mjs`; change that and not the file.) The rules also name the keeper, by the account's Firebase user id (Authentication, Users, in the console): put your own there. `privacy.html` says in plain words what is kept and who can read it. The block `firebase: { … }` in `js/config.js` only names the project. It is not a secret. To run a copy of this world with accounts of your own, create a Firebase project, switch on Google sign-in, Firestore and, for files, a Realtime Database, add your site's address to the authorised domains, publish both sets of rules and put your project's block there (`files:` is the address of the Realtime Database; leave it out and files simply stay private). Without that block the world works as before and simply offers no sign-in.

**Giving money.** *Support this* in the menu leads to a payment page of Stripe (`support` in `js/config.js`), and so does the *Sponsor* button of the repository (`.github/FUNDING.yml`). The page sends nothing there and keeps nothing about it.

**Reports of faults** go from the page to a small server of ours at Cloudflare, and a job at GitHub makes issues of them (`reports` in `js/config.js`; `server/reports/README.md`). There is no secret in it. In a copy of this world leave `reports` empty, and the page offers mail and GitHub instead.

**Plus**, more room for a small sum a month, is built and not on sale (`selling` in `js/config.js`). What it is, what stands ready, and what has to be done before it is sold is in `server/plus/README.md`.

**Before you earn money from it**, open `js/config.js` and change `commercial: false` to `commercial: true` (`selling: true` does it by itself). That hides the seven layers whose sources are for personal or non-commercial use only, leaves out the river levels of Poland and the aerial photo of Queensland, and takes the weather from a service that allows paid use. *Before anything is sold* in `licences/CHECKED.md` says whom to ask first:

> Trams, buses and trains · Aircraft overhead · Radio whispers · Rain radar · Clouds from space, live · The air you breathe · Wind you can see

Several other layers come from map servers run by volunteers or by public agencies. They are fine for a personal site. For a busy one, check each source's rules first. All of them are listed in `SOURCES.md`.

## How it is kept safe

GitHub Pages serves plain files and sends no headers of our own, so what protects a visitor has to be in the files.

- **The safety line.** `index.html` and `privacy.html` begin with a `Content-Security-Policy` line. The world runs script *files* only: those of this site, Google's sign-in code (fetched when somebody signs in), the map workers the page starts from its own code, and `sw.js`, which keeps the page's own files on the device. No script is written into a page, nothing is run from text. Pictures, sound and data may come from any `https` address, because that is what layers and woven streams are. If you add code from a new place, name that place in the line, or the browser will refuse it; if you are tempted to write a `<script>` block or an `onclick=` into a page, put it in a file instead. What a line inside a page cannot do is forbid framing, so `js/config.js` looks for itself and does not start inside another website's frame.
- **What stays on the device.** `sw.js` keeps the page and the files it names, so that the next visit does not wait for them and the page opens on a bad line. It looks at nothing else: no map, no database, no sign-in, nothing of anybody's own. The page itself is asked for afresh each time, so a new version is seen at once. Its head says how to take it back, should that ever be needed. When you publish, the mark in it (`const V`) has to be the one in `index.html`; a test sees to that.
- **Other people's words and addresses.** Whatever came from somebody else (a note, a feed, a listing kept by volunteers, an answer from an AI) is written into the page as text (`H.esc`), and an address becomes a link only if it is a plain web address (`H.web`, `H.out` in `js/layers.js`). New code should use the same three helpers.
- **The database** is guarded by its rules alone (`firestore.rules` is the copy; the Firebase console holds the ones that count). `tests/rules` checks them against what this page and `privacy.html` promise, with made-up people on a local emulator, and the rules of the store for files (`store.rules.json`) the same way. The gaps it found were closed in the rules published on 26 December 2026; `tests/rules/firestore.proposed.rules` is where the next change is tried first.
- **Tests.** `tests/` holds four kinds. Three of them touch neither the live site nor any real service: checks of the pages and code by reading them (`npm run test:static`), the database rules (`npm run test:rules`), and the whole page run in a browser that can reach nothing but stand-ins (`npm run test:sealed`). The fourth opens the site in real browsers on GitHub's machines, over the real network. See `tests/README.md`.
- **Found a hole?** See `SECURITY.md`.

## Add your own layer

A layer is one small block. It never touches the engine, and everything it creates disappears when you switch it off. Make a file `layers/mine.js`:

```js
OW.layer({
  id: 'mine', group: 'stories', name: 'Our places', about: 'Spots worth remembering.',
  source: ['Us', 'https://example.com'], licence: 'private',
  go: { name: 'The river bench', lat: 50.1093, lon: 14.3942, agl: 60, heading: 180, pitch: -10 },
  start(on) {
    const pins = on.pins({ icon: 'star' });
    pins.set([
      { lat: 50.1078, lon: 14.3945, title: 'The river bench', sub: 'Sunday mornings',
        card: { title: 'The river bench', text: 'Write as much as you like here.' } },
    ]);
    on.count(1, 'place');
  },
});
```

Then add one line to `index.html`, below the other layers:

```html
<script src="layers/mine.js"></script>
```

A card can also hold a picture (`img: 'photos/bench.jpg'`), rows of facts and a link. The full list of tools is at the top of `js/layers.js`. `on.where(fn)` runs your code again whenever the visitor crosses into another country, which is how the layers above pick their local source.

## Licence

The code is under the PolyForm Noncommercial License 1.0.0 (`LICENSE.md`): read it, run it, change it and share it
for anything that earns no money, and keep the notice in `NOTICE.md` with every copy. Use that earns money is by
agreement, for a share (`COMMERCIAL.md`). three.js, satellite.js and the typefaces keep their own licences, and the
data keeps the licences of those who publish it (`SOURCES.md`).

## What is in the folder

| | |
|---|---|
| `index.html` | open this |
| `js/config.js` | what this copy of the world is told first: commercial or not, whether Plus is on sale, where one can give money, whether the second search may be asked, and its Firebase project. Also keeps the page out of other websites' frames |
| `layers/` | the switches, one file per group. `streams.js` holds the streams, `time.js` the time machine, `archive.js` its archives and `flights.js` a country photographed flight by flight (New Zealand) |
| `js/` | the engine: streaming, drawing, sky, controls, markers, interface, `weave.js` for streams and the ways to weave, `me.js` for accounts, `near.js` for the town you start over, `phys.js` for solid houses, `osm.js`, `indoor.js` and `stairs.js` for roofs, interiors and the stairs in them, `runoff.js` for the way of a raindrop, `poles.js` for the two ends of the Earth, `hang.js` for what hangs on the walls of a museum |
| `css/`, `fonts/`, `data/` | the look, the two typefaces, the icons, the star catalogue, the plate boundaries, the city of every time zone, the heights at the poles, the shape of the sea level in Japan, the rooms of the National Gallery of Art, the flights over New Zealand |
| `js/tiles.js`, `js/vendor-draco.js` | photographed cities in the open form of 3D Tiles, and Google's reader for packed shapes |
| `js/sim.js` | simulations of one's own: the rules, the game, the form |
| `js/path.js` | a path through a life: its list, how it lies on the ground, its pages and its thread |
| `js/avatar.js`, `js/traits.js` | avatars: the five steps in which one is made, and what is read out of the copies of your data for it |
| `js/life.js`, `js/folk.js`, `js/figure.js`, `js/home.js`, `js/within.js` | how an avatar lives: its days, reckoned and never stored; its ways through the streets, whom you meet of other people's; its body; its house; the way round the furniture |
| `js/journal.js`, `js/journals.js`, `js/diary.js`, `js/atlas.js` | its journal: the page, the shelf on which any journal is found, what it writes and in which voice, and the small drawn map |
| `js/awake.js`, `sw.js` | what becomes of the page while nobody looks at it, and the way back to where one was; and the page's own files, kept on the device |
| `js/coming.js` | the sign that something is still on its way: the ring on the title and beside the hour |
| `js/report.js`, `js/trail.js`, `server/reports/` | *Report a problem*: the page, what helps to find a fault again, and the small server and the job that make an issue of it |
| `js/find.js`, `data/sights.js` | the search for everything, its page, and the list of the world's sights with how much each is read about (made by `tests/tools/make-sights.mjs`, gathered by the job *Sights*) |
| `js/seek.js` | where a name or an address is: Photon, then Wikidata (and Nominatim while Photon is silent) |
| `js/osm.js`, `js/indoor.js`, `js/stairs.js`, `js/bridges.js` | where roofs and rooms come from; houses you can walk into, their stairs; bridges you can walk across |
| `js/mesh.js`, `js/crowd.js`, `js/model.js`, `js/guide.js` | a city as photographed in 3D; the curator that keeps woven things from crowding and remembers what you have seen; 3D models people bring; the welcome, Plus and the AI |
| `js/plus.js`, `server/plus/` | Plus, which is not on sale: what the page knows of it, and the one small server that will know who has it |
| `js/talk.js` | what people say to each other about a thing that was woven in: words beside it, letters, reports, and the keeper's desk |
| `js/menu.js`, `js/profile.js`, `js/back.js` | the menu and the pages behind it: what you can do, making things with words, how to move, about; what you wove in, letters and account; and the Back of a phone, which closes what is open |
| `js/enter.js` | going into houses and rooms, and out again: what one stands before, the way through the door, the list of rooms |
| `js/exports.js`, `js/sheet.js`, `js/files.js`, `js/craft.js`, `js/bedrock.js`, `js/skylines.js` | the copies of your data that services hand out, and folders and `.zip` files in general; the sheet on which you pick what hangs; the store for files that are shown to others; builds and worlds of Minecraft, of its Bedrock edition, and cities from Cities: Skylines II |
| `js/make.js` | things made from words: a plan of simple shapes composed from a description, checked, and turned into a model |
| `DESIGN.md`, `brand/`, `favicon.svg`, `preview.jpg` | the visual language, the name and its sign as drawings, the tab icon, the picture a shared link shows |
| `workshop/` | the workshop: a script that runs inside Blender on your own computer and turns any 3D model into a `.glb` the world can read, see *The workshop* |
| `firestore.rules`, `store.rules.json` | who may read and write the streams that people wove in and what they say to each other; the same for the files they show, see *How it is published* |
| `privacy.html` | what is kept about a visitor, where, and who can read it |
| `SOURCES.md` | every source with its licence, country by country where it matters |
| `licences/` | licence texts of the code, fonts, icons and data inside this folder |
| `dev.html`, `js/dev-moved.js`, `js/dev.js` | test builds: the page that sends on to the test address, and the loader that runs there, see *How it is published* |
| `tests/` | the security tests, see *How it is kept safe* |
| `SECURITY.md` | how to report a hole in private |
