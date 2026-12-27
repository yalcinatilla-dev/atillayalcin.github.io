/* ATILLA YALCIN — Atelier Dual-School Switcher (Ekol 01 Fildisi / Ekol 02 Obsidyen) */
(function () {
  var html = document.documentElement;
  var pageKey = 'atelier_school_' + (html.getAttribute('data-page-key') || 'default');
  var defaultSchool = html.getAttribute('data-default-school') || 'fildisi';

  function applySchool(school, persist) {
    var next = school === 'obsidyen' ? 'obsidyen' : 'fildisi';
    html.setAttribute('data-school', next);
    if (persist) {
      try { localStorage.setItem(pageKey, next); } catch (e) {}
    }
    var btns = document.querySelectorAll('[data-set-school]');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      b.setAttribute('aria-pressed', b.getAttribute('data-set-school') === next ? 'true' : 'false');
    }
    try {
      window.dispatchEvent(new CustomEvent('atelier:schoolchange', { detail: { school: next } }));
    } catch (e) {}
  }

  var initial = defaultSchool;
  try {
    var saved = localStorage.getItem(pageKey);
    if (saved === 'fildisi' || saved === 'obsidyen') initial = saved;
  } catch (e) {}
  applySchool(initial, false);

  document.addEventListener('DOMContentLoaded', function () {
    applySchool(html.getAttribute('data-school') || initial, false);
    document.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('[data-set-school]') : null;
      if (!btn) return;
      applySchool(btn.getAttribute('data-set-school'), true);
    });
  });
})();
