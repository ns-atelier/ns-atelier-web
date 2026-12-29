/* N&S Atelier — año de copyright según la hora de Perú. */
(() => {
  'use strict';
  const year = document.querySelector('[data-current-year]');
  if (!year) return;
  const peruYear = new Intl.DateTimeFormat('es-PE', { timeZone: 'America/Lima', year: 'numeric' });
  function updateYear() {
    const current = peruYear.format(new Date());
    if (year.textContent !== current) year.textContent = current;
  }
  updateYear();
  window.addEventListener('pageshow', updateYear);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateYear();
  });
  // Mantener actualizado incluso mientras una página permanezca abierta.
  window.setInterval(updateYear, 1000 * 60);
})();
