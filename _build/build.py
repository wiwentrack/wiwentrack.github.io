"""Сборка HTML-страниц сайта Wiwentrack.
Запуск из корня проекта:  python3 _build/build.py
"""
import base64, datetime, hashlib, json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://wiwentrack.github.io"  # когда подключите wiwentrack.ru, поставить его сюда
TG_DM = "https://t.me/wiwentrack"
TG_CH = "https://t.me/wiwentrack_money"
YT = "https://www.youtube.com/@wiwentrack_money"
TODAY = datetime.date.today().isoformat()

I = {
 "tg": '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.3 18.6 20c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.2-8.3c.4-.4-.1-.6-.6-.2L6 13.6l-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6L20.5 3c.9-.3 1.7.2 1.4 1.3z"/></svg>',
 "phone": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
 "arrow": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
 "up": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V5M6 11l6-6 6 6"/></svg>',
 "play": '<svg class="i-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
 "pause": '<svg class="i-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4.5h4.4v15H6zM13.6 4.5H18v15h-4.4z"/></svg>',
 "out": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
}
def ico(n): return I[n]

def out(url, text, cls="", attrs=""):
    """Ссылка на внешний сайт: всегда в новой вкладке и с rel="noopener"."""
    c = f' class="{cls}"' if cls else ""
    return f'<a{c} href="{url}" target="_blank" rel="noopener"{" " + attrs if attrs else ""}>{text}</a>'

def asset(path):
    """Адрес файла с отпечатком содержимого: после обновления сайта браузер не возьмёт старую версию из кэша."""
    with open(os.path.join(ROOT, path), "rb") as f:
        return f"{path}?v={hashlib.sha256(f.read()).hexdigest()[:8]}"

NAV = [("index.html#services", "Услуги", "services"), ("cases.html", "Кейсы", "cases"),
       ("reviews.html", "Отзывы", "reviews"), ("contacts.html", "Контакты", "contacts")]

# ------------------------------------------------------------------ данные
# Работы-примеры: один придуманный товар в трёх форматах. Исходники — _build/works/
FORMATS = [
  ("banner", "Баннер", "Статичный или анимированный баннер для таргета, соцсетей и сайтов. Делаю несколько вариантов для A/B-теста и адаптирую под все размеры.",
   "Один макет в трёх размерах: лента, квадрат, сторис"),
  ("card", "Карточка", "Главный слайд с оффером и инфографика для Wildberries, Ozon и Яндекс Маркета — по требованиям площадки.",
   "Главный слайд, преимущество и размеры"),
  ("video", "Видео", "Рекламный ролик, видеообложка для карточки или сторис: раскадровка, анимация графики и текста, субтитры. Отдаю в MP4.",
   "Ролик 9:16 и его раскадровка"),
]
SHOTS = [("0:00", "Крупный план", "Утро, кофе только налили"), ("0:02", "Поворот", "Часы бегут с шести до восемнадцати"), ("0:04", "Финал", "Кофе всё ещё горячий, товар и кнопка")]

SERVICES = [
  ("Рекламные баннеры", "Для таргета, соцсетей, сайтов и рекламных сетей. Несколько вариантов, чтобы проверить, какой работает лучше.",
   "Статика и анимация, GIF и HTML5, все нужные размеры", "Рекламный баннер", "Заказать"),
  ("Карточки товаров", "Главный слайд с оффером и инфографика для Wildberries, Ozon и Яндекс Маркета.",
   "Слайды преимуществ, размеров и состава — по требованиям площадки", "Карточка товара для маркетплейса", "Заказать"),
  ("Анимационные видео", "Рекламные ролики, сторис и видеообложки для карточек: раскадровка, анимация, субтитры.",
   "MP4 под нужные соотношения сторон", "Анимационное видео", "Заказать"),
  ("Всё в одном стиле", "Баннеры, карточки и видео по одному шаблону — чтобы ваш бренд узнавали в ленте, в поиске и на витрине.",
   "Шаблон, единые шрифты и цвета, серия под линейку товаров", "Комплексное оформление", "Обсудить"),
]

CASES = [
  ("case-1.svg", "Рекламный баннер для таргета", ["Баннер", "Таргет"],
   "Выделиться в ленте среди десятков других объявлений и получить клик.",
   "Делаю несколько вариантов с разными заголовками и акцентами для A/B-теста и адаптирую их под все нужные размеры.",
   [("Варианты", "для A/B-теста"), ("Размеры", "под площадки"), ("PNG, JPG", "готовые файлы")],
   "Баннер в ленте соцсети и клик по кнопке «Купить»"),
  ("case-2.svg", "Карточка товара для маркетплейса", ["Wildberries", "Ozon"],
   "Чтобы карточку открывали из поиска и покупали, а не листали дальше.",
   "Главный слайд с сильным оффером, инфографика с преимуществами, слайды с размерами, составом и комплектацией.",
   [("Главный", "слайд"), ("Инфографика", "преимуществ"), ("Требования", "площадки")],
   "Слайды карточки: оффер, преимущества, размеры"),
  ("case-3.svg", "Анимационный рекламный ролик", ["Моушн", "Видео"],
   "Объяснить продукт за 15–30 секунд так, чтобы досмотрели до конца.",
   "Раскадровка, анимация графики и текста, музыка и субтитры. Делаю версии под нужные соотношения сторон.",
   [("Раскадровка", "до анимации"), ("Анимация", "графики и текста"), ("MP4", "под соцсети")],
   "Ключевые кадры и траектория движения на таймлайне"),
  ("case-4.svg", "Видеообложка для карточки товара", ["Маркетплейс", "Анимация"],
   "Оживить главный слайд, чтобы карточка выделялась в выдаче.",
   "Анимирую товар, оффер и ключевые преимущества в коротком зацикленном ролике по требованиям площадки.",
   [("Цикл", "без склеек"), ("Оффер", "в движении"), ("Формат", "площадки")],
   "Ожившая обложка: товар, оффер и бесконечный цикл"),
  ("case-5.svg", "Анимированный баннер (GIF / HTML5)", ["Баннер", "Анимация"],
   "Привлечь внимание на сайте или в рекламной сети, где статика теряется.",
   "Собираю сцены с последовательной сменой сообщений и призывом к действию в конце, слежу за лёгким весом файла.",
   [("GIF", "или HTML5"), ("Лёгкий", "вес файла"), ("Призыв", "к действию")],
   "Три кадра баннера сменяют друг друга"),
  ("case-6.svg", "Серия карточек в едином стиле", ["Магазин", "Стиль"],
   "Сделать так, чтобы все товары магазина узнавались с первого взгляда.",
   "Разрабатываю шаблон и оформляю по нему линейку товаров: одинаковые шрифты, цвета и подача.",
   [("Шаблон", "магазина"), ("Серия", "товаров"), ("Узнаваемость", "бренда")],
   "Один шаблон на всю линейку товаров"),
]

