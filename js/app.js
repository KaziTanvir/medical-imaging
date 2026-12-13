/* Shared responsive navigation; no dependencies or network requests. */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const menu = document.querySelector('.menu-toggle');
  const side = document.querySelector('.sidebar');
  const scrim = document.querySelector('.nav-scrim');
  if (!menu || !side || !scrim) return;
  const mobile = matchMedia('(max-width: 820px)');
  function close(restoreFocus = false) {
    side.classList.remove('open');
    scrim.hidden = true;
    menu.setAttribute('aria-expanded', 'false');
    if (restoreFocus) menu.focus();
  }
  function open() {
    side.classList.add('open');
    scrim.hidden = false;
    menu.setAttribute('aria-expanded', 'true');
    side.querySelector('[aria-current="page"], a')?.focus();
  }
  menu.addEventListener('click', () => side.classList.contains('open') ? close(true) : open());
  scrim.addEventListener('click', () => close(true));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && side.classList.contains('open')) close(true); });
  side.addEventListener('click', e => { if (mobile.matches && e.target.closest('a')) close(); });
  mobile.addEventListener('change', () => close());
})();
