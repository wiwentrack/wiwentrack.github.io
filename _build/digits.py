"""Контуры цифр 4 и 0 из шрифта заголовков для 3D-сцены страницы 404.
Нужны fonttools и brotli. Запуск из корня: python3 _build/digits.py → _build/scene3d/src/digits.json"""
import json, os
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
font = TTFont(os.path.join(ROOT, "fonts/oranienbaum-latin-400-normal.woff2"))
glyphs, cmap, upm = font.getGlyphSet(), font.getBestCmap(), font["head"].unitsPerEm
out = {"asc": font["hhea"].ascent / upm, "desc": -font["hhea"].descent / upm, "glyphs": {}}
for ch in "40":
    pen = DecomposingRecordingPen(glyphs); glyphs[cmap[ord(ch)]].draw(pen)
    path = []
    for op, pts in pen.value:
        if op == "qCurveTo":  # несколько опорных точек подряд: между ними подразумеваются средние
            off, end = pts[:-1], pts[-1]
            for i, p in enumerate(off):
                q = end if i == len(off) - 1 else ((p[0] + off[i + 1][0]) / 2, (p[1] + off[i + 1][1]) / 2)
                path.append(["Q", *p, *q])
        elif op == "curveTo": path.append(["C", *[v for p in pts for v in p]])
        elif op in ("moveTo", "lineTo"): path.append([op[0].upper(), *pts[0]])
    out["glyphs"][ch] = {"adv": round(glyphs[cmap[ord(ch)]].width / upm, 4), "path": [[c[0], *[round(v / upm, 4) for v in c[1:]]] for c in path]}
with open(os.path.join(ROOT, "_build/scene3d/src/digits.json"), "w") as f: json.dump(out, f, separators=(",", ":"))
print({k: (g["adv"], len(g["path"])) for k, g in out["glyphs"].items()}, out["asc"], out["desc"])
