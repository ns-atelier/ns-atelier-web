    const SITE_CONFIG = {
      whatsapp: '51964513429' // Reemplaza con tu número real (ej. 51987654321)
    };
    function waUrl(msg) {
      return 'https://wa.me/' + SITE_CONFIG.whatsapp + '?text=' + encodeURIComponent(msg);
    }
    document.querySelectorAll('[data-wa]').forEach(el => {
      el.href = waUrl(el.dataset.wa);
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    });
    document.getElementById('year').textContent = new Date().getFullYear();

    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    function setMobileMenu(open) {
      mainNav.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }
    menuToggle.addEventListener('click', () => setMobileMenu(!mainNav.classList.contains('open')));
    mainNav.addEventListener('click', event => {
      if (event.target.closest('a')) setMobileMenu(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && mainNav.classList.contains('open')) {
        setMobileMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
      document.getElementById('scrollProgress').style.width = pct + '%';
    }, { passive: true });

    const catalogGrid = document.getElementById('catalogGrid');
    const catalogStatus = document.getElementById('catalogStatus');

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
      ['the-sacred-garden','assets/catalogo/catalogo-the-sacred-garden.webp'],
      ['red-vibrante','assets/catalogo/catalogo-red-vibrante.webp'],
      ['nacar','assets/catalogo/catalogo-nacar.webp'],
      ['eleganza','assets/catalogo/catalogo-eleganza.webp'],
      ['odette','assets/catalogo/catalogo-odette.webp'],
      ['dolce-vita','assets/catalogo/catalogo-dolce-vita.webp?v=positano-20261123'],
      ['fresco','assets/catalogo/catalogo-fresco.webp'],
      ['theatre','assets/catalogo/catalogo-theatre.webp?v=telon-4x5'],
      ['blossom-oud','assets/catalogo/catalogo-blossom-oud.webp?v=dos-vistas'],
      ['ana-diego','assets/catalogo/catalogo-ana-diego.webp']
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
      if (!source || !url) return false;
      try {
        return new URL(url, location.href).pathname === new URL(window.nsSiteUrl(source), location.href).pathname;
      } catch { return false; }
    }

    function catalogImage(value) {
      if (typeof value !== 'string' || !value.trim()) return '';
      value = value.trim();
      if (/^https:\/\//i.test(value)) return window.nsSiteUrl(value);
      // Las rutas guardadas por el panel pueden comenzar en /inv/ o assets/.
      // La base del repositorio se resuelve sin depender de Netlify o de un dominio propio.
      if (/^\/(?:ns-atelier-web\/)?(?:inv\/assets|images|assets)\/[\w.%/-]+(?:\?[\w.%~=&+-]+)?$/i.test(value)) return window.nsSiteUrl(value);
      if (/^(?:\.\/)?assets\/[\w.%/-]+$/i.test(value)) return window.nsSiteUrl('inv/' + value.replace(/^\.\//, ''));
      if (/^(?:\.\/)?images\/[\w.%/-]+$/i.test(value)) return window.nsSiteUrl(value.replace(/^\.\//, ''));
      return '';
    }

    // Los IDs y sus alias identifican el diseño. El nombre público se puede editar.
    const DEMO_ID_ALIASES = window.NS_DEMO_REGISTRY.aliases;
    function createCard(item, layout, rutaDemo) {
      if (DEMO_ID_ALIASES[item.id]) item = { ...item, id: DEMO_ID_ALIASES[item.id] };
      if (item.id === 'theatre') {
        item = {...item,
          descripcion:item.descripcion || 'Telón que se abre, fecha raspable y detalles burgundy con música de boda.'};
      }
      if (item.id === 'fresco') {
        item = {...item,
          descripcion:item.descripcion || 'Texturas mediterráneas pintadas, flores de olivo, sobre animado y RSVP bilingüe.'};
      }
      if (item.id === 'dolce-vita') {
        item = { ...item,
          descripcion: item.descripcion || 'Un romance mediterráneo con sobre animado, fecha raspable y cartas flotantes.' };
      }
      if (item.id === 'odette') {
        item = { ...item,
          descripcion: /oscura|refinada|luminosa|noche dorada/i.test(item.descripcion || '')
            ? 'Bordados azul empolvado, cisnes, flores marfil y una celebración de ensueño.'
            : item.descripcion };
      }
      if (item.id === 'eleganza') {
        item = { ...item,
          descripcion:/jard[ií]n eterno|rosa empolvado|romance floral/i.test(item.descripcion||'')
            ? 'Marcos botánicos, ceremonia italiana frente al lago y celebración elegante.'
            : item.descripcion };
      }
      if (item.id === 'nacar') {
        item = { ...item,
          descripcion: /olivo|marfil|vegetal|serena|natural/i.test(item.descripcion || '')
            ? 'Perlas, encaje, detalles nacarados, fotografía que se descubre al raspar y una elegante ceremonia.'
            : item.descripcion };
      }
      if (item.id === 'red-vibrante') {
        item = { ...item,
          descripcion: /marfil|bot[aá]nic|seda/i.test(item.descripcion || '')
            ? 'Borgoña profundo, flores rubí, sobre animado y una celebración llena de emoción.'
            : item.descripcion };
      }
      const card = layout.cloneNode(true);
      card.classList.remove('reveal');
      const image = card.querySelector('img');
      // El template no debe heredar loading=eager de la primera portada.
      image.loading = 'lazy';
      image.decoding = 'async';
      image.removeAttribute('fetchpriority');
      const localCover = premiumCovers.get(item.id) || localCovers.get(item.id);
      const sheetCover = catalogImage(item.portadaWeb);
      const sharedEnvelope = /(?:^|\/)sobre-portada\.jpg(?:[?#]|$)/i.test(sheetCover);
      // Un reemplazo guardado en el panel tiene prioridad sobre la portada original.
      const replacement = item.portadaPersonalizada === true && sheetCover;
      const cover = replacement || (item.id === 'the-sacred-garden'
        ? localCover
        : ((!sharedEnvelope && !isOriginalCover(item.id, sheetCover) && sheetCover) || localCover));
      image.alt = cover ? 'Portada de ' + item.nombre : '';
      if (cover) {
        image.src = cover;
        image.addEventListener('error', () => {
          // Conservar siempre una imagen utilizable, incluso si falla la portada nueva.
          const backup = item.id === 'the-sacred-garden'
            ? (replacement && localCover || window.nsSiteUrl('inv/assets/uploads/the-sacred-garden/20261122-233425-a4bc00c1-sobre-beige-con-sello-de-cera-roja-a-e.webp'))
            : localCover;
          if (backup && image.src !== new URL(backup, location.href).href) {
            image.src = backup;
          } else {
            image.remove();
          }
        });
      } else image.remove();
      card.querySelector('h3').textContent = item.nombre;
      card.querySelector('p').textContent = item.descripcion || '';
      if (item.precio) {
        const price = document.createElement('p');
        price.textContent = item.precio;
        price.className = 'design-price';
        card.querySelector('.design-actions').before(price);
      }
      const demoHref = 'inv/?demo=' + encodeURIComponent(rutaDemo);
      card.querySelector('.btn-primary').href = demoHref;
      // La portada completa es un enlace táctil, además del botón de la tarjeta.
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
      const quote = card.querySelector('[data-wa]');
      quote.dataset.wa = 'Hola, quiero cotizar el modelo ' + item.nombre + '.';
      quote.href = waUrl(quote.dataset.wa);
      return card;
    }

    function assembleCatalog(response, layout) {
      if (!response || response.ok !== true || !Array.isArray(response.items)) throw new Error();
      const items = response.items.filter(item => item && /^[a-z0-9-]{3,60}$/i.test(item.id) && typeof item.nombre === 'string');
      if (items.length !== response.items.length) throw new Error();
      if (/^[1-9]\d{7,14}$/.test(response.whatsapp)) {
        SITE_CONFIG.whatsapp = response.whatsapp;
        document.querySelectorAll('[data-wa]').forEach(el => el.href = waUrl(el.dataset.wa));
      }
      const routes = window.NS_DEMO_REGISTRY.catalogRoutes(items);
      const cards = items.map(item => createCard(item, layout, routes.get(item.id).rutaDemo));
      return cards;
    }

    // No pintar datos de muestra ni cachés de sesiones anteriores:
    // provocaban que aparecieran otros modelos antes de la respuesta real.
    const cardTemplate = document.querySelector('#catalogCardTemplate').content.querySelector('.design-card');
    const catalogRetry = document.getElementById('catalogRetry');
    try { sessionStorage.removeItem('ns-atelier-catalogo-v2'); } catch { /* Almacenamiento opcional. */ }

    function displayCatalog(response) {
      const cards = assembleCatalog(response, cardTemplate);
      cards.forEach((card, index) => {
        card.classList.add('visible');
        // Retardo corto y limitado: ninguna tarjeta queda esperando varios segundos.
        card.style.setProperty('--card-order', String(Math.min(index, 7)));
        const image = card.querySelector('img');
        if (image) {
          image.loading = index < 3 ? 'eager' : 'lazy';
          image.decoding = 'async';
          image.setAttribute('fetchpriority', index === 0 ? 'high' : index < 3 ? 'auto' : 'low');
        }
        const link = card.querySelector('.btn-primary');
        if (link) { link.removeAttribute('target'); link.removeAttribute('rel'); }
      });
      catalogGrid.replaceChildren(...cards);
      catalogGrid.removeAttribute('aria-busy');
      catalogStatus.hidden = cards.length > 0;
      catalogStatus.textContent = 'Por ahora no hay demos publicadas en el panel.';
    }

    let lastRequest = 0;
    async function loadCatalog() {
      const requestId = ++lastRequest;
      catalogStatus.hidden = false;
      catalogStatus.textContent = 'Cargando modelos publicados…';
      catalogRetry.hidden = true;
      catalogGrid.setAttribute('aria-busy', 'true');
      try {
        const response = await (requestId === 1 ? initialCatalogRequest : window.consultarPanel({ tipo: 'catalogo' }));
        if (requestId !== lastRequest) return;
        // assembleCatalog valida la respuesta antes de tocar las tarjetas en pantalla.
        displayCatalog(response);
      } catch (error) {
        if (requestId !== lastRequest) return;
        catalogGrid.replaceChildren();
        catalogGrid.removeAttribute('aria-busy');
        catalogStatus.hidden = false;
        catalogStatus.textContent = 'No pudimos consultar las demos publicadas. Reintenta la carga.';
        catalogRetry.hidden = false;
      }
    }
    catalogRetry.addEventListener('click', loadCatalog);
    window.addEventListener('pageshow', event => { if (event.persisted) loadCatalog(); });
    loadCatalog();

    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
      }, { threshold: .12 });
      reveals.forEach(r => io.observe(r));
    } else {
      reveals.forEach(r => r.classList.add('visible'));
    }
