"""Сборка страниц сайта Wiwentrack:  python3 _build/build.py
Тексты и цены лежат в content.py, здесь только разметка."""
import base64, datetime, hashlib, html, json, os, re, sys, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content import *

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TODAY = datetime.date.today().isoformat()

def svg(body, cls="", fill=False):
    look = 'fill="currentColor"' if fill else 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'
    return f'<svg{f" class={chr(34)}{cls}{chr(34)}" if cls else ""} viewBox="0 0 24 24" {look} aria-hidden="true">{body}</svg>'
I = {
  "tg": svg('<path d="M21.9 4.3 18.6 20c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.2-8.3c.4-.4-.1-.6-.6-.2L6 13.6l-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6L20.5 3c.9-.3 1.7.2 1.4 1.3z"/>', fill=True),
  "yt": svg('<path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1z"/>', fill=True),
  "bot": svg('<rect x="3.5" y="8" width="17" height="11.5" rx="3"/><path d="M12 8V4.2M9 13v1.6M15 13v1.6"/><circle cx="12" cy="3.2" r="1"/>'),
  "chan": svg('<path d="M3 10v4h3l8 5V5L6 10zM18 8.5a5 5 0 0 1 0 7"/>'),
  "out": svg('<path d="M7 17 17 7M8 7h9v9"/>', "i-out"), "right": svg('<path d="M5 12h13M12 6l6 6-6 6"/>', "i-go"),
  "prev": svg('<path d="m14.5 5-7 7 7 7"/>'), "next": svg('<path d="m9.5 5 7 7-7 7"/>'), "up": svg('<path d="M12 20V5M6 11l6-6 6 6"/>'),
  "zoom": svg('<path d="M9 3H3v6M15 21h6v-6M3 3l7 7M21 21l-7-7"/>'), "spin": svg('<path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1M20.5 3v5h-5"/>'),
  "x": svg('<path d="M6 6l12 12M18 6 6 18"/>'), "play": svg('<path d="M7 4.5v15l12.5-7.5z"/>', "i-play", True), "pause": svg('<path d="M6 4.5h4.4v15H6zM13.6 4.5H18v15h-4.4z"/>', "i-pause", True),
}

def esc(s): return html.escape(str(s), quote=True)
def out(url, text, cls="", attrs=""):
    """Ссылка на другой сайт: всегда в новой вкладке и с rel="noopener"."""
    return f'<a{f" class={chr(34)}{cls}{chr(34)}" if cls else ""} href="{url}" target="_blank" rel="noopener"{" " + attrs if attrs else ""}>{text}</a>'
def asset(path):
    """Адрес файла с отпечатком содержимого: после обновления браузер не возьмёт старую версию из памяти."""
    p = os.path.join(ROOT, path)
    if not os.path.exists(p): print("  нет файла:", path); return path
    return f"{path}?v={hashlib.sha256(open(p, 'rb').read()).hexdigest()[:8]}"
def btn(text, href="index.html#order", cls="btn", attrs=""): return f'<a class="{cls}" href="{href}"{" " + attrs if attrs else ""}><span>{text}</span></a>'
def chat(text, cls="btn btn--line", msg=""): return out(TG_DM + (f"?text={urllib.parse.quote(msg)}" if msg else ""), f'<span>{text}</span>', cls)

NAV = [("index.html#price", "Прайс", "price"), ("cases.html", "Работы", "cases"), ("reviews.html", "Отзывы", "reviews"), ("contacts.html", "Контакты", "contacts")]

# ------------------------------------------------------------------ безопасность и шапка документа
VT = "@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}"  # стоит прямо в странице: из файла браузер прочёл бы его слишком поздно
def csp(inline=()):
    """Скрипты, шрифты, картинки и модели — только с самого сайта. Встроенный код разрешён только по отпечатку (sha256)."""
    sha = lambda x: f" 'sha256-{base64.b64encode(hashlib.sha256(x.encode()).digest()).decode()}'"
    return ("default-src 'none'; script-src 'self'" + "".join(map(sha, inline)) + "; style-src 'self'" + sha(VT) + "; img-src 'self' data:; font-src 'self'; connect-src 'self'; media-src 'self'; "
            "object-src 'none'; frame-src 'none'; worker-src 'none'; manifest-src 'self'; base-uri 'self'; form-action 'self'; require-trusted-types-for 'script'; trusted-types ww; upgrade-insecure-requests")

ORG_ID = {"@id": SITE + "/#wiwentrack"}
def offer(s):
    o = {"@type": "Offer", "url": f"{SITE}/#price-{s['key']}", "itemOffered": {"@type": "Service", "name": s["name"], "description": s["row"]}}
    if s["from_"]: o.update(priceCurrency="RUB", priceSpecification={"@type": "PriceSpecification", "minPrice": s["from_"], "priceCurrency": "RUB"})
    return o
