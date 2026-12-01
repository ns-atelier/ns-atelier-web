    /* =====================================================================
       CONFIGURACIÓN RÁPIDA — EDITA AQUÍ TU WHATSAPP, REDES Y PRECIOS
    ===================================================================== */
    const SITE_CONFIG = {
      whatsapp: '51964513429', // Reemplaza con tu número real (ej. 51987654321)
      instagram: 'https://instagram.com/tuusuario',
      tiktok: 'https://tiktok.com/@tuusuario',
      email: 'hola@nsatelier.pe',
      precios: {
        fecha: 'A consultar',
        plantilla: 'A consultar',
        personalizada: 'A consultar'
      }
    };

    function waUrl(msg, number = SITE_CONFIG.whatsapp) {
      return 'https://wa.me/' + number + '?text=' + encodeURIComponent(msg);
    }

    document.querySelectorAll('[data-wa]').forEach(el => {
      el.href = waUrl(el.dataset.wa, el.dataset.waNumber);
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    });
    window.consultarPanel({tipo:'contacto'}).then(res => {
      if (!/^[1-9]\d{7,14}$/.test(res.whatsapp)) return;
      SITE_CONFIG.whatsapp = res.whatsapp;
      document.querySelectorAll('[data-wa]').forEach(el => el.href = waUrl(el.dataset.wa, el.dataset.waNumber));
      updateBuilder();
    }).catch(() => {});
    document.querySelectorAll('[data-price]').forEach(el => {
      const k = el.dataset.price;
      if (SITE_CONFIG.precios[k]) el.textContent = SITE_CONFIG.precios[k];
    });
    document.getElementById('linkIg').href = SITE_CONFIG.instagram;
    document.getElementById('linkTk').href = SITE_CONFIG.tiktok;
    const mail = document.getElementById('linkMail');
    mail.href = 'mailto:' + SITE_CONFIG.email;
    mail.textContent = SITE_CONFIG.email;
    document.getElementById('year').textContent = new Date().getFullYear();

    // Menú móvil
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

    // Cotizador interactivo por WhatsApp
    function updateBuilder() {
      const ev = document.getElementById('bEvent').value;
      const mod = document.getElementById('bModel').value;
      const names = document.getElementById('bNames').value.trim();
      const dt = document.getElementById('bDate').value.trim();
      const addons = Array.from(document.querySelectorAll('.addon-pill input:checked')).map(i => i.value);
      const summary = 'Hola N&S ATELIER, quiero cotizar una invitación para ' + ev +
        ' con el modelo ' + mod +
        (names ? ' (' + names + ')' : '') +
        (dt ? ' para ' + dt : '') +
        (addons.length ? '. Extras: ' + addons.join(', ') + '.' : '.');
      document.getElementById('bPreviewText').textContent = summary;
      document.getElementById('bSendBtn').href = waUrl(summary);
    }
    ['bEvent', 'bModel', 'bNames', 'bDate'].forEach(id => {
      document.getElementById(id).addEventListener('input', updateBuilder);
      document.getElementById(id).addEventListener('change', updateBuilder);
    });
    document.querySelectorAll('.addon-pill input').forEach(cb => cb.addEventListener('change', updateBuilder));
    updateBuilder();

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
