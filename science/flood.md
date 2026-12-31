# Open World Flood

Version 1.0.0. The model is one file, [`js/flood.js`](../js/flood.js); [`layers/flood.js`](../layers/flood.js) feeds it with real ground and shows what it says. It runs in the browser of whoever asks for it. Nothing is sent anywhere.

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
| Steep ground | The flow on a face is held to a Froude number of 1 (compare Coulthard and others, 2013). How often that happens is told with every run. If it is much, take the speeds for a rough guess |
| Volume | No cell gives more than it has: its outflows are cut in the same measure. The error of the volume is that of rounding, about 1e-15 |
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
| A fixed case of 80 by 80 cells and 1,078 steps, reckoned in Node 22 and in Chrome 158 on an Intel or AMD processor, and in Safari 27 and Firefox 162 on one of Apple's (31 December 2026; `tests/browsers/flood.json`) | the same fingerprint of the highest depths | the same, to the last digit |

Not done yet: a comparison with LISFLOOD-FP itself on the same case, the benchmark cases of the UK Environment Agency (Néelz and Pender, 2013), and a comparison with a flood that was measured. Every saved run holds its input in the format of LISFLOOD-FP, so whoever has it can make the first of these at once.

## What a saved run holds

A `.zip` with GeoTIFFs (highest depth, highest speed, time of arrival, depth at the end, ground, Manning's n), `series.csv` (the volumes, minute by minute, the area under at least 5 cm of water and the deepest spot, both without what is river or lake anyway), `run.json` (every setting, the tiles the ground came from, the error, SHA-256 of every map), `ro-crate-metadata.json`, `cite.bib`, `README.txt` with a paragraph on methods that may be used as it is, and `lisflood-fp/`, the same case for LISFLOOD-FP.

## How to cite

See [`CITATION.cff`](../CITATION.cff). Name the version, and cite the two papers whose equations it solves:

- Bates, P. D., Horritt, M. S., Fewtrell, T. J. (2010). A simple inertial formulation of the shallow water equations for efficient two-dimensional flood inundation modelling. *Journal of Hydrology* 387, 33–45. https://doi.org/10.1016/j.jhydrol.2010.03.027
- de Almeida, G. A. M., Bates, P., Freer, J. E., Souvignet, M. (2012). Improving the stability of a simple formulation of the shallow water equations for 2-D flood modeling. *Water Resources Research* 48, W05528. https://doi.org/10.1029/2011WR011570

Also used: Chow, V. T. (1959), *Open-Channel Hydraulics*; Coulthard, T. J., and others (2013), *Earth Surface Processes and Landforms* 38, 1897–1906, https://doi.org/10.1002/esp.3478; Cozzolino, L., and others (2019), *Advances in Water Resources* 133, 103422, https://doi.org/10.1016/j.advwatres.2019.103422; de Almeida, G. A. M., Bates, P. (2013), *Water Resources Research* 49, 4833–4844, https://doi.org/10.1002/wrcr.20366; Hunter, N. M., and others (2005), *Advances in Water Resources* 28, 975–991, https://doi.org/10.1016/j.advwatres.2005.03.007.
