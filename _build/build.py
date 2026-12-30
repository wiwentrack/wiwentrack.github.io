"""Сборка HTML-страниц сайта Wiwentrack.
Запуск из корня проекта:  python3 _build/build.py
"""
import base64, hashlib, json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://wiwentrack.github.io"  # когда подключите wiwentrack.ru, поставить его сюда
TG_DM = "https://t.me/wiwentrack"
TG_CH = "https://t.me/wiwentrack_money"
YT = "https://www.youtube.com/@wiwentrack_money"
TODAY = "2026-12-21"

I = {
 "tg": '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.3 18.6 20c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.2-8.3c.4-.4-.1-.6-.6-.2L6 13.6l-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6L20.5 3c.9-.3 1.7.2 1.4 1.3z"/></svg>',
 "phone": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
 "arrow": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
 "out": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
}
def ico(n): return I[n]

NAV = [("index.html#services", "Услуги", "services"), ("cases.html", "Кейсы", "cases"),
       ("reviews.html", "Отзывы", "reviews"), ("contacts.html", "Контакты", "contacts")]

# ------------------------------------------------------------------ данные
FORMATS = [
  ("banner", "Баннер", "Рекламный баннер",
   "Статичный или анимированный баннер для таргета, соцсетей и сайтов. Делаю несколько вариантов для A/B-теста и адаптирую под все размеры.",
   [("A/B", "варианты"), ("Все", "размеры"), ("PNG, GIF", "форматы")]),
  ("card", "Карточка", "Карточка товара",
   "Главный слайд с оффером и инфографика для Wildberries, Ozon и Яндекс Маркета — по требованиям площадки.",
   [("Главный", "слайд"), ("Инфографика", "преимуществ"), ("WB, Ozon", "площадки")]),
  ("video", "Видео", "Анимационное видео",
   "Рекламный ролик, видеообложка для карточки или сторис: раскадровка, анимация графики и текста, субтитры.",
   [("Раскадровка", "до анимации"), ("Субтитры", "и музыка"), ("MP4", "под соцсети")]),
]

