// ILWALL theme toggle — light is the default; OS dark mode is intentionally ignored
(function () {
  const KEY = 'ilwall-theme';
  const root = document.documentElement;

  // Initial theme:
  // 1) localStorage if user previously toggled
  // 2) otherwise ALWAYS light (we ignore OS prefers-color-scheme by design)
  let initial = 'light';
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === 'light' || stored === 'dark') initial = stored;
  } catch (e) {}
  root.setAttribute('data-theme', initial);

  function bind () {
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem(KEY, next); } catch (e) {}
      });
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();
