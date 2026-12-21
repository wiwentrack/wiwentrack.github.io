"""Анимированные SVG-картинки сайта Wiwentrack v2. Запуск: python3 _build/svgs.py"""
import os, random
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, "img")
R = "#e10600"
F = "Arial Black, Arial, sans-serif"
FB = "Arial, Helvetica, sans-serif"

DEFS = f'''<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#121215"/><stop offset="1" stop-color="#050506"/></linearGradient>
<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="{R}" stop-opacity=".6"/><stop offset="1" stop-color="{R}" stop-opacity="0"/></radialGradient>
<linearGradient id="red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2a1a"/><stop offset="1" stop-color="#6e0300"/></linearGradient>
<linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#d6d6dc"/><stop offset=".5" stop-color="#85858e"/><stop offset=".62" stop-color="#f2f2f5"/><stop offset="1" stop-color="#a9a9b1"/></linearGradient>
<pattern id="kerb" width="48" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="{R}"/><rect x="24" width="24" height="12" fill="#f2f2f4"/>
  <animateTransform attributeName="patternTransform" type="translate" values="0 0;48 0" dur="1.2s" repeatCount="indefinite"/></pattern>
<pattern id="carbon" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#0d0d10"/><path d="M0 8L8 0" stroke="#ffffff08" stroke-width="2"/></pattern>
<pattern id="check" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#f2f2f4"/><rect width="10" height="10" fill="#111"/><rect x="10" y="10" width="10" height="10" fill="#111"/></pattern>
</defs>'''

def speedlines(n=7, seed=1):
    random.seed(seed)
    out = ""
    for i in range(n):
        y = 40 + i * 48 + random.randint(-10, 10); w = random.randint(80, 220); d = random.uniform(1.2, 2.4); b = random.uniform(0, 2)
        c = R if i % 3 == 0 else "#ffffff"
        out += f'<rect x="-240" y="{y}" width="{w}" height="2" fill="{c}" opacity="{.5 if c == R else .14}"><animate attributeName="x" values="680;-240" dur="{d:.2f}s" begin="{b:.2f}s" repeatCount="indefinite"/></rect>'
    return out

def frame(title, body, label, seed=1):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" role="img" aria-labelledby="t"><title id="t">{title}</title>
{DEFS}
<rect width="640" height="400" fill="#171515"/>
{body}
<text x="32" y="44" fill="#ffffff8c" font-family="{FB}" font-size="13" font-weight="700" letter-spacing="1">{label}</text>
</svg>
'''
CURSOR = '<path d="M0 0 L0 26 L7 20 L12 31 L17 29 L12 18 L21 18 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>'

# 1. Баннер в ленте + клик
banner = f'''
<g transform="translate(150 74)">
  <rect width="340" height="300" fill="url(#carbon)" stroke="#2a2a30"/>
  <circle cx="28" cy="28" r="13" fill="#2c2c33"/><rect x="50" y="20" width="110" height="8" fill="#ffffff44"/><rect x="50" y="34" width="60" height="6" fill="#ffffff22"/>
  <path d="M30 56 h294 l-14 190 h-294z" fill="url(#red)"/>
  <g stroke="#ffffff22" stroke-width="5">{"".join(f'<path d="M{40+i*40} 246 l60 -190"/>' for i in range(7))}</g>
  <text x="44" y="96" font-family="{F}" font-size="18" fill="#fff">СКИДКА</text>
  <text x="34" y="170" font-family="{F}" font-size="72" fill="url(#chrome)" transform="skewX(-10)">-30%<animate attributeName="opacity" values="1;.75;1" dur="1.4s" repeatCount="indefinite"/></text>
  <g><animateTransform attributeName="transform" type="scale" values="1;1;.94;1;1" keyTimes="0;.6;.68;.76;1" dur="4s" repeatCount="indefinite" additive="sum"/>
    <path d="M48 192 h130 l-10 36 h-130z" fill="#fff"/><text x="103" y="216" text-anchor="middle" font-family="{F}" font-size="15" fill="{R}">КУПИТЬ</text></g>
  <rect x="16" y="262" width="80" height="8" fill="#ffffff33"/><rect x="104" y="262" width="50" height="8" fill="#ffffff22"/>
  <g><animateTransform attributeName="transform" type="translate" values="300 300;112 212;112 212;300 300" keyTimes="0;.55;.8;1" dur="4s" repeatCount="indefinite"/>{CURSOR}</g>
  <circle cx="112" cy="212" r="6" fill="none" stroke="#fff" stroke-width="3" opacity="0"><animate attributeName="r" values="6;6;36;36" keyTimes="0;.62;.8;1" dur="4s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0;.9;0;0" keyTimes="0;.61;.63;.8;1" dur="4s" repeatCount="indefinite"/></circle>
