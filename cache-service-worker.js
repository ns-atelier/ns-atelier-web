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
    event.respondWith(fetch(request, {cache: request.cache === 'no-store' ? 'no-store' : 'no-cache'}));
  }
});
