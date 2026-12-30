/* =====================================================================
   CONFIGURACIÓN RÁPIDA — EDITA AQUÍ TU WHATSAPP, REDES Y PRECIOS
===================================================================== */
(() => {
  'use strict';
  const SITE_CONFIG = {
    whatsapp: '51955286568',
    precios: {
      fecha: 'A consultar',
      plantilla: 'A consultar',
      personalizada: 'A consultar'
    }
  };

  // En conexiones costosas, conserva la reproducción manual y evita descargas silenciosas.
  function conservarDatos() {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    return Boolean(connection && (connection.saveData || ['slow-2g','2g'].includes(connection.effectiveType)));
  }
  function permitirAutoVideo() {
    return !conservarDatos() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function waUrl(msg, number = SITE_CONFIG.whatsapp) {
    return 'https://wa.me/' + number + '?text=' + encodeURIComponent(msg || '');
  }

  document.querySelectorAll('a[data-wa]').forEach(el => {
    el.href = waUrl(el.dataset.wa, el.dataset.waNumber);
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  });

  if (typeof window.consultarPanel === 'function') {
    window.consultarPanel({ tipo: 'contacto' }).then(res => {
      if (!res?.ok || !/^[1-9]\d{7,14}$/.test(res.whatsapp)) return;
      SITE_CONFIG.whatsapp = res.whatsapp;
      document.querySelectorAll('a[data-wa]').forEach(el => {
        el.href = waUrl(el.dataset.wa, el.dataset.waNumber);
      });
    }).catch(() => {});
  }

  document.querySelectorAll('[data-price]').forEach(el => {
    const k = el.dataset.price;
    if (SITE_CONFIG.precios[k]) el.textContent = SITE_CONFIG.precios[k];
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Menú móvil con soporte de teclado y cierre al hacer clic fuera
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if (menuToggle && mainNav) {
    function setMobileMenu(open) {
      mainNav.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }
    function syncNavSelection(activeHash = window.location.hash) {
      for (const link of mainNav.querySelectorAll('a[href^="#"]')) {
        if (link.hash && link.hash === activeHash) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
    window.addEventListener('hashchange', () => syncNavSelection());
    syncNavSelection();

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

    // Indicador activo de sección al desplazarse
    if ('IntersectionObserver' in window) {
      const sectionIds = [...mainNav.querySelectorAll('a[href^="#"]')]
        .map(a => a.hash.slice(1))
        .filter(Boolean);
      const observedSections = sectionIds
        .map(id => document.getElementById(id))
        .filter(Boolean);
      if (observedSections.length) {
        const visibleSections = new Set();
        const navObserver = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (entry.isIntersecting) visibleSections.add(entry.target);
            else visibleSections.delete(entry.target);
          }
          const readingLine = window.innerHeight * 0.4;
          const distance = section => {
            const rect = section.getBoundingClientRect();
            return Math.max(rect.top - readingLine, readingLine - rect.bottom, 0);
          };
          const active = [...visibleSections].sort((a,b) => distance(a) - distance(b))[0];
          syncNavSelection(active?.id ? '#' + active.id : '');
        }, { rootMargin: '-25% 0px -45% 0px', threshold: 0 });
        observedSections.forEach(sec => navObserver.observe(sec));
      }
    }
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

  // Las animaciones continuas conservan su fase, pero no trabajan fuera de vista.
  const syncPageMotion = () => document.documentElement.classList.toggle('atelier-tab-hidden', document.hidden);
  document.addEventListener('visibilitychange', syncPageMotion);
  syncPageMotion();
  if ('IntersectionObserver' in window) {
    const motionObserver = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle('atelier-motion-offscreen', !entry.isIntersecting);
    }, { rootMargin: '100px 0px', threshold: 0 });
    document.querySelectorAll('.hero-actions, .quote-card, .marquee-strip, .final-cta, #preguntas').forEach(el => motionObserver.observe(el));
  }

  const goldPhrases = {
    inicio: ['para recuerdos eternos.', 'para días inolvidables.', 'para momentos especiales.'],
    funciones: ['único.', 'a tu medida.', 'inolvidable.', 'creado para sorprender.'],
    videohistorias: ['una película.', 'un recuerdo eterno.', 'una historia única.']
  };

  function animateGoldPhrase(phrase) {
    const original = phrase.querySelector('.typed-original');
    const defaults = goldPhrases[phrase.dataset.typing];
    if (!original || !defaults) return;
    const getPhrases = () => (original.dataset.webPhrase ? [original.dataset.webPhrase, ...defaults.slice(1)] : defaults).map(text => Array.from(text));
    let phrases = getPhrases();
    let override = original.dataset.webPhrase;
    const output = document.createElement('span');
    output.className = 'typed-output';
    output.setAttribute('aria-hidden', 'true');
    output.textContent = phrases[0].join('');
    // Reservar el espacio de todas las frases para evitar saltos al escribir.
    const sizer = document.createElement('span');
    sizer.className = 'typed-sizer';
    sizer.setAttribute('aria-hidden', 'true');
    function reserveSpace() {
      sizer.replaceChildren(...phrases.map(chars => {
        const line = document.createElement('span');
        line.textContent = chars.join('');
        return line;
      }));
    }
    reserveSpace();
    phrase.append(output, sizer);

    let phraseIndex = 0;
    let length = phrases[0].length;
    let deleting = true;
    let started = false;
    let visible = false;
    let timer;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function step() {
      if (override !== original.dataset.webPhrase) {
        override = original.dataset.webPhrase;
        phrases = getPhrases();
        reserveSpace();
        phraseIndex = 0;
        length = 0;
        deleting = false;
      }
      const current = phrases[phraseIndex];
      length += deleting ? -1 : 1;
      output.textContent = current.slice(0, length).join('');
      let delay = deleting ? 34 : 65;
      if (!deleting && length === current.length) {
        deleting = true;
        delay = 1900;
      } else if (deleting && length === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 300;
      }
      timer = setTimeout(step, delay);
    }

    function syncTyping() {
      clearTimeout(timer);
      if (visible && !document.hidden && !motion.matches && document.documentElement.lang !== 'en') {
        phrase.classList.add('is-typing');
        timer = setTimeout(step, started ? 250 : 1900);
        started = true;
      } else {
        phrase.classList.remove('is-typing');
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (visible === entry.isIntersecting) return;
      visible = entry.isIntersecting;
      syncTyping();
    });
    observer.observe(phrase);
    document.addEventListener('visibilitychange', syncTyping);
    if (motion.addEventListener) motion.addEventListener('change', syncTyping);
    if ('MutationObserver' in window) new MutationObserver(syncTyping).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  }

  if ('IntersectionObserver' in window) {
    document.querySelectorAll('[data-typing]').forEach(animateGoldPhrase);
  }

  // Videohistorias 3D
  const videoHistorias = document.getElementById('videoHistorias');
  const reproducirConSonido = document.getElementById('reproducirConSonido');
  document.querySelectorAll('.video3d-examples img').forEach(img => {
    img.draggable = false;
    img.addEventListener('contextmenu', event => event.preventDefault());
  });

  if (videoHistorias) {
    const videoFrame = videoHistorias.closest('.video3d-figure');
    const videoDuration = videoFrame?.querySelector('[data-video-duration]');
    if (videoDuration) {
      const updateDuration = () => {
        const seconds = Math.round(videoHistorias.duration);
        const valid = Number.isFinite(seconds) && seconds > 0 && !videoHistorias.error;
        videoDuration.hidden = !valid;
        if (!valid) {
          videoDuration.removeAttribute('datetime');
          videoDuration.textContent = '';
          return;
        }
        const minutes = Math.floor(seconds / 60);
        const remainder = seconds % 60;
        videoDuration.dateTime = 'PT' + minutes + 'M' + remainder + 'S';
        videoDuration.textContent = minutes + ':' + String(remainder).padStart(2, '0');
      };
      for (const event of ['loadedmetadata', 'durationchange', 'emptied', 'error']) {
        videoHistorias.addEventListener(event, updateDuration);
      }
      updateDuration();
    }
    videoHistorias.addEventListener('contextmenu', event => event.preventDefault());
    // Mantener el tamaño de la muestra y adaptar el marco a los videos del panel.
    videoHistorias.addEventListener('loadedmetadata', () => {
      const url = videoHistorias.currentSrc || '';
      if (/videohistorias-actual\.(?:webm|mp4)(?:[?#]|$)/i.test(url)) return;
      if (!videoFrame || !videoHistorias.videoWidth || !videoHistorias.videoHeight) return;
      const ratio = videoHistorias.videoWidth / videoHistorias.videoHeight;
      if (ratio > 0.3 && ratio < 3) {
        videoFrame.style.setProperty('--cine-video-ratio',
          videoHistorias.videoWidth + ' / ' + videoHistorias.videoHeight);
      }
    }, { passive: true });

    const tieneObservador = 'IntersectionObserver' in window;
    let videoVisible = false;
    let mutedByAutoplay = false;
    let userPaused = false;
    let systemPausePending = false;

    function pauseFromSystem() {
      if (!videoHistorias.paused) {
        systemPausePending = true;
        videoHistorias.pause();
      }
    }
    videoHistorias.addEventListener('pause', () => {
      if (systemPausePending) {
        systemPausePending = false;
      } else if (!videoHistorias.ended && !videoHistorias.error) {
        userPaused = true;
      }
    });
    videoHistorias.addEventListener('play', () => { userPaused = false; });

    function videoPuedeReproducirse() {
      return !document.hidden && (!tieneObservador || videoVisible);
    }

    // Recuperación de reproducción sin sustituir la fuente elegida en el panel.
    if (videoFrame) {
      const recovery = document.createElement('div');
      recovery.className = 'video3d-retry';
      recovery.hidden = true;
      const message = document.createElement('p');
      message.setAttribute('role', 'status');
      const retry = document.createElement('button');
      retry.type = 'button';
      recovery.append(message, retry);
      videoFrame.append(recovery);
      let waitingTimer = null;

      function clearWaiting() {
        if (waitingTimer !== null) clearTimeout(waitingTimer);
        waitingTimer = null;
      }
      function hideRecovery() {
        clearWaiting();
        recovery.hidden = true;
      }
      function showRecovery(failed) {
        clearWaiting();
        const english = document.documentElement.lang.toLowerCase().startsWith('en');
        message.textContent = failed
          ? (english ? 'The video could not load.' : 'No se pudo cargar el vídeo.')
          : (english ? 'The video is taking longer than expected.' : 'El vídeo está tardando más de lo esperado.');
        retry.textContent = english ? 'Retry video' : 'Reintentar vídeo';
        recovery.hidden = false;
      }
      function watchWaiting() {
        if (waitingTimer !== null || !recovery.hidden || videoHistorias.paused || !videoPuedeReproducirse()) return;
        waitingTimer = setTimeout(() => {
          waitingTimer = null;
          if (!videoHistorias.paused && videoPuedeReproducirse()) showRecovery(false);
        }, 9000);
      }
      for (const event of ['play', 'waiting', 'stalled']) {
        videoHistorias.addEventListener(event, watchWaiting);
      }
      for (const event of ['playing', 'ended', 'emptied']) {
        videoHistorias.addEventListener(event, hideRecovery);
      }
      videoHistorias.addEventListener('pause', () => {
        if (!videoHistorias.error) hideRecovery();
        else clearWaiting();
      });
      videoHistorias.addEventListener('error', () => showRecovery(true));
      retry.addEventListener('click', () => {
        hideRecovery();
        pauseFromSystem();
        userPaused = false;
        videoHistorias.load();
        iniciarVideohistoria();
      });
      if (videoHistorias.error) showRecovery(true);
    }

    function actualizarBotonSonido() {
      if (reproducirConSonido) {
        reproducirConSonido.hidden = !mutedByAutoplay || !videoHistorias.muted;
      }
    }

    async function iniciarVideohistoria() {
      if (!videoHistorias.hasAttribute('src') && !videoHistorias.querySelector('source[src]')) return;
      try {
        await videoHistorias.play();
      } catch (error) {
        if (error.name !== 'NotAllowedError' || videoHistorias.muted || !videoPuedeReproducirse()) return;
        mutedByAutoplay = true;
        videoHistorias.muted = true;
        actualizarBotonSonido();
        try {
          await videoHistorias.play();
        } catch {
          if (reproducirConSonido) reproducirConSonido.textContent = 'Reproducir con sonido';
        }
      }
    }

    videoHistorias.addEventListener('playing', () => {
      if (reproducirConSonido) reproducirConSonido.textContent = 'Activar sonido';
      actualizarBotonSonido();
      if (!videoPuedeReproducirse()) pauseFromSystem();
    });
    videoHistorias.addEventListener('volumechange', actualizarBotonSonido);
    reproducirConSonido?.addEventListener('click', () => {
      userPaused = false;
      mutedByAutoplay = false;
      videoHistorias.muted = false;
      actualizarBotonSonido();
      iniciarVideohistoria();
    });

    function actualizarReproduccion() {
      if (!videoPuedeReproducirse()) pauseFromSystem();
      else if (!userPaused && permitirAutoVideo()) iniciarVideohistoria();
    }

    document.addEventListener('ns-web-content-updated', actualizarReproduccion);

    if (tieneObservador) {
      const umbralVisible = 0.25;
      const observadorVideo = new IntersectionObserver(([entrada]) => {
        const visible = entrada.isIntersecting && entrada.intersectionRatio >= umbralVisible;
        if (visible === videoVisible) return;
        videoVisible = visible;
        actualizarReproduccion();
      }, { rootMargin: '-74px 0px 0px', threshold: umbralVisible });
      observadorVideo.observe(videoHistorias);
      document.addEventListener('visibilitychange', actualizarReproduccion);
    }
  }

  // Vista previa en celular de portada
  const heroPreview = document.getElementById('heroPreviewVideo');
  const previewToggle = document.querySelector('.phone-playback');
  if (heroPreview && previewToggle) {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let inView = !('IntersectionObserver' in window);
    let playPreference;
    // Permite una vista previa manual sin descargar el vídeo en redes lentas.
    if (!permitirAutoVideo()) heroPreview.preload = 'none';
    previewToggle.hidden = false;

    function updatePreviewButton() {
      const playing = !heroPreview.paused;
      previewToggle.classList.toggle('is-playing', playing);
      previewToggle.setAttribute('aria-label', playing ? 'Pausar vista previa' : 'Reproducir vista previa');
    }
    function syncPreview() {
      if (heroPreview.error || (!heroPreview.hasAttribute('src') && !heroPreview.querySelector('source[src]'))) return;
      const shouldPlay = (playPreference ?? permitirAutoVideo()) && inView && !document.hidden;
      if (shouldPlay) heroPreview.play().catch(updatePreviewButton);
      else heroPreview.pause();
    }

    previewToggle.addEventListener('click', () => {
      playPreference = heroPreview.paused;
      syncPreview();
    });
    heroPreview.addEventListener('play', updatePreviewButton);
    heroPreview.addEventListener('pause', updatePreviewButton);
    heroPreview.closest('.phone-screen')?.addEventListener('contextmenu', event => event.preventDefault());
    heroPreview.addEventListener('error', () => { previewToggle.hidden = true; });
    heroPreview.addEventListener('loadedmetadata', () => {
      previewToggle.hidden = false;
      syncPreview();
    });
    document.addEventListener('visibilitychange', syncPreview);
    document.addEventListener('ns-web-content-updated', syncPreview);
    motion.addEventListener?.('change', syncPreview);
    if (!inView) {
      const observer = new IntersectionObserver(([entry]) => {
        inView = entry.intersectionRatio >= 0.25;
        syncPreview();
      }, { rootMargin: '-74px 0px 0px', threshold: 0.25 });
      observer.observe(heroPreview);
    }
    syncPreview();
  }

  // Cotizador de invitación digital + mapas + carga de modelos del panel
  const eventQuote = document.querySelector('#cotizador .quote-card');
  if (eventQuote) {
    for (const section of eventQuote.querySelectorAll('[data-quote-map]')) {
      const mapElement = id => document.getElementById('inv-' + section.dataset.quoteMap + '-' + id);
      const location = mapElement('ubicacion');
      const mapPanel = mapElement('mapa-panel');
      const mapToggle = mapElement('mapa-abrir');
      const mapFrame = mapElement('mapa-vista');
      const mapLink = mapElement('mapa-google');
      const mapInput = mapElement('mapa-enlace');
      const savedMap = mapElement('mapa-guardado');
      const mapStatus = mapElement('mapa-estado');
      const mapSearchBtn = mapElement('mapa-buscar');
      const mapSaveBtn = mapElement('mapa-guardar');
      if (!location || !mapPanel || !mapToggle || !mapFrame || !mapLink || !mapInput || !savedMap || !mapStatus) continue;

      function mapsSearch(query) {
        return 'https://www.google.com/maps/search/?' + new URLSearchParams({ api: '1', query });
      }
      function showMap(query) {
        mapLink.href = mapsSearch(query);
        mapFrame.src = 'https://maps.google.com/maps?' + new URLSearchParams({ q: query, output: 'embed' });
        mapFrame.hidden = false;
      }
      function toggleMap(open) {
        mapPanel.hidden = !open;
        mapToggle.setAttribute('aria-expanded', String(open));
      }
      function updateMapSearch() {
        const query = location.value.trim();
        if (query) {
          showMap(query);
          mapStatus.textContent = '';
        } else {
          mapStatus.textContent = 'Escribe una dirección o un nombre de lugar para buscar.';
          location.focus();
        }
      }
      mapToggle.addEventListener('click', () => {
        toggleMap(mapPanel.hidden);
        if (!mapPanel.hidden && location.value.trim()) updateMapSearch();
      });
      mapSearchBtn?.addEventListener('click', updateMapSearch);
      location.addEventListener('input', () => {
        savedMap.value = '';
        mapInput.value = '';
        mapFrame.hidden = true;
        mapLink.href = 'https://www.google.com/maps';
        mapStatus.textContent = '';
      });
      mapInput.addEventListener('input', () => { savedMap.value = ''; mapStatus.textContent = ''; });
      mapSaveBtn?.addEventListener('click', () => {
        const pasted = mapInput.value.trim();
        const query = location.value.trim();
        let url;
        if (pasted) {
          try {
            const candidate = new URL(pasted);
            const isGoogleMaps = candidate.hostname === 'maps.app.goo.gl' ||
              candidate.hostname === 'maps.google.com' ||
              (/^www\.google\.(?:com|com\.pe|pe)$/.test(candidate.hostname) && /^\/maps(?:[/?]|$)/.test(candidate.pathname)) ||
              (candidate.hostname === 'goo.gl' && candidate.pathname.startsWith('/maps/'));
            if (candidate.protocol === 'https:' && isGoogleMaps && !candidate.username && !candidate.password) url = candidate.href;
          } catch { /* El mensaje explica el formato esperado. */ }
          if (!url) {
            mapStatus.textContent = 'Pega un enlace válido de Google Maps.';
            mapInput.focus();
            return;
          }
        } else if (query) {
          url = mapsSearch(query);
        }
        if (!url) {
          mapStatus.textContent = 'Escribe la dirección o pega el enlace de Google Maps.';
          location.focus();
          return;
        }
        savedMap.value = url;
        mapStatus.textContent = pasted ? 'Enlace de Google Maps guardado.' : 'Dirección guardada con su enlace de búsqueda en Google Maps.';
        toggleMap(false);
        mapToggle.focus();
      });
    }

    const design = document.getElementById('inv-diseno');
    const status = document.getElementById('inv-diseno-estado');
    const requestedModel = new URLSearchParams(location.search).get('modelo');
    if (requestedModel) eventQuote.open = true;
    let catalogRequested = false;
    eventQuote.addEventListener('toggle', async () => {
      if (!eventQuote.open || catalogRequested || !design || !status || typeof window.consultarPanel !== 'function') return;
      catalogRequested = true;
      status.textContent = 'Cargando diseños del catálogo…';
      try {
        const { items } = await window.consultarPanel({ tipo: 'catalogo' });
        const names = [...new Set(items.map(item => item.nombre.trim()).filter(Boolean))];
        const recommendation = design.options[design.options.length - 1];
        if (recommendation) recommendation.before(...names.map(name => new Option(name, name)));
        const requested = items.find(item => item.id === requestedModel);
        if (requested && !design.value) design.value = requested.nombre.trim();
        status.textContent = names.length ? '' : 'Todavía no hay diseños publicados.';
      } catch {
        catalogRequested = false;
        status.textContent = 'No pudimos cargar los diseños. Puedes pedir una recomendación.';
      }
    });
  }

  // Envío de cotizadores a WhatsApp
  document.querySelectorAll('[data-quote] form').forEach(form => {
    const music = form.querySelector('#inv-musica');
    music?.addEventListener('input', () => music.setCustomValidity(''));
    const conditionalFields = form.querySelectorAll('[data-show-for]');
    function syncQuoteQuestions() {
      for (const field of conditionalFields) {
        const select = document.getElementById(field.dataset.showFor);
        if (!select) continue;
        field.hidden = !field.dataset.showValue.split('|').includes(select.value);
        for (const control of field.querySelectorAll('input, select, textarea')) {
          control.disabled = field.hidden;
        }
      }
    }
    form.addEventListener('invalid', event => {
      const details = event.target.closest('.quote-more');
      if (details) details.open = true;
    }, true);
    form.addEventListener('change', syncQuoteQuestions);
    window.addEventListener('pageshow', syncQuoteQuestions);
    syncQuoteQuestions();

    // Mantener una alternativa por si el navegador no abre WhatsApp.
    const handoff = document.createElement('div');
    handoff.className = 'quote-handoff';
    handoff.hidden = true;
    const handoffText = document.createElement('p');
    handoffText.setAttribute('role', 'status');
    const openAgain = document.createElement('a');
    openAgain.className = 'btn btn-primary';
    openAgain.target = '_blank';
    openAgain.rel = 'noopener noreferrer';
    const copyMessage = document.createElement('button');
    copyMessage.type = 'button';
    copyMessage.className = 'btn btn-outline';
    handoff.append(handoffText, openAgain, copyMessage);
    form.append(handoff);
    let preparedMessage = '';
    function clearHandoff() {
      handoff.hidden = true;
      preparedMessage = '';
      openAgain.removeAttribute('href');
    }
    form.addEventListener('input', clearHandoff);
    form.addEventListener('change', clearHandoff);
    copyMessage.addEventListener('click', async () => {
      if (!preparedMessage) return;
      const english = document.documentElement.lang === 'en';
      try {
        await navigator.clipboard.writeText(preparedMessage);
        handoffText.textContent = english ? 'Message copied.' : 'Mensaje copiado.';
      } catch {
        window.prompt(english ? 'Copy your message' : 'Copia tu mensaje', preparedMessage);
      }
    });

    form.addEventListener('submit', event => {
      event.preventDefault();
      if (music?.value.trim()) {
        let validYoutube = false;
        try {
          const link = new URL(music.value.trim());
          const youtube = /^(?:(?:www|m|music)\.)?youtube\.com$/.test(link.hostname);
          const videoPath = (link.pathname === '/watch' && link.searchParams.get('v')) ||
            /^\/(?:shorts|live|embed)\/[\w-]+/.test(link.pathname);
          validYoutube = ['https:', 'http:'].includes(link.protocol) && !link.username && !link.password &&
            ((youtube && Boolean(videoPath)) || (link.hostname === 'youtu.be' && /^\/[\w-]+/.test(link.pathname)));
        } catch {
          validYoutube = false;
        }
        if (!validYoutube) {
          music.setCustomValidity('Pega un enlace de YouTube que abra el video de la canción.');
          const more = music.closest('.quote-more');
          if (more) more.open = true;
          music.reportValidity();
          return;
        }
      }
      const service = form.closest('[data-quote]')?.dataset.quote || 'un servicio';
      const english = document.documentElement.lang === 'en';
      const greeting = english
        ? (music ? 'Hello NyS Atelier, I would like to discuss a digital invitation.' : 'Hello NyS Atelier, I would like to discuss a 3D video story.')
        : form.dataset.wa || 'Hola N&S ATELIER, me gustaría conversar sobre ' + service + '.';
      const data = new FormData(form);
      function answerLine(label, values) {
        return values.length ? [label.replace(' (opcional)', '') + ': ' + values.join(', ')] : [];
      }
      const sections = [...form.querySelectorAll('.quote-section')];
      const lines = sections.length ? sections.flatMap(section => {
        const answers = [...section.querySelectorAll('[name]')].flatMap(control => {
          if (control.matches(':disabled') || !data.has(control.name)) return [];
          const entries = english && control.tagName === 'SELECT' && control.value
            ? [...control.selectedOptions].map(option => option.textContent) : data.getAll(control.name);
          const values = entries.map(value => String(value).trim()).filter(Boolean);
          if (control.type === 'date' && values.length) values[0] = values[0].split('-').reverse().join('/');
          const label = (english ? (control.labels?.[0]?.textContent || window.atelierEnglish?.(control.name) || control.name) : control.name).replace(/^¿|\?$/g, '');
          return answerLine(label, values).map(line => '• ' + line.replace(/\r?\n/g, '\n  '));
        });
        const legendText = section.querySelector('legend')?.textContent || '';
        return answers.length ? ['*' + legendText + '*', ...answers, ''] : [];
      }) : [...new Set(data.keys())].flatMap(label =>
        answerLine(label, data.getAll(label).map(value => String(value).trim()).filter(Boolean)));
      preparedMessage = [greeting, '', ...lines].join('\n');
      const url = waUrl(preparedMessage);
      openAgain.href = url;
      openAgain.textContent = english ? 'Open WhatsApp again' : 'Abrir WhatsApp nuevamente';
      copyMessage.textContent = english ? 'Copy message' : 'Copiar mensaje';
      handoffText.textContent = english
        ? 'Your message is ready. If WhatsApp did not open, try again or copy it.'
        : 'Tu mensaje está listo. Si WhatsApp no se abrió, vuelve a intentarlo o cópialo.';
      handoff.hidden = false;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  });

  // Interacción táctil y cambio de color en tarjetas de características
  const featureGrid = document.querySelector('#funciones .features-grid');
  const featureMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const featureFeedback = new WeakMap();
  if (featureGrid) {
    const featureCards = [...featureGrid.querySelectorAll('.feat-card')];
    featureCards.forEach(card => {
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-pressed', 'false');
    });
    function toggleFeatureCard(card) {
      const willActivate = !card.classList.contains('is-active');
      featureCards.forEach(item => {
        const active = item === card && willActivate;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      if (featureMotion.matches || !card.animate) return;
      featureFeedback.get(card)?.forEach(animation => animation.cancel());
      const timing = { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' };
      const tile = card.animate([{ scale: 1 }, { scale: 0.975, offset: 0.32 }, { scale: 1 }], timing);
      const svg = card.querySelector('.feat-icon svg');
      const animations = [tile];
      if (svg?.animate) {
        animations.push(svg.animate([
          { transform: 'none' },
          { transform: 'translateY(-4px) rotate(-8deg) scale(1.1)', offset: 0.42 },
          { transform: 'none' }
        ], timing));
      }
      featureFeedback.set(card, animations);
    }
    featureGrid.addEventListener('click', event => {
      const card = event.target.closest('.feat-card');
      if (card) toggleFeatureCard(card);
    });
    featureGrid.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const card = event.target.closest('.feat-card');
      if (!card) return;
      event.preventDefault();
      toggleFeatureCard(card);
    });
  }

  // Animaciones editoriales escalonadas al hacer scroll
  const reveals = document.querySelectorAll('.reveal');
  document.querySelectorAll('.features-grid, .video3d-examples, .how-steps').forEach(group => {
    group.querySelectorAll(':scope > .reveal').forEach((item, index) => {
      item.style.setProperty('--reveal-delay', Math.min(index, 5) * 55 + 'ms');
    });
  });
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

  // Perspectiva 3D sutil en el visor principal de escritorio (clamped +/-5 deg)
  const phoneStage = document.querySelector('.phone-stage');
  const phoneFrame = phoneStage?.querySelector('.phone-frame');
  if (phoneStage && phoneFrame && window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let tiltRaf = 0;
    let nextRx = 0;
    let nextRy = 0;
    const applyTilt = () => {
      tiltRaf = 0;
      phoneFrame.style.setProperty('--phone-rx', nextRx.toFixed(2) + 'deg');
      phoneFrame.style.setProperty('--phone-ry', nextRy.toFixed(2) + 'deg');
    };
    phoneStage.addEventListener('pointermove', ev => {
      const rect = phoneStage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(-1, Math.min(1, ((ev.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((ev.clientY - rect.top) / rect.height) * 2 - 1));
      nextRx = -ny * 4.5;
      nextRy = nx * 5;
      if (!tiltRaf) tiltRaf = requestAnimationFrame(applyTilt);
    }, { passive: true });
    phoneStage.addEventListener('pointerleave', () => {
      nextRx = 0;
      nextRy = 0;
      if (!tiltRaf) tiltRaf = requestAnimationFrame(applyTilt);
    });
  }

  // Precarga silenciosa del catálogo para carga instantánea al abrirlo
  const CATALOG_CACHE_KEY = 'ns-atelier-catalog-swr-v1';
  const CATALOG_PREWARM_MS = 5 * 60 * 1000;
  let catalogPrewarmed = false;
  function prewarmCatalog(prefetchCovers) {
    if (conservarDatos() || catalogPrewarmed || typeof window.consultarPanel !== 'function') return;
    catalogPrewarmed = true;
    try {
      const raw = localStorage.getItem(CATALOG_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.ts === 'number' && (Date.now() - parsed.ts) < CATALOG_PREWARM_MS &&
            parsed.data?.ok === true && Array.isArray(parsed.data.items) && parsed.data.items.length) {
          if (prefetchCovers) prefetchTopCatalogCovers(parsed.data.items);
          return;
        }
      }
    } catch { /* Almacenamiento local opcional. */ }
    window.consultarPanel({ tipo: 'catalogo' }).then(res => {
      if (!res?.ok || !Array.isArray(res.items) || !res.items.length) return;
      try {
        localStorage.setItem(CATALOG_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: res }));
      } catch { /* Sin espacio disponible. */ }
      if (prefetchCovers) prefetchTopCatalogCovers(res.items);
    }).catch(() => {});
  }
  function prefetchTopCatalogCovers(items) {
    if (typeof window.nsAssetUrl !== 'function') return;
    items.slice(0, 3).forEach(item => {
      const src = window.nsAssetUrl(item?.imagen || '');
      if (!src || !/^https?:\/\/|^\//i.test(src)) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
    });
  }
  document.querySelectorAll('a[href*="catalogo.html"]').forEach(link => {
    link.addEventListener('pointerenter', () => prewarmCatalog(true), { once: true, passive: true });
    link.addEventListener('focus', () => prewarmCatalog(true), { once: true, passive: true });
  });
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(() => prewarmCatalog(false), { timeout: 2200 });
  } else {
    setTimeout(() => prewarmCatalog(false), 1600);
  }
})();

