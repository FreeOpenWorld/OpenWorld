# Country by country: what is open

For each country and territory once: is there an aerial photo, an old map or photo, a map of the parcels and a reading of the river levels that
this world may show? The list grows on the branch `maps`, a few places at a time, from the top down. What was found is a row of a list in
`layers/ground.js` (aerial photos), `layers/archive.js` (old maps), `layers/city.js` (parcels) or `layers/nature.js` (river levels), with its terms in
`SOURCES.md` and the page where they were read in `licences/CHECKED.md`.

| Word | Means |
|---|---|
| `?` | not looked at yet |
| `in` | stands in the world already |
| `new` | found, tried and added on the branch `maps` |
| `key` | open, but only with a free key or account, which only the keeper can make: where, stands in the last column |
| `no CORS` | open, but its server lets no other website read it |
| `no licence` | there is one, but no open licence is stated for it |
| `too slow` | open, but one piece takes longer than ten seconds |
| `other grid` | open, but cut along a map grid of its own that this world does not know yet (GRIDS in `js/worker.js`) |
| `none` | looked for, nothing found |

Looked at in the world itself on 1 January 2027: one spot at least of everything that is `new` down to No. 164. All of it came and lay right, but for these: the
photo of the Faroe Islands came and lay under the snow of that day, as the lines and numbers of their parcels did, which are pale besides; of Colombia's gauges the
marks were seen, not the readings; and Hall's map of Niagara of 1818 lies some hundred metres beside the river and is to be read from five kilometres up.

Of No. 165 onwards these were looked at on the same day, and all came and lay right: the photos of Basse-Terre, Nouméa, Mata-Utu, Kralendijk, Saba, Philipsburg, Whitehorse, Miami Beach
and Indianapolis; the old maps and photos of Helsinki (1838, 1909), Tampere (1946), Montevideo (1966), Mayagüez (1963), Fort-de-France (1950), Saipan (1983), Chalatenango, Barro Colorado (1979),
Washington (1791, the 1860s), Annapolis (1892), Dover (1937), Boston (the 1890s), Worcester (the 1990s), Montpelier (1974) and Hartford (2004); the parcels of Worcester and Raleigh, Nouméa and
Montevideo; the photo and the parcels (pale) of Fredericton; the first land survey at Fayetteville. Over Linz no mark of Austria's gauges was seen from three kilometres up, though their list had come well
in the trial: look there once more, nearer to the Danube.

Of the states of the US these were looked at on the same day, and all came and lay right: the photos of Atlanta, Birmingham (its pieces take up to a minute; until then the government’s photo shows),
Wichita, South Lake Tahoe, Tempe, Lakeland, Boulder, Napa and Holland in Michigan, and at Marietta beside Atlanta the government’s, as it should; the earlier years of Boise (1938, 2000), Providence (1951),
Papillion (1955), Fargo (1957), South Lake Tahoe (1969), Wichita (1991), Albany (2001), Napa (1940) and Mexico Beach (the day after the hurricane of 2018); Honolulu on the map of 1881, Minneapolis on the plats
of the first land survey; the parcels of Denver, Louisville, Honolulu, San José, Sioux Falls, Sandy Springs and Holland, and, thinner or paler but to be seen, of Dallas, West Palm Beach and Charleston in West
Virginia. Two did not show and came out again: the sheets of Maine, and the old maps of Charleston in South Carolina (their rows below say why).
On the evening of the same day, before it was published, every place was looked at that had been left: the photo of the Northwest Territories, of Raleigh, Saint-Denis, Mamoudzou, Saint-Pierre and Barro Colorado, and the coasts from Virginia to
Washington State; the earlier years of Kentucky, North Carolina, all of Texas and seven of its counties, Alaska, Oregon, Washington State, New Hampshire, Montana, Ottawa County, Boulder, Maui, Hilo, San Juan, Cayenne and others; the ten places after a storm or a
fire. All of it came and lay right but for these, which are mended: the flight over **Gulf Shores** did not touch its beach (another one does), the one over **Cameron** was full of holes (the one of the next day is whole), **Montana** gave the gaps between its sheets in
black (`void` in `layers/archive.js`), the parcels of **Yukon** were black hairlines (now yellow), and the gauges of **Austria** were refused: their server keeps an answer together with the leave that the first who asked was given, so the address now changes every
quarter of an hour. Of the 221 new sheets each was asked for once at a town that has to be on it.

**Who lets nobody in from abroad.** GitHub's machine stands in the United States, so a trial there does not show it. Asked from Prague on 1 January 2027, these answered nothing or refused: the US Department of Agriculture's pictures (`apps.geo.fpac.usda.gov`, so every
flight of the 1980s, and Alaska, Puerto Rico, the Virgin Islands and the Marianas), North Dakota, Napa County, Lake Tahoe, Boulder, Indiana, Jefferson County in Alabama, Lakeland; and the parcels of Colorado, Louisville, San José, Sandy Springs, Sioux Falls and West Palm
Beach. They stay, for whoever is in the United States sees them. Everybody else gets what lies underneath, the maps of volunteers, or a line that says who does not answer (`silent` in `js/net.js`, `doors` in `js/worker.js`).

What volunteers have pinned is no longer closed by a row of its own: where the row says `pins: true`, as all of the United States do, their maps fill the years before its first sheet and after its last one.

Whoever looks gives the full commit of `maps` as `build`: without it GitHub does not say which one `maps` stands at. Where the day's snow lies on the
ground, it lies on the photos of today and on lots (no longer on the maps and photos of other years); `await js(() => { OW.sky.want.depth = 0; OW.sky.now.depth = 0; })`
right before the picture takes it off for a look.

Where the boxes of two rows overlap, the one that stands first in its list is taken. So Toronto's box had hidden Markham's photos of 1960 and 1974: whoever adds a town
beside one that is there already looks at a spot between them.

Up to No. 282 `none` with “Nothing open found” means: asked for in the catalogue of arcgis.com (everything there that names an open licence), in the
list of photos that the mappers of OpenStreetMap use (`npm pack @openstreetmap/id`, `package/data/imagery.json`) and by a web search over its part of the world.

The geocoder gives islands the country they belong to: Puerto Rico, Guam and the Marianas come as `US`, New Caledonia and Guadeloupe as `FR`, Bonaire and Sint Maarten
as `NL`, each with its own name as the state. A row under their own code is never reached, and since the first row that fits is taken, theirs has to stand before the one of the
whole country.

For the next places: no web search names the towns and universities that lay their own photos and maps out (Kingston, Niagara, Grande Prairie, Squamish).
The search of arcgis.com does, asked through `sources.yml`, which costs no web call: `https://www.arcgis.com/sharing/rest/search?f=json&num=40&q=(<towns>)
AND (imagery OR aerial OR orthophoto OR "historical map") AND (type:"Map Service" OR type:"Image Service")`, with `"licenseInfo":"[^"]{9,}` to find. Parcels of
Ontario may not come in: a test wants none there.

The states of the US were looked through in two ways, both through `sources.yml`, without a web call. The folder lists of their own servers name what no search finds
(`…/arcgis/rest/services/<folder>?f=json`, with `"name":"[^"]*(18|19)[0-9][0-9]` to find). And the search of arcgis.com can be asked for an open licence alone:
`q=(licenseconstraintid:"CC-BY-4.0" OR licenseconstraintid:"CC0-1.0" OR licenseconstraintid:"PDDL-1.0" OR licenseconstraintid:"CC-BY-SA-4.0" OR licenseconstraintid:"ODbL-1.0")
AND (title:aerial OR title:imagery OR title:orthophoto OR title:historical) AND (type:"Map Service" OR type:"Image Service")&bbox=<west,south,east,north>`, six answers at a time (`num=6&start=1`,
then 7, 13 and so on; `"id":"[0-9a-f]{32}","owner"` to find). That found Kansas, Boise, Lake Tahoe, Napa, Boulder, Atlanta and Birmingham on the last evening, and would do so for any country.
Where a page of terms comes empty, its words stand in its item at arcgis.com (`/sharing/rest/content/items/<id>?f=json`, or `…/<id>/data?f=json`).

Many of these servers sleep: the first piece takes 10 to 40 seconds, the next ones about one (Idaho, Maine, New Hampshire, North Dakota, Oregon). Whoever tries one asks twice.

The US Department of Agriculture’s flight over the whole country of 1980 to 1987 is laid only where a row of other old photos stands anyway: an archive row closes the old maps that volunteers
have pinned at that place, and the tests want none at Newark and Buffalo.

