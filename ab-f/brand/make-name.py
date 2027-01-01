#!/usr/bin/env python3
"""Open World: draws the name.

The two words are Old Standard's own letters, set in two lines, with one change: the stem of the p has no foot and the
last stroke of the W has no head. They are one stroke, which comes down out of the p, bends, and runs to the point of
the W. This script draws that and writes

    fonts/openworld-name.woff2     a font with two pictures in it: "Open" gives the whole name, "World" gives an empty
                                   space of the same width (so the page keeps two words, and where the font does not
                                   arrive the plain letters of Old Standard stand there instead)
    brand/wordmark-chalk.svg       the name as an outline, for a dark ground
    brand/wordmark-umber.svg       the same for a light ground

It is run by hand, only when the drawing changes:  pip install fonttools brotli && python3 brand/make-name.py
"""
import os
from fontTools.ttLib import TTFont
from fontTools.fontBuilder import FontBuilder
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.boundsPen import BoundsPen

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
src = TTFont(os.path.join(ROOT, 'fonts', 'oldstandard-latin.woff2')); glyphs = src.getGlyphSet(); cmap = src.getBestCmap()
wide = lambda c: glyphs[cmap[ord(c)]].width

# ---- the measures, in thousandths of the size of the letters
TRACK = -22      # between letters
LEAD = 920       # from the first line down to the second
P_RIGHT = 22     # the p stands this much further from the O than in plain type, as far as the e stands from the p
W_LEFT = -50     # the second line begins this much further left: its serif hangs, and the arm of the W comes under the p
O_LEFT = -16     # the o moves up to the W, which has lost its right serif
BEND = 110       # how long the stroke takes to turn from upright to slanting
EDGE = 12        # everything moves right by this, so that the serif of the W stands exactly on the left edge of the text

def name(pen):
    """The whole name; the first line stands on 0, the second on -LEAD."""
    def put(c, x, y): glyphs[cmap[ord(c)]].draw(TransformPen(pen, (1, 0, 0, 1, x + EDGE, y)))
    px = wide('O') + TRACK + P_RIGHT; wx = W_LEFT
    put('O', 0, 0); x = px + wide('p') + TRACK
    for c in 'en': put(c, x, 0); x += wide(c) + TRACK
    # the edges of the p's stem, and where they meet the edges of the W's last stroke (all in the W's own measure)
    left, right = px + 102 - wx, px + 174 - wx
    kl, kr = (862 - 738) / (558 - 164), (920 - 721) / (607 + 18)
    yl, yr = 164 + (left - 738) / kl, -18 + (right - 721) / kr
    W = lambda x, y: (x + wx + EDGE, y - LEAD)
    p = lambda x, y: (x + px + EDGE, y)
    # the p from the top of its stem, round its bowl, down the stem, along the arm of the W, round the W, and back up
    pen.moveTo(p(102, 410)); pen.qCurveTo(p(102, 422), p(97, 427)); pen.qCurveTo(p(92, 432), p(80, 432))
    for q in ((28, 432), (28, 456), (174, 456), (174, 382), (178, 381)): pen.lineTo(p(*q))
    for a, b in (((197, 421), (226.5, 444.5)), ((256, 468), (294, 468)), ((341, 468), (381.5, 436.5)), ((422, 405), (446, 350)), ((470, 295), (470, 228)),
                 ((470, 161), (446, 106)), ((422, 51), (381.5, 19.5)), ((341, -12), (294, -12)), ((255, -12), (224, 13.5)), ((193, 39), (178, 75))): pen.qCurveTo(p(*a), p(*b))
    pen.lineTo(p(174, 74)); pen.lineTo(W(right, yr + BEND)); pen.qCurveTo(W(right, yr), W(right - kr * BEND, yr - BEND))
    for q in ((721, -18), (696, -18), (532, 538), (374, -18), (349, -18), (159, 636)): pen.lineTo(W(*q))
    pen.qCurveTo(W(150, 661), W(136, 670.5)); pen.qCurveTo(W(122, 680), W(100, 680))
    for q in ((38, 680), (38, 712), (334, 712), (334, 680), (286, 680)): pen.lineTo(W(*q))
    pen.qCurveTo(W(272, 680), W(262, 672.5)); pen.qCurveTo(W(252, 665), W(252, 655)); pen.qCurveTo(W(252, 647), W(256, 633))
    for q in ((389, 173), (510, 611), (500, 643)): pen.lineTo(W(*q))
    pen.qCurveTo(W(493, 663), W(472, 671.5)); pen.qCurveTo(W(451, 680), W(429, 680))
    for q in ((400, 680), (400, 712), (696, 712), (696, 680), (657, 680)): pen.lineTo(W(*q))
    pen.qCurveTo(W(606, 680), W(606, 628)); pen.qCurveTo(W(606, 614), W(612, 597)); pen.lineTo(W(738, 164))
    pen.lineTo(W(left - kl * BEND, yl - BEND)); pen.qCurveTo(W(left, yl), W(left, yl + BEND)); pen.closePath()
    # the inside of the p
    pen.moveTo(p(382, 228))
    for a, b in (((382, 330), (357, 385)), ((332, 440), (283, 440)), ((253, 440), (228, 418)), ((203, 396), (188.5, 357.5)), ((174, 319), (174, 274))): pen.qCurveTo(p(*a), p(*b))
    pen.lineTo(p(174, 182))
    for a, b in (((174, 137), (188.5, 98.5)), ((203, 60), (228, 38)), ((253, 16), (283, 16)), ((332, 16), (357, 71)), ((382, 126), (382, 228))): pen.qCurveTo(p(*a), p(*b))
    pen.closePath()
    x = wx + 962 + O_LEFT        # 962: where plain type sets the o after the W, its kerning included
    for c in 'orld': put(c, x, -LEAD); x += wide(c) + TRACK

