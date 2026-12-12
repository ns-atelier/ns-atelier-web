/* N&S Atelier — contenido público y vista previa segura del panel. */
(() => {
  'use strict';
  const scriptSrc = document.currentScript?.src || new URL('assets/web-content.js', location.href).href;
  const assets = new URL('./', scriptSrc);
  const page = /\/catalogo\.html$/i.test(location.pathname) ? 'catalogo' : 'inicio';
  const preview = window.parent !== window && new URLSearchParams(location.search).get('atelierweb') === '1';
  const original = new Map(), applied = new Map();
  let fields = [], published = {}, lastHighlight;

  function isAllowedPanelOrigin(origin) {
    if (origin === location.origin) return true;
    const appsScript = /^https:\/\/(?:script\.google\.com|(?:[a-z0-9-]+-)?script\.googleusercontent\.com)$/i;
    if (appsScript.test(origin)) return true;
    if (origin !== 'null') return false;
    try {
      return appsScript.test(new URL(document.referrer).origin);
    } catch {
      return false;
    }
  }

  function read(file) {
    return fetch(new URL(file, assets), { cache: 'no-cache' }).then(res => {
      if (!res.ok) throw Error('No se pudo cargar el contenido web.');
      return res.json();
    });
  }

  function resourceUrl(value) {
    if (typeof value !== 'string' || !value || /[\s<>"'\\]/.test(value)) return '';
    if (/^(?:javascript|vbscript|data):/i.test(value)) return '';
    const local = /^(?!\/\/)(?:\/?(?:assets|inv|images|demos)\/|(?:index|catalogo|condiciones)\.html(?:[?#]|$)|#)/i.test(value);
    if (!local && !/^https:\/\//i.test(value)) return '';
    try {
      const url = new URL(local && value.startsWith('/') ? value.slice(1) : value, new URL('../', assets));
      return url.protocol === 'https:' || (local && url.origin === location.origin) ? url.href : '';
    } catch {
      return '';
    }
  }

  function targets(field) {
    try {
      return document.querySelectorAll(field.selector);
    } catch {
      return [];
    }
  }

  function initialMedia() {
    for (const node of document.querySelectorAll('[data-web-src],[data-web-poster]')) {
      for (const attr of ['src', 'poster']) {
        const url = node.getAttribute('data-web-' + attr);
        if (url && !node.hasAttribute(attr)) {
          node.setAttribute(attr, url);
        }
      }
    }
  }

  function snapshot(field, el) {
    const { mode } = field;
    if (mode === 'video') return el.getAttribute('src');
    if (['src', 'poster', 'href', 'alt', 'data-wa'].includes(mode)) {
      return el.getAttribute('data-web-' + mode) ?? el.getAttribute(mode);
    }
    if (mode === 'lead' || mode === 'after') {
      const text = [...el.childNodes].filter(node => node.nodeType === 3 && node.textContent.trim());
      const node = mode === 'after' ? text.at(-1) : text[0];
      return node ? { node, text: node.textContent } : null;
    }
    return el.textContent;
  }

  function update(field, el, previous, value) {
    const mode = field.mode;
    const unset = value === undefined;
    if (mode === 'lead' || mode === 'after') {
      if (previous) {
        previous.node.textContent = unset
          ? previous.text
          : previous.text.replace(previous.text.trim(), () => value);
      }
      return;
    }
    if (mode === 'video') {
      if (unset && previous === null) el.removeAttribute('src');
      else el.setAttribute('src', unset ? previous : value);
      // Un src en <video> tiene prioridad sobre las fuentes originales.
      if ((preview || el.preload !== 'none') && typeof el.load === 'function') el.load();
      return;
    }
    if (mode === 'typing') {
      el.textContent = unset ? previous : value;
      if (unset) delete el.dataset.webPhrase;
      else el.dataset.webPhrase = value;
      return;
    }
    if (mode === 'data-wa') {
      if (unset && previous === null) delete el.dataset.wa;
      else el.dataset.wa = unset ? previous : value;
      if (!el.matches('a[href]')) return;
      try {
        const url = new URL(el.href, document.baseURI);
        if (url.hostname === 'wa.me') {
          url.searchParams.set('text', el.dataset.wa || '');
          el.href = url.href;
        }
      } catch { /* Conservar enlace actual si no es válido. */ }
      return;
    }
    if (['src', 'poster', 'href', 'alt'].includes(mode)) {
      const nextValue = unset ? previous : value;
      if (nextValue === null || nextValue === undefined) {
        el.removeAttribute(mode);
      } else if (mode === 'href' && /^(?:javascript|vbscript|data):/i.test(String(nextValue).trim())) {
        return;
      } else {
        el.setAttribute(mode, nextValue);
      }
      return;
    }
    el.textContent = unset ? previous : value;
  }

  function apply(values) {
    const visualLayouts = [];
    for (const field of fields) {
      if (field.mode === 'coverVisual') {
        visualLayouts.push(field);
        continue;
      }
      if (field.mode === 'coverLayout') {
        const [, , model, axis] = field.id.split('.');
        const property = '--cover-' + model + '-' + axis;
        const input = String(values[field.id] ?? field.default).trim().replace(/%$/, '').trim();
        if (input.toLowerCase() === 'general') {
          document.body.style.setProperty(property, 'var(--cover-general-' + axis + ')');
        } else if (/^\d+(?:[.,]\d+)?$/.test(input)) {
          const number = Number(input.replace(',', '.'));
          const bounded = Math.max(axis === 'size' ? 20 : 0, Math.min(100, number));
          document.body.style.setProperty(property, bounded + '%');
        } else {
          document.body.style.removeProperty(property);
        }
        continue;
      }
      const elements = targets(field);
      const deferred = [...elements].some(el => el.matches('[data-web-src],[data-web-poster]'));
      const configured = Object.hasOwn(values, field.id) && typeof values[field.id] === 'string'
        ? values[field.id].trim() : '';
      const raw = configured || (deferred ? field.default : '');
      const url = field.kind === 'text' ? '' : resourceUrl(raw);
      const mismatched = url && (
        (field.kind === 'image' && /\.(?:mp4|webm|mov|m4v|ogv)(?:[?#]|$)/i.test(url)) ||
        (field.kind === 'video' && /\.(?:png|webp|jpe?g|gif|svg|avif)(?:[?#]|$)/i.test(url))
      );
      const value = (field.kind === 'text' ? raw : !mismatched && url) || undefined;
      if (applied.get(field.id) === value) continue;
      if (!original.has(field.id)) original.set(field.id, [...elements].map(el => snapshot(field, el)));
      elements.forEach((el, index) => update(field, el, original.get(field.id)[index], value));
      if (value === undefined) applied.delete(field.id);
      else applied.set(field.id, value);
    }
    for (const field of visualLayouts) {
      const model = field.id.split('.')[2];
      const value = String(values[field.id] || '').trim();
      const match = /^(\d{1,3}) \/ (\d{1,3}) \/ (\d{1,3})$/.exec(value);
      if (!match) continue;
      ['size', 'x', 'y'].forEach((axis, index) => {
        const number = Math.max(index === 0 ? 20 : 0, Math.min(100, Number(match[index + 1])));
        document.body.style.setProperty('--cover-' + model + '-' + axis, number + '%');
      });
    }
    initialMedia();
    const video = document.getElementById('videoHistorias');
    if (video && !preview) document.dispatchEvent(new Event('ns-web-content-updated'));
  }

  const initialized = Promise.all([
    read('web-content.json').catch(() => ({})),
    read('web-fields.json'),
  ]).then(([values, allFields]) => {
    published = values && typeof values === 'object' && !Array.isArray(values) ? values : {};
    fields = Array.isArray(allFields) ? allFields.filter(field => field && field.page === page) : [];
    apply(published);
  }).catch(error => {
    initialMedia();
    if (preview) throw error;
  });

  if (!preview) return;

  // La vista previa solo acepta mensajes del panel autorizado (Apps Script o mismo origen).
  let panelOrigin;
  window.addEventListener('message', async event => {
    if (event.source !== window.parent || !['atelier-web-preview', 'atelier-web-focus'].includes(event.data?.type)) return;
    if (!isAllowedPanelOrigin(event.origin)) return;
    if (panelOrigin !== undefined && panelOrigin !== event.origin) return;
    panelOrigin = event.origin;
    const targetOrigin = panelOrigin === 'null' ? '*' : panelOrigin;
    try {
      await initialized;
      if (event.data.type === 'atelier-web-preview' && event.data.values && typeof event.data.values === 'object' && !Array.isArray(event.data.values)) {
        apply(event.data.values);
        parent.postMessage({ type: 'atelier-web-ready' }, targetOrigin);
      }
      if (event.data.type === 'atelier-web-focus' && typeof event.data.key === 'string') {
        const field = fields.find(item => item.id === event.data.key);
        if (field?.mode === 'coverVisual') {
          window.nsOpenCoverEditor?.(field.id.split('.')[2]);
          return;
        }
        const node = field && targets(field)[0];
        if (!node) return;
        if (lastHighlight) lastHighlight.style.outline = lastHighlight.dataset.webOutline || '';
        node.dataset.webOutline = node.style.outline;
        node.style.outline = '3px solid #b47b49';
        lastHighlight = node;
        node.closest('details')?.setAttribute('open', '');
        node.scrollIntoView({ block: 'center', behavior: 'instant' });
      }
    } catch {
      parent.postMessage({ type: 'atelier-web-error' }, targetOrigin);
    }
  });

  document.addEventListener('click', event => {
    // Mantener la vista previa en la misma página y evitar abrir contactos reales.
    if (event.target.closest('a')) event.preventDefault();
  }, true);
})();
