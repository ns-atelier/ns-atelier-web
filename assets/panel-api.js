/* Rutas compatibles con GitHub Pages, dominio personalizado o alojamiento local. */
window.nsSiteUrl = (() => {
  const scriptSrc = document.currentScript?.src || new URL('assets/panel-api.js', location.href).href;
  const base = new URL('../', scriptSrc);
  return function nsSiteUrl(path) {
    const value = String(path || '').trim();
    if (!value || /[\u0000-\u001f\u007f]/.test(value)) return '';
    // Bloquear esquemas peligrosos (XSS / ejecución de scripts).
    if (/^(?:javascript|vbscript):/i.test(value)) return '';
    if (/^data:/i.test(value)) {
      return /^data:image\/(?:png|jpeg|jpg|webp|gif|avif);base64,/i.test(value) ? value : '';
    }
    // Los enlaces antiguos de Netlify a ARCHIVOS del proyecto pueden ser
    // trasladados al mismo recurso en GitHub Pages sin modificar el panel.
    if (/^https:\/\/nysatelier\.netlify\.app\//i.test(value)) {
      try {
        const original = new URL(value);
        if (/^\/(?:assets|images|inv|demos|i)\//i.test(original.pathname)) {
          return new URL(original.pathname.slice(1) + original.search + original.hash, base).href;
        }
      } catch {
        return '';
      }
    }
    if (/^(?:https?:|blob:|mailto:|tel:)/i.test(value)) return value;
    if (value.startsWith('//')) return 'https:' + value;
    if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return '';
    if (value.startsWith('#') || value.startsWith('?')) return value;
    let pathName = value.replace(/^\/+/, '').replace(/^\.\//, '');
    // Permitir URLs antiguas que incluyen explícitamente el nombre del repo.
    const repo = base.pathname.split('/').filter(Boolean).pop();
    if (repo && pathName.startsWith(repo + '/')) pathName = pathName.slice(repo.length + 1);
    else if (pathName.startsWith('ns-atelier-web/')) pathName = pathName.slice('ns-atelier-web/'.length);
    if (!/^(?:assets|images|inv|demos|i|catalogo(?:\.html)?|condiciones\.html)(?:\/|$)/i.test(pathName)) return value;
    try {
      return new URL(pathName, base).href;
    } catch {
      return '';
    }
  };
})();

// El visor también se abre dentro del editor de Apps Script, donde el navegador
// puede bloquear el service worker. Versionar los recursos del modelo con la fecha
// de publicación del documento cubre esa primera carga y la vista previa.
window.nsAssetUrl = (() => {
  const build = Date.parse(document.lastModified);
  return function nsAssetUrl(path) {
    const safePath = window.nsSiteUrl(path);
    if (!safePath) return '';
    try {
      const url = new URL(safePath, document.baseURI);
      if (Number.isFinite(build)) url.searchParams.set('build', build.toString(36));
      return url.href;
    } catch {
      return safePath;
    }
  };
})();

if (window.top === window && 'serviceWorker' in navigator && document.currentScript?.src) {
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
      const name = 'ns_cb_' + Date.now() + '_' + Math.floor(Math.random() * 10000);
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
      s.referrerPolicy = 'no-referrer';
      const url = new URL(API_URL);
      url.search = new URLSearchParams({ ...query, nocache: '1', callback: name }).toString();
      s.fetchPriority = query.tipo === 'catalogo' || query.tipo === 'plantilla' ? 'high' : 'auto';
      s.src = url.href;
      document.head.appendChild(s);
    });
  }

  const pendingPublicReads = new Map();

  async function consultarPanel(query) {
    if (query.tipo === 'contacto') {
      try {
        const response = await requestPublicPanel(query, 6000);
        if (response?.ok && /^[1-9]\d{7,14}$/.test(response.whatsapp)) return response;
      } catch (_) { /* Si la red bloquea JSON, conservar la alternativa JSONP. */ }
      return requestPanel(query, 12000);
    }
    if (query.tipo === 'evento') {
      try {
        const response = await requestPublicPanel(query, 22000);
        if (response?.error !== 'No se pudo obtener la información') return response;
      } catch (_) {
        // Algunas redes bloquean la lectura JSON entre orígenes.
      }
      return requestPanel(query, 25000);
    }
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
  }

  // Compartir únicamente lecturas públicas simultáneas; nunca guardar credenciales,
  // vistas previas ni invitaciones individuales.
  return function consultarPanelCompartido(query) {
    if (!query || !['catalogo', 'contacto'].includes(query.tipo) ||
        Object.keys(query).some(key => key !== 'tipo')) return consultarPanel(query);
    const key = query.tipo;
    if (pendingPublicReads.has(key)) return pendingPublicReads.get(key);
    const pending = consultarPanel(query).finally(() => pendingPublicReads.delete(key));
    pendingPublicReads.set(key, pending);
    return pending;
  };
})();
