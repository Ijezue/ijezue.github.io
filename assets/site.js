(() => {
    'use strict';
    const root = document.documentElement;
    const key = 'academic-site-theme';
    let theme = 'light';
    try {
        if (window.localStorage.getItem(key) === 'dark') theme = 'dark';
    } catch (_) { /* Light mode remains the default if storage is unavailable. */ }
    root.dataset.theme = theme;

    document.addEventListener('DOMContentLoaded', () => {
        const toggle = document.querySelector('[data-theme-toggle]');
        if (!toggle) return;
        function updateToggle() {
            const dark = root.dataset.theme === 'dark';
            toggle.setAttribute('aria-pressed', String(dark));
            toggle.textContent = dark ? 'Light mode' : 'Dark mode';
            toggle.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
        }
        toggle.hidden = false;
        updateToggle();
        toggle.addEventListener('click', () => {
            root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
            try { window.localStorage.setItem(key, root.dataset.theme); } catch (_) { /* Persistence is optional. */ }
            updateToggle();
        });
    });
})();
