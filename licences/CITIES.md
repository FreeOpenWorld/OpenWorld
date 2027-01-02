# City by city: what is open

`licences/COUNTRIES.md` goes by country. Cities often have more: a model of themselves photographed in 3D, a sharper or newer aerial photo than their country, old plans of their own, a register of when each
house was built, a list of all their trees. This list goes through them once. It grows on the branch `cities`, from the top down: first the **catalogues** (one question there answers for many cities at once),
then the **countries** whose registers hold for every town in them, then the **cities**. What was found is one row of a list:

| What | Where its row goes | What it has to be |
|---|---|---|
| 3D | `CITIES` in `js/mesh.js` | A city as photographed: one surface, or houses that wear their photos. `js/tiles.js` and `js/mesh.js` say at their top what they read. Houses in plain colours are no gain over the ones the world draws itself (looked at in Bern on 1 January 2027): they are noted here and not added |
| Photo | `AERIAL` in `layers/ground.js` | The city’s own aerial photo, if it is sharper or newer than the country’s, which stands in brackets |
| Old maps | `OW.archive` in `layers/archive.js` | Plans and photos older than what the country has, or much finer. **The first row that fits is taken**, so a city’s row stands before its country’s and has to bring along what the country has for the other years; if that cannot be done simply, it is noted here and not added |
| Ages | `OW.registers` in `layers/time.js` | For each house or parcel the year or the period in which it was built |
| Trees | `OW.groves` in `layers/city.js` | Each tree the city looks after as a point, with its kind if possible |

Its terms go into `SOURCES.md` and the page where they were read into `licences/CHECKED.md`.

| Word | Means |
|---|---|
| `?` | not looked at yet. In brackets what shows there today |
| `in` | stands in the world already |
| `new` | found, tried and added on the branch `cities` |
| `nothing better` | there is one, but what shows there today is as good |
| `key` | open, but only with a free key or account, which only the keeper can make: where, stands in the last column |
| `no CORS` | open, but its server lets no other website read it |
| `files only` | open, but handed out as files to download. It would have to be turned into another form and laid out somewhere |
| `no licence` | there is one, but no open licence is stated for it |
| `other form` | open and may be read, but in a form this world cannot read yet: which, stands in the last column |
| `too slow` | open, but an answer takes longer than ten seconds |
| `none` | looked for, nothing found |

How a candidate is tried: `tests/browsers/sources.mjs` (`t` a map, `data` a list or a catalogue, `model` a city in 3D, `text` terms). What the lists of the layers hold for each city is worked out by
`node tests/tools/cities.mjs`. GitHub’s machine stands in the United States: a server that answers there may still shut out Europe, and the other way round (Zurich’s did not answer it). What could only be tried from there
says so.

## Catalogues

| No. | Catalogue | For | Read on | What came of it, what is left |
|---|---|---|---|---|
| K1 | The source list behind opentrees.org: `git clone --depth 1 https://github.com/stevage/opentrees-data`, folder `sources` (read it as text, never run it) | Trees | ? | 222 lists of trees with their addresses. 131 of them stand on servers that can be asked by place: 95 at Esri (the 32 letters in the address are the number of the item: `https://www.arcgis.com/sharing/rest/search?num=100&f=json&q=id:… OR id:…` gives address and licence of two dozen at once), 15 Socrata, 14 WFS, 7 Opendatasoft. Some addresses are from 2020. First look on 1 January 2027, licences as Esri’s catalogue gives them, each still to be read at its source: open are Perth, Hobart, Berlin, Bonn, Frankfurt, Washington, Boulder, Columbus, Sioux Falls, Manlleu, Amherst, Charlottesville, Kamloops, Maple Ridge. Followed up on 1 January 2027 by way of K5 to K8 and the cities’ own catalogues, without the list itself (that run could not clone it): what is open there and can be asked by place is in, see the rows of the cities. Left: Amherst, Manlleu, and the lists that stand on servers of their own, above all outside Europe and North America. 2 January 2027: Esri’s catalogue was asked for lists of trees with an open licence in eleven languages (370 finds). Added from there: **Frankfurt, Cologne, Leipzig, Bratislava** whole, **Halifax, Guelph, Cambridge** and **Oakville** in Ontario, **Kelowna, Fingal** north of Dublin, **Niort**. Left: Barrie (46,622) and Ajax (53,958), whose licences were not read; Burlington, whose server lets no other page read it; Ferndale in Michigan (4,672, CC0); Naperville (95,506, CC0, kinds as codes, felled ones among them); Prešov (`Dreviny_-_pohľad`, CC BY 4.0); Deventer (“open data”, no licence named). Longueuil near Montréal (CC BY 4.0) counts 17.8 million rows, each tree many times over: not fit. Of Zurich there is only a sample of 1,223. Later that day, from the cities’ own catalogues: **Boston, Ottawa, Buffalo, Bogotá, Groningen** and **all of the Netherlands** (L2). **For the next run, first of all:** look once in the world at Utrecht (trees of the Dutch map) and at Hong Kong (years of the houses), which were added after the last look of that run; then add Milan and Burnside, whose lists stand on CKAN servers, a kind nobody has looked at in the world yet: their rows say how they are asked |
| K2 | `https://github.com/OloOcki/awesome-citygml` (README.md) | 3D | ? | City models by country. Most are houses in plain colours, as files. 2 January 2027: not read yet: fetching the page asked for a permission that nobody was there to give |
| K3 | Esri’s catalogue, scenes as photographed: `typekeywords:IntegratedMesh AND access:public AND (licenseinfo:"CC BY" OR …)`, without owner KYTCGIS (Kentucky’s airports), page by page (`&start=101`); then the same for `type:"3DTilesService"` and `type:"Scene Service" AND typekeywords:3DObject` with photos | 3D | 2 Jan 2027 | First look on 1 January 2027, 147 finds: **Auckland** from its centre to the airport (added), **Melbourne** of 2020 in ten parts (`CBD_WGS84`, `Southbank_WGS84` and others, CC BY; the world shows the one of 2018), the campus in Norfolk, Virginia (CC BY). Christchurch is CC BY-NC. Read through on 2 January 2027: every scene of this kind with an open word in its licence field (Creative Commons, Etalab, dl-de, OGL, IODL, NLOD, public domain and the like in eight languages), all other scenes by how often they were opened, up to the eight hundredth, and every *3DTilesService*. Added: **Riga** whole, **Nancy**, the centre of **Cergy**, **Osnabrück**, the campus in **Norfolk**. The **Sunshine Coast** was added and came out again, for it did not show (see Maroochydore). Left out for its licence: **Cuxhaven** (see its row). Quick and readable, but no licence named: Madrid in eight zones (`tiles-eu1.arcgis.com/UrtTdLP2PYSxwtI6`, `ZONA1` to `ZONA8`), Cambridge in Massachusetts 2024, Launceston 2022, Oberhausen, Banská Bystrica, Žilina, Konstanz, Fredericton, Maple Ridge, Segovia, Frederiksberg, parts of Cologne: each wants a letter. Open, in another form: Geneva 2019 (I3S 1.5 without pages), some sixty-five suburbs of Wellington (houses that wear photos, `3DObject`, CC BY 4.0) |
| K4 | Cities in 3D Tiles: what Cesium, the OGC and the national geoportals list as open photographed meshes; search by the words *3D mesh*, *photomesh*, *Mesh 3D*, *maillage 3D*, *malla 3D*, *siatka 3D*, *3D-Mesh*, *reality mesh* with *open data* | 3D | ? | 2 January 2027: read are what Esri holds as 3D Tiles (see K3), data.gouv.fr and opendata.swiss. Left to be tried from Europe, for they gave GitHub’s machine no answer: *3D-Mesh NW*, all of North Rhine-Westphalia (opengeodata.nrw.de, record 5352fddb-9f77-4ed9-8c22-3e5d2a4d9b0c at open.nrw; its licence is still to be read), and *Maquette 3D 2020 – MEL* of Lille (Licence Ouverte 2.0, `webimaging.lillemetropole.fr/externe/maillage/2020_mel_5cm/`). Fourteen towns of the Auvergne and round it, photographed in 2021, lie ready as 3D Tiles (`https://3d.craig.fr/datasets/Clermont/3dtiles/tileset.json`, also Aurillac, Bourgoin, Gex, Issoire, LePuy, Montlucon, Moulins, Riom, St-Etienne, Valence, Vienne, Vichy, Voiron): the record of the flight says Licence Ouverte 2.0 and that it is archived, the record of the models says “notspecified”: one letter to the CRAIG could open all fourteen. Files only: Zurich 2025, Launceston 2015. Left: the words in Italian, Spanish and Polish outside Esri’s catalogue, and what Cesium lists |
| K5 | Esri’s catalogue: feature layers of buildings or parcels with the year: *year built*, *Baujahr*, *année de construction*, *bouwjaar*, *año de construcción*, *anno di costruzione*, *byggeår*, with an open licence | Ages | ? | 1 January 2027: the 257 finds for *year built*, those for *building age*, *building footprints* and parcels, and the other languages are read. Added: Connecticut, nine counties of Utah, Syracuse, Cleveland, Jackson County (Oregon), New Westminster, Las Palmas, Naperville, West Palm Beach, Mesa County (Colorado), Napa County. Open but without years: the counties of Ada, Adams, Douglas, Madison (Illinois), Lincoln, Fulton and Cass (Fargo), Johns Creek, Summit and Tooele in Utah. Left: the parcels of Boulder, Pitkin, Gilpin and San Miguel County in Colorado, of Santa Monica and Taos; the buildings of Bryan (Texas). Whole states lay out their parcels with the year as well, and name no licence in the item, only a disclaimer: Florida, Massachusetts, New Jersey, Maryland, New York; North Carolina points to a page of terms (nconemap.gov/pages/terms) that no machine reads. Texas gives its own out under CC0 (TxGIO, *Land Parcels*, `year_built`), but its server answers no questions: files only, county by county. One letter to each of them could open a state |
| K6 | Socrata’s catalogue `https://api.us.socrata.com/api/catalog/v1?q=…&only=datasets&limit=100`: *building footprints*, *year built*, *parcels year built*, *tree inventory*, *street trees* | Ages, trees | 1 Jan 2027 | All five words are read. Added: the years of the houses of Winnipeg and Calgary, and the trees of New York, Austin, Denver, Bloomington, Providence, Camden, Calgary and Winnipeg. Left out: Edmonton, Chicago and San Francisco (see their rows), Oakland, and what names no licence (`CHECKED.md`) |
| K7 | Opendatasoft’s catalogues `…/api/explore/v2.1/catalog/datasets?where=…` at data.opendatasoft.com and at the cities’ own sites: *arbres*, *bâtiments*, *Bäume*, *Gebäude*, *árboles*, *alberi* | Ages, trees | ? | 1 January 2027: trees are read in all these languages, and two dozen cities are added from there. So are the finds for *year built*, *Baujahr* and *Wohnungsregister*: Paderborn, Melbourne and Basel-Landschaft are added. Of *bâtiments* there are 1,286 finds: the years of the houses of France now come from one list (L5), so they are hardly needed. 2 January 2027: Noisy-le-Grand, Seine Ouest and Seine-Saint-Denis are added. Left: Tourcoing (`opendata.tourcoing.fr`, whose certificate has run out) and Liège. The 527,663 of the Hauts-de-Seine have neither kind nor height, only the width of the crown, and most lie within the box of Paris, which comes first; the list of the Hérault gave no answer within a minute. Long Beach has only the 1,728 trees of one grant |
| K8 | The national catalogues: data.gouv.fr (`/api/1/datasets/?q=`), data.gv.at, opendata.swiss, govdata.de, datos.gob.es, dati.gov.it, data.overheid.nl, dati of Belgium, Finland (avoindata.fi), Norway, Denmark, Poland (dane.gov.pl), data.gov.uk, data.gov.sg, data.gov.hk, data.gov.tw: trees, years of houses, orthophotos and old plans of cities | All | ? | 1 January 2027: read are govdata.de (*Baumkataster*, 89 finds) and opendata.dk (*træer*), and single entries of data.gouv.fr, data.gv.at, data.overheid.nl. The catalogues of Switzerland, the Netherlands, the United Kingdom and Berlin let no other page read them: ask them with `text`, not with `data`. data.gov.au answers 403. Found and only files: the trees of Erlangen, Duisburg, Krefeld, Wesel (CSV, KML), Aarhus in 3D in 2006 (DWG, CC0). Left: everything else, above all photos and old plans. 2 January 2027: read for photos and trees are data.gv.at (Linz has its trees and its photos of 1988 as files, CC BY 4.0) and opendata.swiss (Bern’s photo of 2026, Zurich’s trees as files). The Dutch catalogue was asked for the trees of Utrecht, Groningen and Dronten: Groningen is added; Dronten (CC0, WFS) is left |
| K9 | The photos and old maps that the mappers of OpenStreetMap use: `npm pack @openstreetmap/id`, `package/data/imagery.json`: every row that is one city’s | Photo, old maps | ? | First look on 1 January 2027 (version 2.43.1): 891 of its 1,698 rows cover no more than a town or a county, and 74 of these name an open licence in their own line of credit. The world has most of them (Bologna, Gothenburg, Toronto, Coquitlam, Maple Ridge, Port Coquitlam, Kelowna, the Township of Langley). Still to be read at their source, tried, and held against what shows there today: Munich (20 cm, spring 2025, dl-de/by 2.0, `geoportal.muenchen.de`, layer `luftbild`), Delta (2006 to 2022), the City of Langley (2025) and Courtenay (2016 to 2025) in British Columbia, Toulouse (2007 to 2019, `wms.openstreetmap.fr`), Lidingö (2012, CC0), Linköping (2010), Sollentuna (2016), and Japanese towns at `tiles.osmf.jp`. Stockholm is called CC0 there, but its server reserves all rights. The other 817 rows name only an owner; old maps are not gone through yet. 2 January 2027: all rows that lie over a city of this list were gone through; fifty photos were tried and held against what shows today. Added: **Vienna, Munich, Strasbourg, Nancy, Rennes, Tampere, Turku**. The rest is in the rows of the cities. To be tried from Europe: Zurich (canton, 5 cm), Basel, Geneva, Lyon, Lille, Brussels, Hamburg. Left: the old maps of single towns, and the rows of towns that are not in this list |
| K10 | Old city plans laid out as tiles by archives and libraries: Esri’s catalogue with *historical map*, *Stadtplan*, *plan de ville*, *pianta*, *plano histórico* and an open licence; Allmaps; national and city archives | Old maps | ? | 2 January 2027: Esri’s catalogue is read for *historical map*, *historic map*, *old map*, *fire insurance* and the like in seven languages with an open licence. Added from there: **Lambeth** in London. Found by way of K9 and added: **Sweden**, the whole country on three maps (CC0), and the seventeen flights of **Strasbourg** since 1932. Noted, because a row of theirs would have to hold what the country has for the other years: Wellington 1840 (CC BY 3.0 NZ, `tiles.arcgis.com/tiles/CPYspmTk3abe6d7i`, `1840_PlanofWellington_NZCompany`), Toronto 1856 (public domain, `wjcPoefzjpzCgffS`, `City_of_Toronto_1856`), Boston about 1775 (Leventhal Center), the insurance maps of Austin 1877 to 1921, Athens in Ohio and Tulsa. Left: Allmaps and the archives’ own sites |

