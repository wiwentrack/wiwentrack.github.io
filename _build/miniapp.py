"""Мини-приложение для Telegram-бота: app/index.html и app/data.json (из него цены и тексты берёт сам бот).
Запускается вместе с сайтом: python3 _build/build.py"""
import json
from content import *

# connect-src 'none': приложение никуда не отправляет данные само, заявку передаёт Telegram
CSP = ("default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; media-src 'self'; connect-src 'none'; object-src 'none'; "
       "frame-src 'none'; worker-src 'none'; base-uri 'none'; form-action 'none'; require-trusted-types-for 'script'; trusted-types 'none'; upgrade-insecure-requests")

def build(write, asset, svg, I, esc):
    a = lambda p: "../" + asset(p)
    icon = {
      "services": svg('<ellipse cx="12" cy="17" rx="9" ry="3.6"/><path d="M8 13V5.5L12 3l4 2.5V13"/>'),
      "works": svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 16 5-5 4 4 3-3 6 5"/>'),
      "order": svg('<path d="M6 21V3.5M6 4.5h12.5l-3 4 3 4H6"/>'),
      "help": svg('<path d="M4 5h16v11h-8l-5 4v-4H4z"/><path d="M8.5 9.3h7M8.5 12.3h4"/>'),
      "ok": svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>'), "share": svg('<path d="M12 15V4M8 7.5 12 3.5l4 4M5 12v8h14v-8"/>'),
      "globe": svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'),
    }
    out = lambda url, text, cls="", more="": f'<a{f" class={chr(34)}{cls}{chr(34)}" if cls else ""} href="{url}" target="_blank" rel="noopener"{" " + more if more else ""}>{text}</a>'
    price = lambda s: s["price"] if s["from_"] else "цена в личке"

    dock = "".join(f'<button type="button" role="tab" id="tab-{s["key"]}" aria-controls="offer-{s["key"]}" aria-selected="{"false" if i else "true"}"{" tabindex=-1" if i else ""}>{s["short"]}</button>' for i, s in enumerate(SERVICES))
    slides = "".join(f'<div class="slide"><img src="{a(f"img/ex-{s["key"]}.webp")}" alt="" width="640" height="640" decoding="async"{" fetchpriority=high" if not i else ""}></div>' for i, s in enumerate(SERVICES))
    offers = "".join(f'''<div class="offer" id="offer-{s["key"]}" role="tabpanel" aria-labelledby="tab-{s["key"]}"{" hidden" if i else ""}>
      <h2>{s["short"]}</h2><p class="offer__price{"" if s["from_"] else " is-talk"}">{price(s)}</p><p class="offer__text">{s["row"]}</p>
      <div class="offer__go"><button class="btn btn--red" type="button" data-toggle="{s["key"]}"><span>Добавить в заказ</span></button><button class="offer__drop" type="button" data-drop="{s["key"]}" aria-label="Убрать из заказа: {esc(s["short"])}" hidden>{I["x"]}</button></div></div>''' for i, s in enumerate(SERVICES))
    picks = "".join(f'''<li><label class="pick"><input type="checkbox" name="service" value="{s["key"]}" data-from="{s["from_"] or 0}" data-name="{esc(s["name"])}" data-brief="{esc(BRIEF[s["key"]])}">
      <img src="{a(f"img/ex-{s["key"]}.webp")}" alt="" width="640" height="640" loading="lazy" decoding="async"><b>{s["name"]}</b><span class="pick__price">{price(s)}</span><i>{icon["ok"]}</i></label></li>''' for s in SERVICES)
    like = lambda key, text: f'<button class="btn btn--ink" type="button" data-want="{key}"><span>{text}</span></button>'
    cards = "".join(f'<img src="{a(f"img/work-card-{n}.webp")}" alt="{t}" width="960" height="1280" loading="lazy" decoding="async">' for n, t in ((1, "Первый слайд: стальной термос, 750 миллилитров"), (2, "Второй слайд: не течёт в сумке"), (3, "Третий слайд: размеры термоса")))
    steps = "".join(f"<li><h3>{t}</h3><p>{d}</p></li>" for t, d in [BOT_STEP] + STEPS[1:])
    faq = "".join(f"<details><summary>{q}</summary><p>{t}</p></details>" for q, t in FAQ)
    tabs = "".join(f'<button type="button" data-view="{k}"{" aria-current=page" if k == "services" else ""}>{icon[k]}<span>{n}</span>{"<em data-count hidden></em>" if k == "order" else ""}</button>' for k, n in (("services", "Услуги"), ("works", "Работы"), ("order", "Заказ"), ("help", "Поддержка")))

    write("app/index.html", f'''<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="{CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Заказать у Wiwentrack</title>
<meta name="description" content="Приложение бота Wiwentrack: услуги, цены, работы и заказ прямо в Telegram.">
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="#0b0b0d">
<link rel="icon" href="../img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="preload" href="../fonts/exo2-800i-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="../fonts/golos-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{a("app/app.css")}">
<script src="{a("app/app.js")}" defer></script>
</head>
<body data-tg="{TG_USER}">
<main>
<section class="view show" id="services" aria-label="Услуги">
  <div class="show__room"><img src="{a("img/room-tall-800.webp")}" srcset="{a("img/room-tall-800.webp")} 800w, {a("img/room-tall-1200.webp")} 1200w" sizes="(min-width: 560px) 560px, 110vw" alt="" width="800" height="1600" fetchpriority="high"></div>
  <div class="track" data-track tabindex="-1" aria-hidden="true">{slides}</div>
  <div class="show__shade"></div>
  <header class="show__top"><img src="{a("img/mark.webp")}" alt="Wiwentrack" width="336" height="187"><p class="clock"><b>Отвечаю от 2 часов</b><span>время московское<span data-clock></span></span></p></header>
  <h1 class="sr">Услуги и цены Wiwentrack</h1>
  <div class="dock" role="tablist" aria-label="Выберите услугу">{dock}</div>
  <div class="panel glass">{offers}</div>
</section>

<section class="view works" id="works" aria-labelledby="works-title">
  <h1 id="works-title">Работы</h1>
  <figure><img src="{a("img/logo-layers.webp")}" alt="Логотип Wiwentrack, разобранный на три слоя" width="1280" height="721" loading="lazy" decoding="async"><figcaption><h2>Логотип Wiwentrack</h2><p>Мой собственный знак: буквы, красная рамка и чёрное основание.</p>{like("logo", "Заказать логотип")}</figcaption></figure>
  <figure><img src="{a("img/work-site.webp")}" alt="Первый экран сайта Wiwentrack" width="1440" height="900" loading="lazy" decoding="async"><figcaption><h2>Мой сайт</h2><p>Комната и предметы собраны в Blender и крутятся прямо в браузере. {out(SITE + "/", "Открыть сайт")}</p>{like("site", "Заказать сайт")}</figcaption></figure>
  <figure><div class="fan" tabindex="0" role="group" aria-label="Три слайда карточки, листайте вбок">{cards}</div><figcaption><h2>Карточки товара</h2><p>Три слайда для маркетплейса. Термос придуман для примера.</p>{like("cards", "Заказать карточки")}</figcaption></figure>
  <figure><div class="reel" data-reel><video src="{a("img/work-video.mp4")}" poster="{a("img/work-video-poster.webp")}" width="540" height="960" muted loop playsinline preload="none" aria-label="Ролик про термос"></video><button type="button" aria-label="Включить ролик">{I["play"]}{I["pause"]}</button></div><figcaption><h2>Рекламный ролик</h2><p>Шесть секунд анимации о том же термосе. Тоже пример.</p>{like("montage", "Обсудить ролик")}</figcaption></figure>
</section>

<section class="view order" id="order" aria-labelledby="order-title">
  <form data-order novalidate>
    <h1 id="order-title">Ваш заказ</h1><p class="order__lead">Отметьте, что нужно. Можно несколько услуг сразу.</p>
    <ul class="picks">{picks}</ul>
    <div class="sheet">
      <label class="label" for="task">Расскажите о задаче</label>
      <p class="hint" id="task-hint" data-hint>Пара предложений и ссылки на примеры, которые вам нравятся.</p>
      <textarea id="task" name="task" rows="5" maxlength="1000" aria-describedby="task-hint order-err"></textarea>
      <div class="sum"><span>Итого</span><b data-sum>—</b><small data-sum-note>Точную сумму назову в переписке до начала.</small></div>
      <label class="agree"><input type="checkbox" name="agree"><i>{icon["ok"]}</i><span>Соглашаюсь с {out(SITE + "/privacy.html", "политикой конфиденциальности")} и обработкой персональных данных</span></label>
      <p class="err" id="order-err" role="alert" data-err></p>
      <button class="btn btn--red btn--wide" type="submit"><span>Отправить заявку</span></button>
      <p class="hint hint--end" data-how>Откроется чат со мной и готовым текстом: останется нажать «Отправить».</p>
    </div>
  </form>
  <div class="done" data-done hidden tabindex="-1">
    <img src="{a("img/ex-logo.webp")}" alt="" width="640" height="640" loading="lazy" decoding="async">
    <h1 data-done-title></h1><p data-done-text></p>
    <a class="btn btn--red btn--wide" data-done-link href="{TG_DM}" target="_blank" rel="noopener"><span>Открыть чат с заявкой</span></a>
    <button class="btn btn--line btn--wide" type="button" data-again><span>Вернуться к заказу</span></button>
  </div>
</section>

<section class="view help" id="help" aria-labelledby="help-title">
  <h1 id="help-title">Поддержка</h1>
  <div class="me"><img src="{a("img/ava.webp")}" alt="" width="96" height="96" decoding="async"><p><b>@{TG_USER}</b><span>{REPLY}</span></p>{out(TG_DM, f'{I["tg"]}<span>Написать @{TG_USER}</span>', "btn btn--red btn--wide")}</div>
  <h2>Как проходит заказ</h2><ol class="way">{steps}</ol>
  <h2>Вопросы</h2><div class="faq">{faq}</div>
  <h2>Рассказать другу</h2>
  <div class="share"><img src="{a("img/qr-bot.svg")}" alt="QR-код: бот @{BOT_USER}" width="200" height="200" loading="lazy"><div><p>Покажите код или отправьте ссылку: откроется этот бот.</p><button class="btn btn--ink" type="button" data-share="{BOT_URL}"><span>Поделиться</span></button></div></div>
  <ul class="find"><li>{out(TG_CH, f'{I["chan"]}<b>Telegram-канал</b><span>@wiwentrack_money</span>')}</li><li>{out(YT, f'{I["yt"]}<b>YouTube</b><span>@wiwentrack_money</span>')}</li><li>{out(SITE + "/", f'{icon["globe"]}<b>Сайт</b><span>{SITE.split("//")[1]}</span>')}</li></ul>
</section>
</main>
<nav class="tabs" aria-label="Меню">{tabs}</nav>
<noscript><p class="nojs">Приложению нужен JavaScript. Без него напишите мне: {out(TG_DM, "@" + TG_USER)}</p></noscript>
</body>
</html>
''')
    photo = lambda k: f"{SITE}/{asset(f'img/bot/{k}.jpg')}"
    write("app/data.json", json.dumps({
      "site": SITE, "app": SITE + "/app/", "bot": BOT_URL, "channel": TG_CH, "youtube": YT, "reply": REPLY, "banner": photo("banner"),
      "services": [{"key": s["key"], "name": s["name"], "short": s["short"], "price": s["price"], "from": s["from_"] or 0, "text": s["row"], "brief": BRIEF[s["key"]], "order": s["order"], "photo": photo(s["key"])} for s in SERVICES],
      "steps": [list(x) for x in [BOT_STEP] + STEPS[1:]], "faq": [list(x) for x in FAQ]}, ensure_ascii=False, indent=1) + "\n")