ORG = {"@context": "https://schema.org", "@type": "ProfessionalService", **ORG_ID, "name": "Wiwentrack", "alternateName": "Вивентрак",
       "description": "Моушен-дизайнер и вайбкодер: логотипы, сайты, карточки товаров, аватарки, монтаж и продюсирование", "url": SITE + "/", "logo": SITE + "/img/logo.jpg", "image": SITE + "/img/og-image.jpg",
       "priceRange": "от 200 ₽", "areaServed": "RU", "availableLanguage": "ru", "sameAs": [YT, TG_CH], "knowsAbout": ["Моушен-дизайн", "Вайбкодинг"] + [s["name"] for s in SERVICES],
       "contactPoint": {"@type": "ContactPoint", "contactType": "sales", "url": TG_DM, "availableLanguage": ["Russian"]}}
def ld_script(x): return f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>'
def url_of(p): return SITE + "/" + ("" if p == "index.html" else p)

def head(title, desc, path, *, body="", robots="index, follow", ld=(), crumbs=None, reviews=False, canonical=True, extra="", inline=(), preload=""):
    lds = [ORG, *ld]
    if crumbs: lds.append({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": url_of(h)} for i, (h, n) in enumerate(crumbs)]})
    scripts = f'<script src="{asset("js/main.js")}" defer></script>' + (f'\n<script src="{asset("js/reviews.js")}" defer></script>' if reviews else "")
    canon = f'<link rel="canonical" href="{url_of(path)}">\n' if canonical else ""
    return f'''<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="{csp(inline)}">
<meta name="referrer" content="strict-origin-when-cross-origin">
{extra}<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="{robots}">
{canon}<meta name="theme-color" content="#0b0b0d">
<link rel="icon" href="img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="img/favicon-64.png" sizes="64x64" type="image/png">
<link rel="apple-touch-icon" href="img/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Wiwentrack">
<meta property="og:locale" content="ru_RU">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url_of(path)}">
<meta property="og:image" content="{SITE}/img/og-image.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Логотип Wiwentrack в объёме на поворотном круге в гоночном боксе">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="{SITE}/img/og-image.jpg">
{preload}<link rel="preload" href="fonts/exo2-800i-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/golos-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<style>{VT}</style>
<link rel="stylesheet" href="{asset("css/site.css")}">
{scripts}
{chr(10).join(ld_script(x) for x in lds)}
</head>
<body{f' class="{body}"' if body else ""}>
<a class="skip" href="#main">Перейти к содержимому</a>
'''

def header(active):
    links = "".join(f'<a href="{h}"{" aria-current=" + chr(34) + "page" + chr(34) if k == active else ""}>{n}</a>' for h, n, k in NAV)
    return f'''<header class="header">
  <a class="brand" href="index.html" aria-label="Wiwentrack, на главную"><img src="{asset("img/mark.webp")}" alt="" width="336" height="187"></a>
  <nav class="nav" id="nav" aria-label="Основное меню">{links}<div class="nav__more">{chat("Написать в Telegram")}{clock()}</div></nav>
  {btn("Заказать", cls="btn btn--red header__cta", attrs='data-order')}
  <button class="burger" type="button" aria-label="Меню" aria-expanded="false" aria-controls="nav"><i></i><i></i></button>
</header>
'''
def crumbs_html(c):
    items = [f'<li><a href="{h}">{n}</a></li>' for h, n in c[:-1]] + [f'<li><span aria-current="page">{c[-1][1]}</span></li>']
    return f'<nav class="crumbs" aria-label="Хлебные крошки"><ol>{"".join(items)}</ol></nav>'

# ------------------------------------------------------------------ форма заявки
def form(src, p):
    opts = "".join(f'<option value="{esc(v)}">{esc(n)}</option>' for n, v in TOPICS)
    return f'''<form class="form" data-lead-form method="dialog" novalidate>
  <noscript><p class="form__note">Форме нужен JavaScript. Без него просто напишите мне в Telegram: {out(TG_DM, "@" + TG_USER)}</p></noscript>
  <input type="hidden" name="source" value="{src}">
  <div class="hp"><label>Не заполняйте это поле <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
  <div class="field"><label for="{p}-topic">Что нужно</label><select id="{p}-topic" name="topic">{opts}</select></div>
  <div class="field"><label for="{p}-name">Ваше имя</label>
    <input id="{p}-name" name="name" type="text" autocomplete="name" maxlength="80" placeholder="Как к вам обращаться" aria-describedby="{p}-name-err" required>
    <p class="err" id="{p}-name-err">Напишите имя</p></div>
  <div class="field"><label for="{p}-phone">Телефон</label>
    <input id="{p}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" aria-describedby="{p}-phone-hint {p}-phone-err" required>
    <p class="hint" id="{p}-phone-hint">Не из России? Начните с «+» и кода страны</p>
    <p class="err" id="{p}-phone-err">Проверьте номер: код страны и все цифры</p></div>
  <div class="field"><label for="{p}-tg">Telegram, если есть</label><input id="{p}-tg" name="telegram" type="text" maxlength="80" placeholder="@username"></div>
  <label class="agree"><input type="checkbox" name="agree" required> <span>Соглашаюсь с <a href="privacy.html" target="_blank" rel="noopener">политикой конфиденциальности</a> и обработкой персональных данных</span></label>
  <button class="btn btn--red btn--wide" type="submit"><span>Отправить в Telegram</span></button>
  <p class="form__note">Откроется чат с готовым текстом: останется нажать «Отправить».</p>
</form>'''
def modal():
    return f'''<div class="modal" id="lead-modal" role="dialog" aria-modal="true" aria-labelledby="lead-title" hidden>
  <div class="modal__box" tabindex="-1"><button class="modal__x" type="button" aria-label="Закрыть">{I["x"]}</button><p class="modal__title" id="lead-title">Заявка</p>{form("modal", "m")}</div>
</div>'''
def order_block(src, p, title="Расскажите, что нужно"):
    return f'''<section class="order" id="order" aria-labelledby="order-title"><div class="wrap order__in">
  <div class="order__side">
    <h2 id="order-title">{title}</h2>
    <p>Заявка придёт мне в Telegram. {REPLY}.</p>
    <figure class="letter"><div class="letter__top"><img src="{asset("img/ava.webp")}" alt="" width="96" height="96" loading="lazy" decoding="async"><p><b>Wiwentrack</b><span>@{TG_USER}</span></p></div>
      <div class="letter__msg" data-preview><p>Здравствуйте! Заявка с сайта Wiwentrack</p><p>Имя: —</p><p>Телефон: —</p><p>Нужно: —</p></div>
      <figcaption>Так будет выглядеть ваше сообщение</figcaption></figure>
  </div>
  <div class="order__form">{form(src, p)}</div>
</div></section>'''

# ------------------------------------------------------------------ повторяющиеся блоки
def qr(cls=""):
    return f'''<figure class="qr{" " + cls if cls else ""}"><a href="{TG_DM}" target="_blank" rel="noopener" aria-label="Открыть чат @{TG_USER} в Telegram"><img src="{asset("img/qr-telegram.svg")}" alt="QR-код: чат @{TG_USER} в Telegram" width="200" height="200"></a>
  <figcaption><b>Чат со мной</b><span class="by-cam">Наведите камеру телефона, откроется @{TG_USER}</span> <span class="by-tap">Нажмите на код, откроется @{TG_USER}. Или наведите камеру другого телефона</span></figcaption></figure>'''
def qr_bot():
    return f'''<figure class="qr"><a href="{BOT_SITE}" target="_blank" rel="noopener" aria-label="Открыть бота @{BOT_USER} в Telegram"><img src="{asset("img/qr-bot.svg")}" alt="QR-код: бот @{BOT_USER} в Telegram" width="200" height="200" loading="lazy"></a>
  <figcaption><b>Бот для заказов</b><span>Услуги, цены и заявка внутри Telegram: @{BOT_USER}</span></figcaption></figure>'''
def find_me():
    rows = [(TG_DM, "tg", "Личные сообщения", f"@{TG_USER}", "Вопросы, цена и сроки"), (BOT_SITE, "bot", "Бот для заказов", f"@{BOT_USER}", "Выбрать услугу и оставить заявку"), (TG_CH, "chan", "Telegram-канал", "@wiwentrack_money", "Новости и работы"), (YT, "yt", "YouTube", "@wiwentrack_money", "Мои видео")]
    return '<ul class="find">' + "".join(f'<li>{out(u, f"{I[i]}<b>{n}</b><span>{h}</span><small>{d}</small>{I["out"]}")}</li>' for u, i, n, h, d in rows) + "</ul>"
def clock(): return f'<p class="clock"><i aria-hidden="true"></i><span>{REPLY}<span data-clock hidden></span></span></p>'
def reviews_block(limit=0, h="h3"):
    return f'''<div class="reviews" data-reviews data-limit="{limit}"></div>
<div class="reviews-empty" data-reviews-empty><{h}>Здесь будут ваши слова</{h}><p>Работали со мной? Пришлите отзыв в Telegram, и я опубликую его здесь со ссылкой на вас.</p>{chat("Оставить отзыв", "btn", "Отзыв о Wiwentrack: ")}</div>'''
def faq(): return '<div class="faq">' + "".join(f"<details><summary>{q}</summary><p>{a}</p></details>" for q, a in FAQ) + "</div>"

def footer(with_modal=True):
    links = "".join(f'<li><a href="{h}">{n}</a></li>' for h, n, _ in NAV)
    return f'''<footer class="footer"><div class="wrap">
  <a class="footer__logo" href="index.html" aria-label="Wiwentrack, на главную"><img src="{asset("img/emblem-900.webp")}" alt="" width="900" height="504" loading="lazy" decoding="async"></a>
  <ul class="footer__nav">{links}</ul>
  <ul class="footer__nav"><li>{out(TG_DM, "Личные сообщения")}</li><li>{out(BOT_SITE, "Бот для заказов")}</li><li>{out(TG_CH, "Telegram-канал")}</li><li>{out(YT, "YouTube")}</li></ul>
  <p class="footer__end"><span>© <span data-year>{TODAY[:4]}</span> Wiwentrack</span><a href="privacy.html">Политика конфиденциальности</a></p>
</div></footer>
<div class="mbar">{btn("Заказать", cls="btn btn--red", attrs="data-order")}{out(TG_DM, I["tg"], "mbar__tg", f'aria-label="Написать @{TG_USER} в Telegram"')}</div>
<button class="totop" type="button" aria-label="Наверх">{I["up"]}</button>
{modal() if with_modal else ""}
</body>
</html>
'''

# ------------------------------------------------------------------ запись файлов
SHORT = re.compile(r"(?<![\w-])((?:в|во|и|с|со|к|ко|о|об|у|а|я|на|по|до|из|за|от|не|но|или|для|под|без|что|как)) (?=\S)", re.I)
def typo(page):
    """Неразрывные пробелы: предлоги не висят в конце строки, цифра не отрывается от слова и знака ₽, тире не начинает строку."""
    top, body = page.split("<body", 1)
    parts = re.split(r"(<(?:script|style|option)\b.*?</(?:script|style|option)>|<[^>]+>)", body, flags=re.S)
    for i in range(0, len(parts), 2):
        t = SHORT.sub("\\1\u00a0", SHORT.sub("\\1\u00a0", parts[i]))
        t = re.sub(r"(\d) (?=\d{3}\b)", "\\1\u00a0", t); t = re.sub(r"(?<![\w-])(\d+) (?=[а-яё₽])", "\\1\u00a0", t)
        parts[i] = re.sub(r"([А-Яа-яёA-Za-z]+-[а-яё]+)", r'<span class="nb">\1</span>', t.replace(" — ", "\u00a0— "))
    return top + "<body" + "".join(parts)
def write(name, text):
    if name.endswith(".html"): text = typo(text)
    with open(os.path.join(ROOT, name), "w", encoding="utf-8") as f: f.write(text)

# ================================================================== ГЛАВНАЯ
WIDE, TALL = (2560, 1440), (1200, 2400)
def srcset(kind, tag="srcset"):
    return f'<source media="(max-aspect-ratio: 4/5)" {tag}="{asset(f"img/{kind}-tall-800.webp")} 800w, {asset(f"img/{kind}-tall-1200.webp")} 1200w" sizes="110vw">', f'{asset(f"img/{kind}-wide-1440.webp")} 1440w, {asset(f"img/{kind}-wide-2560.webp")} 2560w'

def full(s): return s["name"] if s["name"].find(s["short"]) or s["name"] == s["short"] else f'{s["short"]}<span class="lead-2">{s["name"][len(s["short"]):]}</span>'  # на телефоне остаётся короткое имя
def brief(s): return s["price"] if s["from_"] else f'<span class="lead-2">{s["price"]}</span> <span class="tight">цена в личке</span>'
def stage():
    cfg = {"models": [asset(f"models/{s['key']}.glb") for s in SERVICES], "env": asset("img/3d/env.webp"), "shadows": asset("img/3d/shadows.webp"),
           "room": {"tall": [asset("img/room-tall-800.webp"), asset("img/room-tall-1200.webp")], "wide": [asset("img/room-wide-1440.webp"), asset("img/room-wide-2560.webp")]},
           "tex": {n: asset(f"img/3d/{n}.webp") for n in ("livery", "slate", "stripes", "stripes2", "engrave", "screen", "phone", "card1", "card2", "card3")}}
    tall, wide = srcset("scene")
    panels = "".join(f'''<div class="offer" id="offer-{s["key"]}" role="tabpanel" aria-labelledby="tab-{s["key"]}"{"" if i == 0 else " hidden"}>
        <h2>{full(s)}</h2><p class="offer__price{"" if s["from_"] else " offer__price--talk"}">{brief(s)}</p><p class="offer__text">{s["text"]}</p>
        <p class="offer__go">{btn(s["order"], "#order", "btn btn--red", f'data-order="{esc(TOPICS[i][1])}"') if s["from_"] else chat(s["order"], "btn btn--red", "Здравствуйте! Хочу обсудить монтаж и продюсирование.")}</p></div>''' for i, s in enumerate(SERVICES))
    dock = "".join(f'<a role="tab" id="tab-{s["key"]}" href="#price-{s["key"]}" aria-controls="offer-{s["key"]}" aria-selected="{"true" if i == 0 else "false"}"{"" if i == 0 else " tabindex=" + chr(34) + "-1" + chr(34)}><b>{s["short"]}</b><span>{s["dock"]}</span></a>' for i, s in enumerate(SERVICES))
    c = lambda t: ",".join(map(str, t))
    pins = "".join(f'<button class="pin" type="button" tabindex="-1" data-ex="{i}" data-at="{c(at)}" data-n="{c(n)}" data-text="{esc(txt)}" aria-label="{esc(t)}" aria-expanded="false"><i></i></button>' for i, s in enumerate(SERVICES) for at, n, t, txt in s["pins"])
    names = ("", SERVICES[1]["short"], SERVICES[-1]["short"])
    return f'''<section class="stage" data-stage='{json.dumps(cfg)}' data-now="0" aria-label="Услуги на поворотном круге">
  <div class="stage__pic" data-room></div>
  <canvas class="stage__gl" aria-hidden="true"></canvas>
  <picture class="stage__pic stage__poster" data-poster>{tall}<img src="{asset("img/scene-wide-1440.webp")}" srcset="{wide}" sizes="(min-aspect-ratio: 16/9) 100vw, 178vh" width="2560" height="1440" alt="Гоночный бокс из бетона: на чёрном поворотном круге стоит объёмный логотип Wiwentrack, рядом сайт на мониторе и хлопушка" fetchpriority="high"></picture>
  <div class="stage__shade" aria-hidden="true"></div>
  <svg class="stage__arc" aria-hidden="true"><path data-arc></path></svg>
  <div class="stage__grab" data-grab></div>
  <button class="side" type="button" data-side="-1"><span>{names[2]}</span></button><button class="side" type="button" data-side="1"><span>{names[1]}</span></button>
  {pins}
  <div class="knob" data-knob role="slider" tabindex="0" aria-label="Повернуть предмет" aria-valuemin="-180" aria-valuemax="180" aria-valuenow="0"><i></i></div>
  <div class="tip" data-tip role="status" hidden><p class="tip__title"></p><p class="tip__text"></p><button class="tip__x" type="button" aria-label="Закрыть подсказку">{I["x"]}</button></div>
  <div class="stage__head"><h1>{H1}</h1><p>{LEAD[0]} <span class="lead-2">{LEAD[1]}</span> <span class="tight">Отвечаю от 2 часов.</span></p></div>
  <div class="stage__panel glass">{panels}<div class="offer__nav"><button type="button" data-step="-1" aria-label="Предыдущая услуга">{I["prev"]}</button><button type="button" data-step="1" aria-label="Следующая услуга">{I["next"]}</button></div></div>
  <div class="stage__tools glass"><button type="button" data-zoom aria-pressed="false">{I["zoom"]}<span>Приблизить</span></button><button type="button" data-spin>{I["spin"]}<span>Оборот</span></button></div>
  <div class="stage__me glass">{qr("qr--mini")}{clock()}</div>
  <div class="dock glass" role="tablist" aria-label="Услуги и цены">{dock}</div>
</section>'''

def price():
    rows = "".join(f'''<li class="lane" id="price-{s["key"]}"><img src="{asset(f"img/ex-{s['key']}.webp")}" alt="" width="640" height="640" loading="lazy" decoding="async">
      <h3>{s["name"]}</h3><p class="lane__text">{s["row"]}</p><p class="lane__price{"" if s["from_"] else " lane__price--talk"}">{s["price"]}</p>
      {btn("Заказать", "#order", "btn", f'data-order="{esc(TOPICS[i][1])}" aria-label="{esc(s["order"])}"') if s["from_"] else chat("Написать", "btn", "Здравствуйте! Хочу обсудить монтаж и продюсирование.")}</li>''' for i, s in enumerate(SERVICES))
    return f'''<section class="price" id="price" aria-labelledby="price-title"><div class="wrap">
  <header class="top"><h2 id="price-title">Прайс</h2><p>«От» — это цена самой простой работы. Точную сумму назову в переписке до начала.</p></header>
  <ol class="lanes">{rows}</ol></div></section>'''

def work_logo(h="h3"): return f'''<figure class="work work--logo"><img src="{asset("img/logo-layers.webp")}" alt="Логотип Wiwentrack, разобранный на три слоя: серебряные буквы, красная рамка и чёрное основание" width="1200" height="675" loading="lazy" decoding="async"><figcaption><{h}>Логотип Wiwentrack</{h}><p>Мой собственный знак. Разобрал его на три слоя: буквы, красная рамка и чёрное основание.</p></figcaption></figure>'''
def work_site(h="h3"): return f'''<figure class="work work--site"><img src="{asset("img/work-site.webp")}" alt="Первый экран этого сайта: логотип в объёме на круге, цены и QR-код" width="1440" height="900" loading="lazy" decoding="async"><figcaption><{h}>Этот сайт</{h}><p>Комната и предметы собраны в Blender и крутятся прямо в браузере.</p></figcaption></figure>'''
def work_cards(h="h3"):
    pics = "".join(f'<img src="{asset(f"img/work-card-{n}.webp")}" alt="{a}" width="810" height="1080" loading="lazy" decoding="async">' for n, a in ((1, "Первый слайд: стальной термос, 750 миллилитров"), (2, "Второй слайд: не течёт в сумке"), (3, "Третий слайд: размеры термоса")))
    return f'''<figure class="work work--cards"><div class="fan" data-swipe role="group" aria-label="Три слайда карточки">{pics}</div><figcaption><{h}>Карточки товара</{h}><p>Три слайда для маркетплейса. Термос придуман для примера.</p></figcaption></figure>'''
def shots(): return '<div class="shots">' + "".join(f'<img src="{asset(f"img/work-shot-{i}.webp")}" alt="{a}" width="270" height="480" loading="lazy" decoding="async">' for i, a in ((1, "Кадр: шесть утра, в термос налили кофе"), (2, "Кадр: время бежит, термос вблизи"), (3, "Кадр: конец дня и кнопка заказа"))) + "</div>"
def work_video(h="h3"): return f'''<figure class="work work--video">{shots() if h == "h2" else ""}<div class="reel" data-video><video src="{asset("img/work-video.mp4")}" poster="{asset("img/work-video-poster.webp")}" width="540" height="960" muted loop playsinline preload="none" aria-label="Ролик про термос: время идёт с шести утра до шести вечера, а кофе всё ещё горячий"></video><button type="button" aria-label="Включить ролик">{I["play"]}{I["pause"]}</button></div><figcaption><{h}>Рекламный ролик</{h}><p>Шесть секунд анимации о том же термосе. Тоже пример.</p></figcaption></figure>'''

website_ld = {"@context": "https://schema.org", "@type": "WebSite", "name": "Wiwentrack", "alternateName": "Вивентрак", "url": SITE + "/", "inLanguage": "ru", "publisher": ORG_ID}
service_ld = {"@context": "https://schema.org", "@type": "Service", "name": "Логотипы, сайты, карточки товаров, аватарки и монтаж", "serviceType": "Моушен-дизайн и создание сайтов", "provider": ORG_ID, "areaServed": "RU",
              "hasOfferCatalog": {"@type": "OfferCatalog", "name": "Прайс", "itemListElement": [offer(s) for s in SERVICES]}}
faq_ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]}
steps = "".join(f"<li><h3>{t}</h3><p>{d}</p></li>" for t, d in STEPS)
pre = "".join(f'<link rel="preload" as="image" type="image/webp" media="{m}" imagesrcset="{s}" imagesizes="{z}" fetchpriority="high">\n' for m, s, z in (
    ("(max-aspect-ratio: 4/5)", f'{asset("img/scene-tall-800.webp")} 800w, {asset("img/scene-tall-1200.webp")} 1200w', "110vw"),
    ("(min-aspect-ratio: 4001/5000)", srcset("scene")[1], "(min-aspect-ratio: 16/9) 100vw, 178vh")))