</g>'''

# 2. Карточка товара со слайдами
def slide(i, content, dur=9):
    a, b = i / 3, (i + 1) / 3
    if i == 0: vals, kt = "1;1;0;0;1", f"0;{b-.03:.3f};{b:.3f};.97;1"
    else: vals, kt = "0;0;1;1;0;0", f"0;{a:.3f};{a+.03:.3f};{b-.03:.3f};{b:.3f};1"
    return f'<g opacity="{1 if i == 0 else 0}"><animate attributeName="opacity" values="{vals}" keyTimes="{kt}" dur="{dur}s" repeatCount="indefinite"/>{content}</g>'
bottle = lambda x, y: f'''<rect x="{x+16}" y="{y}" width="28" height="26" fill="url(#chrome)"/><rect x="{x}" y="{y+22}" width="60" height="140" rx="14" fill="url(#red)"/>
<rect x="{x+12}" y="{y+64}" width="36" height="40" fill="#fff"/><text x="{x+30}" y="{y+90}" text-anchor="middle" font-family="{F}" font-size="16" fill="{R}">W</text>'''
s1 = f'''<ellipse cx="110" cy="232" rx="70" ry="12" fill="{R}" opacity=".35"/>{bottle(80, 70)}
<g><animateTransform attributeName="transform" type="translate" values="-90 0;-90 0;0 0;0 0" keyTimes="0;.04;.1;1" dur="9s" repeatCount="indefinite"/>
<path d="M18 18 h66 l-8 26 h-66z" fill="{R}"/><text x="47" y="37" text-anchor="middle" font-family="{F}" font-size="12" fill="#fff">ХИТ</text></g>'''
s2 = "".join(f'''<g><path d="M22 {52+i*52} h22 l-6 22 h-22z" fill="{R}"/><path d="M24 {63+i*52} l5 5 l9 -10" stroke="#fff" stroke-width="3" fill="none"/>
<rect x="54" y="{54+i*52}" width="{120-i*20}" height="8" fill="#ffffffaa"/><rect x="54" y="{68+i*52}" width="{90-i*10}" height="6" fill="#ffffff44"/></g>''' for i in range(4))
s3 = f'''<rect x="40" y="50" width="140" height="170" fill="none" stroke="#ffffff55" stroke-dasharray="6 6"/>
<path d="M40 238 h140 M40 232 v12 M180 232 v12" stroke="#fff" stroke-width="2"/><text x="110" y="262" text-anchor="middle" font-family="{FB}" font-weight="700" font-size="13" fill="#fff">РАЗМЕРЫ</text>
<path d="M198 50 v170 M192 50 h12 M192 220 h12" stroke="#fff" stroke-width="2"/>'''
card = f'''
<g transform="translate(205 70)">
  <rect width="220" height="300" fill="url(#carbon)" stroke="#2c2c31"/><rect width="220" height="4" fill="{R}"/>
  {slide(0, s1)}{slide(1, s2)}{slide(2, s3)}
  {"".join(f'<rect x="{86+i*18}" y="280" width="12" height="6" fill="#ffffff44"/>' for i in range(3))}
  <rect y="280" width="12" height="6" fill="{R}"><animate attributeName="x" values="86;86;104;104;122;122;86" keyTimes="0;.31;.34;.64;.67;.97;1" dur="9s" repeatCount="indefinite"/></rect>
