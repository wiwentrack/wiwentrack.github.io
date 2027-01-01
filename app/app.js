/* =========================================================
   WIWENTRACK — приложение внутри Telegram-бота.
   Разметка и тексты: _build/miniapp.py и _build/content.py
   Данные приложение никуда не отправляет само: заявку передаёт Telegram.
   ========================================================= */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
  var USER = document.body.dataset.tg, TG_WEB = 'https://web.telegram.org';
  var root = document.documentElement;

  /* ---------- Связь с Telegram ----------
     Вместо чужого скрипта с telegram.org: тот же протокол, но только нужные команды. */
  var tg = (function () {
    var params = new URLSearchParams(location.hash.slice(1)), framed = window.parent !== window, on = {};
    var native = window.TelegramWebviewProxy, inside = !!native || (framed && params.has('tgWebAppPlatform'));
    function send(type, data) {
      if (native) native.postEvent(type, JSON.stringify(data === undefined ? '' : data));
      else if (inside) window.parent.postMessage(JSON.stringify({ eventType: type, eventData: data === undefined ? '' : data }), TG_WEB);
    }
    function receive(type, data) { if (Object.prototype.hasOwnProperty.call(on, type)) on[type](data || {}); }
    // телефон и компьютер зовут эти функции сами, веб-версия присылает сообщение
    window.Telegram = { WebView: { receiveEvent: receive } }; window.TelegramGameProxy = { receiveEvent: receive }; window.TelegramGameProxy_receiveEvent = receive;
    if (framed) window.addEventListener('message', function (e) {
      if (e.source !== window.parent || e.origin !== TG_WEB) return;
      var d; try { d = JSON.parse(e.data); } catch (x) { return; }
      if (d && typeof d.eventType === 'string') receive(d.eventType, d.eventData);
    });
    return { inside: inside, start: params.get('tgWebAppStartParam') || '', send: send, on: on };
  })();

  /* Приложение открыли внутри чужого сайта, а не Telegram: не показываем его */
  function foreignFrame() {
    if (window.parent === window) return false;
    var a = location.ancestorOrigins, top = a && a.length ? a[0] : (document.referrer ? new URL(document.referrer).origin : '');
    return top !== '' && top !== TG_WEB && top !== location.origin;
  }

  function buzz(kind) { tg.send('web_app_trigger_haptic_feedback', kind === 'ok' || kind === 'error' ? { type: 'notification', notification_type: kind === 'ok' ? 'success' : 'error' } : { type: 'selection_change' }); }
  function openLink(url) {
    var u = new URL(url); if (u.protocol !== 'https:') return;
    if (!tg.inside) window.open(u.href, '_blank', 'noopener');
    else if (u.hostname === 't.me') tg.send('web_app_open_tg_link', { path_full: u.pathname + u.search });
    else tg.send('web_app_open_link', { url: u.href });
  }

  // без невидимых и разворачивающих символов: ими подделывают строки заявки
  function clean(s, n) {
    s = String(s).replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u00ad\u061c\u200b\u200e\u200f\u2028-\u202e\u2060-\u206f\u3164\ufeff\ufff9-\ufffc]/g, ' ').replace(/[ \u00a0]+/g, ' ').replace(/\n{3,}/g, '\n\n');
    return Array.from(s).slice(0, n).join('').trim();
  }
  function rub(n) { return 'от ' + String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0₽'; }
  function store(v) { try { sessionStorage.setItem('ww_app', JSON.stringify(v)); } catch (e) { } }
  function stored() { try { return JSON.parse(sessionStorage.getItem('ww_app')) || {}; } catch (e) { return {}; } }

  function app() {
    var query = new URLSearchParams(location.search), boxes = $$('input[name="service"]'), keys = boxes.map(function (b) { return b.value; });
    var form = $('[data-order]'), task = form.elements.task, err = $('[data-err]'), done = $('[data-done]'), view = 'services', from = '';
    var direct = tg.inside && query.get('kb') === '1'; // открыли кнопкой под полем ввода: заявку можно передать боту напрямую

    /* ---------- Меню: четыре раздела ---------- */
    var views = $$('.view'), tabs = $$('.tabs [data-view]');
    function show(name) {
      if (!views.some(function (v) { return v.id === name; })) return;
      view = name; views.forEach(function (v) { v.hidden = v.id !== name; });
      tabs.forEach(function (t) { if (t.dataset.view === name) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current'); });
      window.scrollTo(0, 0); tg.send('web_app_setup_back_button', { is_visible: name !== 'services' });
      if (name === 'services') jump(now, true);
    }
    tabs.forEach(function (t) { t.addEventListener('click', function () { buzz(); if (view === 'order' && t.dataset.view === 'order') back(); show(t.dataset.view); }); });
    tg.on.back_button_pressed = function () { if (!done.hidden) back(); else show('services'); };

    /* ---------- Услуги на круге: листаются пальцем, верхний ряд переключает сразу ---------- */
    var track = $('[data-track]'), slides = $$('.slide', track), names = $$('.dock button'), offers = $$('.offer'), now = 0, raf = 0, aim = -1;
    function pick(i) {
      if (i === now) return; now = i;
      names.forEach(function (b, k) { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      offers.forEach(function (o, k) { o.hidden = k !== i; });
    }
    function paint() { // предмет, который уезжает, чуть уменьшается и поворачивается, как на круге
      raf = 0; var w = track.clientWidth, x = track.scrollLeft; if (!w) return;
      slides.forEach(function (s, k) { var d = Math.max(-1, Math.min(1, k - x / w)); s.style.setProperty('--d', d.toFixed(3)); s.style.setProperty('--a', Math.abs(d).toFixed(3)); });
      var i = Math.round(x / w); if (aim >= 0 && i !== aim) return; aim = -1; if (i !== now) { pick(i); buzz(); }
    }
    function jump(i, fast) { aim = fast ? -1 : i; pick(i); track.scrollTo({ left: i * track.clientWidth, behavior: fast || REDUCED.matches ? 'instant' : 'smooth' }); if (!raf) raf = requestAnimationFrame(paint); }
    track.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(paint); }, { passive: true });
    track.addEventListener('pointerdown', function () { aim = -1; });
    new ResizeObserver(function () { if (view === 'services') jump(now, true); }).observe(track);
    names.forEach(function (b, i) {
      b.addEventListener('click', function () { buzz(); jump(i); });
      b.addEventListener('keydown', function (e) { var s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!s) return; e.preventDefault(); var n = (i + s + names.length) % names.length; jump(n); names[n].focus(); });
    });

    /* ---------- Заказ ---------- */
    function chosen() { return boxes.filter(function (b) { return b.checked; }); }
    function set(key, on) { var b = boxes[keys.indexOf(key)]; if (b) { b.checked = on; refresh(); } }
    function refresh() {
      var list = chosen(), sum = list.reduce(function (a, b) { return a + Number(b.dataset.from); }, 0), talk = list.some(function (b) { return b.dataset.from === '0'; }), count = $('[data-count]');
      count.textContent = list.length; count.hidden = !list.length;
      $('[data-sum]').textContent = sum ? rub(sum) : talk ? 'обсудим' : '—';
      $('[data-sum-note]').textContent = (talk && sum ? 'Плюс монтаж: его цену обсудим. ' : '') + 'Точную сумму назову в переписке до начала.';
$('[data-hint]').textContent = list.length ? (list.length > 1 ? 'Что написать:\n' : 'Напишите: ') + list.map(function (b) { return (list.length > 1 ? b.dataset.name.split(' ')[0] + ': ' : '') + b.dataset.brief; }).join('\n') : 'Пара предложений и ссылки на примеры, которые вам нравятся.';
      offers.forEach(function (o, i) { var on = boxes[i].checked; $('[data-toggle] span', o).textContent = on ? 'Оформить заказ' : 'Добавить в заказ'; $('[data-drop]', o).hidden = !on; });
      store({ s: list.map(function (b) { return b.value; }), t: task.value });
      tg.send('web_app_setup_closing_behavior', { need_confirmation: task.value.trim().length > 20 }); // не потерять набранный текст случайным свайпом
    }
    $$('[data-toggle]').forEach(function (b) { b.addEventListener('click', function () { var k = b.dataset.toggle; buzz(); if (boxes[keys.indexOf(k)].checked) { back(); show('order'); } else set(k, true); }); });
    $$('[data-drop]').forEach(function (b) { b.addEventListener('click', function () { buzz(); set(b.dataset.drop, false); $('[data-toggle]', b.parentNode).focus(); }); });
    $$('[data-want]').forEach(function (b) { b.addEventListener('click', function () { buzz(); set(b.dataset.want, true); back(); show('order'); }); });
    form.addEventListener('change', function (e) { if (e.target.name === 'service') buzz(); err.textContent = ''; refresh(); });
    task.addEventListener('input', refresh);
    task.addEventListener('focus', function () { root.classList.add('is-typing'); }); task.addEventListener('blur', function () { root.classList.remove('is-typing'); });

    function text(list, words) {
      var sum = list.reduce(function (a, b) { return a + Number(b.dataset.from); }, 0), lines = ['Здравствуйте! Заявка из бота Wiwentrack'];
      if (list.length) lines.push('', 'Нужно:', list.map(function (b) { return '• ' + b.dataset.name + (b.dataset.from !== '0' ? ', ' + rub(Number(b.dataset.from)) : ', цену обсудим'); }).join('\n'));
      if (sum && list.length > 1) lines.push('Итого: ' + rub(sum));
      if (words) lines.push('', 'Задача: ' + words);
      return lines.join('\n');
    }
    function finish(title, body, link) {
      form.hidden = true; done.hidden = false; $('[data-done-title]').textContent = title; $('[data-done-text]').textContent = body; $('[data-done-link]').href = link; window.scrollTo(0, 0); done.focus({ preventScroll: true });
    }
    function back() { form.hidden = false; done.hidden = true; }
    form.addEventListener('submit', function (e) {
      e.preventDefault(); var list = chosen(), words = clean(task.value, 1000), stop = function (m, el) { err.textContent = m; buzz('error'); el.focus(); };
      if (!list.length && words.length < 3) return stop('Отметьте услугу или напишите, что нужно.', boxes[0]);
      if (!form.elements.agree.checked) return stop('Поставьте галочку о согласии: без неё я не могу принять заявку.', form.elements.agree);
      err.textContent = ''; buzz('ok');
      var link = 'https://t.me/' + USER + '?text=' + encodeURIComponent(text(list, words));
      tg.send('web_app_setup_closing_behavior', { need_confirmation: false });
      if (direct) {
        var data = { v: 1, s: list.map(function (b) { return b.value; }), t: words, f: from }, size = function () { return new TextEncoder().encode(JSON.stringify(data)).length; };
        while (size() > 4000) data.t = Array.from(data.t).slice(0, -20).join(''); // предел Telegram: 4096 байт
        finish('Заявка ушла в бот', 'Окно закроется само, а бот пришлёт подтверждение. Если этого не произошло, отправьте заявку через чат.', link);
        tg.send('web_app_data_send', { data: JSON.stringify(data) });
      } else {
        finish('Остался один шаг', 'Открылся чат с @' + USER + ' и готовым текстом: нажмите там «Отправить». Если чат не открылся, вот кнопка.', link);
        openLink(link);
      }
    });
    $('[data-again]').addEventListener('click', function () { back(); window.scrollTo(0, 0); });

    /* ---------- Ссылки и «Поделиться» ---------- */
    document.addEventListener('click', function (e) { var a = e.target.closest('a[target="_blank"]'); if (a && tg.inside) { e.preventDefault(); openLink(a.href); } });
    $('[data-share]').addEventListener('click', function (e) { openLink('https://t.me/share/url?url=' + encodeURIComponent(e.currentTarget.dataset.share) + '&text=' + encodeURIComponent('Логотипы, сайты, карточки товаров и монтаж от Wiwentrack')); });

    /* ---------- Ролик идёт, только пока он на экране ---------- */
    (function () {
      var box = $('[data-reel]'), video = $('video', box), btn = $('button', box), wanted = !REDUCED.matches, seen = false;
      function sync() { if (wanted && seen) { var p = video.play(); if (p) p.catch(function () { }); } else video.pause(); }
      btn.addEventListener('click', function () { wanted = video.paused; seen = true; sync(); });
      ['play', 'pause'].forEach(function (n) { video.addEventListener(n, function () { box.classList.toggle('is-on', !video.paused); btn.setAttribute('aria-label', video.paused ? 'Включить ролик' : 'Остановить ролик'); }); });
      new IntersectionObserver(function (en) { seen = en[en.length - 1].isIntersecting; sync(); }, { threshold: 0.35 }).observe(box);
    })();

    /* ---------- Начало: черновик, ссылка вида ?startapp=yt_logo, раздел из кнопки бота ---------- */
    if (direct) $('[data-how]').textContent = 'Заявка придёт мне прямо из бота. Отвечу вам в Telegram.';
    var saved = stored(); if (Array.isArray(saved.s)) saved.s.forEach(function (k) { var b = boxes[keys.indexOf(k)]; if (b) b.checked = true; }); if (typeof saved.t === 'string') task.value = saved.t.slice(0, 1000);
    (tg.start + '_' + (query.get('from') || '') + '_' + (query.get('s') || '')).split('_').forEach(function (p) {
      var i = keys.indexOf(p); if (i >= 0) { boxes[i].checked = true; now = -1; pick(i); } else if (/^[a-z0-9-]{1,24}$/i.test(p)) from = p;
    });
    refresh(); show(query.get('view') || 'services'); if (view === 'services') jump(now, true);
    root.classList.add('is-ready');
  }

  /* ---------- Московское время ---------- */
  function clock() {
    var out = $('[data-clock]'), f = new Intl.DateTimeFormat('ru-RU', { timeZone: 'Europe/Moscow', hour: '2-digit', minute: '2-digit' });
    function run() { out.textContent = ', сейчас ' + f.format(new Date()); } run(); setInterval(run, 15000);
  }

  function insets(name) { return function (d) { ['top', 'bottom'].forEach(function (k) { var n = Number(d[k]); if (n >= 0 && n < 200) root.style.setProperty('--' + name + '-' + k, n + 'px'); }); }; }
  function start() {
    if (foreignFrame()) { var a = document.createElement('a'); a.className = 'nojs'; a.href = $('[data-share]').dataset.share; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Открыть бота Wiwentrack в Telegram'; document.body.replaceChildren(a); return; }
    root.classList.add('js');
    tg.on.safe_area_changed = insets('sa'); tg.on.content_safe_area_changed = insets('ca');
    if (window.parent !== window) tg.send('iframe_ready', {});
    tg.send('web_app_request_safe_area'); tg.send('web_app_request_content_safe_area');
    tg.send('web_app_set_header_color', { color: '#0b0b0d' }); tg.send('web_app_set_background_color', { color: '#0b0b0d' }); tg.send('web_app_set_bottom_bar_color', { color: '#0b0b0d' });
    tg.send('web_app_setup_swipe_behavior', { allow_vertical_swipe: false }); tg.send('web_app_expand');
    app(); tg.send('web_app_ready'); setTimeout(clock, 60);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
