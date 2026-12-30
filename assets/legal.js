(() => {
  'use strict';
  const menu = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  function setMenu(open) {
    if (!menu || !nav) return;
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    const en = document.documentElement.lang === 'en';
    menu.setAttribute('aria-label', en ? (open ? 'Close menu' : 'Open menu') : (open ? 'Cerrar menú' : 'Abrir menú'));
  }
  menu?.addEventListener('click', () => setMenu(!nav?.classList.contains('open')));
  document.addEventListener('click', event => {
    if (event.target.closest('#mainNav a') || !event.target.closest('.site-header')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav?.classList.contains('open')) { setMenu(false); menu?.focus(); }
  });
  window.matchMedia('(min-width: 1081px)').addEventListener?.('change', event => { if (event.matches) setMenu(false); });
  function openSection(hash = location.hash) {
    if (!/^#[a-z][a-z0-9-]*$/i.test(hash)) return;
    const target = document.getElementById(hash.slice(1));
    if (target?.matches('details.legal-section')) target.open = true;
  }
  document.querySelectorAll('.legal-index a').forEach(link => link.addEventListener('click', () => openSection(link.hash)));
  window.addEventListener('hashchange', () => openSection());
  openSection();
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
  if (typeof window.consultarPanel === 'function') {
    window.consultarPanel({tipo:'contacto'}).then(result => {
      if (result?.ok && /^[1-9]\d{7,14}$/.test(result.whatsapp)) {
        document.querySelectorAll('[data-legal-contact]').forEach(link => {
          const url = new URL('https://wa.me/' + result.whatsapp);
          if (link.dataset.wa) url.searchParams.set('text', link.dataset.wa);
          link.href = url.href;
        });
      }
    }).catch(() => {});
  }
})();