## Countries whose registers hold for every town

| No. | Country | Ages | Trees | 3D | Read on | What was found |
|---|---|---|---|---|---|---|
| L1 | CZ Czechia | in | none | none | 2 Jan 2027 | RÚIAN. Trees: no list of the whole country; its map at 1:10,000 (ZABAGED) marks lonely trees only. 3D: no model of the whole country that wears photos |
| L2 | NL Netherlands | in | new | ? |  | The years of the Dutch register stand in OpenStreetMap. The register itself (BAG, WFS 2.0.0 of PDOK, `bouwjaar`) can be read too, but sends outlines of some five megabytes for each block. PDOK’s houses in 3D are packed with Meshopt (other form) and wear no photos. Trees: the large-scale map of the country (BGT, OGC API of PDOK, `https://api.pdok.nl/kadaster/bgt/ogc/v1`, `vegetatieobject_punt`, CC0) holds the place of each tree, without its kind, where a municipality has entered them. Tried in the middle of fourteen towns: Rotterdam, The Hague, Utrecht, Haarlem, Leiden, Tilburg, Zwolle, Leeuwarden, Middelburg and Venlo have them, Maastricht, Nijmegen, Enschede and Amersfoort have not. Added for the whole country, behind the towns with lists of their own |
| L3 | CH Switzerland | a part: Zurich, Basel-Landschaft | ? | nothing better |  | Ages: the federal register of buildings (GWR, `ch.bfs.gebaeude_wohnungs_register`) at api3.geo.admin.ch. 3D: swissBUILDINGS3D can be read, free with credit, but wears no photos. The register names year or period of each house (`gbauj`, `gbaup`), but its service allows forty questions a minute and its documentation says that whoever asks box after box is shut out: not added. Ask the Federal Statistical Office, or take its files. Cantons and cities may lay out their own part of it: Basel-Landschaft does and is added; Basel names its years in one list and its doors in another (`100230`, `100231`). The canton of Zurich lays out its part, *Gebäudealter* (`https://maps.zh.ch/wfs/OGDZHWFS`, `ms:ogd-0415_stat_gebaeudealter_f`, open use according to opendata.swiss, other pages may read it, degrees are offered): it answered GitHub’s machine again on 2 January 2027, in two to three seconds, and is added: the whole canton, outlines with the year of nearly every house |
| L4 | ES Spain | other form | ? | ? | | Ages: the cadastre’s INSPIRE service of buildings (`https://ovc.catastro.meh.es/INSPIRE/wfsBU.aspx`, `dateOfConstruction`) may be read by other pages and answered on 1 January 2027, but only in GML, in metres, and some 600 KB for 200 by 200 metres. Las Palmas lays out its own part of it, which is added |
| L5 | FR France | new | a part: two dozen towns | a part: Lyon, Nancy, Cergy | 2 Jan 2027 | Ages: the buildings of the IGN’s *BD TOPO* (`https://data.geopf.fr/wfs/ows`, `BDTOPO_V3:batiment`, `date_d_apparition`, Licence Ouverte 2.0) for every town: a year for about two in three, in Réunion for one in three. Guadeloupe has fewer, Martinique, Guyana and Mayotte have none. The BDNB of the CSTB (`api.bdnb.io`) may be read too, in metres of its own grid, and draws on the same land registry. Paris has its own, which comes first. Trees: no list for the whole country, see the cities. 3D: no model of the whole country that wears photos; data.gouv.fr and Esri’s catalogue are read, see K4 for Lille, Strasbourg and the Auvergne |
| L6 | DK Denmark | key | ? | ? |  | Ages: the register of buildings (BBR) at the Datafordeler (`https://wfs.datafordeler.dk/BBR/BBR_WFS/1.0.0/WFS`, `bygning_current`) wants a key in its address. A private person can make one in the administration of datafordeler.dk, signing in with an e-mail address or MitID; what it costs the guides do not say. The same houses with their years lie as one file at dataforsyningen.dk (number 3829) |
| L7 | NO Norway | ? | ? | ? | | |
| L8 | SE Sweden | ? | ? | ? |  | Old maps: the whole country on three maps since 1827, CC0 (`ext-geodata-raster.lansstyrelsen.se`), added. To be looked at once more: in Kiruna, where only the map of the General Staff has a sheet, the year 1950 showed nothing after half a minute; Uppsala and Gothenburg were well |
| L9 | FI Finland | key | none | ? |  | Ages: the region’s own list of all buildings of Helsinki, Espoo, Vantaa and Kauniainen (`https://kartta.hsy.fi/geoserver/wfs`, `asuminen_ja_maankaytto:pks_rakennukset_paivittyva`) answers well, but lets no other page read it. For the whole country: *Ryhti*, the register of the built environment, which the Finnish Environment Institute (Syke) lays out under CC BY 4.0 (`https://paikkatiedot.ymparisto.fi/geoserver/ryhti_building/wfs`, `ryhti_building:open_building`, a point for each building, `completion_date`, place in `point_location_geometry_data`). Tried in Oulu, Espoo and Porvoo on 2 January 2027: half a second, other pages may read it, 19 houses in 20 have their year. It answers without a key, but its page asks whoever runs an application for longer to request an identifier of his own by mail to gistuki@syke.fi, free of charge: **one mail by the keeper, then one row (H.wfs, as Slovenia’s) dates the houses of all Finland**. Old maps: Vantaa and Espoo are added. Trees: no list for the whole country, see the cities |
| L10 | EE Estonia | ? | a part: Tartu | ? | | Trees: Tartu’s are added. Ages: the register of buildings (EHR) was in the newspapers in 2026 because it shows too much about people’s homes: left alone |
| L11 | LV Latvia, LT Lithuania | a part: Lithuania | ? | ? | | Ages: all of Lithuania is added, out of the Real Property Register: 461,468 homes and the other houses in a second list, a point for each, CC BY 4.0 (State Data Agency, `osp-sdg.stat.gov.lt`, `ntr_gyvenamieji_pastatai_geo_et` and `ntr_negyvenamieji_pastatai_geo_et`). Most old houses are entered as 1940, which is shown as “by 1940”. In Vilnius and Kaunas half of the houses and more got their year. Latvia: its cadastre is files only, as far as its catalogue could be read (data.gov.lv lets no other page read it) |
| L12 | PL Poland | ? | ? | ? | | City meshes of GUGiK are files only |
| L13 | SI Slovenia, HR Croatia | new | ? | ? | | Ages: Slovenia’s *Kataster nepremičnin* (`https://ipi.eprostor.gov.si/wfs-si-gurs-kn/wfs`, `SI.GURS.KN:STAVBE`, `LETO_IZGRADNJE`, CC BY 4.0) for every town, a point for each building, nearly all with a year. Asked by the older words (WFS 1.0.0) it sends twenty times as much. Croatia: not looked at yet |
| L14 | BE Belgium: Flanders, Wallonia, Brussels | ? | a part: Brussels, Ghent, Namur, Liège | ? | | Trees: no list of a whole region can be asked. Wallonia’s large-scale map (PICC, `geoservices.wallonie.be`, `TOPOGRAPHIE/PICC_VDIFF`) may be read by other pages, but which of its layers holds the trees was not found. Brussels Mobility’s own (`data.mobility.brussels`, `bm_public_space:trees`) stand in the list of the City already |
| L15 | LU Luxembourg | ? | ? | ? | | |
| L16 | DE Germany, state by state | ? | ? | ? | | Hamburg and Brandenburg are in with their meshes |
| L17 | AT Austria | ? | ? | ? | | Vienna’s mesh belongs to the firm that made it (asked in December 2026) |
| L18 | IT Italy | none | a part: Milan, Bologna | none | | The national catalogue (dati.gov.it) answers a page and was read on 2 January 2027 for trees, years of houses, 3D, old maps and photos. Trees: Milan is added, Florence, Padua, Prato, Alessandria, Messina, Matera and Chivasso are files only, all CC BY 4.0. Years of houses: only the old centre of Genoa, as files. 3D with photos: none |
| L19 | GB United Kingdom, IE Ireland | ? | ? | ? | | |
| L20 | JP Japan | ? | ? | in | | PLATEAU’s models hold a year for some cities |
| L21 | SG Singapore, HK Hong Kong, TW Taiwan, KR South Korea | ? | ? | ? |  | Ages: Hong Kong is added, a point for each private building (see its row) |
| L22 | NZ New Zealand, AU Australia | ? | a part: Victoria | ? | | Trees: the State of Victoria has found every tree of its towns from the air, eleven million, gardens too, with their heights (*Vicmap Vegetation, Tree Urban*, `services-ap1.arcgis.com/P744lA0wf4LlBZ84`, CC BY 4.0). Counted town by town: Greater Melbourne, Sale and Ballarat have them, Geelong, Bendigo, Warragul, Moe, Gisborne and Wonthaggi have none. Added for Greater Melbourne and Sale, behind the towns with lists of their own |

## Cities

The country, and the state where the lists go by it, as the geocoder gives them (`OW.here`).

