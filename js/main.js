/* =========================================================
   WIWENTRACK — main.js: меню, показ услуг, заявка в Telegram.
   Тексты и цены — в _build/content.py, 3D — в _build/stage/src/stage.js
   ========================================================= */
(function () {
  'use strict';

  var CONFIG = {
    TG_USERNAME: 'wiwentrack', // Telegram-аккаунт, в который приходят заявки
    THANKS_URL: 'thanks.html'
  };
  var TG_BASE = 'https://t.me/' + CONFIG.TG_USERNAME;
  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function leadText(d) {
    var lines = ['Здравствуйте! Заявка с сайта Wiwentrack', '', 'Нужно: ' + (d.topic || '—'), 'Имя: ' + (d.name || '—'), 'Телефон: ' + (d.phone || '—')];
    if (d.telegram) lines.push('Telegram: ' + d.telegram);
    return lines.join('\n');
  }
  function store(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { } }
  function read(k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function digits(s) { return s.replace(/\D/g, ''); }
  // текст из формы: без невидимых и разворачивающих символов (ими подделывают строки заявки) и не длиннее нужного
  function clean(s, n) {
    s = String(s).replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u200b\u200e\u200f\u2028-\u202e\u2060-\u206f\u3164\ufeff\ufff9-\ufffc]/g, ' ').replace(/\s+/g, ' ');
    return Array.from(s.slice(0, n * 4)).slice(0, n).join('').trim();
  }

  /* Сайт открыли внутри чужой страницы: прячем формы и кнопки, чтобы ими нельзя было управлять исподтишка */
  function framed() {
    if (window.self === window.top) return false;
    try { if (window.top.location.origin === location.origin) return false; } catch (e) { }
    var box = document.createElement('p'), a = document.createElement('a');
    box.className = 'framed'; a.className = 'btn btn--red'; a.href = location.href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Открыть сайт Wiwentrack';
    box.appendChild(a); document.body.replaceChildren(box); return true;
  }
  /* Переход между страницами могут прервать новым переходом — это не ошибка */
  ['pageswap', 'pagereveal'].forEach(function (n) {
    window.addEventListener(n, function (e) { var v = e.viewTransition, no = function () { }; if (v) { v.ready.catch(no); v.finished.catch(no); } });
  });
  /* Браузер выполняет только тот скрипт, адрес которого проверен здесь (правило Trusted Types) */
  function trusted(src) {
    var u = new URL(src, document.baseURI);
    if (u.origin !== location.origin || !/\/js\/stage\.js$/.test(u.pathname)) throw new Error('чужой скрипт');
    return u.href;
  }
  var TT = window.trustedTypes ? trustedTypes.createPolicy('ww', { createScriptURL: trusted }) : { createScriptURL: trusted };

  /* ---------- Меню ---------- */
  function menu() {
    var burger = $('.burger'), nav = $('#nav'), head = $('.header');
    var set = function (open) { burger.setAttribute('aria-expanded', String(open)); head.classList.toggle('is-open', open); document.documentElement.classList.toggle('is-locked', open); $$('main, .footer, .mbar').forEach(function (el) { el.inert = open; }); };
    burger.addEventListener('click', function () { set(burger.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && head.classList.contains('is-open')) { set(false); burger.focus(); } });
    window.matchMedia('(min-width: 861px)').addEventListener('change', function () { set(false); }); // телефон повернули — меню стало обычным рядом
  }

  /* ---------- Показ услуг на первом экране ----------
     Здесь выбор услуги, подписи и кнопки. Предметы крутит js/stage.js, они общаются событиями ww:*. Без 3D всё это работает поверх картинки. */
  function stage() {
    var box = $('[data-stage]'); if (!box) return;
    var tabs = $$('[role="tab"]', box), offers = $$('.offer', box), sides = $$('[data-side]', box), tip = $('[data-tip]', box), pins = $$('.pin', box), zoom = $('[data-zoom]', box), n = tabs.length, now = 0, open = null, raf = 0;
    var send = function (name, detail) { box.dispatchEvent(new CustomEvent(name, { detail: detail || {} })); };
    function close() { cancelAnimationFrame(raf); if (open) { open.setAttribute('aria-expanded', 'false'); open = null; tip.hidden = true; } }
    function go(i, focus) {
      i = (i + n) % n; if (i !== now) {
        now = i; box.dataset.now = i; close();
        tabs.forEach(function (t, k) { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
        offers.forEach(function (o, k) { o.hidden = k !== i; });
        sides.forEach(function (b) { $('span', b).textContent = $('b', tabs[(i + Number(b.dataset.side) + n) % n]).textContent; });
        send('ww:go', { i: i }); still(i);
      }
      document.body.dataset.topic = ($('[data-order]', offers[i]) || { dataset: {} }).dataset.order || '';
      if (focus) tabs[i].focus();
    }
    var flat = null;
    function still(i) { // пока 3D нет (или устройство его не тянет): пустая комната и снимок выбранного предмета
      if (box.classList.contains('is-live')) return;
      if (!flat) {
        var room = JSON.parse(box.dataset.stage).room; flat = document.createElement('div'); flat.className = 'stage__pic stage__still';
        [room[matchMedia('(max-aspect-ratio: 4/5)').matches ? 'tall' : 'wide'][0], ''].forEach(function (s) { var m = document.createElement('img'); m.alt = ''; if (s) m.src = s; flat.appendChild(m); });
        $('[data-poster]', box).after(flat); box.addEventListener('ww:live', function () { flat.remove(); });
      }
      flat.hidden = i === 0; flat.dataset.i = i; if (i) flat.lastChild.src = $(tabs[i].hash + ' img').src;
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function (e) { e.preventDefault(); go(i); });
      t.addEventListener('keydown', function (e) {
        var step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (step) { e.preventDefault(); go(now + step, true); }
        if (e.key === ' ') { e.preventDefault(); go(i); } if (e.key === 'Home') { e.preventDefault(); go(0, true); } if (e.key === 'End') { e.preventDefault(); go(n - 1, true); }
      });
    });
    $$('[data-step]', box).forEach(function (b) { b.addEventListener('click', function () { go(now + Number(b.dataset.step)); }); });
    sides.forEach(function (b) { b.addEventListener('click', function () { go(now + Number(b.dataset.side)); }); });

    pins.forEach(function (p) {
      p.addEventListener('click', function () {
        if (open === p) { close(); return; }
        close(); open = p; p.setAttribute('aria-expanded', 'true');
        tip.children[0].textContent = p.getAttribute('aria-label'); tip.children[1].textContent = p.dataset.text; tip.hidden = false; follow();
      });
    });
    function follow() { // подсказка держится у своей метки, пока предмет крутят
      if (!open) return; var a = box.getBoundingClientRect(), r = open.getBoundingClientRect(), x = r.left + r.width / 2 - a.left, y = r.top + r.height / 2 - a.top, w = tip.offsetWidth, h = tip.offsetHeight, right = x + 34 + w < a.width - 16;
      tip.style.setProperty('--x', Math.round(right ? x + 34 : Math.max(16, x - 34 - w)) + 'px'); tip.style.setProperty('--y', Math.round(Math.min(a.height - h - (a.height < 500 ? 12 : 120), Math.max(a.height < 500 ? 60 : 90, y - h / 2))) + 'px'); raf = requestAnimationFrame(follow);
    }
    $('.tip__x', tip).addEventListener('click', function () { var p = open; close(); if (p) p.focus({ preventScroll: true }); });
    box.addEventListener('ww:pin-off', function (e) { if (e.detail.pin === open) close(); });
    document.addEventListener('pointerdown', function (e) { if (open && !e.target.closest('.pin, [data-tip], [data-grab], [data-knob]')) close(); });

    function look(on) { box.classList.toggle('is-zoom', on); zoom.setAttribute('aria-pressed', String(on)); $('span', zoom).textContent = on ? 'Отдалить' : 'Приблизить'; send('ww:zoom', { on: on }); }
    zoom.addEventListener('click', function () { look(!box.classList.contains('is-zoom')); });
    $('[data-spin]', box).addEventListener('click', function () { close(); send('ww:spin'); });
    document.addEventListener('keydown', function (e) { if (e.key !== 'Escape' || !$('#lead-modal').hidden) return; if (open) { var p = open; close(); p.focus(); } else if (box.classList.contains('is-zoom')) look(false); });
    go(0);
  }

  /* ---------- Московское время рядом с «Отвечаю от 2 часов» ---------- */
  function clock() {
    var out = $$('[data-clock]'); if (!out.length) return;
    var f = new Intl.DateTimeFormat('ru-RU', { timeZone: 'Europe/Moscow', hour: '2-digit', minute: '2-digit' });
    function run() { var t = f.format(new Date()); out.forEach(function (el) { el.hidden = false; el.textContent = '. Сейчас ' + t; }); }
    run(); setInterval(run, 15000);
  }

  /* ---------- Окно заявки ---------- */
  function modalWindow() {
    var modal = $('#lead-modal'), lastFocus = null;
    if (!modal) return; // без окна кнопки остаются обычными ссылками на форму
    function lock(on) { // место полосы прокрутки сохраняем, чтобы страница не дёргалась вбок
      var root = document.documentElement, gap = window.innerWidth - root.clientWidth;
      root.style.setProperty('--sb', on ? gap + 'px' : '0px'); document.body.style.overflow = on ? 'hidden' : '';
    }
    function open(src, topic) {
      lastFocus = document.activeElement;
      modal.hidden = false;
      $('input[name="source"]', modal).value = src || 'modal';
      if (topic) $('select[name="topic"]', modal).value = topic;
      lock(true);
      if (window.matchMedia('(pointer: coarse)').matches) $('.modal__box', modal).focus({ preventScroll: true }); else $('input[name="name"]', modal).focus(); // на телефоне клавиатура сразу закрыла бы форму
    }
    function close() {
      modal.hidden = true; // исчезает плавно: переход описан в стилях
      lock(false);
      if (lastFocus) lastFocus.focus();
    }
    $$('[data-order]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); open('button', b.dataset.order || document.body.dataset.topic); }); });
    modal.addEventListener('mousedown', function (e) { if (e.target === modal) close(); });
    $('.modal__x', modal).addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (modal.hidden) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab') return; // фокус не уходит за пределы окна
      var f = $$('button, a[href], input, select', modal).filter(function (el) { return el.offsetParent !== null; });
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === $('.modal__box', modal))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------- Телефон ----------
     Без «+» номер считается российским: 8 912…, 912… → +7 (912)…
     С «+» (или 00) — любая страна. Для кодов из списка известны длина и разбивка на группы. */
  var PHONE = {
    '7': [3, 3, 2, 2],                                       // Россия, Казахстан
    '375': [2, 3, 2, 2], '380': [2, 3, 2, 2],                // Беларусь, Украина
    '998': [2, 3, 2, 2], '992': [2, 3, 2, 2], '996': [3, 3, 3], '993': [2, 2, 2, 2], // Узбекистан, Таджикистан, Киргизия, Туркмения
    '374': [2, 2, 2, 2], '994': [2, 3, 2, 2], '995': [3, 2, 2, 2], '373': [2, 3, 3]  // Армения, Азербайджан, Грузия, Молдавия
  };
  function parsePhone(v) {
    var plus = /^\s*\+/.test(v), d = digits(v);
    if (!plus && d.slice(0, 2) === '00') { plus = true; d = d.slice(2); }
    // вставили номер с кодом страны, но без плюса
    if (!plus && (d.length > 11 || (d.length === 11 && !/^[78]/.test(d)))) plus = true;
    if (plus ? /^89/.test(d) : d[0] === '8') d = '7' + d.slice(1); // привычная восьмёрка; кода +89 не бывает
    else if (!plus && d && d !== '0' && d[0] !== '7') d = '7' + d;
    var code = [1, 3].map(function (n) { return d.slice(0, n); }).filter(function (c) { return PHONE[c]; })[0] || '';
    var groups = PHONE[code], size = groups ? code.length + groups.reduce(function (a, b) { return a + b; }) : 15;
    d = d.slice(0, size);
    return {
      code: code, groups: groups, digits: d, plus: plus,
      ok: groups ? d.length === size && (code !== '7' || /^7[3-9]/.test(d)) : d.length >= 8 && d[0] !== '0'
    };
  }
  function formatPhone(v) {
    var p = parsePhone(v), rest = p.digits.slice(p.code.length);
    if (!p.digits) return p.plus ? '+' : '';
    if (p.digits === '0' && !p.plus) return '0'; // начало международного 00
    if (!p.groups) return '+' + p.digits;
    // разделитель ставим, только когда за ним уже есть цифра — иначе его нельзя стереть
    var r = '+' + p.code;
    p.groups.forEach(function (n, k) {
      var part = rest.slice(0, n); rest = rest.slice(n);
      if (part) r += (k === 0 ? ' (' : k === 1 ? ') ' : '-') + part;
    });
    return r;
  }
  function phoneMask(inp) {
    inp.addEventListener('input', function (e) {
      if (/^delete/.test(e.inputType || '') && /^\+?7?$/.test(inp.value)) { inp.value = ''; return; }
      // курсор остаётся у той же цифры, даже если правят середину номера
      var before = digits(inp.value.slice(0, inp.selectionStart)).length, atEnd = inp.selectionStart === inp.value.length;
      inp.value = formatPhone(inp.value);
      if (atEnd) return;
      var pos = 0; for (var n = 0; pos < inp.value.length && n < before; pos++) if (/\d/.test(inp.value[pos])) n++;
      inp.setSelectionRange(pos, pos);
    });
  }

  /* ---------- Заявка → Telegram ---------- */
  function isValid(el) {
    if (el.type === 'checkbox') return el.checked;
    if (el.type === 'tel') return parsePhone(el.value).ok;
    return clean(el.value, 80).length > 0;
  }
  function fields(form) { var d = {}; new FormData(form).forEach(function (v, k) { d[k] = clean(v, 80); }); return d; }
  function preview(form) { // слева от формы видно сообщение, которое придёт в Telegram
    var box = form.closest('.order') && $('[data-preview]', form.closest('.order')); if (!box) return;
    box.replaceChildren.apply(box, leadText(fields(form)).split('\n').filter(Boolean).map(function (t) { var p = document.createElement('p'); p.textContent = t.replace(/ (с|в|на|и) /g, ' $1\u00a0'); return p; }));
  }
  function leadForm(form) {
    preview(form);
    var btn = $('button[type="submit"]', form), label = Array.prototype.slice.call(btn.childNodes);
    function mark(el, bad) {
      el.closest('.field, .agree').classList.toggle('is-error', bad);
      if (bad) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (btn.disabled) return;
      var bad = $$('[required]', form).filter(function (el) { var b = !isValid(el); mark(el, b); return b; });
      if (bad.length) { bad[0].focus(); return; }
      if (form.elements.website.value) return; // ловушка для ботов
      var data = fields(form);
      var link = TG_BASE + '?text=' + encodeURIComponent(leadText(data));
      store('ww_last_name', data.name); store('ww_last_link', link);
      btn.disabled = true; btn.textContent = 'Открываю Telegram…';
      window.open(link, '_blank', 'noopener'); // чат с готовым текстом
      location.href = CONFIG.THANKS_URL;
    });
    // вернулись кнопкой «Назад» — форма снова готова к отправке
    window.addEventListener('pageshow', function () { btn.disabled = false; btn.replaceChildren.apply(btn, label); });
    form.addEventListener('input', function (e) {
      var el = e.target, field = el.closest('.field');
      preview(form);
      if (!el.required) return;
      mark(el, false);
      if (field) field.classList.toggle('is-valid', isValid(el));
    });
  }

  /* ---------- Страница «Спасибо» ---------- */
  function thanks() {
    var slot = $('[data-thanks-name]'), box = $('[data-tg-fallback]');
    if (!slot) return;
    var name = read('ww_last_name'), link = read('ww_last_link');
    if (name) slot.textContent = ', ' + name.split(' ')[0];
    if (box && link.indexOf(TG_BASE + '?text=') === 0) { box.hidden = false; $('[data-tg-fallback-link]', box).href = link; }
  }

  /* ---------- Ролик: идёт, только пока он на экране ---------- */
  function reel() {
    $$('[data-video]').forEach(function (box) {
      var video = $('video', box), btn = $('button', box), wanted = !REDUCED.matches, seen = false;
      function sync() { if (wanted && seen) { video.muted = true; var p = video.play(); if (p) p.catch(function () { }); } else video.pause(); }
      btn.addEventListener('click', function () { wanted = video.paused; seen = true; sync(); });
      ['play', 'pause'].forEach(function (n) { video.addEventListener(n, function () { box.classList.toggle('is-on', !video.paused); btn.setAttribute('aria-label', video.paused ? 'Включить ролик' : 'Остановить ролик'); }); });
      new IntersectionObserver(function (en) { seen = en[en.length - 1].isIntersecting; sync(); }, { threshold: 0.35 }).observe(box);
    });
  }

  /* ---------- Шапка темнеет после первого экрана, кнопки снизу не закрывают форму и подвал ---------- */
  function floating() {
    var head = $('.header'), bar = $('.mbar'), top = $('.totop'), hero = $('.stage, .phead, .lost'), seen = {};
    function paint() { var on = !seen.hero && !seen.form && !seen.foot; bar.classList.toggle('is-on', on); top.classList.toggle('is-on', on); head.classList.toggle('is-solid', !seen.top); head.classList.toggle('has-bar', on); }
    function watch(el, key, opt) { if (el) new IntersectionObserver(function (en) { seen[key] = en[en.length - 1].isIntersecting; paint(); }, opt).observe(el); }
    seen.hero = seen.top = true;
    watch(hero, 'hero', { threshold: 0.25 }); watch($('.order__form'), 'form', { threshold: 0.15 }); watch($('.footer__end'), 'foot', {});
    function moved() { var t = window.scrollY < 24; if (t !== seen.top) { seen.top = t; paint(); } } // шапка темнеет, как только под неё заезжает текст
    window.addEventListener('scroll', moved, { passive: true });
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: REDUCED.matches ? 'auto' : 'smooth' }); });
    var price = $('#price'), link = $('.nav a[href$="#price"]');
    if (price && link) new IntersectionObserver(function (en) { if (en[en.length - 1].isIntersecting) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); }, { rootMargin: '-40% 0px -50% 0px' }).observe(price);
  }

  /* ---------- Ряд картинок, который на телефоне листают пальцем: с клавиатуры его тоже можно листать ---------- */
  function swipe() {
    $$('[data-swipe]').forEach(function (row) { new ResizeObserver(function () { if (row.scrollWidth > row.clientWidth + 4) row.tabIndex = 0; else row.removeAttribute('tabindex'); }).observe(row); });
  }

  /* ---------- 3D грузим последним: сначала страница, потом живые предметы ---------- */
  function live() {
    var main = $('[data-stage-src]'), net = navigator.connection;
    if (!main || !window.WebGL2RenderingContext || (net && net.saveData)) return still();
    function still() { var b = $('[data-stage]'); if (b) b.classList.add('is-static'); }
    function fast() { // без видеоускорения считать 3D пришлось бы процессору: остаётся картинка
      var gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }), x, i, name;
      if (!gl) return false;
      i = gl.getExtension('WEBGL_debug_renderer_info'); name = String(gl.getParameter(i ? i.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
      x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext();
      return !/swiftshader|llvmpipe|software|basic render/i.test(name);
    }
    function add() { if (!fast()) return still(); var s = document.createElement('script'); s.src = TT.createScriptURL(main.dataset.stageSrc); s.onerror = still; document.body.appendChild(s); }
    function later() { if (window.requestIdleCallback) requestIdleCallback(add, { timeout: 1200 }); else setTimeout(add, 200); }
    if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (framed()) return;
    $$('input[type="tel"]').forEach(phoneMask);
    $$('form[data-lead-form]').forEach(leadForm);
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
    // ошибка в одном блоке не должна ломать остальные
    [menu, stage, modalWindow, thanks, reel, swipe, floating, live].forEach(run);
    window.addEventListener('load', function () { setTimeout(run, 60, clock); }); // часовой пояс браузер подгружает долго, поэтому часы после загрузки
    function run(fn) { try { fn(); } catch (e) { console.error(e); } }
  });
})();
