/* N&S Atelier — contenido público y vista previa del panel. */
(() => {
  'use strict';
  const assets = new URL('./', document.currentScript.src);
  const page = /\/catalogo\.html$/i.test(location.pathname) ? 'catalogo' : 'inicio';
  const preview = window.parent !== window && new URLSearchParams(location.search).get('atelierweb') === '1';
  const original = new Map(), applied = new Map();
  let fields, published = {}, lastHighlight;
  function read(file) {
    return fetch(new URL(file,assets), {cache:'no-cache'}).then(res=>{
      if (!res.ok) throw Error('No se pudo cargar el contenido web.');
      return res.json();
    });
  }
  function resourceUrl(value) {
    if (!value || /[\s<>"'\\]/.test(value)) return '';
    const local = /^(?!\/\/)(?:\/?(?:assets|inv|images|demos)\/|(?:index|catalogo|condiciones)\.html(?:[?#]|$)|#)/i.test(value);
    if (!local && !/^https:\/\//i.test(value)) return '';
    try {
      const url = new URL(local && value.startsWith('/') ? value.slice(1) : value,new URL('../',assets));
      return url.protocol === 'https:' || local && url.origin === location.origin ? url.href : '';
    } catch (error) { return ''; }
  }
  function targets(field) {
    return document.querySelectorAll(field.selector);
  }
  function initialMedia() {
    for (const node of document.querySelectorAll('[data-web-src],[data-web-poster]')) {
      for (const attr of ['src','poster']) {
        const url = node.getAttribute('data-web-' + attr);
        if (url && !node.hasAttribute(attr)) {
          node.setAttribute(attr,url);
        }
      }
    }
  }
  function snapshot(field,el) {
    const {mode}=field;
    if (mode==='video') return el.getAttribute('src');
    if (['src','poster','href','alt','data-wa'].includes(mode)) return el.getAttribute('data-web-' + mode) ?? el.getAttribute(mode);
    if (mode==='lead' || mode==='after') {
      const text = [...el.childNodes].filter(node=>node.nodeType===3 && node.textContent.trim());
      const node = mode==='after' ? text.at(-1) : text[0];
      return node ? {node,text:node.textContent} : null;
    }
    return el.textContent;
  }
  function update(field,el,previous,value) {
    const mode=field.mode;
    const unset=value===undefined;
    if (mode==='lead' || mode==='after') {
      if (previous) previous.node.textContent = unset ? previous.text :
        previous.text.replace(previous.text.trim(),()=>value);
      return;
    }
    if (mode==='video') {
      if (unset && previous===null) el.removeAttribute('src');
      else el.setAttribute('src',unset ? previous : value);
      // Un src en <video> tiene prioridad sobre las fuentes originales.
      el.load();
      return;
    }
    if (mode==='typing') {
      el.textContent=unset ? previous : value;
      if (unset) delete el.dataset.webPhrase;
      else el.dataset.webPhrase=value;
      return;
    }
    if (mode==='data-wa') {
      if (unset && previous===null) delete el.dataset.wa;
      else el.dataset.wa=unset ? previous : value;
      if (!el.matches('a[href]')) return;
      const url=new URL(el.href,document.baseURI);
      if (url.hostname==='wa.me') {
        url.searchParams.set('text',el.dataset.wa);
        el.href=url.href;
      }
      return;
    }
    if (['src','poster','href','alt'].includes(mode)) {
      if (unset && previous===null) el.removeAttribute(mode);
      else el.setAttribute(mode,unset ? previous : value);
      return;
    }
    el.textContent=unset ? previous : value;
  }
  function apply(values) {
    for (const field of fields) {
      const elements = targets(field);
      const deferred = [...elements].some(el => el.matches('[data-web-src],[data-web-poster]'));
      const configured = Object.hasOwn(values,field.id) && typeof values[field.id] === 'string'
        ? values[field.id].trim() : '';
      const raw = configured || (deferred ? field.default : '');
      const url = field.kind === 'text' ? '' : resourceUrl(raw);
      const mismatched = url && (
        field.kind === 'image' && /\.(?:mp4|webm|mov|m4v|ogv)(?:[?#]|$)/i.test(url) ||
        field.kind === 'video' && /\.(?:png|webp|jpe?g|gif|svg|avif)(?:[?#]|$)/i.test(url));
      const value = (field.kind === 'text' ? raw : !mismatched && url) || undefined;
      if (applied.get(field.id) === value) continue;
      if (!original.has(field.id)) original.set(field.id,[...elements].map(el=>snapshot(field,el)));
      elements.forEach((el,index)=>update(field,el,original.get(field.id)[index],value));
      if (value===undefined) applied.delete(field.id); else applied.set(field.id,value);
    }
    initialMedia();
    const video=document.getElementById('videoHistorias');
    if (video && !preview) document.dispatchEvent(new Event('ns-web-content-updated'));
  }
  const settings=read('web-content.json').catch(()=>({}));
  const initialized=settings.then(async values=>{
    published=values&&typeof values==='object'&&!Array.isArray(values) ? values : {};
    fields=(await read('web-fields.json')).filter(field=>field.page===page);
    apply(published);
  }).catch(error=>{initialMedia();if(preview)throw error;});
  if (!preview) return;

  // La vista previa es temporal. Solo la página padre puede mandar cambios.
  // En Apps Script el iframe padre puede tener un origen opaco.
  let panelOrigin;
  window.addEventListener('message',async event=>{
    if (event.source!==window.parent || !['atelier-web-preview','atelier-web-focus'].includes(event.data?.type)) return;
    if (panelOrigin!==undefined && panelOrigin!==event.origin) return;
    panelOrigin=event.origin;
    try {
      await initialized;
      if (event.data.type==='atelier-web-preview' && event.data.values && typeof event.data.values==='object') {
        apply(event.data.values);
        parent.postMessage({type:'atelier-web-ready'},panelOrigin==='null' ? '*' : panelOrigin);
      }
      if (event.data.type==='atelier-web-focus') {
        const field=fields.find(item=>item.id===event.data.key);
        const node=field && targets(field)[0];
        if (!node) return;
        if (lastHighlight) lastHighlight.style.outline=lastHighlight.dataset.webOutline || '';
        node.dataset.webOutline=node.style.outline;
        node.style.outline='3px solid #b47b49';
        lastHighlight=node;
        node.closest('details')?.setAttribute('open','');
        node.scrollIntoView({block:'center',behavior:'instant'});
      }
    } catch (error) {
      parent.postMessage({type:'atelier-web-error'},panelOrigin==='null' ? '*' : panelOrigin);
    }
  });
  document.addEventListener('click', event=>{
    // Mantener la vista previa en la misma página y evitar abrir contactos reales.
    if (event.target.closest('a')) event.preventDefault();
  },true);
})();
