/* site.js — dark mode toggle, reading progress, homepage search */

// ── Dark mode ──────────────────────────────────────────────────────────────

(function () {
  var saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
})();

document.addEventListener('DOMContentLoaded', function () {
  var btn = document.querySelector('.theme-toggle');
  if (btn) {
    var current = document.documentElement.getAttribute('data-theme') || 'dark';
    btn.textContent = current === 'dark' ? '☀' : '◑';

    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      btn.textContent = next === 'dark' ? '☀' : '◑';
    });
  }

  // ── Reading progress bar ─────────────────────────────────────────────────

  var bar = document.getElementById('read-progress');
  if (bar) {
    window.addEventListener('scroll', function () {
      var doc = document.documentElement;
      var scrolled = doc.scrollTop || document.body.scrollTop;
      var total = doc.scrollHeight - doc.clientHeight;
      bar.style.width = (total > 0 ? Math.min(100, (scrolled / total) * 100) : 0) + '%';
    }, { passive: true });
  }

  // ── Homepage search ──────────────────────────────────────────────────────

  var input  = document.getElementById('search');
  var list   = document.getElementById('post-list');
  var noRes  = document.getElementById('no-results');
  var nrQ    = document.getElementById('nr-q');
  var badge  = document.getElementById('search-badge');

  if (!input || !list) return;

  var items = Array.prototype.slice.call(list.querySelectorAll('.post-item'));
  var total = items.length;

  if (badge) badge.textContent = total + ' posts';

  input.addEventListener('input', function () {
    var q = input.value.trim().toLowerCase();

    if (q === '') {
      items.forEach(function (el) { el.hidden = false; });
      if (noRes) noRes.hidden = true;
      if (badge) {
        badge.textContent = total + ' posts';
        badge.classList.remove('active');
      }
      return;
    }

    var count = 0;
    items.forEach(function (el) {
      var title = (el.getAttribute('data-title') || '').toLowerCase();
      var tag   = (el.getAttribute('data-tag')   || '').toLowerCase();
      var match = title.indexOf(q) !== -1 || tag.indexOf(q) !== -1;
      el.hidden = !match;
      if (match) count++;
    });

    if (noRes) {
      noRes.hidden = count > 0;
      if (nrQ) nrQ.textContent = input.value.trim();
    }

    if (badge) {
      if (count === 0) {
        badge.textContent = 'no results';
        badge.classList.remove('active');
      } else {
        badge.textContent = count + ' posts';
        badge.classList.add('active');
      }
    }
  });
});
