    /* =====================================================================
       CONFIGURACIÓN RÁPIDA — EDITA AQUÍ TU WHATSAPP, REDES Y PRECIOS
    ===================================================================== */
    const SITE_CONFIG = {
      whatsapp: '51964513429', // Reemplaza con tu número real (ej. 51987654321)
      precios: {
        fecha: 'A consultar',
        plantilla: 'A consultar',
        personalizada: 'A consultar'
      }
    };

    function waUrl(msg, number = SITE_CONFIG.whatsapp) {
      return 'https://wa.me/' + number + '?text=' + encodeURIComponent(msg);
    }

    document.querySelectorAll('a[data-wa]').forEach(el => {
      el.href = waUrl(el.dataset.wa, el.dataset.waNumber);
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    });
    window.consultarPanel({tipo:'contacto'}).then(res => {
      if (!/^[1-9]\d{7,14}$/.test(res.whatsapp)) return;
      SITE_CONFIG.whatsapp = res.whatsapp;
      document.querySelectorAll('a[data-wa]').forEach(el => el.href = waUrl(el.dataset.wa, el.dataset.waNumber));
    }).catch(() => {});
    document.querySelectorAll('[data-price]').forEach(el => {
      const k = el.dataset.price;
      if (SITE_CONFIG.precios[k]) el.textContent = SITE_CONFIG.precios[k];
    });
    document.getElementById('year').textContent = new Date().getFullYear();

    // Menú móvil
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    function setMobileMenu(open) {
      mainNav.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }
    function syncNavSelection() {
      for (const link of mainNav.querySelectorAll('a[href^="#"]')) {
        if (link.hash === window.location.hash) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
    window.addEventListener('hashchange', syncNavSelection);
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

    // Barra de progreso de scroll
    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
      document.getElementById('scrollProgress').style.width = pct + '%';
    }, { passive: true });

    const goldPhrases = {
      inicio: ['para recuerdos eternos.', 'para días inolvidables.', 'para momentos especiales.'],
      videohistorias: ['una película.']
    };

    function animateGoldPhrase(phrase) {
      const original = phrase.querySelector('.typed-original');
      const defaults = goldPhrases[phrase.dataset.typing];
      const getPhrases = () => (original.dataset.webPhrase ? [original.dataset.webPhrase, ...defaults.slice(1)] : defaults).map(text => Array.from(text));
      let phrases = getPhrases();
      let override = original.dataset.webPhrase;
      const output = document.createElement('span');
      output.className = 'typed-output';
      output.setAttribute('aria-hidden', 'true');
      output.textContent = phrases[0].join('');
      phrase.append(output);

      let phraseIndex = 0;
      let length = phrases[0].length;
      let deleting = true;
      let started = false;
      let visible = false;
      let timer;

      function step() {
        if (override !== original.dataset.webPhrase) {
          override = original.dataset.webPhrase;
          phrases = getPhrases();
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
        if (visible && !document.hidden) {
          phrase.classList.add('is-typing');
          timer = setTimeout(step, started ? 250 : 1900);
          started = true;
        }
      }

      const observer = new IntersectionObserver(([entry]) => {
        if (visible === entry.isIntersecting) return;
        visible = entry.isIntersecting;
        syncTyping();
      });
      observer.observe(phrase);
      document.addEventListener('visibilitychange', syncTyping);
    }

    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('[data-typing]').forEach(animateGoldPhrase);
    }

    const videoHistorias = document.getElementById('videoHistorias');
    const videoFrame = videoHistorias?.closest('.video3d-figure');
    videoHistorias?.addEventListener('contextmenu', event => event.preventDefault());
    document.querySelectorAll('.video3d-examples img').forEach(img => {
      img.draggable = false;
      img.addEventListener('contextmenu', event => event.preventDefault());
    });
    // Mantener el tamaño de la muestra y adaptar el marco a los videos del panel.
    videoHistorias?.addEventListener('loadedmetadata', () => {
      const url = videoHistorias.currentSrc || '';
      if (/videohistorias-actual\.(?:webm|mp4)(?:[?#]|$)/i.test(url)) return;
      if (!videoFrame || !videoHistorias.videoWidth || !videoHistorias.videoHeight) return;
      const ratio = videoHistorias.videoWidth / videoHistorias.videoHeight;
      if (ratio > 0.3 && ratio < 3) {
        videoFrame.style.setProperty('--cine-video-ratio',
          videoHistorias.videoWidth + ' / ' + videoHistorias.videoHeight);
      }
    }, { passive: true });
    const reproducirConSonido = document.getElementById('reproducirConSonido');

    const tieneObservador = 'IntersectionObserver' in window;
    let videoVisible = false;
    let mutedByAutoplay = false;

    function videoPuedeReproducirse() {
      return !document.hidden && (!tieneObservador || videoVisible);
    }

    function actualizarBotonSonido() {
      reproducirConSonido.hidden = !mutedByAutoplay || !videoHistorias.muted;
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
          // Los controles nativos siguen disponibles si el navegador exige interacción.
          reproducirConSonido.textContent = 'Reproducir con sonido';
        }
      }
    }

    videoHistorias.addEventListener('playing', () => {
      reproducirConSonido.textContent = 'Activar sonido';
      actualizarBotonSonido();
      if (!videoPuedeReproducirse()) videoHistorias.pause();
    });
    videoHistorias.addEventListener('volumechange', actualizarBotonSonido);
    reproducirConSonido.addEventListener('click', () => {
      mutedByAutoplay = false;
      videoHistorias.muted = false;
      actualizarBotonSonido();
      iniciarVideohistoria();
    });

    function actualizarReproduccion() {
      if (videoPuedeReproducirse()) iniciarVideohistoria();
      else videoHistorias.pause();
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

    const heroPreview = document.getElementById('heroPreviewVideo');
    const previewToggle = document.querySelector('.phone-playback');
    if (heroPreview && previewToggle) {
      const motion = matchMedia('(prefers-reduced-motion: reduce)');
      let inView = !('IntersectionObserver' in window);
      let playPreference;

      function updatePreviewButton() {
        const playing = !heroPreview.paused;
        previewToggle.classList.toggle('is-playing', playing);
        previewToggle.setAttribute('aria-label', playing ? 'Pausar vista previa' : 'Reproducir vista previa');
      }
      function syncPreview() {
        if (!heroPreview.currentSrc || heroPreview.error) return;
        const shouldPlay = (playPreference ?? !motion.matches) && inView && !document.hidden;
        if (shouldPlay) heroPreview.play().catch(updatePreviewButton);
        else heroPreview.pause();
      }

      previewToggle.addEventListener('click', () => {
        playPreference = heroPreview.paused;
        syncPreview();
      });
      heroPreview.addEventListener('play', updatePreviewButton);
      heroPreview.addEventListener('pause', updatePreviewButton);
      heroPreview.closest('.phone-screen').addEventListener('contextmenu', event => event.preventDefault());
      heroPreview.addEventListener('error', () => { previewToggle.hidden = true; });
      heroPreview.addEventListener('loadedmetadata', () => {
        previewToggle.hidden = false;
        syncPreview();
      });
      document.addEventListener('visibilitychange', syncPreview);
      motion.addEventListener('change', syncPreview);
      if (!inView) {
        const observer = new IntersectionObserver(([entry]) => {
          inView = entry.intersectionRatio >= .25;
          syncPreview();
        }, { rootMargin: '-74px 0px 0px', threshold: .25 });
        observer.observe(heroPreview);
      }
      syncPreview();
    }

    const eventQuote = document.querySelector('#cotizador .quote-card');
    if (eventQuote) {
      for (const section of eventQuote.querySelectorAll("[data-quote-map]")) {
        const mapElement = id => document.getElementById("inv-" + section.dataset.quoteMap + "-" + id);
        const location = mapElement('ubicacion');
        const mapPanel = mapElement('mapa-panel');
        const mapToggle = mapElement('mapa-abrir');
        const mapFrame = mapElement('mapa-vista');
        const mapLink = mapElement('mapa-google');
        const mapInput = mapElement('mapa-enlace');
        const savedMap = mapElement('mapa-guardado');
        const mapStatus = mapElement('mapa-estado');
        function mapsSearch(query) {
          return 'https://www.google.com/maps/search/?' + new URLSearchParams({api:'1', query});
        }
        function showMap(query) {
          mapLink.href = mapsSearch(query);
          mapFrame.src = 'https://maps.google.com/maps?' + new URLSearchParams({q:query, output:'embed'});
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
        mapElement('mapa-buscar').addEventListener('click', updateMapSearch);
        location.addEventListener('input', () => {
          savedMap.value = '';
          mapInput.value = '';
          mapFrame.hidden = true;
          mapLink.href = 'https://www.google.com/maps';
          mapStatus.textContent = '';
        });
        mapInput.addEventListener('input', () => { savedMap.value = ''; mapStatus.textContent = ''; });
        mapElement('mapa-guardar').addEventListener('click', () => {
          const pasted = mapInput.value.trim();
          const query = location.value.trim();
          let url;
          if (pasted) {
            try {
              const candidate = new URL(pasted);
              const isGoogleMaps = candidate.hostname === 'maps.app.goo.gl' ||
                candidate.hostname === 'maps.google.com' ||
                /^www\.google\.(?:com|com\.pe|pe)$/.test(candidate.hostname) && /^\/maps(?:[/?]|$)/.test(candidate.pathname) ||
                candidate.hostname === 'goo.gl' && candidate.pathname.startsWith('/maps/');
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
      let catalogRequested = false;
      eventQuote.addEventListener('toggle', async () => {
        if (!eventQuote.open || catalogRequested) return;
        catalogRequested = true;
        status.textContent = 'Cargando diseños del catálogo…';
        try {
          const {items} = await window.consultarPanel({tipo:'catalogo'});
          const names = [...new Set(items.map(item => item.nombre.trim()).filter(Boolean))];
          const recommendation = design.options[design.options.length - 1];
          recommendation.before(...names.map(name => new Option(name, name)));
          status.textContent = names.length ? '' : 'Todavía no hay diseños publicados.';
        } catch {
          catalogRequested = false;
          status.textContent = 'No pudimos cargar los diseños. Puedes pedir una recomendación.';
        }
      });
    }

    document.querySelectorAll('[data-quote] form').forEach(form => {
      const music = form.querySelector('#inv-musica');
      music?.addEventListener('input', () => music.setCustomValidity(''));
      const conditionalFields = form.querySelectorAll('[data-show-for]');
      function syncQuoteQuestions() {
        for (const field of conditionalFields) {
          const select = document.getElementById(field.dataset.showFor);
          field.hidden = !field.dataset.showValue.split('|').includes(select.value);
          for (const control of field.querySelectorAll('input, select, textarea')) {
            control.disabled = field.hidden;
          }
        }
      }
      form.addEventListener('change', syncQuoteQuestions);
      window.addEventListener('pageshow', syncQuoteQuestions);
      syncQuoteQuestions();
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (music?.value.trim()) {
          const link = new URL(music.value.trim());
          const youtube = /^(?:(?:www|m|music)\.)?youtube\.com$/.test(link.hostname);
          const videoPath = link.pathname === '/watch' && link.searchParams.get('v') ||
            /^\/(?:shorts|live|embed)\/[\w-]+/.test(link.pathname);
          if (!['https:', 'http:'].includes(link.protocol) || link.username || link.password ||
              !(youtube && videoPath || link.hostname === 'youtu.be' && /^\/[\w-]+/.test(link.pathname))) {
            music.setCustomValidity('Pega un enlace de YouTube que abra el video de la canción.');
            music.reportValidity();
            return;
          }
        }
        const service = form.closest('[data-quote]').dataset.quote;
        const greeting = form.dataset.wa || 'Hola N&S ATELIER, quiero cotizar ' + service + '.';
        const data = new FormData(form);
        function answerLine(label, values) {
          return values.length ? [label.replace(' (opcional)', '') + ': ' + values.join(', ')] : [];
        }
        const sections = [...form.querySelectorAll('.quote-section')];
        const lines = sections.length ? sections.flatMap(section => {
          const answers = [...section.querySelectorAll('[name]')].flatMap(control => {
            const values = data.getAll(control.name).map(value => value.trim()).filter(Boolean);
            if (control.type === 'date' && values.length) values[0] = values[0].split('-').reverse().join('/');
            const label = control.name.replace(/^¿|\?$/g, '');
            return answerLine(label, values).map(line => '• ' + line.replace(/\r?\n/g, '\n  '));
          });
          return answers.length ? ['*' + section.querySelector('legend').textContent + '*', ...answers, ''] : [];
        }) : [...new Set(data.keys())].flatMap(label =>
          answerLine(label, data.getAll(label).map(value => value.trim()).filter(Boolean)));
        window.open(waUrl([greeting, '', ...lines].join('\n')), '_blank', 'noopener,noreferrer');
      });
    });

    const featureGrid = document.querySelector('#funciones .features-grid');
    const featureMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const featureFeedback = new WeakMap();
    featureGrid?.addEventListener('click', event => {
      const card = event.target.closest('.feat-card');
      if (!card || featureMotion.matches || !card.animate) return;
      featureFeedback.get(card)?.forEach(animation => animation.cancel());
      const timing = {duration:460, easing:'ease-out'};
      const tile = card.animate([{scale:1}, {scale:.97, offset:.19}, {scale:1.02, offset:.55}, {scale:1}], timing);
      const icon = card.querySelector('.feat-icon svg').animate([
        {transform:'none'},
        {transform:'translateY(-5px) rotate(-12deg) scale(1.17)', offset:.36},
        {transform:'rotate(7deg)', offset:.69},
        {transform:'none'}
      ], timing);
      featureFeedback.set(card, [tile, icon]);
    });

    // Animaciones de aparición al hacer scroll
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
      }, { threshold: .12 });
      reveals.forEach(r => io.observe(r));
    } else {
      reveals.forEach(r => r.classList.add('visible'));
    }
