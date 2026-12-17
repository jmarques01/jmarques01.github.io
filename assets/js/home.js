(function () {
  var root = document.documentElement, key = 'jm-theme', saved = null;
  try { saved = localStorage.getItem(key); } catch (e) {}
  var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'dark' : 'light';

  document.addEventListener('DOMContentLoaded', function () {
    var b = document.querySelector('.theme-toggle');
    if (b) {
      b.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
      b.addEventListener('click', function () {
        var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        root.dataset.theme = next;
        b.setAttribute('aria-pressed', String(next === 'dark'));
        try { localStorage.setItem(key, next); } catch (e) {}
      });
    }
    // Underline the nav link of the section currently in view.
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
    var targets = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    function spy() {
      var y = window.scrollY + 120, cur = 0;
      targets.forEach(function (t, i) { if (t && t.getBoundingClientRect().top + window.scrollY <= y) cur = i; });
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) cur = targets.length - 1;
      links.forEach(function (a, i) { if (i === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    }
    if (links.length) { spy(); window.addEventListener('scroll', spy, { passive: true }); }
    // News: show the first 4 items; the rest behind a "Show More Updates" button.
    var list = document.querySelector('.news-list'), btn = document.querySelector('.news-toggle');
    if (list && btn) {
      var extra = Array.prototype.slice.call(list.children, 4);
      if (extra.length) {
        extra.forEach(function (li) { li.classList.add('is-extra'); });
        var chev = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
        var label = function (open) { btn.innerHTML = (open ? 'Show Less Updates' : 'Show More Updates (' + extra.length + ' more)') + chev; };
        label(false); btn.hidden = false;
        btn.addEventListener('click', function () {
          var open = !list.classList.contains('is-expanded');
          list.classList.toggle('is-expanded', open);
          btn.setAttribute('aria-expanded', String(open)); label(open);
        });
      }
    }
  });
})();
