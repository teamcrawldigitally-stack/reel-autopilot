#!/usr/bin/env python3
"""Anton has no rupee sign. This adds one, drawn to match Anton's weight, and saves the font as "AntonRupee"
(Anton is SIL OFL; the changed copy gets its own name).  python3 scripts/make_rupee_font.py"""
import os
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = os.path.join(ROOT, "public/fonts/Anton.woff2")
dst = os.path.join(ROOT, "public/fonts/AntonRupee.woff2")
f = TTFont(src)
glyf = f["glyf"]
CAP = 1760

tt = TTGlyphPen(None)
p = Cu2QuPen(tt, max_err=1.0, reverse_direction=False)

# bowl: a "D" with no left stem (clockwise)
p.moveTo((52, CAP))
p.lineTo((470, CAP))
p.curveTo((742, CAP), (858, 1590), (858, 1262))
p.curveTo((858, 930), (742, 742), (470, 742))
p.lineTo((52, 742))
p.lineTo((52, 962))
p.lineTo((398, 962))
p.curveTo((486, 962), (512, 1060), (512, 1262))
p.curveTo((512, 1450), (486, 1538), (398, 1538))
p.lineTo((52, 1538))
p.closePath()
# top bar runs past the bowl
p.moveTo((52, CAP)); p.lineTo((950, CAP)); p.lineTo((950, 1538)); p.lineTo((52, 1538)); p.closePath()
# second bar
p.moveTo((52, 1352)); p.lineTo((950, 1352)); p.lineTo((950, 1146)); p.lineTo((52, 1146)); p.closePath()
# leg
p.moveTo((52, 742)); p.lineTo((470, 742)); p.lineTo((900, 0)); p.lineTo((492, 0)); p.lineTo((52, 760)); p.closePath()

name = "uni20B9"
g = tt.glyph()
glyf[name] = g
if name not in f.getGlyphOrder():
    f.setGlyphOrder(f.getGlyphOrder() + [name])
g.recalcBounds(glyf)
f["hmtx"][name] = (1000, g.xMin)
for t in f["cmap"].tables:
    if t.isUnicode():
        t.cmap[0x20B9] = name
f["maxp"].numGlyphs = len(f.getGlyphOrder())
for rec in f["name"].names:
    if rec.nameID in (1, 3, 4, 6, 16):
        rec.string = "AntonRupee" if rec.nameID != 3 else "AntonRupee-1"
if "GSUB" in f or "GPOS" in f or "GDEF" in f:
    pass  # layout tables do not reference the new glyph
f.flavor = "woff2"
f.save(dst)
print("wrote", dst, len(f.getGlyphOrder()), "glyphs")
