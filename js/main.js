/* =========================================================
   WIWENTRACK — main.js
   ========================================================= */
(function () {
  'use strict';

  var CONFIG = {
    TG_USERNAME: 'wiwentrack', // Telegram-аккаунт, в который приходят заявки
    THANKS_URL: 'thanks.html'
  };
  var TG_BASE = 'https://t.me/' + CONFIG.TG_USERNAME;
  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function leadText(d) {
    var lines = ['Здравствуйте! Заявка с сайта Wiwentrack', '', 'Имя: ' + (d.name || '—'), 'Телефон: ' + (d.phone || '—')];
    if (d.telegram) lines.push('Telegram: ' + d.telegram);
    if (d.topic) lines.push('Нужно: ' + d.topic);
    return lines.join('\n');
  }
  function store(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { } }
  function read(k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function digits(s) { return s.replace(/\D/g, ''); }

  /* ---------- Меню ---------- */
  function menu() {
    var burger = $('.burger'), nav = $('#nav');
    if (!burger || !nav) return;
    var set = function (open) { burger.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open); };
    burger.addEventListener('click', function () { set(burger.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { set(false); burger.focus(); } });
  }

  /* ---------- Окно заявки ---------- */
  function modalWindow() {
    var modal = $('#lead-modal'), lastFocus = null;
    if (!modal) return; // без окна кнопки остаются обычными ссылками на форму
    function open(src, topic) {
      lastFocus = document.activeElement;
      modal.hidden = false;
      $('input[name="source"]', modal).value = src || 'modal';
      if (topic) $('select[name="topic"]', modal).value = topic;
      document.body.style.overflow = 'hidden';
      $('input[name="name"]', modal).focus();
    }
    function close() {
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    }
    $$('[data-open-modal]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); open(b.getAttribute('data-open-modal'), b.getAttribute('data-topic')); });
    });
    modal.addEventListener('mousedown', function (e) { if (e.target === modal) close(); });
    $('.modal__x', modal).addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (modal.hidden) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab') return; // фокус не уходит за пределы окна
      var f = $$('button, a[href], input, select', modal).filter(function (el) { return el.offsetParent !== null; });
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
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
    return el.value.trim().length > 0;
  }
  function leadForm(form) {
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
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = String(v).trim(); });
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

  /* ---------- Три формата: переключатель работ ---------- */
  function formats() {
    var box = $('[data-formats]');
    if (!box) return;
    var tabs = $$('[role="tab"]', box), video = $('video', box), play = $('[data-play]', box), wanted = !REDUCED, seen = false;
    function sync() { // ролик идёт, только когда его видно и человек не нажал паузу
      var on = wanted && seen && !video.closest('[hidden]');
      if (on) { video.muted = true; var p = video.play(); if (p) p.catch(function () { }); } else video.pause();
    }
    function show(i) {
      tabs.forEach(function (t, k) {
        t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = k !== i;
      });
      sync();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(i); });
      t.addEventListener('keydown', function (e) {
        var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        var j = (i + step + tabs.length) % tabs.length;
        tabs[j].focus(); show(j);
      });
    });
    play.addEventListener('click', function () { wanted = video.paused; sync(); });
    ['play', 'pause'].forEach(function (n) {
      video.addEventListener(n, function () { play.classList.toggle('is-on', !video.paused); play.setAttribute('aria-label', video.paused ? 'Включить ролик' : 'Остановить ролик'); });
    });
    new IntersectionObserver(function (en) {
      seen = en[en.length - 1].isIntersecting;
      // подгружаем работы остальных вкладок заранее, чтобы переключались без мигания
      if (seen) $$('[hidden] img', box).forEach(function (im) { im.loading = 'eager'; });
      sync();
    }, { threshold: 0.2 }).observe(box);
  }

  /* ---------- Первый экран: логотип собирается из слоёв при прокрутке ----------
     Координаты — в кадре 1672 × 941. Матрица [a, b, c, d, e, f] — куда слой приходит в конце. */
  var BUILD = {
    front: [1, 0, 0, 1, 290, -84],
    frame: [1, 0, 0, 1, 0, 0],
    plate: [0.9005, -0.0364, 0.044, 1.1434, -440.7, 130.9]
  };
  function build() {
    var box = $('[data-build]');
    if (!box || REDUCED) return null;
    var pin = $('.hero__pin', box), view = $('.hero__view', box), stage = $('.hero__stage', box), move = $('.hero__move', box);
    var layers = Object.keys(BUILD).map(function (k) {
      var el = $('.layer--' + k, box), m = BUILD[k], x = Number(el.dataset.x), y = Number(el.dataset.y);
      return { el: el, m: [m[0], m[1], m[2], m[3], m[0] * x + m[2] * y + m[4] - x, m[1] * x + m[3] * y + m[5] - y] };
    });
    box.classList.add('is-live');
    var last = -1, lastW = 0;
    return function () {
      var r = box.getBoundingClientRect(), w = stage.clientWidth;
      if (r.bottom < 0) return;
      var p = Math.min(1, Math.max(0, window.scrollY / (r.height - pin.offsetHeight)) / 0.82);
      p = p * p * (3 - 2 * p);
      if (Math.abs(p - last) < 0.0005 && w === lastW) return;
      last = p; lastW = w;
      // собранный знак занимает 681 × 803 из кадра — увеличиваем его, пока помещается
      var u = w / 1672, fit = Math.min(view.clientHeight / (840 * u), view.clientWidth / (760 * u)), zoom = 1 + p * (Math.min(fit, 1.7) - 1);
      box.style.setProperty('--q', p.toFixed(4));
      move.style.transform = 'scale(' + zoom.toFixed(4) + ') translate(' + (94 * u * p).toFixed(2) + 'px,' + (-21 * u * p).toFixed(2) + 'px)';
      layers.forEach(function (l) {
        var m = l.m;
        l.el.style.transform = 'matrix(' + [1 + (m[0] - 1) * p, m[1] * p, m[2] * p, 1 + (m[3] - 1) * p, m[4] * u * p, m[5] * u * p].map(function (v) { return v.toFixed(5); }).join(',') + ')';
      });
    };
  }

  /* ---------- Всё, что зависит от прокрутки, — один обработчик на кадр ---------- */
  function onScrollEffects() {
    var bar = $('.progress i'), top = $('.totop'), assemble = build(), ticking = false;
    function run() {
      ticking = false;
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      if (assemble) assemble(); // сначала все измерения, потом изменения — без лишнего пересчёта страницы
      if (bar) bar.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
      if (top) top.classList.toggle('is-on', y > 800);
    }
    function ask() { if (!ticking) { ticking = true; requestAnimationFrame(run); } }
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }); });
    run();
  }

  /* ---------- Первый экран: слои сдвигаются за курсором, ближние сильнее ---------- */
  function parallax() {
    var hero = $('.hero__pin');
    if (!hero || REDUCED || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var set = function (x, y) { hero.style.setProperty('--px', x); hero.style.setProperty('--py', y); };
    hero.addEventListener('pointermove', function (e) {
      set((e.clientX / hero.clientWidth * 2 - 1).toFixed(3), (e.clientY / hero.clientHeight * 2 - 1).toFixed(3));
    });
    hero.addEventListener('pointerleave', function () { set(0, 0); });
  }

  /* ---------- Плавающие кнопки не закрывают первый экран, форму и подвал ---------- */
  function floating() {
    var fab = $('.fab'), mbar = $('.mbar'), top = $('.totop'), seen = {};
    function watch(sel, key, threshold) {
      var el = $(sel); if (!el) return;
      new IntersectionObserver(function (en) {
        seen[key] = en[en.length - 1].isIntersecting;
        var low = seen.form || seen.footer;
        if (fab) fab.classList.toggle('is-hidden', Boolean(low || seen.hero));
        if (top) top.classList.toggle('is-hidden', Boolean(low || seen.hero));
        if (mbar) mbar.classList.toggle('is-hidden', Boolean(low));
      }, { threshold: threshold }).observe(el);
    }
    watch('.hero__pin', 'hero', 0.35); watch('.order .form-box', 'form', 0.25); watch('.footer__bottom', 'footer', 0);
    var svc = $('#services'), link = $('.nav a[href$="#services"]');
    if (svc && link) new IntersectionObserver(function (en) { link.classList.toggle('is-active', en[en.length - 1].isIntersecting); }, { rootMargin: '-40% 0px -50% 0px' }).observe(svc);
  }

  /* ---------- 3D грузим последним: сначала страница, потом украшения ---------- */
  function scenes() {
    var src = document.body.dataset.sceneSrc, net = navigator.connection;
    if (!src || !$('[data-scene]') || !window.WebGL2RenderingContext || (net && net.saveData)) return;
    function add() { var s = document.createElement('script'); s.src = src; document.body.appendChild(s); }
    function later() { if (window.requestIdleCallback) requestIdleCallback(add, { timeout: 1200 }); else setTimeout(add, 200); }
    if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var parts = [menu, modalWindow, thanks, formats, onScrollEffects, parallax, floating, scenes];
    $$('input[type="tel"]').forEach(phoneMask);
    $$('form[data-lead-form]').forEach(leadForm);
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
    // ошибка в одном блоке не должна ломать остальные
    parts.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } });
  });
})();
