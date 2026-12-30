"""Обводит вырезанные слои логотипа (img/build-*-2x.webp) и сохраняет контуры для 3D-сцены.
Запуск: python3 _build/contours.py   (нужны pillow, numpy, opencv-python-headless)
Контур нужен, чтобы слой был настоящей формой, а не прямоугольником с прозрачностью:
тогда правильно работают глубина резкости и перекрытие карточками."""
import json, os
import cv2
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LAYERS = {"plate": (926, 8), "frame": (402, 88), "front": (155, 229)}  # места в кадре 1672 × 941
out = {}
for name, (x, y) in LAYERS.items():
    a = np.asarray(Image.open(os.path.join(ROOT, "img", f"build-{name}-2x.webp")).getchannel("A"))
    h, w = a.shape
    k = 2  # ещё вдвое крупнее — контур точнее пикселя
    big = cv2.GaussianBlur(cv2.resize(np.pad(a, 4), None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC), (0, 0), 1.6)
    mask = cv2.erode((big > 150).astype(np.uint8), np.ones((3, 3), np.uint8), iterations=2)
    cont, hier = cv2.findContours(mask, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    shapes = {}
    for i, c in enumerate(cont):
        if cv2.contourArea(c) < 260: continue
        p = cv2.approxPolyDP(c, 1.7, True)[:, 0, :].astype(float)
        p = ((p / k - 4) / 2).round(1)  # обратно в пиксели исходного фото
        if len(p) < 3: continue
        parent = hier[0][i][3]
        if parent < 0: shapes.setdefault(i, {})["o"] = p.ravel().tolist()
        else: shapes.setdefault(parent, {}).setdefault("h", []).append(p.ravel().tolist())
    good = [s for s in shapes.values() if "o" in s]
    out[name] = {"x": x, "y": y, "w": w / 2, "h": h / 2, "s": good}
    print(name, "фигур:", len(good), "точек:", sum(len(s["o"]) + sum(map(len, s.get("h", []))) for s in good) // 2)
path = os.path.join(ROOT, "_build/scene3d/src/logo-contours.json")
with open(path, "w") as f: json.dump(out, f, separators=(",", ":"))
print(os.path.getsize(path) // 1024, "КБ")
