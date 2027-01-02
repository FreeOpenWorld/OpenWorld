#!/usr/bin/env python3
"""Works out the numbers in GRIDS (js/worker.js): for a country's own map grid, two short sums that turn latitude and
longitude into metres east and north. Needs pyproj and numpy (pip install pyproj numpy). Prints each row, and how far
the sums are off at worst over four thousand random spots of the country."""
import json, sys
import numpy as np, pyproj

# Czechia: one transformation for the whole country (EPSG 5239), since pyproj would change from one to another on the way
JTSK = '+proj=krovak +lat_0=49.5 +lon_0=24.83333333333333 +alpha=30.28813972222222 +k=0.9999 +x_0=0 +y_0=0 +ellps=bessel +towgs84=572.213,85.334,461.94,4.9732,1.529,5.2484,3.5378 +units=m +no_defs'
# Great Britain: the seven numbers of the Ordnance Survey, good to some metres. Its own grid of corrections (OSTN15) is finer, but no short sum can hold it
BNG = '+proj=tmerc +lat_0=49 +lon_0=-2 +k=0.9996012717 +x_0=400000 +y_0=-100000 +ellps=airy +towgs84=446.448,-125.157,542.06,0.15,0.247,0.842,-20.489 +units=m +no_defs'
GRIDS = {  # name: (grid, [south, west, north, east])
    'jtsk': (JTSK, [48.4, 11.9, 51.2, 19.0]),
    'rd': ('EPSG:28992', [50.6, 3.1, 53.7, 7.4]),
    'lest': ('EPSG:3301', [57.4, 21.4, 59.9, 28.4]),
    'bng': (BNG, [49.8, -6.5, 55.9, 1.9]),
    'nztm': ('EPSG:2193', [-47.5, 166.2, -40.3, 174.5]),
}
for name, (grid, b) in GRIDS.items():
    t = pyproj.Transformer.from_crs('+proj=longlat +datum=WGS84 +no_defs', grid, always_xy=True)
    c = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2, (b[2] - b[0]) / 2, (b[3] - b[1]) / 2]
    la, lo = (a.ravel() for a in np.meshgrid(np.linspace(b[0], b[2], 60), np.linspace(b[1], b[3], 60)))
    E, N = map(np.array, t.transform(lo, la))
    rng = np.random.default_rng(1); la2, lo2 = rng.uniform(b[0], b[2], 4000), rng.uniform(b[1], b[3], 4000); E2, N2 = t.transform(lo2, la2)
    for degree in range(3, 8):
        powers = [(i, s - i) for s in range(degree + 1) for i in range(s, -1, -1)]
        sums = lambda la, lo: np.stack([((la - c[0]) / c[2]) ** i * ((lo - c[1]) / c[3]) ** j for i, j in powers], 1)
        ce, cn = (np.round(np.linalg.lstsq(sums(la, lo), v, rcond=None)[0], 3) for v in (E, N))
        off = np.hypot(sums(la2, lo2) @ ce - E2, sums(la2, lo2) @ cn - N2).max()
        if off < 0.12: break
    print(name, 'is off by', round(off, 3), 'm at worst', file=sys.stderr)
    print(f"    {name}: {{ at: {json.dumps([round(x, 4) for x in c])}, e: {json.dumps([float(x) for x in ce])}, n: {json.dumps([float(x) for x in cn])} }},")
