"""What the Blender workshop does to a file before Blender sees it (workshop/workshop.py, guard 1), checked without Blender.
Prints one line for each thing that holds, and stops at the first that does not. Run by static/workshop.test.mjs."""
import os, shutil, struct, sys, tempfile, types, zipfile
HERE = os.path.dirname(os.path.abspath(__file__)); FX = os.path.join(HERE, '..', 'static', 'fixtures')
sys.modules['bpy'] = types.ModuleType('bpy'); sys.path.insert(0, os.path.join(HERE, '..', '..', 'workshop')); sys.dont_write_bytecode = True
import workshop as w
def ok(what, true):
    if not true: sys.exit('NOT: ' + what)
    print('ok: ' + what)
def blocks(path):
    b = open(path, 'rb').read(); toc = struct.unpack_from('<q', b, 16)[0]; n = struct.unpack_from('<Q', b, toc)[0]
    return {k.rstrip(b'\0'): b[s:s + l] for k, s, l in (struct.unpack_from('<16sqq', b, toc + 8 + i * 32) for i in range(n))}
names = lambda path: w.usd_names(path)[0].split(b'\0')
d = tempfile.mkdtemp()
try:
    for f in ('outside.usdc', 'outside.usdz', 'plain.usdc'): shutil.copy(os.path.join(FX, f), d)
    open(os.path.join(d, 'plain.obj'), 'w').write('mtllib C:/Users/somebody/chair.mtl\nv 0 0 0\n')
    was = blocks(os.path.join(d, 'outside.usdc')); old = names(os.path.join(d, 'outside.usdc'))
    ok('the names of a binary USD file can be read', b'C:/Users/somebody/secret.png' in old and b'./wood.png' in old)
    found = w.disarm(d); p = os.path.join(d, 'outside.usdc'); new = names(p); now = blocks(p)
    ok('every name that points out of the folder is harmless', found.get('outside.usdc') == 15 and not any(w.OUTSIDE.search(n) for n in new))
    ok('a picture beside the model is still found', b'./wood.png' in new and any(n.endswith(b'secret.png') for n in new))
    ok('no name changed its length, and nothing else in the file changed', [len(n) for n in new] == [len(n) for n in old] and {k: v for k, v in now.items() if k != b'TOKENS'} == {k: v for k, v in was.items() if k != b'TOKENS'})
    ok('the file as it came is kept', open(p + '.as-it-came', 'rb').read() == open(os.path.join(FX, 'outside.usdc'), 'rb').read())
    q = os.path.join(d, 'outside.usdz' + w.OPEN, w.first_layer(os.path.join(d, 'outside.usdz')))
    ok('a .usdz is unpacked, and what lies in it treated the same way', not any(w.OUTSIDE.search(n) for n in names(q)) and os.path.isfile(os.path.join(os.path.dirname(q), 'wood.png')))
    ok('what was unpacked is no model of its own', sorted(m for m in w.models_in(d) if not m.endswith('.as-it-came')) == ['outside.usdc', 'outside.usdz', 'plain.obj', 'plain.usdc'])
    ok('a file that names nothing outside is left as it is', 'plain.usdc' not in found and open(os.path.join(d, 'plain.usdc'), 'rb').read() == open(os.path.join(FX, 'plain.usdc'), 'rb').read())
    ok('names in plain files are still seen', found.get('plain.obj') == 1)
    b = bytearray(open(os.path.join(FX, 'outside.usdc'), 'rb').read())
    for what, at in (('a wrong list of blocks', 16), ('a wrong length', b.find(b'TOKENS') + 24)):
        e = tempfile.mkdtemp(dir=d); c = bytearray(b); c[at:at + 3] = b'\xff\xff\xff'; open(os.path.join(e, 'x.usdc'), 'wb').write(c)
        try: w.disarm(e); refused = ''
        except w.Refuse as r: refused = str(r)
        ok('a damaged file is refused in words (%s)' % what, 'could not be read for checking' in refused)
    e = tempfile.mkdtemp(dir=d)
    with zipfile.ZipFile(os.path.join(e, 'x.usdz'), 'w') as z: z.writestr('../../up.usda', '#usda 1.0')
    try: w.disarm(e); refused = ''
    except w.Refuse as r: refused = str(r)
    ok('a .usdz that would unpack outside its folder is refused', 'outside its folder' in refused)
    raw = (b'abcabcabcabcabcabcabcabcXYZ' * 40) + bytes(range(256))
    ok('packed text comes out as it went in', w.lz4_plain(bytes([0x3f]) + b'abc' + b'\x03\x00' + b'\x02' + bytes([0x30]) + b'XYZ', 100) == b'abc' * 8 + b'XYZ' and w.lz4_plain(bytes([0xf0]) + b'\xff' * ((len(raw) - 15) // 255) + bytes([(len(raw) - 15) % 255]) + raw, 5000) == raw)
finally:
    shutil.rmtree(d, ignore_errors=True)