write("index.html", head("Wiwentrack — логотипы, сайты и карточки товаров",
      "Моушен-дизайнер и вайбкодер Вивентрак. Логотип и аватарка от 200 ₽, карточки товаров от 500 ₽, сайт от 2 000 ₽, монтаж и продюсирование. Отвечаю от 2 часов по Москве.",
      "index.html", ld=[website_ld, service_ld, faq_ld], reviews=True, body="home", preload=pre) + header("home") + f'''
<main id="main" data-stage-src="{asset("js/stage.js")}">
{stage()}
{price()}
<section class="works" id="works" aria-labelledby="works-title"><div class="wrap">
  <header class="top"><h2 id="works-title">Работы</h2><a class="more" href="cases.html">Смотреть подробно {I["right"]}</a></header>
  <div class="gallery">{work_logo()}{work_site()}{work_cards()}{work_video()}</div>
</div></section>
<section class="way" aria-labelledby="way-title"><div class="wrap"><h2 id="way-title">Как проходит заказ</h2><ol class="way__list">{steps}</ol></div></section>
{order_block("home", "h")}
<section class="talk" aria-label="Отзывы и вопросы"><div class="wrap talk__in"><div><h2>Отзывы</h2>{reviews_block(3)}</div><div><h2>Вопросы</h2>{faq()}</div></div></section>
<section class="links" aria-labelledby="links-title"><div class="wrap"><h2 id="links-title">Где меня найти</h2><div class="links__in">{find_me()}<div class="codes">{qr()}{qr_bot()}</div></div>{clock()}</div></section>
</main>
''' + footer())

