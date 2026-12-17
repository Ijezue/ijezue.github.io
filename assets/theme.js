(() => {
    'use strict';
    const key = 'academic-site-theme';
    const root = document.documentElement;
    let theme = 'light';
    try {
        if (window.localStorage.getItem(key) === 'dark') theme = 'dark';
    } catch (_) { /* Light mode is the default when storage is unavailable. */ }
    root.dataset.theme = theme;

    document.addEventListener('DOMContentLoaded', () => {
        const toggle = document.querySelector('[data-theme-toggle]');
        if (!toggle) return;
        function update() {
            const dark = root.dataset.theme === 'dark';
            toggle.setAttribute('aria-pressed', String(dark));
            toggle.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
            const label = toggle.querySelector('span');
            if (label) label.textContent = dark ? 'Light mode' : 'Dark mode';
            else toggle.textContent = dark ? 'Light mode' : 'Dark mode';
        }
        toggle.hidden = false;
        update();
        toggle.addEventListener('click', () => {
            root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
            try { window.localStorage.setItem(key, root.dataset.theme); } catch (_) { /* Saving is optional. */ }
            update();
        });
    });
})();
