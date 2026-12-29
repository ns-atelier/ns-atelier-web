/* N&S Atelier — contenido público y vista previa segura del panel. */
(() => {
  'use strict';
  const scriptSrc = document.currentScript?.src || new URL('assets/web-content.js', location.href).href;
  const assets = new URL('./', scriptSrc);
  const path = location.pathname;
  const promotions = {
    'graduacion-primaria-celeste': 'celeste',
    'graduacion-inicial-abc': 'abc',
    'graduacion-olivo-beige': 'olivo'
  };
  const slug = path.match(/\/demos\/([^/]+)(?:\/|$)/)?.[1];
  const promotion = Object.hasOwn(promotions, slug) ? promotions[slug] : '';
  const params = new URLSearchParams(location.search);
  const preview = window.parent !== window && params.get('atelierweb') === '1';
  const promotionCover = promotion && preview && params.get('seccion') === 'apertura';
  const importedGraduation = promotion || slug === 'graduacion-primaria-original';
  const page = promotion ? promotion + (promotionCover ? '-apertura' : '-interior') : importedGraduation
    ? (/\/invitacion(?:\.html)?\/?$/i.test(path) ? 'graduacion-interior' : 'graduacion-portada')
    : (/\/catalogo(?:\.html)?\/?$/i.test(path) ? 'catalogo' : 'inicio');
  if (promotion && preview && !promotionCover) {
    document.getElementById('apertura')?.remove();
    document.documentElement.classList.remove('bloqueado');
  }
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
    if (mode === 'countdown') return el.getAttribute('data-fecha');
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
    if (document.body.classList.contains('atelier-editorial') && typeof value === 'string' &&
        ['text','lead','data-wa'].includes(mode)) {
      const contactLabels = {
        'Cotizar ahora':'WhatsApp',
        'Cotizar invitación digital':'Cuéntanos sobre tu invitación',
        'Cotizar videohistoria 3D':'Cuéntanos sobre tu videohistoria',
        '¡Quiero cotizar mi idea!':'Conversemos por WhatsApp',
        'Cotizar mi diseño':'Conversemos por WhatsApp',
        'Cotizador':'Contacto',
        'Cotizar':'Me interesa'
      };
      const normalized = value.replace(/\s*↗\s*$/, '').trim();
      if (mode === 'data-wa') value = value.replace(/\bcotizar\b/gi, 'conversar sobre');
      else if (Object.hasOwn(contactLabels, normalized)) value = contactLabels[normalized];
    }
    const unset = value === undefined;
    if (mode === 'countdown') {
      const date = unset ? previous : value;
      if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?(?:[+-]\d{2}:\d{2}|Z)?$/.test(date) &&
          Number.isFinite(Date.parse(date))) el.dataset.fecha = date;
      return;
    }
    if (mode === 'lead' || mode === 'after') {
      if (previous) {
        previous.node.textContent = unset
          ? previous.text
          : previous.text.replace(previous.text.trim(), () => value);
      }
      return;
    }
    if (mode === 'background' || mode === 'backgroundSize') {
      const key=mode==='background'?'--atelier-cover-image':'--atelier-cover-background-size';
      if(mode==='background'){
        if(value)el.style.setProperty(key,'url('+JSON.stringify(value)+')');
        else el.style.removeProperty(key);
      }else if(/^(?:cover|contain|(?:[5-9]\d|1\d\d|200)%)$/.test(value||'')){
        el.style.setProperty(key,value.endsWith('%')?value+' auto':value);
      }else el.style.removeProperty(key);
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
    if (promotion && el.localName.toLowerCase() === 'textpath') {
      el.closest('h1')?.setAttribute('aria-label', el.textContent);
    }
  }

  const layouts = new Map(), originalGeometry = new WeakMap();
  let canvasEnabled=false, selected, outline, gesture, contextMenu, copiedLayout;
  const clamp = (n,min,max) => Math.min(max,Math.max(min,n));
  const parseLayout = value => {
    const parts = /^(-?\d{1,2}) (-?\d{1,2}) (\d{2,3}) (none|fade|rise|pulse|slide|zoom|sway)(?: (\d{3,4}) (\d{1,4}))?$/.exec(value || '');
    return parts ? [clamp(+parts[1],-45,45),clamp(+parts[2],-45,45),clamp(+parts[3],60,140),parts[4],clamp(Number(parts[5])||650,200,3000),clamp(Number(parts[6])||0,0,2000)] : [0,0,100,'none',650,0];
  };
  function geometry(item) {
    const {node,value:[x,y,size]}=item;
    if(!originalGeometry.has(node))originalGeometry.set(node,[node.style.translate,node.style.scale]);
    const [translate,scale]=originalGeometry.get(node);
    const small=matchMedia('(max-width: 600px)').matches;
    node.style.translate=x||y ? (small?x/2:x)+'% '+y+'%' : translate;
    node.style.scale=size===100 ? scale : (small?Math.min(112,size):size)/100;
  }
  const activeAnimations=new WeakMap();
  function animate(node,effect,duration,delay){
    if(effect==='none'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const frames=effect==='pulse'?[{transform:'scale(1)'},{transform:'scale(1.04)'},{transform:'scale(1)'}]:
      effect==='rise'?[{transform:'translateY(14px)'},{transform:'translateY(0)'}]:
      effect==='slide'?[{transform:'translateX(-20px)'},{transform:'translateX(0)'}]:
      effect==='zoom'?[{transform:'scale(.92)'},{transform:'scale(1)'}]:
      effect==='sway'?[{transform:'rotate(0deg)'},{transform:'rotate(-2deg)'},{transform:'rotate(2deg)'},{transform:'rotate(0deg)'}]:
      [{opacity:.15},{opacity:Number(getComputedStyle(node).opacity)||1}];
    activeAnimations.get(node)?.cancel();
    const animation=node.animate?.(frames,{duration,delay,easing:'ease-out',composite:effect==='fade'?'replace':'add'});
    if(animation)activeAnimations.set(node,animation);
  }
  const observed=new WeakSet();
  let observer;
  function applyLayout(field,value){
    for(const node of targets(field))applyLayoutToNode(field,value,node);
  }
  function applyLayoutToNode(field,value,node){
    const previous=layouts.get(node);
    const item={node,field,value:parseLayout(value)};
    layouts.set(node,item);
    geometry(item);
    if(selected?.node===node&&!gesture){selected=item;drawOutline();}
    if(item.value[3]==='none')return;
    if(preview){
      if(previous&&previous.value.slice(3).join(' ')!==item.value.slice(3).join(' '))animate(node,...item.value.slice(3));
      return;
    }
    if(observed.has(node))return;
    observed.add(node);
    if(!('IntersectionObserver' in window)){animate(node,...item.value.slice(3));return;}
    observer??=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        observer.unobserve(entry.target);
        const item=layouts.get(entry.target);
        if(item)animate(entry.target,...item.value.slice(3));
      }
    },{threshold:.15});
    observer.observe(node);
  }
  function drawOutline(){
    if(!outline||!selected)return;
    const box=selected.node.getBoundingClientRect();
    Object.assign(outline.style,{left:box.left+'px',top:box.top+'px',width:box.width+'px',height:box.height+'px'});
  }
  function notify(type,detail){parent.postMessage({type,...detail},panelOrigin==='null'?'*':panelOrigin);}
  function closeContextMenu(returnFocus=false){
    if(!contextMenu || contextMenu.hidden)return;
    const focused=contextMenu.contains(document.activeElement);
    contextMenu.hidden=true;
    if(returnFocus && focused)outline?.querySelector('.atelier-web-more')?.focus({preventScroll:true});
  }
  function clearSelection(){closeContextMenu();selected=null;if(outline)outline.hidden=true;}
  function commitLayout(item,value){
    item.value=value;geometry(item);drawOutline();
    notify('atelier-web-layout',{key:item.field.id,value:value.join(' ')});
  }
  function openContextMenu(item,x,y){
    if(!contextMenu){
      contextMenu=document.createElement('div');
      contextMenu.className='atelier-web-context';
      contextMenu.setAttribute('role','group');
      contextMenu.setAttribute('aria-label','Opciones del elemento');
      document.body.append(contextMenu);
    }
    contextMenu.replaceChildren();
    const details=item.node?.closest('summary')?.parentElement;
    const actions=item.background ? [['Editar fondo',()=>notify('atelier-web-background',{key:item.background.id})]]
      : item.cover ? [['Editar encuadre',()=>notify('atelier-web-cover',{key:item.cover.id})]] : [
      ['Editar contenido',()=>notify('atelier-web-inspect',{key:item.field.source,layout:item.field.id,view:'content'})],
      ...(details?.matches('details') ? [[details.open?'Cerrar formulario':'Abrir formulario',()=>{details.open=!details.open;}]] : []),
      ['Posición y animación',()=>notify('atelier-web-inspect',{key:item.field.source,layout:item.field.id,view:'design'})],
      ['Probar animación',()=>animate(item.node,...item.value.slice(3)),item.value[3]==='none'],
      ['Copiar ajustes',()=>{copiedLayout=item.value.slice();}],
      ['Pegar ajustes',()=>commitLayout(item,copiedLayout.slice()),!copiedLayout],
      ['Restaurar diseño',()=>commitLayout(item,parseLayout(''))]
    ];
    for(const [label,action,disabled] of actions){
      const button=document.createElement('button');
      button.type='button';button.textContent=label;button.disabled=Boolean(disabled);
      button.onclick=()=>{closeContextMenu(true);action();};
      contextMenu.append(button);
    }
    contextMenu.hidden=false;
    contextMenu.style.left=Math.max(4,Math.min(x,innerWidth-contextMenu.offsetWidth-4))+'px';
    contextMenu.style.top=Math.max(4,Math.min(y,innerHeight-contextMenu.offsetHeight-4))+'px';
    contextMenu.querySelector('button').focus({preventScroll:true});
  }
  function pick(item){
    selected=item;
    if(!outline){
      outline=document.createElement('div');
      outline.className='atelier-web-selection';
      for(const [label,glyph,resize] of [['Mover elemento','↔',false],['Cambiar tamaño','↘',true]]){
        const button=document.createElement('button');
        button.type='button';button.textContent=glyph;button.setAttribute('aria-label',label);button.title=label;
        button.onpointerdown=event=>{
          if(!selected||event.button!==0)return;
          event.preventDefault();button.setPointerCapture(event.pointerId);
          const rect=selected.node.getBoundingClientRect();
          gesture={item:selected,start:selected.value.slice(),x:event.clientX,y:event.clientY,w:Math.max(1,rect.width),h:Math.max(1,rect.height)};
        };
        button.onpointermove=event=>{
          if(!gesture||!button.hasPointerCapture(event.pointerId))return;
          const {item,start,x,y,w,h}=gesture;
          const next=start.slice();
          if(resize)next[2]=clamp(Math.round(start[2]*(1+(event.clientX-x)/w)),60,140);
          else {next[0]=clamp(start[0]+Math.round(100*(event.clientX-x)/w),-45,45);next[1]=clamp(start[1]+Math.round(100*(event.clientY-y)/h),-45,45);}
          item.value=next;geometry(item);drawOutline();
        };
        button.onpointerup=()=>{
          if(!gesture)return;
          notify('atelier-web-layout',{key:gesture.item.field.id,value:gesture.item.value.join(' ')});
          gesture=null;
        };
        button.onpointercancel=()=>{
          if(!gesture)return;
          gesture.item.value=gesture.start;geometry(gesture.item);gesture=null;drawOutline();
        };
        outline.append(button);
      }
      const more=document.createElement('button');
      more.type='button';more.className='atelier-web-more';more.textContent='⋯';more.title='Más opciones';
      more.setAttribute('aria-label','Más opciones del elemento');
      more.onclick=()=>{
        if(!selected)return;
        const rect=more.getBoundingClientRect();
        openContextMenu(selected,rect.left,rect.bottom+4);
      };
      outline.append(more);
      document.body.append(outline);
    }
    outline.hidden=false;drawOutline();
    const source = importedGraduation && fields.find(field=>field.id===item.field.source);
    const view = promotion || (source && ['image', 'link'].includes(source.kind)) ? 'content' : undefined;
    notify('atelier-web-select',{key:item.field.source,layout:item.field.id,view});
  }
  addEventListener('resize',()=>{for(const item of layouts.values())geometry(item);drawOutline();},{passive:true});
  addEventListener('scroll',()=>{drawOutline();closeContextMenu();},{passive:true,capture:true});

  function apply(values) {
    const visualLayouts = [];
    for (const field of fields) {
      if (field.mode === 'siteLayout') {
        if(preview || values[field.id])applyLayout(field,values[field.id]);
        continue;
      }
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
    const film = document.querySelector('.editorial-film img');
    const gallery = document.querySelector('#video3d .video3d-examples figure:first-child img');
    if (film && gallery?.getAttribute('src')) film.src = gallery.src;
    if (video && !preview) document.dispatchEvent(new Event('ns-web-content-updated'));
  }

  const initialized = Promise.all([
    read('web-content.json').catch(() => ({})),
    read('web-fields.json'),
  ]).then(([values, allFields]) => {
    published = values && typeof values === 'object' && !Array.isArray(values) ? values : {};
    fields = Array.isArray(allFields) ? allFields.filter(field => field && (field.page === page || (promotion && !preview && field.page === promotion + '-apertura'))) : [];
    apply(published);
  }).catch(error => {
    initialMedia();
    if (preview) throw error;
  });

  if (!preview) return;

  // La vista previa solo acepta mensajes del panel autorizado (Apps Script o mismo origen).
  document.documentElement.classList.add('atelier-web-preview');
  let panelOrigin;
  window.addEventListener('message', async event => {
    if (event.source !== window.parent || !['atelier-web-preview', 'atelier-web-focus', 'atelier-web-canvas', 'atelier-web-play'].includes(event.data?.type)) return;
    if (!isAllowedPanelOrigin(event.origin)) return;
    if (panelOrigin !== undefined && panelOrigin !== event.origin) return;
    panelOrigin = event.origin;
    const targetOrigin = panelOrigin === 'null' ? '*' : panelOrigin;
    try {
      await initialized;
      if(event.data.type==='atelier-web-play'){
        const item=[...layouts.values()].find(entry=>entry.field.id===event.data.key);
        if(item)animate(item.node,...item.value.slice(3));
        return;
      }
      if(event.data.type==='atelier-web-canvas'){canvasEnabled=event.data.enabled===true;if(!canvasEnabled)clearSelection();return;}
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
        const item=[...layouts.values()].find(entry=>entry.field.source===field?.id);
        const node=item?.node||(field && targets(field)[0]);
        if (!node) return;
        if (lastHighlight) lastHighlight.style.outline = lastHighlight.dataset.webOutline || '';
        node.dataset.webOutline = node.style.outline;
        node.style.outline = '3px solid #b47b49';
        lastHighlight = node;
        node.closest('details')?.setAttribute('open', '');
        node.scrollIntoView({ block: 'center', behavior: 'instant' });
        if(item&&canvasEnabled)pick(item);
      }
    } catch {
      parent.postMessage({ type: 'atelier-web-error' }, targetOrigin);
    }
  });

  function locateItem(target){
    for(let node=target;node&&node!==document.body;node=node.parentElement){
      if(layouts.has(node))return layouts.get(node);
    }
  }
  document.addEventListener('contextmenu',event=>{
    if(!canvasEnabled||panelOrigin===undefined||contextMenu?.contains(event.target))return;
    const item=locateItem(event.target)|| (outline?.contains(event.target)?selected:null);
    const card=event.target.closest('.design-card[data-model-id]');
    const cover=!item&&card&&fields.find(field=>field.mode==='coverVisual'&&field.id.split('.')[2]===card.dataset.modelId);
    const background=!item&&!cover&&fields.find(field=>field.mode==='background'&&event.target.closest(field.selector));
    if(!item&&!cover&&!background)return;
    event.preventDefault();event.stopPropagation();
    if(item)pick(item);
    else clearSelection();
    openContextMenu(item||{cover,background},event.clientX,event.clientY);
  },true);
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'){if(contextMenu&&!contextMenu.hidden){event.preventDefault();closeContextMenu(true);}else clearSelection();}
  });
  document.addEventListener('click', event => {
    if(contextMenu?.contains(event.target))return;
    closeContextMenu();
    if(promotionCover && event.target.closest('[data-celeste-play]')){
      clearSelection();
      return;
    }
    if(promotion && event.target.closest('.play,.musica-flotante,.barra'))return;
    if(canvasEnabled&&panelOrigin!==undefined&&!event.target.closest('.atelier-web-selection')){
      const item=locateItem(event.target);
      if(item){event.preventDefault();event.stopPropagation();pick(item);return;}
      const card=event.target.closest('.design-card[data-model-id]');
      if(card){
        const field=fields.find(f=>f.mode==='coverVisual'&&f.id.split('.')[2]===card.dataset.modelId);
        if(field){
          event.preventDefault();event.stopPropagation();clearSelection();
          notify('atelier-web-cover',{key:field.id});
          return;
        }
      }
      const background=fields.find(field=>field.mode==='background'&&event.target.closest(field.selector));
      clearSelection();
      if(background){
        event.preventDefault();
        event.stopPropagation();
        notify('atelier-web-background',{key:background.id});
        return;
      }
      notify('atelier-web-unavailable',{});
    }
    // Mantener la vista previa en la misma página y evitar abrir contactos reales.
    if (event.target.closest('a')) event.preventDefault();
  }, true);
})();

