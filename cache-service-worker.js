/* Revalida el código del sitio con GitHub Pages sin guardar datos de invitados. */
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  if (request.mode === 'navigate' || /\.(?:css|js|html|json)$/i.test(url.pathname)) {
    // El servidor valida el ETag de cada archivo. Una publicación nueva reemplaza
    // la versión anterior y los archivos sin cambios se pueden reutilizar.
    const relativePath = url.pathname.slice(scope.pathname.length);
    const retryFromCache = request.cache !== 'no-store' && !/^(?:inv|i)(?:\/|$)/i.test(relativePath);
    event.respondWith(
      fetch(request, { cache: request.cache === 'no-store' ? 'no-store' : 'no-cache' })
        .catch(error => {
          if (!retryFromCache) throw error;
          return fetch(request);
        })
        .catch(() =>
          new Response('Sin conexión temporal. Reintenta en unos segundos.', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          })
        )
    );
  }
});