</g>
<g><animateTransform attributeName="transform" type="translate" values="452 150;452 140;452 150" dur="2s" repeatCount="indefinite"/>
<path d="M10 0 h120 l-10 44 h-120z" fill="{R}"/><text x="65" y="29" text-anchor="middle" font-family="{F}" font-size="16" fill="#fff">1 990 ₽</text></g>'''

# 3. Моушн: таймлайн и траектория
keys = "".join(f'<path d="M{x} {y} l7 7 l-7 7 l-7 -7z" fill="{R if j % 2 else "#fff"}"/>' for j, (x, y) in enumerate([(150, 316), (260, 316), (390, 316), (510, 316), (200, 346), (330, 346), (470, 346)]))
motion = f'''
<path id="mp" d="M110 230 C 200 90, 320 260, 420 130 S 540 120, 560 200" fill="none" stroke="#ffffff33" stroke-width="2" stroke-dasharray="6 7"/>
<g><animateMotion dur="4s" repeatCount="indefinite" rotate="auto"><mpath href="#mp"/></animateMotion>
<path d="M-26 -18 h44 l8 36 h-44z" fill="url(#red)"/><path d="M-60 -2 h28" stroke="#fff" stroke-width="3" opacity=".6"/><path d="M-74 8 h36" stroke="{R}" stroke-width="3" opacity=".7"/></g>
<rect x="90" y="298" width="480" height="70" fill="url(#carbon)" stroke="#2a2a2e"/>
<line x1="100" y1="331" x2="560" y2="331" stroke="#2a2a2e"/>{keys}
<line y1="294" y2="372" stroke="#fff" stroke-width="2"><animate attributeName="x1" values="100;560" dur="4s" repeatCount="indefinite"/><animate attributeName="x2" values="100;560" dur="4s" repeatCount="indefinite"/></line>
<path d="M-7 0 h14 l-7 9z" fill="#fff"><animateTransform attributeName="transform" type="translate" values="100 286;560 286" dur="4s" repeatCount="indefinite"/></path>'''

# 4. Видеообложка: товар оживает
cover = f'''
<g transform="translate(200 70)">
  <rect width="240" height="300" fill="url(#carbon)" stroke="#2c2c31"/><rect width="240" height="4" fill="{R}"/>
  <ellipse cx="120" cy="246" rx="70" ry="12" fill="{R}" opacity=".35"><animate attributeName="rx" values="70;52;70" dur="2s" repeatCount="indefinite"/></ellipse>
  <g><animateTransform attributeName="transform" type="translate" values="0 0;0 -18;0 0" dur="2s" repeatCount="indefinite"/>
    <g><animateTransform attributeName="transform" type="rotate" values="-6 120 160;6 120 160;-6 120 160" dur="4s" repeatCount="indefinite"/>{bottle(90, 74)}</g></g>
  <g font-family="{F}" font-size="13" fill="#fff">
    <g opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="3s" repeatCount="indefinite"/><path d="M16 20 h100 l-8 28 h-100z" fill="{R}"/><text x="62" y="39" text-anchor="middle">НОВИНКА</text></g>
    <g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.3;.45;.85;1" dur="3s" repeatCount="indefinite"/><path d="M146 60 h84 l-8 28 h-84z" fill="#fff"/><text x="184" y="79" text-anchor="middle" fill="{R}">-20%</text></g>
  </g>
</g>
<g transform="translate(486 300)"><path d="M-26 -30 h60 l-8 60 h-60z" fill="#111" stroke="{R}" stroke-width="3"/>
<g><animateTransform attributeName="transform" type="rotate" values="0;360" dur="2s" repeatCount="indefinite"/><path d="M-11 -6 a13 13 0 1 1 0 12" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M-15 -12 l4 7 l7 -3" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></g></g>'''

# 5. GIF / HTML5: смена кадров
def gframe(i, txt, sub):
    return slide(i, f'<text x="44" y="78" font-family="{F}" font-size="34" fill="#fff">{txt}</text><text x="46" y="108" font-family="{FB}" font-weight="700" font-size="16" fill="#ffffffcc">{sub}</text>', dur=6)
gif = f'''
<g transform="translate(60 120)">
  <path d="M20 0 h500 l-20 150 h-500z" fill="url(#red)"/>
  <g stroke="#ffffff1f" stroke-width="6">{"".join(f'<path d="M{20+i*60} 150 l40 -150"/>' for i in range(9))}</g>
  {gframe(0, "НОВАЯ КОЛЛЕКЦИЯ", "уже в магазине")}{gframe(1, "ДО −40%", "на хиты сезона")}{gframe(2, "УСПЕЙ ЗАКАЗАТЬ", "предложение ограничено")}
  <path d="M398 52 h108 l-10 46 h-108z" fill="#fff"/><text x="447" y="82" text-anchor="middle" font-family="{F}" font-size="15" fill="{R}">КУПИТЬ</text>
</g>
<g font-family="{FB}" font-weight="700" font-size="13" fill="#a3a3a8"><text x="60" y="304">кадр</text>
{"".join(f'<rect x="{100+i*34}" y="292" width="26" height="14" fill="#2a2a2e"/>' for i in range(3))}
<rect y="292" width="26" height="14" fill="{R}"><animate attributeName="x" values="100;100;134;134;168;168;100" keyTimes="0;.32;.34;.65;.67;.98;1" dur="6s" repeatCount="indefinite"/></rect>
<text x="230" y="304">GIF · HTML5 · лёгкий вес</text></g>'''

