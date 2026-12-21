/* =========================================================
   ОТЗЫВЫ WIWENTRACK
   Чтобы добавить отзыв, скопируйте блок-пример в список REVIEWS
   и заполните своими данными. Пока список пуст, на сайте показывается
   кнопка «Оставить отзыв».

   {
     name: 'Имя автора',
     role: 'Кто он (например: продавец на Wildberries)',
     text: 'Текст отзыва',
     link: 'https://t.me/...'   // ссылка на автора или оригинал отзыва (необязательно)
   },
   ========================================================= */
var REVIEWS = [
];

(function () {
  'use strict';
  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function card(r) {
    var src = r.link ? '<a class="review__src" href="' + esc(r.link) + '" target="_blank" rel="noopener">Источник отзыва →</a>' : '';
    return '<article class="review panel">' +
      '<div class="review__stars" aria-label="Оценка 5 из 5">★★★★★</div>' +
      '<blockquote>«' + esc(r.text) + '»</blockquote>' +
      '<div class="review__who"><span class="av" aria-hidden="true">' + esc((r.name || '?').trim().charAt(0).toUpperCase()) + '</span>' +
      '<div><b>' + esc(r.name) + '</b><small>' + esc(r.role) + '</small></div></div>' + src + '</article>';
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-reviews]').forEach(function (box) {
      var limit = parseInt(box.getAttribute('data-limit'), 10) || REVIEWS.length;
      var list = REVIEWS.slice(0, limit);
      if (!list.length) { box.hidden = true; return; }
      box.innerHTML = list.map(card).join('');
    });
  });
})();
