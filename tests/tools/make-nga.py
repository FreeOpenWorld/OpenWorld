"""Makes data/nga.js: which painting hangs in which room of the National Gallery of Art in Washington, and on which wall.

The gallery gives its records away under CC0 and brings them up to date every day:
https://github.com/NationalGalleryOfArt/opendata (folder data: objects.csv, published_images.csv, locations.csv; about 180 MB).
Put the three files into a folder and run this to have the newest hanging:

    python3 tests/tools/make-nga.py <folder with the three files> 2026-12-27

Kept: paintings on the main floor of the West Building, the one floor whose rooms are on the map, of which the gallery has
an open picture. For each: number, title, by whom, when, picture, height and width in centimetres, wall (N E S W), and the
shape of the picture where it differs from the measures. Nothing else of the records is copied.
"""
import csv, json, re, sys, collections, pathlib
src, day = pathlib.Path(sys.argv[1]), sys.argv[2]; csv.field_size_limit(10 ** 9)
rows = lambda f: csv.DictReader(open(src / f, encoding='utf-8'))
loc = {r['locationid']: r for r in rows('locations.csv') if r['room'].startswith('M-')}
obj = {r['objectid']: r for r in rows('objects.csv') if r['locationid'] in loc and r['classification'] == 'Painting' and r['isvirtual'] == '0'}
img = {}
for r in rows('published_images.csv'):
    k = r['depictstmsobjectid']
    if k in obj and r['viewtype'] == 'primary' and r['openaccess'] == '1' and k not in img: img[k] = r

def size(d):  # "overall: 66.7 × 36.7 × 1.2 cm (…)" is height, then width; the painting counts, not its frame
    best = None
    for line in re.split(r'[\n\r]+|<br\s*/?>', d or ''):
        m = re.search(r'(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)\s*(?:[×x]\s*[\d.]+\s*)?cm', line)
        if not m: continue
        word = line[:m.start()].lower(); rank = (3 if 'fram' in word else 0) + (0 if 'overall' in word else 1 if 'painted' in word or 'image' in word else 2)
        if best is None or rank < best[0]: best = (rank, float(m.group(1)), float(m.group(2)))
    return best if best and best[0] < 3 else None

rooms, count = collections.defaultdict(list), 0
for k, r in obj.items():
    if k not in img: continue
    m, s, l = img[k], size(r['dimensions']), loc[r['locationid']]; shape = int(m['width']) / int(m['height']); side = re.match(r'^[NESW]$', l['unitposition'] or '')
    w = [int(k), r['title'].strip(), r['attribution'].strip(), r['displaydate'].strip(), m['uuid'].replace('-', ''), round(s[1], 1) if s else 0, round(s[2], 1) if s else 0, side.group(0) if side else '']
    if s and not 0.5 < s[2] / s[1] / shape < 2: w[6] = 0  # a slip in the records (3 cm wide for 33), or a picture of all the panels of which this is one
    if not s or not w[6] or abs(s[2] / s[1] / shape - 1) > 0.015: w.append(round(shape, 3))
    rooms[l['room']].append(w); count += 1
for v in rooms.values(): v.sort(key=lambda w: (-w[5] * w[6], w[0]))
out = pathlib.Path(__file__).resolve().parents[2] / 'data' / 'nga.js'
text = json.dumps(dict(sorted(rooms.items())), ensure_ascii=False, separators=(',', ':')).replace('],"M-', '],\n"M-').replace(']],[[', ']],\n[[')
out.write_text(f"""/* National Gallery of Art, Washington: which painting hangs in which room of the main floor of the West Building, and on
   which wall, as the gallery's own open records had it on {day}. {count} paintings in {len(rooms)} rooms.
   Source: National Gallery of Art, Open Data Program, https://github.com/NationalGalleryOfArt/opendata, CC0 1.0.
   Made by tests/tools/make-nga.py. Each painting: number, title, by, when, picture, height cm, width cm (0: not known), wall, shape. */
(window.OW.HUNG = window.OW.HUNG || {{}}).nga = {{ day: '{day}', rooms: {text} }};
""", encoding='utf-8')
print(out, count, 'paintings', len(rooms), 'rooms', out.stat().st_size, 'bytes')
