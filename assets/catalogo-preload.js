(() => {
  'use strict';
  const CACHE_KEY = 'ns-atelier-catalog-swr-v1';
  const MAX_AGE_MS = 48 * 3600 * 1000;
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.ts === 'number' && (Date.now() - parsed.ts) < MAX_AGE_MS &&
          parsed.data?.ok === true && Array.isArray(parsed.data.items) && parsed.data.items.length) {
        window.nsCachedCatalog = parsed.data;
      }
    }
  } catch { /* Almacenamiento local opcional. */ }
  if (typeof window.consultarPanel === 'function') {
    const req = window.consultarPanel({ tipo: 'catalogo' });
    req.then(res => {
      if (res?.ok && Array.isArray(res.items)) {
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: res }));
        } catch { /* Sin espacio disponible. */ }
      }
    }).catch(() => {});
    window.nsInitialCatalogRequest = req;
  }
})();
