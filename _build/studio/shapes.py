"""Логотип Wiwentrack в виде чистых контуров: из плоской картинки logo-flat.png (1173 × 652) → shapes.json.
python shapes.py"""
import json, os
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from skimage import measure
HERE = os.path.dirname(os.path.abspath(__file__)); K = 3
e = np.asarray(Image.open(os.path.join(HERE, "logo-flat.png")).convert("RGBA")).astype(float)
H, W = e.shape[:2]; a = e[..., 3] / 255; rgb = e[..., :3]; mx = rgb.max(2); mn = rgb.min(2); sat = (mx - mn) / (mx + 1)
silver = (a > .5) & (sat < .28) & (mx > 78); red = (a > .5) & (sat > .5) & (mx > 95)

def spline(p, n=24):
    p = [np.array(q, float) for q in p]; r = []
    for i in range(len(p) - 1):
        A, B, C, D = p[max(i - 1, 0)], p[i], p[i + 1], p[min(i + 2, len(p) - 1)]
        r += [(.5 * (2 * B + (C - A) * t + (2 * A - 5 * B + 4 * C - D) * t * t + (3 * B - A - 3 * C + D) * t ** 3)).tolist() for t in np.arange(n) / n]
    return r + [p[-1].tolist()]

# буква W и большая дуга — по точкам, чтобы грани были идеально ровными
slash = [(246, 64), (396, 90), (460, 230), (384, 342)]
wtop = [(418, 326), (573, 111), (668, 266), (747, 128), (904, 104), (797, 260), (694, 288), (640, 342), (578, 236), (520, 306)]
wl = [(330, 443), (415, 330), (519, 309), (464, 406)]
wr = [(692, 291), (793, 264), (690, 424), (642, 346)]
arcs = [spline([(520, 62), (650, 38), (830, 29), (930, 44), (1012, 80), (1070, 132), (1096, 195), (1091, 245), (1060, 305), (948, 440)]) + spline([(846, 438), (1006, 298), (1043, 238), (1050, 184), (1030, 132), (978, 92), (900, 62), (800, 47), (660, 50), (520, 62)]),
        spline([(918, 128), (934, 160), (920, 208), (880, 250), (826, 276)], 10) + spline([(806, 256), (858, 230), (898, 194), (912, 160), (918, 128)], 10)]
tail = [(75, 450), (190, 415), (300, 385), (356, 368), (345, 392), (235, 425), (190, 446)]
top = [(168, 16), (238, 40), (418, 72), (472, 184), (462, 192), (406, 84), (236, 60), (190, 36)]

def polys(mask, tol=.55, area=60):
    """контуры маски с субпиксельной точностью: внешние и отверстия"""
    m = nd.gaussian_filter(nd.zoom(mask.astype(float), K, order=1), K * .62); m = np.pad(m, 4); out = []
    for c in measure.find_contours(m, .5):
        c = (c - 4) / K; q = measure.approximate_polygon(c, tol)[:-1]
        if len(q) < 3: continue
        x, y = q[:, 1], q[:, 0]; s = .5 * np.sum(x * np.roll(y, -1) - np.roll(x, -1) * y)
        if abs(s) > area: out.append(np.stack([x, y], 1).round(2).tolist())
    return out
def keep(m, n):
    l, k = nd.label(m); s = nd.sum(m, l, range(1, k + 1)); return np.isin(l, 1 + np.flatnonzero(s > n))

yy, xx = np.mgrid[:H, :W]
word = keep(silver & (yy > 455) & (yy < 612) & (yy > 452 + (xx < 330) * 0), 260)
word &= ~((yy < 466) & (xx > 380) & (xx < 1050))
dash = keep(silver & (xx > 640) & (yy < 440) & (yy > 60), 200)
img = Image.new("L", (W, H)); d = ImageDraw.Draw(img)
for p in (slash, wtop, wl, wr): d.polygon([tuple(q) for q in p], fill=255)
big = nd.binary_dilation(np.asarray(img) > 0, iterations=6); dash = keep(dash & ~big, 120)
shapes = {"word": polys(word), "dash": polys(dash, .8), "w": [slash, wtop], "wred": [wl, wr], "arc": arcs + [tail, top]}
# подложка: всё вместе, раздутое и сглаженное
img = Image.new("L", (W + 120, H + 120)); d = ImageDraw.Draw(img)
for k, v in shapes.items():
    for p in v: d.polygon([(x + 60, y + 60) for x, y in p], fill=255)
u = np.asarray(img) > 0; dist = nd.distance_transform_edt(~u)
def plate(r, close):
    m = dist < r + close; m = nd.distance_transform_edt(m) > close; m = nd.gaussian_filter(m.astype(float), 2.2) > .5; m = nd.binary_fill_holes(m)
    return [[[x - 60, y - 60] for x, y in p] for p in polys(m, .5, 400)]
shapes["black"] = plate(13, 26); shapes["back"] = plate(22, 30)
json.dump(shapes, open(os.path.join(HERE, "shapes.json"), "w")); print({k: (len(v), sum(map(len, v))) for k, v in shapes.items()})
if os.environ.get("SHOW"):
    c = Image.new("RGB", (W + 120, H + 120), "#555"); d = ImageDraw.Draw(c)
    for k, col in (("back", "#a00"), ("black", "#111"), ("arc", "#e11"), ("dash", "#ddd"), ("word", "#eee"), ("w", "#fff"), ("wred", "#f33")):
        for p in shapes[k]: d.polygon([(x + 60, y + 60) for x, y in p], fill=col if not (k == "word" and measure.points_in_poly([[0, 0]], p)[0]) else "#111", outline="#0af")
    c.save(os.environ["SHOW"])
