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
  var SMALL = matchMedia('(max-width: 900px)');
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

  /* ---------- Первый экран: прокрутка ведёт 3D-сцену ----------
     0–0,4 слои сходятся; 0,4–0,8 камера отъезжает; 0,75–1 сцена уходит в белую рамку */
  function story() {
    var box = $('[data-story]');
    if (!box) return null;
    var frame = $('.story__frame', box), small = SMALL;
    if (!REDUCED) box.classList.add('is-live');
    var last = -1, ease = function (a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    return function (y, vh) {
      var way = small.matches ? vh * 0.62 : box.offsetHeight - vh, p = Math.min(1, Math.max(0, y / Math.max(1, way)));
      if (p === last) return;
      last = p;
      window.dispatchEvent(new CustomEvent('ww:hero', { detail: p }));
      if (small.matches || REDUCED) return;
      var inset = ease(0.75, 1, p) * 24, back = ease(0.42, 0.78, p) * 2.7;
      frame.style.setProperty('--inset', inset.toFixed(2) + 'px');
      frame.style.setProperty('--fit', Math.max(1 - inset * 2 / window.innerWidth, 1 - inset * 2 / vh).toFixed(5));
      frame.style.setProperty('--fall', (14 / (14 + back)).toFixed(5));
    };
  }

  /* ---------- Дорожка ролика в стеклянной карточке ---------- */
  function reel() {
    var box = $('[data-reel]');
    if (!box) return;
    for (var i = 0; i < 34; i++) {
      var s = document.createElement('span'), a = 0.2 + ((i * 53 + i * i * 7) % 70) / 100, b = 0.2 + ((i * 29 + i * i * 11 + 40) % 80) / 100;
      s.style.setProperty('--a', a.toFixed(2)); s.style.setProperty('--b', b.toFixed(2)); s.style.setProperty('--t', (1.6 + (i * 7 % 12) / 8).toFixed(2) + 's'); s.style.setProperty('--w', (-i * 0.21).toFixed(2) + 's');
      box.appendChild(s);
    }
  }

  /* ---------- Счётчики и строки заголовка ---------- */
  function facts() {
    var title = $('[data-lines]'), box = $('[data-facts]');
    if (!box || REDUCED) return;
    var nums = $$('[data-count]', box).map(function (el) { return { el: el, to: Number(el.textContent) }; });
    title.classList.add('js-lines');
    new IntersectionObserver(function (en, io) { if (en[0].isIntersecting) { title.classList.add('is-in'); io.disconnect(); } }, { threshold: 0.3 }).observe(title);
    new IntersectionObserver(function (en, io) {
      if (!en[0].isIntersecting) return;
      io.disconnect(); var t0 = 0;
      requestAnimationFrame(function step(now) {
        t0 = t0 || now; var t = Math.min(1, (now - t0) / 1200);
        nums.forEach(function (n) { n.el.textContent = Math.round(n.to * (1 - (1 - t) * (1 - t))); });
        if (t < 1) requestAnimationFrame(step);
      });
    }, { threshold: 0.35 }).observe(box);
  }

  /* ---------- Каталог: «Показать все работы» ---------- */
  function catalog() {
    var btn = $('[data-more]'), list = $('#items');
    if (!btn) return;
    var extra = $$('.is-extra', list);
    function set(open) {
      btn.setAttribute('aria-expanded', String(open)); btn.textContent = open ? 'Свернуть' : 'Показать все работы';
      list.classList.toggle('is-short', !open); extra.forEach(function (li) { li.inert = !open; });
    }
    btn.hidden = false; set(false);
    btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
  }

  /* ---------- Всё, что зависит от прокрутки, — один обработчик на кадр ---------- */
  function onScrollEffects() {
    var head = $('.header'), top = $('.totop'), tell = story(), box = $('[data-story]'), ticking = false;
    function run() {
      ticking = false;
      var y = window.scrollY, vh = window.innerHeight, edge = !box ? 90 : SMALL.matches ? 24 : box.offsetHeight - 90; // сначала измерения, потом изменения
      if (tell) tell(y, vh);
      if (head) { head.classList.toggle('is-past', y > edge); head.classList.toggle('is-away', Boolean(box) && !SMALL.matches && y > (box.offsetHeight - vh) * 0.72 && y <= edge); }
      if (top) top.classList.toggle('is-on', y > Math.max(800, edge));
    }
    function ask() { if (!ticking) { ticking = true; requestAnimationFrame(run); } }
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    window.addEventListener('ww:ready', function () { ask(); });
    if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }); });
    run();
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
    watch('.story__pin, .phero', 'hero', 0.3); watch('.order .form-box', 'form', 0.25); watch('.footer__bottom', 'footer', 0);
    var svc = $('#services'), link = $('.nav a[href$="#services"]');
    if (svc && link) new IntersectionObserver(function (en) { if (en[en.length - 1].isIntersecting) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); }, { rootMargin: '-40% 0px -50% 0px' }).observe(svc);
  }

  /* ---------- 3D грузим последним: сначала страница, потом украшения ---------- */
  function scenes() {
    var src = document.body.dataset.sceneSrc, net = navigator.connection;
    if (!src || !$('[data-scene], [data-hero3d]') || !window.WebGL2RenderingContext || (net && net.saveData)) return;
    // видеоускорения нет — считать 3D пришлось бы процессору: страница тормозила бы, поэтому остаётся картинка
    function fast() {
      var gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }), x, i, name;
      if (!gl) return false;
      i = gl.getExtension('WEBGL_debug_renderer_info'); name = String(gl.getParameter(i ? i.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
      x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext();
      return !/swiftshader|llvmpipe|software|basic render/i.test(name);
    }
    function add() { if (!fast()) return; var s = document.createElement('script'); s.src = src; document.body.appendChild(s); }
    function later() { if (window.requestIdleCallback) requestIdleCallback(add, { timeout: 1200 }); else setTimeout(add, 200); }
    if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var parts = [menu, modalWindow, thanks, formats, reel, facts, catalog, onScrollEffects, floating, scenes];
    $$('input[type="tel"]').forEach(phoneMask);
    $$('form[data-lead-form]').forEach(leadForm);
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
    // ошибка в одном блоке не должна ломать остальные
    parts.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } });
  });
})();
