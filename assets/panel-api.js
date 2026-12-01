/* Rutas compatibles con GitHub Pages, dominio personalizado o alojamiento local. */
window.nsSiteUrl = (() => {
  const base = new URL('../', document.currentScript.src);
  return function nsSiteUrl(path) {
    const value = String(path || '').trim();
    if (!value) return value;
    // Los enlaces antiguos de Netlify a ARCHIVOS del proyecto pueden ser
    // trasladados al mismo recurso en GitHub Pages sin modificar el panel.
    if (/^https:\/\/nysatelier\.netlify\.app\//i.test(value)) {
      const original = new URL(value);
      if (/^\/(?:assets|images|inv|demos|i)\//i.test(original.pathname)) {
        return new URL(original.pathname.slice(1) + original.search + original.hash, base).href;
      }
    }
    if (/^(?:https?:|data:|blob:|mailto:|tel:|\/\/)/i.test(value)) return value;
    if (value.startsWith('#') || value.startsWith('?')) return value;
    let pathName = value.replace(/^\/+/, '').replace(/^\.\//, '');
    // Permitir URLs antiguas que incluyen explícitamente el nombre del repo.
    const repo = base.pathname.split('/').filter(Boolean).pop();
    if (repo && pathName.startsWith(repo + '/')) pathName = pathName.slice(repo.length + 1);
    if (!/^(?:assets|images|inv|demos|i|catalogo(?:\.html)?|condiciones\.html)(?:\/|$)/i.test(pathName)) return value;
    return new URL(pathName, base).href;
  };
})();

// El visor también se abre dentro del editor de Apps Script, donde el navegador
// puede bloquear el service worker. Versionar los recursos del modelo con la fecha
// de publicación del documento cubre esa primera carga y la vista previa.
window.nsAssetUrl = (() => {
  const build = Date.parse(document.lastModified);
  return function nsAssetUrl(path) {
    const url = new URL(window.nsSiteUrl(path), document.baseURI);
    if (Number.isFinite(build)) url.searchParams.set('build', build.toString(36));
    return url.href;
  };
})();

if (window.top === window && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register(new URL('../cache-service-worker.js', document.currentScript.src), {
    updateViaCache: 'none'
  }).catch(() => {});
}

window.consultarPanel = (() => {
  const API_URL = 'https://script.google.com/macros/s/AKfycbwgoS7eicCYVUPE9qB3U9k9x0YZqXgbqJd72LedJ5nLv6mLM6OPsPHh5nWFjFaL5GUs/exec';
  // Las consultas públicas no deben depender de la sesión de Google del visitante.
  async function requestPublicPanel(query, timeout) {
    const url = new URL(API_URL);
    url.search = new URLSearchParams({ ...query, nocache: '1' }).toString();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
      const response = await fetch(url, {
        credentials: 'omit',
        cache: 'no-store',
        signal: controller.signal
      });
      if (!response.ok) throw Error('No se pudo consultar el panel público.');
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function requestPanel(query, timeout) {
    return new Promise((resolve, reject) => {
      const name = 'ns_cb_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
      const s = document.createElement('script');
      let done = false;
      const finish = (err, data) => {
        if (done) return;
        done = true;
        clearTimeout(tm);
        s.remove();
        delete window[name];
        err ? reject(err) : resolve(data);
      };
      const tm = setTimeout(() => finish(Error('Tiempo de espera agotado al conectar con el panel.')), timeout);
      window[name] = data => finish(null, data);
      s.onerror = () => finish(Error('No se pudo conectar con Google Apps Script.'));
      const url = new URL(API_URL);
      url.search = new URLSearchParams({ ...query, nocache: '1', callback: name }).toString();
      s.fetchPriority = query.tipo === 'catalogo' || query.tipo === 'plantilla' ? 'high' : 'auto';
      s.src = url.href;
      document.head.appendChild(s);
    });
  }

  return async function consultarPanel(query) {
    const catalog = query.tipo === 'catalogo';
    const demo = query.tipo === 'plantilla';
    const retry = catalog || demo;
    const request = catalog || (demo && !query.preview) ? requestPublicPanel : requestPanel;
    const timeout = retry ? 22000 : 12000;
    function verify(response) {
      if (catalog && (!response?.ok || !Array.isArray(response.items) ||
        response.items.some(item => !item || typeof item.id !== 'string' || !/^[a-z0-9-]{3,60}$/i.test(item.id) || typeof item.nombre !== 'string'))) {
        throw Error('La lista de demos publicadas no está disponible.');
      }
      return response;
    }
    try {
      return verify(await request(query, timeout));
    } catch (error) {
      if (!retry) throw error;
      await new Promise(resolve => setTimeout(resolve, 650));
      return verify(await request(query, timeout));
    }
  };
})();