box = BoundsPen(None); name(box); x0, y0, x1, y1 = box.bounds
assert abs(x0) < 0.6, x0          # the serif of the W on the left edge

# ---- the font
tt = TTGlyphPen(None); name(tt); drawn = tt.glyph(dropImpliedOnCurves=False)
empty = TTGlyphPen(None).glyph(); width = round(x1) - TRACK      # the page tracks the name as it tracks its letters; this gives that back
order = ['.notdef', 'space'] + sorted(set('OpenWorld')) + ['name', 'hold']
fb = FontBuilder(1000, isTTF=True); fb.setupGlyphOrder(order)
fb.setupCharacterMap({32: 'space', **{ord(c): c for c in set('OpenWorld')}})
parts = {g: empty for g in order}; parts['name'] = drawn
metrics = {g: (250, 0) for g in order}
for c in set('OpenWorld'):       # a letter by itself is Old Standard's own, so that no other word can come out empty
    q = TTGlyphPen(None); glyphs[cmap[ord(c)]].draw(q); parts[c] = q.glyph(); b = BoundsPen(glyphs); glyphs[cmap[ord(c)]].draw(b); metrics[c] = (wide(c), round(b.bounds[0]))
metrics['name'] = (width, 0); metrics['hold'] = (width, 0)
fb.setupGlyf(parts); fb.setupHorizontalMetrics(metrics)
h = src['hhea']; o = src['OS/2']
fb.setupHorizontalHeader(ascent=h.ascent, descent=h.descent, lineGap=h.lineGap)
fb.setupNameTable({'familyName': 'Open World Name', 'styleName': 'Regular', 'uniqueFontIdentifier': 'OpenWorldName-2', 'fullName': 'Open World Name', 'psName': 'OpenWorldName-Regular', 'version': 'Version 2.0',
                   'copyright': 'The name of Open World, drawn from the letters of Old Standard, Copyright 2011 The Old Standard Project Authors (amkryukov@gmail.com).',
                   'licenseDescription': 'This Font Software is licensed under the SIL Open Font License, Version 1.1.', 'licenseInfoURL': 'http://scripts.sil.org/OFL'})
fb.setupOS2(sTypoAscender=o.sTypoAscender, sTypoDescender=o.sTypoDescender, sTypoLineGap=o.sTypoLineGap, usWinAscent=o.usWinAscent, usWinDescent=max(o.usWinDescent, round(-y0)), sxHeight=456, sCapHeight=712, fsSelection=o.fsSelection)
fb.setupPost(); fb.setupMaxp()
# ccmp, not liga: a browser leaves ordinary ligatures out wherever letters are tracked, and this one must always come
addOpenTypeFeaturesFromString(fb.font, 'languagesystem DFLT dflt; languagesystem latn dflt; feature ccmp { sub O p e n by name; sub W o r l d by hold; } ccmp;')
fb.font.flavor = 'woff2'; out = os.path.join(ROOT, 'fonts', 'openworld-name.woff2'); fb.save(out)

# ---- the drawings
sv = SVGPathPen(None, ntos=lambda v: ('%.1f' % v).rstrip('0').rstrip('.')); name(TransformPen(sv, (1, 0, 0, -1, 32, y1 + 32)))
for f, fill in (('wordmark-chalk', '#f4efe6'), ('wordmark-umber', '#33271b')):
    open(os.path.join(HERE, f + '.svg'), 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {round(x1) + 64} {round(y1 - y0) + 64}" role="img" aria-label="Open World"><title>Open World</title><path fill="{fill}" d="{sv.getCommands()}"/></svg>\n')
print('width', width, 'top', y1, 'bottom', y0, 'font', os.path.getsize(out), 'bytes')
