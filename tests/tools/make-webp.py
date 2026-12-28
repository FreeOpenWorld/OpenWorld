"""Small lossless WebP pictures of every kind, for tests/static/webp.test.mjs: made with the reference encoder (libwebp,
through Pillow), together with a checksum of the dots they hold. The page unpacks such files by hand where a browser
will not hand out the exact dots of a height picture (js/worker.js, unpackWebp).

    pip install pillow numpy
    python tests/tools/make-webp.py        writes tests/static/fixtures/webp.json
"""
import base64, io, json, os
import numpy as np
from PIL import Image

rng, OUT = np.random.default_rng(28), []


def total(dots):  # FNV-1a over red, green, blue and alpha of each dot
    s = 2166136261
    for v in dots.tobytes():
        s = ((s ^ v) * 16777619) & 0xFFFFFFFF
    return s


def keep(name, a, **how):
    f = io.BytesIO()
    Image.fromarray(a.astype(np.uint8)).save(f, "WEBP", lossless=True, exact=True, **how)
    back = np.array(Image.open(io.BytesIO(f.getvalue())).convert("RGBA"))
    assert (back[:, :, :3] == a[:, :, :3]).all(), name
    OUT.append({"name": name, "w": a.shape[1], "h": a.shape[0], "sum": total(back), "file": base64.b64encode(f.getvalue()).decode()})


def land(w, h, seed):  # heights packed into colours, as the tiles hold them: red 256 m, green 1 m, blue 1/256 m
    r, z = np.random.default_rng(seed), np.zeros((h, w))
    y, x = np.mgrid[0:h, 0:w] / 64
    for k in range(1, 30):
        fx, fy = r.normal(size=2) * k
        z += np.sin(2 * np.pi * (fx * x + fy * y) + r.uniform(0, 6.28)) / k**1.6
    v = 240 + 90 * z + 32768
    return np.dstack([v // 256, np.floor(v) % 256, np.floor(v % 1 * 256)])


for m, q in ((0, 0), (3, 50), (6, 100)):
    keep(f"land, effort {m}", land(47, 41, m), method=m, quality=q)
keep("noise", rng.integers(0, 256, (17, 23, 3)), method=4)
keep("holes", np.dstack([land(31, 29, 9), rng.integers(0, 256, (29, 31))]), method=6, quality=100)
for n in (1, 2, 3, 5, 17, 200):
    dye = rng.integers(0, 256, (n, 3))
    keep(f"{n} colours", dye[(np.add.outer(np.arange(37), np.arange(53)) // 3 + rng.integers(0, 2, (37, 53))) % n], method=6, quality=100)
keep("one dot", np.array([[[1, 2, 3]]]))
y, x = np.mgrid[0:300, 0:411]
keep("ramps", np.dstack([x % 256, y % 256, (x + y) % 256]), method=6, quality=100)
a = land(60, 60, 33)
a[20:40, 10:50] = a[0:20, 0:40]
a[50:54] = 0
keep("copies", a, method=6, quality=100)
g = np.floor(rng.normal(128, 30, (40, 40)).clip(0, 255))
keep("grey", np.dstack([g, g, g]), method=6, quality=100)
keep("photo", np.dstack([land(64, 64, s)[:, :, 1] for s in (1, 2, 3)]), method=6, quality=100)

to = os.path.join(os.path.dirname(__file__), "..", "static", "fixtures", "webp.json")
with open(to, "w", newline="\n") as f:
    f.write("[\n" + ",\n".join(json.dumps(o) for o in OUT) + "\n]\n")
print(len(OUT), "pictures,", os.path.getsize(to), "bytes")