STEPS = [
  ("Заявка", "Оставляете заявку или пишете в Telegram. Отвечаю в течение двух часов."),
  ("Бриф", "Обсуждаем задачу, товар и примеры. Называю срок и стоимость до старта."),
  ("Дизайн", "Делаю концепцию, показываю и вношу правки."),
  ("Файлы", "Отдаю готовые файлы в нужных форматах и размерах."),
]

SPECS = [
  ("Ответ на заявку", "в течение 2 часов в рабочее время"),
  ("Площадки", "Wildberries, Ozon, Яндекс Маркет, соцсети, рекламные сети"),
  ("Форматы файлов", "PNG, JPG, MP4, GIF, HTML5"),
  ("Правки", "количество оговариваем до старта"),
  ("Связь", "Telegram " + out(TG_DM, "@wiwentrack")),
]

FAQ = [
  ("Сколько стоит баннер, карточка или видео?", "Цена зависит от формата, объёма и сложности. Точную стоимость назову после короткого брифа — напишите @wiwentrack или оставьте заявку."),
  ("Какие сроки?", "Срок зависит от объёма работы. Называю его до старта и фиксирую в договорённости, чтобы вы могли планировать запуск."),
  ("Сколько правок входит в работу?", "Количество правок обговариваем заранее, до начала работы. Так обе стороны понимают объём и не бывает сюрпризов."),
  ("Делаете карточки под требования маркетплейсов?", "Да. Учитываю требования Wildberries, Ozon и других площадок к размерам, формату и содержанию слайдов."),
  ("В каких форматах сдаёте работу?", "Баннеры и карточки — PNG или JPG, видео — MP4, анимированные баннеры — GIF или HTML5. Нужные размеры и соотношения сторон — по вашему запросу."),
  ("Что нужно для старта?", "Описание задачи и товара, фото товара (если есть), логотип и пара примеров, которые вам нравятся. Остальное уточню на брифе."),
  ("Как быстро вы отвечаете?", "В течение 2 часов в рабочее время. Если написали ночью — отвечу утром."),
]
TOPICS = ["Рекламный баннер", "Карточка товара для маркетплейса", "Анимационное видео", "Видеообложка для карточки", "Комплексное оформление", "Другое"]
MARQUEE = ["баннеры для таргета", "карточки для Wildberries и Ozon", "видеообложки", "рекламные ролики", "анимированные баннеры", "инфографика"]

# ------------------------------------------------------------------ общие блоки
def ld_script(x): return f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>'

ORG = {"@context": "https://schema.org", "@type": "ProfessionalService", "name": "Wiwentrack",
       "description": "Дизайнер рекламных баннеров, карточек товаров для маркетплейсов и анимационных видео",
       "url": SITE + "/", "logo": SITE + "/img/logo.jpg", "image": SITE + "/img/og-image.jpg",
       "areaServed": "RU", "availableLanguage": "ru", "sameAs": [YT, TG_CH],
       "knowsAbout": ["Рекламные баннеры", "Карточки товаров для маркетплейсов", "Инфографика", "Моушн-дизайн", "Анимационные видео"],
       "contactPoint": {"@type": "ContactPoint", "contactType": "sales", "url": TG_DM, "availableLanguage": ["Russian"]}}

def url_of(path): return SITE + "/" + ("" if path == "index.html" else path)

def csp(inline_scripts=()):
    """Политика безопасности контента: скрипты, шрифты и картинки — только с самого сайта.
    Встроенные исполняемые скрипты разрешены только по хэшу (sha256)."""
    hashes = "".join(f" 'sha256-{base64.b64encode(hashlib.sha256(x.encode()).digest()).decode()}'" for x in inline_scripts)
    return ("default-src 'self'; script-src 'self'" + hashes + "; style-src 'self'; img-src 'self' data: blob:; "
            "font-src 'self'; connect-src 'self'; media-src 'self'; object-src 'none'; frame-src 'none'; worker-src 'self' blob:; "
            "manifest-src 'self'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests")