| No. | City | Country · state | Lies at | 3D | Photo | Old maps | Ages | Trees | Read on | What was found, and what else this city opens that is worth a look |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Prague | CZ · Prague | 50.087, 14.421 | in | no licence (ČÚZK) | in: since 1791 | in | in | 2 Jan 2027 | Photo: the city’s own at 10 cm, flown on 8 June 2024 (`gs-pub.praha.eu/imgs/rest/services/ort/letecke_snimkovani`), answers well and is sharper, but neither the service nor geoportalpraha.cz names a licence for it |
| 2 | Helsinki | FI · Uusimaa | 60.170, 24.940 | in | new: City of Helsinki | in: since 1749 | new | new | 2 Jan 2027 | Ages: the city’s own register, three houses in four, CC BY 4.0. Trees: 71,236, kind, CC BY 4.0. Photo: always its newest flight, in January 2027 the one of April 2026 at 5 cm, CC BY 4.0. Its flights of 1932 to 1988 stand on the same server: the record of them (avoindata.suomi.fi, *Helsingin ortoilmakuvat*) names no other owner any more, so they could join its old maps |
| 3 | Hamburg | DE | 53.550, 9.993 | in | ? (Freie und Hansestadt Hamburg) | in: since 1925 | too few years | new |  | Trees: those along the streets, kind, girth, year, dl-de/by 2.0, in the copy Esri Deutschland laid out (2025); the city’s own server gave GitHub’s machine no answer. Photo: the flights of every year up to 2026 (`geodienste.hamburg.de/wms_dop_zeitreihe_unbelaubt`) gave GitHub’s machine no answer: to be tried from Europe. Ages: its houses with their year (`baujahr__`) lie at Esri (`services2.arcgis.com/jUpNdisbWqRpMo35`, *Gebäude_Hamburg*, dl-de/by 2.0) and answer well, but only 57 of 297 in the middle of the city have one |
| 4 | Berlin | DE · Berlin | 52.520, 13.405 | files only | nothing better (Geoportal Berlin) | in: since 1902 | other form | new | 2 Jan 2027 | Trees: 434,765 along the streets and those of the parks, kind, height, girth, year, dl-de/zero 2.0. Ages: only block by block, the decade in which most of its dwellings were built (`gdi.berlin.de/services/wfs/ua_gebaeudealter`, `ua_gebaeudealter_baualter`, 2016, dl-de/zero 2.0). 3D: the mesh of the whole city is handed out as files (businesslocationcenter.de). Photo: what shows is the city’s own |
| 5 | Vienna | AT · Vienna | 48.208, 16.373 | no licence | new: Stadt Wien | in: since 1938 | waits | in | 2 Jan 2027 | Ages: *Bauperioden und Bautypologien Wien* (440,752 outlines with periods like 1849-1859, CC BY 4.0, `ogdwien:GEBAEUDETYPOGD` at data.wien.gv.at, column `OBJ_STR_TXT`) may be read, but on 1 January its server ended three questions in four with an error, and it sends some 13,000 outlines for a block: try again. `ogdwien:GEBAEUDEINFOOGD` names year and architect of single houses, as points. Tried again on 2 January 2027: one question in three was answered (650 outlines for 300 by 200 metres, half of them with a period), the others ended in an error. 3D: the mesh belongs to the firm that made it (L17) |
| 6 | Zurich | CH · Zurich | 47.377, 8.541 | ? | ? (swisstopo) | ? (since 1844) | new | ? |  | Trees: the city’s server (`ogd.stadt-zuerich.ch`, *Baumkataster*) gave GitHub’s machine no answer: to be tried from Europe. Photo: the canton’s own of 2024 and 2025 at 5 cm (`wms.zh.ch`) gave GitHub’s machine no answer: to be tried from Europe. 3D: *3D-Mesh 2025 Stadt Zürich*, files only. Ages: see L3, to be tried from Europe. Ages: the register of the whole canton (L3), some houses of the old town with their year since 1306 |
| 7 | Basel | CH · Basel-City | 47.557, 7.593 | ? | ? (swisstopo) | ? (since 1844) | other form | new |  | Trees: 32,813, kind and day of planting, CC BY 4.0. Ages: the canton’s register of buildings (`data.bs.ch`, `100230`, CC BY 4.0) gives years without a place in degrees. Photo: the canton’s own (`wms.geo.bs.ch`) gave GitHub’s machine no answer: to be tried from Europe |
| 8 | Geneva | CH · Geneva | 46.204, 6.143 | other form | ? (swisstopo) | ? (since 1844) | ? | ? |  | Photo: the canton’s own of 2024 at 4 cm (SITG) gave GitHub’s machine no answer: to be tried from Europe. 3D: `Mesh3D_GENEVE_2019` (SITG), I3S 1.5 without pages |
| 9 | Bern | CH · Bern | 46.948, 7.447 | nothing better | nothing better (swisstopo) | ? (since 1844) | other form | new |  | Photo: the city’s own of April 2026 at 10 cm (`map.bern.ch`, *Orthofoto 2026*, free for any use) is newer than swisstopo’s, no sharper and blue in the shadows. Trees: those the city looks after, kind, year, free for any use with credit. Ages: *Gebäudehistorie* (`map.bern.ch/arcgis/rest/services/Geoportal/Gebaeudehistorie/MapServer/0`) holds the history of each house, but written as a page with a table and not as a year. 3D: houses in plain colours |
| 10 | Lausanne | CH · Vaud | 46.520, 6.633 | ? | ? (swisstopo) | ? (since 1844) | ? | ? | | |
| 11 | Paris | FR · Ile-de-France | 48.857, 2.352 | none | ? (IGN) | ? (since 1756) | in | in | | |
| 12 | Lyon | FR · Auvergne-Rhône-Alpes | 45.760, 4.836 | in | new: Métropole de Lyon | nothing better (since 1756) | new | new | 2 Jan 2027 | Ages: IGN, as for all of France (L5). Trees: 112,733 along the streets of the Métropole, kind, height, girth, year, Licence Ouverte 2.0. Photo: the flight of 2023 at 5 cm (`data.grandlyon.com/geoserver/grandlyon/ows`, `ortho_latest`, always the newest), Licence Ouverte 2.0; the server answers GitHub’s machine in a second at one time and not at all at another. The same server holds the city **photographed by night** in February 2023 (`Ortholuminoplan_2023_vol1_CC46`, early, and `vol2`, late; Licence Ouverte 2.0): every street lamp as it shines, which would suit the lamps and the lit monuments. Old maps: none of its own there |
| 13 | Nantes | FR · Pays de la Loire | 47.218, -1.554 | none | files only | ? (since 1756) | new | new | | Trees: 123,837 of the whole Métropole, kind, height class, trunk, Licence Ouverte. Ages: IGN, as for all of France (L5). Photo: its own of 2022 (data.nantesmetropole.fr), as files |
| 14 | Toulouse | FR · Occitania | 43.604, 1.444 | none | nothing better (IGN) | ? (since 1756) | new | new |  | Trees: 124,214, kind, height class, year, Licence Ouverte 2.0. Ages: IGN, as for all of France (L5). Photo: its own of 2019 is sharp but older |
| 15 | Bordeaux | FR · Nouvelle-Aquitaine | 44.838, -0.579 | files only | ? (IGN) | ? (since 1756) | new | new | | Trees: 86,361 of the Métropole, kind, height, girth, year, Licence Ouverte. Ages: IGN, as for all of France (L5). 3D: *bati3d*, houses with photos on them (opendata.bordeaux-metropole.fr), as 3DS files |
| 16 | Strasbourg | FR · Grand Est | 48.573, 7.752 | waits for a word of the keeper | new: Eurométropole, 2022 | new: since 1756, its own flights since 1932 | new | new |  | Trees: 84,426 of the Eurométropole, kind, height, trunk, Licence Ouverte 2.0. Ages: IGN, as for all of France (L5). 3D: *Photomaillage 3D 2022* (`pm3d_2022`, Licence Ouverte 2.0), but its sheet asks for three logos on every medium: the keeper decides. Mended after the last look on 2 January 2027 and not seen since: to be looked at once more before it is published (its own photo still gave way to the one of the IGN) |
| 17 | Rennes | FR · Brittany | 48.117, -1.678 | none | new: Rennes Métropole, 2021 | ? (since 1756) | new | new |  | Trees: 191,745 of the Métropole, kind, height, girth, ODbL. Ages: IGN, as for all of France (L5) |
| 18 | Lille | FR · Hauts-de-France | 50.637, 3.063 | ? | ? (IGN) | ? (since 1756) | new | ? |  | Ages: IGN, as for all of France (L5). Photo: *Orthophotographie – MEL – 2025* at 5 cm and the flights of 1960, 1983, 1997, 2006, 2008 and 2011 (Licence Ouverte 2.0, `mel-geoserver.lillemetropole.fr/geoserver/ows`, `Raster:2025_ortho_mel_5cm`) turn GitHub’s machine away: to be tried from Europe. 3D: *Maquette 3D 2020*, the same |
| 19 | Marseille | FR · Provence-Alpes-Côte d'Azur | 43.296, 5.370 | none | ? (IGN) | ? (since 1756) | new | none | | Ages: IGN, as for all of France (L5). Trees: neither the Métropole (data.ampmetropole.fr) nor data.gouv.fr holds a list |
| 20 | Montpellier | FR · Occitania | 43.611, 3.877 | none | ? (IGN) | ? (since 1756) | new | none | | Ages: IGN, as for all of France (L5). Trees: only its remarkable ones of 2011 |
| 21 | Grenoble | FR · Auvergne-Rhône-Alpes | 45.188, 5.724 | none | ? (IGN) | ? (since 1756) | new | files only | | Ages: IGN, as for all of France (L5). Trees: 31,670, ODbL (data.metropolegrenoble.fr, *arbres-grenoble*), as files |
| 22 | Nice | FR · Provence-Alpes-Côte d'Azur | 43.710, 7.262 | none | ? (IGN) | ? (since 1756) | new | files only | | Ages: IGN, as for all of France (L5). Trees: *ev_arbre_opendata_2026* (opendata.nicecotedazur.org), Licence Ouverte, as CSV and GeoJSON |
| 23 | Amsterdam | NL · North Holland | 52.370, 4.895 | ? | ? (Beeldmateriaal Nederland) | ? (since 1815) | in: OpenStreetMap | new | | Trees: kind, height class, year, CC0 |
| 24 | Rotterdam | NL · South Holland | 51.922, 4.479 | in | ? (Beeldmateriaal Nederland) | ? (since 1815) | in: OpenStreetMap | new |  | Trees: their places without their kinds, from the Dutch large-scale map (L2). The city’s own list at its old address (`diensten.rotterdam.nl`) is gone |
| 25 | The Hague | NL · South Holland | 52.079, 4.312 | ? | ? (Beeldmateriaal Nederland) | ? (since 1815) | in: OpenStreetMap | new |  | Trees: their places without their kinds, from the Dutch large-scale map (L2) |
| 26 | Utrecht | NL · Utrecht | 52.091, 5.122 | ? | ? (Beeldmateriaal Nederland) | ? (since 1815) | in: OpenStreetMap | new |  | Trees: their places without their kinds, from the Dutch large-scale map (L2). The city’s own *bomenkaart 2026* (arcgis.com, `f88d256383404e3ea1a5781876f33b0b`) has kind and year and answers well, but names no licence: one letter could open it |
| 27 | Eindhoven | NL · North Brabant | 51.441, 5.478 | ? | ? (Beeldmateriaal Nederland) | ? (since 1815) | in: OpenStreetMap | new | | Trees: 127,859, kind, height class, year, public domain |
| 28 | Groningen | NL · Groningen | 53.219, 6.567 | ? | ? (Beeldmateriaal Nederland) | ? (since 1815) | in: OpenStreetMap | new |  | Trees: 126,071, kind, year, height class, CC BY 4.0 |
| 29 | Brussels | BE · Brussels-Capital | 50.847, 4.352 | ? | ? (Digitaal Vlaanderen) | ? (since 1712) | ? | new |  | Trees: 31,695 within the City of Brussels (not the other 18 communes), kind, CC BY 4.0. Photo: the Region’s own (UrbIS) answered 503: to be tried again |
| 30 | Antwerp | BE · Antwerp | 51.221, 4.400 | ? | ? (Digitaal Vlaanderen) | ? (since 1712) | ? | no licence | | Trees: *boom*, every tree the city looks after, kind in Latin and trunk (`geodata.antwerpen.be/arcgissql/rest/services/P_Portal/portal_publiek6/MapServer/676`), 1,400 in a square kilometre, half a second, may be read by other pages. Its entry says only that it is to be used “als referentie, niet als limitatieve lijst”, no licence: one letter could open it |
| 31 | Ghent | BE · East Flanders | 51.054, 3.725 | ? | ? (Digitaal Vlaanderen) | ? (since 1712) | ? | new | | Trees: 68,240, kind, girth, year, free reuse |
| 32 | Bruges | BE · West Flanders | 51.209, 3.225 | ? | ? (Digitaal Vlaanderen) | ? (since 1712) | ? | ? | | |
| 33 | Liège | BE · Liège | 50.645, 5.573 | ? | ? (Service public de Wallonie) | ? (since 1770) | ? | new | | Trees: 28,468, kind in Latin, height, girth, a few with their year, CC BY 4.0 |
| 34 | Namur | BE · Namur | 50.467, 4.867 | files only | ? (Service public de Wallonie) | ? (since 1770) | ? | new | | Trees: 12,261, kind, CC BY. 3D: houses with photos on them, in squares of 200 metres (data.namur.be), as CityGML and SketchUp files |
| 35 | Luxembourg | LU | 49.611, 6.130 | ? | ? (Administration du cadastre et de la topographie) | in: since 1967 | ? | ? | | |
| 36 | Cologne | DE · North Rhine-Westphalia | 50.938, 6.960 | ? | ? (Geobasis NRW) | ? (since 1836) | ? | new |  | Trees: 153,094, kind, height, trunk, some with their year, dl-de/zero 2.0, in the copy Esri Deutschland laid out; the city’s own (WFS of geoportal.stadt-koeln.de) answers only in metres of its own grid (EPSG:25832). Photo: *TrueDOP 2024*, every house from straight above (`geoportal.stadt-koeln.de/wss/service/luftbilder_2024_wms/guest`, `luftbilder_24`, dl-de/zero 2.0), answers in one to five seconds; whether it beats the State’s could not be seen, for that one gave GitHub’s machine no answer. 3D: parts of the town at Esri, no licence named |
| 37 | Düsseldorf | DE · North Rhine-Westphalia | 51.225, 6.776 | ? | ? (Geobasis NRW) | ? (since 1836) | ? | ? | | |
| 38 | Dortmund | DE · North Rhine-Westphalia | 51.514, 7.465 | ? | nothing better (Geobasis NRW) | ? (since 1836) | ? | new |  | Trees: 155,592, kind, height, girth, year, dl-de/zero |
| 39 | Essen | DE · North Rhine-Westphalia | 51.456, 7.012 | ? | nothing better (Geobasis NRW) | ? (since 1836) | ? | ? |  |  |
| 40 | Bonn | DE · North Rhine-Westphalia | 50.735, 7.102 | ? | ? (Geobasis NRW) | ? (since 1836) | ? | new | | Trees: 65,663, kind, CC0, in the copy Esri Deutschland laid out (the city’s own is one file); some of its umlauts are broken |
| 41 | Münster | DE · North Rhine-Westphalia | 51.962, 7.626 | ? | ? (Geobasis NRW) | ? (since 1836) | ? | ? | | |
| 42 | Aachen | DE · North Rhine-Westphalia | 50.776, 6.084 | ? | ? (Geobasis NRW) | ? (since 1836) | ? | ? | | Trees: *Baumkataster Stadt Aachen* (WFS of geoserver.aachen.de, dl-de/by 2.0) gave GitHub’s machine no connection: to be tried from Europe |
| 43 | Munich | DE · Bavaria | 48.137, 11.575 | ? | new: City of Munich, 2025 | ? (none) | ? | ? |  | Mended after the last look on 2 January 2027 and not seen since: to be looked at once more before it is published (beyond the edge of the city the drawn ground showed; now the state’s photo lies there) |
| 44 | Nuremberg | DE · Bavaria | 49.454, 11.077 | ? | ? (Bayerische Vermessungsverwaltung) | ? (none) | ? | ? | | |
| 45 | Augsburg | DE · Bavaria | 48.371, 10.898 | ? | ? (Bayerische Vermessungsverwaltung) | ? (none) | ? | ? | | |
| 46 | Stuttgart | DE · Baden-Württemberg | 48.776, 9.183 | ? | no licence (LGL Baden-Württemberg) | ? (none) | ? | ? |  | Photo: the city’s own (Stadtmessungsamt) needs 13 seconds near the ground and names no licence |
| 47 | Karlsruhe | DE · Baden-Württemberg | 49.009, 8.404 | ? | ? (LGL Baden-Württemberg) | ? (none) | ? | ? |  | Trees: the city’s server gave GitHub’s machine no answer: to be tried from Europe |
| 48 | Freiburg | DE · Baden-Württemberg | 47.999, 7.842 | ? | ? (LGL Baden-Württemberg) | ? (none) | ? | new | | Trees: kind, height, girth, year, dl-de/by 2.0 |
| 49 | Mannheim | DE · Baden-Württemberg | 49.488, 8.469 | ? | ? (LGL Baden-Württemberg) | ? (none) | ? | ? | | |
| 50 | Ulm | DE · Baden-Württemberg | 48.401, 9.988 | ? | ? (LGL Baden-Württemberg) | ? (none) | ? | ? | | |
| 51 | Frankfurt | DE · Hesse | 50.111, 8.682 | ? | ? (HVBG) | ? (none) | ? | new |  | Trees: 163,569, kind, height, girth, year, as of February 2025, dl-de/by 2.0, in the copy Esri Deutschland laid out (the city’s own is a CSV at offenedaten.frankfurt.de) |
| 52 | Wiesbaden | DE · Hesse | 50.082, 8.240 | ? | ? (HVBG) | ? (none) | ? | ? | | |
| 53 | Kassel | DE · Hesse | 51.312, 9.480 | ? | ? (HVBG) | ? (none) | ? | ? | | |
| 54 | Leipzig | DE · Saxony | 51.340, 12.375 | ? | ? (GeoSN) | ? (since 1922) | ? | new |  | Trees: 173,102, kind, height, girth, year, as of November 2023, dl-de/by 2.0, in the copy Esri Deutschland laid out (the city’s own server lets no other page read it) |
| 55 | Dresden | DE · Saxony | 51.050, 13.738 | ? | ? (GeoSN) | ? (since 1922) | ? | new | | Trees: about 120,500, kind, height, trunk, dl-de/by 2.0 |
| 56 | Chemnitz | DE · Saxony | 50.832, 12.924 | ? | ? (GeoSN) | ? (since 1922) | ? | new | | Trees: kind, year, dl-de/by 2.0 |
| 57 | Bremen | DE · Bremen | 53.076, 8.807 | ? | ? (Landesamt GeoInformation Bremen) | ? (none) | ? | ? | | |
| 58 | Hanover | DE · Lower Saxony | 52.374, 9.738 | ? | ? (LGLN) | ? (none) | ? | ? | | |
| 59 | Braunschweig | DE · Lower Saxony | 52.264, 10.523 | ? | ? (LGLN) | ? (none) | ? | ? | | |
| 60 | Rostock | DE · Mecklenburg-Western Pomerania | 54.092, 12.131 | ? | ? (GeoBasis-DE / MV) | ? (none) | ? | new | | Trees: kind, height, girth, CC0 |
| 61 | Kiel | DE · Schleswig-Holstein | 54.323, 10.135 | ? | ? (GeoBasis-DE / LVermGeo SH) | ? (since 1878) | ? | ? | | |
| 62 | Potsdam | DE · Brandenburg | 52.396, 13.058 | in | ? (GeoBasis-DE / LGB) | ? (since 1902) | ? | new | | Trees: 283,699 in three lists, every tree of the town map, leaf or needle only, dl-de/zero |
| 63 | Magdeburg | DE · Saxony-Anhalt | 52.131, 11.629 | ? | ? (GeoBasis-DE / LVermGeo LSA) | ? (none) | ? | ? | | |
| 64 | Halle | DE · Saxony-Anhalt | 51.482, 11.970 | ? | ? (GeoBasis-DE / LVermGeo LSA) | ? (none) | ? | ? | | |
| 65 | Erfurt | DE · Thuringia | 50.978, 11.029 | ? | ? (GDI-Th) | ? (none) | ? | ? | | |
| 66 | Jena | DE · Thuringia | 50.927, 11.586 | ? | ? (GDI-Th) | ? (none) | ? | ? | | |
| 67 | Mainz | DE · Rhineland-Palatinate | 49.999, 8.274 | ? | ? (GeoBasis-DE / LVermGeoRP) | ? (none) | ? | ? | | |
| 68 | Saarbrücken | DE · Saarland | 49.234, 6.997 | ? | ? (LVGL Saarland) | ? (none) | ? | ? | | |
| 69 | Graz | AT · Styria | 47.071, 15.438 | ? | ? (basemap.at) | ? (none) | ? | ? | | |
| 70 | Linz | AT · Upper Austria | 48.306, 14.286 | ? | ? (basemap.at) | ? (none) | ? | files only |  | Trees: *Baumkataster*, CC BY 4.0 (data.gv.at), as files; so are its aerial photos of 1988 |
| 71 | Salzburg | AT · Salzburg | 47.800, 13.045 | ? | ? (basemap.at) | ? (none) | ? | ? |  | Trees: the city’s server gave GitHub’s machine no answer: to be tried from Europe |
| 72 | Innsbruck | AT · Tyrol | 47.269, 11.393 | ? | ? (basemap.at) | ? (since 1940) | ? | ? | | |
| 73 | Brno | CZ · Southeast | 49.195, 16.608 | ? | ? (ČÚZK) | ? (since 1950) | in | new | | Trees: 144,477 with bushes and stumps, which are left out, kind, CC BY |
| 74 | Ostrava | CZ · Moravian-Silesian Region | 49.835, 18.282 | ? | ? (ČÚZK) | ? (since 1950) | in | ? | | |
| 75 | Plzeň | CZ · Southwest | 49.747, 13.378 | ? | ? (ČÚZK) | ? (since 1950) | in | ? | | |
| 76 | Olomouc | CZ · Central Moravia | 49.594, 17.251 | ? | ? (ČÚZK) | ? (since 1950) | in | ? | | |
| 77 | Liberec | CZ · Northeast | 50.767, 15.056 | ? | ? (ČÚZK) | ? (since 1950) | in | ? | | |
| 78 | Bratislava | SK · Bratislava Region | 48.144, 17.110 | ? | ? (GKÚ Bratislava) | ? (none) | ? | new |  | Trees: 302,439 of the whole city, measured since 2024, height only, CC BY 4.0; south of the river Petržalka’s own list comes first, 9,397 with kind and girth, CC BY 4.0 |
| 79 | Košice | SK · Košice Region | 48.717, 21.261 | ? | ? (GKÚ Bratislava) | ? (none) | ? | ? | | |
| 80 | Copenhagen | DK · Capital Region of Denmark | 55.676, 12.568 | ? | ? (none) | ? (none) | ? | new | | Trees: those of the city, kind, year, CC BY. Ages: its own list of houses (`k101:bygning_bbr_kbh`) holds only what the city owns |
| 81 | Aarhus | DK · Central Denmark Region | 56.157, 10.211 | ? | ? (none) | ? (none) | ? | ? | | |
| 82 | Odense | DK · Region of Southern Denmark | 55.396, 10.388 | ? | ? (none) | ? (none) | ? | ? | | |
| 83 | Stockholm | SE · Stockholm County | 59.329, 18.069 | ? | no licence (none) | new: since 1827 | ? | ? |  | Photo: the city’s own of 2018 (openmap.stockholm.se): all rights reserved |
| 84 | Gothenburg | SE · Västra Götaland County | 57.707, 11.967 | ? | in: City of Gothenburg | new: since 1827 | ? | ? |  |  |
| 85 | Malmö | SE · Skåne County | 55.605, 13.000 | ? | ? (none) | new: since 1827 | ? | ? |  |  |
| 86 | Uppsala | SE · Uppsala County | 59.859, 17.639 | ? | ? (none) | new: since 1827 | ? | ? |  |  |
| 87 | Oslo | NO · Oslo | 59.913, 10.739 | ? | ? (none) | ? (since 1826) | ? | no licence |  | Trees: *Trær_Oslo_gate* (arcgis.com), no licence in its entry |
| 88 | Bergen | NO · Vestland | 60.393, 5.324 | ? | ? (none) | ? (since 1826) | ? | ? | | |
| 89 | Trondheim | NO · Trøndelag | 63.430, 10.395 | ? | ? (none) | ? (since 1826) | ? | ? | | |
| 90 | Stavanger | NO · Rogaland | 58.970, 5.733 | ? | ? (none) | ? (since 1826) | ? | ? | | |
| 91 | Espoo | FI · Uusimaa | 60.205, 24.656 | files only | nothing better (National Land Survey of Finland) | new: since 1780, its own flights since 1950 | key | none | 2 Jan 2027 | Ages: see L9. Old maps: its flights from 1950 (the east only) to 2019, CC BY 4.0, and before them two maps that Helsinki keeps. Photo: its own of April 2026 at 30 cm is hardly sharper than the country’s. 3D: houses with photos on them, as CityGML |
| 92 | Tampere | FI · Pirkanmaa | 61.498, 23.761 | ? | new: City of Tampere | in: since 1946 | new | no licence |  | Ages: the city’s register, a point for each house, all with their year, CC BY 4.0. Trees: *Katu- ja puistopuut* (`geodata.tampere.fi/geoserver`, `locus:locus_t_RpaVegetation_gsview`), kind, height class, girth, year, 3,588 in the middle of the city, quick, may be read by other pages. Its own words say only “public”, and no machine could open its record at data.tampere.fi: read it by hand, and if it says CC BY 4.0 like the others there, one row adds it |
| 93 | Turku | FI · Southwest Finland | 60.451, 22.267 | ? | new: City of Turku, 2026 | ? (none) | key | ? |  | Trees: its base map (`opaskartta.turku.fi/TeklaOGCWeb/WFS.ashx`, `kanta:Lehtipuu`, `kanta:Havupuu`) has single trees, in GML only. Ages: see L9 |
| 94 | Oulu | FI · Northern Ostrobothnia | 65.012, 25.471 | ? | ? (National Land Survey of Finland) | ? (none) | key | ? | | Ages: see L9 |
| 95 | Reykjavik | IS · Capital Region | 64.147, -21.938 | ? | ? (none) | ? (since 1950) | ? | ? | | |
| 96 | Tallinn | EE · Harju County | 59.437, 24.745 | ? | ? (Maa-amet) | ? (since 1866) | ? | ? | | |
| 97 | Tartu | EE · Tartu County | 58.378, 26.729 | ? | ? (Maa-amet) | ? (since 1866) | ? | new | | Trees: broadleaved or conifer, and trunk, CC BY 4.0; the kinds are numbers that the service does not explain |
| 98 | Riga | LV | 56.945, 24.115 | in | ? (none) | ? (none) | ? | ? |  | 3D: all of Riga’s own districts since January 2027 (40 models side by side; the 41st, `Region_24_08-12_WGS`, has a piece that reaches 126 kilometres and covered everything with shards, so it is left out), before that a part of the centre. CC BY 4.0 |
| 99 | Vilnius | LT · Vilnius County | 54.687, 25.280 | ? | ? (none) | ? (none) | new | ? | | Ages: the register of the whole country (L11) |
| 100 | Kaunas | LT · Kaunas County | 54.898, 23.903 | ? | ? (none) | ? (none) | new | ? | | Ages: the register of the whole country (L11) |
| 101 | Warsaw | PL · Masovian Voivodeship | 52.230, 21.011 | ? | ? (GUGiK) | ? (none) | ? | ? | | |
| 102 | Kraków | PL · Lesser Poland Voivodeship | 50.062, 19.937 | ? | ? (GUGiK) | ? (none) | ? | ? | | |
| 103 | Wrocław | PL · Lower Silesian Voivodeship | 51.110, 17.032 | ? | ? (GUGiK) | ? (none) | ? | ? | | |
| 104 | Poznań | PL · Greater Poland Voivodeship | 52.408, 16.934 | ? | ? (GUGiK) | ? (none) | ? | ? | | |
| 105 | Gdańsk | PL · Pomeranian Voivodeship | 54.352, 18.646 | ? | ? (GUGiK) | ? (none) | ? | no licence |  | Trees: *Drzewa w Gdańsku* (ckan.multimediagdansk.pl, October 2026; WFS at `geogdansk.pl/server/services/GZDiZ/Gdanska_Zielen_WFS`), the field for the licence is empty: one letter could open it |
| 106 | Łódź | PL · Łódź Voivodeship | 51.759, 19.457 | ? | ? (GUGiK) | ? (none) | ? | ? | | |
| 107 | Szczecin | PL · West Pomeranian Voivodeship | 53.429, 14.553 | ? | ? (GUGiK) | ? (none) | ? | ? | | |
| 108 | Lublin | PL · Lublin Voivodeship | 51.247, 22.568 | ? | ? (GUGiK) | ? (none) | ? | ? | | |
| 109 | Katowice | PL · Silesian Voivodeship | 50.259, 19.022 | ? | ? (GUGiK) | ? (none) | ? | ? | | |
| 110 | Bydgoszcz | PL · Kuyavian-Pomeranian Voivodeship | 53.123, 18.008 | ? | ? (GUGiK) | ? (none) | ? | ? | | |
| 111 | London | GB · England | 51.507, -0.128 | ? | ? (none) | a part: Lambeth since 1867 | ? | two boroughs: Camden, Lambeth |  | Trees: Camden (kind, height, trunk) and Lambeth (kind), OGL 3.0. The list of all boroughs together at the London Datastore is a file |
| 112 | Manchester | GB · England | 53.480, -2.243 | ? | ? (none) | ? (none) | ? | ? | | |
| 113 | Birmingham | GB · England | 52.480, -1.903 | ? | ? (none) | ? (none) | ? | ? | | |
| 114 | Leeds | GB · England | 53.800, -1.549 | ? | ? (none) | ? (none) | ? | ? | | |
| 115 | Liverpool | GB · England | 53.408, -2.991 | ? | ? (none) | ? (none) | ? | ? | | |
| 116 | Bristol | GB · England | 51.455, -2.588 | ? | ? (none) | ? (none) | ? | new | | Trees: 56,435, kind, height, trunk, OGL 3.0 |
| 117 | Newcastle | GB · England | 54.978, -1.617 | ? | ? (none) | ? (none) | ? | ? | | |
| 118 | Sheffield | GB · England | 53.381, -1.470 | ? | ? (none) | ? (none) | ? | ? | | |
| 119 | Cambridge | GB · England | 52.205, 0.122 | ? | ? (none) | ? (none) | ? | ? | | |
| 120 | Oxford | GB · England | 51.752, -1.258 | ? | ? (none) | ? (none) | ? | ? | | |
| 121 | York | GB · England | 53.959, -1.082 | ? | ? (none) | ? (none) | ? | ? | | |
| 122 | Bath | GB · England | 51.381, -2.359 | ? | ? (none) | ? (none) | ? | ? | | |
| 123 | Edinburgh | GB · Scotland | 55.953, -3.188 | ? | ? (none) | ? (none) | ? | new | | Trees: 50,400, kind, height class, OGL 3.0 |
| 124 | Glasgow | GB · Scotland | 55.861, -4.250 | ? | ? (none) | ? (none) | ? | ? | | |
| 125 | Aberdeen | GB · Scotland | 57.149, -2.094 | ? | ? (none) | ? (none) | ? | ? | | |
| 126 | Cardiff | GB · Wales | 51.481, -3.179 | ? | ? (none) | ? (none) | ? | ? | | |
| 127 | Belfast | GB · Northern Ireland | 54.597, -5.930 | ? | ? (Department of Agriculture) | ? (none) | ? | files only | | Trees: *Belfast Trees* (opendatani.gov.uk), OGL, one file |
| 128 | Dublin | IE · Leinster | 53.349, -6.260 | ? | ? (none) | ? (none) | ? | a part: Fingal |  | Trees: those of Fingal County in the north (see Swords) and of South Dublin; the City itself has none that can be asked |
| 129 | Cork | IE · Munster | 51.898, -8.475 | ? | ? (none) | ? (none) | ? | ? | | |
| 130 | Barcelona | ES · Catalonia | 41.385, 2.173 | ? | ? (IGN España) | ? (since 1875) | ? | files only |  | Trees: *Arbrat viari* and two more lists (opendata-ajuntament.barcelona.cat) as CSV and JSON of some 40 and 95 MB, CC BY 4.0 |
| 131 | Madrid | ES · Community of Madrid | 40.417, -3.704 | no licence | no CORS (IGN España, PNOA) | ? (since 1875) | ? | ? |  | 3D: the city in eight zones as photographed (`tiles-eu1.arcgis.com/UrtTdLP2PYSxwtI6`, `ZONA1` to `ZONA8`, 3D Tiles), readable, no licence named: a letter could open it |
| 132 | Valencia | ES · Valencian Community | 39.470, -0.376 | ? | ? (IGN España) | ? (since 1875) | ? | new |  | Trees: 118,581 places, of which the empty ones and the stumps are left out, kind, height class, CC BY 4.0 |
| 133 | Seville | ES · Andalusia | 37.389, -5.984 | ? | ? (IGN España) | ? (since 1875) | ? | ? | | |
| 134 | Bilbao | ES · Basque Country | 43.263, -2.935 | ? | ? (IGN España) | ? (since 1875) | ? | ? | | |
| 135 | Zaragoza | ES · Aragon | 41.649, -0.888 | ? | ? (IGN España) | ? (since 1875) | ? | ? | | |
| 136 | Málaga | ES · Andalusia | 36.721, -4.421 | ? | ? (IGN España) | ? (since 1875) | ? | ? | | |
| 137 | Vitoria-Gasteiz | ES · Basque Country | 42.847, -2.673 | ? | ? (IGN España) | ? (since 1875) | ? | ? | | |
| 138 | San Sebastián | ES · Basque Country | 43.318, -1.981 | ? | ? (IGN España) | ? (since 1875) | ? | ? | | |
| 139 | Pamplona | ES · Navarre | 42.817, -1.643 | ? | ? (IGN España) | ? (since 1875) | ? | ? | | |
| 140 | Palma | ES · Balearic Islands | 39.570, 2.650 | ? | ? (IGN España) | ? (since 1875) | ? | ? | | |
| 141 | Las Palmas | ES · Canary Islands | 28.124, -15.436 | ? | ? (IGN España) | ? (none) | new | ? | | Ages: the houses of the cadastre, CC BY 4.0 |
| 142 | Girona | ES · Catalonia | 41.983, 2.824 | ? | ? (IGN España) | ? (since 1875) | ? | ? | | |
| 143 | Santiago de Compostela | ES · Galicia | 42.880, -8.545 | ? | ? (IGN España) | ? (since 1875) | ? | ? | | |
| 144 | Granada | ES · Andalusia | 37.177, -3.599 | ? | ? (IGN España) | ? (since 1875) | ? | ? | | |
| 145 | Lisbon | PT · Lisbon | 38.722, -9.139 | ? | ? (Direção-Geral do Território) | ? (since 2004) | ? | new | | Trees: 82,853, kind, girth, CC0 |
| 146 | Porto | PT · Porto | 41.150, -8.611 | ? | ? (Direção-Geral do Território) | ? (since 2004) | ? | ? | | |
| 147 | Coimbra | PT · Coimbra | 40.206, -8.420 | ? | ? (Direção-Geral do Território) | ? (since 2004) | ? | ? | | |
| 148 | Milan | IT · Lombardy | 45.464, 9.190 | none | ? (AGEA) | ? (since 1975) | none | new |  | Trees: 248,253, kind, height, trunk, CC BY 4.0 (dati.comune.milano.it, `ds2484`), on a CKAN server that is asked in SQL. Ages: neither its own catalogue nor the national one holds any |
| 149 | Rome | IT · Lazio | 41.903, 12.496 | none | ? (AGEA) | ? (none) | none | ? | | |
| 150 | Turin | IT · Piedmont | 45.070, 7.687 | none | ? (AGEA) | ? (none) | none | ? | | |
| 151 | Bologna | IT · Emilia-Romagna | 44.494, 11.343 | none | in: Comune di Bologna, 2026 | ? (since 1853) | other form | new |  | Trees: 87,285, kind, height class, CC BY 4.0. Ages: *Origini di Bologna* (opendata.comune.bologna.it) holds its medieval houses, towers, porticoes and churches, those still standing and those gone, as a picture of the city about 1300, without years: worth a look for the time machine. Its porticoes are laid out too |
| 152 | Florence | IT · Tuscany | 43.769, 11.256 | none | ? (AGEA) | ? (none) | none | files only | | Trees: *Alberi pubblici* in three lists: places, kinds, sizes (dati.gov.it), CC BY 4.0, as files |
| 153 | Venice | IT · Veneto | 45.438, 12.327 | none | ? (AGEA) | ? (none) | none | none | | |
| 154 | Genoa | IT · Liguria | 44.406, 8.934 | none | in: Comune di Genova | ? (none) | files only | none | | Ages: the period of the houses of its old centre (*Centro Storico: epoca prevalente edifici*, CC BY 4.0), as files |
| 155 | Naples | IT · Campania | 40.852, 14.268 | none | ? (AGEA) | ? (none) | none | none | | |
| 156 | Palermo | IT · Sicily | 38.116, 13.361 | none | ? (AGEA) | ? (none) | none | none | | |
| 157 | Verona | IT · Veneto | 45.438, 10.993 | none | ? (AGEA) | ? (none) | none | none | | |
| 158 | Padua | IT · Veneto | 45.406, 11.877 | none | ? (AGEA) | ? (none) | none | files only | | Trees: *Alberi e cespugli del Comune di Padova* (dati.gov.it), CC BY 4.0, as CSV |
| 159 | Trento | IT · Trentino-Alto Adige | 46.070, 11.121 | none | ? (AGEA) | ? (none) | none | none | | Trees: only its monumental ones |
| 160 | Bolzano | IT · Trentino-Alto Adige | 46.498, 11.354 | none | ? (Autonomous Province of Bolzano) | ? (since 1858) | none | none | | |
| 161 | Trieste | IT · Friuli-Venezia Giulia | 45.649, 13.777 | none | ? (AGEA) | ? (none) | none | none | | |
| 162 | Bari | IT · Apulia | 41.125, 16.869 | none | ? (AGEA) | ? (none) | none | none | | |
| 163 | Cagliari | IT · Sardinia | 39.216, 9.110 | none | ? (AGEA) | ? (since 1940) | none | none | | |
| 164 | Budapest | HU | 47.498, 19.040 | ? | ? (none) | ? (none) | ? | ? | | |
| 165 | Ljubljana | SI | 46.051, 14.506 | ? | ? (Geodetska uprava Republike Slovenije) | ? (none) | new | ? | | Ages: the register of the whole country (L13) |
| 166 | Maribor | SI | 46.557, 15.646 | ? | ? (Geodetska uprava Republike Slovenije) | ? (none) | new | ? | | Ages: the register of the whole country (L13) |
| 167 | Zagreb | HR · City of Zagreb | 45.813, 15.977 | ? | no CORS (none) | ? (none) | ? | ? |  | Photo: 2018, laid out by the mappers of Croatia (`tms.osm-hr.org`) |
| 168 | Split | HR · Split-Dalmatia County | 43.508, 16.440 | ? | ? (none) | ? (none) | ? | ? | | |
| 169 | Belgrade | RS · Central Serbia | 44.817, 20.460 | ? | ? (none) | ? (none) | ? | ? | | |
| 170 | Novi Sad | RS · Vojvodina | 45.255, 19.845 | ? | ? (none) | ? (none) | ? | ? | | |
| 171 | Sarajevo | BA | 43.859, 18.413 | ? | ? (none) | ? (none) | ? | ? | | |
| 172 | Skopje | MK | 41.998, 21.428 | ? | ? (none) | ? (none) | ? | ? | | |
| 173 | Tirana | AL · Tirana County | 41.327, 19.819 | ? | ? (ASIG) | ? (since 2007) | ? | ? | | |
| 174 | Bucharest | RO | 44.433, 26.103 | ? | ? (none) | ? (none) | ? | ? | | |
| 175 | Cluj-Napoca | RO · Cluj | 46.770, 23.590 | ? | ? (none) | ? (none) | ? | ? | | |
| 176 | Timișoara | RO · Timiș | 45.754, 21.226 | ? | ? (none) | ? (none) | ? | ? | | |
| 177 | Sofia | BG · Sofia City | 42.698, 23.322 | ? | ? (none) | ? (none) | ? | ? | | |
| 178 | Plovdiv | BG · Plovdiv | 42.144, 24.750 | ? | ? (none) | ? (none) | ? | ? | | |
| 179 | Athens | GR · Attica | 37.984, 23.728 | ? | ? (none) | ? (none) | ? | ? | | |
| 180 | Thessaloniki | GR · Macedonia and Thrace | 40.640, 22.944 | ? | ? (none) | ? (none) | ? | ? | | |
| 181 | Nicosia | CY | 35.173, 33.365 | ? | ? (none) | ? (none) | ? | ? | | |
| 182 | Valletta | MT | 35.898, 14.513 | ? | ? (none) | ? (none) | ? | ? | | |
| 183 | Chișinău | MD | 47.024, 28.832 | ? | ? (Agenția Geodezie) | ? (since 1957) | ? | ? | | |
| 184 | Kyiv | UA | 50.450, 30.524 | ? | ? (none) | ? (none) | ? | ? | | |
| 185 | Lviv | UA · Lviv Oblast | 49.842, 24.032 | ? | ? (none) | ? (none) | ? | ? | | |
| 186 | Istanbul | TR · Istanbul | 41.013, 28.955 | ? | ? (none) | ? (none) | ? | ? | | |
| 187 | Izmir | TR · Izmir | 38.419, 27.129 | ? | ? (none) | ? (none) | ? | ? | | |
| 188 | New York | US · New York | 40.713, -74.006 | ? | in: City of New York | in: since 1924 | in | new | | Trees: every tree of NYC Parks, kind, trunk, year |
| 189 | Washington | US · District of Columbia | 38.899, -77.037 | ? | ? (DC GIS) | in: since 1791 | ? | new | | Trees: 224,634 with empty and retired places, which are left out, kind, height, trunk, year, CC BY 4.0 |
| 190 | Boston | US · Massachusetts | 42.360, -71.058 | ? | ? (MassGIS) | ? (since 1895) | ? | new |  | Trees: 55,227, kind, trunk, some with their year, PDDL |
| 191 | Cambridge, Massachusetts | US · Massachusetts | 42.375, -71.106 | ? | ? (MassGIS) | ? (since 1895) | ? | new | | Trees: 43,527 with retired places, which are left out, kind, trunk, year, PDDL |
| 192 | Philadelphia | US · Pennsylvania | 39.952, -75.164 | files only | no licence (USGS) | ? (none) | ? | ? |  | Photo: 2025 at 3 inches, quick and sharp; the city “reserves all rights in the database”. 3D: houses with photos on them (pasda.psu.edu), as a geodatabase |
| 193 | Chicago | US · Illinois | 41.879, -87.630 | ? | no licence (USGS) | ? (none) | no licence | ? |  | Ages: the building footprints (`data.cityofchicago.org`, `syp8-uezg`, `year_built`) answer well, but name no licence, and the city’s terms are only a disclaimer. Photo: Cook County 2025, quick and sharp (`gis.cookcountyil.gov/imagery`), names no licence |
| 194 | San Francisco | US · California | 37.779, -122.419 | ? | in: NOAA | ? (none) | no CORS | new |  | Trees: the street trees, kind, trunk, year, PDDL, in the city’s copy at Esri (its own server DataSF lets no page read it). Ages: the assessor’s list (`data.sfgov.org`, `wv5m-vpq2`) may not be read by other pages, and the city’s copies at Esri hold no years. Photo: the city’s own of every year, 2025 at 8 cm (`tile.sf.gov/api/tiles/p2025_rgb8cm`), quick and sharp, names no licence: a letter could open it |
| 195 | Los Angeles | US · California | 34.052, -118.244 | ? | ? (USGS) | ? (none) | ? | ? | | |
| 196 | San Diego | US · California | 32.716, -117.161 | ? | in: NOAA | ? (none) | ? | ? |  | Photo: SANDAG 2023 gave no answer |
| 197 | San José | US · California | 37.335, -121.891 | ? | in: NOAA | ? (none) | ? | new | | Trees: 344,994 with empty places, which are left out, kind, height, trunk, CC BY |
| 198 | Oakland | US · California | 37.804, -122.271 | ? | in: NOAA | ? (none) | ? | other form | | Trees: `data.oaklandca.gov`, `4jcx-enxf`, CC0, but thousands of them are entered at one spot in the centre |
| 199 | Sacramento | US · California | 38.582, -121.494 | ? | ? (USGS) | ? (none) | ? | no licence |  | Trees: *City Maintained Trees* (arcgis.com), only “for general informational purposes” |
| 200 | Seattle | US · Washington | 47.606, -122.332 | ? | no licence (USGS) | ? (since 1980) | ? | no licence |  | Photo: King County 2025 belongs to EagleView. Trees: *SDOT Trees* and *Combined Tree Point* (arcgis.com) answer well, with kind, trunk and year, but both there and at data.seattle.gov only a disclaimer stands: one letter could open them |
| 201 | Portland | US · Oregon | 45.515, -122.678 | ? | no licence (Oregon Statewide Imagery Program) | ? (since 1980) | ? | no licence |  | Trees: *Street Tree Inventory* (portlandmaps.com, `COP_OpenData_Environment/MapServer/1415`), kind and trunk, no licence in its entry |
| 202 | Denver | US · Colorado | 39.739, -104.990 | ? | ? (USGS) | ? (none) | ? | new | | Trees: the inventory of 2014 and 2015, kind, public domain. The newer one of Denver names no licence |
| 203 | Boulder | US · Colorado | 40.015, -105.271 | ? | in: City of Boulder | in: since 1980 | new | new | | Trees: 49,570, kind, trunk, CC0. Ages: the parcels of the city, nearly all with a year, CC0 |
| 204 | Austin | US · Texas | 30.267, -97.743 | ? | ? (USGS) | in: since 1940 | ? | new | | Trees: kind and trunk, public domain |
| 205 | Houston | US · Texas | 29.760, -95.370 | ? | in: NOAA | ? (since 1981) | ? | ? | | |
| 206 | Dallas | US · Texas | 32.777, -96.797 | ? | ? (USGS) | ? (since 1981) | ? | ? | | |
| 207 | San Antonio | US · Texas | 29.425, -98.494 | ? | ? (USGS) | ? (since 1981) | ? | ? | | |
| 208 | Minneapolis | US · Minnesota | 44.978, -93.265 | ? | no licence (USGS) | ? (since 1848) | other form | ? |  | Ages: the assessor’s list (arcgis.com, *Assessing Department Parcel Data 2026*, CC0) has years but no places. Photo: Hennepin County 2026, sharp, only “no warranty” and no licence |
| 209 | Detroit | US · Michigan | 42.331, -83.046 | ? | ? (USGS) | ? (none) | no licence | ? |  | Ages: *Parcels (Current)* (arcgis.com, `3c784c118e5c4083b37038e9b38573df`) names no licence; whether it holds the year was not looked at |
| 210 | Cleveland | US · Ohio | 41.499, -81.694 | ? | ? (USGS) | ? (none) | new | ? |  | Ages: the parcels of the city, ODbL. Photo: Cuyahoga County 2023 refused |
| 211 | Columbus | US · Ohio | 39.961, -82.999 | ? | no licence (USGS) | ? (none) | ? | new |  | Trees: 317,254 with retired ones, which are left out, trunk only (the kind is a code), CC0. Photo: 2023 at 3 inches, quick and sharp (`maps.columbus.gov/arcgis/rest/services/Imagery/Imagery2023`); its entry gives no licence, the one in infrared beside it is CC0: a letter could open it |
| 212 | Cincinnati | US · Ohio | 39.103, -84.512 | ? | ? (USGS) | ? (none) | ? | ? | | |
| 213 | Pittsburgh | US · Pennsylvania | 40.441, -79.996 | ? | ? (USGS) | ? (none) | ? | no CORS |  | Trees: *City of Pittsburgh Trees* (data.wprdc.org, CC BY) lets no other page read it |
| 214 | Baltimore | US · Maryland | 39.290, -76.612 | ? | nothing better (State of Maryland) | ? (since 1865) | ? | ? |  |  |
| 215 | Atlanta | US · Georgia | 33.749, -84.388 | ? | in: City of Alpharetta | ? (none) | ? | ? | | |
| 216 | Savannah | US · Georgia | 32.081, -81.091 | ? | in: NOAA | ? (none) | ? | ? | | |
| 217 | Miami | US · Florida | 25.762, -80.192 | ? | no licence (NOAA) | ? (none) | ? | ? |  |  |
| 218 | Tampa | US · Florida | 27.951, -82.457 | ? | nothing better (NOAA) | ? (none) | ? | ? |  |  |
| 219 | New Orleans | US · Louisiana | 29.951, -90.072 | ? | in: NOAA | ? (none) | ? | ? | | |
| 220 | Nashville | US · Tennessee | 36.163, -86.781 | ? | ? (USGS) | in: since 2020 | ? | ? | | |
| 221 | Charlotte | US · North Carolina | 35.227, -80.843 | ? | nothing better (NC OneMap) | ? (since 1993) | ? | ? |  | Photo: Mecklenburg County 2026 hands out a chequerboard near the ground |
| 222 | Raleigh | US · North Carolina | 35.780, -78.639 | ? | ? (NC OneMap) | ? (since 1993) | ? | ? | | |
| 223 | Indianapolis | US · Indiana | 39.768, -86.158 | ? | ? (IndianaMap) | ? (none) | ? | ? | | |
| 224 | Milwaukee | US · Wisconsin | 43.039, -87.906 | ? | ? (USGS) | ? (none) | ? | ? | | |
| 225 | Madison | US · Wisconsin | 43.073, -89.401 | ? | ? (USGS) | ? (none) | ? | no licence |  | Trees: *Urban Forestry Street Trees* (arcgis.com), only “City of Madison Data Policy” |
| 226 | St. Louis | US · Missouri | 38.627, -90.199 | ? | ? (USGS) | ? (none) | ? | ? | | |
| 227 | Kansas City | US · Missouri | 39.100, -94.579 | ? | ? (USGS) | ? (none) | ? | ? | | |
| 228 | Salt Lake City | US · Utah | 40.761, -111.891 | ? | ? (USGS) | ? (none) | new | ? | | Ages: the parcels of Salt Lake County, CC BY 4.0 |
| 229 | Phoenix | US · Arizona | 33.448, -112.074 | ? | ? (USGS) | ? (none) | ? | ? | | |
| 230 | Las Vegas | US · Nevada | 36.170, -115.140 | ? | ? (USGS) | ? (none) | ? | no licence |  | Trees: *CLV_Trees* (arcgis.com), only “no warranty” |
| 231 | Honolulu | US · Hawaii | 21.307, -157.858 | ? | ? (USGS) | in: since 1881 | ? | ? | | |
| 232 | Anchorage | US · Alaska | 61.218, -149.900 | ? | ? (USGS) | ? (since 1978) | ? | ? | | |
| 233 | Buffalo | US · New York | 42.886, -78.878 | ? | ? (NYS ITS Geospatial Services) | ? (none) | ? | new |  | Trees: 133,533 places, of which the stumps and the empty ones are left out, kind and trunk, public domain |
| 234 | Providence | US · Rhode Island | 41.824, -71.413 | ? | ? (University of Rhode Island Environmental Data Center) | ? (since 1939) | ? | new | | Trees: street trees, kind, trunk, ODC-BY |
| 235 | San Juan | US · Puerto Rico | 18.466, -66.106 | ? | in: NOAA | ? (since 1963) | ? | ? | | |
| 236 | Toronto | CA · Ontario | 43.653, -79.383 | ? | in: City of Toronto and King’s Printer for Ontario | in: since 1939 | ? | new | | Trees: 1,249,665, every tree of the topographic map with its measured height, without its kind, OGL Toronto. The list of street trees with their kinds is a file only |
| 237 | Montréal | CA · Quebec | 45.502, -73.567 | files only | ? (Gouvernement du Québec) | ? (none) | files only | other form |  | Ages: *Unités d’évaluation foncière* (donnees.montreal.ca, CC BY 4.0): the years in a list that can be asked (`ANNEE_CONSTRUCTION`), the outlines only as one large file. Trees: *Arbres publics* (donnees.montreal.ca, `64e28fe6-ef37-437a-972d-d1d3f1f7d891`, CC BY 4.0), kind in three languages, trunk, place in degrees, but the server refuses questions in SQL, so it cannot be asked by place; the file is there. 3D: *Maquette numérique* of the Plateau-Mont-Royal, houses with photos on them (donnees.montreal.ca), as CityGML files |
| 238 | Vancouver | CA · British Columbia | 49.283, -123.121 | ? | in: City of Vancouver | in: since 1950 | other form | new | | Trees: 184,606, kind, height, trunk, OGL Vancouver. Ages: the years stand in *Property tax report* (`property-tax-report`, `year_built`, OGL Vancouver), the places in the parcels: two lists to be joined by the number of the land |
| 239 | Ottawa | CA · Ontario | 45.421, -75.697 | ? | ? (King’s Printer for Ontario) | ? (since 1950) | ? | new |  | Trees: 303,100, kind, trunk, some with their year, OGL – Ottawa. Its box reaches over Gatineau, which is not in the list |
| 240 | Calgary | CA · Alberta | 51.045, -114.057 | ? | ? (none) | ? (none) | new | new | | Ages: the parcels of the assessment, OGL Calgary. Trees: kind and trunk, OGL Calgary; its server takes 3 to 9 seconds |
| 241 | Edmonton | CA · Alberta | 53.544, -113.491 | ? | ? (none) | ? (none) | other form | too slow | | Ages: the assessment, a point for each house, OGL Edmonton. Trees: open (OGL Edmonton, `data.edmonton.ca`, `eecg-fc54`), but a block takes 21 seconds. Ages: *Property Information* (`data.edmonton.ca`, `dkk9-cj3x`, OGL Edmonton) has a point for each lot, and two in three lie beside the house: tried and taken out |
| 242 | Québec | CA · Quebec | 46.813, -71.208 | ? | ? (Gouvernement du Québec) | ? (none) | none | new | | Trees: 160,694, kind, trunk, CC BY 4.0 (donneesquebec.ca, CKAN, asked in SQL) |
| 243 | Winnipeg | CA · Manitoba | 49.895, -97.138 | ? | ? (none) | ? (none) | new | new | | Ages: the parcels of the assessment, OGL Canada. Trees: kind and trunk, OGL Canada |
| 244 | Halifax | CA · Nova Scotia | 44.649, -63.575 | ? | ? (none) | in: since 1947 | ? | new |  | Trees: 81,168, kind, OGL – Halifax |
| 245 | Victoria | CA · British Columbia | 48.428, -123.366 | ? | ? (none) | in: since 1932 | ? | ? | | |
| 246 | Hamilton | CA · Ontario | 43.256, -79.871 | ? | ? (King’s Printer for Ontario) | ? (none) | ? | ? | | |
| 247 | Waterloo | CA · Ontario | 43.464, -80.520 | ? | ? (King’s Printer for Ontario) | ? (none) | ? | no licence |  | Trees: *Street Tree Inventory* (arcgis.com, `2447415303e74bb9acdf0f43c2236b72`), kind and trunk, no licence in its entry |
| 248 | Saskatoon | CA · Saskatchewan | 52.133, -106.670 | ? | ? (none) | ? (none) | ? | ? | | |
| 249 | Sydney | AU · New South Wales | -33.869, 151.209 | ? | ? (Spatial Services) | in: since 1826 | ? | new | | Trees: 49,594 of the City of Sydney (the centre), kind, height, trunk, CC BY 4.0 |
| 250 | Melbourne | AU · Victoria | -37.814, 144.963 | in | ? (none) | ? (none) | new | new | | Trees: 82,064 of the City of Melbourne, kind, trunk, CC BY. Ages: the city’s census of buildings of 2025, a point for each, CC BY. Beyond the City of Melbourne: every tree of Greater Melbourne, height only, from the State (L22) |
| 251 | Brisbane | AU · Queensland | -27.470, 153.025 | ? | ? (State of Queensland) | ? (none) | ? | ? | | |
| 252 | Perth | AU · Western Australia | -31.953, 115.857 | ? | ? (none) | ? (none) | ? | new | | Trees: 17,116 of the centre, kind, CC BY 4.0 |
| 253 | Adelaide | AU · South Australia | -34.929, 138.601 | files only | ? (none) | ? (none) | ? | other form |  | Trees: 6,031 along the streets (data.sa.gov.au, `8925530e-f8e2-4424-8ea2-bcb8874c5c61`, CC BY 4.0), whose places are written as text in metres; the newer list on the city’s own server (`gis.cityofadelaide.com.au`, `COA_TREES`) lets no other page read it. 3D: the centre with photos on it (data.sa.gov.au, *3D Model*), as files |
| 254 | Canberra | AU · Australian Capital Territory | -35.282, 149.129 | ? | in: Australian Capital Territory and MetroMap | in: since 2012 | ? | new | | Trees: 786,582, kind, CC BY 4.0 |
| 255 | Hobart | AU · Tasmania | -42.882, 147.328 | ? | ? (none) | ? (none) | ? | new | | Trees: 19,357, nothing but the place, CC BY 4.0 |
| 256 | Geelong | AU · Victoria | -38.149, 144.361 | ? | ? (none) | ? (none) | ? | new | | Trees: 193,764, kind, height class, year, CC BY 3.0 |
| 257 | Ballarat | AU · Victoria | -37.562, 143.850 | ? | ? (none) | ? (none) | ? | new | | Trees: 84,127, kind, height class, CC BY 3.0 |
| 258 | Auckland | NZ · Auckland | -36.849, 174.763 | new | ? (Toitū Te Whenua LINZ, flight by flight) | ? (since 1994) | ? | ? | | 3D: Auckland Light Rail, August 2023, CC BY 4.0, in five parts and in New Zealand’s own grid; 0.14 m off the land in the streets. Its photos are bluish in the shadows, that is how they were taken |
| 259 | Wellington | NZ · Wellington | -41.287, 174.776 | other form | ? (Toitū Te Whenua LINZ, flight by flight) | ? (since 1994) | ? | no licence |  | 3D: some sixty-five suburbs as houses that wear photos (Esri `3DObject`, CC BY 4.0). Old maps: the plan of 1840 (CC BY 3.0 NZ); a row of it would have to hold the country’s flights as well. Trees: `gis.wcc.govt.nz`, `Parks/MapServer/53`, kind, height and girth, no licence in its entry: one letter could open it |
| 260 | Christchurch | NZ · Canterbury | -43.532, 172.637 | ? | ? (Toitū Te Whenua LINZ, flight by flight) | ? (since 1994) | ? | new | | Trees: kind, height, trunk, CC BY 4.0 |
| 261 | Dunedin | NZ · Otago | -45.874, 170.504 | ? | ? (Toitū Te Whenua LINZ, flight by flight) | ? (since 1994) | ? | ? | | |
| 262 | Tokyo | JP | 35.681, 139.767 | in | ? (GSI Japan) | ? (since 1945) | ? | files only | | Trees: those along the metropolitan roads (*都道の街路樹*, catalog.data.metro.tokyo.lg.jp, CC BY 4.0), as files |
| 263 | Osaka | JP · Osaka Prefecture | 34.694, 135.502 | in | nothing better (GSI Japan) | ? (since 1945) | ? | ? |  |  |
| 264 | Kyoto | JP · Kyoto Prefecture | 35.011, 135.768 | in | ? (GSI Japan) | ? (since 1945) | ? | ? | | |
| 265 | Yokohama | JP · Kanagawa Prefecture | 35.444, 139.638 | in | ? (GSI Japan) | ? (since 1945) | ? | ? | | |
| 266 | Sapporo | JP · Hokkaido Prefecture | 43.062, 141.354 | in | ? (GSI Japan) | ? (since 1945) | ? | ? | | |
| 267 | Hiroshima | JP · Hiroshima Prefecture | 34.385, 132.455 | in | ? (GSI Japan) | ? (since 1945) | ? | ? | | |
| 268 | Seoul | KR | 37.566, 126.978 | ? | ? (none) | ? (none) | ? | ? | | |
| 269 | Busan | KR | 35.180, 129.075 | ? | ? (none) | ? (none) | ? | ? | | |
| 270 | Taipei | TW | 25.038, 121.564 | ? | ? (NLSC Taiwan) | ? (none) | ? | ? | | |
| 271 | Kaohsiung | TW | 22.627, 120.301 | ? | ? (NLSC Taiwan) | ? (none) | ? | ? | | |
| 272 | Tainan | TW | 22.999, 120.227 | ? | ? (NLSC Taiwan) | ? (none) | ? | ? | | |
| 273 | Hong Kong | HK | 22.281, 114.158 | ? | ? (Lands Department) | ? (none) | new | none |  | Ages: 51,354 private buildings with the day of their occupation permit (`portal.csdi.gov.hk`, `bd_rcd_1631167534872_19764`), free to use with credit; public housing is missing, so that Sha Tin has few. Sixteen of its points in Mong Kok were laid over the houses of OpenStreetMap: each lies within a house of its own. Trees: no list of the whole city, only parts (the old and valuable ones, those of single departments) |
| 274 | Singapore | SG | 1.290, 103.852 | ? | no CORS (none) | ? (none) | ? | ? |  | Photo: OneMap’s own, Singapore Open Data Licence 1.0 |
| 275 | Bangkok | TH · Bangkok | 13.756, 100.502 | ? | ? (none) | ? (none) | ? | ? | | |
| 276 | Kuala Lumpur | MY · Kuala Lumpur | 3.139, 101.687 | ? | ? (none) | ? (none) | ? | ? | | |
| 277 | Jakarta | ID · Special Capital Region of Jakarta | -6.175, 106.827 | ? | ? (none) | ? (none) | ? | ? | | |
| 278 | Manila | PH · Metro Manila | 14.599, 120.984 | ? | ? (none) | ? (none) | ? | ? | | |
| 279 | Hanoi | VN · Hà Nội | 21.028, 105.854 | ? | ? (none) | ? (none) | ? | ? | | |
| 280 | Ho Chi Minh City | VN · Ho Chi Minh City | 10.777, 106.701 | ? | ? (none) | ? (none) | ? | ? | | |
| 281 | Delhi | IN · Delhi | 28.632, 77.220 | ? | ? (none) | ? (none) | ? | ? | | |
| 282 | Mumbai | IN · Maharashtra | 18.940, 72.835 | ? | ? (none) | ? (none) | ? | ? | | |
| 283 | Kolkata | IN · West Bengal | 22.573, 88.364 | ? | ? (none) | ? (none) | ? | ? | | |
| 284 | Bengaluru | IN · Karnataka | 12.972, 77.595 | ? | ? (none) | ? (none) | ? | ? | | |
| 285 | Chennai | IN · Tamil Nadu | 13.083, 80.270 | ? | ? (none) | ? (none) | ? | ? | | |
| 286 | Pune | IN · Maharashtra | 18.520, 73.857 | ? | ? (none) | ? (none) | ? | ? | | |
| 287 | Ahmedabad | IN · Gujarat | 23.023, 72.571 | ? | ? (none) | ? (none) | ? | ? | | |
| 288 | Jaipur | IN · Rajasthan | 26.924, 75.827 | ? | ? (none) | ? (none) | ? | ? | | |
| 289 | Kathmandu | NP | 27.717, 85.324 | ? | ? (none) | ? (none) | ? | ? | | |
| 290 | Dhaka | BD | 23.811, 90.412 | ? | ? (none) | ? (none) | ? | ? | | |
| 291 | Colombo | LK | 6.927, 79.861 | ? | ? (none) | ? (none) | ? | ? | | |
| 292 | Dubai | AE · Dubai | 25.204, 55.271 | ? | ? (none) | ? (none) | ? | ? | | |
| 293 | Abu Dhabi | AE · Abu Dhabi | 24.454, 54.377 | ? | ? (none) | ? (none) | ? | ? | | |
| 294 | Tel Aviv | IL · Tel Aviv District | 32.085, 34.782 | ? | ? (none) | ? (since 1872) | ? | ? | | |
| 295 | Jerusalem | IL · Jerusalem District | 31.778, 35.235 | ? | ? (none) | ? (since 1872) | ? | ? | | |
| 296 | Amman | JO | 31.954, 35.911 | ? | ? (none) | ? (none) | ? | ? | | |
| 297 | Tbilisi | GE | 41.693, 44.801 | ? | ? (none) | ? (none) | ? | ? | | |
| 298 | Yerevan | AM | 40.178, 44.513 | ? | ? (none) | ? (none) | ? | ? | | |
| 299 | Cairo | EG | 30.044, 31.236 | ? | ? (none) | ? (none) | ? | ? | | |
| 300 | Tunis | TN | 36.806, 10.182 | ? | ? (none) | ? (none) | ? | ? | | |
| 301 | Casablanca | MA | 33.573, -7.590 | ? | ? (none) | ? (none) | ? | ? | | |
| 302 | Dakar | SN | 14.693, -17.447 | ? | ? (none) | ? (none) | ? | ? | | |
| 303 | Accra | GH | 5.560, -0.206 | ? | ? (none) | ? (none) | ? | ? | | |
| 304 | Lagos | NG | 6.455, 3.394 | ? | ? (none) | ? (none) | ? | ? | | |
| 305 | Nairobi | KE | -1.286, 36.817 | ? | ? (none) | ? (none) | ? | ? | | |
| 306 | Dar es Salaam | TZ | -6.816, 39.280 | ? | ? (none) | ? (none) | ? | ? | | |
| 307 | Zanzibar | TZ | -6.163, 39.189 | ? | ? (none) | ? (none) | ? | ? | | |
| 308 | Kigali | RW | -1.944, 30.062 | ? | ? (none) | ? (none) | ? | ? | | |
| 309 | Addis Ababa | ET | 9.030, 38.740 | ? | ? (none) | ? (none) | ? | ? | | |
| 310 | Cape Town | ZA · Western Cape | -33.925, 18.424 | ? | no licence (none) | ? (none) | ? | ? |  | Photo: the city’s own of January 2025, sharp and quick (`cityimg.capetown.gov.za/erdas-iws/ogc/wms/GeoSpatial%20Datasets`, `Aerial Imagery_Aerial Imagery 2025Jan`; 2013 to 2024 as well). Its entry only links to “Terms of Use”, which no machine could open: worth reading by hand, for today the satellite shows here |
| 311 | Johannesburg | ZA · Gauteng | -26.205, 28.050 | ? | ? (none) | ? (none) | ? | ? | | |
| 312 | Durban | ZA · KwaZulu-Natal | -29.858, 31.022 | ? | ? (none) | ? (none) | ? | ? | | |
| 313 | Buenos Aires | AR | -34.604, -58.382 | ? | nothing better (IGN Argentina) | ? (since 1933) | ? | files only |  | Photo: its own of 2017 and 2021 (CC BY 2.5 AR) have the names of the streets written on them. Trees: along the streets and in the parks, 2017 and 2018, CC BY 2.5 AR, as CSV and SHP (data.buenosaires.gob.ar) |
| 314 | Rosario | AR · Santa Fe | -32.947, -60.639 | ? | ? (IGN Argentina) | ? (since 1933) | ? | ? | | |
| 315 | Montevideo | UY · Montevideo | -34.906, -56.191 | ? | ? (IDE Uruguay) | ? (since 1966) | ? | ? | | |
| 316 | Santiago | CL · Santiago Metropolitan Region | -33.438, -70.650 | ? | ? (none) | ? (none) | ? | ? | | |
| 317 | São Paulo | BR · São Paulo | -23.551, -46.633 | ? | in: Prefeitura de São Paulo | in: since 1842 | ? | no CORS |  | Trees: `geoportal:arvore` at `wfs.geosampa.prefeitura.sp.gov.br`, kind, height, trunk for some, CC BY-SA 4.0 as all of GeoSampa, but it lets no other page read it |
| 318 | Rio de Janeiro | BR · Rio de Janeiro | -22.907, -43.173 | ? | in: Instituto Pereira Passos | ? (none) | ? | ? | | |
| 319 | Belo Horizonte | BR · Minas Gerais | -19.917, -43.935 | ? | ? (none) | ? (none) | ? | none | | Trees: the city lists only its permits to fell them (dados.pbh.gov.br) |
| 320 | Curitiba | BR · Paraná | -25.430, -49.271 | ? | no licence (none) | ? (none) | ? | ? |  | Photo: 2019, sharp and quick (`geocuritiba.ippuc.org.br/server/rest/services/Hosted/Ortofotos2019`), no licence named; the IPPUC has allowed it to the mappers of OpenStreetMap alone: a letter could open it |
| 321 | Porto Alegre | BR · Rio Grande do Sul | -30.033, -51.230 | ? | ? (none) | ? (none) | ? | ? | | |
| 322 | Recife | BR · Pernambuco | -8.063, -34.871 | ? | ? (none) | ? (none) | ? | ? | | |
| 323 | Salvador | BR · Bahia | -12.972, -38.501 | ? | ? (none) | ? (none) | ? | ? | | |
| 324 | Brasília | BR · Federal District | -15.794, -47.882 | ? | ? (none) | ? (none) | ? | ? |  | Photo: the server of 2021 is gone (`www.geoservicos.ide.df.gov.br`) |
| 325 | Bogotá | CO | 4.711, -74.072 | ? | ? (none) | ? (none) | ? | new |  | Trees: 1,481,854, kind and height, CC BY 4.0 |
| 326 | Medellín | CO · Antioquia | 6.245, -75.574 | ? | in: Distrito de Medellín | ? (none) | ? | ? | | |
| 327 | Cali | CO · Valle del Cauca | 3.452, -76.532 | ? | ? (none) | ? (none) | ? | ? | | |
| 328 | Quito | EC | -0.220, -78.512 | ? | ? (none) | ? (none) | ? | ? | | |
| 329 | Lima | PE | -12.046, -77.043 | ? | ? (none) | ? (none) | ? | ? | | |
| 330 | La Paz | BO | -16.495, -68.134 | ? | ? (none) | ? (none) | ? | ? | | |
| 331 | Mexico City | MX · Mexico City | 19.433, -99.133 | ? | ? (none) | ? (none) | ? | ? | | |
| 332 | Guadalajara | MX · Jalisco | 20.677, -103.347 | ? | ? (none) | ? (none) | ? | ? | | |
| 333 | Monterrey | MX · Nuevo León | 25.671, -100.309 | ? | ? (none) | ? (none) | ? | ? | | |
| 334 | Panama City | PA | 8.953, -79.534 | ? | ? (none) | ? (none) | ? | ? | | |
| 335 | San José, Costa Rica | CR | 9.933, -84.079 | ? | ? (none) | ? (none) | ? | ? | | |
| 336 | Havana | CU | 23.137, -82.359 | ? | ? (none) | ? (none) | ? | ? | | |
| 337 | Tours | FR · Centre-Val de Loire | 47.394, 0.685 | none | ? (IGN) | ? (since 1756) | new | new | | Trees: 41,926 of the Métropole, kind, height class, Licence Ouverte 2.0. Ages: IGN, as for all of France (L5) |
| 338 | Mulhouse | FR · Grand Est | 47.747, 7.339 | none | ? (IGN) | ? (since 1756) | new | new | | Trees: 32,780, kind, year, Licence Ouverte 2.0. Ages: IGN, as for all of France (L5) |
| 339 | Versailles | FR · Ile-de-France | 48.805, 2.130 | none | ? (IGN) | ? (since 1756) | new | new | | Trees: 6,983 in its avenues, kind, Licence Ouverte 2.0. Ages: IGN, as for all of France (L5) |
| 340 | Neuss | DE · North Rhine-Westphalia | 51.199, 6.692 | ? | ? (Geobasis NRW) | ? (since 1836) | ? | new | | Trees: 72,374, kind, height, girth, year, CC0 |
| 341 | Würzburg | DE · Bavaria | 49.794, 9.930 | ? | ? (Bayerische Vermessungsverwaltung) | ? (none) | ? | new | | Trees: 43,311, kind, height, girth, dl-de/by |
| 342 | Delft | NL · South Holland | 52.012, 4.357 | ? | ? (Beeldmateriaal Nederland) | ? (since 1815) | in: OpenStreetMap | new | | Trees: 36,749, kind, height class, year, CC0 |
| 343 | Zoetermeer | NL · South Holland | 52.060, 4.494 | ? | ? (Beeldmateriaal Nederland) | ? (since 1815) | in: OpenStreetMap | new | | Trees: kind, height class, year, CC0 |
| 344 | Breda | NL · North Brabant | 51.589, 4.776 | ? | ? (Beeldmateriaal Nederland) | ? (since 1815) | in: OpenStreetMap | new | | Trees: 117,541, nothing but the place, CC0 |
| 345 | Arnhem | NL · Gelderland | 51.985, 5.899 | ? | ? (Beeldmateriaal Nederland) | ? (since 1815) | in: OpenStreetMap | new | | Trees: 47,463, kind, year, CC BY 4.0 |
| 346 | Rheden | NL · Gelderland | 52.006, 6.030 | ? | ? (Beeldmateriaal Nederland) | ? (since 1815) | in: OpenStreetMap | new | | Trees: 14,886 of 2020 (Velp, Dieren), kind, height class, year, CC BY 4.0 |
| 347 | Almelo | NL · Overijssel | 52.357, 6.662 | ? | ? (Beeldmateriaal Nederland) | ? (since 1815) | in: OpenStreetMap | new | | Trees: 42,182, kind, height class, CC0 |
| 348 | Nottingham | GB · England | 52.954, -1.150 | ? | ? (none) | ? (none) | ? | new | | Trees: 45,843, kind, height, trunk, OGL 3.0 |
| 349 | Tallaght | IE · Leinster | 53.288, -6.373 | ? | ? (none) | ? (none) | ? | new | | Trees: 68,218 of South Dublin County, a part with kind and height class, CC BY 4.0 |
| 350 | Kitchener | CA · Ontario | 43.451, -80.493 | ? | ? (King’s Printer for Ontario) | ? (none) | ? | new | | Trees: 100,084, kind, trunk, OGL Kitchener |
| 351 | Whitby | CA · Ontario | 43.879, -78.942 | ? | ? (King’s Printer for Ontario) | ? (none) | ? | new | | Trees: 53,278, kind, height class, trunk, OGL Whitby |
| 352 | St. Albert | CA · Alberta | 53.634, -113.627 | ? | ? (none) | ? (none) | ? | new | | Trees: 67,874, kind, OGL St. Albert |
| 353 | Prince George | CA · British Columbia | 53.913, -122.745 | ? | ? (none) | ? (none) | ? | new | | Trees: 5,502, kind, trunk, OGL Prince George |
| 354 | Kamloops | CA · British Columbia | 50.675, -120.328 | ? | ? (none) | ? (none) | ? | new | | Trees: 19,747, kind, height, OGL Kamloops |
| 355 | Maple Ridge | CA · British Columbia | 49.219, -122.598 | ? | in: the cities of Surrey | in: since 1959 | ? | new | | Trees: 15,940, kind, year, OGL Maple Ridge |
| 356 | Penticton | CA · British Columbia | 49.500, -119.594 | ? | ? (none) | ? (none) | ? | new | | Trees: 9,684, kind, height, trunk, OGL Penticton |
| 357 | Saint John | CA · New Brunswick | 45.273, -66.063 | ? | ? (Service New Brunswick) | ? (none) | ? | new | | Trees: 4,815, kind, trunk, OGL Saint John |
| 358 | Hartford | US · Connecticut | 41.764, -72.682 | ? | ? (CT ECO) | ? (since 2004) | new | new | | Ages: the parcels of the state, CC0. Trees: 111,239 drawn from the flight of 2015, leaf or needle only, CC0 |
| 359 | Bloomington | US · Indiana | 39.167, -86.534 | ? | ? (IndianaMap) | ? (none) | ? | new | | Trees: kind and trunk, PDDL |
| 360 | Sioux Falls | US · South Dakota | 43.547, -96.729 | ? | ? (USGS) | ? (none) | ? | new | | Trees: 88,736, kind, height, trunk, CC BY 4.0 |
| 361 | Grand Junction | US · Colorado | 39.067, -108.564 | ? | ? (USGS) | ? (none) | new | new | | Trees: 16,309, kind, CC0. Ages: the parcels of Mesa County, CC BY 4.0 |
| 362 | Aspen | US · Colorado | 39.190, -106.819 | ? | ? (USGS) | ? (none) | ? | new | | Trees: 123,230 found from a plane in 2020, height only, CC BY 4.0 |
| 363 | Tempe | US · Arizona | 33.425, -111.940 | ? | in: City of Tempe | ? (none) | ? | new | | Trees: 26,264 of 2021, kind, trunk, CC BY 4.0 |
| 364 | Yakima | US · Washington | 46.602, -120.506 | ? | ? (USGS) | ? (since 1980) | ? | new | | Trees: 6,867, kind, trunk, CC BY 4.0 |
| 365 | Santa Monica | US · California | 34.014, -118.494 | ? | in: NOAA | in: since 2025 | new | new | | Trees: 34,992, kind, height class, trunk, ODC-BY. Ages: the parcels of the city, nine in ten with a year, out of the county’s assessment, ODC-By 1.0 |
| 366 | Cranbourne | AU · Victoria | -38.110, 145.283 | ? | ? (none) | ? (none) | ? | new | | Trees: 205,614 of the City of Casey, height, seldom a kind, CC BY 3.0 |
| 367 | Traralgon | AU · Victoria | -38.196, 146.540 | ? | ? (none) | ? (none) | ? | new | | Trees: 63,852 of Latrobe City, kind, height, trunk, CC BY 4.0 |
| 368 | Wodonga | AU · Victoria | -36.122, 146.889 | ? | ? (none) | ? (none) | ? | new | | Trees: 94,560, kind, height, CC BY 4.0 |
| 369 | New Plymouth | NZ · Taranaki | -39.057, 174.075 | ? | ? (Toitū Te Whenua LINZ, flight by flight) | ? (since 1994) | ? | new | | Trees: 2,441, some with their kind, CC BY 4.0 |
| 370 | New Westminster | CA · British Columbia | 49.207, -122.911 | ? | in: the cities of Surrey | in: since 1950 | new | ? | | Ages: each house, with its architect and builder, OGL New Westminster |
| 371 | Syracuse | US · New York | 43.048, -76.147 | ? | ? (NYS ITS Geospatial Services) | ? (since 2000) | new | ? | | Ages: the parcels of 2017, PDDL |
| 372 | New Haven | US · Connecticut | 41.308, -72.928 | ? | ? (CT ECO) | ? (since 2004) | new | ? | | Ages: the parcels of the state, CC0 |
| 373 | Provo | US · Utah | 40.234, -111.659 | ? | ? (USGS) | ? (none) | new | ? | | Ages: the parcels of Utah County, CC BY 4.0 |
| 374 | Ogden | US · Utah | 41.223, -111.971 | ? | ? (USGS) | ? (none) | new | ? | | Ages: the parcels of Weber County, CC BY 4.0 |
| 375 | Medford | US · Oregon | 42.327, -122.876 | ? | ? (Oregon Statewide Imagery Program) | ? (since 1980) | new | ? | | Ages: the tax lots of Jackson County, CC BY 4.0 |
| 376 | Manlleu | ES · Catalonia | 42.002, 2.285 | ? | ? (IGN España) | ? (since 1875) | other form | ? | | Ages: *Edat dels edificis 2021* (arcgis.com, CC BY 4.0) answers, but its outlines do not meet the houses of the world: 334 of 4,226 got a year, none of them in the centre. Tried and taken out |
| 377 | Norderstedt | DE · Schleswig-Holstein | 53.706, 9.992 | in | ? (GeoBasis-DE / LVermGeo SH) | ? (since 1878) | ? | new | | Trees: kind, height, girth, dl-de/by 2.0 |
| 378 | Naperville | US · Illinois | 41.773, -88.150 | ? | ? (USGS) | ? (none) | new | ? | | Ages: each house, CC0 |
| 379 | West Palm Beach | US · Florida | 26.715, -80.053 | ? | in: NOAA | ? (none) | new | ? | | Ages: homes only, CC BY-SA 4.0. Its lists of shops and flats (*Commercial building details*, *Condo Unit Building Details*) have not been looked at |
| 380 | Napa | US · California | 38.297, -122.287 | ? | in: Napa County | in: since 1940 | new | ? | | Ages: the parcels of Napa County, nine in ten with a year, PDDL 1.0 |
| 381 | Umeå | SE · Västerbotten County | 63.826, 20.263 | ? | ? (none) | new: since 1827 | ? | new |  | Trees: 31,669, kind, year, CC0 |
| 382 | Salinas | US · California | 36.678, -121.656 | ? | ? (USGS) | ? (none) | ? | new | | Trees: 33,561, kind, height class, trunk, ODbL |
| 383 | Paderborn | DE · North Rhine-Westphalia | 51.719, 8.757 | ? | ? (Geobasis NRW) | ? (since 1836) | new | ? | | Ages: one of a dozen periods for each of 72,061 houses, dl-de/zero 2.0 |
| 384 | Liestal | CH · Basel-Landschaft | 47.485, 7.735 | ? | ? (swisstopo) | ? (since 1844) | new | ? | | Ages: the register of the whole canton, free with credit |
| 385 | Nancy | FR · Grand Est | 48.694, 6.183 | new | new: Métropole, 2024 and 2025 | ? (since 1756) | new | ? |  | 3D: *MESH3D* of 2024, all twenty communes of the Grand Nancy, one scene for each, Licence Ouverte 2.0. Ages: IGN, as for all of France (L5). Mended after the last look on 2 January 2027 and not seen since: to be looked at once more before it is published (the photo still gave way to the one of the IGN; the 3D was seen and is well) |
| 386 | Cergy | FR · Ile-de-France | 49.036, 2.076 | new | ? (IGN) | ? (since 1756) | new | ? |  | 3D: the middle of the new town, photographed in 2021, Licence Ouverte 2.0. The older model of the whole Agglo (`CACP_2019_mesh3D_wgs84`, photos of 2018) did not show round the centre and is left out. Ages: IGN, as for all of France (L5) |
| 387 | Osnabrück | DE · Lower Saxony | 52.278, 8.042 | new | ? (LGLN) | ? (none) | ? | ? |  | 3D: *3D Mesh* of the flight of 2023, dl-de/by 2.0. Its pieces are too large for the tool that measures heights; by eye it stands on the land |
| 388 | Cuxhaven | DE · Lower Saxony | 53.864, 8.698 | no licence | ? (LGLN) | ? (none) | ? | ? |  | 3D: the town in eight parts as photographed (arcgis.com, owner Alta4_Cux, `Mesh_Ausschnitt0_Project` and others), quick and beautiful. Each entry says CC BY 4.0 in words, but links to CC BY-NC-ND 4.0 and has that in its licence field: one question to the firm alta4 or to the town could open it |
| 389 | Maroochydore | AU · Queensland | -26.654, 153.090 | waits | ? (State of Queensland) | ? (none) | ? | ? |  | 3D: the whole Sunshine Coast from Coolum to Caloundra as photographed in 2019, eight blocks (`tiles-ap1.arcgis.com/YQyt7djuXN7rQyg4`, `3D_Regional_Model_Block_A` to `H`, CC BY 3.0 AU). It answers and its pieces are counted in the picture, but near the ground only the drawn houses were seen and no height could be measured (looked at twice on 2 January 2027): taken out again until somebody has found out why. The centres of Maroochydore, Mooloolaba, Caloundra, Coolum Beach and Bokarina lie there once more and sharper |
| 390 | Norfolk | US · Virginia | 36.851, -76.286 | a part: the campus | ? (USGS) | ? (none) | ? | ? |  | 3D: the campus of Old Dominion University, June 2024, CC BY 3.0. It stood 3.8 metres too high everywhere and was lowered (`geoid`). Mended after the last look on 2 January 2027 and not seen since: to be looked at once more before it is published |
| 391 | Niort | FR · Nouvelle-Aquitaine | 46.324, -0.459 | none | ? (IGN) | ? (since 1756) | new | new |  | Trees: 20,863, kind, Licence Ouverte. Ages: IGN, as for all of France (L5) |
| 392 | Noisy-le-Grand | FR · Ile-de-France | 48.848, 2.553 | none | ? (IGN) | ? (since 1756) | new | new |  | Trees: 19,542, kind in Latin, Licence Ouverte. Ages: IGN, as for all of France (L5) |
| 393 | Boulogne-Billancourt | FR · Ile-de-France | 48.835, 2.241 | none | ? (IGN) | ? (since 1756) | new | new |  | Trees: 32,684 of Grand Paris Seine Ouest (also Meudon, Sèvres, Chaville, Issy, Ville-d’Avray, Marnes, Vanves), kind and height class, Licence Ouverte; its box ends where Paris begins, so the east of Issy and Vanves is left out. Ages: IGN, as for all of France (L5) |
| 394 | Saint-Denis | FR · Ile-de-France | 48.936, 2.357 | none | ? (IGN) | ? (since 1756) | new | new |  | Trees: 28,292 along the roads of the Département de la Seine-Saint-Denis, kind, Licence Ouverte 2.0; south of 48.92 north and west of 2.48 east the box of Paris comes first. Ages: IGN, as for all of France (L5) |
| 395 | Guelph | CA · Ontario | 43.545, -80.248 | ? | ? (King’s Printer for Ontario) | ? (none) | ? | new |  | Trees: 58,058, kind, trunk, some with their year, OGL – Guelph |
| 396 | Cambridge, Ontario | CA · Ontario | 43.360, -80.312 | ? | ? (King’s Printer for Ontario) | ? (none) | ? | new |  | Trees: 82,259 with felled ones, which are left out, kind, trunk, few heights, Open Data Licence of the city |
| 397 | Oakville | CA · Ontario | 43.446, -79.669 | ? | ? (King’s Printer for Ontario) | ? (none) | ? | new |  | Trees: 219,872 with felled ones, which are left out, kind, height, trunk, OGL – Oakville. Its server takes some six seconds for a square kilometre |
| 398 | Kelowna | CA · British Columbia | 49.886, -119.497 | ? | in: City of Kelowna | in: since 1951 | ? | new |  | Trees: 24,605, kind and trunk, OGL – Kelowna |
| 399 | Swords | IE · Leinster | 53.460, -6.218 | ? | ? (none) | ? (none) | ? | new |  | Trees: 35,978 of Fingal County, north of Dublin, kind, height class, trunk, CC BY 4.0 |
| 400 | Burnside | AU · South Australia | -34.939, 138.650 | ? | ? (none) | ? (none) | ? | new |  | A town within Adelaide. Trees: 38,599, kind, height class, CC BY 4.0 (data.sa.gov.au, CKAN) |
| 401 | Repentigny | CA · Quebec | 45.742, -73.450 | ? | ? (Gouvernement du Québec) | ? (none) | ? | new | | Near Montréal. Trees: 247,225 that stand, those of private gardens among them, kind, trunk, CC BY 4.0 (donneesquebec.ca, CKAN) |
| 402 | Saguenay | CA · Quebec | 48.428, -71.065 | ? | ? (Gouvernement du Québec) | ? (none) | ? | new | | Trees: 28,241, kind, few with their trunk, CC BY 4.0 (donneesquebec.ca, CKAN) |
| 403 | Sale | AU · Victoria | -38.105, 147.066 | ? | ? (none) | ? (none) | ? | new | | Trees: every one of the town, height only, CC BY 4.0, from the State of Victoria (L22) |
| 404 | Vantaa | FI · Uusimaa | 60.325, 25.060 | files only | nothing better (National Land Survey of Finland) | new: since 1749, its own flights since 1954 | key | none | 2 Jan 2027 | Old maps: its flights of 1954 to 2019, CC BY 4.0, and before them three maps that Helsinki keeps. Photo: its own of May 2026 at 30 cm is no sharper than the country’s. Ages: see L9. 3D: *Vantaan 3D-rakennukset*, houses with photos on them, as CityGML and SketchUp files |
| 405 | Brest | FR · Brittany | 48.390, -4.486 | none | ? (IGN) | ? (since 1756) | new | new | | Trees: kind, height, year, Licence Ouverte 2.0. Ages: IGN, as for all of France (L5) |
| 406 | Poitiers | FR · Nouvelle-Aquitaine | 46.580, 0.340 | none | ? (IGN) | ? (since 1756) | new | new | | Trees: those of Grand Poitiers, kind for most, Licence Ouverte, on a server of a kind of its own (data-fair). Ages: IGN, as for all of France (L5) |

