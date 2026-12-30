(() => {
  'use strict';
  const SITE_CONFIG = {
    whatsapp: '51955286568'
  };

  function waUrl(msg) {
    return 'https://wa.me/' + SITE_CONFIG.whatsapp + '?text=' + encodeURIComponent(msg || '');
  }

  document.querySelectorAll('[data-wa]').forEach(el => {
    el.href = waUrl(el.dataset.wa);
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  });

  // El catálogo puede estar en caché; el WhatsApp debe consultarse por separado.
  if (typeof window.consultarPanel === 'function') {
    window.consultarPanel({ tipo: 'contacto' }).then(result => {
      if (result?.ok && /^[1-9]\d{7,14}$/.test(result.whatsapp)) {
        SITE_CONFIG.whatsapp = result.whatsapp;
        document.querySelectorAll('[data-wa]').forEach(el => { el.href = waUrl(el.dataset.wa); });
      }
    }).catch(() => {});
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Menú móvil con cierre por Escape, clic en enlace y clic fuera
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if (menuToggle && mainNav) {
    function setMobileMenu(open) {
      mainNav.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }
    menuToggle.addEventListener('click', () => setMobileMenu(!mainNav.classList.contains('open')));
    mainNav.addEventListener('click', event => {
      if (event.target.closest('a')) setMobileMenu(false);
    });
    document.addEventListener('click', event => {
      if (!event.target.closest('.site-header') && mainNav.classList.contains('open')) setMobileMenu(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && mainNav.classList.contains('open')) {
        setMobileMenu(false);
        menuToggle.focus();
      }
    });
    // Evita que el menú reaparezca abierto al cambiar la orientación o tamaño.
    const desktopMenu = window.matchMedia('(min-width: 1081px)');
    const closeOnDesktop = () => { if (desktopMenu.matches) setMobileMenu(false); };
    desktopMenu.addEventListener?.('change', closeOnDesktop);
    document.addEventListener('focusin', event => {
      if (mainNav.classList.contains('open') && !event.target.closest('.site-header')) setMobileMenu(false);
    });
  }

  // Las animaciones continuas conservan su fase, pero no trabajan fuera de vista.
  const syncPageMotion = () => document.documentElement.classList.toggle('atelier-tab-hidden', document.hidden);
  document.addEventListener('visibilitychange', syncPageMotion);
  syncPageMotion();

  // Barra de progreso fluida (GPU scaleX + requestAnimationFrame) y cabecera elevada
  const scrollBar = document.getElementById('scrollProgress');
  const siteHeader = document.querySelector('.site-header');
  if (scrollBar || siteHeader) {
    let scrollFrame = 0;
    function updateScrollUI() {
      scrollFrame = 0;
      const y = window.scrollY;
      if (scrollBar) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = h > 0 ? Math.min(1, Math.max(0, y / h)) : 0;
        scrollBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      }
      if (siteHeader) {
        siteHeader.classList.toggle('is-scrolled', y > 14);
      }
    }
    window.addEventListener('scroll', () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollUI);
    }, { passive: true });
    updateScrollUI();
  }

  const catalogGrid = document.getElementById('catalogGrid');
  const catalogStatus = document.getElementById('catalogStatus');
  const catalogRetry = document.getElementById('catalogRetry');
  const catalogSearchWrap = document.getElementById('catalogSearchWrap');
  const catalogSearch = document.getElementById('catalogSearch');
  const catalogFilters = document.getElementById('catalogFilters');
  const catalogCount = document.getElementById('catalogCount');
  const catalogFavorites = document.getElementById('catalogFavorites');
  const catalogFavoriteCount = document.getElementById('catalogFavoriteCount');
  const catalogFavoriteNotice = document.getElementById('catalogFavoriteNotice');
  const catalogSort = document.getElementById('catalogSort');
  const catalogReset = document.getElementById('catalogReset');
  const viewMode3d = document.getElementById('viewMode3d');
  const viewModeGrid = document.getElementById('viewModeGrid');
  const catalog3dShell = document.getElementById('catalog3dShell');
  const catalog3dStage = document.getElementById('catalog3dStage');
  const catalog3dTrack = document.getElementById('catalog3dTrack');
  const catalog3dPrev = document.getElementById('catalog3dPrev');
  const catalog3dNext = document.getElementById('catalog3dNext');
  const catalog3dMeta = document.getElementById('catalog3dMeta');
  const catalog3dDots = document.getElementById('catalog3dDots');
  const cardTemplate = document.querySelector('#catalogCardTemplate')?.content?.querySelector('.design-card');
  if (!catalogGrid || !catalogStatus || !cardTemplate) return;

  // Único origen de modelos: respuesta de DEMOS_WEB en Google Apps Script.
  // Este mapa es solo un respaldo de imágenes para los IDs que publique el panel;
  // jamás crea por sí solo tarjetas ni añade modelos antiguos.
  const localCovers = new Map([
    ['perla-nacar', 'assets/catalogo/perla-nacar.webp'],
    ['encaje-marfil', 'assets/catalogo/encaje-marfil.webp'],
    ['vitral-floral', 'assets/catalogo/vitral-floral.webp'],
    ['villa-toscana', 'assets/catalogo/villa-toscana.webp'],
    ['costa-azul', 'assets/catalogo/costa-azul.webp'],
    ['gala-terciopelo', 'assets/catalogo/gala-terciopelo.webp'],
    ['the-sacred-garden', 'assets/catalogo/the-sacred-garden.webp'],
    ['olivo-marfil', 'assets/catalogo/catalogo-nacar.webp'],
    ['nacar', 'assets/catalogo/catalogo-nacar.webp'],
    ['jardin-eterno', 'assets/catalogo/catalogo-eleganza.webp'],
    ['eleganza', 'assets/catalogo/catalogo-eleganza.webp'],
    ['noche-dorada', 'assets/catalogo/odette.webp'],
    ['odette', 'assets/catalogo/odette.webp'],
    ['dolce-vita', 'assets/catalogo/catalogo-dolce-vita.webp?v=positano-20261123'],
    ['fresco', 'assets/catalogo/catalogo-fresco.webp'],
    ['theatre', 'assets/catalogo/catalogo-theatre.webp?v=telon-4x5'],
    ['jardin-seda', 'https://static.tildacdn.net/tild3132-6432-4634-b430-363237393231/300592484d1f31590325.png'],
    ['red-vibrante', 'https://static.tildacdn.net/tild3138-3862-4931-a264-313932393437/4ruby.png']
  ]);

  // Portadas premium locales. Solo el panel puede sustituirlas con una imagen personalizada.
  const premiumCovers = new Map([
    ['the-sacred-garden', 'assets/catalogo/catalogo-the-sacred-garden.webp'],
    ['red-vibrante', 'inv/assets/uploads/eventos/20261211-015352-963d8ec9-invitacion-nupcial-en-smartphone-rojo.webp'],
    ['nacar', 'assets/catalogo/catalogo-nacar.webp'],
    ['eleganza', 'assets/catalogo/catalogo-eleganza.webp'],
    ['odette', 'assets/catalogo/catalogo-odette.webp'],
    ['dolce-vita', 'assets/catalogo/catalogo-dolce-vita.webp?v=positano-20261123'],
    ['fresco', 'assets/catalogo/catalogo-fresco.webp'],
    ['theatre', 'assets/catalogo/catalogo-theatre.webp?v=telon-4x5'],
    ['blossom-oud', 'assets/catalogo/catalogo-blossom-oud.webp?v=dos-vistas'],
    ['ana-diego', 'assets/catalogo/catalogo-ana-diego.webp']
  ]);

  // Si el panel devuelve exactamente la portada original, usamos la miniatura optimizada.
  // Una imagen personalizada con otra ruta se muestra tal como la haya elegido el cliente.
  const originalCovers = new Map([
    ['perla-nacar', 'inv/assets/coleccion/perla-nacar.jpg'],
    ['encaje-marfil', 'inv/assets/coleccion/encaje-marfil.jpg'],
    ['vitral-floral', 'inv/assets/coleccion/vitral-floral.jpg'],
    ['villa-toscana', 'inv/assets/coleccion/villa-toscana.jpg'],
    ['costa-azul', 'inv/assets/coleccion/costa-azul.jpg'],
    ['gala-terciopelo', 'inv/assets/coleccion/gala-terciopelo.jpg'],
    ['the-sacred-garden', 'inv/assets/uploads/the-sacred-garden/20261122-233425-a4bc00c1-sobre-beige-con-sello-de-cera-roja-a-e.png'],
    ['red-vibrante', 'https://static.tildacdn.net/tild3132-6432-4634-b430-363237393231/300592484d1f31590325.png'],
    ['nacar', '/__l5e/assets-v1/e4c841be-b806-4cde-b447-86c587fc090b/hero-frame.png'],
    ['eleganza', '/__l5e/assets-v1/8fb78d79-0490-4642-b16b-185377d48444/hero-frame-oval.png'],
    ['odette', 'assets/catalogo/odette.webp'],
    ['dolce-vita', 'assets/catalogo/catalogo-dolce-vita.webp'],
    ['fresco', 'assets/catalogo/catalogo-fresco.webp'],
    ['theatre', 'assets/catalogo/catalogo-theatre.webp']
  ]);

  function isOriginalCover(id, url) {
    const source = originalCovers.get(id);
    if (!source || !url || typeof window.nsSiteUrl !== 'function') return false;
    try {
      return new URL(url, location.href).pathname === new URL(window.nsSiteUrl(source), location.href).pathname;
    } catch {
      return false;
    }
  }

  function catalogImage(value) {
    if (typeof value !== 'string' || !value.trim() || typeof window.nsSiteUrl !== 'function') return '';
    value = value.trim();
    if (/^https:\/\//i.test(value)) {
      let url;
      try { url = new URL(value); } catch { return ''; }
      if (url.hostname === 'ns-atelier.github.io' && url.pathname.startsWith('/ns-atelier-web/')) {
        return window.nsSiteUrl(url.pathname + url.search);
      }
      return window.nsSiteUrl(value);
    }
    const path = value.replace(/^\.\//, '');
    if (/^(?:\/?(?:ns-atelier-web\/)?inv\/assets|\/?images|\/assets|assets\/catalogo)\//i.test(path)) return window.nsSiteUrl(path);
    if (/^assets\//i.test(path)) return window.nsSiteUrl('inv/' + path);
    return '';
  }

  const DEMO_ID_ALIASES = window.NS_DEMO_REGISTRY?.aliases || {};

  function normalizeText(value) {
    return String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function createCard(item, layout, rutaDemo) {
    if (DEMO_ID_ALIASES[item.id]) item = { ...item, id: DEMO_ID_ALIASES[item.id] };
    if (item.descripcionPersonalizada !== true) {
      if (item.id === 'theatre') {
        item = { ...item, descripcion: item.descripcion || 'Telón que se abre, fecha raspable y detalles burgundy con música de boda.' };
      }
      if (item.id === 'fresco') {
        item = { ...item, descripcion: item.descripcion || 'Texturas mediterráneas pintadas, flores de olivo, sobre animado y RSVP bilingüe.' };
      }
      if (item.id === 'dolce-vita') {
        item = { ...item, descripcion: item.descripcion || 'Un romance mediterráneo con sobre animado, fecha raspable y cartas flotantes.' };
      }
      if (item.id === 'odette') {
        item = {
          ...item,
          descripcion: /oscura|refinada|luminosa|noche dorada/i.test(item.descripcion || '')
            ? 'Bordados azul empolvado, cisnes, flores marfil y una celebración de ensueño.'
            : item.descripcion
        };
      }
      if (item.id === 'eleganza') {
        item = {
          ...item,
          descripcion: /jard[ií]n eterno|rosa empolvado|romance floral/i.test(item.descripcion || '')
            ? 'Marcos botánicos, ceremonia italiana frente al lago y celebración elegante.'
            : item.descripcion
        };
      }
      if (item.id === 'nacar') {
        item = {
          ...item,
          descripcion: /olivo|marfil|vegetal|serena|natural/i.test(item.descripcion || '')
            ? 'Perlas, encaje, detalles nacarados, fotografía que se descubre al raspar y una elegante ceremonia.'
            : item.descripcion
        };
      }
      if (item.id === 'red-vibrante') {
        item = {
          ...item,
          descripcion: /marfil|bot[aá]nic|seda/i.test(item.descripcion || '')
            ? 'Borgoña profundo, flores rubí, sobre animado y una celebración llena de emoción.'
            : item.descripcion
        };
      }
    }

    const celeste = rutaDemo === 'horizonte-celeste-graduacion';
    const olive = rutaDemo === 'promo-olivo-y-beige';
    const abc = rutaDemo === 'mi-cuaderno-abc';
    if (abc) {
      item = {
        ...item,
        descripcion: 'Graduación de inicial con portada de cuaderno, birrete animado, música, galería y programa.',
        portadaPersonalizada: true,
        portadaWeb: 'https://nysatelier.pages.dev/demos/graduacion-inicial-abc/catalogo.webp'
      };
    }
    if (olive) {
      item = {
        ...item,
        descripcion: 'Sobre verde olivo con sello dorado, apertura en video, música, galería y programa de graduación.',
        portadaPersonalizada: true,
        portadaWeb: 'https://nysatelier.pages.dev/demos/graduacion-olivo-beige/catalogo.webp'
      };
    }
    if (celeste) {
      item = {
        ...item,
        nombre: 'Promo Cielo Escolar',
        descripcion: 'Graduación de primaria con birrete animado, música, fotos y programa de la promoción.',
        portadaPersonalizada: true,
        portadaWeb: 'https://nysatelier.pages.dev/demos/graduacion-primaria-celeste/catalogo.webp'
      };
    }
    const card = layout.cloneNode(true);
    card.classList.remove('reveal');
    card.dataset.modelId = item.id;
    for (const axis of ['size', 'x', 'y']) {
      card.style.setProperty('--cover-' + axis, 'var(--cover-' + item.id + '-' + axis + ', var(--cover-general-' + axis + '))');
    }
    card.dataset.modelName = item.nombre;
    card.dataset.categoryLabel = categoryLabel(item.categoria);
    card.dataset.category = normalizeText(card.dataset.categoryLabel);
    card.dataset.search = normalizeText([item.nombre, item.descripcion, item.categoria, card.dataset.categoryLabel, item.id].join(' '));

    const image = card.querySelector('img');
    if (image) {
      image.draggable = false;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.removeAttribute('fetchpriority');
      const localCover = premiumCovers.get(item.id) || localCovers.get(item.id);
      const sheetCover = catalogImage(item.portadaWeb);
      const sharedEnvelope = /(?:^|\/)sobre-portada\.jpg(?:[?#]|$)/i.test(sheetCover);
      const replacement = item.portadaPersonalizada === true && sheetCover;
      const cover = replacement || ((!sharedEnvelope && !isOriginalCover(item.id, sheetCover)) && sheetCover) || localCover;
      image.alt = cover ? 'Portada de ' + item.nombre : '';
      if (cover) {
        image.dataset.coverSrc = cover;
      } else {
        image.remove();
      }

      const original = abc ? 'demos/graduacion-inicial-abc/'
        : olive ? 'demos/graduacion-olivo-beige/'
        : celeste ? 'demos/graduacion-primaria-celeste/'
        : rutaDemo === 'graduacion-primaria-azul-y-oro' ? 'demos/graduacion-primaria-original/index.html' : '';
      const demoHref = original || 'inv/?demo=' + encodeURIComponent(rutaDemo);
      const primaryBtn = card.querySelector('.btn-primary');
      if (primaryBtn) primaryBtn.href = demoHref;
      const actions=card.querySelector('.design-actions');
      if(actions && !original){
        const tryBtn=document.createElement('a');tryBtn.className='btn btn-outline';
        tryBtn.href=demoHref+'&personalizar=1';tryBtn.textContent='Personalizar';
        tryBtn.setAttribute('aria-label','Probar '+item.nombre+' con mis datos');
        actions.append(tryBtn);
      }

      if (cover && image.parentElement) {
        const coverLink = document.createElement('a');
        coverLink.className = 'design-media-link';
        coverLink.href = demoHref;
        coverLink.draggable = false;
        coverLink.addEventListener('contextmenu', event => event.preventDefault());
        coverLink.addEventListener('dragstart', event => event.preventDefault());
        coverLink.setAttribute('aria-label', 'Ver demo de ' + item.nombre);
        image.replaceWith(coverLink);
        const mark = document.createElement('span');
        mark.className = 'atelier-cover-mark';
        mark.setAttribute('aria-hidden', 'true');
        mark.textContent = 'N&S ATELIER';
        coverLink.append(image, mark);
      }
    }

    const titleEl = card.querySelector('h3');
    const descEl = card.querySelector('p');
    if (titleEl) titleEl.textContent = item.nombre;
    if (descEl) descEl.textContent = item.descripcion || '';

    const quote = card.querySelector('[data-quote-design]');
    if (quote) {
      quote.href = 'index.html?modelo=' + encodeURIComponent(item.id) + '#cotizador';
      quote.setAttribute('aria-label', 'Me interesa el diseño ' + item.nombre);
    }
    const media = card.querySelector('.design-media');
    if (media) {
      const favorite = document.createElement('button');
      favorite.type = 'button';
      favorite.className = 'catalog-favorite';
      favorite.setAttribute('aria-label', 'Favorito');
      const glyph = document.createElement('span');
      glyph.setAttribute('aria-hidden', 'true');
      favorite.append(glyph);
      favorite.addEventListener('click', event => {
        // Clicking a side card in 3D still selects it instead of saving it.
        if (viewMode === '3d' && card.dataset.offset !== '0') return;
        if (Date.now() < suppressCardClickUntil) { event.preventDefault(); return; }
        event.stopPropagation();
        toggleFavorite(card.dataset.modelId);
      });
      media.append(favorite);
      syncFavoriteButton(card);
    }
    return card;
  }

  function assembleCatalog(response, layout) {
    if (!response || response.ok !== true || !Array.isArray(response.items)) throw new Error();
    const items = response.items.filter(item => item && /^[a-z0-9-]{3,60}$/i.test(item.id) && typeof item.nombre === 'string');
    if (items.length !== response.items.length) throw new Error();
    const routes = window.NS_DEMO_REGISTRY?.catalogRoutes
      ? window.NS_DEMO_REGISTRY.catalogRoutes(items)
      : new Map(items.map(item => [item.id, { rutaDemo: item.id }]));
    return items.map(item => createCard(item, layout, routes.get(item.id)?.rutaDemo || item.id));
  }

  const CACHE_KEY = 'ns-atelier-catalog-swr-v1';
  const VIEW_KEY = 'ns-atelier-catalog-view';
  const FAVORITES_KEY = 'ns-atelier-catalog-favorites-v1';

  function parseFavorites(raw) {
    try {
      const ids = JSON.parse(raw || '[]');
      if (!Array.isArray(ids)) return new Set();
      return new Set(ids.filter(id => typeof id === 'string' && /^[a-z0-9-]{3,60}$/i.test(id)).slice(0, 500));
    } catch { return new Set(); }
  }
  let favorites = new Set();
  try { favorites = parseFavorites(localStorage.getItem(FAVORITES_KEY)); } catch { /* Session-only fallback. */ }
  let favoritesOnly = false;
  let sortMode = 'published';

  function syncFavoriteButton(card) {
    const btn = card.querySelector('.catalog-favorite');
    if (!btn) return;
    const saved = favorites.has(card.dataset.modelId);
    btn.setAttribute('aria-pressed', String(saved));
    btn.title = saved ? 'Quitar de favoritos' : 'Guardar en favoritos';
    btn.querySelector('span').textContent = saved ? '♥' : '♡';
  }

  function syncFavoriteControls() {
    allCards.forEach(syncFavoriteButton);
    if (catalogFavoriteCount) catalogFavoriteCount.textContent = '(' + new Set(allCards.filter(c => favorites.has(c.dataset.modelId)).map(c => c.dataset.modelId)).size + ')';
    catalogFavorites?.setAttribute('aria-pressed', String(favoritesOnly));
  }

  function toggleFavorite(id) {
    if (!/^[a-z0-9-]{3,60}$/i.test(id || '')) return;
    const saved = !favorites.has(id);
    if (saved && favorites.size >= 500) {
      if (catalogFavoriteNotice) catalogFavoriteNotice.textContent = 'Has alcanzado el límite de favoritos.';
      return;
    }
    if (saved) favorites.add(id);
    else favorites.delete(id);
    let persistent = true;
    try { localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites])); } catch { persistent = false; }
    syncFavoriteControls();
    if (catalogFavoriteNotice) catalogFavoriteNotice.textContent = persistent
      ? saved ? 'Modelo guardado en favoritos.' : 'Modelo eliminado de favoritos.'
      : 'Favoritos disponibles solo durante esta visita.';
    if (favoritesOnly) {
      renderVisibleCatalog();
      // The pressed card may have been removed; restore a useful focus target.
      catalogFavorites?.focus();
    }
  }

  const nameOrder = new Intl.Collator('es', { sensitivity: 'base', numeric: true });
  function selectCatalogCards(cards, term, category, onlyFavorites, savedIds, sort) {
    const tokens = normalizeText(term).trim().split(/\s+/).filter(Boolean);
    const filtered = cards.filter(card =>
      (category === 'all' || card.dataset.category === category) &&
      (!onlyFavorites || savedIds.has(card.dataset.modelId)) &&
      tokens.every(token => (card.dataset.search || '').includes(token)));
    if (sort === 'az' || sort === 'za') {
      const dir = sort === 'az' ? 1 : -1;
      filtered.sort((a, b) => dir * nameOrder.compare(a.dataset.modelName || '', b.dataset.modelName || ''));
    }
    return filtered;
  }
  try { sessionStorage.removeItem('ns-atelier-catalogo-v2'); } catch { /* Almacenamiento opcional. */ }

  let allCards = [];
  let filteredCards = [];
  let currentSignature = '';
  let activeCategory = 'all';
  let activeModelId = '';
  let activeIndex = 0;
  let lastFilteredKey = '';
  let suppressCardClickUntil = 0;

  let viewMode = 'grid';
  try {
    const savedView = sessionStorage.getItem(VIEW_KEY);
    if (savedView === 'grid' || savedView === '3d') viewMode = savedView;
  } catch { /* Opcional. */ }
  if (!catalog3dShell || !catalog3dTrack) viewMode = 'grid';

  function catalogSignature(response) {
    if (!response || !Array.isArray(response.items)) return '';
    return response.items.map(i => [
      i.id, i.nombre, i.descripcion, i.descripcionPersonalizada, i.categoria, i.precio, i.portadaWeb, i.portadaPersonalizada ? '1' : '0'
    ].join('\x1f')).join('\x1e') + '|' + String(response.whatsapp || '');
  }

  function persistCatalogCache(response) {
    if (!response?.ok || !Array.isArray(response.items)) return;
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: response }));
    } catch { /* Sin espacio disponible. */ }
  }

  function setInteractiveState(card, active) {
    card.querySelectorAll('a, button').forEach(ctrl => {
      if (active) ctrl.removeAttribute('tabindex');
      else ctrl.setAttribute('tabindex', '-1');
    });
  }

  function computeOffset(index, active, total) {
    let delta = index - active;
    if (total > 2) {
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
    }
    return delta;
  }

  function rebuildDots() {
    if (!catalog3dDots) return;
    const key = filteredCards.map(c => c.dataset.modelId || '').join(',');
    if (key === lastFilteredKey) return;
    lastFilteredKey = key;
    if (filteredCards.length <= 1) {
      catalog3dDots.replaceChildren();
      return;
    }
    const dots = filteredCards.map((card, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'catalog-3d-dot';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', card.dataset.modelName || ('Modelo ' + (idx + 1)));
      dot.dataset.index = String(idx);
      return dot;
    });
    catalog3dDots.replaceChildren(...dots);
  }

  function loadCover(card, loading, priority) {
    const image = card.querySelector('img[data-cover-src]');
    if (!image) return;
    image.loading = loading;
    image.setAttribute('fetchpriority', priority);
    if (!image.hasAttribute('src')) image.src = image.dataset.coverSrc;
  }

  function update3dLayout() {
    const total = filteredCards.length;
    if (!total) return;
    activeIndex = ((activeIndex % total) + total) % total;
    const activeCard = filteredCards[activeIndex];
    activeModelId = activeCard?.dataset.modelId || '';

    filteredCards.forEach((card, idx) => {
      const delta = computeOffset(idx, activeIndex, total);
      let state = '0';
      if (delta === 0) state = '0';
      else if (delta === 1 || delta === -1 || delta === 2 || delta === -2) state = String(delta);
      else state = delta > 0 ? 'far-pos' : 'far-neg';
      card.dataset.offset = state;
      const isCenter = delta === 0;
      const isOffscreen = Math.abs(delta) > 2;
      if (isOffscreen) card.setAttribute('aria-hidden', 'true');
      else card.removeAttribute('aria-hidden');
      setInteractiveState(card, isCenter);
      if (!isOffscreen) loadCover(card, 'eager', isCenter ? 'high' : 'auto');
    });

    rebuildDots();
    if (catalog3dDots) {
      catalog3dDots.querySelectorAll('.catalog-3d-dot').forEach((dot, idx) => {
        dot.setAttribute('aria-selected', String(idx === activeIndex));
      });
    }
    if (catalog3dMeta && activeCard) {
      catalog3dMeta.textContent = `${activeIndex + 1} / ${total} · ${activeCard.dataset.modelName || ''}`;
    }
    const disableNav = total <= 1;
    if (catalog3dPrev) catalog3dPrev.disabled = disableNav;
    if (catalog3dNext) catalog3dNext.disabled = disableNav;
  }

  function setActiveIndex(nextIdx) {
    if (!filteredCards.length) return;
    const total = filteredCards.length;
    activeIndex = ((nextIdx % total) + total) % total;
    update3dLayout();
  }

  function updateViewButtons() {
    const is3d = viewMode === '3d';
    viewMode3d?.setAttribute('aria-pressed', String(is3d));
    viewModeGrid?.setAttribute('aria-pressed', String(!is3d));
  }

  const catalogCategories = [
    ['Bodas', /\b(?:bodas?|matrimonios?)\b/],
    ['Aniversarios', /aniversario/],
    ['Graduaciones', /graduacion|egres/],
    ['Promociones', /promocion/],
    ['Fiestas infantiles', /infantil|infancia/],
    ['Cumpleaños', /cumplea/],
    ['XV años', /\bxv\b|quincea/],
    ['Bautizos', /bautiz/],
    ['Compromisos', /compromiso/],
    ['Galas y eventos', /gala|corporativ/],
    ['Otros', /^otros?$/]
  ];

  function categoryLabel(value) {
    const current = String(value || '').trim();
    const key = normalizeText(current);
    return catalogCategories.find(([,match]) => match.test(key))?.[0] || current;
  }

  function buildCategoryFilters(cards) {
    if (!catalogFilters) return;
    const seen = new Map();
    cards.forEach(card => {
      const key = card.dataset.category;
      const label = card.dataset.categoryLabel;
      if (key && label && !seen.has(key)) seen.set(key, label);
    });
    if (seen.size < 2) {
      activeCategory = 'all';
      catalogFilters.hidden = true;
      catalogFilters.replaceChildren();
      return;
    }
    if (activeCategory !== 'all' && !seen.has(activeCategory)) activeCategory = 'all';
    const buttons = [];
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'catalog-filter-pill';
    allBtn.dataset.category = 'all';
    allBtn.textContent = 'Todos';
    allBtn.setAttribute('aria-pressed', String(activeCategory === 'all'));
    buttons.push(allBtn);

    seen.forEach((label, key) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'catalog-filter-pill';
      btn.dataset.category = key;
      btn.textContent = label;
      btn.setAttribute('aria-pressed', String(activeCategory === key));
      buttons.push(btn);
    });
    catalogFilters.replaceChildren(...buttons);
    catalogFilters.hidden = false;
  }

  function renderVisibleCatalog() {
    if (!allCards.length) {
      filteredCards = [];
      if (catalog3dShell) catalog3dShell.hidden = true;
      catalogGrid.hidden = false;
      catalogGrid.replaceChildren();
      catalogStatus.hidden = false;
      catalogStatus.textContent = 'Por ahora no hay demos publicadas en el panel.';
      if (catalogCount) catalogCount.textContent = '';
      return;
    }

    const term = normalizeText(catalogSearch?.value.trim() || '');
    filteredCards = selectCatalogCards(allCards, term, activeCategory, favoritesOnly, favorites, sortMode);
    if (catalogReset) catalogReset.hidden = !term && activeCategory === 'all' && !favoritesOnly && sortMode === 'published';

    if (catalogCount) {
      if (term || activeCategory !== 'all' || favoritesOnly) {
        catalogCount.textContent = `${filteredCards.length} de ${allCards.length} modelos`;
      } else {
        catalogCount.textContent = allCards.length === 1
          ? '1 modelo disponible'
          : `${allCards.length} modelos disponibles`;
      }
    }

    if (!filteredCards.length) {
      if (catalog3dShell) catalog3dShell.hidden = true;
      catalogGrid.hidden = true;
      catalogGrid.replaceChildren();
      catalog3dTrack?.replaceChildren();
      catalogStatus.hidden = false;
      catalogStatus.textContent = favoritesOnly && !term && activeCategory === 'all'
        ? 'Aún no tienes favoritos publicados. Pulsa el corazón de un modelo para guardarlo.'
        : 'No encontramos modelos que coincidan con tu búsqueda.';
      return;
    }

    catalogStatus.hidden = true;

    if (viewMode === '3d' && catalog3dShell && catalog3dTrack) {
      catalogGrid.hidden = true;
      catalogGrid.replaceChildren();
      catalogGrid.removeAttribute('aria-busy');
      catalog3dShell.hidden = false;
      filteredCards.forEach(card => {
        card.hidden = false;
        card.classList.add('visible');
      });
      catalog3dTrack.replaceChildren(...filteredCards);
      const preserved = activeModelId
        ? filteredCards.findIndex(c => c.dataset.modelId === activeModelId)
        : -1;
      activeIndex = preserved >= 0 ? preserved : 0;
      lastFilteredKey = '';
      update3dLayout();
    } else {
      if (catalog3dShell) catalog3dShell.hidden = true;
      catalogGrid.hidden = false;
      const visibleSet = new Set(filteredCards);
      allCards.forEach(card => {
        delete card.dataset.offset;
        card.removeAttribute('aria-hidden');
        setInteractiveState(card, true);
        card.hidden = !visibleSet.has(card);
        card.classList.add('visible');
      });
      filteredCards.forEach((card, index) => {
        loadCover(card, index === 0 ? 'eager' : 'lazy', index === 0 ? 'high' : 'auto');
      });
      // Only attach matching cards, in their chosen order. Detached cards retain their state.
      catalogGrid.replaceChildren(...filteredCards);
    }
  }

  function setViewMode(nextMode) {
    if ((nextMode !== '3d' && nextMode !== 'grid') || viewMode === nextMode) return;
    if (nextMode === '3d' && (!catalog3dShell || !catalog3dTrack)) return;
    viewMode = nextMode;
    try { sessionStorage.setItem(VIEW_KEY, viewMode); } catch { /* Opcional. */ }
    updateViewButtons();
    renderVisibleCatalog();
  }

  viewMode3d?.addEventListener('click', () => setViewMode('3d'));
  viewModeGrid?.addEventListener('click', () => setViewMode('grid'));
  catalogSearch?.addEventListener('input', renderVisibleCatalog);
  catalogFavorites?.addEventListener('click', () => {
    favoritesOnly = !favoritesOnly;
    syncFavoriteControls();
    renderVisibleCatalog();
  });
  catalogSort?.addEventListener('change', () => {
    sortMode = ['az', 'za'].includes(catalogSort.value) ? catalogSort.value : 'published';
    renderVisibleCatalog();
  });
  catalogReset?.addEventListener('click', () => {
    favoritesOnly = false;
    activeCategory = 'all';
    sortMode = 'published';
    if (catalogSearch) catalogSearch.value = '';
    if (catalogSort) catalogSort.value = sortMode;
    buildCategoryFilters(allCards);
    syncFavoriteControls();
    renderVisibleCatalog();
    catalogSearch?.focus();
  });
  window.addEventListener('storage', event => {
    if (event.key !== FAVORITES_KEY && event.key !== null) return;
    favorites = parseFavorites(event.newValue);
    syncFavoriteControls();
    if (favoritesOnly) renderVisibleCatalog();
  });

  catalogFilters?.addEventListener('click', event => {
    const pill = event.target.closest('.catalog-filter-pill');
    if (!pill) return;
    activeCategory = pill.dataset.category || 'all';
    catalogFilters.querySelectorAll('.catalog-filter-pill').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn === pill));
    });
    renderVisibleCatalog();
  });

  catalog3dPrev?.addEventListener('click', () => setActiveIndex(activeIndex - 1));
  catalog3dNext?.addEventListener('click', () => setActiveIndex(activeIndex + 1));

  catalog3dDots?.addEventListener('click', event => {
    const dot = event.target.closest('.catalog-3d-dot');
    if (!dot) return;
    const idx = Number(dot.dataset.index);
    if (Number.isFinite(idx)) setActiveIndex(idx);
  });

  catalog3dTrack?.addEventListener('click', event => {
    if (Date.now() < suppressCardClickUntil) {
      event.preventDefault();
      return;
    }
    const card = event.target.closest('.design-card');
    if (!card || card.dataset.offset === '0') return;
    const idx = filteredCards.indexOf(card);
    if (idx >= 0) {
      event.preventDefault();
      setActiveIndex(idx);
    }
  });

  catalog3dStage?.addEventListener('keydown', event => {
    if (!filteredCards.length) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActiveIndex(activeIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveIndex(activeIndex - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(filteredCards.length - 1);
    }
  });

  if (catalog3dStage) {
    let pointerStart = null;
    catalog3dStage.addEventListener('pointerdown', event => {
      if (event.button !== 0 || event.target.closest('.catalog-3d-nav')) return;
      pointerStart = { x: event.clientX, y: event.clientY };
    }, { passive: true });
    const endSwipe = event => {
      if (!pointerStart) return;
      const dx = event.clientX - pointerStart.x;
      const dy = event.clientY - pointerStart.y;
      pointerStart = null;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        suppressCardClickUntil = Date.now() + 340;
        setActiveIndex(activeIndex + (dx < 0 ? 1 : -1));
      }
    };
    catalog3dStage.addEventListener('pointerup', endSwipe, { passive: true });
    catalog3dStage.addEventListener('pointercancel', () => { pointerStart = null; }, { passive: true });
  }

  function displayCatalog(response) {
    const sig = catalogSignature(response);
    if (sig && sig === currentSignature && allCards.length) return;
    const cards = assembleCatalog(response, cardTemplate);
    currentSignature = sig;
    allCards = cards.map((card, index) => {
      card.classList.add('visible');
      card.style.setProperty('--card-order', String(Math.min(index, 7)));
      const link = card.querySelector('.btn-primary');
      if (link) {
        link.removeAttribute('target');
        link.removeAttribute('rel');
      }
      return card;
    });
    catalogGrid.removeAttribute('aria-busy');
    if (catalogSearchWrap) {
      catalogSearchWrap.hidden = allCards.length < 1;
    }
    buildCategoryFilters(allCards);
    syncFavoriteControls();
    updateViewButtons();
    renderVisibleCatalog();
  }

  let lastRequest = 0;
  async function loadCatalog() {
    const requestId = ++lastRequest;
    if (catalogRetry) catalogRetry.hidden = true;

    if (requestId === 1 && window.nsCachedCatalog && !allCards.length) {
      try {
        displayCatalog(window.nsCachedCatalog);
      } catch { /* Caché ignorado si es inválido. */ }
    }

    if (!allCards.length) {
      catalogStatus.hidden = false;
      catalogStatus.textContent = 'Cargando modelos publicados…';
      catalogGrid.setAttribute('aria-busy', 'true');
    }

    try {
      const initialReq = window.nsInitialCatalogRequest || null;
      const response = await (requestId === 1 && initialReq ? initialReq : window.consultarPanel({ tipo: 'catalogo' }));
      if (requestId !== lastRequest) return;
      persistCatalogCache(response);
      displayCatalog(response);
    } catch {
      if (requestId !== lastRequest || allCards.length) return;
      allCards = [];
      filteredCards = [];
      if (catalogSearchWrap) catalogSearchWrap.hidden = true;
      if (catalog3dShell) catalog3dShell.hidden = true;
      catalogGrid.replaceChildren();
      catalogGrid.removeAttribute('aria-busy');
      catalogStatus.hidden = false;
      catalogStatus.textContent = 'No pudimos consultar las demos publicadas. Reintenta la carga.';
      if (catalogRetry) catalogRetry.hidden = false;
    }
  }

  updateViewButtons();
  catalogRetry?.addEventListener('click', loadCatalog);
  window.addEventListener('pageshow', event => { if (event.persisted) loadCatalog(); });
  loadCatalog();

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 120px 0px' });
    reveals.forEach(element => {
      element.classList.add('is-observed');
      io.observe(element);
    });
  } else {
    reveals.forEach(r => r.classList.add('visible'));
  }
})();

