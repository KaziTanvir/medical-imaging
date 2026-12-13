/* Progressive enhancement: static content remains accessible without JavaScript. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const filters = ['gloss', 'sources', 'claims'];
  function normalize(s) { return s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); }
  const handlers = {};
  filters.forEach(prefix => {
    const search = $(prefix+'-search'), select = $(prefix+'-filter'), list = $(prefix+'-list');
    const cards = [...list.children], count = $(prefix+'-count');
    function apply() {
      const tokens = normalize(search.value).split(/\s+/).filter(Boolean);
      let shown = 0;
      cards.forEach(card => {
        const hay = normalize(card.textContent + ' ' + card.id);
        const visible = (select.value === 'all' || card.dataset.group === select.value) && tokens.every(t => hay.includes(t));
        card.hidden = !visible; if (visible) shown++;
      });
      count.textContent = `${shown} of ${cards.length} records shown${shown ? '' : ' · No matches. Try a different term.'}`;
    }
    function reset() {search.value='';select.value='all';apply();}
    search.addEventListener('input',apply);select.addEventListener('change',apply);
    $(prefix+'-reset').addEventListener('click',reset);
    handlers[prefix] = reset; apply();
  });
  // A citation or glossary permalink must reveal its target even after filtering.
  function revealHash() {
    const id = location.hash.slice(1); if (!id) return;
    const target = $(id); if (!target) return;
    if (target.hidden) {
      if (target.classList.contains('source-card')) handlers.sources();
      if (target.classList.contains('glossary-card')) handlers.gloss();
    }
    target.scrollIntoView({block:'start',behavior:'instant'});
  }
  window.addEventListener('hashchange',revealHash);
  // Repeated clicks on an already-selected fragment may not fire hashchange.
  document.addEventListener('click', event => {
    const a = event.target.closest('a[href^="#ref-"],a[href^="#g-"]');
    if (!a) return;
    const target = $(a.hash.slice(1));
    if (target && target.hidden) {if (target.classList.contains('source-card')) handlers.sources(); else handlers.gloss();}
  });
  if (location.hash) revealHash();
})();