def head(title, desc, path, *, robots="index, follow", ld=(), crumbs=None, scenes=False, reviews=False, canonical=True, extra_head="", inline_scripts=()):
    lds = [ORG] + list(ld)
    if crumbs:
        lds.append({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": n, "item": url_of(h)} for i, (h, n) in enumerate(crumbs)]})
    search = ('<meta name="claude:search" content="Сайт дизайнера Wiwentrack на чёрном фоне: хромированный логотип разобран на три слоя и собирается при прокрутке, сзади разгорается красный свет. '
              'Ниже услуги списком, примеры баннера, карточки товара и ролика с переключением, кейсы, отзывы, вопросы и форма заявки в Telegram. Похож на сайт-портфолио фрилансера или дизайн-студии.">\n') if path == "index.html" else ""
    scripts = f'<script src="{asset("js/main.js")}" defer></script>'
    if reviews: scripts += f'\n<script src="{asset("js/reviews.js")}" defer></script>'
    # 3D (170 КБ) подгружает main.js после полной загрузки страницы
    scene_src = f' data-scene-src="{asset("js/scene3d.js")}"' if scenes else ""
    canon = f'<link rel="canonical" href="{url_of(path)}">\n' if canonical else ""
    return f'''<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="{csp(inline_scripts)}">
<meta name="referrer" content="strict-origin-when-cross-origin">
{extra_head}<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
{search}<meta name="description" content="{desc}">
<meta name="robots" content="{robots}">
{canon}<meta name="theme-color" content="#0a0a0b">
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
<meta property="og:image:alt" content="Wiwentrack — дизайн баннеров, карточек товаров и анимации">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="{SITE}/img/og-image.jpg">
<link rel="preload" href="fonts/sofia-sans-extra-condensed-cyrillic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{asset("css/site.css")}">
{scripts}
{chr(10).join(ld_script(x) for x in lds)}
</head>
<body{scene_src}>
<a class="skip" href="#main">Перейти к содержимому</a>
'''

def header(active):
    links = "".join(f'<a href="{h}"{" aria-current=\"page\"" if k == active else ""}>{n}</a>' for h, n, k in NAV)
    return f'''<header class="header">
  <div class="wrap header__in">
    <a class="brand" href="index.html" aria-label="Wiwentrack — на главную">
      <img src="img/mark.webp" alt="" width="224" height="100"><b>Wiwentrack</b>
    </a>
    <nav class="nav" id="nav" aria-label="Основное меню">
      {links}
      <a class="btn" href="index.html#order" data-open-modal="header">Заявка</a>
    </nav>
    <button class="burger" type="button" aria-label="Меню" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button>
  </div>
  <div class="progress" aria-hidden="true"><i></i></div>
</header>
'''

def crumbs_html(crumbs):
    items = [f'<li><a href="{h}">{n}</a></li>' for h, n in crumbs[:-1]] + [f'<li><span aria-current="page">{crumbs[-1][1]}</span></li>']
    return f'<nav class="crumbs" aria-label="Хлебные крошки"><ol>{"".join(items)}</ol></nav>'

def form(src, p):
    opts = "".join(f"<option>{t}</option>" for t in TOPICS)
    return f'''<form class="form" data-lead-form novalidate>
  <input type="hidden" name="source" value="{src}">
  <div class="hp"><label>Не заполняйте это поле <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
  <div class="field"><label for="{p}-name">Ваше имя *</label>
    <input id="{p}-name" name="name" type="text" autocomplete="name" placeholder="Как к вам обращаться" aria-describedby="{p}-name-err" required>
    <div class="err" id="{p}-name-err">Укажите имя</div></div>
  <div class="field"><label for="{p}-phone">Телефон *</label>
    <input id="{p}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" aria-describedby="{p}-phone-hint {p}-phone-err" required>
    <div class="hint" id="{p}-phone-hint">Не из России? Начните с «+» и кода страны</div>
    <div class="err" id="{p}-phone-err">Проверьте номер: код страны и все цифры</div></div>
  <div class="field"><label for="{p}-tg">Telegram (необязательно)</label>
    <input id="{p}-tg" name="telegram" type="text" placeholder="@username"></div>
  <div class="field"><label for="{p}-topic">Что нужно</label>
    <select id="{p}-topic" name="topic">{opts}</select></div>
  <label class="agree"><input type="checkbox" name="agree" required> <span>Соглашаюсь с <a href="privacy.html" target="_blank" rel="noopener">политикой конфиденциальности</a> и обработкой персональных данных</span></label>
  <button class="btn btn--red btn--block" type="submit">Отправить заявку {ico("arrow")}</button>
  <p class="form__note">Заявка откроется в Telegram — останется нажать «Отправить». Отвечу в течение 2 часов.</p>
</form>'''

def modal():
    return f'''<div class="modal" id="lead-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" hidden>
  <div class="modal__box form-box">
    <button class="modal__x" type="button" aria-label="Закрыть">&times;</button>
    <h2 class="h-m" id="modal-title">Обсудим проект</h2>
    {form("modal", "m")}
  </div>
</div>
'''

def word_file():
    """Слово WIWENTRACK контурами (без загрузки шрифта) для подвала."""
    with open(os.path.join(ROOT, "_build/word-glyphs.json"), encoding="utf-8") as f: g = json.load(f)
    write("img/word.svg", f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 135"><path fill="#e3201b" transform="translate(7.5 130) scale({985 / g["advance"]:.4f} {172 / g["size"]:.4f})" d="{"".join(g["glyphs"])}"/></svg>')

def footer():
    return f'''<footer class="footer">
  <div class="wrap">
    <div class="footer__grid">
      <div><a class="brand" href="index.html" aria-label="Wiwentrack — на главную"><img src="img/mark.webp" alt="" width="224" height="100" loading="lazy"><b>Wiwentrack</b></a>
        <p>Дизайн рекламных баннеров, карточек товаров для маркетплейсов и анимационных видео.</p></div>
      <div><h2>Разделы</h2><ul><li><a href="index.html">Главная</a></li>{"".join(f'<li><a href="{h}">{n}</a></li>' for h, n, _k in NAV)}</ul></div>
      <div><h2>Я в сети</h2><ul><li>{out(YT, "YouTube-канал")}</li><li>{out(TG_CH, "Telegram-канал")}</li><li>{out(TG_DM, "Переговоры: @wiwentrack")}</li></ul></div>
      <div><h2>Связь</h2><ul><li>Отвечу за 2 часа</li><li><a href="index.html#order" data-open-modal="footer">Оставить заявку</a></li>
        <li><a href="privacy.html">Политика конфиденциальности</a></li></ul></div>
    </div>
    <div class="footer__bottom"><span>© <span data-year>{TODAY[:4]}</span> Wiwentrack</span><span>Баннеры, карточки, анимация</span></div>
  </div>
  <img class="footer__word" src="img/word.svg" alt="" width="1000" height="135" loading="lazy" decoding="async">
</footer>
'''

def tail(with_modal=True):
    return footer() + (modal() if with_modal else "") + f'''<nav class="quick" aria-label="Быстрая связь">
  <button class="fab" type="button" data-open-modal="fab" aria-label="Оставить заявку на звонок">{ico("phone")}</button>
  <div class="mbar">
    <a class="btn btn--red" href="index.html#order" data-open-modal="mobile">{ico("phone")} Заявка</a>
    {out(TG_DM, ico("tg") + " Написать", "btn btn--light")}
  </div>
  <button class="totop" type="button" aria-label="Наверх">{ico("up")}</button>
</nav>
</body>
</html>
'''

def big_links():
    rows = [(YT, "YouTube", "@wiwentrack_money"), (TG_CH, "Telegram-канал", "@wiwentrack_money"), (TG_DM, "Переговоры", "@wiwentrack")]
    return '<div class="big-links">' + "".join(out(u, f'<b>{t}</b><span>{h}</span>{ico("out")}', "big-link rv") for u, t, h in rows) + '</div>'

QR_IMG = '<img src="img/qr-telegram.svg" alt="QR-код: чат Telegram @wiwentrack для переговоров" width="{0}" height="{0}"{1}>'
def qr_card():
    return f'''<figure class="qr rv">
  {out(TG_DM, QR_IMG.format(200, ' loading="lazy" decoding="async"'), attrs='aria-label="Открыть чат @wiwentrack в Telegram"')}
  <figcaption><b>Наведите камеру телефона</b>и сразу откроется чат {out(TG_DM, "@wiwentrack")}</figcaption>
</figure>'''

def case_figure(c):
    return f'''<figure><div><img src="img/{c[0]}" alt="{c[1]}: анимированная схема" width="640" height="400" loading="lazy" decoding="async"></div>
    <figcaption>{c[6]}</figcaption></figure>'''
def tags_html(c): return f'<p class="tags">{", ".join(c[2])}</p>'

def case_card(c):
    return f'''<article class="case rv">
  {case_figure(c)}
  <h3>{c[1]}</h3>
  <p>{c[3]}</p>
  {tags_html(c)}
</article>'''

def case_full(c):
    img, title, tags, task, sol, outs, cap = c
    return f'''<article class="case-full rv">
  {case_figure(c)}
  <div>
    <h2 class="h-m">{title}</h2>
    {tags_html(c)}
    <dl><div><dt>Задача</dt><dd>{task}</dd></div><div><dt>Что делаю</dt><dd>{sol}</dd></div></dl>
    <ul class="out">{"".join(f'<li><b>{a}</b> {b}</li>' for a, b in outs)}</ul>
  </div>
</article>'''

# ---- логотип по слоям: вырезан из фото «слои», координаты — в кадре 1672 × 941
LAYERS = [("plate", 926, 8, 741, 690), ("frame", 402, 88, 681, 806), ("front", 155, 229, 568, 709)]
def layers_html():
    return "".join(f'<img class="layer layer--{n}" src="img/build-{n}.webp" srcset="img/build-{n}.webp {w}w, img/build-{n}-2x.webp {w * 2}w" sizes="(max-width: 900px) {w * 100 // 1672 + 1}vw, {w * 1000 // 1672}px" alt="" width="{w}" height="{h}" data-x="{x}" data-y="{y}" fetchpriority="high">' for n, x, y, w, h in LAYERS)

def pic(name, w, h, alt, cls=""):
    return f'<img{f" class={chr(34)}{cls}{chr(34)}" if cls else ""} src="img/{name}.webp" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async">'
def fmt_visual(k):
    if k == "banner":
        return (pic("work-banner-wide", 1200, 628, "Баннер 1200 × 628: термос на красном фоне, заголовок «Кофе горячий до вечера»", "w-wide")
                + pic("work-banner-square", 1080, 1080, "Тот же баннер в квадрате 1080 × 1080", "w-square")
                + pic("work-banner-tall", 810, 1440, "Тот же баннер для сторис 1080 × 1920", "w-tall"))
    if k == "card":
        return (pic("work-card-1", 960, 1280, "Главный слайд карточки: термос 750 мл и три преимущества", "w-main")
                + pic("work-card-2", 720, 960, "Слайд с преимуществом: крышка не протекает", "w-side")
                + pic("work-card-3", 720, 960, "Слайд с размерами: высота и диаметр термоса", "w-side"))
    rows = "".join(f'<li>{pic(f"work-shot-{n}", 270, 480, f"Кадр ролика: {a.lower()}")}<div><time>{t}</time><b>{a}</b><span>{d}</span></div></li>' for n, (t, a, d) in enumerate(SHOTS, 1))
    return f'''<div class="w-video"><video src="img/work-video.mp4" poster="img/work-video-poster.webp" width="720" height="1280" muted loop playsinline preload="none" aria-label="Пример рекламного ролика: термос, часы бегут с шести утра до шести вечера"></video>
      <button class="w-play" type="button" aria-label="Включить ролик" data-play>{ico("play")}{ico("pause")}</button></div><ol class="shots-list">{rows}</ol>'''
def formats_block():
    tabs = "".join(f'<button class="fmt__tab" type="button" role="tab" id="tab-{k}" aria-controls="fmt-{k}" aria-selected="{"false" if n else "true"}"{" tabindex=\"-1\"" if n else ""}>{name}</button>' for n, (k, name, _d, _c) in enumerate(FORMATS))
    panels = "".join(f'''<div class="fmt__panel" role="tabpanel" id="fmt-{k}" aria-labelledby="tab-{k}"{" hidden" if n else ""}>
        <p class="fmt__text">{d}</p>
        <figure class="fmt__work fmt__work--{k}"><div class="fmt__art">{fmt_visual(k)}</div><figcaption>{c}</figcaption></figure>
      </div>''' for n, (k, _n, d, c) in enumerate(FORMATS))
    return f'''<div class="fmt" data-formats><div class="fmt__tabs" role="tablist" aria-label="Форматы работ" aria-orientation="vertical">{tabs}</div>{panels}</div>'''

LOGO_SHOTS = [
  ("logo-poster.webp", 1000, 1000, "Логотип Wiwentrack на красно-чёрном фоне", "Постер: знак на фоне с подсветкой"),
  ("logo-layers.webp", 1280, 721, "Логотип Wiwentrack, разобранный на слои: надпись, рамка, подложка", "Слои отдельно: надпись, рамка, подложка"),
  ("logo-angle.webp", 1200, 800, "Объёмный логотип Wiwentrack под углом", "Слои сходятся в знак"),
]
def logo_case():
    figs = "".join(f'<figure class="shot shot--{n} rv"><img src="img/{f}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async"><figcaption>{cap}</figcaption></figure>' for n, (f, w, h, alt, cap) in enumerate(LOGO_SHOTS, 1))
    return f'''<article class="logo-case" id="logo">
  <div class="logo-case__head"><h2>Логотип Wiwentrack</h2><p class="muted">Собственный знак: надпись из шлифованного металла, рамка в виде гоночной трассы и чёрная подложка.</p></div>
  <div class="shots">{figs}</div>
</article>'''

def reviews_block(limit=0, h="h3"):
    return f'''<div class="reviews" data-reviews data-limit="{limit}"></div>
<div class="reviews-empty" data-reviews-empty>
  <div><{h} class="h-s">Здесь будут ваши слова</{h}>
    <p>Заказывали у меня дизайн? Пришлите отзыв в Telegram — опубликую его здесь со ссылкой на вас.</p></div>
  {out(TG_DM + "?text=%D0%9E%D1%82%D0%B7%D1%8B%D0%B2%20%D0%BE%20Wiwentrack%3A%20", "Оставить отзыв " + ico("arrow"), "btn")}
</div>'''

def faq_html(): return "".join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in FAQ)

def order_block(src, p, heading="Расскажите, что нужно"):
    return f'''<div class="wrap order">
    <div>
      <h2 id="order-title">{heading}</h2>
      <ul class="order__list"><li>Отвечу в течение 2 часов</li><li>Срок и стоимость назову до старта</li><li>Заявка придёт мне в Telegram — @wiwentrack</li></ul>
      <figure class="chat"><img src="img/chat.svg" alt="Анимация переписки в Telegram" width="360" height="460" loading="lazy" decoding="async">
        <figcaption>Так выглядит заявка у меня в Telegram</figcaption></figure>
    </div>
    <div class="form-box"><h3 class="h-s">Заявка</h3>{form(src, p)}</div>
  </div>'''

def write(name, html):
    with open(os.path.join(ROOT, name), "w", encoding="utf-8") as f: f.write(html)

def page_hero(crumbs, title, lead, art="", cls=""):
    pic = {"emblem": '<img class="page-hero__art" src="img/emblem-900.webp" alt="" width="900" height="504">',
           "frame": '<img class="page-hero__art page-hero__art--tall" src="img/build-frame.webp" alt="" width="681" height="803">',
           "front": '<img class="page-hero__art page-hero__art--tall" src="img/build-front.webp" alt="" width="568" height="709">'}.get(art, "")
    return f'''<section class="page-hero on-red{" " + cls if cls else ""}">{pic}<div class="wrap">{crumbs_html(crumbs)}
    <h1>{title}</h1><p class="lead">{lead}</p></div></section>'''

word_file()

# ================================================================== ГЛАВНАЯ
website_ld = {"@context": "https://schema.org", "@type": "WebSite", "name": "Wiwentrack", "url": SITE + "/", "inLanguage": "ru"}
service_ld = {"@context": "https://schema.org", "@type": "Service", "name": "Дизайн рекламных баннеров, карточек товаров и анимационных видео",
              "serviceType": "Графический и моушн-дизайн", "provider": {"@type": "ProfessionalService", "name": "Wiwentrack"}, "areaServed": "RU",
              "hasOfferCatalog": {"@type": "OfferCatalog", "name": "Услуги", "itemListElement": [
                  {"@type": "Offer", "itemOffered": {"@type": "Service", "name": t}} for t in TOPICS[:-1]]}}
faq_ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
    {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]}

svc_rows = "".join(f'''<div class="svc-row rv"><h3>{t}</h3><div><p>{d}</p><small>{sm}</small></div>
  <a class="link" href="#order" data-open-modal="svc" data-topic="{topic}" aria-label="{lbl}: {topic.lower()}">{lbl} {ico("arrow")}</a></div>''' for t, d, sm, topic, lbl in SERVICES)
mq = "".join(f"<span>{w}</span><i>/</i>" for w in MARQUEE)
index = head("Wiwentrack — дизайн рекламных баннеров, карточек товаров и анимационных видео",
             "Дизайнер Wiwentrack: рекламные баннеры, карточки товаров для Wildberries и Ozon, анимационные ролики и видеообложки. Под задачу и требования площадок. Ответ на заявку — за 2 часа.",
             "index.html", ld=[website_ld, service_ld, faq_ld], reviews=True) + header("home") + f'''
<main id="main">
  <section class="hero" aria-labelledby="hero-title" data-build>
    <div class="hero__pin">
    <div class="hero__glow" aria-hidden="true"></div>
    <div class="hero__view"><div class="hero__stage" role="img" aria-label="Логотип Wiwentrack из трёх слоёв: хромированная надпись, красная рамка-трасса и чёрная подложка"><div class="hero__move">{layers_html()}</div></div></div>
    <div class="wrap hero__in">
      <h1 id="hero-title">Баннеры, карточки для маркетплейсов и анимация</h1>
      <div class="hero__main">
        <p class="lead">Дизайн, который замечают в ленте и выбирают в поиске. Веду каждый проект сам — от брифа до файлов.</p>
        <div class="hero__cta">
          <a class="btn btn--red" href="#order" data-open-modal="hero">Заказать дизайн {ico("arrow")}</a>
          {out(TG_DM, "Написать в Telegram " + ico("out"), "link")}
        </div>
      </div>
      <figure class="hero__side">
        <figcaption><span>Переговоры и вопросы — наведите камеру или пишите</span>{out(TG_DM, "@wiwentrack", "hero__tg")}<span>отвечу в течение двух часов</span></figcaption>
        {out(TG_DM, QR_IMG.format(132, ""), "hero__qr", 'aria-label="Открыть чат @wiwentrack в Telegram"')}
      </figure>
    </div>
    </div>
  </section>
  <div class="marquee" aria-hidden="true"><div class="marquee__row">{mq}{mq}</div></div>

  <section class="sec on-ink" id="services" aria-labelledby="svc-title">
    <div class="wrap">
      <div class="sec__head"><h2 id="svc-title">Чем могу помочь</h2><p class="muted">Можно заказать что-то одно или оформить всё в одном стиле.</p></div>
      <div class="svc-list">{svc_rows}</div>
    </div>
  </section>

  <section class="sec on-paper" id="formats" aria-labelledby="fmt-title">
    <div class="wrap">
      <div class="sec__head"><h2 class="h-m" id="fmt-title">Три формата</h2><p class="muted">Один товар в баннере, карточке и ролике. Термос придуман для примера.</p></div>
      {formats_block()}
    </div>
  </section>

  <section class="sec on-ink" id="cases" aria-labelledby="cases-title">
    <div class="wrap sec__head"><h2 id="cases-title">Кейсы</h2><a class="link" href="cases.html">Все кейсы {ico("arrow")}</a></div>
    <article class="wrap case-lead rv">
      <figure>{pic("logo-poster", 1000, 1000, "Логотип Wiwentrack на красно-чёрном фоне")}<figcaption>Постер со знаком Wiwentrack</figcaption></figure>
      <div><h3 class="h-m">Логотип Wiwentrack</h3><p>Собственный знак: надпись из шлифованного металла, рамка в виде гоночной трассы и чёрная подложка.</p><a class="link" href="cases.html#logo">Смотреть кейс {ico("arrow")}</a></div>
    </article>
    <div class="wrap cases">{"".join(case_card(c) for c in CASES[:3])}</div>
  </section>

  <section class="sec on-paper" id="process" aria-labelledby="steps-title">
    <div class="wrap">
      <div class="sec__head"><h2 id="steps-title">Как работаем</h2><p class="muted">Без лишних созвонов: всё в одном чате.</p></div>
      <div class="road" aria-hidden="true"></div>
      <ol class="steps">{"".join(f'<li><h3 class="h-s">{t}</h3><p>{d}</p></li>' for t, d in STEPS)}</ol>
      <div class="answer">
        <p class="answer__big">2 часа<small>максимум до ответа на заявку</small></p>
        <div>
          <h2 class="h-m">Отвечаю быстро и называю цену до старта</h2>
          <dl class="specs">{"".join(f"<div><dt>{a}</dt><dd>{b}</dd></div>" for a, b in SPECS)}</dl>
        </div>
      </div>
    </div>
  </section>

  <section class="sec sec--tight on-paper" id="reviews" aria-labelledby="rev-title">
    <div class="wrap">
      <div class="sec__head"><h2 class="h-m" id="rev-title">Отзывы</h2><a class="link" href="reviews.html">Все отзывы {ico("arrow")}</a></div>
      {reviews_block(3)}
    </div>
  </section>

  <section class="sec on-ink" id="faq" aria-labelledby="faq-title">
    <div class="wrap faq-grid">
      <div class="faq-side"><h2 id="faq-title">Вопросы</h2><p class="muted">Не нашли ответ? Спросите напрямую — отвечу в течение двух часов.</p>
        {out(TG_DM, "Спросить в Telegram " + ico("out"), "link")}</div>
      <div class="faq">{faq_html()}</div>
    </div>
  </section>

  <section class="sec on-paper" id="order" aria-labelledby="order-title">
    {order_block("main", "f")}
  </section>

  <section class="sec on-ink" aria-labelledby="links-title">
    <div class="wrap">
      <div class="sec__head"><h2 class="h-m" id="links-title">Где меня найти</h2><p class="muted">Все ссылки официальные — пишите напрямую.</p></div>
      <div class="links-grid">{big_links()}{qr_card()}</div>
    </div>
  </section>
</main>
''' + tail()
write("index.html", index)

# ================================================================== КЕЙСЫ
cr = [("index.html", "Главная"), ("cases.html", "Кейсы")]
cases_ld = {"@context": "https://schema.org", "@type": "ItemList", "name": "Кейсы Wiwentrack",
            "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n} for i, n in enumerate(["Логотип Wiwentrack"] + [c[1] for c in CASES])]}
write("cases.html", head("Кейсы Wiwentrack — рекламные баннеры, карточки товаров и анимация",
      "Кейсы дизайнера Wiwentrack: баннеры для таргета, карточки товаров для Wildberries и Ozon, анимационные ролики и видеообложки. Задача, решение и что вы получаете.",
      "cases.html", crumbs=cr, ld=[cases_ld]) + header("cases") + f'''
<main id="main">
  {page_hero(cr, "Кейсы и форматы", "Какие задачи решают баннеры, карточки товаров и анимация — и что вы получаете на выходе.", "frame")}
  <section class="on-ink sec--list"><div class="wrap">{logo_case()}{"".join(case_full(c) for c in CASES)}</div></section>
  <section class="sec on-paper center"><div class="wrap">
    <h2>Нужен такой же дизайн?</h2>
    <p class="lead">Расскажите о задаче — предложу формат и отвечу в течение двух часов.</p>
    <div class="btns"><a class="btn btn--red" href="index.html#order" data-open-modal="cases">Заказать дизайн {ico("arrow")}</a>{out(TG_DM, "Написать в Telegram", "btn")}</div>
  </div></section>
</main>
''' + tail())

# ================================================================== ОТЗЫВЫ
cr = [("index.html", "Главная"), ("reviews.html", "Отзывы")]
write("reviews.html", head("Отзывы о Wiwentrack — дизайн баннеров, карточек и анимации",
      "Отзывы клиентов о работе дизайнера Wiwentrack: рекламные баннеры, карточки товаров и анимационные видео. Со ссылками на авторов.",
      "reviews.html", crumbs=cr, reviews=True) + header("reviews") + f'''
<main id="main">
  {page_hero(cr, "Отзывы", f'Публикую отзывы со ссылками на авторов. Больше — в моём {out(TG_CH, "Telegram-канале")}.', "front")}
  <section class="sec on-paper"><div class="wrap">{reviews_block(h="h2")}</div></section>
</main>
''' + tail())

# ================================================================== КОНТАКТЫ
cr = [("index.html", "Главная"), ("contacts.html", "Контакты")]
contact_ld = {"@context": "https://schema.org", "@type": "ContactPage", "name": "Контакты Wiwentrack", "url": url_of("contacts.html")}
write("contacts.html", head("Контакты Wiwentrack — заказать баннер, карточку товара или анимацию",
      "Как заказать дизайн у Wiwentrack: пишите в Telegram @wiwentrack — обсудим задачу, сроки и стоимость. Ещё YouTube и Telegram-канал. Ответ за 2 часа.",
      "contacts.html", crumbs=cr, ld=[contact_ld]) + header("contacts") + f'''
<main id="main">
  {page_hero(cr, "Свяжитесь со мной", "Задачу, сроки и стоимость обсуждаем в Telegram. Отвечаю в течение двух часов.", "emblem")}
  <section class="sec on-ink"><div class="wrap links-grid">{big_links()}{qr_card()}</div></section>
  <section class="sec on-paper" id="order" aria-labelledby="order-title">{order_block("contacts", "c", "Или оставьте заявку")}</section>
</main>
''' + tail())

# ================================================================== ПОЛИТИКА
cr = [("index.html", "Главная"), ("privacy.html", "Политика конфиденциальности")]
write("privacy.html", head("Политика конфиденциальности — Wiwentrack",
      "Политика обработки персональных данных сайта Wiwentrack: какие данные мы получаем через форму заявки, зачем и как их защищаем.",
      "privacy.html", crumbs=cr) + header("") + f'''
<main id="main">
  {page_hero(cr, "Политика конфиденциальности", "Редакция от 18 декабря 2026 г.", cls="page-hero--sm")}
  <section class="sec on-ink"><div class="wrap prose">
    <h2>1. Общие положения</h2>
    <p>Настоящая политика описывает, как сайт Wiwentrack (далее — «Сайт», «мы») обрабатывает персональные данные посетителей. Оператор персональных данных — владелец Сайта, дизайнер Wiwentrack. Используя Сайт и отправляя формы, вы соглашаетесь с этой политикой.</p>
    <h2>2. Какие данные мы собираем</h2>
    <ul><li>Имя, номер телефона и имя пользователя в Telegram — когда вы заполняете форму заявки.</li>
      <li>Технические данные, которые браузер передаёт серверу автоматически (IP-адрес, тип браузера), — в журналах хостинга.</li></ul>
    <h2>3. Цели обработки</h2>
    <ul><li>Связаться с вами по заявке, обсудить задачу, сроки и стоимость.</li><li>Защищать Сайт от спама и злоупотреблений.</li></ul>
    <h2>4. Как передаются заявки</h2>
    <p>Данные из формы передаются в мессенджер Telegram (Telegram FZ-LLC) в личные сообщения аккаунта {out(TG_DM, "@wiwentrack")}. Сайт не использует cookie и сервисы веб-аналитики.</p>
    <h2>5. Передача третьим лицам</h2>
    <p>Мы не продаём и не передаём ваши данные третьим лицам, кроме случаев, предусмотренных законом, и сервисов, необходимых для работы Сайта (хостинг, мессенджер Telegram).</p>
    <h2>6. Хранение и защита</h2>
    <p>Данные хранятся не дольше, чем нужно для целей обработки, но не более 3 лет с момента последнего обращения. Мы принимаем организационные и технические меры для защиты данных от несанкционированного доступа.</p>
    <h2>7. Ваши права</h2>
    <p>Вы вправе запросить сведения о своих данных, потребовать их уточнения или удаления и отозвать согласие на обработку. Для этого напишите в Telegram: {out(TG_DM, "@wiwentrack")}.</p>
    <h2>8. Изменения политики</h2>
    <p>Мы можем обновлять эту политику. Актуальная редакция всегда доступна на этой странице.</p>
  </div></section>
</main>
''' + tail())

# ================================================================== СПАСИБО
cr = [("index.html", "Главная"), ("thanks.html", "Заявка отправлена")]
write("thanks.html", head("Спасибо за заявку! — Wiwentrack",
      "Заявка отправлена. Wiwentrack ответит в течение 2 часов. А пока загляните на YouTube и в Telegram-канал.",
      "thanks.html", robots="noindex, follow", crumbs=cr) + header("") + f'''
<main id="main">
  <section class="thanks on-red center"><div class="wrap">
    {crumbs_html(cr)}
    <img class="thanks__emblem" src="img/emblem-900.webp" alt="Логотип Wiwentrack" width="900" height="504">
    <h1>Спасибо<span data-thanks-name></span>.</h1>
    <p class="lead">Как только заявка придёт мне в Telegram, отвечу в течение двух часов.</p>
    <div class="tg-step" data-tg-fallback hidden>
      <p><b>Последний шаг:</b> в Telegram открылся чат с @wiwentrack и готовым текстом заявки — нажмите «Отправить». Если чат не открылся, нажмите кнопку ниже.</p>
      <a class="btn btn--red" href="{TG_DM}" data-tg-fallback-link target="_blank" rel="noopener">{ico("tg")} Отправить заявку в Telegram</a>
    </div>
    <div class="btns">{out(TG_DM, ico("tg") + " Написать @wiwentrack", "btn btn--light")}<a class="btn btn--light" href="index.html">На главную</a></div>
  </div></section>
  <section class="sec on-paper"><div class="wrap">
    <div class="sec__head"><h2 class="h-m">Пока ждёте</h2></div>
    {big_links()}
  </div></section>
</main>
''' + tail(with_modal=False))

# ================================================================== 404
BASE_FIX_JS = "if(/^(localhost|127\\.0\\.0\\.1|(.+\\.)?wiwentrack\\.(ru|github\\.io))$/.test(location.hostname))document.head.appendChild(document.createElement('base')).href='/'"
base_fix = ('<!-- На сервере 404 может открыться по любому пути (/a/b/c) — тогда файлы берём от корня сайта -->\n'
            f'<script>{BASE_FIX_JS}</script>\n')
write("404.html", head("Страница не найдена (404) — Wiwentrack",
      "Такой страницы на сайте Wiwentrack нет. Вернитесь на главную, посмотрите кейсы или напишите мне в Telegram.",
      "404.html", robots="noindex, follow", scenes=True, canonical=False, extra_head=base_fix, inline_scripts=[BASE_FIX_JS]) + header("") + f'''
<main id="main">
  <section class="sec sec--404 on-ink center"><div class="wrap">
    <div class="stage404" data-scene="crash" aria-hidden="true"><div class="poster-img">404</div></div>
    <h1>Здесь ничего нет</h1>
    <p class="lead muted">Страница переехала или в ссылке ошибка. Вот куда можно вернуться:</p>
    <div class="btns"><a class="btn btn--red" href="index.html">На главную {ico("arrow")}</a><a class="btn btn--light" href="cases.html">Кейсы</a>{out(TG_DM, ico("tg") + " Написать мне", "btn btn--light")}</div>
  </div></section>
</main>
''' + tail())

# ================================================================== robots / sitemap / прочее
write("robots.txt", f"User-agent: *\nAllow: /\nDisallow: /thanks.html\nDisallow: /404.html\nDisallow: /_build/\n\nSitemap: {SITE}/sitemap.xml\n")
pages = [("", "1.0", "weekly"), ("cases.html", "0.8", "monthly"), ("reviews.html", "0.7", "monthly"), ("contacts.html", "0.7", "yearly"), ("privacy.html", "0.3", "yearly")]
write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      "".join(f"  <url><loc>{SITE}/{p}</loc><lastmod>{TODAY}</lastmod><changefreq>{c}</changefreq><priority>{pr}</priority></url>\n" for p, pr, c in pages) + "</urlset>\n")
write(".htaccess", "ErrorDocument 404 /404.html\nAddDefaultCharset UTF-8\n")
write(".nojekyll", "")
print("pages built")
