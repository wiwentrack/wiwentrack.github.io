"""Анимированная картинка с перепиской для блока заявки. Запуск: python3 _build/svgs.py"""
import os
from outline import outline  # надписи → контуры фирменного шрифта (нужен pip install fonttools brotli)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, "img")
R = "#e3201b"

def save(name, svg):
    out = outline(svg)
    with open(os.path.join(D, name), "w", encoding="utf-8") as f: f.write(out)

# ---------- Переписка в Telegram ----------
def msg(cls, side, y, w, lines, time):
    """Сообщение: side — 'out' (справа, заявка с сайта) или 'in' (слева, ответ)."""
    h, x = 34 + len(lines) * 21, 380 - 14 - w if side == "out" else 14
    fill, ink, soft = ("#221f26", "#fff", "#cfcad3") if side == "out" else ("#fff", "#221f26", "#5d5964")
    t = "".join(f'<text x="{x+16}" y="{y+27+i*21}" font-size="14.5" fill="{ink}"{" font-weight=\"700\"" if i == 0 else ""}>{s}</text>' for i, s in enumerate(lines))
    return f'<g class="{cls}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="16" fill="{fill}"/>{t}<text x="{x+w-14}" y="{y+h-10}" text-anchor="end" font-size="11.5" fill="{soft}">{time}</text></g>'
dots = "".join(f'<circle class="d d{i}" cx="{36+i*13}" cy="258" r="4" fill="#8f8a96"/>' for i in range(3))
chat = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 340" role="img" aria-labelledby="t" font-family="Manrope,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif"><title id="t">Переписка в Telegram: заявка с сайта и ответ</title>
<style>
.a, .b, .w {{ animation: 9s infinite both; }}
.a {{ animation-name: a; }} .b {{ animation-name: b; }} .w {{ animation-name: w; opacity: 0; }}
.d {{ animation: d 1s infinite; }} .d1 {{ animation-delay: .15s; }} .d2 {{ animation-delay: .3s; }}
@keyframes a {{ 0%, 3% {{ opacity: 0; transform: translateY(10px); }} 8%, 96% {{ opacity: 1; transform: none; }} 100% {{ opacity: 0; transform: none; }} }}
@keyframes b {{ 0%, 36% {{ opacity: 0; transform: translateY(10px); }} 41%, 96% {{ opacity: 1; transform: none; }} 100% {{ opacity: 0; transform: none; }} }}
@keyframes w {{ 0%, 16% {{ opacity: 0; }} 19%, 34% {{ opacity: 1; }} 36%, 100% {{ opacity: 0; }} }}
@keyframes d {{ 0%, 100% {{ opacity: .35; }} 50% {{ opacity: 1; }} }}
@media (prefers-reduced-motion: reduce) {{ .a, .b, .w, .d {{ animation: none; }} }}
</style>
<rect width="380" height="340" rx="16" fill="#ebe9ee"/>
<path d="M0 60V16A16 16 0 0 1 16 0h348a16 16 0 0 1 16 16v44z" fill="#fff"/>
<circle cx="34" cy="30" r="18" fill="{R}"/><text x="34" y="36" text-anchor="middle" font-weight="700" font-size="16" fill="#fff">W</text>
<text x="64" y="27" font-weight="700" font-size="15" fill="#221f26">Wiwentrack</text><text x="64" y="45" font-size="12.5" fill="#5d5964">дизайнер</text>
{msg("a", "out", 76, 262, ["Заявка с сайта Wiwentrack", "Имя: Анна", "Телефон: +7 900 000-00-00", "Нужно: карточка товара"], "12:04")}
<g class="w"><rect x="14" y="238" width="70" height="40" rx="16" fill="#fff"/>{dots}</g>
{msg("b", "in", 206, 282, ["Здравствуйте, Анна!", "Пришлите фото товара и примеры,", "которые нравятся. Срок и цену", "назову до старта."], "12:31")}
</svg>
'''
save("chat.svg", chat)
print("svgs built")
