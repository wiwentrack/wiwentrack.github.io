"""Сжимает снятые картинки: работы-примеры, кейсы и миниатюры каталога → img/*.webp.
Запуск: python3 _build/works/pack.py ПАПКА_С_PNG [ПАПКА_С_КАДРАМИ_РОЛИКА]   (нужен pillow)"""
import os, sys
from PIL import Image

IMG = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), "img")
SIZES = {"banner-wide": 1200, "banner-square": 900, "banner-tall": 720, "card-1": 960, "card-2": 600, "card-3": 600}
FPS, SHOTS, POSTER = 24, (0.9, 2.45, 5.6), 3.9  # секунды: кадры раскадровки и заставка


def save(im, name, width, q=84):
    im = im.convert("RGB").resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    path = os.path.join(IMG, f"{name}.webp")
    im.save(path, quality=q, method=6)
    print(os.path.basename(path), im.size, os.path.getsize(path) // 1024, "КБ")


for name, width in SIZES.items():
    save(Image.open(os.path.join(sys.argv[1], f"work-{name}.png")), f"work-{name}", width)
for n in range(1, 7):
    save(Image.open(os.path.join(sys.argv[1], f"case-{n}.png")), f"case-{n}", 1200, 80)
save(Image.open(os.path.join(sys.argv[1], "tiles.png")), "tiles", 960, 82)
if len(sys.argv) > 2:
    frame = lambda t: Image.open(os.path.join(sys.argv[2], f"v{round(t * FPS):04d}.png"))
    for n, t in enumerate(SHOTS, 1):
        save(frame(t), f"work-shot-{n}", 270)
    save(frame(POSTER), "work-video-poster", 720)
