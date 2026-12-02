(() => {
  'use strict';
  const SITE_CONFIG = {
    whatsapp: '51964513429'
  };

  function waUrl(msg) {
    return 'https://wa.me/' + SITE_CONFIG.whatsapp + '?text=' + encodeURIComponent(msg || '');
  }

  document.querySelectorAll('[data-wa]').forEach(el => {
    el.href = waUrl(el.dataset.wa);
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  });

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
  }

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
  const catalogCount = document.getElementById('catalogCount');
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
    ['olivo-marfil', 'https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/e4c841be-b806-4cde-b447-86c587fc090b/hero-frame.png'],
    ['nacar', 'https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/e4c841be-b806-4cde-b447-86c587fc090b/hero-frame.png'],
    ['jardin-eterno', 'https://template-eleganza.thedigitalyes.com/__l5e/assets-v1/8fb78d79-0490-4642-b16b-185377d48444/hero-frame-oval.png'],
    ['eleganza', 'https://template-eleganza.thedigitalyes.com/__l5e/assets-v1/8fb78d79-0490-4642-b16b-185377d48444/hero-frame-oval.png'],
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
    ['red-vibrante', 'assets/catalogo/catalogo-red-vibrante.webp'],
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
    ['nacar', 'https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/e4c841be-b806-4cde-b447-86c587fc090b/hero-frame.png'],
    ['eleganza', 'https://template-eleganza.thedigitalyes.com/__l5e/assets-v1/8fb78d79-0490-4642-b16b-185377d48444/hero-frame-oval.png'],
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
    if (/^https:\/\//i.test(value)) return window.nsSiteUrl(value);
    if (/^\/(?:ns-atelier-web\/)?(?:inv\/assets|images|assets)\/[\w.%/-]+(?:\?[\w.%~=&+-]+)?$/i.test(value)) return window.nsSiteUrl(value);
    if (/^(?:\.\/)?assets\/[\w.%/-]+$/i.test(value)) return window.nsSiteUrl('inv/' + value.replace(/^\.\//, ''));
    if (/^(?:\.\/)?images\/[\w.%/-]+$/i.test(value)) return window.nsSiteUrl(value.replace(/^\.\//, ''));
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

    const card = layout.cloneNode(true);
    card.classList.remove('reveal');
    card.dataset.search = normalizeText([item.nombre, item.descripcion, item.categoria, item.id].join(' '));

    const image = card.querySelector('img');
    if (image) {
      image.loading = 'lazy';
      image.decoding = 'async';
      image.removeAttribute('fetchpriority');
      const localCover = premiumCovers.get(item.id) || localCovers.get(item.id);
      const sheetCover = catalogImage(item.portadaWeb);
      const sharedEnvelope = /(?:^|\/)sobre-portada\.jpg(?:[?#]|$)/i.test(sheetCover);
      const replacement = item.portadaPersonalizada === true && sheetCover;
      const cover = replacement || (item.id === 'the-sacred-garden'
        ? localCover
        : ((!sharedEnvelope && !isOriginalCover(item.id, sheetCover) && sheetCover) || localCover));
      image.alt = cover ? 'Portada de ' + item.nombre : '';
      if (cover) {
        image.src = cover;
        image.addEventListener('error', () => {
          const backup = item.id === 'the-sacred-garden'
            ? ((replacement && localCover) || (typeof window.nsSiteUrl === 'function' ? window.nsSiteUrl('inv/assets/uploads/the-sacred-garden/20261122-233425-a4bc00c1-sobre-beige-con-sello-de-cera-roja-a-e.webp') : ''))
            : localCover;
          if (backup && image.src !== new URL(backup, location.href).href) {
            image.src = backup;
          } else {
            image.remove();
          }
        });
      } else {
        image.remove();
      }

      const demoHref = 'inv/?demo=' + encodeURIComponent(rutaDemo);
      const primaryBtn = card.querySelector('.btn-primary');
      if (primaryBtn) primaryBtn.href = demoHref;

      if (cover && image.parentElement) {
        const coverLink = document.createElement('a');
        coverLink.className = 'design-media-link';
        coverLink.href = demoHref;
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

    if (item.precio) {
      const price = document.createElement('p');
      price.textContent = String(item.precio);
      price.className = 'design-price';
      card.querySelector('.design-actions')?.before(price);
    }

    const quote = card.querySelector('[data-wa]');
    if (quote) {
      quote.dataset.wa = 'Hola, quiero cotizar el modelo ' + item.nombre + '.';
      quote.href = waUrl(quote.dataset.wa);
    }
    return card;
  }

  function assembleCatalog(response, layout) {
    if (!response || response.ok !== true || !Array.isArray(response.items)) throw new Error();
    const items = response.items.filter(item => item && /^[a-z0-9-]{3,60}$/i.test(item.id) && typeof item.nombre === 'string');
    if (items.length !== response.items.length) throw new Error();
    if (/^[1-9]\d{7,14}$/.test(response.whatsapp)) {
      SITE_CONFIG.whatsapp = response.whatsapp;
      document.querySelectorAll('[data-wa]').forEach(el => { el.href = waUrl(el.dataset.wa); });
    }
    const routes = window.NS_DEMO_REGISTRY?.catalogRoutes
      ? window.NS_DEMO_REGISTRY.catalogRoutes(items)
      : new Map(items.map(item => [item.id, { rutaDemo: item.id }]));
    return items.map(item => createCard(item, layout, routes.get(item.id)?.rutaDemo || item.id));
  }

  try { sessionStorage.removeItem('ns-atelier-catalogo-v2'); } catch { /* Almacenamiento opcional. */ }

  let renderedCards = [];

  function applySearchFilter() {
    if (!catalogSearch || !renderedCards.length) return;
    const term = normalizeText(catalogSearch.value.trim());
    let visibleCount = 0;
    renderedCards.forEach(card => {
      const match = !term || (card.dataset.search || '').includes(term);
      card.hidden = !match;
      if (match) visibleCount += 1;
    });
    if (catalogCount) {
      catalogCount.textContent = term
        ? `${visibleCount} de ${renderedCards.length} modelos`
        : `${renderedCards.length} modelos disponibles`;
    }
    catalogStatus.hidden = visibleCount > 0;
    if (visibleCount === 0) {
      catalogStatus.textContent = 'No encontramos modelos que coincidan con tu búsqueda.';
    }
  }

  catalogSearch?.addEventListener('input', applySearchFilter);

  function displayCatalog(response) {
    const cards = assembleCatalog(response, cardTemplate);
    renderedCards = cards;
    cards.forEach((card, index) => {
      card.classList.add('visible');
      card.style.setProperty('--card-order', String(Math.min(index, 7)));
      const image = card.querySelector('img');
      if (image) {
        image.loading = index < 3 ? 'eager' : 'lazy';
        image.decoding = 'async';
        image.setAttribute('fetchpriority', index === 0 ? 'high' : index < 3 ? 'auto' : 'low');
      }
      const link = card.querySelector('.btn-primary');
      if (link) {
        link.removeAttribute('target');
        link.removeAttribute('rel');
      }
    });
    catalogGrid.replaceChildren(...cards);
    catalogGrid.removeAttribute('aria-busy');
    if (catalogSearchWrap) {
      catalogSearchWrap.hidden = cards.length < 4;
    }
    if (catalogCount) {
      catalogCount.textContent = cards.length === 1
        ? '1 modelo disponible'
        : `${cards.length} modelos disponibles`;
    }
    if (catalogSearch && catalogSearch.value.trim()) {
      applySearchFilter();
    } else {
      catalogStatus.hidden = cards.length > 0;
      catalogStatus.textContent = 'Por ahora no hay demos publicadas en el panel.';
    }
  }

  let lastRequest = 0;
  async function loadCatalog() {
    const requestId = ++lastRequest;
    catalogStatus.hidden = false;
    catalogStatus.textContent = 'Cargando modelos publicados…';
    if (catalogRetry) catalogRetry.hidden = true;
    catalogGrid.setAttribute('aria-busy', 'true');
    try {
      const initialReq = typeof initialCatalogRequest !== 'undefined' ? initialCatalogRequest : null;
      const response = await (requestId === 1 && initialReq ? initialReq : window.consultarPanel({ tipo: 'catalogo' }));
      if (requestId !== lastRequest) return;
      displayCatalog(response);
    } catch {
      if (requestId !== lastRequest) return;
      renderedCards = [];
      if (catalogSearchWrap) catalogSearchWrap.hidden = true;
      catalogGrid.replaceChildren();
      catalogGrid.removeAttribute('aria-busy');
      catalogStatus.hidden = false;
      catalogStatus.textContent = 'No pudimos consultar las demos publicadas. Reintenta la carga.';
      if (catalogRetry) catalogRetry.hidden = false;
    }
  }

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
    }, { threshold: 0.12 });
    reveals.forEach(element => {
      element.classList.add('is-observed');
      io.observe(element);
    });
  } else {
    reveals.forEach(r => r.classList.add('visible'));
  }
})();
