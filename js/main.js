/* =========================================================
   WIWENTRACK — main.js
   ========================================================= */
(function () {
  'use strict';

  /* ---------- НАСТРОЙКИ ---------- */
  var CONFIG = {
    // Telegram-аккаунт, в который приходят заявки
    TG_USERNAME: 'Your_death15',
    THANKS_URL: 'thanks.html'
  };

  /* Текст заявки для Telegram */
  function leadText(d) {
    var lines = [
      'Здравствуйте! Заявка с сайта Wiwentrack',
      '',
      'Имя: ' + (d.name || '—'),
      'Телефон: ' + (d.phone || '—')
    ];
    if (d.telegram) lines.push('Telegram: ' + d.telegram);
    if (d.topic) lines.push('Интересует: ' + d.topic);
    if (d.message) lines.push('Комментарий: ' + d.message);
    return lines.join('\n');
  }
  function tgLink(text) {
    return 'https://t.me/' + CONFIG.TG_USERNAME + '?text=' + encodeURIComponent(text);
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* ---------- Мобильное меню ---------- */
    var burger = document.querySelector('.burger');
    var nav = document.querySelector('.nav');
    if (burger && nav) {
      burger.addEventListener('click', function () {
        var open = burger.getAttribute('aria-expanded') === 'true';
        burger.setAttribute('aria-expanded', String(!open));
        nav.classList.toggle('is-open', !open);
      });
      nav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          burger.setAttribute('aria-expanded', 'false');
          nav.classList.remove('is-open');
        });
      });
    }

    /* ---------- Модальное окно заявки ---------- */
    var modal = document.getElementById('lead-modal');
    var lastFocus = null;
    function openModal(source) {
      lastFocus = document.activeElement;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      var src = modal.querySelector('input[name="source"]');
      if (src) src.value = source || 'modal';
      var first = modal.querySelector('input:not([type=hidden]):not(.sr-only)');
      if (first) setTimeout(function () { first.focus(); }, 50);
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
        if (!modal) return; // на страницах без модалки ссылка ведёт на форму
        e.preventDefault();
        openModal(b.getAttribute('data-open-modal'));
      });
    });
    if (modal) {
      modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('.modal__close')) closeModal(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal(); });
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

    /* ---------- Отправка заявки в Telegram ---------- */
    document.querySelectorAll('form[data-lead-form]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = true;
        form.querySelectorAll('[required]').forEach(function (el) {
          var field = el.closest('.field') || el.closest('.check');
          var valid = el.type === 'checkbox' ? el.checked : el.value.trim().length > 0;
          if (el.type === 'tel' && valid) valid = el.value.replace(/\D/g, '').length === 11;
          if (field) field.classList.toggle('is-error', !valid);
          if (!valid) ok = false;
        });
        if (!ok) {
          var firstErr = form.querySelector('.is-error input, .is-error select');
          if (firstErr) firstErr.focus();
          return;
        }
        var hp = form.querySelector('input[name="website"]'); // ловушка для ботов
        if (hp && hp.value) return;

        var data = {};
        new FormData(form).forEach(function (v, k) { if (k !== 'website' && k !== 'agree') data[k] = String(v).trim(); });
        var link = tgLink(leadText(data));

        try {
          sessionStorage.setItem('ww_last_name', data.name || '');
          sessionStorage.setItem('ww_last_link', link);
          sessionStorage.setItem('ww_sent', '1');
        } catch (err) { }

        // Открываем чат с @Your_death15 с готовым текстом заявки (окно открывается в ответ на клик — его не блокируют)
        window.open(link, '_blank', 'noopener');
        location.href = CONFIG.THANKS_URL;
      });
      form.querySelectorAll('input, select').forEach(function (el) {
        el.addEventListener('input', function () {
          var f = el.closest('.field') || el.closest('.check');
          if (f) f.classList.remove('is-error');
        });
      });
    });

    /* ---------- Страница «Спасибо» ---------- */
    var nameSlot = document.querySelector('[data-thanks-name]');
    if (nameSlot) {
      var n = '', link = '', sent = false;
      try {
        n = sessionStorage.getItem('ww_last_name') || '';
        link = sessionStorage.getItem('ww_last_link') || '';
        sent = sessionStorage.getItem('ww_sent') === '1';
      } catch (e) { }
      if (n) nameSlot.textContent = ', ' + n.split(' ')[0];
      var fb = document.querySelector('[data-tg-fallback]');
      if (fb && link && sent) {
        fb.hidden = false;
        fb.querySelector('[data-tg-fallback-link]').href = link;
      }
    }

    /* ---------- Появление блоков ---------- */
    var els = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { threshold: .12 });
      els.forEach(function (el) { io.observe(el); });
    } else {
      els.forEach(function (el) { el.classList.add('is-in'); });
    }

    /* ---------- Кнопка «наверх» ---------- */
    var toTop = document.querySelector('.to-top');
    if (toTop) {
      window.addEventListener('scroll', function () { toTop.classList.toggle('is-visible', window.scrollY > 700); }, { passive: true });
      toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    }

    /* ---------- Год в подвале ---------- */
    document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  });
})();
