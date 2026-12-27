# Makes the small binary USD files in static/fixtures that static/workshop.test.mjs reads: a cube with a picture, once naming files
# all over the computer, on the network and on the web, once not. Needs "pip install usd-core". Usage: python make-usd.py <folder>
import os, sys, struct, zlib
from pxr import Usd, UsdGeom, UsdShade, Sdf, UsdUtils, Gf
out = sys.argv[1]; os.makedirs(out, exist_ok=True); os.chdir(out)
def png(path, rgb):
    raw = b''.join(b'\0' + bytes(rgb) * 4 for _ in range(4)); ch = lambda t, d: struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d))
    open(path, 'wb').write(b'\x89PNG\r\n\x1a\n' + ch(b'IHDR', struct.pack('>IIBBBBB', 4, 4, 8, 2, 0, 0, 0)) + ch(b'IDAT', zlib.compress(raw)) + ch(b'IEND', b''))
png('wood.png', (140, 90, 50))
def stage(path, outside):
    s = Usd.Stage.CreateNew(path); UsdGeom.SetStageUpAxis(s, UsdGeom.Tokens.z); UsdGeom.SetStageMetersPerUnit(s, 1.0); root = UsdGeom.Xform.Define(s, '/Chair'); s.SetDefaultPrim(root.GetPrim())
    m = UsdGeom.Mesh.Define(s, '/Chair/Seat'); m.CreatePointsAttr([(0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0), (0, 0, 1), (1, 0, 1), (1, 1, 1), (0, 1, 1)]); m.CreateFaceVertexCountsAttr([4] * 6); m.CreateFaceVertexIndicesAttr([0, 3, 2, 1, 4, 5, 6, 7, 0, 1, 5, 4, 1, 2, 6, 5, 2, 3, 7, 6, 3, 0, 4, 7])
    st = UsdGeom.PrimvarsAPI(m).CreatePrimvar('st', Sdf.ValueTypeNames.TexCoord2fArray, UsdGeom.Tokens.faceVarying); st.Set([(0, 0), (1, 0), (1, 1), (0, 1)] * 6)
    mat = UsdShade.Material.Define(s, '/Chair/Wood'); sh = UsdShade.Shader.Define(s, '/Chair/Wood/Surface'); sh.CreateIdAttr('UsdPreviewSurface'); mat.CreateSurfaceOutput().ConnectToSource(sh.ConnectableAPI(), 'surface')
    rd = UsdShade.Shader.Define(s, '/Chair/Wood/st'); rd.CreateIdAttr('UsdPrimvarReader_float2'); rd.CreateInput('varname', Sdf.ValueTypeNames.String).Set('st')
    for i, f in enumerate(['./wood.png'] + (outside or [])):
        t = UsdShade.Shader.Define(s, '/Chair/Wood/Picture%d' % i); t.CreateIdAttr('UsdUVTexture'); t.CreateInput('file', Sdf.ValueTypeNames.Asset).Set(f); t.CreateInput('st', Sdf.ValueTypeNames.Float2).ConnectToSource(rd.ConnectableAPI(), 'result'); t.CreateOutput('rgb', Sdf.ValueTypeNames.Float3)
        if i == 0: sh.CreateInput('diffuseColor', Sdf.ValueTypeNames.Color3f).ConnectToSource(t.ConnectableAPI(), 'rgb')
    UsdShade.MaterialBindingAPI.Apply(m.GetPrim()).Bind(mat)
    if outside:
        s.OverridePrim('/Chair/Far').GetReferences().AddReference('\\\\server\\share\\other.usdc', '/X')
        s.OverridePrim('/Chair/Web').GetPayloads().AddPayload('https://example.com/part.usdc', '/X')
        s.GetRootLayer().subLayerPaths.append('/home/somebody/base.usda')
    s.GetRootLayer().Save()
OUT = ['C:/Users/somebody/secret.png', 'D:\\Pictures\\private.jpg', '../../../up/there.png', '/etc/passwd.png', 'file:///C:/x/y.png']
stage('outside.usdc', OUT); stage('plain.usdc', None)
w = Sdf.ZipFileWriter.CreateNew('outside.usdz'); w.AddFile('outside.usdc'); w.AddFile('wood.png'); w.Save()
print({f: os.path.getsize(f) for f in os.listdir('.')})