## What the world would have to learn

What stands in the way of more than one city and cannot be mended with a row. The next session of the project takes it from here.

| What | Who would gain | Noted on |
|---|---|---|
| To read pieces packed with Meshopt (`EXT_meshopt_compression`) | The Dutch houses of PDOK in 3D, many newer 3D Tiles | 1 Jan 2027 |
| To read GML, and lists that count only in metres of a grid of their own (EPSG:25830, 25832, 2154, 3877) | The years of all houses of Spain outside the Basque Country and Navarre (`wfsBU.aspx` of the cadastre; some 600 KB for 200 by 200 metres, so only what lies nearest), the trees of Cologne and Turku | 1 Jan 2027 |
| To join two lists by the number of the parcel or the house: one has the year, the other the place | The years of the houses of Vancouver, Montreal (515,281 units of its assessment roll, CC BY 4.0, the outlines only as a file), Minneapolis, St. Paul (Ramsey County) and Basel | 1 Jan 2027 |
| To ask a country’s register only in that country: the `cc` of a row in `OW.registers` is a remark, and `registersAt` goes by the box alone. France’s box reaches over Brussels, Cologne, Basel, Geneva, Turin and Barcelona, where its server is asked first and in vain (a third of a second), and where the houses in the time machine wait for that answer | Every town around France, Slovenia and Czechia | 1 Jan 2027 |
| To read Esri scenes of single houses that wear photos (I3S, kind *3DObject*), and scenes older than I3S 1.7, which have no pages of nodes | Some sixty-five suburbs of Wellington (CC BY 4.0), Geneva (2019), Cherbourg | 2 Jan 2027 |
| To show more than one photographed model round a place: only the first row of `CITIES` within some forty kilometres is taken, so a small model keeps a neighbour away and the other way round | The parts of Melbourne of 2020 beside the centre of 2018, and, should the CRAIG open them, the towns of the Auvergne near Lyon and Vienne | 2 Jan 2027 |
| To measure heights on models with large pieces: `heights()` of the looks counts only pieces with a radius of less than 70 metres, so it finds nothing where the finest pieces are larger | Osnabrück (judged by eye), the Sunshine Coast, every older model in few pieces | 2 Jan 2027 |
