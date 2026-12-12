(function () {
  var KEY = 'tagwise-theme';
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function stored() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function current() {
    var t = root.getAttribute('data-theme');
    if (t) {
      return t;
    }
    return media && media.matches ? 'dark' : 'light';
  }

  function label() {
    var btn = document.getElementById('theme-toggle');
    if (!btn) {
      return;
    }
    var next = current() === 'dark' ? 'light' : 'dark';
    btn.setAttribute('aria-label', 'Switch to ' + next + ' mode');
    btn.setAttribute('title', 'Switch to ' + next + ' mode');
  }

  var saved = stored();
  if (saved === 'light' || saved === 'dark') {
    root.setAttribute('data-theme', saved);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('theme-toggle');
    if (!btn) {
      return;
    }
    label();
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem(KEY, next);
      } catch (e) {
        // Storage blocked: the choice lasts for this page only.
      }
      label();
    });
    if (media && media.addEventListener) {
      media.addEventListener('change', label);
    }
  });
})();