# ================================================================== ОСТАЛЬНЫЕ СТРАНИЦЫ
def page_top(crumbs, title, lead, pic="", cls=""):
    art = f'<img class="phead__art" src="{asset(f"img/ex-{pic}.webp")}" alt="" width="640" height="640" decoding="async">' if pic else ""
    return f'<section class="phead{" " + cls if cls else ""}"><div class="wrap">{crumbs_html(crumbs)}<h1>{title}</h1>{f"<p>{lead}</p>" if lead else ""}{art}</div></section>'

cr = [("index.html", "Главная"), ("cases.html", "Работы")]
CASES = [
  (work_logo("h2"), "Нужен знак, который держится и на аватарке, и на обложке ролика.", "Буква W превращается в дорогу с разметкой: трек из имени Wiwentrack. Серебро, красный и чёрный повторяются на всём сайте.", "Плоская версия, версия на прозрачном фоне и объёмная модель, которая крутится на главной.", 0),
  (work_site("h2"), "Показать услуги так, чтобы их хотелось покрутить, а цену было видно сразу.", "Вместо списка сделал гоночный бокс: на круге стоит предмет для каждой услуги. Всё собрано вайбкодингом, без шаблонов и конструкторов.", "Быстрые страницы для компьютера и телефона, заявки в Telegram, никакой слежки за посетителями.", 1),
  (work_cards("h2"), "Чтобы покупатель понял товар, не открывая описание.", "На каждом слайде одна мысль: объём, главное преимущество, размеры. Термос и фирменный стиль придуманы и нарисованы в 3D.", "Три слайда 3:4 в размерах маркетплейса.", 2),
  (work_video("h2"), "Рассказать о товаре за несколько секунд и без звука.", "Часы бегут с шести утра до шести вечера, а кофе всё ещё горячий. Одна идея, крупный план и кнопка в конце.", "Вертикальный ролик 9:16 в MP4: для сторис, обложки карточки и рекламы.", 4)]
