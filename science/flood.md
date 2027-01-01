# Open World Flood

Version 1.0.1. The model is one file, [`js/flood.js`](../js/flood.js); [`layers/flood.js`](../layers/flood.js) feeds it with real ground and shows what it says. It runs in the browser of whoever asks for it. Nothing is sent anywhere.

It is a teaching and scoping model on open data. It is not a warning service and makes no official hazard map.

## What it solves

The two-dimensional shallow water equations without convective acceleration, the *local inertial* form of Bates, Horritt and Fewtrell (2010), with the weighting of neighbouring flows of de Almeida and others (2012). It is the formulation behind the inertial solver (ACC) of LISFLOOD-FP. The code here was written from the papers; none of LISFLOOD-FP's code is in it.

On each face between two cells, from one step to the next:

```
q' = ( w q + (1 - w) (q_before + q_after) / 2  -  g hf dt dS ) / ( 1 + g dt n² |q| / hf^(7/3) )
```

`hf` is the higher water level less the higher bed, `dS` the slope of the water level, `n` Manning's number, `|q|` the length of the flow in both directions, `w` = 0.9. If the weighting would push water uphill, the face's own flow is used. Then the depth of every cell follows from what flows in and out, rain and infiltration.

| | |
|---|---|
| Step | `dt = 0.7 dx / sqrt(g hmax)`, at most 10 s. Where friction leads (thin water on a slope), at most `dx / (5 v)`: there the equations become those of a kinematic wave, and longer steps break it up into pulses. A step also ends on every whole minute and when the rain ends, so a case comes to the same digits however often somebody looks at it meanwhile |
| Steep ground | The flow on a face is held to a Froude number of 1 (compare Coulthard and others, 2013). How often that happens is told with every run. If it is much, take the speeds for a rough guess. LISFLOOD-FP's inertial solver has no such limit; what comes of that stands below |
| Volume | No cell gives more than it has: its outflows are cut in the same measure. The error of the volume is that of rounding: in the eight cases below 1.1e-14 of all the water at the most |
| Edges | Open. Water leaves as uniform flow down the slope of the ground there, at least 0.001, at most critical |
| Friction | Worked out from the length of the whole flow, not for each direction by itself, so that water runs down a slope alike whichever way the slope points |
| Numbers | 64 bits, with `+ - * /` and square root only. The cube root is worked out in the file, because browsers may differ in the last digit of theirs. The same ground gives the same numbers in every browser |

## What goes in

