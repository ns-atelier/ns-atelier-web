(() => {
  'use strict';
  document.querySelectorAll('.track-download[download]').forEach(link => {
    link.addEventListener('click', async event => {
      if (link.dataset.preparando) { event.preventDefault(); return; }
      event.preventDefault();
      link.dataset.preparando = '1';
      link.setAttribute('aria-busy', 'true');
      try {
        const response = await fetch(link.href);
        if (!response.ok) throw new Error('Archivo no disponible');
        const url = URL.createObjectURL(await response.blob());
        const download = document.createElement('a');
        download.href = url;
        download.download = link.download;
        download.click();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
      } catch (_error) {
        location.assign(link.href);
      } finally {
        delete link.dataset.preparando;
        link.removeAttribute('aria-busy');
      }
    });
  });
})();