write("cases.html", head("Работы: логотип, сайт, карточки и ролик — Wiwentrack", "Работы Вивентрака: логотип в три слоя, сайт с живым 3D, карточки товара для маркетплейса и рекламный ролик. Какая была задача и что получилось.", "cases.html", crumbs=cr,
      ld=[{"@context": "https://schema.org", "@type": "ItemList", "name": "Работы Wiwentrack", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n} for i, n in enumerate(["Логотип Wiwentrack", "Этот сайт", "Карточки товара", "Рекламный ролик"])]}]) + header("cases") + f'''
<main id="main">
{page_top(cr, "Работы", "Что я сделал для себя и что собрал для примера, чтобы вы увидели мой уровень до заказа.", "cards")}
<section class="cases"><div class="wrap">{"".join(f"""<article class="case">{w}<dl><dt>Задача</dt><dd>{a}</dd><dt>Решение</dt><dd>{b}</dd><dt>Что вышло</dt><dd>{c}</dd></dl>{btn(SERVICES[i]["order"], "index.html#order", "btn", f'data-order="{esc(TOPICS[i][1])}"')}</article>""" for w, a, b, c, i in CASES)}</div></section>
{order_block("cases", "c", "Нужна такая же работа?")}
</main>
''' + footer())

cr = [("index.html", "Главная"), ("reviews.html", "Отзывы")]
write("reviews.html", head("Отзывы о Wiwentrack — логотипы, сайты, карточки и монтаж", "Отзывы о работе с Вивентраком: логотипы, сайты, карточки товаров, аватарки и монтаж. Публикую только настоящие, со ссылкой на автора.", "reviews.html", crumbs=cr, reviews=True) + header("reviews") + f'''
<main id="main">
{page_top(cr, "Отзывы", "Публикую только настоящие, со ссылкой на автора.", "avatar")}
<section class="cases cases--reviews"><div class="wrap">{reviews_block(h="h2")}</div></section>
<section class="links" aria-labelledby="links-title"><div class="wrap"><h2 id="links-title">Где меня найти</h2><div class="links__in">{find_me()}<div class="codes">{qr()}{qr_bot()}</div></div>{clock()}</div></section>
</main>
''' + footer())

