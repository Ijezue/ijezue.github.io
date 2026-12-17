(() => {
  'use strict';
  const key = 'academic-site-theme';
  const root = document.documentElement;
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = null;
  try {
    const stored = window.localStorage.getItem(key);
    if (stored === 'light' || stored === 'dark') preference = stored;
  } catch (_) { /* Theme switching still works when storage is unavailable. */ }

  function applyTheme() {
    const dark = preference ? preference === 'dark' : systemTheme.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    const toggle = document.querySelector('[data-theme-toggle]');
    if (toggle) {
      toggle.hidden = false;
      toggle.setAttribute('aria-pressed', String(dark));
      toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      toggle.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
      toggle.querySelector('span').textContent = dark ? 'Light mode' : 'Dark mode';
    }
  }
  applyTheme();
  systemTheme.addEventListener('change', applyTheme);

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    document.querySelector('[data-theme-toggle]').addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { window.localStorage.setItem(key, preference); } catch (_) { /* Optional persistence. */ }
      applyTheme();
    });

    const filters = document.querySelector('[data-project-filters]');
    if (!filters) return;
    filters.hidden = false;
    const projects = [...document.querySelectorAll('[data-category]')];
    const count = document.querySelector('[data-project-count]');
    count.hidden = false;
    function updateCount() {
      const visible = projects.filter(project => !project.hidden).length;
      count.textContent = `Showing ${visible} of ${projects.length} projects`;
    }
    filters.addEventListener('click', event => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      projects.forEach(project => { project.hidden = button.dataset.filter !== 'all' && project.dataset.category !== button.dataset.filter; });
      updateCount();
    });
    updateCount();
  });
})();