| | |
|---|---|
| Ground | Heights of [Mapterhorn](https://mapterhorn.com/attribution), the finest there are for the place, averaged over each cell, to the millimetre. Laser scans in some countries; elsewhere Copernicus GLO-30, thirty metres apart, in which houses and trees are part of the ground |
| Cells | 5, 10 or 20 m, square in the grid of the UTM zone of the spot (WGS 84), edges on whole multiples of their size |
| Land cover | OpenStreetMap, through the vector tiles of OpenFreeMap. The outlines are painted by the browser, so one cell at an edge may differ between browsers. The fingerprints in the saved file show it |
| Houses | Raised by 6 m: water goes round them, rain runs off them. Can be switched off |

Manning's `n` lies in the middle of the ranges in Chow (1959), tables 5-5 and 5-6. Infiltration is one constant rate for each kind of ground, and can be switched off.

| Ground | n | Infiltration, mm/h |
|---|---|---|
| not known | 0.040 | 5 |
| water | 0.030 | 0 |
| wood | 0.100 | 15 |
| grass, field, park | 0.035 | 10 |
| street, square | 0.016 | 0 |
| house | 0.016 | 0 |
| sand, rock, ice | 0.035 | 5 |

## What it leaves out

- Drains, sewers, culverts, pumps, and dykes that are not in the heights.
- The bed of rivers. Heights from above give the level of the water, so a river begins empty at that level and carries only the water of the case.
- Real soils, evaporation, and rain that differs from place to place.
- Swift flow. The equations are made for gradually varied, subcritical flow. Behind a breach, on steep streets, at hydraulic jumps they do not hold (de Almeida and Bates, 2013; Cozzolino and others, 2019).

## How it was checked

All of this runs with `npm run test:static` in `tests/` (`static/flood.test.mjs`), on every change.

| Case | Known answer | What comes out |
|---|---|---|
| Wave over a level bed, `h = (7/3 n² u² (ut - x))^(3/7)` (Hunter and others, 2005), n 0.03, u 0.4 m/s, cells of 25 m, after an hour | exact, 0.73 m deep at its beginning | root mean square error 0.014 m, front within two cells |
| The same with n 0.01, where the scheme of 2010 is known to become unstable | exact, 0.29 m | 0.004 m |
| Steady rain of 50 mm/h on a slope of 1 in 100, 1 km long, n 0.03 | uniform flow, `h = (q n / sqrt(S))^(3/5)` | depth within 0.2 % along the slope |
| The same on slopes of 1 in 20 and 1 in 500 | the same | mean error 0.3 % and 0.8 % |
| A lake at rest over rough ground, an hour | no flow | none, exactly |
| Rain and infiltration over a rough bowl with open edges, two hours | what came is stored, sunk in or gone | relative error below 1e-13 |
| Flow on a slope that lies askew to the cells | uniform flow | within 2 % |
| The Environment Agency's test 1, a pond behind a sill (below) | the pond ends at the height of the sill, 10.25 m | 10.255 m |
| Its test 3, over a bump (below) | some water gets across, 8 cm with the full equations | 13 cm |
| A bumpy plain with steps a third as long and a weight that follows (`even`, see below) | the same depths | within 0.2 %; with the weight left as it is, more than 3 % deeper |
| A fixed case of 80 by 80 cells and 1,078 steps, reckoned in Node 22 and in Chrome 158 on an Intel or AMD processor, and in Safari 27 and Firefox 162 on one of Apple's (31 December 2026; `tests/browsers/flood.json`) | the same fingerprint of the highest depths | the same, to the last digit |

## Beside LISFLOOD-FP

[LISFLOOD-FP](https://doi.org/10.5281/zenodo.6912932) is where these equations were first put to work, so the first question is whether both say the same. On 31 December 2026 version 1.0.1 and LISFLOOD-FP 8.1 (Sharifian and others, 2023; solver `acceleration`, 64-bit numbers, `theta` 0.9, its usual step) were given the same eight cases, in the files that every saved run holds. [`tests/tools/flood-compare.mjs`](../tests/tools/flood-compare.mjs) does all of it again for whoever has built LISFLOOD-FP, which is no part of this repository. Every number stands in [`flood-comparison.csv`](flood-comparison.csv): for each case and each two that are compared the number of cells, the share of them that is at least 10 cm deep in both, the median, the 95th percentile, the root mean square and the largest of the differences in metres, the cells that differ by more than half a metre, how many of these lie in closed hollows, and the root mean square of all others.

Two grounds are made up: a level field, and four by four hollows on a gentle slope. They are modelled on tests 4 and 2 of the UK Environment Agency (Néelz and Pender, 2013), but not with its files, so they are no benchmark. Three are real, two kilometres square in cells of 10 m, with houses raised by 6 m. In the towns a river of 100 m³/s breaks in for an hour at the spot in the middle, or 60 mm of rain fall in an hour. What is compared is the highest depth in every cell that was at least 10 cm deep in one of the two.

**The same rules, nearly the same water.** This model holds each flow to a Froude number of 1; LISFLOOD-FP's inertial solver does not. With that limit taken off, and a weight that follows the step (below), both solve the same equations by the same rules. In every case half of the cells agree within 8 millimetres:

| Case | Cells compared | Half of them differ by less than | 95 % by less than | Root mean square | Cells that differ by more than half a metre |
|---|---|---|---|---|---|
| Level field | 4,897 | 0.3 mm | 1.7 mm | 3.1 mm | 0 |
| Hollows | 1,292 | 0.5 mm | 4.3 mm | 2.2 mm | 0 |
| Prague, river | 3,833 | 0.6 mm | 2.8 cm | 2.4 cm | 0 |
| Český Krumlov, river | 1,497 | 0.8 mm | 5.8 cm | 5.5 cm | 2 |
| České Budějovice, river | 5,211 | 1.5 mm | 3.2 cm | 1.7 cm | 2 |
| Prague, rain | 5,813 | 3.4 mm | 2.8 cm | 2.1 cm | 0 |
| Český Krumlov, rain | 3,512 | 7.7 mm | 6.3 cm | 4.1 cm | 3 |
| České Budějovice, rain | 8,445 | 0.8 mm | 8.2 mm | 5.4 mm | 0 |

**The limit.** On the site the limit acts. Then more cells differ:

| Case | Cells compared | Half of them differ by less than | 95 % by less than | Root mean square | Cells that differ by more than half a metre |
|---|---|---|---|---|---|
| Level field | 4,897 | 0.3 mm | 1.8 cm | 6.9 mm | 0 |
| Hollows | 1,292 | 0.4 mm | 4.3 mm | 2.2 mm | 0 |
| Prague, river | 3,969 | 4.5 cm | 0.13 m | 0.20 m | 63 |
| Český Krumlov, river | 1,594 | 2.7 cm | 0.23 m | 0.22 m | 11 |
| České Budějovice, river | 5,301 | 8.4 mm | 8.7 cm | 0.32 m | 27 |
| Prague, rain | 5,903 | 9.5 mm | 9.7 cm | 4.8 cm | 5 |
| Český Krumlov, rain | 3,591 | 2.5 cm | 0.12 m | 7.9 cm | 12 |
| České Budějovice, rain | 8,470 | 1.5 mm | 1.6 cm | 1.3 cm | 0 |

78 of the 118 cells in the last column lie in yards that the raised houses close on all sides. There a film of water over a sill can decide whether a yard stays dry or fills to the brim. Neither model knows the gateway through which the water would really go: a cell of 10 m has none. Take the depth in a closed yard for a guess.

Does the limit help? LISFLOOD-FP can also solve the full shallow water equations (solver `fv1`), which hold for swift flow as well. This is how far the others are from it, as a root mean square:

| River | With the limit, as on the site | Without it | LISFLOOD-FP, local inertial |
|---|---|---|---|
| Prague | 0.14 m | 0.25 m | 0.25 m |
| Český Krumlov | 0.24 m | 0.33 m | 0.33 m |
| České Budějovice | 0.35 m | 0.50 m | 0.50 m |

So the limit brings this model nearer to the full equations, and it stays. The rain is not compared with them: on an ordinary processor `fv1` takes rain only from a NetCDF file, which a saved run does not hold.

**Step and weight belong together.** The weight `w` is a diffusion that is added once in every step. Whoever takes shorter steps with the same weight adds more of it, and the water stands higher. This is how much the depths of the rivers change, as a root mean square, when the steps are a third as long:

| River | This model, same weight | LISFLOOD-FP, same weight | This model, weight follows | LISFLOOD-FP, weight follows |
|---|---|---|---|---|
| Prague | 0.28 m | 0.29 m | 1.0 cm | 2.0 cm |
| Český Krumlov | 0.38 m | 0.37 m | 4.0 mm | 4.2 mm |
| České Budějovice | 0.20 m | 0.20 m | 7.4 mm | 1.3 cm |

With the same weight, both change by more than they differ from each other under the same rules. If the weight is brought nearer to 1 in the measure in which the steps get shorter (0.967 instead of 0.9; `even` in the model), that change is about 2 centimetres at the most. So name both when you compare runs: the coefficient of the step (0.7) and the weight (0.9).

**What this does not show.** Two programs that solve the same equations alike can both be far from a real flood. Not done yet: a comparison with a flood that was measured.

## On the Environment Agency's benchmark cases

The Environment Agency of England has [eight cases](https://www.gov.uk/flood-and-coastal-erosion-risk-management-research-reports/2d-benchmarking-evaluating-the-latest-generation-of-the-hydraulic-models-for-fcrm) on which makers of flood models show what theirs can do (Néelz and Pender, 2013, report SC120002). On 1 January 2027 version 1.0.1, with the settings of the site, solved seven of them, set up from the Agency's own files as its sheets ask: size of the cells, friction, what comes in, how long. Beside it stood LISFLOOD-FP 8.1, once with the same simplified equations (*inertial*) and once with the full ones (*full*, its solver `fv1`). [`tests/tools/flood-ea.mjs`](../tests/tools/flood-ea.mjs) does it again for whoever has the files; the numbers for each of the 45 points that the sheets name stand in [`flood-ea.csv`](flood-ea.csv). Left out are test 7, a river in one dimension beside its plain, which this model has no part for, and test 8, whose files are not among those the Agency hands out.

| Test | What is asked | What comes out |
|---|---|---|
| 1. A pond behind a sill, cells of 10 m | Water rises to 10.35 m, runs over a sill of 10.25 m and sinks again. The pond has to stay as high as the sill | 10.255 m at both points after 20 hours. LISFLOOD-FP, inertial: the same to the millimetre; full: 10.251 m |
| 2. Sixteen hollows, 20 m | Which of them fill, and how high | The same hollows as with both others. Highest levels within 2 mm of the inertial and within 5 cm of the full equations. In the farthest hollows the first water comes later than with the full ones: after 14 hours instead of 7 |
| 3. Over a bump, 5 m | Water that is fast enough runs over a bump although it would not have to | 13 cm stand behind it at the end, 8 cm with the full equations, 29 cm with the inertial ones of LISFLOOD-FP, which know no limit |
| 4. A breach on a level plain, 5 m | How fast the front travels | After an hour it is 1.3 minutes behind the full equations; depths within 4 mm. LISFLOOD-FP, inertial: the same to the millimetre |
| 5. A valley below a broken dam, 50 m | How high, and when, over 17 km | Arrival within 3 minutes everywhere. Highest level within 20 cm of the full equations at six of seven points, 48 cm too high at the fourth |
| 6A. A dam breaks before a house, as in the laboratory, 0.1 m | Jumps and wakes, which these equations do not know | In places more than twice as deep at the height of the wave; afterwards within a few centimetres. LISFLOOD-FP's inertial solver breaks down |
| 6B. The same twenty times as large, 2 m | The same | The wave is 1 to 4 metres too high, and the water sloshes on for long after it has come to rest with the full equations |

So: for water that spreads over a plain, fills hollows or runs down a valley the model gives what the full equations give, within centimetres to a few decimetres. **For the wave of a dam that breaks before houses it must not be used**, and the same holds for anything as sudden. That the limit on fast flow helps is seen here again: in tests 3, 6A and 6B this model is nearer to the full equations than the inertial solver without a limit.

The Agency's files are under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Tests 1 and 3, averaged over their cells, are kept in this repository (`tests/static/fixtures/flood-ea.json`) and run on every change: contains Environment Agency information © Environment Agency and database right.

## What a saved run holds

A `.zip` with GeoTIFFs (highest depth, highest speed, time of arrival, depth at the end, ground, Manning's n), `series.csv` (the volumes, minute by minute, the area under at least 5 cm of water and the deepest spot, both without what is river or lake anyway), `run.json` (every setting, the tiles the ground came from, the error, SHA-256 of every map), `ro-crate-metadata.json`, `cite.bib`, `README.txt` with a paragraph on methods that may be used as it is, and `lisflood-fp/`, the same case for LISFLOOD-FP.

## Licence

The model, its test and the tool that compares it are under the [MIT License](../licences/OpenWorldFlood-MIT.txt), this text and the results in this folder under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The ground of the three towns is that of its sources: heights from Mapterhorn, there from the Digital Terrain Model of the Czech Republic, 4th generation, © ČÚZK (CC BY 4.0), kinds of ground from OpenStreetMap, © OpenStreetMap contributors (ODbL 1.0).

## How to cite

Deb, R. (2026). *Open World Flood* (1.0.1). Zenodo. https://doi.org/10.5281/zenodo.25840295 (also in [`CITATION.cff`](../CITATION.cff)). Please cite the two papers whose equations it solves as well:

- Bates, P. D., Horritt, M. S., Fewtrell, T. J. (2010). A simple inertial formulation of the shallow water equations for efficient two-dimensional flood inundation modelling. *Journal of Hydrology* 387, 33–45. https://doi.org/10.1016/j.jhydrol.2010.03.027
- de Almeida, G. A. M., Bates, P., Freer, J. E., Souvignet, M. (2012). Improving the stability of a simple formulation of the shallow water equations for 2-D flood modeling. *Water Resources Research* 48, W05528. https://doi.org/10.1029/2011WR011570

Compared with: Sharifian, M. K., Kesserwani, G., Chowdhury, A. A., Neal, J., Bates, P. (2023). LISFLOOD-FP 8.1: new GPU-accelerated solvers for faster fluvial/pluvial flood simulations. *Geoscientific Model Development* 16, 2391–2413. https://doi.org/10.5194/gmd-16-2391-2023

Also used: Néelz, S., Pender, G. (2013), *Benchmarking the latest generation of 2D hydraulic modelling packages*, Environment Agency, SC120002; Chow, V. T. (1959), *Open-Channel Hydraulics*; Coulthard, T. J., and others (2013), *Earth Surface Processes and Landforms* 38, 1897–1906, https://doi.org/10.1002/esp.3478; Cozzolino, L., and others (2019), *Advances in Water Resources* 133, 103422, https://doi.org/10.1016/j.advwatres.2019.103422; de Almeida, G. A. M., Bates, P. (2013), *Water Resources Research* 49, 4833–4844, https://doi.org/10.1002/wrcr.20366; Hunter, N. M., and others (2005), *Advances in Water Resources* 28, 975–991, https://doi.org/10.1016/j.advwatres.2005.03.007.
