"""QR-коды: чат для переговоров → img/qr-telegram.svg, бот → img/qr-bot.svg
Нужен пакет segno (pip install segno). Запуск: python3 _build/qr.py"""
import os, sys, segno
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content import TG_DM, TG_USER, BOT_URL, BOT_USER
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def draw(url, name, title):
    qr = segno.make(url, error="h")           # высокий уровень коррекции — значок в центре не мешает
    n = qr.symbol_size(scale=1, border=2)[0]  # размер в модулях вместе с полями
    path = []
    for y, row in enumerate(qr.matrix_iter(scale=1, border=2)):
        x = 0
        while x < n:
            if row[x]:
                start = x
                while x < n and row[x]: x += 1
                path.append(f"M{start} {y}h{x - start}v1h-{x - start}z")
            else:
                x += 1
    c = n / 2; b = n * 0.2  # значок Telegram в центре: 20 % ширины
    tg = ("M21.9 4.3 18.6 20c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.2-8.3c.4-.4-.1-.6-.6-.2"
          "L6 13.6l-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6L20.5 3c.9-.3 1.7.2 1.4 1.3z")
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n} {n}" shape-rendering="crispEdges" role="img" aria-labelledby="t"><title id="t">{title}</title>
<rect width="{n}" height="{n}" fill="#fff"/>
<path fill="#0e0d0d" d="{''.join(path)}"/>
<g shape-rendering="geometricPrecision">
<rect x="{c - b / 2 - .6:.2f}" y="{c - b / 2 - .6:.2f}" width="{b + 1.2:.2f}" height="{b + 1.2:.2f}" rx="{(b + 1.2) / 2:.2f}" fill="#fff"/>
<circle cx="{c}" cy="{c}" r="{b / 2:.2f}" fill="#e3201b"/>
<g transform="translate({c - b * .3:.2f} {c - b * .29:.2f}) scale({b * .6 / 24:.4f})"><path fill="#fff" d="{tg}"/></g>
</g></svg>
'''
    open(os.path.join(ROOT, "img", name), "w", encoding="utf-8").write(svg)
    print("qr", url, "modules", n, "version", qr.version, "error", qr.error)

draw(TG_DM, "qr-telegram.svg", f"QR-код: чат Telegram @{TG_USER}")
draw(BOT_URL, "qr-bot.svg", f"QR-код: бот @{BOT_USER}")