cr = [("index.html", "Главная"), ("contacts.html", "Контакты")]
write("contacts.html", head("Контакты Wiwentrack: Telegram, YouTube и заявка", "Написать Вивентраку: Telegram @wiwentrack, канал и YouTube. Есть QR-код и форма заявки. Отвечаю от 2 часов по московскому времени.", "contacts.html", crumbs=cr,
      ld=[{"@context": "https://schema.org", "@type": "ContactPage", "name": "Контакты Wiwentrack", "url": url_of("contacts.html"), "inLanguage": "ru", "mainEntity": ORG_ID}]) + header("contacts") + f'''
<main id="main">
{page_top(cr, "Контакты", "Задачу, срок и цену обсуждаем в личных сообщениях Telegram.", "site")}
<section class="links links--page" aria-label="Ссылки"><div class="wrap"><div class="links__in">{find_me()}<div class="codes">{qr()}{qr_bot()}</div></div>{clock()}</div></section>
{order_block("contacts", "k", "Или оставьте заявку")}
</main>
''' + footer())

cr = [("index.html", "Главная"), ("privacy.html", "Политика конфиденциальности")]
write("privacy.html", head("Политика конфиденциальности — Wiwentrack", "Какие данные получает сайт Wiwentrack через форму заявки, зачем они нужны, где хранятся и как попросить их удалить.", "privacy.html", crumbs=cr) + header("") + f'''
<main id="main">
{page_top(cr, "Политика конфиденциальности", f"Редакция от {POLICY_DATE}", cls="phead--text")}
<section class="cases"><div class="wrap prose">
  <h2>1. Общие положения</h2>
  <p>Эта политика описывает, как сайт Wiwentrack (далее — «Сайт») обрабатывает персональные данные посетителей. Оператор данных — владелец Сайта, дизайнер Wiwentrack (Вивентрак). Отправляя форму, вы соглашаетесь с этой политикой.</p>
  <h2>2. Какие данные я получаю</h2>
  <ul><li>Имя, номер телефона, имя пользователя в Telegram и выбранную услугу, когда вы заполняете форму заявки и отправляете сообщение.</li><li>Технические данные, которые браузер передаёт хостингу автоматически: IP-адрес и тип браузера. Они остаются в журналах хостинга GitHub Pages.</li></ul>
  <h2>3. Зачем они нужны</h2>
  <ul><li>Чтобы ответить на заявку, обсудить задачу, срок и цену.</li><li>Чтобы защищать Сайт от спама и злоупотреблений.</li></ul>
  <h2>4. Как передаётся заявка</h2>
  <p>Форма не отправляет данные на сервер Сайта. Она открывает Telegram с готовым текстом, и сообщение аккаунту {out(TG_DM, "@" + TG_USER)} отправляете вы сами. Дальше действуют правила мессенджера Telegram. До закрытия вкладки имя и текст заявки остаются в памяти вашего браузера, чтобы показать их на странице «Спасибо».</p>
  <p>Сайт не использует cookie, рекламные метки и сервисы аналитики.</p>
  <h3>Бот и приложение в Telegram</h3>
  <p>Если вы заказываете через бота {out(BOT_URL, "@" + BOT_USER)}, он пересылает мне выбранные услуги, ваш текст, имя и имя пользователя из профиля Telegram, номер аккаунта и метку ссылки, по которой вы пришли (например, «YouTube»). Телефон бот не спрашивает. Программа бота работает на серверах Cloudflare и не ведёт базу данных: заявка сразу уходит в мой чат и остаётся в переписке с ботом у вас.</p>
  <h2>5. Передача третьим лицам</h2>
  <p>Я не продаю и не передаю ваши данные третьим лицам, кроме случаев, предусмотренных законом, и сервисов, без которых Сайт и переписка не работают: хостинга и Telegram.</p>
  <h2>6. Хранение и защита</h2>
  <p>Данные хранятся в переписке не дольше, чем нужно для работы, но не более 3 лет с момента последнего обращения. Доступ к переписке есть только у меня.</p>
  <h2>7. Ваши права</h2>
  <p>Вы можете узнать, какие ваши данные у меня есть, попросить исправить или удалить их и отозвать согласие. Для этого напишите в Telegram: {out(TG_DM, "@" + TG_USER)}.</p>
  <h2>8. Изменения</h2>
  <p>Политика может обновляться. Актуальная редакция всегда на этой странице.</p>
</div></section>
</main>
''' + footer())