SERVICES = [
  ("Рекламные <em>баннеры</em>", "Для таргета, соцсетей, сайтов и рекламных сетей. Несколько вариантов, чтобы проверить, какой работает лучше.",
   "Статика и анимация, GIF и HTML5, все нужные размеры", "Рекламный баннер", "Заказать"),
  ("Карточки <em>товаров</em>", "Главный слайд с оффером и инфографика для Wildberries, Ozon и Яндекс Маркета.",
   "Слайды преимуществ, размеров и состава — по требованиям площадки", "Карточка товара для маркетплейса", "Заказать"),
  ("Анимационные <em>видео</em>", "Рекламные ролики, сторис и видеообложки для карточек: раскадровка, анимация, субтитры.",
   "MP4 под нужные соотношения сторон", "Анимационное видео", "Заказать"),
  ("Всё в одном <em>стиле</em>", "Баннеры, карточки и видео по одному шаблону — чтобы ваш бренд узнавали в ленте, в поиске и на витрине.",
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
  ("Связь", f'Telegram <a href="{TG_DM}" target="_blank" rel="noopener">@wiwentrack</a>'),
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
    return ("default-src 'self'; script-src 'self'" + hashes + "; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; "
            "font-src 'self'; connect-src 'self'; media-src 'self'; object-src 'none'; frame-src 'none'; worker-src 'self' blob:; "
            "manifest-src 'self'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests")

def head(title, desc, path, *, robots="index, follow", ld=(), crumbs=None, scenes=False, reviews=False, canonical=True, extra_head="", inline_scripts=()):
    lds = [ORG] + list(ld)
    if crumbs:
        lds.append({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": n, "item": url_of(h)} for i, (h, n) in enumerate(crumbs)]})
    search = ('<meta name="claude:search" content="Сайт дизайнера Wiwentrack в стиле афиши: красный фон, огромное слово WIWENTRACK, логотип в центре и дым внизу. '
              'Ниже услуги списком, 3D-подиум с форматами работ, кейсы, отзывы, вопросы и форма заявки в Telegram. Похож на сайт-портфолио фрилансера или дизайн-студии.">\n') if path == "index.html" else ""
    scripts = '<script src="js/main.js" defer></script>'
    if reviews: scripts += '\n<script src="js/reviews.js" defer></script>'
    if scenes: scripts += '\n<script src="js/scene3d.js" defer></script>'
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
{canon}<meta name="theme-color" content="#e3201b">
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
<link rel="stylesheet" href="css/site.css">
{scripts}
{chr(10).join(ld_script(x) for x in lds)}
</head>
<body>
<a class="skip" href="#main">Перейти к содержимому</a>
'''

def header(active):
    links = "".join(f'<a href="{h}"{" aria-current=\"page\"" if k == active else ""}>{n}</a>' for h, n, k in NAV)
    return f'''<header class="header">
  <div class="wrap header__in">
    <a class="brand" href="index.html" aria-label="Wiwentrack — на главную">
      <img src="img/logo-mark.png" alt="Логотип Wiwentrack" width="40" height="40"><b>WIWENTRACK</b>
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
  <input type="text" name="website" tabindex="-1" autocomplete="off" class="sr-only" aria-hidden="true">
  <div class="field"><label for="{p}-name">Ваше имя *</label>
    <input id="{p}-name" name="name" type="text" autocomplete="name" placeholder="Как к вам обращаться" required>
    <div class="err">Укажите имя</div></div>
  <div class="field"><label for="{p}-phone">Телефон *</label>
    <input id="{p}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" required>
    <div class="err">Введите номер полностью</div></div>
  <div class="field"><label for="{p}-tg">Telegram (необязательно)</label>
    <input id="{p}-tg" name="telegram" type="text" placeholder="@username"></div>
  <div class="field"><label for="{p}-topic">Что нужно</label>
    <select id="{p}-topic" name="topic">{opts}</select></div>
  <label class="agree"><input type="checkbox" name="agree" required> <span>Соглашаюсь с <a href="privacy.html" target="_blank" rel="noopener">политикой конфиденциальности</a> и обработкой персональных данных</span></label>
  <button class="btn btn--red btn--block" type="submit">Отправить заявку {ico("arrow")}</button>
  <p class="form__note">Заявка откроется в Telegram — останется нажать «Отправить». Отвечу в течение 2 часов.</p>
</form>'''

def modal():
    return f'''<div class="modal" id="lead-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-hidden="true">
  <div class="modal__box form-box">
    <button class="modal__x" type="button" aria-label="Закрыть">&times;</button>
    <h2 id="modal-title" style="font-size:2rem">Обсудим <em>проект</em></h2>
    {form("modal", "m")}
  </div>
</div>
'''

def word_svg(word, cls, fill, size=175, y=150, h=175):
    return f'<svg class="{cls}" viewBox="0 0 1000 {h}" aria-hidden="true" focusable="false"><text x="500" y="{y}" text-anchor="middle" font-size="{size}" textLength="990" lengthAdjust="spacingAndGlyphs" fill="{fill}">{word}</text></svg>'

def footer():
    return f'''<footer class="footer">
  <div class="wrap">
    <div class="footer__grid">
      <div><a class="brand" href="index.html"><img src="img/logo-mark.png" alt="Логотип Wiwentrack" width="40" height="40"><b style="color:#fff">WIWENTRACK</b></a>
        <p style="margin-top:16px">Дизайн рекламных баннеров, карточек товаров для маркетплейсов и анимационных видео.</p></div>
      <div><h4>Разделы</h4><ul><li><a href="index.html">Главная</a></li><li><a href="index.html#services">Услуги</a></li>
        <li><a href="cases.html">Кейсы</a></li><li><a href="reviews.html">Отзывы</a></li><li><a href="contacts.html">Контакты</a></li></ul></div>
      <div><h4>Я в сети</h4><ul><li><a href="{YT}" target="_blank" rel="noopener">YouTube-канал</a></li>
        <li><a href="{TG_CH}" target="_blank" rel="noopener">Telegram-канал</a></li>
        <li><a href="{TG_DM}" target="_blank" rel="noopener">Переговоры: @wiwentrack</a></li></ul></div>
      <div><h4>Связь</h4><ul><li>Отвечу за 2 часа</li><li><a href="index.html#order" data-open-modal="footer">Оставить заявку</a></li>
        <li><a href="privacy.html">Политика конфиденциальности</a></li></ul></div>
    </div>
    <div class="footer__bottom"><span>© <span data-year>2026</span> Wiwentrack</span><span>Баннеры, карточки, анимация</span></div>
  </div>
  {word_svg("WIWENTRACK", "footer__word", "#e3201b", size=190, y=160, h=165)}
</footer>
'''

def tail(with_modal=True):
    return footer() + (modal() if with_modal else "") + f'''<button class="fab" type="button" data-open-modal="fab" aria-label="Оставить заявку на звонок">{ico("phone")}</button>
<div class="mbar">
  <a class="btn btn--red" href="index.html#order" data-open-modal="mobile">{ico("phone")} Заявка</a>
  <a class="btn btn--light" href="{TG_DM}" target="_blank" rel="noopener">{ico("tg")} Написать</a>
</div>
<button class="totop" type="button" aria-label="Наверх">↑</button>
</body>
</html>
'''

def big_links():
    rows = [(YT, "YouTube", "@wiwentrack_money"), (TG_CH, "Telegram-канал", "@wiwentrack_money"), (TG_DM, "Переговоры", "@wiwentrack")]
    return '<div class="big-links">' + "".join(f'<a class="big-link rv" href="{u}" target="_blank" rel="noopener"><b>{t}</b><span>{h}</span>{ico("out")}</a>' for u, t, h in rows) + '</div>'

def qr_card():
    return f'''<figure class="qr rv">
  <a href="{TG_DM}" target="_blank" rel="noopener" aria-label="Открыть чат @wiwentrack в Telegram"><img src="img/qr-telegram.svg" alt="QR-код: чат Telegram @wiwentrack для переговоров" width="200" height="200" loading="lazy" decoding="async"></a>
  <figcaption><b>Наведите камеру телефона</b>и сразу откроется чат <a href="{TG_DM}" target="_blank" rel="noopener">@wiwentrack</a></figcaption>
</figure>'''

def case_card(c, big=False):
    img, title, tags, task, sol, out, cap = c
    return f'''<article class="case rv">
  <figure><div><img src="img/{img}" alt="{title}: анимированная схема" width="640" height="400" loading="lazy" decoding="async"></div>
    <figcaption>{cap}</figcaption></figure>
  <div class="tags">{" / ".join(tags)}</div>
  <h3{' style="font-size:clamp(1.8rem,3vw,2.6rem)"' if big else ""}>{title}</h3>
  <p>{task}</p>
</article>'''

def case_full(c):
    img, title, tags, task, sol, out, cap = c
    return f'''<article class="case-full rv">
  <figure><img src="img/{img}" alt="{title}: анимированная схема" width="640" height="400" loading="lazy" decoding="async"><figcaption>{cap}</figcaption></figure>
  <div>
    <div class="tags">{" / ".join(tags)}</div>
    <h2>{title}</h2>
    <dl><div><dt>Задача</dt><dd>{task}</dd></div><div><dt>Что делаю</dt><dd>{sol}</dd></div></dl>
    <div class="out">{"".join(f'<span><b>{a}</b> {b}</span>' for a, b in out)}</div>
  </div>
</article>'''

def reviews_block(limit=0):
    return f'''<div class="reviews" data-reviews data-limit="{limit}"></div>
<div class="reviews-empty" data-reviews-empty>
  <div><h3>Здесь будут <em>ваши слова</em></h3>
    <p>Заказывали у меня дизайн? Пришлите отзыв в Telegram — опубликую его здесь со ссылкой на вас.</p></div>
  <a class="btn" href="{TG_DM}?text=%D0%9E%D1%82%D0%B7%D1%8B%D0%B2%20%D0%BE%20Wiwentrack%3A%20" target="_blank" rel="noopener">Оставить отзыв {ico("arrow")}</a>
</div>'''

def faq_html(): return "".join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in FAQ)

def order_block(src, p, heading='Расскажите, <em>что нужно</em>'):
    return f'''<div class="wrap order">
    <div>
      <h2>{heading}</h2>
      <ul class="order__list"><li>Отвечу в течение 2 часов</li><li>Срок и стоимость назову до старта</li><li>Заявка придёт мне в Telegram — @wiwentrack</li></ul>
      <figure class="chat"><img src="img/chat.svg" alt="Анимация переписки в Telegram" width="360" height="460" loading="lazy" decoding="async">
        <figcaption>Так выглядит заявка у меня в Telegram</figcaption></figure>
    </div>
    <div class="form-box rv"><h3>Заявка</h3>{form(src, p)}</div>
  </div>'''

def write(name, html):
    with open(os.path.join(ROOT, name), "w", encoding="utf-8") as f: f.write(html)

def page_hero(crumbs, title, lead):
    return f'''<section class="page-hero on-red"><div class="wrap">{crumbs_html(crumbs)}
    <h1>{title}</h1><p class="lead">{lead}</p></div></section>'''

# ================================================================== ГЛАВНАЯ
website_ld = {"@context": "https://schema.org", "@type": "WebSite", "name": "Wiwentrack", "url": SITE + "/", "inLanguage": "ru"}
service_ld = {"@context": "https://schema.org", "@type": "Service", "name": "Дизайн рекламных баннеров, карточек товаров и анимационных видео",
              "serviceType": "Графический и моушн-дизайн", "provider": {"@type": "ProfessionalService", "name": "Wiwentrack"}, "areaServed": "RU",
              "hasOfferCatalog": {"@type": "OfferCatalog", "name": "Услуги", "itemListElement": [
                  {"@type": "Offer", "itemOffered": {"@type": "Service", "name": t}} for t in TOPICS[:-1]]}}
faq_ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
    {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]}

svc_rows = "".join(f'''<div class="svc-row rv"><h3>{t}</h3><div><p>{d}</p><small>{sm}</small></div>
  <a class="link" href="#order" data-open-modal="svc" data-topic="{topic}">{lbl} {ico("arrow")}</a></div>''' for t, d, sm, topic, lbl in SERVICES)
tabs = "".join(f'<button class="tab" type="button" role="tab" id="tab-{k}" aria-controls="fmt-panel" aria-selected="{"true" if n == 0 else "false"}" data-format="{n}">{short}</button>' for n, (k, short, *_r) in enumerate(FORMATS))
fmt_data = json.dumps([{"t": t, "d": d, "s": s} for k, short, t, d, s in FORMATS], ensure_ascii=False)
k0, s0, t0, d0, sp0 = FORMATS[0]
mq = "".join(f"<span>{w}</span><i>/</i>" for w in MARQUEE)
words = f'''<svg viewBox="0 0 1000 470" aria-hidden="true" focusable="false">
  <defs><linearGradient id="wfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd3cc" stop-opacity=".62"/><stop offset=".85" stop-color="#ffd3cc" stop-opacity="0"/></linearGradient></defs>
  <text x="500" y="150" text-anchor="middle" font-size="172" textLength="985" lengthAdjust="spacingAndGlyphs" fill="#ffd3cc" fill-opacity=".62">WIWENTRACK</text>
  <g transform="translate(0 168) scale(1 2.05)"><text x="500" y="142" text-anchor="middle" font-size="172" textLength="985" lengthAdjust="spacingAndGlyphs" fill="url(#wfade)">WIWENTRACK</text></g>
</svg>'''

index = head("Wiwentrack — дизайн рекламных баннеров, карточек товаров и анимационных видео",
             "Дизайнер Wiwentrack: рекламные баннеры, карточки товаров для Wildberries и Ozon, анимационные ролики и видеообложки. Под задачу и требования площадок. Ответ на заявку — за 2 часа.",
             "index.html", ld=[website_ld, service_ld, faq_ld], scenes=True, reviews=True) + header("home") + f'''
<main id="main">
  <section class="poster" aria-labelledby="hero-title">
    <div class="poster__top"><div class="wrap"><span class="fade-up" style="--d:.9s">Wiwentrack — дизайнер</span><span class="fade-up" style="--d:1s">Беру новые проекты</span></div></div>
    <div class="poster__3d" data-scene="word" aria-hidden="true"></div>
    <div class="poster__words">{words}</div>
    <div class="poster__emblem"><img src="img/emblem.webp" alt="Логотип Wiwentrack" width="1100" height="611" fetchpriority="high"></div>
    <div class="smoke" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="wrap poster__in">
      <div>
        <h1 id="hero-title" class="fade-up" style="--d:1.1s">Баннеры, карточки для маркетплейсов и <em>анимация</em></h1>
        <p class="lead fade-up" style="--d:1.25s">Дизайн, который замечают в ленте и выбирают в поиске. Веду каждый проект сам — от брифа до файлов.</p>
        <div class="poster__cta fade-up" style="--d:1.4s">
          <a class="btn" href="#order" data-open-modal="hero">Заказать дизайн {ico("arrow")}</a>
          <a class="link" href="{TG_DM}" target="_blank" rel="noopener">Написать в Telegram {ico("out")}</a>
        </div>
      </div>
      <figure class="poster__side fade-up" style="--d:1.55s">
        <figcaption><span>Переговоры и вопросы — наведите камеру или пишите</span><a class="poster__tg" href="{TG_DM}" target="_blank" rel="noopener">@wiwentrack</a><span>отвечу в течение двух часов</span></figcaption>
        <a class="poster__qr" href="{TG_DM}" target="_blank" rel="noopener" aria-label="Открыть чат @wiwentrack в Telegram"><img src="img/qr-telegram.svg" alt="QR-код: чат Telegram @wiwentrack для переговоров" width="132" height="132"></a>
      </figure>
    </div>
  </section>
  <div class="marquee" aria-hidden="true"><div class="marquee__row">{mq}{mq}</div></div>

  <section class="sec on-paper" id="services" aria-labelledby="svc-title">
    <div class="wrap">
      <div class="sec__head"><h2 id="svc-title">Чем могу <em>помочь</em></h2><p class="muted">Можно заказать что-то одно или оформить всё в одном стиле.</p></div>
      <div class="svc-list">{svc_rows}</div>
    </div>
  </section>

  <section class="sec on-ink" id="showroom" aria-labelledby="show-title">
    <div class="wrap showroom">
      <div class="showroom__stage" data-scene="showroom" aria-hidden="true">
        <img class="poster-img" src="img/showroom-poster.png" alt="" width="1200" height="960" loading="lazy" decoding="async">
      </div>
      <div>
        <h2 id="show-title">Три <em>формата</em></h2>
        <div class="tabs" role="tablist" aria-label="Форматы работ">{tabs}</div>
        <div class="tabpanel" id="fmt-panel" role="tabpanel" aria-labelledby="tab-{k0}" aria-live="polite">
          <h3 data-fmt-title>{t0}</h3>
          <p class="muted" data-fmt-desc>{d0}</p>
          <div class="specline" data-fmt-specs>{"".join(f"<div><b>{a}</b><span>{b}</span></div>" for a, b in sp0)}</div>
        </div>
        <p class="drag-hint">Подиум можно повернуть мышкой или пальцем.</p>
        <script type="application/json" id="fmt-data">{fmt_data}</script>
      </div>
    </div>
  </section>

  <section class="sec on-paper sec--answer" aria-labelledby="answer-title">
    <div class="wrap answer">
      <div class="answer__big rv">2 часа<small>максимум до ответа на заявку</small></div>
      <div class="rv">
        <h2 id="answer-title">Отвечаю быстро и называю цену <em>до старта</em></h2>
        <dl class="specs">{"".join(f"<div><dt>{a}</dt><dd>{b}</dd></div>" for a, b in SPECS)}</dl>
      </div>
    </div>
  </section>

  <section class="sec on-ink" id="cases" aria-labelledby="cases-title">
    <div class="wrap">
      <div class="sec__head"><h2 id="cases-title">Кейсы</h2><a class="link" href="cases.html">Все кейсы {ico("arrow")}</a></div>
      <div class="cases">{case_card(CASES[0], big=True)}{case_card(CASES[1])}{case_card(CASES[2])}</div>
    </div>
  </section>

  <section class="sec on-paper" aria-labelledby="steps-title">
    <div class="wrap">
      <div class="sec__head"><h2 id="steps-title">Как <em>работаем</em></h2><p class="muted">Без лишних созвонов: всё в одном чате.</p></div>
      <ol class="steps">{"".join(f'<li class="rv" style="--i:{n}"><h3>{t}</h3><p>{d}</p></li>' for n, (t, d) in enumerate(STEPS))}</ol>
    </div>
  </section>

  <section class="sec on-ink" aria-labelledby="links-title">
    <div class="wrap">
      <div class="sec__head"><h2 id="links-title">Где меня <em>найти</em></h2><p class="muted">Все ссылки официальные — пишите напрямую.</p></div>
      <div class="links-grid">{big_links()}{qr_card()}</div>
    </div>
  </section>

  <section class="sec on-paper" id="reviews" aria-labelledby="rev-title">
    <div class="wrap">
      <div class="sec__head"><h2 id="rev-title">Отзывы</h2><a class="link" href="reviews.html">Все отзывы {ico("arrow")}</a></div>
      {reviews_block(3)}
    </div>
  </section>

  <section class="sec on-ink" id="faq" aria-labelledby="faq-title">
    <div class="wrap faq-grid">
      <div><h2 id="faq-title">Вопросы</h2><p class="muted">Не нашли ответ? Спросите напрямую — отвечу в течение двух часов.</p>
        <a class="link" href="{TG_DM}" target="_blank" rel="noopener">Спросить в Telegram {ico("out")}</a></div>
      <div class="faq">{faq_html()}</div>
    </div>
  </section>

  <section class="sec on-paper" id="order" aria-labelledby="order-title">
    {order_block("main", "f").replace("<h2>", '<h2 id="order-title">', 1)}
  </section>
</main>
''' + tail()
write("index.html", index)

# ================================================================== КЕЙСЫ
cr = [("index.html", "Главная"), ("cases.html", "Кейсы")]
cases_ld = {"@context": "https://schema.org", "@type": "ItemList", "name": "Кейсы Wiwentrack",
            "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": c[1]} for i, c in enumerate(CASES)]}
write("cases.html", head("Кейсы Wiwentrack — рекламные баннеры, карточки товаров и анимация",
      "Кейсы дизайнера Wiwentrack: баннеры для таргета, карточки товаров для Wildberries и Ozon, анимационные ролики и видеообложки. Задача, решение и что вы получаете.",
      "cases.html", crumbs=cr, ld=[cases_ld]) + header("cases") + f'''
<main id="main">
  {page_hero(cr, "Кейсы <em>и форматы</em>", "Какие задачи решают баннеры, карточки товаров и анимация — и что вы получаете на выходе.")}
  <section class="on-ink" style="padding-bottom:40px"><div class="wrap">{"".join(case_full(c) for c in CASES)}</div></section>
  <section class="sec on-paper center"><div class="wrap">
    <h2>Нужен такой же <em>дизайн?</em></h2>
    <p class="lead">Расскажите о задаче — предложу формат и отвечу в течение двух часов.</p>
    <div class="btns"><a class="btn btn--red" href="index.html#order" data-open-modal="cases">Заказать дизайн {ico("arrow")}</a><a class="btn" href="{TG_DM}" target="_blank" rel="noopener">Написать в Telegram</a></div>
  </div></section>
</main>
''' + tail())

# ================================================================== ОТЗЫВЫ
cr = [("index.html", "Главная"), ("reviews.html", "Отзывы")]
write("reviews.html", head("Отзывы о Wiwentrack — дизайн баннеров, карточек и анимации",
      "Отзывы клиентов о работе дизайнера Wiwentrack: рекламные баннеры, карточки товаров и анимационные видео. Со ссылками на авторов.",
      "reviews.html", crumbs=cr, reviews=True) + header("reviews") + f'''
<main id="main">
  {page_hero(cr, "Отзывы", f'Публикую отзывы со ссылками на авторов. Больше — в моём <a href="{TG_CH}" target="_blank" rel="noopener">Telegram-канале</a>.')}
  <section class="sec on-paper"><div class="wrap">{reviews_block()}</div></section>
</main>
''' + tail())

# ================================================================== КОНТАКТЫ
cr = [("index.html", "Главная"), ("contacts.html", "Контакты")]
contact_ld = {"@context": "https://schema.org", "@type": "ContactPage", "name": "Контакты Wiwentrack", "url": url_of("contacts.html")}
write("contacts.html", head("Контакты Wiwentrack — заказать баннер, карточку товара или анимацию",
      "Как заказать дизайн у Wiwentrack: пишите в Telegram @wiwentrack — обсудим задачу, сроки и стоимость. Ещё YouTube и Telegram-канал. Ответ за 2 часа.",
      "contacts.html", crumbs=cr, ld=[contact_ld]) + header("contacts") + f'''
<main id="main">
  {page_hero(cr, "Свяжитесь <em>со мной</em>", "Задачу, сроки и стоимость обсуждаем в Telegram. Отвечаю в течение двух часов.")}
  <section class="sec on-ink"><div class="wrap links-grid">{big_links()}{qr_card()}</div></section>
  <section class="sec on-paper" id="order">{order_block("contacts", "c", "Или оставьте <em>заявку</em>")}</section>
</main>
''' + tail())

# ================================================================== ПОЛИТИКА
cr = [("index.html", "Главная"), ("privacy.html", "Политика конфиденциальности")]
write("privacy.html", head("Политика конфиденциальности — Wiwentrack",
      "Политика обработки персональных данных сайта Wiwentrack: какие данные мы получаем через форму заявки, зачем и как их защищаем.",
      "privacy.html", crumbs=cr) + header("") + f'''
<main id="main">
  {page_hero(cr, 'Политика <em>конфиденциальности</em>', "Редакция от 18 декабря 2026 г.").replace('<h1>', '<h1 style="font-size:clamp(2.4rem,6vw,5rem)">')}
  <section class="sec on-ink"><div class="wrap prose">
    <h2>1. Общие положения</h2>
    <p>Настоящая политика описывает, как сайт Wiwentrack (далее — «Сайт», «мы») обрабатывает персональные данные посетителей. Оператор персональных данных — владелец Сайта, дизайнер Wiwentrack. Используя Сайт и отправляя формы, вы соглашаетесь с этой политикой.</p>
    <h2>2. Какие данные мы собираем</h2>
    <ul><li>Имя, номер телефона и имя пользователя в Telegram — когда вы заполняете форму заявки.</li>
      <li>Технические данные, которые браузер передаёт серверу автоматически (IP-адрес, тип браузера), — в журналах хостинга.</li></ul>
    <h2>3. Цели обработки</h2>
    <ul><li>Связаться с вами по заявке, обсудить задачу, сроки и стоимость.</li><li>Защищать Сайт от спама и злоупотреблений.</li></ul>
    <h2>4. Как передаются заявки</h2>
    <p>Данные из формы передаются в мессенджер Telegram (Telegram FZ-LLC) в личные сообщения аккаунта <a href="{TG_DM}" target="_blank" rel="noopener">@wiwentrack</a>. Сайт не использует cookie и сервисы веб-аналитики.</p>
    <h2>5. Передача третьим лицам</h2>
    <p>Мы не продаём и не передаём ваши данные третьим лицам, кроме случаев, предусмотренных законом, и сервисов, необходимых для работы Сайта (хостинг, мессенджер Telegram).</p>
    <h2>6. Хранение и защита</h2>
    <p>Данные хранятся не дольше, чем нужно для целей обработки, но не более 3 лет с момента последнего обращения. Мы принимаем организационные и технические меры для защиты данных от несанкционированного доступа.</p>
    <h2>7. Ваши права</h2>
    <p>Вы вправе запросить сведения о своих данных, потребовать их уточнения или удаления и отозвать согласие на обработку. Для этого напишите в Telegram: <a href="{TG_DM}" target="_blank" rel="noopener">@wiwentrack</a>.</p>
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
  <section class="sec on-red center" style="padding-top:24px"><div class="wrap">
    <div style="text-align:left">{crumbs_html(cr)}</div>
    <figure style="margin:0"><img class="thanks-emblem" src="img/emblem.webp" alt="Логотип Wiwentrack" width="1100" height="611">
      <figcaption class="sr-only">Логотип Wiwentrack</figcaption></figure>
    <h1 style="margin-top:18px">Спасибо<span data-thanks-name></span>.</h1>
    <p class="lead">Как только заявка придёт мне в Telegram, отвечу в течение двух часов.</p>
    <div class="tg-step" data-tg-fallback hidden>
      <p><b>Последний шаг:</b> в Telegram открылся чат с @wiwentrack и готовым текстом заявки — нажмите «Отправить». Если чат не открылся, нажмите кнопку ниже.</p>
      <a class="btn btn--red" href="{TG_DM}" data-tg-fallback-link target="_blank" rel="noopener">{ico("tg")} Отправить заявку в Telegram</a>
    </div>
    <div class="btns"><a class="btn" href="{TG_DM}" target="_blank" rel="noopener">{ico("tg")} Написать @wiwentrack</a><a class="btn btn--light" href="index.html">На главную</a></div>
  </div></section>
  <section class="sec on-paper"><div class="wrap">
    <div class="sec__head"><h2>Пока <em>ждёте</em></h2></div>
    {big_links()}
  </div></section>
</main>
''' + tail(with_modal=False))

# ================================================================== 404
BASE_FIX_JS = "if(/^(localhost|127\\.0\\.0\\.1|(.+\\.)?wiwentrack\\.(ru|github\\.io))$/.test(location.hostname))document.write('<base href=\"/\">')"
base_fix = ('<!-- На сервере 404 может открыться по любому пути (/a/b/c) — тогда файлы берём от корня сайта -->\n'
            f'<script>{BASE_FIX_JS}</script>\n')
write("404.html", head("Страница не найдена (404) — Wiwentrack",
      "Такой страницы на сайте Wiwentrack нет. Вернитесь на главную, посмотрите кейсы или напишите мне в Telegram.",
      "404.html", robots="noindex, follow", scenes=True, canonical=False, extra_head=base_fix, inline_scripts=[BASE_FIX_JS]) + header("") + f'''
<main id="main">
  <section class="sec on-ink center" style="padding-top:30px"><div class="wrap">
    <div class="stage404" data-scene="crash" aria-hidden="true"><div class="poster-img">404</div></div>
    <h1 style="font-size:clamp(2.2rem,5vw,4rem)">Здесь <em>ничего нет</em></h1>
    <p class="lead muted">Страница переехала или в ссылке ошибка. Вот куда можно вернуться:</p>
    <div class="btns"><a class="btn btn--red" href="index.html">На главную {ico("arrow")}</a><a class="btn btn--light" href="cases.html">Кейсы</a><a class="btn btn--light" href="{TG_DM}" target="_blank" rel="noopener">{ico("tg")} Написать мне</a></div>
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