# 6. Серия карточек в одном стиле
series = ""
for i in range(4):
    x = 62 + i * 134; b = i * 0.18
    series += f'''<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;{b:.2f};{b+.08:.2f};.94;1" dur="6s" repeatCount="indefinite"/>
<animateTransform attributeName="transform" type="translate" values="0 30;0 30;0 0;0 0" keyTimes="0;{b:.2f};{b+.08:.2f};1" dur="6s" repeatCount="indefinite"/>
<rect x="{x}" y="96" width="114" height="168" fill="url(#carbon)" stroke="#2c2c31"/>
<path d="M{x} 96 h114 v20 h-114z" fill="{R}"/><text x="{x+57}" y="110" text-anchor="middle" font-family="{F}" font-size="9" fill="#fff">WIWENTRACK</text>
<rect x="{x+37}" y="134" width="40" height="76" rx="10" fill="url(#red)" transform="rotate({(i-1.5)*6} {x+57} 172)"/>
<rect x="{x+12}" y="224" width="70" height="7" fill="#ffffff88"/><path d="M{x+14} 238 h52 l-4 14 h-52z" fill="{R}"/></g>'''
series += f'<text x="320" y="322" text-anchor="middle" font-family="{FB}" font-weight="700" font-size="15" fill="#a3a3a8">один шаблон — вся линейка товаров</text>'

CASES = [
    ("case-1.svg", "Рекламный баннер в ленте соцсети", banner, "БАННЕР · ТАРГЕТ"),
    ("case-2.svg", "Карточка товара для маркетплейса: слайды", card, "КАРТОЧКА ТОВАРА"),
    ("case-3.svg", "Анимация: ключевые кадры и траектория движения", motion, "МОУШН-ДИЗАЙН"),
    ("case-4.svg", "Видеообложка для карточки товара", cover, "ВИДЕООБЛОЖКА"),
    ("case-5.svg", "Анимированный баннер со сменой кадров", gif, "GIF / HTML5"),
    ("case-6.svg", "Серия карточек в едином стиле", series, "СЕРИЯ КАРТОЧЕК"),
]
for n, (f, t, b, l) in enumerate(CASES):
    open(os.path.join(D, f), "w", encoding="utf-8").write(frame(t, b, l, seed=n + 3))

# ---------- Спидометр «ответ до 2 часов» ----------
import math
cx, cy, r = 230, 236, 172
def pt(v, rad):
    th = math.radians(210 - 60 * v)
    return cx + rad * math.cos(th), cy - rad * math.sin(th)
ticks = ""
for k in range(17):
    v = k / 4; major = k % 4 == 0
    x1, y1 = pt(v, r - (26 if major else 14)); x2, y2 = pt(v, r)
    col = R if v <= 2 else "#ffffff66"
    ticks += f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{col}" stroke-width="{5 if major else 2.5}"/>'
    if major:
        lx, ly = pt(v, r - 48)
        ticks += f'<text x="{lx:.1f}" y="{ly+7:.1f}" text-anchor="middle" font-family="{F}" font-size="20" fill="{"#fff" if v <= 2 else "#8a8a92"}">{int(v)}</text>'
def arc(v0, v1, rad):
    x0, y0 = pt(v0, rad); x1, y1 = pt(v1, rad)
    large = 1 if (v1 - v0) * 60 > 180 else 0
    return f"M{x0:.1f} {y0:.1f} A{rad} {rad} 0 {large} 1 {x1:.1f} {y1:.1f}"
gauge = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 330" role="img" aria-labelledby="t"><title id="t">Спидометр: время ответа до 2 часов</title>
{DEFS}
<ellipse cx="230" cy="236" rx="210" ry="170" fill="url(#glow)" opacity=".7"><animate attributeName="opacity" values=".5;.85;.5" dur="3s" repeatCount="indefinite"/></ellipse>
<path d="{arc(0, 4, r + 14)}" fill="none" stroke="#1e1e24" stroke-width="16"/>
<path d="{arc(0, 2, r + 14)}" fill="none" stroke="{R}" stroke-width="16" stroke-dasharray="400" stroke-dashoffset="400"><animate attributeName="stroke-dashoffset" values="400;0;0;400" keyTimes="0;.3;.9;1" dur="5s" repeatCount="indefinite"/></path>
{ticks}
<text x="230" y="120" text-anchor="middle" font-family="{FB}" font-weight="700" font-size="13" fill="#8a8a92">ЧАСЫ</text>
<g transform="translate(230 236)">
  <g><animateTransform attributeName="transform" type="rotate" values="-120;14;-7;3;0;0;-120" keyTimes="0;.3;.38;.45;.52;.9;1" dur="5s" repeatCount="indefinite"/>
    <path d="M-7 0 L0 -150 L7 0 Z" fill="{R}"/><path d="M-2 0 L0 -150 L2 0 Z" fill="#fff" opacity=".8"/></g>
  <circle r="20" fill="url(#chrome)"/><circle r="9" fill="#111"/>