cr = [("index.html", "Главная"), ("thanks.html", "Заявка готова")]
write("thanks.html", head("Спасибо за заявку — Wiwentrack", "Заявка готова: отправьте её в Telegram, и Вивентрак ответит. Отвечаю от 2 часов по московскому времени.", "thanks.html", robots="noindex, follow", crumbs=cr) + header("") + f'''
<main id="main">
<section class="phead phead--thanks"><div class="wrap">{crumbs_html(cr)}
  <h1>Спасибо<span data-thanks-name></span>!</h1>
  <p>Как только сообщение придёт мне в Telegram, я отвечу. {REPLY}.</p>
  <div class="last" data-tg-fallback hidden><p><b>Последний шаг.</b> В Telegram открылся чат с готовым текстом: нажмите там «Отправить». Если чат не открылся, вот кнопка.</p>
    <a class="btn btn--red" href="{TG_DM}" data-tg-fallback-link target="_blank" rel="noopener"><span>Открыть чат с заявкой</span></a></div>
  <p class="phead__go">{chat("Написать @" + TG_USER)}{btn("На главную", "index.html", "btn btn--line")}</p>
  <img class="phead__art" src="{asset("img/ex-logo.webp")}" alt="" width="640" height="640" decoding="async">
</div></section>
<section class="links links--page" aria-labelledby="links-title"><div class="wrap"><h2 id="links-title">Пока ждёте</h2><div class="links__in links__in--solo">{find_me()}</div></div></section>
</main>
''' + footer(False))

