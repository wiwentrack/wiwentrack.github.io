/* =========================================================
   ОТЗЫВЫ WIWENTRACK
   Чтобы добавить отзыв, скопируйте блок-пример в список REVIEWS
   и заполните своими данными. Пока список пуст, на сайте показывается
   кнопка «Оставить отзыв».

   {
     name: 'Имя автора',
     role: 'Кто он (например: продавец на Wildberries)',
     text: 'Текст отзыва',
     stars: 5,                  // оценка от 1 до 5, если автор её поставил (необязательно)
     link: 'https://t.me/...'   // ссылка на автора или оригинал отзыва (необязательно)
   },
   ========================================================= */
var REVIEWS = [
];

(function () {
  'use strict';
  // текст отзыва вставляется только как текст: код в нём не выполнится
  function el(tag, cls, text) {
    var e = document.createElement(tag); if (cls) e.className = cls;
    if (text !== undefined) e.textContent = String(text || ''); return e;
  }
  // ссылка на источник — только http(s), чтобы в href не попал javascript: и подобное
  function safeUrl(u) {
    if (!u) return '';
    try { var x = new URL(String(u), location.href); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch (e) { return ''; }
  }
  function card(r) {
    var box = el('article', 'review'), n = Math.min(5, Math.max(0, Math.round(Number(r.stars) || 0)));
    if (n) {
      var stars = el('div', 'review__stars', '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(n));
      stars.setAttribute('role', 'img'); stars.setAttribute('aria-label', 'Оценка ' + n + ' из 5'); box.append(stars);
    }
    box.append(el('blockquote', '', '«' + (r.text || '') + '»'));
    var who = el('div', 'review__who'), av = el('span', 'av', (r.name || '?').trim().charAt(0).toUpperCase()), about = el('div');
    av.setAttribute('aria-hidden', 'true'); about.append(el('b', '', r.name), el('small', '', r.role)); who.append(av, about); box.append(who);
    var href = safeUrl(r.link);
    if (href) { var a = el('a', 'review__src', 'Источник отзыва →'); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; box.append(a); }
    return box;
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-reviews]').forEach(function (box) {
      var limit = parseInt(box.getAttribute('data-limit'), 10) || REVIEWS.length;
      var list = REVIEWS.slice(0, limit);
      if (!list.length) { box.hidden = true; return; }
      box.replaceChildren.apply(box, list.map(card));
    });
  });
})();
