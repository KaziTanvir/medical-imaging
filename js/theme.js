/* Shared color preference. Runs in the head to avoid a theme flash. */
(() => {
  'use strict';
  const root = document.documentElement;
  const key = 'medical-imaging.theme.v1';
  const normalize = value => value === 'light' ? 'light' : 'dark';
  let theme = 'dark';
  try { theme = normalize(localStorage.getItem(key)); } catch (_) { /* storage unavailable */ }
  function apply(value) {
    theme = normalize(value);
    root.dataset.theme = theme;
    const light = theme === 'light';
    document.querySelectorAll('.theme-toggle').forEach(button => {
      button.setAttribute('aria-pressed', String(light));
      button.title = light ? 'Switch to dark theme' : 'Switch to light theme';
      button.querySelector('.theme-label').textContent = light ? 'Dark' : 'Light';
    });
  }
  apply(theme);
  document.addEventListener('DOMContentLoaded', () => {
    apply(theme);
    document.querySelectorAll('.theme-toggle').forEach(button => {
      button.addEventListener('click', () => {
        apply(theme === 'light' ? 'dark' : 'light');
        try { localStorage.setItem(key, theme); } catch (_) { /* still works for this page */ }
      });
    });
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(event.key === null ? 'dark' : event.newValue);
  });
})();