BASE_JS = "if(/^(localhost|127\\.0\\.0\\.1|(.+\\.)?wiwentrack\\.(ru|github\\.io))$/.test(location.hostname))document.head.appendChild(document.createElement('base')).href='/'"
write("404.html", head("Страница не найдена — Wiwentrack", "Такой страницы на сайте Wiwentrack нет. Вернитесь на главную, посмотрите работы или напишите мне в Telegram.", "404.html", robots="noindex, follow", canonical=False,
      extra=f"<!-- 404 открывается по любому пути (/a/b/c), поэтому файлы берём от корня сайта -->\n<script>{BASE_JS}</script>\n", inline=[BASE_JS]) + header("") + f'''
<main id="main">
<section class="lost"><img src="{asset("img/lost-1920.webp")}" srcset="{asset("img/lost-900.webp")} 900w, {asset("img/lost-1920.webp")} 1920w" sizes="(max-aspect-ratio: 4/5) 173vw, 100vw" alt="" width="1920" height="1200" fetchpriority="high" decoding="async"><div class="lost__in">
  <p class="lost__code" aria-hidden="true">404</p><h1>Дорога закончилась</h1><p>Такой страницы нет: она переехала или в ссылке опечатка.</p>
  <p class="phead__go">{btn("На главную", "index.html", "btn btn--red")}{btn("Прайс", "index.html#price", "btn btn--line")}{chat("Написать мне")}</p></div></section>
</main>
''' + footer())

# ================================================================== СЛУЖЕБНОЕ
write("robots.txt", f"User-agent: *\nAllow: /\nDisallow: /_build/\n\nSitemap: {SITE}/sitemap.xml\n")
write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"  <url><loc>{SITE}/{p}</loc><lastmod>{TODAY}</lastmod></url>\n" for p in ("", "cases.html", "reviews.html", "contacts.html", "privacy.html")) + "</urlset>\n")
write(".htaccess", "ErrorDocument 404 /404.html\nAddDefaultCharset UTF-8\n"); write(".nojekyll", "")

# ================================================================== МИНИ-ПРИЛОЖЕНИЕ ДЛЯ БОТА (app/)
import miniapp
miniapp.build(write, asset, svg, I, esc)
print("страницы собраны")
