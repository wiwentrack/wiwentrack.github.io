/* =========================================================
   WIWENTRACK v2 — main.js
   ========================================================= */
(function () {
  'use strict';

  var CONFIG = {
    TG_USERNAME: 'Your_death15', // Telegram-аккаунт, в который приходят заявки
    THANKS_URL: 'thanks.html'
  };

  function leadText(d) {
    var lines = ['Здравствуйте! Заявка с сайта Wiwentrack', '', 'Имя: ' + (d.name || '—'), 'Телефон: ' + (d.phone || '—')];
    if (d.telegram) lines.push('Telegram: ' + d.telegram);
    if (d.topic) lines.push('Нужно: ' + d.topic);
    return lines.join('\n');
  }
  function tgLink(text) { return 'https://t.me/' + CONFIG.TG_USERNAME + '?text=' + encodeURIComponent(text); }
  function store(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { } }
  function read(k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } }

  document.addEventListener('DOMContentLoaded', function () {
    /* ---------- Меню ---------- */
    var burger = document.querySelector('.burger'), nav = document.getElementById('nav');
    if (burger && nav) {
      burger.addEventListener('click', function () {
        var open = burger.getAttribute('aria-expanded') === 'true';
        burger.setAttribute('aria-expanded', String(!open));
        nav.classList.toggle('is-open', !open);
      });
      nav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); });
      });
    }

    /* ---------- Окно заявки ---------- */
    var modal = document.getElementById('lead-modal'), lastFocus = null;
    function openModal(src, topic) {
      lastFocus = document.activeElement;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      var s = modal.querySelector('input[name="source"]'); if (s) s.value = src || 'modal';
      if (topic) { var sel = modal.querySelector('select[name="topic"]'); if (sel) sel.value = topic; }
      var first = modal.querySelector('input[name="name"]');
      if (first) setTimeout(function () { first.focus(); }, 60);
      document.body.style.overflow = 'hidden';
    }
    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    }
    document.querySelectorAll('[data-open-modal]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        var topic = b.getAttribute('data-topic');
        if (!modal) { // на странице без окна — подставляем тему в форму на странице
          if (topic) { var sel = document.querySelector('select[name="topic"]'); if (sel) sel.value = topic; }
          return;
        }
        e.preventDefault();
        openModal(b.getAttribute('data-open-modal'), topic);
      });
    });
    if (modal) {
      modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('.modal__x')) closeModal(); });
      document.addEventListener('keydown', function (e) {
        if (!modal.classList.contains('is-open')) return;
        if (e.key === 'Escape') { closeModal(); return; }
        if (e.key !== 'Tab') return; // фокус не уходит за пределы окна
        var f = Array.prototype.filter.call(modal.querySelectorAll('button, a[href], input:not([type=hidden]):not(.sr-only), select'), function (el) { return el.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });
    }

    /* ---------- Маска телефона ---------- */
    document.querySelectorAll('input[type="tel"]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var d = inp.value.replace(/\D/g, '');
        if (!d) { inp.value = ''; return; }
        if (d[0] === '8') d = '7' + d.slice(1);
        if (d[0] !== '7') d = '7' + d;
        d = d.slice(0, 11);
        var r = '+7';
        if (d.length > 1) r += ' (' + d.slice(1, 4);
        if (d.length >= 4) r += ') ' + d.slice(4, 7);
        if (d.length >= 7) r += '-' + d.slice(7, 9);
        if (d.length >= 9) r += '-' + d.slice(9, 11);
        inp.value = r;
      });
    });

    /* ---------- Заявка → Telegram ---------- */
    document.querySelectorAll('form[data-lead-form]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = true;
        form.querySelectorAll('[required]').forEach(function (el) {
          var box = el.closest('.field') || el.closest('.agree');
          var valid = el.type === 'checkbox' ? el.checked : el.value.trim().length > 0;
          if (el.type === 'tel' && valid) valid = el.value.replace(/\D/g, '').length === 11;
          if (box) box.classList.toggle('is-error', !valid);
          if (!valid) ok = false;
        });
        if (!ok) { var f = form.querySelector('.is-error input'); if (f) f.focus(); return; }
        var hp = form.querySelector('input[name="website"]'); if (hp && hp.value) return; // ловушка для ботов
        var data = {};
        new FormData(form).forEach(function (v, k) { if (k !== 'website' && k !== 'agree') data[k] = String(v).trim(); });
        var link = tgLink(leadText(data));
        store('ww_last_name', data.name || ''); store('ww_last_link', link); store('ww_sent', '1');
        var sb = form.querySelector('button[type="submit"]');
        if (sb) { sb.classList.add('is-busy'); sb.textContent = 'Открываю Telegram…'; }
        window.open(link, '_blank', 'noopener'); // чат с @Your_death15 с готовым текстом
        location.href = CONFIG.THANKS_URL;
      });
      form.querySelectorAll('input, select').forEach(function (el) {
        el.addEventListener('input', function () {
          var b = el.closest('.field') || el.closest('.agree'); if (b) b.classList.remove('is-error');
          var fld = el.closest('.field');
          if (fld && (el.name === 'name' || el.type === 'tel')) {
            var good = el.type === 'tel' ? el.value.replace(/\D/g, '').length === 11 : el.value.trim().length >= 2;
            fld.classList.toggle('is-valid', good);
          }
        });
        el.addEventListener('change', function () { var b = el.closest('.agree'); if (b) b.classList.remove('is-error'); });
      });
    });

    /* ---------- Страница «Спасибо» ---------- */
    var nameSlot = document.querySelector('[data-thanks-name]');
    if (nameSlot) {
      var n = read('ww_last_name'), link = read('ww_last_link');
      if (n) nameSlot.textContent = ', ' + n.split(' ')[0];
      var fb = document.querySelector('[data-tg-fallback]');
      if (fb && link && read('ww_sent') === '1') { fb.hidden = false; fb.querySelector('[data-tg-fallback-link]').href = link; }
    }

    /* ---------- Лента кейсов ---------- */
    var rail = document.querySelector('[data-rail-track]');
    document.querySelectorAll('[data-rail]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!rail) return;
        var card = rail.firstElementChild, step = card ? card.getBoundingClientRect().width + 18 : 320;
        rail.scrollBy({ left: step * Number(b.getAttribute('data-rail')), behavior: 'smooth' });
      });
    });
    if (rail) rail.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); rail.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * 320, behavior: 'smooth' }); }
    });

    /* ---------- 3D-витрина: вкладки форматов ---------- */
    var tabs = document.querySelectorAll('.tab[data-format]');
    var dataEl = document.getElementById('fmt-data');
    if (tabs.length && dataEl) {
      var fm = []; try { fm = JSON.parse(dataEl.textContent); } catch (e) { }
      var title = document.querySelector('[data-fmt-title]'), desc = document.querySelector('[data-fmt-desc]'), specs = document.querySelector('[data-fmt-specs]');
      var panel = document.getElementById('fmt-panel');
      var setFormat = function (i, fromScene) {
        var f = fm[i]; if (!f) return;
        tabs.forEach(function (t, k) { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
        title.textContent = f.t; desc.textContent = f.d;
        specs.innerHTML = '';
        f.s.forEach(function (p) {
          var d = document.createElement('div'), b = document.createElement('b'), s = document.createElement('span');
          b.textContent = p[0]; s.textContent = p[1]; d.appendChild(b); d.appendChild(s); specs.appendChild(d);
        });
        panel.setAttribute('aria-labelledby', tabs[i].id);
        if (!fromScene) document.dispatchEvent(new CustomEvent('ww:format', { detail: { index: i, user: true } }));
      };
      tabs.forEach(function (t, i) {
        t.addEventListener('click', function () { setFormat(i); });
        t.addEventListener('keydown', function (e) {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
          var j = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
          tabs[j].focus(); setFormat(j);
        });
      });
      // 3D-подиум сам листает форматы — синхронизируем текст
      document.addEventListener('ww:format-scene', function (e) { setFormat(e.detail.index, true); });
    }

    var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Шапка: сжатие и полоса прогресса прокрутки ---------- */
    var header = document.querySelector('.header'), bar = document.querySelector('.progress i'), ticking = false;
    function onScroll() {
      ticking = false;
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (bar) bar.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();

    /* ---------- Афиша: логотип и слово чуть смещаются за курсором ---------- */
    var poster = document.querySelector('.poster');
    if (poster && !REDUCED && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      poster.addEventListener('pointermove', function (e) {
        var r = poster.getBoundingClientRect();
        poster.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        poster.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      });
      poster.addEventListener('pointerleave', function () { poster.style.setProperty('--px', 0); poster.style.setProperty('--py', 0); });
    }

    /* ---------- Наклон карточек за курсором ---------- */
    if (!REDUCED && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      document.querySelectorAll('[data-tilt]').forEach(function (card) {
        card.addEventListener('pointermove', function (e) {
          var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          card.classList.add('tilting');
          card.style.setProperty('--ry', ((x - 0.5) * 7).toFixed(2) + 'deg');
          card.style.setProperty('--rx', ((0.5 - y) * 6).toFixed(2) + 'deg');
          card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
          card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        });
        card.addEventListener('pointerleave', function () {
          card.classList.remove('tilting');
          card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg');
        });
      });
    }

    /* ---------- Лента кейсов: полоса прогресса и стрелки ---------- */
    var railBar = document.querySelector('[data-rail-bar]');
    if (rail) {
      var railUpd = function () {
        var sw = rail.scrollWidth, cw = rail.clientWidth, sl = rail.scrollLeft;
        if (railBar) { railBar.style.setProperty('--w', (cw / sw * 100).toFixed(2) + '%'); railBar.style.setProperty('--x', (sl / sw * 100).toFixed(2) + '%'); }
        document.querySelectorAll('[data-rail]').forEach(function (b) {
          var dir = Number(b.getAttribute('data-rail'));
          b.disabled = dir < 0 ? sl <= 2 : sl + cw >= sw - 2;
        });
      };
      rail.addEventListener('scroll', railUpd, { passive: true });
      window.addEventListener('resize', railUpd);
      railUpd();
    }

    /* ---------- Пункт меню «Услуги» подсвечивается на своём блоке ---------- */
    var svcSec = document.getElementById('services'), svcLink = document.querySelector('.nav a[href$="#services"]');
    if (svcSec && svcLink && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { svcLink.classList.toggle('is-active', en[0].isIntersecting); }, { rootMargin: '-40% 0px -50% 0px' }).observe(svcSec);
    }

    /* ---------- Плавающие кнопки не закрывают подвал и форму ---------- */
    var fab = document.querySelector('.fab'), mbar = document.querySelector('.mbar');
    if ('IntersectionObserver' in window) {
      var hideFor = { footer: false, form: false, poster: false };
      var applyHide = function () {
        if (fab) fab.classList.toggle('is-hidden', hideFor.footer || hideFor.form || hideFor.poster);
        if (mbar) mbar.classList.toggle('is-hidden', hideFor.footer || hideFor.form);
      };
      var posterEl = document.querySelector('.poster');
      if (posterEl) new IntersectionObserver(function (en) { hideFor.poster = en[0].isIntersecting; applyHide(); }, { threshold: 0.35 }).observe(posterEl);
      var foot = document.querySelector('.footer__bottom');
      if (foot) new IntersectionObserver(function (en) { hideFor.footer = en[0].isIntersecting; applyHide(); }).observe(foot);
      var formPanels = document.querySelectorAll('.order .form-box');
      if (formPanels.length) {
        var vis = new Set();
        var fio = new IntersectionObserver(function (en) {
          en.forEach(function (x) { if (x.isIntersecting) vis.add(x.target); else vis.delete(x.target); });
          hideFor.form = vis.size > 0; applyHide();
        }, { threshold: 0.25 });
        formPanels.forEach(function (f) { fio.observe(f); });
      }
    }

    /* ---------- Круги: машинка проезжает трассу процесса ---------- */
    var lapsList = document.querySelector('.laps'), lapsTrack = document.querySelector('.laps-track');
    if (lapsList && lapsTrack && 'IntersectionObserver' in window) {
      var lio = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { lapsTrack.classList.add('is-go'); lio.disconnect(); } }, { threshold: 0.4 });
      lio.observe(lapsList);
    }

    /* ---------- Появление блоков ---------- */
    var els = document.querySelectorAll('.rv, .steps');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-in'); io.unobserve(x.target); } });
      }, { threshold: .1 });
      els.forEach(function (el) { io.observe(el); });
    } else els.forEach(function (el) { el.classList.add('is-in'); });

    /* ---------- Наверх ---------- */
    var top = document.querySelector('.totop');
    if (top) {
      window.addEventListener('scroll', function () { top.classList.toggle('is-on', window.scrollY > 800); }, { passive: true });
      top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    }
    document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  });
})();
