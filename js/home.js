/* Home page controls: modality filters and qualitative spectrum explorer. */
(() => {
  'use strict';
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('[data-radiation]')];
  const count = document.querySelector('#filter-count');
  buttons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    cards.forEach(c => c.hidden = filter !== 'all' && c.dataset.radiation !== filter);
    count.textContent = `${cards.filter(c => !c.hidden).length} of ${cards.length} modalities shown`;
  }));
  const info = {
    radio: ['Radiofrequency / MRI', 'Electromagnetic • non-ionizing', 'MRI uses a static magnetic field, gradient fields and radiofrequency pulses to manipulate and detect signals from nuclear magnetization. RF alone does not form an MR image.', 'E = h f', [4,7]],
    microwave: ['Microwaves', 'Electromagnetic', 'Microwaves are not the primary signal used by the five conventional imaging modalities on this site.', 'E = h f', [7]],
    infrared: ['Infrared', 'Electromagnetic', 'Infrared is outside the primary image-formation mechanisms of these five modality families.', 'E = h f', [7]],
    visible: ['Visible light', 'Electromagnetic', 'Visible light occupies only a small portion of the electromagnetic spectrum. Optical imaging is a separate family, outside this site’s current scope.', 'E = h f', [7]],
    ultraviolet: ['Ultraviolet', 'Electromagnetic', 'Ultraviolet is not the primary imaging signal of the five families covered here. Its biological effects depend on wavelength and exposure.', 'E = h f', [7]],
    xray: ['X-rays / radiography & CT', 'Electromagnetic • ionizing', 'An external source sends X-rays through the body. Tissue-dependent attenuation changes the signal received by detectors. CT reconstructs cross-sections from measurements at multiple angles.', 'E = h f', [1,2,7]],
    gamma: ['Gamma photons / PET & SPECT', 'Electromagnetic • ionizing', 'SPECT detects individual gamma photons emitted by a radiotracer. PET detects pairs of photons produced when emitted positrons annihilate with electrons. X-ray and gamma-ray energies can overlap; the names also describe their origin.', 'E = h f', [6,7]],
    sound: ['Acoustic waves / ultrasound', 'Mechanical • non-ionizing', 'Ultrasound transmits high-frequency mechanical waves through tissue and measures returning echoes. Sound requires a material medium; it is not electromagnetic radiation.', 'λ = cₛ / f', [5]]
  };
  const selectors = [...document.querySelectorAll('[data-band]')];
  const title = document.querySelector('#readout-title');
  if (!title) return;
  const kind = document.querySelector('#readout-kind');
  const desc = document.querySelector('#readout-desc');
  const formula = document.querySelector('#readout-formula');
  const refs = document.querySelector('#readout-refs');
  selectors.forEach(button => button.addEventListener('click', () => {
    const record = info[button.dataset.band];
    if (!record) return;
    selectors.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    [title.textContent, kind.textContent, desc.textContent, formula.textContent] = record;
    refs.replaceChildren(...record[4].map(n => {
      const a = document.createElement('a'); a.href = `#ref-${n}`; a.className = 'cite'; a.textContent = `[${n}] `; return a;
    }));
  }));
})();