| No. | Code | Place | Aerial photo | Old maps | Parcels | River levels | Read on | Where, and what is said there |
|---|---|---|---|---|---|---|---|---|
| 1 | GB | United Kingdom | new: coast of Northern Ireland, Hampshire | key | new: England, Scotland | in | 1 Jan 2027 | No open photo of the whole country was found. Old maps: see England |
| 2 | GB-ENG | … England | new: Hampshire | key | new | in | 1 Jan 2027 | Photo: Hampshire County Council, 2013, OGL; the Environment Agency gives its own out as files only; the coast (coastalmonitoring.org) wants a free account. Old maps: National Library of Scotland, most of them CC BY, but a website needs a key of MapTiler (maptiler.com); the Library was asked by letter on 30 Dec; the scans at ooc.openstreetmap.org are for non-commercial use. Parcels: HM Land Registry through planning.data.gov.uk |
| 3 | GB-SCT | … Scotland | none | in work elsewhere | new | in | 1 Jan 2027 | maps.gov.scot shows only an index of who has which photo. Parcels: Registers of Scotland, OGL |
| 4 | GB-WLS | … Wales | none | key | no CORS | key | 1 Jan 2027 | datamap.gov.wales lists the flights, not the photos. Old maps: as in England. Parcels: HM Land Registry, OGL. River levels: free key at api-portal.naturalresources.wales, OGL |
| 5 | GB-NIR | … Northern Ireland | new: the coast | none | none | none | 1 Jan 2027 | Photo: DAERA, 2021, OGL. The six-inch maps of 1829 to 1862 are open (OGL) as files only. River levels: only a page to look at (hydrometcloud.de) |
| 6 | IE | Ireland | no licence | no licence | none | no CORS | 1 Jan 2027 | Tailte Éireann’s photos and old maps are for licensed users (MapGenie). Parcels: CC BY 4.0, but as raw shapes, not as a map. River levels: waterlevel.ie, CC BY 4.0 |
| 7 | IT | Italy | in: South Tyrol, Bologna; new: 18 of 20 regions | in: Sardinia; new: Lombardy, Emilia-Romagna, South Tyrol | new: South Tyrol; else no CORS | new: Lombardy, Veneto, South Tyrol | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites. The old photos of the Geoportale Nazionale (1988 to 2012) come only from an address without https |
| 8 | IT | … Lombardy | new | new: 1975 | no CORS | new | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. Old: Regione Lombardia, CC BY 4.0; 1954 says “copyright”. Levels: ARPA Lombardia, CC0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 9 | IT | … Piedmont | new | no CORS | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. Old: Turin’s map sheets of 1880 to 1969, CC BY 4.0, refused to a browser (geomap.reteunitaria.piemonte.it). Levels: ARPA Piemonte’s map service has rain, wind and warmth only |
| 10 | IT | … Veneto | new | no licence | no CORS | new | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. Old: the region’s service holds the US Army’s edition of Italian sheets, without terms. Levels: ARPAV, CC BY 4.0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 11 | IT | … Tuscany | new | too slow | no CORS | no CORS | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. Old: photos of 1954 and 1975 in geodati.gov.it, but www502.regione.toscana.it did not answer three times. Levels: cfr.toscana.it, a page, no terms seen |
| 12 | IT | … Lazio and Rome | new | no licence | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. Old: 1954, “fonte IGM”, no licence (geoportale.regione.lazio.it); parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 13 | IT | … Emilia-Romagna | in: Bologna; else no licence | new: 1814 to 1978 | no CORS | no CORS | 1 Jan 2027 | Photo: not in AGEA’s service yet, the region’s copy is for restricted use. Old: Regione Emilia-Romagna, CC BY 4.0. Levels: CC BY-NC-SA (read on 28 Dec) |
| 14 | IT | … Liguria | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0, and the Comune di Genova, CC BY 4.0. Levels: omirl.regione.liguria.it did not answer |
| 15 | IT | … Friuli-Venezia Giulia | new | too slow | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. serviziogc.regione.fvg.it did not answer three times. Levels: only the places of the gauges are open |
| 16 | IT | … Trentino | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. Parcels: the province’s own server is closed to other websites (28 Dec) |
| 17 | IT | … South Tyrol | in | new: 1858 to 2011 | new | new | 1 Jan 2027 | Autonomous Province of Bolzano, CC0 |
| 18 | IT | … Marche | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 19 | IT | … Umbria | new | no licence | no CORS | too slow | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. Old: photos of 1977 and 1997, not to be sold or not for commercial use. Levels: dati.regione.umbria.it did not answer |
| 20 | IT | … Abruzzo | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. Old: only the plans of the flights; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 21 | IT | … Molise | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 22 | IT | … Campania and Naples | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 23 | IT | … Apulia | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0. The region’s photo of 2006 is open (IODL 2.0), but no service was named for it; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 24 | IT | … Basilicata | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0, no finer than about two metres; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 25 | IT | … Calabria | no licence | none | no CORS | none | 1 Jan 2027 | Not in AGEA’s service yet: look again when a flight of 2025 is there. The region has a photo at 1:10,000 of its own, but its record calls the conditions unknown (geodati.gov.it); parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 26 | IT | … Sicily | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 27 | IT | … Sardinia | new | in | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 28 | IT | … Aosta Valley | new | none | no CORS | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0; parcels: Agenzia delle Entrate, CC BY 4.0, closed to other websites |
| 29 | DK | Denmark | key | key | key | none | 1 Jan 2027 | Photo (GeoDanmark), the old staff maps and the parcels: CC BY 4.0, with a free account at dataforsyningen.dk and datafordeler.dk. River levels: vandah.miljoeportal.dk is open, but sends four megabytes for its list and wants a question for each gauge |
| 30 | SE | Sweden | in: Gothenburg; else key | new: Gothenburg, 2015 to 2023; else key | key | none | 1 Jan 2027 | Lantmäteriet’s photos, its old photos and its parcels want an account (geotorget.lantmateriet.se); the address of its own viewer answers, but names no terms. Stockholm’s photo: all rights reserved (openmap.stockholm.se). SMHI has only about ten level gauges |
| 31 | NO | Norway | in: Svalbard only; else no licence | in | in | key | 1 Jan 2027 | Photo: Norge i bilder is “Norge digitalt begrenset”, for its partners only (kartkatalog.geonorge.no). River levels: NVE’s HydAPI, NLOD, a free key by e-mail at hydapi.nve.no |
| 32 | IS | Iceland | none | new: 1950 to 1983 | none | none | 1 Jan 2027 | Old maps: Náttúrufræðistofnun, CC BY 4.0 (natt.is/en/resources/open-data). Its basemap has a layer for a photo, still empty over Reykjavík and Akureyri; the one of Reykjanes is half under clouds and does not say who took it. No service for parcels or gauges found |
| 33 | SI | Slovenia | new | none | in | in | 1 Jan 2027 | Photo: Geodetska uprava, CC BY 4.0 (podatki.gov.si): its server is quick now. Old: the sheets at 1:5,000 did not come |
| 34 | HR | Croatia | no CORS | no CORS | too slow | none | 1 Jan 2027 | Državna geodetska uprava, open licence (data.gov.hr). Its photos of 2011 to 2024 and its old base map are closed to other websites; the parcels (api.uredjenazemlja.hr) gave no answer in 45 seconds, twice |
| 35 | HU | Hungary | no licence | no licence | none | none | 1 Jan 2027 | Photos of 2000 to 2016: given to OpenStreetMap alone (its wiki, Hungary/Ortofotók); the Lechner Centre hands out files and names no licence (lechnerkozpont.hu) |
| 36 | RO | Romania | none | no licence | none | none | 1 Jan 2027 | The addresses of the land agency’s portal (geoportal.ancpi.ro) have changed, and data.gov.ro does not answer GitHub’s machine: ask again. Old: eHarta of geo-spatial.org, no terms on its page |
| 37 | BG | Bulgaria | no licence | none | no licence | none | 1 Jan 2027 | Photo: the Ministry of Agriculture’s, given to OpenStreetMap. Parcels: inspire.cadastre.bg answers well, but the agency’s terms say “for one’s own needs” only and there is a fee for the map service (community.openstreetmap.org, 113018) |
| 38 | GR | Greece | too slow | none | too slow | none | 1 Jan 2027 | The cadastre’s server (gis.ktimanet.gr) gave no answer in 45 seconds, twice, and geodata.gov.gr none at all; so its terms were not read either. River levels: openhi.net is under CC BY-SA 4.0, but the address of its interface was not found |
| 39 | CY | Cyprus | no CORS | none | key | none | 1 Jan 2027 | Department of Lands and Surveys, CC BY-SA 4.0 (its catalogue at eservices.dls.moi.gov.cy). Its INSPIRE services are closed to other websites. Its cadastral map answers, but whoever wants to use it is asked to write to the portal’s administrator first (portal.dls.moi.gov.cy, APIs Catalogue) |
| 40 | MT | Malta | no licence | none | none | none | 1 Jan 2027 | Planning Authority, photos of 2012 and 2018 (malta.coverage.wetransform.eu): “no limitations” to access, no licence named (portal.data.gov.mt leaves the field empty); the record of 2012 says “no conditions”. Besides, the server knows degrees and UTM 33 only, not the grid of the web |
| 41 | LT | Lithuania | no licence | no licence | none | no CORS | 1 Jan 2027 | Photos of 1995 to 2026 (geoportal.lt, NZT) answer well, but say only © Nacionalinė žemės tarnyba; what the portal calls open are files. River levels: api.meteo.lt, CC BY-SA 4.0 |
| 42 | LV | Latvia | too slow | none | too slow | none | 1 Jan 2027 | Photo (LĢIA, CC0) and parcels come from geoserver.lvmgeo.lv, which gave no answer in 45 seconds |
| 43 | LU | Luxembourg | new | new: 1967 to 2022 | new | no licence | 1 Jan 2027 | Administration du cadastre et de la topographie, CC0 (geocatalogue.geoportail.lu): its server is back. River levels: heichwaasser.lu names no terms |
| 44 | RS | Serbia | no licence | none | none | none | 1 Jan 2027 | The photos are given out for a fee, the newest are satellite pictures under an agreement with their seller (rgz.gov.rs, Digital orthophoto). data.gov.rs has nothing under ortofoto, katastar or vodostaj; opendata.geosrbija.rs does not answer GitHub’s machine |
| 45 | BA | Bosnia & Herzegovina | no licence | none | none | none | 1 Jan 2027 | The Federation’s survey shows new photos on its portal (fgu.com.ba) and names no terms on the page that could be read. River levels: vodostaji.voda.ba is a page to look at, closed to other websites, no terms seen. No service for parcels or old maps found |
| 46 | ME | Montenegro | none | none | none | none | 1 Jan 2027 | geoportal.co.me and data.gov.me do not answer GitHub’s machine; the searches named no open service |
| 47 | MK | North Macedonia | none | none | none | none | 1 Jan 2027 | katastar.gov.mk does not answer GitHub’s machine; data.gov.mk gives much out under CC0, but no photo and no parcels were found there |
| 48 | AL | Albania | new | new: 2007 | new | none | 1 Jan 2027 | ASIG, “no limits to public use” in its catalogue (geoportal.asig.gov.al), no licence by name: worth a line before selling. The parcels appear from 200 m, Shkodër and Korçë are still bare. Left out: 1957 and 1976 to 1986 (only access is free), 1994 and 1999 (the server refuses) |
| 49 | XK | Kosovo | none | none | none | none | 1 Jan 2027 | geoportal.rks-gov.net and akk.rks-gov.net do not answer GitHub’s machine |
| 50 | MD | Moldova | new | new: 1957 to 2007 | no licence | none | 1 Jan 2027 | Photo of 2016, old: Agenția Geodezie, Cartografie și Cadastru, “no conditions to access and use” (geoportalinds.gov.md); newer photos of the middle (2020) and the south (2021) are there as well. The parcels’ record calls the conditions unknown, Chisinau’s own photos are not for commercial use. Gauges: only their places |
| 51 | UA | Ukraine | no CORS | none | none | no licence | 1 Jan 2027 | Vinnytsia’s photo of 2018 (maps2.vmr.gov.ua) lets no other website read it, Mykolaiv’s refuses; the national photo of 2012 (m1.land.gov.ua, CC BY 4.0) and the parcels’ map (map.land.gov.ua) gave no answer. River levels: meteo.gov.ua, all rights reserved |
| 52 | AD | Andorra | none | none | none | none | 1 Jan 2027 | The French and the Catalan photo are coarse beyond the border, the Spanish one ends there; ideandorra.ad did not answer |
| 53 | SM | San Marino | new | none | none | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0: Italy’s flight of 2023 took San Marino along |
| 54 | VA | Vatican City | new | none | none | none | 1 Jan 2027 | Photo: AGEA, geoportale.agea.gov.it, CC BY 4.0, flight of 2023 |
| 55 | MC | Monaco | new | new: 1820 to 1965 | none | none | 1 Jan 2027 | IGN, Licence Ouverte 2.0: France’s photos and staff map do not end at the border |
| 56 | GI | Gibraltar | new | none | none | none | 1 Jan 2027 | Photo: IGN España, PNOA, CC BY 4.0. Spain’s old sheets leave Gibraltar blank, and its flight of 1956 ends before it |
| 57 | FO | Faroe Islands | new | new: 1899 | new | none | 1 Jan 2027 | Umhvørvisstovan, free for anyone with credit, commercial use included (foroyakort.fo, Terms and conditions) |
| 58 | GL | Greenland | key | none | none | none | 1 Jan 2027 | Satellite photos of a part of Greenland: dataforsyningen.dk, with a token of one’s own; their terms are still to be read there. nunagis.gl and kortforsyning.asiaq.gl name no open service |
| 59 | AX | Åland Islands | in | none | none | in | 1 Jan 2027 | As a part of Finland, which the geocoder takes it for: National Land Survey of Finland, Syke |
| 60 | IM | Isle of Man | no licence | none | none | none | 1 Jan 2027 | Its photo answers (ppmaps.gov.im), but says © Crown Copyright, all rights reserved |
| 61 | JE | Jersey | no licence | none | no licence | none | 1 Jan 2027 | The Government of Jersey holds all rights and sells its maps and photos (gov.je, digital map data) |
| 62 | GG | Guernsey | no licence | no licence | none | none | 1 Jan 2027 | Digimap sells the photos (digimapci.com); a photo of 1945 is there to look at, no terms seen |
| 63 | PT | Portugal | in: mainland | new: 2004 to 2015 | too slow | none | 1 Jan 2027 | Old: Direção-Geral do Território, CC BY 4.0 (snig.dgterritorio.gov.pt). Parcels: its land register is CC BY 4.0 as well, but snicws.dgterritorio.gov.pt gave no answer in 45 seconds, twice: ask again. River levels: infoagua.apambiente.pt is a page, no interface named. Madeira’s photos are for the offices they are given to |
| 64 | TR | Türkiye | none | none | none | none | 1 Jan 2027 | ulasav.csb.gov.tr, the ministry’s open data, does not answer GitHub’s machine; the list of OpenStreetMap’s editors knows plans and heights from there, no photo. The land registry’s guide to its photo service (tkgm.gov.tr) could not be opened |
| 65 | GE | Georgia | no licence | none | no licence | none | 1 Jan 2027 | The photo of the National Agency of Public Registry answers well (nt0.napr.gov.ge); by law one may look at it free of charge, the right to use it takes an agreement (matsne.gov.ge, document 5968820). Worth a letter: it would open a whole country |
| 66 | AM | Armenia | none | none | none | none | 1 Jan 2027 | cadastre.am names no open service; no others found |
| 67 | AZ | Azerbaijan | none | none | none | none | 1 Jan 2027 | Nothing found |
| 68 | BY | Belarus | none | none | none | none | 1 Jan 2027 | The searches named the land information portal (gismap.by), no open terms for it |
| 69 | RU | Russia | no licence | none | none | none | 1 Jan 2027 | Perm’s photos of 2018 and 2019: a letter of the city allows them to OpenStreetMap alone. No open licence found elsewhere |
| 70 | IN | India | none | no licence | no licence | none | 1 Jan 2027 | Old: the Indian Atlas of 1827 to 1924 covers the whole country, answers quickly and lies right (indianopenmaps.com), its sheets are out of copyright, but some of its scans are given away for non-commercial use only (Rumsey): THE KEEPER DECIDES, one line adds it. Parcels: the same site lists them under “not so open”. River levels: ffs.india-water.gov.in does not answer GitHub’s machine. Photos that people gave away stand in the world already (OpenAerialMap) |
| 71 | IN | … Delhi | none | no licence | no licence | none | 1 Jan 2027 | Old: as India. Parcels: Geospatial Delhi Limited, no open licence named |
| 72 | IN | … Mumbai and Maharashtra | none | no licence | none | none | 1 Jan 2027 | Old: as India. The city’s and the state’s portals appear in tenders only, no open service found |
| 73 | IN | … Karnataka and Bengaluru | none | no licence | no licence | none | 1 Jan 2027 | Old: as India. Parcels: the state’s K-GIS (kgis.ksrsac.in), no open licence found for them |
| 74 | IN | … Kerala | none | no licence | none | none | 1 Jan 2027 | Old: as India. Parcels: Ente Bhoomi is a page for owners, no open map service found |
| 75 | IN | … Tamil Nadu and Chennai | none | no licence | no licence | none | 1 Jan 2027 | Old: as India. The state’s TNGIS (tngis.tn.gov.in) tells users to go to the primary data, no licence |
| 76 | IN | … Telangana and Hyderabad | none | no licence | none | none | 1 Jan 2027 | Old: as India. No open service found |
| 77 | IN | … West Bengal and Kolkata | none | no licence | none | none | 1 Jan 2027 | Old: as India. No open service found |
| 78 | IN | … Gujarat | none | no licence | none | none | 1 Jan 2027 | Old: as India. No open service found |
| 79 | IN | … the other states | none | no licence | no licence | none | 1 Jan 2027 | Old: as India. Parcels of Punjab, Bihar and Tripura stand in a list called “not so open” (indianopenmaps.com) |
| 80 | MX | Mexico | no CORS | none | none | no CORS | 1 Jan 2027 | Photo: INEGI, 1:10,000, free to use, for business too, with credit (inegi.org.mx, Términos); its server (gaia.inegi.org.mx) is closed to other websites and knows degrees only. River levels: CONAGUA’s files (sih.conagua.gob.mx) are renewed once a week and closed to other websites |
| 81 | BR | Brazil | in: Rio de Janeiro; new: São Paulo | new: São Paulo | none | none | 1 Jan 2027 | See the states. Parcels: INCRA’s old address is gone. River levels: ANA (telemetriaws1.ana.gov.br) is open to other websites, but sends more than four megabytes for its list and wants a question for each gauge |
| 82 | BR | … Rio de Janeiro | in: the city | no licence | none | none | 1 Jan 2027 | Old: the city’s mosaics of 1999 to 2018 name no terms; that of 2019 is CC BY 4.0, but too young to close Wikimedia’s old maps for it; that of 2023 is made from a picture of Maxar |
| 83 | BR | … São Paulo | new: the city | new: 1842 to 2017 | no CORS | none | 1 Jan 2027 | GeoSampa, CC BY-SA 4.0 (prefeitura.sp.gov.br, Licença para uso de dados do GeoSampa). The lots come from another server of the city (wms.geosampa), closed to other websites |
| 84 | BR | … Brasília | no licence | no licence | none | none | 1 Jan 2027 | The address of the district’s photos of 2015 to 2021 in the lists of OpenStreetMap’s editors is gone; its wiki shows a picture of a page as the licence |
| 85 | BR | … Minas Gerais and Belo Horizonte | no licence | none | none | none | 1 Jan 2027 | Belo Horizonte’s photos of 2007 and 2015 (geoservicos.pbh.gov.br): a letter allows them to OpenStreetMap; the server is closed to other websites as well |
| 86 | BR | … Bahia and Salvador | no licence | none | none | none | 1 Jan 2027 | Salvador’s photo of 2017: whoever takes the data may not sell them (cartografia.salvador.ba.gov.br, metadata) |
| 87 | BR | … Paraná and Curitiba | too slow | none | none | none | 1 Jan 2027 | Curitiba’s photo of 2019 (geocuritiba.ippuc.org.br) gave no answer in 40 seconds; the city allowed it to OpenStreetMap, by mail under the ODbL (talk-br, October 2018) |
| 88 | BR | … Santa Catarina | no licence | none | none | none | 1 Jan 2027 | The state’s photo of 2010 to 2012 (sigsc.sc.gov.br) answers other websites; its metadata say that access is free, and nothing on use. Worth a letter: it covers the whole state |
| 89 | BR | … Rio Grande do Sul and Porto Alegre | none | none | none | none | 1 Jan 2027 | No open service found |
| 90 | BR | … Ceará and Fortaleza | no licence | none | none | none | 1 Jan 2027 | Fortaleza (2016, 2023) and Sobral (2024): letters allow them to OpenStreetMap; Fortaleza’s server is closed to other countries |
| 91 | BR | … Pernambuco and Recife | none | none | none | none | 1 Jan 2027 | Recife’s server (esigportal2.recife.pe.gov.br) does not answer GitHub’s machine; PE3D gives files |
| 92 | BR | … the other states | no licence | none | none | none | 1 Jan 2027 | Espírito Santo’s Geobases has photos of many towns and answers other websites, but its catalogue says “not specified” for the licence. Dourados: allowed to OpenStreetMap. The other states were looked for in one search only |
| 93 | CL | Chile | none | none | none | none | 1 Jan 2027 | datos.gob.cl has no photo service. The water directorate’s service shows alerts, not levels, and names no terms (rest-sit.mop.gob.cl) |
| 94 | CO | Colombia | new: Medellín; else no licence | no licence | no licence | new | 1 Jan 2027 | Medellín, November 2024: CC BY-SA 4.0 (medellin.gov.co/giscatalogacion); it shows in Firefox, but the server refuses GitHub’s Chrome, which runs without a window: look once in a Chrome of your own. Bogotá’s photos since 1998: CC BY-NC 4.0; its lots and Medellín’s photos of 1959, 1975 and 1994: an owner, no licence. The country’s parcels (IGAC, CC BY-SA 4.0) come as files. River levels: IDEAM, CC BY-SA 4.0, a day or two late |
| 95 | PE | Peru | none | none | none | none | 1 Jan 2027 | datosabiertos.gob.pe turns GitHub’s machine away; no open service found |
| 96 | EC | Ecuador | no licence | none | none | none | 1 Jan 2027 | The Military Geographic Institute shows its photos flight by flight (geoportaligm.gob.ec) and names no terms on its site |
| 97 | BO | Bolivia | none | none | none | none | 1 Jan 2027 | The address of GeoBolivia (geo.gob.bo) was not found by GitHub’s machine |
| 98 | PY | Paraguay | none | none | no licence | none | 1 Jan 2027 | The parcels answer well (catastro.gov.py), but the land office publishes no licence and no terms (source.coop says the same). River levels: nothing open found |
| 99 | VE | Venezuela | none | none | none | none | 1 Jan 2027 | Nothing found |
| 100 | AR | Argentina | in: parts | new: 1933 to 1999 | no licence | no licence | 1 Jan 2027 | Old: Instituto Geográfico Nacional, free to reuse by law 27.275 (the service itself). Parcels: Buenos Aires (geo.arba.gov.ar) and Córdoba (IDECOR) answer and name no terms. River levels: the water institute INA (alerta.ina.gob.ar/pub/datos) gives JSON to other websites, and names no terms: worth a letter |
| 101 | ZA | South Africa | no licence | no licence | no licence | none | 1 Jan 2027 | Photo: the whole country, sharp and quick (aerial.openstreetmap.org.za), but its owner NGI names no terms (ngi.dlrrd.gov.za): worth a letter. Old: Cape Town, 1926 to 1997, for non-commercial purposes; old sheets 1:50,000 and 1:250,000 (htonl.dev.openstreetmap.org) name no terms and are closed to other websites. Parcels: the Surveyor General’s through the Western Cape (gis.westerncape.gov.za), no terms seen. River levels: the Department of Water (dws.gov.za) turns GitHub’s machine away, no interface found |
| 102 | EG | Egypt | none | none | none | none | 1 Jan 2027 | Old sheets of the Survey of Egypt are in libraries as scans, no open map service found |
| 103 | MA | Morocco | none | none | none | none | 1 Jan 2027 | Nothing found |
| 104 | TN | Tunisia | none | none | none | none | 1 Jan 2027 | Nothing found |
| 105 | KE | Kenya | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 106 | NG | Nigeria | none | none | none | none | 1 Jan 2027 | Nothing open found; photos of 2014 are in a library in Toronto |
| 107 | GH | Ghana | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 108 | SN | Senegal | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 109 | RW | Rwanda | none | none | none | none | 1 Jan 2027 | waterportal.rwb.rw is a page, no interface named; no photo service found |
| 110 | TZ | Tanzania | none | none | none | none | 1 Jan 2027 | No service of the survey found. Zanzibar’s photos from drones stand in the world already (OpenAerialMap) |
| 111 | UG | Uganda | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 112 | ET | Ethiopia | none | none | none | none | 1 Jan 2027 | data.moa.gov.et gives the index of the flights only |
| 113 | NA | Namibia | none | no licence | none | none | 1 Jan 2027 | Old: 1,218 sheets 1:50,000 of the Surveyor General answer well (namibia-topo.openstreetmap.org.za), but neither that page nor the letter of the man who put them there (lists.osgeo.org, Africa) names a licence. Photo, parcels, river levels: nothing open found |
| 114 | BW | Botswana | none | none | none | none | 1 Jan 2027 | gov.bw lists the maps and data of its survey, no open service among them |
| 115 | MU | Mauritius | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 116 | SC | Seychelles | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 117 | MG | Madagascar | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 118 | IL | Israel | no licence | new: 1872 to 1959 | none | none | 1 Jan 2027 | Old: Palestine Open Maps, public domain (palopenmaps.org/en/about). Photo: Tel Aviv’s of 1997 to 2026 answer other websites, no terms seen (gisn.tel-aviv.gov.il) |
| 119 | PS | Palestinian Territories | none | new: 1872 to 1959 | none | none | 1 Jan 2027 | Old: Palestine Open Maps, public domain (palopenmaps.org/en/about). GeoMOLG’s page (geomolg.ps) brought nothing to read |
| 120 | JO | Jordan | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 121 | LB | Lebanon | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 122 | AE | United Arab Emirates | no licence | none | none | none | 1 Jan 2027 | Abu Dhabi’s picture is a satellite’s, no terms seen (arcgis.sdi.abudhabi.ae) |
| 123 | SA | Saudi Arabia | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 124 | QA | Qatar | none | none | none | none | 1 Jan 2027 | services.gisqatar.org.qa answers, its folder for pictures is empty for strangers |
| 125 | KW | Kuwait | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 126 | BH | Bahrain | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 127 | OM | Oman | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 128 | KR | South Korea | key | none | key | key | 1 Jan 2027 | Photo and parcels: V-World, a free key at vworld.kr (licence KOGL, data.go.kr 3046388). River levels: the Han River Flood Control Office, a free key at hrfco.go.kr; its terms are still to be read there |
| 129 | SG | Singapore | none | no licence | no licence | none | 1 Jan 2027 | Parcels: OneMap’s map of the land lots is free for any use and answers well, but its logo has to stand beside the credit, which the world cannot do yet: THE KEEPER DECIDES (onemap.gov.sg, map documentation). Old: the university’s maps are for non-commercial use (libmaps.nus.edu.sg). River levels: only the places of the gauges are open |
| 130 | MY | Malaysia | none | none | none | no licence | 1 Jan 2027 | River levels: publicinfobanjir.water.gov.my, all rights reserved. Lists of photos only on data.gov.my |
| 131 | TH | Thailand | none | none | none | no licence | 1 Jan 2027 | River levels: api-v3.thaiwater.net gives all gauges to other websites and names no terms: worth a letter |
| 132 | VN | Vietnam | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 133 | PH | Philippines | none | none | none | none | 1 Jan 2027 | geoportal.gov.ph and the terms of NAMRIA could not be opened; no open service found |
| 134 | ID | Indonesia | none | none | none | none | 1 Jan 2027 | The survey’s services (geoservices.big.go.id) hold drawn maps, no photo; bhumi.atrbpn.go.id could not be opened |
| 135 | KH | Cambodia | none | none | none | none | 1 Jan 2027 | The Mekong River Commission’s interface answers “Unauthorized” (api.mrcmekong.org) |
| 136 | LA | Laos | none | none | none | none | 1 Jan 2027 | River levels: as Cambodia |
| 137 | MM | Myanmar (Burma) | none | none | none | none | 1 Jan 2027 | Old sheets of the survey stand at indianopenmaps.com with the licence “unknown” |
| 138 | BD | Bangladesh | none | no licence | none | none | 1 Jan 2027 | Old: on the Indian Atlas, see India. River levels: api.ffwc.gov.bd turns GitHub’s machine away |
| 139 | NP | Nepal | none | none | none | no licence | 1 Jan 2027 | River levels: bipadportal.gov.np gives all gauges to other websites, no terms seen: worth a letter. Old sheets at indianopenmaps.com: licence “unknown” |
| 140 | LK | Sri Lanka | none | none | none | no licence | 1 Jan 2027 | River levels: the Irrigation Department’s gauges stand on ArcGIS, its field for a licence is empty |
| 141 | PK | Pakistan | none | no licence | none | none | 1 Jan 2027 | Old: on the Indian Atlas, see India. ffd.pmd.gov.pk turns GitHub’s machine away |
| 142 | BT | Bhutan | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 143 | MV | Maldives | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 144 | KZ | Kazakhstan | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 145 | UZ | Uzbekistan | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 146 | KG | Kyrgyzstan | none | none | none | none | 1 Jan 2027 | The state’s fund gives maps and photos for a fee (economist.kg, July 2026) |
| 147 | MN | Mongolia | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 148 | CN | China | none | no licence | none | none | 1 Jan 2027 | Old: Academia Sinica’s historical maps of China (gis.sinica.edu.tw/ccts), no terms seen |
| 149 | MO | Macao SAR China | none | no licence | none | none | 1 Jan 2027 | Old: Academia Sinica’s hundred years of Macao, 1900s to 2005 (gis.sinica.edu.tw/macau), no terms seen |
| 150 | AU | Australia | in: see below | new: Sydney, Newcastle, Wollongong | in: see below | none | 1 Jan 2027 | Old: see the states; nothing for the whole country was found. River levels: the Bureau of Meteorology gathers all states’ (Water Data Online, CC BY), but bom.gov.au turns GitHub’s machine away |
| 151 | AU | … New South Wales | in | new: Sydney, 1826 to 2005; Newcastle, 1852 to 1966; Wollongong, 1955 and 2005 | in | none | 1 Jan 2027 | Old: Spatial Services, CC BY 4.0 (portal.spatial.nsw.gov.au, spatial.nsw.gov.au/copyright). Some thirty flights stand there, over other towns as well; 1943, 1986, 1991 and 1994 cover Sydney, but say “Creative Commons” and not which: worth a letter. River levels: WaterNSW (realtimedata.waternsw.com.au) turns GitHub’s machine away |
| 152 | AU | … Queensland | in | other grid | in | no CORS | 1 Jan 2027 | Old: Brisbane from the air in 1946, CC BY 4.0 (data.qld.gov.au; the name of the service stands in CHECKED.md), in the grid MGA zone 56; the state’s own photos since 1930 are CC BY-NC, its printed maps come as files. River levels: water-monitoring.information.qld.gov.au, CC BY 4.0 |
| 153 | AU | … Victoria | no CORS (2026) | no licence | in | no CORS | 1 Jan 2027 | Old: Melbourne from the air in 1945 (1945.melbourne, maps-collection.library.unimelb.edu.au), no licence named. River levels: data.water.vic.gov.au, CC BY 4.0 |
| 154 | AU | … Tasmania | no licence | no licence | in | no licence | 1 Jan 2027 | Photo: the LIST, CC BY-NC-ND 3.0 AU (thelist.tas.gov.au); the City of Hobart calls the same service CC BY 4.0, so it is worth asking. Old: its photos since the 1940s answer well (services.thelist.tas.gov.au, Raster/AerialPhoto1941_50 and so on), but name only their owner: worth a letter. River levels: portal.wrt.tas.gov.au, closed to other websites, and data.gov.au says “Licence: Not Specified” |
| 155 | AU | … South Australia | no licence | new: the north-west of Adelaide, 1949 | no licence | no CORS | 1 Jan 2027 | Photo: the state’s map server (location.sa.gov.au) turns GitHub’s machine away. Old: Department for Environment and Water, CC BY 4.0 (data.sa.gov.au), as files for all Adelaide, as tiles for Port Adelaide and Enfield. Parcels: “Restricted”; the City of Adelaide’s are open as files. River levels: water.data.sa.gov.au, CC BY 4.0 |
| 156 | AU | … Western Australia | no licence | no licence | no licence | none | 1 Jan 2027 | Photo: Landgate’s is called free, its record says “Custom (Other)” (catalogue.data.wa.gov.au). Old: the State Records Office’s maps (mapping.sro.wa.gov.au) name no terms. Parcels: Landgate’s lots answer well, but are “subject to Personal Use License”. River levels: kumina.water.wa.gov.au, tables to look at, “for general interest only” |
| 157 | AU | … Northern Territory | none | none | none | none | 1 Jan 2027 | data.nt.gov.au has neither photo nor parcels; the territory’s map server breaks off when GitHub’s machine asks. Old: single scans in the library (territorystories.nt.gov.au). River levels: ntg.aquaticinformatics.net, a page without an interface |
| 158 | AU | … Australian Capital Territory | in | new: 2012 to 2023 | none | none | 1 Jan 2027 | Old: ACTmapi, CC BY 4.0 (the item of each flight at arcgis.com); the flights of 2004 to 2011 and the plans of 1926, 1928 and 1943 name no licence. Parcels: CC BY 4.0, but as raw shapes, not as a map. A newer photo than the one of 2024 in the world stands there as well (ACT_Aerial_Imagery_Current) |
| 159 | CA | Canada | in: Ontario, Quebec; new: see below | in: Toronto; new: see below | in: British Columbia; new: Regina | in | 1 Jan 2027 | Old: the National Air Photo Library has laid seven places out year by year, Open Government Licence (open.canada.ca, record 114417c3-41a4-4cf7-8acd-2eb9d16c97f3): Vancouver, Victoria, Regina, Ottawa, Markham, Halifax, Tuktoyaktuk. The old map sheets of the whole country (CanMatrix, 1944 to 2012) are open as files only |
| 160 | CA | … Ontario | in | in: Toronto; new: Niagara, 1818 to 1965; Kingston, 1865 to 2017; Ottawa, 1950 to 2001; Markham, 1960 and 1974 | none | in | 1 Jan 2027 | Old: Brock University’s library, no restrictions; City of Kingston, Open Data Licence; National Air Photo Library, Open Government Licence. Mississauga has photos of nearly every year since 1954, Ottawa of its own since 1928, both quick and without terms that could be found: worth a letter. Parcels: Toronto’s are open as files (open.toronto.ca), the city’s map service for them came back empty. A newer photo of the province (2023 to 2027) stands beside the one in the world: GEO_Imagery_Data_Service_2023to2027 |
| 161 | CA | … Quebec | in | new: along the Ottawa, 1950 to 2001 | no licence | in | 1 Jan 2027 | Old: as Ontario; Montreal’s photos of 1947 to 1949 are single frames, CC BY-NC-SA (donneesquebec.ca). Parcels: Cadastre_allege (geo.environnement.gouv.qc.ca) answers well, “© Gouvernement du Québec” and no licence: worth a letter |
| 162 | CA | … British Columbia | new: Vancouver, Surrey, Coquitlam, Port Coquitlam, Maple Ridge, Langley, Kelowna | new: Vancouver and around it, 1950 to 2023; Victoria, 1932 and 1950; round Kelowna, 1951 to 1984 | in | in | 1 Jan 2027 | Photo: each town’s own Open Government Licence, Langley CC BY 4.0; nothing for the whole province was found. Surrey’s photo of 1949 answers too, but is not among its open data: worth a letter. Squamish’s photos of 2013 to 2024 are open, but one of its servers is closed to other websites and the other silent. Delta, Saanich, Nanaimo: no licence. Old: National Air Photo Library and the same towns; Regional District of Central Okanagan |
| 163 | CA | … Alberta | new: Strathcona County, east of Edmonton; Grande Prairie and its county | new: Grande Prairie, 1985 to 2022 | none | in | 1 Jan 2027 | Photo: Strathcona County, 2025, Open Government Licence; Grande Prairie, 2026, its own Open Data License, as are its old ones; the county, 2026, Open Government Licence (its flights of 1995 to 2022 stand there too, their terms were not read yet); Calgary’s: “All rights reserved”; Edmonton’s and Red Deer’s are open as files. Old: Calgary since 1924, “All rights reserved”; the province’s mosaics of 1949 to 1951 as files |
| 164 | CA | … Saskatchewan | new: Regina; else no licence | new: Regina, 1947 to 2018 | new: Regina | in | 1 Jan 2027 | Photo, old photos, parcels: City of Regina, Open Government Licence (open.regina.ca); 1947 and 1967: National Air Photo Library. The whole province’s photo is sharp and quick (gis.saskatchewan.ca, SGIC_Public_Orthophotos), but “No further commercial re-distribution”: for a world that earns nothing the keeper may want it |
| 165 | CA | … Manitoba | no licence | none | none | in | 1 Jan 2027 | Photo: Winnipeg sells its own (winnipeg.ca); Selkirk’s of 2025 is “for general informational purposes only”; the province’s are files (mli2.gov.mb.ca/ortho). Parcels: open as shapes, not as a map |
| 166 | CA | … New Brunswick | new | no licence | new | in | 1 Jan 2027 | Photo and parcels of the whole province: Service New Brunswick, GeoNB Open Data Licence (geonb.snb.ca). Old: a plat of Fredericton of about 1800, laid out by the University of New Brunswick, “used with permission” |
| 167 | CA | … Nova Scotia | no licence | new: Halifax, 1947 and 1977 | no licence | in | 1 Jan 2027 | Photo: one page for the keeper to read. The whole province is there, sharp and quick (nsgiwa.novascotia.ca, `BASE/BASE_NSODB_10k_WM84`, zoom 12 to 18). Its page calls the licence “unrestricted” (nsgi.novascotia.ca/datalocator/indexing), but the text itself (nsgiwa.novascotia.ca/documents/licenses/unrestricted/unrestrictedLicense.pdf) is closed to machines. If it allows business too, one line adds it. Old: National Air Photo Library, Open Government Licence; Dalhousie University’s maps of 1878, 1917 and 1953 name no licence. Parcels: sold |
| 168 | CA | … Prince Edward Island | no licence | no licence | none | in | 1 Jan 2027 | Photo: 2020, “used courtesy of the PEI Government”. Old, and worth a letter: the University of Prince Edward Island laid out Bayfield’s map of 1840, Lake’s of 1863, Meacham’s atlas of 1880, fire insurance plans of 1917, Cummins’ atlas of 1928, sheets of about 1940 and 1967 and photos of 1958 and 1968 (tiles.arcgis.com/tiles/fRRBCludvuolCm5B). All answer quickly, none names terms |
| 169 | CA | … Newfoundland and Labrador | no licence | no licence | none | in | 1 Jan 2027 | St. John’s has its photos of nearly every year from 2003 to 2026 (map.stjohns.ca/mapsrv/rest/services/Imagery), sharp, without a word on their use: worth a letter |
| 170 | CA | … Yukon | new: what was flown | no licence | new | in | 1 Jan 2027 | Photo: Geomatics Yukon, Open Government Licence – Yukon (open.yukon.ca). Parcels: surveyed land, Natural Resources Canada, Open Government Licence – Canada, from the Government of Yukon’s server. Old: Whitehorse in 1963 (arcgis.com), no terms |
| 171 | CA | … Northwest Territories | new: what was flown | new: Tuktoyaktuk, 1947 to 2004 | too slow | in | 1 Jan 2027 | Photo: NWT Centre for Geomatics, Open Government Licence – Northwest Territories; a wide view takes half a minute, so it begins near the ground. Old: National Air Photo Library, Open Government Licence. Parcels: proxyinternet.nrcan.gc.ca (`CLSS-SATC/ParcelService`), 6 to 16 seconds over Yellowknife |
| 172 | CA | … Nunavut | none | none | too slow | in | 1 Jan 2027 | Parcels: as in the Northwest Territories, 19 to 22 seconds over Iqaluit |
| 173 | AF | Afghanistan | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 174 | DZ | Algeria | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 175 | AS | American Samoa | in | none | none | none | 1 Jan 2027 | Photo: USGS, with the United States; some pieces are missing over Pago Pago. Sharper ones of the US Department of Agriculture belong to Maxar |
| 176 | AO | Angola | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 177 | AI | Anguilla | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 178 | AQ | Antarctica | none | none | none | none | 1 Jan 2027 | The sheets of the USGS at 1:250,000 are public domain (nimbus.cr.usgs.gov, `USGS_EROS_Antarctica_DRG`), but each of them is a layer of its own, and near the poles this world knows no country, so that no row of a list fits there: work for the code |
| 179 | AG | Antigua & Barbuda | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 180 | AW | Aruba | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 181 | BS | Bahamas | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 182 | BB | Barbados | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 183 | BZ | Belize | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 184 | BJ | Benin | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 185 | BM | Bermuda | no licence | no licence | none | none | 1 Jan 2027 | Worth a letter: Bermuda from the air in 1941, 1962, 1973, 1981, 1997, 2003, 2012 and 2019 (tiles.arcgis.com/tiles/YFNj7IqppWGZsn5o), all quick, with disclaimers only |
| 186 | VG | British Virgin Islands | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 187 | BN | Brunei | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 188 | BF | Burkina Faso | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 189 | BI | Burundi | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 190 | CM | Cameroon | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 191 | CV | Cape Verde | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 192 | BQ | Caribbean Netherlands | new | none | none | none | 1 Jan 2027 | Photo: Bonaire, Saba and Sint Eustatius, 2023 and 2024, Het Waterschapshuis, CC BY 4.0 (beeldmateriaal.nl/dataroom-caribisch-nederland) |
| 193 | KY | Cayman Islands | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 194 | CF | Central African Republic | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 195 | TD | Chad | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 196 | CX | Christmas Island | none | none | none | none | 1 Jan 2027 | Photos of 1987, 1997 and 2011 are CC BY 4.0 (catalogue.data.wa.gov.au), but neither a file nor a service hangs on the record |
| 197 | CC | Cocos (Keeling) Islands | no licence | none | none | none | 1 Jan 2027 | Photo: CC BY-NC (catalogue.data.wa.gov.au) |
| 198 | KM | Comoros | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 199 | CG | Congo - Brazzaville | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 200 | CD | Congo - Kinshasa | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 201 | CK | Cook Islands | none | none | none | none | 1 Jan 2027 | Map sheets of today are CC BY 4.0 (data.linz.govt.nz, layer 52314), no old ones and no photo |
| 202 | CR | Costa Rica | none | none | none | none | 1 Jan 2027 | The national service (snitcr.go.cr) breaks off when GitHub’s machine asks; its guides name no licence |
| 203 | CU | Cuba | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 204 | CW | Curaçao | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 205 | CI | Côte d’Ivoire | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 206 | DJ | Djibouti | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 207 | DM | Dominica | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 208 | DO | Dominican Republic | none | none | none | none | 1 Jan 2027 | The addresses tried did not answer |
| 209 | SV | El Salvador | none | new: Chalatenango, 1983 | none | none | 1 Jan 2027 | Old: one sheet at 1:50,000, laid out by the Map Library of Michigan State University, “may be freely used by all” |
| 210 | GQ | Equatorial Guinea | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 211 | ER | Eritrea | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 212 | SZ | Eswatini | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 213 | FK | Falkland Islands | none | no CORS | none | none | 1 Jan 2027 | Old: photos of 1956 may be re-used with credit (data.saeri.org), but the service shows only an index of them and is closed to other websites |
| 214 | FJ | Fiji | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 215 | PF | French Polynesia | no licence | none | no licence | none | 1 Jan 2027 | Worth a letter: tefenua.gov.pf has a sharp and quick photo (`IMAGE_PUBLIQUE`) and the parcels (`CADASTRE`, cut in degrees only), without terms |
| 216 | GA | Gabon | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 217 | GM | Gambia | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 218 | GD | Grenada | no licence | none | none | none | 1 Jan 2027 | Photo: on arcgis.com, without terms |
| 219 | GU | Guam | in | none | none | in | 1 Jan 2027 | With the United States: USGS for the photo and for the gauges |
| 220 | GT | Guatemala | none | none | none | none | 1 Jan 2027 | The addresses tried did not answer |
| 221 | GN | Guinea | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 222 | GW | Guinea-Bissau | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 223 | GY | Guyana | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 224 | HT | Haiti | none | none | none | none | 1 Jan 2027 | A photo of the whole country of 2014 to 2016 is open as files (opentopography.org) |
| 225 | HN | Honduras | none | none | none | none | 1 Jan 2027 | The addresses tried did not answer |
| 226 | IR | Iran | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 227 | IQ | Iraq | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 228 | JM | Jamaica | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 229 | KI | Kiribati | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 230 | LS | Lesotho | no licence | none | none | none | 1 Jan 2027 | South Africa’s photo covers it; its terms were read with South Africa |
| 231 | LR | Liberia | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 232 | LY | Libya | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 233 | MW | Malawi | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 234 | ML | Mali | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 235 | MH | Marshall Islands | none | none | none | none | 1 Jan 2027 | The photos of the US Department of Agriculture were bought from Maxar |
| 236 | MR | Mauritania | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 237 | FM | Micronesia | none | none | none | none | 1 Jan 2027 | The photos of the US Department of Agriculture were bought from Maxar |
| 238 | MS | Montserrat | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 239 | MZ | Mozambique | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 240 | NR | Nauru | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 241 | NC | New Caledonia | new | none | new | none | 1 Jan 2027 | Photo: IGN, Licence Ouverte 2.0. Parcels: Government of New Caledonia, Licence Ouverte 2.0 (data.gouv.nc). The government’s own photo (`fond_imagerie`) mixes in satellite pictures of owners it does not name: not used |
| 242 | NI | Nicaragua | none | none | none | none | 1 Jan 2027 | The addresses tried did not answer |
| 243 | NE | Niger | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 244 | NU | Niue | none | none | none | none | 1 Jan 2027 | Map sheets of today are CC BY 4.0 (data.linz.govt.nz, layer 52311), no old ones and no photo |
| 245 | NF | Norfolk Island | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 246 | KP | North Korea | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 247 | MP | Northern Mariana Islands | in | new: 1983 to 1987 | none | none | 1 Jan 2027 | Photo: USGS, with the United States. Old: Rota, Tinian and Saipan, US Department of Agriculture, public domain |
| 248 | PW | Palau | none | none | none | none | 1 Jan 2027 | The photos of the US Department of Agriculture were bought from Maxar |
| 249 | PA | Panama | new: Barro Colorado | new: Barro Colorado, 1979 and 2009 | none | none | 1 Jan 2027 | Smithsonian Tropical Research Institute, CC BY-SA 4.0. Its photos of 1973 are patchy, those of 1983 were refused |
| 250 | PG | Papua New Guinea | none | none | none | none | 1 Jan 2027 | Old photos only as single scans (Australian National University) |
| 251 | PN | Pitcairn Islands | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 252 | PR | Puerto Rico | in; new: the coast | new: 1963 and 2004 | none | in | 1 Jan 2027 | Photo: USGS, with the United States; the coast: NOAA, 2024, public domain. Old: US Department of Agriculture, public domain. Gauges: USGS |
| 253 | WS | Samoa | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 254 | SL | Sierra Leone | none | none | none | none | 1 Jan 2027 | Freetown’s drone photos stand in OpenAerialMap, which this world asks anyway |
| 255 | SX | Sint Maarten | new | none | none | none | 1 Jan 2027 | Photo: on that of Saint-Martin, IGN, Licence Ouverte 2.0; the southern edge with the sea front of Philipsburg is not on it |
| 256 | SB | Solomon Islands | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 257 | SO | Somalia | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 258 | SS | South Sudan | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 259 | SH | St. Helena | none | none | none | none | 1 Jan 2027 | dataportal.saeri.org did not open |
| 260 | KN | St. Kitts & Nevis | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 261 | LC | St. Lucia | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 262 | VC | St. Vincent & Grenadines | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 263 | SD | Sudan | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 264 | SR | Suriname | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 265 | SY | Syria | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 266 | ST | São Tomé & Príncipe | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 267 | TJ | Tajikistan | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 268 | TL | Timor-Leste | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 269 | TG | Togo | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 270 | TK | Tokelau | none | none | none | none | 1 Jan 2027 | Map sheets of today are CC BY 4.0 (data.linz.govt.nz, layer 52140), no old ones and no photo |
| 271 | TO | Tonga | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 272 | TT | Trinidad & Tobago | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 273 | TM | Turkmenistan | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 274 | TC | Turks & Caicos Islands | none | none | none | none | 1 Jan 2027 | dataportal.gov.tc answers “502” |
| 275 | TV | Tuvalu | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 276 | VI | U.S. Virgin Islands | in | new: 2004 | none | none | 1 Jan 2027 | Photo: USGS, with the United States. Old: US Department of Agriculture, public domain |
| 277 | VU | Vanuatu | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 278 | WF | Wallis & Futuna | new | none | none | none | 1 Jan 2027 | Photo: IGN, Licence Ouverte 2.0 |
| 279 | EH | Western Sahara | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 280 | YE | Yemen | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 281 | ZM | Zambia | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 282 | ZW | Zimbabwe | none | none | none | none | 1 Jan 2027 | Nothing open found |
| 283 | AT | Austria | in | in: Vienna, Tyrol | in | new | 1 Jan 2027 | Levels: Hydrographischer Dienst in Österreich, CC BY 4.0, all nine states in one answer (gis.lfrz.gv.at) |
| 284 | BE | Belgium | in | in | in | no licence | 1 Jan 2027 | Levels: Flanders’ are closed to other websites (27 Dec). Wallonia’s server lets them in (hydrometrie.wallonie.be, `KiWIS`), but no terms for its levels were found |
| 285 | CZ | Czechia | in | in | in | no CORS | 1 Jan 2027 | Levels: as read on 27 Dec |
| 286 | EE | Estonia | in | in | no CORS | none | 1 Jan 2027 | Parcels: kaart.maaamet.ee (`alus-geo`, `TOPOYKSUS_6569`) was refused to a browser in both map grids. Levels: no interface found |
| 287 | FI | Finland | in | new: Helsinki, 1749 to 1999; Tampere, 1946 to 1987 | none | in | 1 Jan 2027 | Old: City of Helsinki and City of Tampere, CC BY 4.0. Helsinki’s photos of 1932 to 1988 are sharp and quick as well (`Ortoilmakuva_1932` and so on), but marked as the army’s and a firm’s: one page for the keeper to read, hri.fi, *Orthophotographs of Helsinki*. Parcels: Kapsi’s copy (`kiinteistorajat`) shows hardly anything |
| 288 | FR | France | in | in | in | in | | |
| 289 | GF | French Guiana | new | new: 1950 to 1965 | in | in | 1 Jan 2027 | Old: IGN, Licence Ouverte 2.0. Parcels: IGN, with France. Levels: Hub’Eau, with France. Photo: IGN’s had stood in the list, but was never asked for, because the geocoder calls the island a part of France: it has a row of its own now |
| 290 | DE | Germany | in | in: 7 states | in: 15 states | in | | |
| 291 | GP | Guadeloupe | new | new: 1950 to 1965 | in | in | 1 Jan 2027 | Old: IGN, Licence Ouverte 2.0. Parcels: IGN, with France. Levels: Hub’Eau, with France. Photo: IGN’s had stood in the list, but was never asked for, because the geocoder calls the island a part of France: it has a row of its own now |
| 292 | HK | Hong Kong SAR China | in | none | none | none | 1 Jan 2027 | Nothing found by search; data.gov.hk’s terms allow everything, commercial use too, so whoever finds a service there may use it |
| 293 | JP | Japan | in | in | key | no CORS | 1 Jan 2027 | Parcels: the land register’s maps are at geospatial.jp, which wants an account. Levels: river.go.jp turns GitHub’s machine away |
| 294 | LI | Liechtenstein | in | in | key | none | 1 Jan 2027 | Parcels: as in Switzerland |
| 295 | MQ | Martinique | new | new: 1950 to 1965 | in | in | 1 Jan 2027 | Old: IGN, Licence Ouverte 2.0. Parcels: IGN, with France. Levels: Hub’Eau, with France. Photo: IGN’s had stood in the list, but was never asked for, because the geocoder calls the island a part of France: it has a row of its own now |
| 296 | YT | Mayotte | new | new: 1950 to 1965 | in | none | 1 Jan 2027 | Old: IGN, Licence Ouverte 2.0. Parcels: IGN, with France. Levels: Hub’Eau is a day late there. Photo: IGN’s had stood in the list, but was never asked for, because the geocoder calls the island a part of France: it has a row of its own now |
| 297 | NL | Netherlands | in | in | in | no CORS | 1 Jan 2027 | Levels: as read on 27 Dec |
| 298 | NZ | New Zealand | in | in | none | none | 1 Jan 2027 | Parcels: LINZ’s are CC BY 4.0 and come with the key this world has (data.linz.govt.nz, layer 50772), but only as a grey fill over everything: work for the code. Levels: every region has its own interface; those of Hawke’s Bay and Canterbury did not answer |
| 299 | PL | Poland | in | too slow | in | in | 1 Jan 2027 | Old: geoportal.gov.pl (`StandardResolutionTime`) did not answer in 45 seconds |
| 300 | RE | Réunion | new | new: 1950 to 1965 | in | none | 1 Jan 2027 | Old: IGN, Licence Ouverte 2.0. Parcels: IGN, with France. Levels: Hub’Eau names gauges, but gives no values. Photo: IGN’s had stood in the list, but was never asked for, because the geocoder calls the island a part of France: it has a row of its own now |
| 301 | SK | Slovakia | in | none | too slow | none | 1 Jan 2027 | Parcels: kataster.skgeodesy.sk stayed silent |
| 302 | ES | Spain | in | in | in | none | 1 Jan 2027 | Levels: each river basin has a page of its own, no interface found |
| 303 | BL | St. Barthélemy | new | new: 1950 to 1965 | in | none | 1 Jan 2027 | Old: IGN, Licence Ouverte 2.0. Parcels: IGN, with France. Photo: IGN’s had stood in the list, but was never asked for, because the geocoder calls the island a part of France: it has a row of its own now |
| 304 | MF | St. Martin | new | new: 1950 to 1965 | in | none | 1 Jan 2027 | Old: IGN, Licence Ouverte 2.0. Parcels: IGN, with France. Photo: IGN’s had stood in the list, but was never asked for, because the geocoder calls the island a part of France: it has a row of its own now |
| 305 | PM | St. Pierre & Miquelon | new | new: 1950 to 1965 | none | none | 1 Jan 2027 | Old: IGN, Licence Ouverte 2.0. Parcels: IGN has none of these islands. Photo: IGN’s had stood in the list, but was never asked for, because the geocoder calls the island a part of France: it has a row of its own now |
| 306 | SJ | Svalbard & Jan Mayen | in | none | none | key | 1 Jan 2027 | Levels: NVE’s interface, as in Norway: free key at hydapi.nve.no, NLOD |
| 307 | CH | Switzerland | in | in | key | in | 1 Jan 2027 | Parcels: the CadastralWebMap answers well (`ch.kantone.cadastralwebmap-farbe`), but its terms of 2012 ask one to register at cadastre.ch/cwm and forbid to sell it |
| 308 | TW | Taiwan | in | no licence | none | none | 1 Jan 2027 | Old: Academia Sinica’s maps name no terms. Parcels: the pieces were refused. Levels: opendata.wra.gov.tw breaks off |
| 309 | UY | Uruguay | in | new: 1966 | new | none | 1 Jan 2027 | Old: IDE Uruguay, Licencia de DAG, the whole country. Parcels: Dirección Nacional de Catastro, the same licence. Levels: ambiente.gub.uy names no interface |
| 310 | US | United States | in | in: New York City; new: Washington, D.C., 1791 to the 1860s, and something in 31 of the states, as it stands below | new: Massachusetts, North Carolina, Texas, Colorado, West Virginia, Hawaii, and single towns and counties in six more | in | 1 Jan 2027 | Photo: USGS; the states’ own stand below. Old: topoView of USGS lays its sheets out in no service that a web page can ask; what the states have done with them: see Maryland, Massachusetts and Montana. Everything else of the whole country that is open is in `licences/CHECKED.md`, *first round* and *second round* |
| 311 | US | … Alabama | new: the coast; Jefferson County with Birmingham | new: the coast after the hurricane of 2020 | no licence | in | 1 Jan 2027 | Photo: NOAA along the coast, public domain; USGS beside it; Jefferson County, CC BY 4.0 (2 to 3 seconds in the trial, up to a minute for a whole view in the world). Old: NOAA. Parcels: those of Jefferson County and of Mobile name no terms |
| 312 | US | … Alaska | in | new: 1978 to 1986 | no licence | in | 1 Jan 2027 | Photo: USGS; the state’s own comes from satellite firms. Old: Department of Agriculture, public domain, plants in red. Parcels: Matanuska-Susitna Borough, “copyrighted” |
| 313 | US | … Arizona | new: Tempe | no licence | no licence | in | 1 Jan 2027 | Photo: City of Tempe, 2026, CC BY 4.0; its flights of 2020, 2024 and 2025 are open too. Old: Scottsdale sells its flights of 1969 to 2026. Parcels: Maricopa’s are for “internal use only”, Pima’s name no terms; Navajo County’s are CC BY 4.0, but the name of its server was not to be found |
| 314 | US | … Arkansas | in | new: the first land survey | no licence | in | 1 Jan 2027 | Old: plats of the General Land Office, public domain, laid out by the Arkansas GIS Office, not for a paid site. Photos of 1980 to 1986, 1994, 2001 and 2006 stand there too, without terms (1 to 11 seconds). Parcels: the same server, no terms, and in lines hardly to be seen |
| 315 | US | … California | new: the coast; Napa County, Lake Tahoe | new: Napa County from 1940 on, Lake Tahoe 1940 and 1969, Palisades and Altadena after the fires of 2025 | new: San José | in | 1 Jan 2027 | Photo: NOAA along the coast, public domain; USGS beside it; Napa County, PDDL; Tahoe Regional Planning Agency, CC BY 4.0. Mammoth Lakes (gis.mono.ca.gov, `MonoCountyImageryCache`) is quick and sharp, CC BY-SA 4.0 by the county’s word, but was taken by Pictometry: ask the county first. Parcels: CC BY. Los Angeles leaves the licence of its parcels empty. Kern County 2014, CC BY 4.0 (maps.co.kern.ca.us, `Aerial_2014_Kern_1ft_new`), was not tried |
| 316 | US | … Colorado | new: Boulder | new: Boulder from 1980 on | new | in | 1 Jan 2027 | Photo and old: City of Boulder, CC0; its maps of 1904 to 1971 name no terms. Telluride 2021 (mapping.sanmiguelcountyco.gov, `Aerials2021`), CC BY 4.0, gave no answer in 45 seconds. Parcels: the State of Colorado, commercial use allowed, with its own sentence of credit |
| 317 | US | … Connecticut | in | new: 2004, 2016, 2019 | none | in | 1 Jan 2027 | Old: CT ECO, CC0. 1934, the whole state, answers in a tenth of a second (cteco.uconn.edu, `Mosaic_1934_MAGIC`), © UConn Library: worth a letter |
| 318 | US | … Delaware | in | new: 1937 | no licence | in | 1 Jan 2027 | Old: FirstMap, public domain; 1926, 1954, 1961, 1968 and 1992 come as well, but no open licence is stated: worth a line to FirstMap. Parcels: they come in lines hardly to be seen, without terms (enterprise.firstmap.delaware.gov, `DE_StateParcels`) |
| 319 | US | … Florida | new: the coast; Lakeland | new: Mexico Beach, Fort Myers Beach and the Keys after the hurricanes; else no CORS | new: West Palm Beach | in | 1 Jan 2027 | Photo: NOAA along the coast, public domain; USGS beside it; City of Lakeland, 2026, CC BY 4.0. Old: NOAA; the state’s flights of the 1940s, 1994, 1999 and 2004 (ca.dep.state.fl.us) were refused, as its photo of today was. Parcels: CC BY-SA 4.0 |
| 320 | US | … Georgia | new: the coast; Atlanta with Fulton County | other grid | new: Sandy Springs | in | 1 Jan 2027 | Photo: NOAA along the coast, public domain; USGS beside it; the City of Alpharetta gives away the photo of its whole county, 2019, CC BY 4.0. DeKalb County 2024 (dcgis.dekalbcountyga.gov, `Imagery2024`) is CC BY 4.0 by the county’s word and comes well, but was taken by EagleView: ask the county first. Old: Johns Creek, sixteen flights from 1938 to 2021, CC BY 4.0, cut along a grid of its own. Parcels: CC BY 4.0 |
| 321 | US | … Hawaii | in | new: maps of 1881 to 1938, photos of 1950 to 1977 | new | in | 1 Jan 2027 | Photo: USGS. Old and parcels: Statewide GIS Program, public domain; photos of 1962 to 1966 by the Department of Agriculture |
| 322 | US | … Idaho | in | new: Boise and its valley from 1938 on | none | in | 1 Jan 2027 | Photo: USGS. Old: University of Idaho Library, CC BY 4.0. Its server sleeps: the first piece takes 10 to 15 seconds, the next 0.3 to 4. The whole state from 2004 to 2023 stands there too (`imagery/idaho_2004` and so on); Pocatello 1959 to 1994 is CC BY-NC-SA |
| 323 | US | … Illinois | in | no licence | none | in | 1 Jan 2027 | Photo: USGS; the state’s of 2025 is “copyrighted by the Board of Trustees” of its university. Old: so are the photos of 1937 to 1947 (clearinghouse.isgs.illinois.edu): worth a letter |
| 324 | US | … Indiana | new | none | none | in | 1 Jan 2027 | Photo: IndianaMap, CC0. Parcels: only as shapes |
| 325 | US | … Iowa | in | too slow | none | in | 1 Jan 2027 | Photo: USGS. Old: Iowa State University, 1930s to 2021, CC BY (ortho.gis.iastate.edu, `ortho/ortho_1930` and so on): on two tries no answer after 42 seconds. Try again another day |
| 326 | US | … Kansas | new | new: 1980 to 2021 | no licence | in | 1 Jan 2027 | Photo and old: Kansas Data Access and Support Center, CC0 (arcgis.com, the items of `KansasGIS`); 1 to 5 seconds, the first piece up to 12. Parcels: Lawrence’s may not be handed on for sale or profit, Butler County’s come “as is” |
| 327 | US | … Kentucky | in | new: 2012, 2018 | new: Louisville | in | 1 Jan 2027 | Old: KyFromAbove, CC0. The photos of the 1990s (kyraster.ky.gov, `Ky_DOQ_BW_PHASE1_1M`) are quick, without terms. Parcels: LOJIC, PDDL |
| 328 | US | … Louisiana | new: the coast | new: Grand Isle and Cameron after the hurricanes of 2020 and 2021 | no licence | in | 1 Jan 2027 | Photo: NOAA along the coast, public domain; USGS beside it. Old: NOAA. Parcels: East Baton Rouge, “For public use”, for reference only |
| 329 | US | … Maine | in | too slow | none | in | 1 Jan 2027 | Photo: USGS; the state’s own of 2003 to 2022 name no terms. Old: the sheets of the Geological Survey of 1891 to 1965, without restriction (gis.maine.gov/image, `Topo/topoUsgs24k1910`, `topoUsgs24k1945`). The server sleeps: the first piece takes up to 38 seconds, the next one second. In the world nothing had come over Portland after half a minute: taken out again. The row stands in the commit 2fac9d0 |
| 330 | US | … Maryland | in | new: 1865; 1892 to 1930 | none | in | 1 Jan 2027 | Old: MD iMAP; Martenet’s map, and the first sheets of USGS. The flights of 1938, 1952 and 1957 show only a few places. Parcels: open (`MD_ParcelBoundaries`), but drawn in lines so thin and dark that none was seen in the world: taken out again |
| 331 | US | … Massachusetts | in | new: the coast from the 1890s on; 1995 to 2021 | new | in | 1 Jan 2027 | Old and parcels: MassGIS, for anyone and any purpose (mass.gov). Not laid out as a map: the inland sheets |
| 332 | US | … Michigan | new: Ottawa County | new: Ottawa County from 1962 on | new: Ottawa County | in | 1 Jan 2027 | All by the county, free for any purpose, with its credit. Oakland County has an access policy of its own |
| 333 | US | … Minnesota | no licence | new: the first land survey | no CORS | in | 1 Jan 2027 | Photo: imageserver.gisdata.mn.gov (`mncomp`), quick and sharp, no open licence found. Old: plats of the General Land Office, public domain, laid out by MnGeo, not for a paid site. Parcels: Crow Wing County’s, CC BY 4.0, were refused; Hennepin’s come “AS IS”, Ramsey’s without a word |
| 334 | US | … Mississippi | new: the coast | new: Bay St. Louis after the hurricane of 2020 | no licence | in | 1 Jan 2027 | Photo: NOAA along the coast, public domain; USGS beside it. Old: NOAA. Parcels: MARIS, no terms |
| 335 | US | … Missouri | in | no CORS | none | in | 1 Jan 2027 | Photo: USGS. Old: St. Louis (maps8.stlouis-mo.gov, `ORTHO`) was refused |
| 336 | US | … Montana | in | new: the last printed sheets; 1990 to 2003 | too slow | in | 1 Jan 2027 | Photo: USGS. Old: Geological Survey, laid out by the Montana State Library without terms, not for a paid site; the photos of 1946 to 1977 are CC BY-NC. Parcels: gisservicemt.gov gave no answer |
| 337 | US | … Nebraska | in | new: Sarpy County from 1955 on | no licence | in | 1 Jan 2027 | Photo: USGS. Old: Sarpy County beside Omaha, CC0. Parcels: those of the whole state name no terms |
| 338 | US | … Nevada | new: Lake Tahoe | new: Lake Tahoe 1969 | no licence | in | 1 Jan 2027 | Photo and old: Tahoe Regional Planning Agency, CC BY 4.0; USGS elsewhere. Parcels: “cannot be downloaded per NRS 250” |
| 339 | US | … New Hampshire | no licence | new: 1992 to 1998 | no licence | in | 1 Jan 2027 | Photo: NH GRANIT 2021 and 2022 (nhgeodata.unh.edu/image), sharp and quick, without terms, as those of 1962 and 1974: worth a letter. Old: Geological Survey, laid out by GRANIT, not for a paid site; the first piece takes 11 seconds. Parcels: no terms |
| 340 | US | … New Jersey | in | no licence | no licence | in | 1 Jan 2027 | Old: the whole state in 1930, quick and sharp (img.nj.gov, `BlackWhite1930`), terms “determined by the steward(s)” and not found: worth a letter. A test wants no row of old maps over Newark |
| 341 | US | … New Mexico | in | no licence | none | in | 1 Jan 2027 | Photo: USGS. Old: Albuquerque 1935 to 2020 (coageo.cabq.gov), “All Rights Reserved” |
| 342 | US | … New York | in | in: New York City; new: the state from 2000 on, without Buffalo | none | in | 1 Jan 2027 | Photo and old: NYS ITS Geospatial Services, no limit on the use. A test wants no old map at Buffalo. Parcels: only as shapes, and the map of them was refused |
| 343 | US | … North Carolina | new | new: 1993, 2010 to 2019 | new | in | 1 Jan 2027 | All by NC OneMap, “free and unrestricted use” (nconemap.gov/pages/terms). Its flights of 1995 to 2009 show single counties (`Orthoimagery_1995` and so on) |
| 344 | US | … North Dakota | in | new: 1957 to 1962, 1995 to 1998 | none | in | 1 Jan 2027 | Photo: USGS. Old: Department of Agriculture and Geological Survey, laid out by the GIS Hub without terms, not for a paid site. Its server sleeps: 8 to 20 seconds at first, then one |
| 345 | US | … Ohio | no licence | no licence | no licence | in | 1 Jan 2027 | Photo: maps.ohio.gov (`osip_most_current_cache`), quick and sharp, “available for public use at the user’s own risk”; Columbus 2023, CC0, was refused. Old: Cincinnati 1932 to 1990, no terms. Parcels: as the photo |
| 346 | US | … Oklahoma | in | no licence | none | in | 1 Jan 2027 | Photo: USGS. Old: Tulsa 1943, © INCOG |
| 347 | US | … Oregon | in | new: 1980 to 2012 | no licence | in | 1 Jan 2027 | Old: Oregon Statewide Imagery Program, no restrictions; the first piece takes 10 to 25 seconds, the next one or two. Parcels: Portland’s name no licence, nor do its photos since 1948 |
| 348 | US | … Pennsylvania | too slow | no licence | no licence | in | 1 Jan 2027 | Photo: pasda.psu.edu, 16 seconds. Old: Philadelphia’s atlases of 1860 to 1910 and photos since 1996; the city “reserves all rights in the database”: worth a letter. Parcels: Montgomery County’s come well (gis.montcopa.org, `Montgomery_County_Parcels`, layer 10) and are “a free and open resource”, without a word on commercial use: ask; Allegheny County: “License not specified” |
| 349 | US | … Rhode Island | in | new: 1939 to 2018 | none | in | 1 Jan 2027 | Old: University of Rhode Island, RIGIS, CC BY 4.0. The new row stands before the one of 2011 and 2018 and holds both its flights: the old row may go. 2003 answers in six seconds, no terms found |
| 350 | US | … South Carolina | new: the coast | no licence | none | in | 1 Jan 2027 | Photo: NOAA along the coast, public domain; USGS beside it. Old: Keenan’s map of Charleston of 1844 and five sheets of 1919 to 1979 (gis.charleston-sc.gov, `External/HistoricMaps`), old enough to be free, laid out by the city without terms. In the world none showed, though they came in the trial: taken out again. The service draws nothing in the small piece (64 points wide, zoom 15) with which the world asks whether a sheet covers a spot, so `flown()` passes over them; `steps()` would lay them. The row stands in the commit 2fac9d0 |
| 351 | US | … South Dakota | in | other grid | new: Sioux Falls | in | 1 Jan 2027 | Photo: USGS; Rapid City 2021 (gis.rcgov.org, `Orthos2021`), CC BY 4.0, was refused. Old: Sioux Falls 1998 to 2014, CC BY 4.0, cut along a grid of its own. Parcels: CC BY 4.0 |
| 352 | US | … Tennessee | no licence | new: Nashville after the tornado of 2020; else no licence | no licence | in | 1 Jan 2027 | Photo: tnmap.tn.gov, quick and sharp, but its terms have to be accepted first. Old: NOAA; Nashville’s maps of 1864 to 1934 and photos since 1996 are “for informational purposes only”, as its parcels are: worth a letter |
| 353 | US | … Texas | new: the coast | new: 1940 to 2016 | new | in | 1 Jan 2027 | Photo: NOAA along the coast, public domain; USGS beside it. Old and parcels: Texas Geographic Information Office, CC0. Its flight of 2008 takes 7 to 16 seconds: left out |
| 354 | US | … Utah | in | none | none | in | 1 Jan 2027 | Photo: USGS. Parcels: CC BY 4.0, but only as shapes |
| 355 | US | … Vermont | in | new: 1974 to 1992 | none | in | 1 Jan 2027 | Old: VCGI, public domain |
| 356 | US | … Virginia | new: the coast; else no licence | no licence | no licence | in | 1 Jan 2027 | Photo: NOAA along the coast, public domain; USGS beside it. The state’s own is quick and sharp (vginmaps.vdem.virginia.gov, `MostRecentImagery_WGS`), its parcels too (`VA_Parcels`): no licence stated, worth a letter. Winchester 2019 (gis.winchesterva.gov, `2019Orthos`) is CC BY 4.0 by the city’s word and quick, but was taken by Pictometry: ask first. Old: Fairfax 1937 to 1990 “for internal or personal use”, Arlington 1865 to 1983 not to be copied. Roanoke County’s parcels, open by their item, were refused |
| 357 | US | … Washington | new: the coast | new: 1980 to 2000 | no licence | in | 1 Jan 2027 | Photo: NOAA along the coast, public domain; USGS beside it. Old: State of Washington, ODbL. King County 1936 may be used, but not sold without an agreement, and so its parcels: worth a letter. Yakima 1994 to 2021, CC BY 4.0, is cut along a grid of its own |
| 358 | US | … West Virginia | in | no licence | new | in | 1 Jan 2027 | Photo: USGS, as a test wants it at Charleston. Old: the flight of 2003 is for the work of the government alone. Parcels: WV GIS Technical Center, anyone may copy and hand on |
| 359 | US | … Wisconsin | no licence | no licence | too slow | in | 1 Jan 2027 | Photo: dnrmaps.wi.gov (`EN_Image_Basemap_Latest_Leaf_Off`), no open licence stated. Old: Milwaukee since 1937, “for reference purposes only”. Parcels: the state’s only as shapes; Columbia County’s, free of restrictions, take 3 to 14 seconds |
| 360 | US | … Wyoming | in | none | none | in | 1 Jan 2027 | Photo: USGS |
