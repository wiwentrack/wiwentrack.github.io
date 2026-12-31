"""Готовые картинки сайта из рендеров:  python export.py ПАПКА_С_РЕНДЕРАМИ
room-*, scene-* (комната пустая и с предметами), ex-* (предметы без фона), env (отражения), shadows, картинки для 3D."""
import os, sys
import numpy as np
from PIL import Image
SRC, HERE = sys.argv[1], os.path.dirname(os.path.abspath(__file__)); IMG = os.path.join(HERE, "../../img"); os.makedirs(IMG + "/3d", exist_ok=True)
def save(im, name, q=80, **k): p = os.path.join(IMG, name); im.save(p, "WEBP", quality=q, method=6, **k); print(name, im.size, os.path.getsize(p) // 1024, "КБ")
def load(n): p = os.path.join(SRC, n); return Image.open(p) if os.path.exists(p) else None
for kind in ("room", "scene"):
    for cam, sizes in (("wide", (1440, 2560)), ("tall", (800, 1200))):
        im = load(f"{kind}-{cam}.png")
        if im:
            im = im.convert("RGB")
            for w in sizes: save(im.resize((w, round(w * im.height / im.width)), Image.LANCZOS), f"{kind}-{cam}-{w}.webp", 78 if w < 2000 else 72)
for k in ("logo", "site", "cards", "avatar", "montage"):
    im = load(f"ex-{k}.png")
    if im: save(im.resize((640, 640), Image.LANCZOS), f"ex-{k}.webp", 82)
im = load("lost.png")
if im:
    for w in (900, 1920): save(im.convert("RGB").resize((w, round(w * im.height / im.width)), Image.LANCZOS), f"lost-{w}.webp", 76)
im = load("env.png")
if im: save(Image.fromarray(np.roll(np.asarray(im.convert("RGB")), -im.width // 4, 1)).resize((1024, 512)), "3d/env.webp", 88)
im = load("shadows.png")
if im: save(im.convert("RGB").resize((im.width // 2, im.height // 2), Image.LANCZOS), "3d/shadows.webp", 80)
tex = lambda n: Image.open(os.path.join(HERE, "tex", n)).convert("RGB")
for n, f, size in (("livery", "livery.png", (1024, 512)), ("slate", "slate.png", (1024, 632)), ("stripes", "stripes.png", (1024, 86)), ("stripes2", "stripes2.png", (1024, 86)), ("engrave", "engrave.png", (512, 285)),
                   ("card1", "work-card-1.webp", (576, 768)), ("card2", "work-card-2.webp", (576, 768)), ("card3", "work-card-3.webp", (576, 768)), ("screen", "screen.png", (1024, 583)), ("phone", "phone.png", (316, 690))):
    if os.path.exists(os.path.join(HERE, "tex", f)): save(tex(f).resize(size, Image.LANCZOS), f"3d/{n}.webp", 82)
# аватарка для блока «сообщение» и асфальт для фона
im = load("ex-avatar.png")
if im: a = Image.new("RGBA", (640, 640), "#1a1a1d"); c = im.crop((230, 150, 1050, 970)).resize((640, 640), Image.LANCZOS); a.alpha_composite(c); save(a.convert("RGB").resize((96, 96), Image.LANCZOS), "ava.webp", 86)
rng = np.random.default_rng(7); from scipy import ndimage as nd
n = nd.gaussian_filter(rng.normal(size=(640, 640)), .8, mode="wrap"); n = n / n.std(); m = nd.gaussian_filter(rng.normal(size=(640, 640)), 26, mode="wrap"); m = m / m.std()
v = np.clip(21 + n * 3.1 + m * 1.2 + (rng.random((640, 640)) > .9992) * 26, 0, 255); save(Image.fromarray(np.stack([v, v, v + 2], -1).astype("uint8")), "asphalt.webp", 62)
m = sum(nd.gaussian_filter(rng.normal(size=(720, 720)), s, mode="wrap") * s * k for s, k in ((3, .5), (14, 1), (48, 1.3))); m = m / m.std()  # светлый бетон: разводы без швов на стыке
v = np.clip(217 + m * 2.4 + nd.gaussian_filter(rng.normal(size=(720, 720)), .7, mode="wrap") * 3, 0, 255); save(Image.fromarray(np.stack([v + 1, v, v - 2], -1).clip(0, 255).astype("uint8")), "concrete.webp", 84)