</g>
<text x="230" y="300" text-anchor="middle" font-family="{F}" font-size="30" fill="url(#chrome)">ДО 2 Ч</text>
<text x="230" y="322" text-anchor="middle" font-family="{FB}" font-weight="700" font-size="13" fill="#c9c9d0">время ответа на заявку</text>
</svg>
'''
# gauge.svg больше не используется

# ---------- Клетчатый флаг ----------
def wave(a):
    pts = []
    for i in range(0, 11):
        x = 40 + i * 16; pts.append((x, 20 + math.sin(i / 10 * math.pi * 2 + a) * 8))
    top = " ".join(f"L{x:.1f} {y:.1f}" for x, y in pts)
    bot = " ".join(f"L{x:.1f} {y+100:.1f}" for x, y in reversed(pts))
    return f"M{pts[0][0]} {pts[0][1]:.1f} {top} {bot} Z"
waves = ";".join(wave(a) for a in [0, 1.2, 2.4, 3.6, 4.8, 6.0, 0])
flag = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 170" role="img" aria-labelledby="t"><title id="t">Клетчатый флаг финиша</title>
{DEFS}
<ellipse cx="110" cy="80" rx="110" ry="80" fill="url(#glow)" opacity=".5"/>
<rect x="30" y="10" width="8" height="160" fill="url(#chrome)"/>
<path d="{wave(0)}" fill="url(#check)" stroke="#000" stroke-width="2"><animate attributeName="d" values="{waves}" dur="1.6s" repeatCount="indefinite"/></path>
</svg>
'''
# flag.svg больше не используется

# ---------- Переписка в Telegram ----------
def msg(x, y, w, h, fill, lines, a, b, color="#fff"):
    t = "".join(f'<text x="{x+16}" y="{y+26+i*20}" font-family="{FB}" font-weight="700" font-size="14" fill="{color}">{s}</text>' for i, s in enumerate(lines))
    return f'<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;{a};{b};.94;1" dur="10s" repeatCount="indefinite"/><path d="M{x+8} {y} h{w-8} l-8 {h} h-{w-8}z" fill="{fill}"/>{t}</g>'
chat = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 460" role="img" aria-labelledby="t"><title id="t">Анимация переписки в Telegram: быстрый ответ</title>
{DEFS}
<rect x="40" y="10" width="280" height="440" rx="34" fill="#0a0a0c" stroke="#2c2c31" stroke-width="3"/>
<rect x="135" y="22" width="90" height="14" rx="7" fill="#1a1a1d"/>
<g transform="translate(60 54)"><circle cx="18" cy="18" r="17" fill="{R}"/><text x="18" y="24" text-anchor="middle" font-family="{F}" font-size="15" fill="#fff">W</text>
<text x="46" y="16" font-family="{FB}" font-weight="700" font-size="14" fill="#fff">Wiwentrack</text><text x="46" y="32" font-family="{FB}" font-size="12" fill="#29d46a">в сети</text></g>
<line x1="56" y1="102" x2="304" y2="102" stroke="#222"/>
{msg(110, 120, 190, 64, "#26262c", ["Нужны карточки", "для Wildberries"], .05, .1)}
<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;.18;.2;.34;.36;1" dur="10s" repeatCount="indefinite"/>
<path d="M66 200 h64 l-6 30 h-64z" fill="{R}"/>{"".join(f'<circle cx="{80+i*14}" cy="215" r="4" fill="#fff"><animate attributeName="opacity" values=".3;1;.3" dur="1s" begin="{i*0.2}s" repeatCount="indefinite"/></circle>' for i in range(3))}</g>
{msg(62, 200, 210, 84, R, ["Здравствуйте! Сделаю.", "Пришлю срок и стоимость", "после короткого брифа"], .36, .4)}
{msg(130, 300, 170, 44, "#26262c", ["Отлично, жду"], .55, .6)}
<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.68;.72;.94;1" dur="10s" repeatCount="indefinite"/>
<path d="M86 370 h196 l-10 44 h-196z" fill="#111" stroke="{R}" stroke-width="2"/>
<circle cx="104" cy="392" r="10" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M104 386 v6 l4 3" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<text x="192" y="398" text-anchor="middle" font-family="{F}" font-size="14" fill="#fff">ОТВЕТ ЗА 2 ЧАСА</text></g>
</svg>
'''
open(os.path.join(D, "chat.svg"), "w", encoding="utf-8").write(chat)
print("svgs built")
