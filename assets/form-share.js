/* Compartir únicamente enlaces públicos, nunca respuestas ni datos de clientes. */
(() => {
  'use strict';
  const site = 'https://nysatelier.pages.dev/';
  const forms = {
    'formulario-invitacion': { es: 'Formulario de invitación digital', en: 'Digital invitation form' },
    'formulario-videohistoria': { es: 'Formulario de videohistoria 3D', en: '3D video story form' }
  };
  const en = () => document.documentElement.lang.startsWith('en');
  const language = () => en() ? 'en' : 'es';
  for (const tools of document.querySelectorAll('[data-share-form]')) {
    const id = tools.dataset.shareForm;
    if (!Object.hasOwn(forms, id) || !document.getElementById(id)) continue;
    const url = site + '#' + id;
    const status = tools.querySelector('.quote-share-feedback');
    const manual = tools.querySelector('.quote-share-manual');
    const input = manual.querySelector('input');
    input.value = url;
    function showStatus(es) {
      // Keep the Spanish source for the existing site's bilingual observer.
      status.textContent = es;
      status.hidden = false;
    }
    async function copyLink() {
      manual.hidden = true;
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(url);
        showStatus('Enlace copiado. Pégalo en WhatsApp para enviarlo.');
      } catch {
        manual.hidden = false;
        input.focus();
        input.select();
        showStatus('Selecciona y copia el enlace para compartirlo.');
      }
    }
    tools.querySelector('[data-share-action="copy"]').addEventListener('click', copyLink);
    tools.querySelector('[data-share-action="share"]').addEventListener('click', async () => {
      manual.hidden = true;
      status.hidden = true;
      if (typeof navigator.share === 'function') {
        try {
          await navigator.share({title: forms[id][language()] + ' | N&S Atelier', url});
          showStatus('Enlace listo para compartir.');
          return;
        } catch (error) {
          if (error?.name === 'AbortError') return;
        }
      }
      await copyLink();
    });
    input.addEventListener('click', () => input.select());
  }
  function openLinkedForm() {
    const id = location.hash.slice(1);
    if (!Object.hasOwn(forms, id)) return;
    const details = document.getElementById(id);
    if (!details) return;
    details.open = true;
    // The form is opened after inicio.js wires its existing toggle listeners.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (location.hash === '#' + id) details.scrollIntoView({block:'start', behavior:'instant'});
    }));
  }
  window.addEventListener('hashchange', openLinkedForm);
  openLinkedForm();
})();
