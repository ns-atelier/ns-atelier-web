/* Red Vibrante · motor de la demo originalmente llamada Jardín de Seda.
   Conservamos el ID jardin-seda para no invalidar enlaces y datos existentes. */
(function () {
  'use strict';
  const DEFAULTS = Object.freeze({
    seal: 'https://static.tildacdn.net/tild3435-3731-4464-a537-636664626563/ChatGPT_Image_Aug_3_.png',
    flaps: [
      'https://static.tildacdn.net/tild6338-3733-4431-a363-306634383864/Polygon_4.png',
      'https://static.tildacdn.net/tild3636-6566-4132-b665-343766326335/Polygon_3.png',
      'https://static.tildacdn.net/tild6262-6339-4933-b833-343039643037/Polygon_2_1.png',
      'https://static.tildacdn.net/tild3762-3738-4361-b134-333538333135/Polygon_1_3.png'
    ],
    audio: 'https://pub-4dc8201144ca418fb604349c73e8c724.r2.dev/Alex%20Warren%20-%20Ordinary%20Lyrics.mp3'
  });

  function isGenericMedia(url, fileNames) {
    return fileNames.some(name => String(url || '').toLowerCase().includes(name));
  }
  function text(el, value) { if (el && value !== undefined && value !== null && String(value).trim()) el.textContent = String(value); }
  function readableDate(input) {
    const value = new Date(input);
    return Number.isFinite(value.valueOf())
      ? String(value.getDate()).padStart(2, '0') + '.' +
        String(value.getMonth() + 1).padStart(2, '0') + '.' +
        String(value.getFullYear()).slice(-2) : '';
  }
  function validMedia(src) {
    if (typeof src !== 'string' || !src.trim() || src === '__oculto__') return '';
    if (/^https:\/\//i.test(src)) return window.nsSiteUrl(src);
    if (/^\/(?:ns-atelier-web\/)?(?:inv|assets|images|demos)\//i.test(src)) return window.nsSiteUrl(src);
    if (/^(?:\.\/)?assets\//i.test(src)) return window.nsSiteUrl('inv/' + src.replace(/^\.\//, ''));
    return '';
  }
  function mediaImage(node, src) {
    if (!node) return;
    const url = validMedia(src);
    if (url) { node.src = url; node.loading = 'lazy'; node.decoding = 'async'; }
  }
  function makeEnvelope(media) {
    const overlay = document.getElementById('weiOverlay');
    overlay.classList.add('envelope-overlay', 'rv-envelope-mode');
    // El sello que se edita en la tarjeta «Sobre / portada» del panel
    // controla de verdad el sello del sobre animado de Red Vibrante.
    const seal = (isGenericMedia(media.sobre, ['sobre-portada.jpg', 'sobre-portada.webp'])
      ? '' : validMedia(media.sobre)) || validMedia(media.sello) || DEFAULTS.seal;
    // Mantener los IDs que usa el visor para la apertura y la edición visual.
    overlay.innerHTML = [
      '<div class="envelope-stage">',
        '<img class="env-flap env-left" alt="" src="' + DEFAULTS.flaps[0] + '">',
        '<img class="env-flap env-right" alt="" src="' + DEFAULTS.flaps[1] + '">',
        '<img class="env-flap env-bottom" alt="" src="' + DEFAULTS.flaps[2] + '">',
        '<img class="env-flap env-top" alt="" src="' + DEFAULTS.flaps[3] + '">',
        '<div class="seal-trigger">',
          '<img id="weiImg" alt="Sello para abrir la invitación" draggable="false">',
          '<span id="weiTapLabel" class="seal-label">Click to open</span>',
        '</div>',
      '</div>'
    ].join('');
    media.sobre = seal;
    // El HTML de referencia abre las solapas; no necesita video de apertura adicional.
    if (isGenericMedia(media.video, ['apertura-original.mp4'])) media.video = '';
    if (isGenericMedia(media.musica, ['melodia-original.mp3'])) media.musica = DEFAULTS.audio;
    if (!media.musica) media.musica = DEFAULTS.audio;
    media.__redVibrante = true;
  }
  function formatNumber(value, fallback) { return String(value === undefined || value === null ? fallback : value); }
  function countdown(container, dateString) {
    const date = dateString ? new Date(dateString) : new Date(2027, 6, 10, 16, 15);
    if (!Number.isFinite(date.valueOf()) || !container) return;
    const nums = ['days','hours','minutes','seconds'].map(x => container.querySelector('#' + x));
    function tick() {
      const delta = Math.max(0, date.valueOf() - Date.now());
      const vals = [
        Math.floor(delta / 86400000), Math.floor(delta / 3600000) % 24,
        Math.floor(delta / 60000) % 60, Math.floor(delta / 1000) % 60
      ];
      vals.forEach((n, i) => { if (nums[i]) nums[i].textContent = String(n).padStart(2, '0'); });
    }
    tick();
    const timer = setInterval(() => {
      if (!container.isConnected) { clearInterval(timer); return; }
      tick();
    }, 1000);
  }
  function drawSchedule(container, events) {
    if (!container || !Array.isArray(events) || !events.length) return;
    container.replaceChildren();
    events.forEach(item => {
      if (!item || typeof item !== 'object') return;
      const row = document.createElement('div'); row.className = 'timeline-item';
      const time = document.createElement('div'); time.className = 'timeline-time';
      time.textContent = formatNumber(item.hora, '');
      const diamond = document.createElement('div'); diamond.className = 'timeline-diamond';
      const title = document.createElement('div'); title.className = 'timeline-event';
      title.textContent = [item.nombre, item.detalle].filter(Boolean).join(' · ');
      row.append(time, diamond, title);
      container.append(row);
    });
  }
  function wireRsvp(root, data, payloadType) {
    const modal = root.querySelector('#rsvp-modal');
    const form = root.querySelector('#rsvp-form');
    const success = root.querySelector('#rsvp-success');
    const formUrl = validMedia(data.googleFormUrl);
    const number = String(data.whatsapp || '').replace(/\D/g, '');
    const isDemo = payloadType !== 'evento';
    const hasWhatsApp = /^[1-9]\d{9,14}$/.test(number);
    const trigger = root.querySelector('#open-rsvp');
    const close = root.querySelector('#close-rsvp');
    if (!isDemo && hasWhatsApp && form) {
      const submit = form.querySelector('button[type="submit"]');
      if (submit) submit.textContent = 'Enviar por WhatsApp';
    }
    function dismiss() {
      modal?.classList.remove('open');
      trigger?.focus({preventScroll:true});
    }
    trigger?.addEventListener('click', () => {
      if (!isDemo && formUrl) {
        window.open(formUrl, '_blank', 'noopener');
        return;
      }
      if (!modal) return;
      modal.classList.add('open');
      close?.focus({preventScroll:true});
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      root.querySelector('.rv-rsvp-hearts')?.remove();
      const burst = document.createElement('div');
      burst.className = 'rv-rsvp-hearts';
      burst.setAttribute('aria-hidden', 'true');
      const bounds = trigger.getBoundingClientRect();
      burst.style.left = (bounds.left + bounds.width / 2) + 'px';
      burst.style.top = (bounds.top + bounds.height / 2) + 'px';
      [-100, -74, -49, -20, 20, 49, 74, 100].forEach((offset, index) => {
        const heart = document.createElement('span');
        heart.style.setProperty('--heart-x', offset + 'px');
        heart.style.setProperty('--heart-y', (-44 - (index % 4) * 16) + 'px');
        heart.style.animationDelay = (index * 25) + 'ms';
        burst.append(heart);
      });
      root.append(burst);
      burst.lastElementChild.addEventListener('animationend', () => burst.remove(), {once:true});
    });
    close?.addEventListener('click', dismiss);
    modal?.addEventListener('click', event => { if (event.target === modal) dismiss(); });
    modal?.addEventListener('keydown', event => { if (event.key === 'Escape') dismiss(); });
    form?.addEventListener('submit', ev => {
      ev.preventDefault();
      if (!form.reportValidity()) return;
      if (isDemo) {
        form.hidden = true; form.style.display = 'none'; success.style.display = 'block';
        success.textContent = 'Esta es una demostración. No se ha guardado ninguna confirmación.';
        return;
      }
      const name = form.querySelector('[name="name"]')?.value.trim() || '';
      const attendance = form.querySelector('[name="attendance"]:checked')?.value || '';
      const intolerances = form.querySelector('[name="intolerances"]')?.value.trim() || '';
      if (hasWhatsApp) {
        const msg = 'Hola, respondo a la invitación. Nombre: ' + name + '. Respuesta: ' + attendance +
          (intolerances ? '. Intolerancias: ' + intolerances : '');
        window.open('https://wa.me/' + number + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
      } else {
        success.style.display = 'block';
        success.textContent = 'La confirmación todavía no está configurada para esta invitación.';
      }
    });
  }
  function startTyping(element) {
    const output = document.createElement('span');
    output.className = 'rv-type-output';
    output.setAttribute('aria-hidden','true');
    output.style.color = getComputedStyle(element).color;
    output.append(...[...element.childNodes].map(node=>node.cloneNode(true)));

    const walker = document.createTreeWalker(output, NodeFilter.SHOW_TEXT);
    const runs = [];
    let length = 0;
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const characters = Array.from(node.textContent);
      runs.push({ node, characters, start:length });
      length += characters.length;
      node.textContent = '';
    }
    if (!length) return () => {};
    element.classList.add('rv-typing');
    element.append(output);
    const duration = Math.min(3200, length * 28);
    let start;
    let frame;
    function stop() {
      cancelAnimationFrame(frame);
      output.remove();
      element.classList.remove('rv-typing');
    }
    function draw(now) {
      start ??= now;
      const count = Math.floor(Math.min(1, (now-start)/duration)*length);
      for (const run of runs) {
        run.node.textContent = run.characters.slice(0,Math.max(0,count-run.start)).join('');
      }
      if (count < length) frame = requestAnimationFrame(draw);
      else stop();
    }
    frame = requestAnimationFrame(draw);
    return stop;
  }

  function addFooterFlowers(footer) {
    const flowers = document.createElement('div');
    flowers.className = 'footer-flowers';
    flowers.setAttribute('aria-hidden', 'true');
    const red = 'uploads/eventos/20261125-121038-7f70e240-peonia-roja-de-petalos-aterciopelados.webp';
    const crimson = 'uploads/eventos/20261125-121118-f19a0ad9-peonia-carmesi-en-plena-floracion.webp';
    const ivory = 'uploads/eventos/20261125-121922-e0f98526-rosa-crema-en-floracion.webp';
    for (const file of [red, ivory, crimson, ivory, red]) {
      const flower = document.createElement('img');
      flower.alt = '';
      mediaImage(flower, window.nsSiteUrl('inv/assets/' + file));
      flowers.append(flower);
    }
    footer.append(flowers);
  }

  function showReveal(root, elegantEntrance) {
    const typingTargets = root.querySelectorAll('.rv-dress-title, .rv-dress-intro, .dress-row p, .rv-details-title, .rv-details-contact, .rv-details-gifts');
    typingTargets.forEach(el=>el.classList.add('rv-reveal'));
    if (elegantEntrance) {
      root.querySelectorAll('.section-title, .footer-flowers').forEach(el=>{
        if (!el.closest('[data-rv-welcome]')) el.classList.add('rv-reveal');
      });
      root.querySelectorAll('.location-img, .dress-row img, .footer-photo-wrap, .footer-flowers')
        .forEach(el=>el.classList.add('rv-photo-reveal'));
    }
    const targets = root.querySelectorAll('.rv-reveal, .color-palette .swatch, .details-flowers img, .footer-photo-wrap, #countdownContainer');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach(el=>el.classList.add('active'));
      return;
    }
    const typing = new Set(typingTargets);
    const stopTyping = new Map();
    const observer = new IntersectionObserver(entries => {
      for (const {target,isIntersecting,intersectionRatio} of entries) {
        if (!isIntersecting) {
          target.classList.remove('active');
          stopTyping.get(target)?.();
          stopTyping.delete(target);
        } else if (intersectionRatio >= .12 && !target.classList.contains('active')) {
          if (typing.has(target) && !root.closest('.visual-editor')) stopTyping.set(target,startTyping(target));
          target.classList.add('active');
        }
      }
    }, { threshold: [0,.12] });
    targets.forEach(el => observer.observe(el));
  }

  function revealWelcome(section) {
    if (!section || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    section.setAttribute('data-rv-welcome-pending', '');
    window.addEventListener('scroll', () => {
      if (document.body.classList.contains('locked')) return;
      const {top,bottom} = section.getBoundingClientRect();
      if (top >= innerHeight || bottom <= 0) section.setAttribute('data-rv-welcome-pending', '');
      else if (top < innerHeight * .86 && bottom > innerHeight * .14) {
        section.removeAttribute('data-rv-welcome-pending');
      }
    }, { passive: true, capture: true });
  }

  function revealLocation(image) {
    if (!image || image.complete) return;
    image.setAttribute('data-rv-image-pending','');
    const reveal = () => image.removeAttribute('data-rv-image-pending');
    image.addEventListener('load',reveal,{once:true});
    image.addEventListener('error',reveal,{once:true});
  }

  function animateTimeline(timeline, flower) {
    if (!timeline) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const marker = document.createElement('img');
    marker.alt = '';
    marker.loading = 'lazy';
    marker.decoding = 'async';
    marker.src = validMedia(flower) || window.nsSiteUrl('inv/assets/peonia-flor-marfil.webp');
    marker.hidden = flower === '__oculto__';
    marker.className = 'rv-timeline-marker';
    marker.setAttribute('aria-hidden', 'true');
    // Keep decorative motion outside the editable schedule.
    const section = timeline.parentElement;
    section.append(marker);
    let frame = 0;
    function update() {
      frame = 0;
      const box = timeline.getBoundingClientRect();
      const localTop = box.top - section.getBoundingClientRect().top;
      const distance = Math.max(0, box.height - 36);
      const step = still ? 0 : Math.min(distance, Math.max(0, innerHeight * .6 - box.top - 18));
      marker.style.top = (localTop + 18 + step) + 'px';
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    if (!still) window.addEventListener('scroll', queue, { passive: true, capture: true });
    window.addEventListener('resize', queue, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(queue).observe(timeline);
    queue();
  }


  function buildClosingGallery(track, media, showDemoPhotos) {
    if (!track) return;
    const existing = track.querySelector('img:not(.footer-photo-overlay)');
    if (!existing) return;
    const cover = track.querySelector('.footer-photo-overlay');
    existing.alt = 'Retrato de la pareja';
    existing.draggable = false;
    const slides = [existing];
    [['foto3','galeria-playa.webp','Paseo al atardecer junto al mar'],
     ['foto4','galeria-acantilado.webp','Abrazados junto al acantilado'],
     ['foto5',null,'Foto 4 de la pareja'],
     ['foto6',null,'Foto 5 de la pareja'],
     ['foto7',null,'Foto 6 de la pareja'],
     ['foto8',null,'Foto 7 de la pareja'],
     ['foto9',null,'Foto 8 de la pareja']].forEach(([field, file, alt]) => {
      const fallback = showDemoPhotos && file ? window.nsSiteUrl('inv/assets/peonia/' + file) : '';
      const source = validMedia(media[field]) || fallback;
      if (!source) return;
      const photo = document.createElement('img');
      photo.id = 'rv-galeria-' + field;
      photo.dataset.rvGalleryPhoto = field;
      photo.alt = alt;
      photo.draggable = false;
      photo.hidden = media[field] === '__oculto__';
      photo.loading = 'lazy';
      photo.decoding = 'async';
      photo.src = source;
      track.append(photo);
      slides.push(photo);
    });
    if (slides.length < 2) return;

    track.classList.add('rv-gallery');
    track.setAttribute('role', 'region');
    track.setAttribute('aria-label', 'Galería de fotos');
    const controls = document.createElement('div');
    controls.className = 'rv-gallery-controls';
    controls.innerHTML = '<button type="button" data-step="-1" aria-label="Foto anterior">‹</button>' +
      '<span class="rv-gallery-count" aria-live="polite"></span>' +
      '<button type="button" data-step="1" aria-label="Foto siguiente">›</button>';
    const frameElement = document.createElement('div');
    frameElement.className = 'rv-gallery-frame';
    track.before(frameElement);
    frameElement.append(track);
    if (cover) frameElement.append(cover);
    frameElement.after(controls);
    const [previous, next] = controls.querySelectorAll('button');
    const status = controls.querySelector('.rv-gallery-count');
    let available = [];
    let active = 0;
    let frame;

    function select(index, instant) {
      if (index < 0 || index >= available.length) return;
      const target = available[index];
      track.scrollTo({
        left: target.offsetLeft,
        behavior: instant || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      });
    }

    function update() {
      frame = 0;
      available = slides.filter(photo => !photo.hidden && photo.style.display !== 'none' && !photo.dataset.rvGalleryError);
      controls.hidden = available.length < 2;
      track.hidden = available.length === 0;
      cover?.classList.toggle('rv-overlay-hidden', available.length === 0);
      frameElement.hidden = available.length === 0;
      if (available.length === 0) return;
      active = available.reduce((nearest, photo, index) =>
        Math.abs(photo.offsetLeft - track.scrollLeft) < Math.abs(available[nearest].offsetLeft - track.scrollLeft)
          ? index : nearest, 0);
      const position = (active + 1) + ' / ' + available.length;
      if (status.textContent !== position) status.textContent = position;
      previous.disabled = active === 0;
      next.disabled = active === available.length - 1;
      slides.forEach(photo => photo.classList.toggle('rv-current-photo', available[active] === photo));
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    track.tabIndex = 0;
    track.addEventListener('keydown', event => {
      const step = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
      if (step) {
        event.preventDefault();
        select(active + step, false);
      }
    });
    track.addEventListener('scroll', scheduleUpdate, { passive: true });
    previous.addEventListener('click', () => select(active - 1, false));
    next.addEventListener('click', () => select(active + 1, false));
    const observer = new MutationObserver(scheduleUpdate);
    for (const photo of slides) {
      observer.observe(photo, { attributes: true, attributeFilter: ['hidden', 'style', 'src'] });
      photo.addEventListener('error', () => { photo.dataset.rvGalleryError = '1'; scheduleUpdate(); });
      photo.addEventListener('load', () => { delete photo.dataset.rvGalleryError; scheduleUpdate(); });
      photo.addEventListener('atelier-focus-gallery', () => select(available.indexOf(photo), true));
    }
    update();
  }

  function addPeoniaAtmosphere(root) {
    const layer = document.createElement('section');
    layer.className = 'rv-atmosphere';
    layer.dataset.nacarResourceGroup = 'Animación ambiental';
    layer.setAttribute('aria-hidden', 'true');
    const variations = [
      ['rv-petalo-rojo','petalo-rojo.webp','Pétalos rojos',5],
      ['rv-petalo-marfil','petalo-marfil.webp','Pétalos blancos',5],
      ['rv-corazon','destello-corazon.svg','Destellos de corazón',4]
    ];
    variations.forEach(([id, file, label, count], groupIndex) => {
      const group = document.createElement('div');
      group.id = id;
      group.className = groupIndex === 2 ? 'rv-heart-field' : 'rv-petal-field';
      group.setAttribute('title', label);
      const url = window.nsSiteUrl('inv/assets/peonia/' + file);
      group.style.backgroundImage = 'url(' + JSON.stringify(url) + ')';
      for (let index = 0; index < count; index++) {
        const element = document.createElement('span');
        element.dataset.rvParticle = '';
        element.style.setProperty('--rv-x', (7 + (index * 29 + groupIndex * 13) % 86) + '%');
        element.style.setProperty('--rv-y', (20 + (index * 19) % 67) + '%');
        element.style.setProperty('--rv-turn', (31 + index * 16) + 'deg');
        element.style.setProperty('--rv-drift', (index % 2 ? '-32px' : '31px'));
        element.style.setProperty('--rv-period', (groupIndex === 2 ? 7 + index * 1.4 : 14 + (index % 4) * 2) + 's');
        element.style.setProperty('--rv-delay', (-2.8 * index - groupIndex * 1.3) + 's');
        element.style.setProperty('--rv-size', (13 + (index * 3) % 10) + 'px');
        group.append(element);
      }
      layer.append(group);
    });
    root.append(layer);
  }

  window.renderRedVibrante = async function renderRedVibrante(data, template, media, payload, useDemoCalligraphy = false) {
    const response = await fetch(window.nsSiteUrl('inv/red-vibrante-template.html?v=confirmacion'), { cache: 'no-cache' });
    if (!response.ok) throw Error('No se pudo cargar la plantilla Red Vibrante.');
    const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
    const node = doc.querySelector('.rv-root');
    if (!node) throw Error('La plantilla Red Vibrante está incompleta.');
    const root = document.getElementById('root');
    root.replaceChildren(document.importNode(node, true));
    const rv = root.querySelector('.rv-root');
    document.body.classList.add('rv-mode');
    document.body.classList.toggle('rv-calligraphy',useDemoCalligraphy);
    const q = selector => rv.querySelector(selector);
    // Los datos editables del panel se reflejan sobre el diseño original.
    const tx = data.textos || {};
    const colors = data.colores || {};
    const customBg = colors.fondo || (template.fondo && template.fondo.toLowerCase() !== '#f7f0e5' ? template.fondo : '');
    if (customBg) rv.style.setProperty('--burgundy', customBg);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', customBg || '#66021f');
    if (colors.texto) rv.style.setProperty('--cream', colors.texto);
    if (!useDemoCalligraphy && data.fuente) rv.style.setProperty('--font-main', "'" + String(data.fuente).replace(/[^a-zA-Z ]/g, '') + "', Georgia, serif");
    const n1 = data.nombre1 || 'Viktor', n2 = data.nombre2 || 'Paula';
    const n = q('.hero-names');
    n.replaceChildren(document.createTextNode(n1));
    if (n2) {
      const amp = document.createElement('span'); amp.className = 'hero-amp'; amp.textContent = '&';
      n.append(amp, document.createTextNode(n2));
    }
    text(q('.hero-subtitle'), data.tipo || 'Wedding Day');
    const weddingDate = q('.hero-date');
    text(weddingDate, data.fechaCorta || readableDate(data.fecha));
    const day = /^(\d{4}-\d{2}-\d{2})(?:T|$)/.exec(data.fecha || '')?.[1];
    if (weddingDate && day) {
      const start = new Date(day + 'T00:00:00Z');
      if (Number.isFinite(+start) && start.toISOString().slice(0,10) === day) {
        const end = new Date(+start + 86400000).toISOString().slice(0,10);
        const calendar = new URL('https://calendar.google.com/calendar/render');
        calendar.search = new URLSearchParams({
          action: 'TEMPLATE',
          text: (data.tipo || 'Boda') + ' · ' + [n1,n2].filter(Boolean).join(' y '),
          dates: [day,end].map(value => value.replace(/-/g,'')).join('/'),
          location: [data.lugar,data.direccion].filter(Boolean).join(', ')
        });
        const action = document.createElement('a');
        action.className = 'rv-calendar-link';
        action.href = calendar.href;
        action.target = '_blank';
        action.rel = 'noopener noreferrer';
        const bg = document.createElement('img');
        bg.className = 'rv-calendar-bg';
        bg.src = window.nsSiteUrl('inv/assets/peonia/placa-agendar.webp?v=1');
        bg.alt = 'Placa decorativa de fecha';
        bg.decoding = 'async';
        const dateSpan = document.createElement('span');
        dateSpan.className = 'rv-calendar-date';
        dateSpan.append(...weddingDate.childNodes);
        const label = document.createElement('span');
        label.className = 'rv-calendar-label';
        label.textContent = 'Agendar';
        action.append(bg, dateSpan, label);
        weddingDate.replaceChildren(action);
      }
    }
    text(q('.footer-names'), n1 + (n2 ? ' y ' + n2 : ''));
    const welcome = q('[data-rv-welcome]');
    text(welcome?.querySelector('h2'), tx.tituloBienvenida);
    text(welcome?.querySelector('p'), data.mensaje);
    text(q('.rv-details-title'),tx.tituloDetalles);
    text(q('.rv-details-contact'),tx.textoDetalles);
    text(q('.rv-details-gifts'),tx.regalosDetalles);
    for (const [selector,title,description] of [
      ['.dress-row:not(.reverse)',tx.tituloCaballeros,tx.textoCaballeros],
      ['.dress-row.reverse',tx.tituloDamas,tx.textoDamas]
    ]) {
      const paragraph = q(selector)?.querySelector('p');
      text(paragraph?.querySelector('strong'),title);
      if (paragraph && description?.trim()) paragraph.lastChild.textContent = description;
    }
    text(q('.location-name'), data.lugar);
    text(q('.location-address'), data.direccion);
    text(q('.location-name')?.parentElement?.querySelector('h2'), tx.tituloUbicacion);
    text(q('.timeline')?.parentElement?.querySelector('h2'), tx.tituloPrograma);
    text(q('#countdownContainer')?.parentElement?.querySelector('h2'), tx.tituloCuenta);
    const palette = q('.color-palette');
    text(palette?.parentElement?.querySelector('h2'), tx.tituloVestimenta);
    const dressColors = data.paletaVestimenta;
    if (Array.isArray(dressColors) && dressColors.length === 4 && dressColors.every(color=>/^#[0-9a-f]{6}$/i.test(color))) {
      palette?.querySelectorAll('.swatch').forEach((swatch,index)=>{swatch.style.backgroundColor=dressColors[index];});
    }
    text(q('.rv-dress-intro'), data.vestimenta);
    const organizer = q('.organizer-name');
    if (data.organizador) text(organizer, data.organizador);
    else organizer.hidden = true;
    text(q('.footer-section h2'), data.despedida);
    text(q('#open-rsvp'), tx.clicAbrir);
    text(q('#open-rsvp')?.parentElement?.querySelector('h2'), tx.tituloRsvp);
    text(q('#open-rsvp')?.parentElement?.querySelector('.section-text'), tx.textoRsvp);
    text(q('.modal-subtitle'), data.rsvpLimite);
    drawSchedule(q('.timeline'), data.cronograma);
    const video = q('#bgVideo');
    if (video && validMedia(media.videoHero)) {
      video.pause();
      video.src = validMedia(media.videoHero);
      video.load();
    }
    if (video) {
      const syncHero = () => rv.classList.toggle('rv-video-ready',video.readyState >= 2 && !video.error);
      for (const event of ['loadeddata','error','emptied']) video.addEventListener(event,syncHero);
      syncHero();
    }
    const placePhoto = q('.location-img');
    mediaImage(placePhoto, isGenericMedia(media.lugar, ['jardin-venue.svg']) ? '' : media.lugar);
    revealLocation(placePhoto);
    const footerPhoto = q('.footer-photo-wrap');
    mediaImage(footerPhoto?.querySelector(':scope > img:not(.footer-photo-overlay)'), media.fotoCierre);
    buildClosingGallery(footerPhoto, media, useDemoCalligraphy);
    addPeoniaAtmosphere(rv);
    if (footerPhoto) addFooterFlowers(footerPhoto.parentElement);
    const flowerImages = rv.querySelectorAll('.hero-flowers img');
    if (media.ramaIzq && validMedia(media.ramaIzq)) mediaImage(flowerImages[0], media.ramaIzq);
    if (media.ramaDer && validMedia(media.ramaDer)) mediaImage(flowerImages[flowerImages.length - 1], media.ramaDer);
    if (media.flores && !isGenericMedia(media.flores, ['ornamento.svg'])) mediaImage(flowerImages[3], media.flores);
    ['foto1','foto2'].forEach((key, index) => {
      const photo = rv.querySelectorAll('.dress-row img')[index];
      if (media[key]) mediaImage(photo, media[key]);
    });
    const tel = q('.organizer-phone');
    const number = String(data.whatsapp || '').replace(/\D/g, '');
    if (tel) {
      if (number.length >= 10 && number.length <= 15) {
        tel.href = 'tel:+' + number; tel.textContent = '+' + number;
      } else {
        tel.hidden = true;
        tel.removeAttribute('href');
      }
    }
    // La fecha controlada por el panel es única para el texto y la cuenta regresiva.
    countdown(rv, data.fecha);
    wireRsvp(rv, data, payload.tipo);
    showReveal(rv, useDemoCalligraphy);
    revealWelcome(welcome);
    animateTimeline(q('.timeline'),media.rosaLinea);
    makeEnvelope(media);
    const heroVideo = video;
    document.getElementById('weiOverlay').addEventListener('click', () => {
      heroVideo?.play().catch(() => {});
    }, { once: true });
    document.title = (template.nombre || 'Peonía Carmesí') + ' · N&S ATELIER';
    return rv;
  };
})();
