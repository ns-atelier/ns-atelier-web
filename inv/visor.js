    /* URL de tu Google Apps Script desplegado (termina en /exec) */

    const SG_ASSETS = {
      sobre: 'https://assets.webgencyinvitations.com/ChatGPT_Image_Jun_23_2026_04_40_29_PM_4_piptqn%20(2).png',
      video: 'https://assets.webgencyinvitations.com/1782224012851_1_m6ww6v.mp4',
      musica: 'https://pub-4dc8201144ca418fb604349c73e8c724.r2.dev/Einaudi_%20Divenire%20(1)%20(1).mp3',
      videoHero: 'https://assets.webgencyinvitations.com/Swans2_1_qwzsod.mov',
      caligrafia: 'https://static.tildacdn.net/tild3438-6238-4236-b537-366632636138/noroot.png',
      welcomeBg: 'https://static.tildacdn.net/tild3134-6461-4832-a236-633431616631/623915249_2629494717.png',
      branchL: 'https://static.tildacdn.net/tild6639-3363-4136-a234-356639363561/noroot.png',
      branchR: 'https://static.tildacdn.net/tild3764-3461-4436-a562-636534643333/noroot.png',
      schedTop: 'https://static.tildacdn.net/tild6638-3365-4663-b834-363436333136/noroot.png',
      schedBot: 'https://static.tildacdn.net/tild3633-3739-4961-b135-306530633566/noroot.png',
      leftOrn: 'https://static.tildacdn.net/tild3638-3336-4136-a131-633463346265/left-element_1.png',
      rightOrn: 'https://static.tildacdn.net/tild6131-6362-4663-b461-626531656438/right-element_1.png',
      rose: 'https://static.tildacdn.net/tild3363-3665-4330-a361-666466346532/rose_-_Copy.png',
      locDecor: 'https://static.tildacdn.net/tild3232-3638-4338-a134-336230313236/acomm-decor.png',
      lugar: 'https://static.tildacdn.net/tild3637-3939-4864-a263-333836383139/ChatGPT_Image_May_25.png',
      petals: [
        'https://static.tildacdn.net/tild3865-6365-4762-a433-393764616530/noroot.png',
        'https://static.tildacdn.net/tild3061-3635-4666-b537-356639373733/noroot.png',
        'https://static.tildacdn.net/tild3164-3236-4638-a166-306230303738/noroot.png',
        'https://static.tildacdn.net/tild3162-6263-4433-a230-653935613338/noroot.png'
      ],
      mapBorder: 'https://static.tildacdn.net/tild3830-3566-4961-a334-666539356637/Rectangle_270.svg',
      mapTop: 'https://static.tildacdn.net/tild3931-3661-4661-b434-646566363730/noroot.png',
      mapBot: 'https://static.tildacdn.net/tild6661-6464-4939-b433-346632643639/noroot.png',
      dgBg: 'https://static.tildacdn.net/tild6566-6366-4963-a666-386132623862/623915249_2629494717.png',
      dgR: 'https://static.tildacdn.net/tild3236-6664-4763-b031-323730383531/noroot.png',
      dgL: 'https://static.tildacdn.net/tild3135-3265-4230-b538-636339323861/noroot.png',
      sello: 'https://static.tildacdn.net/tild6638-6565-4665-a361-653962303137/wax_seal_1.png',
      fotoCierre: 'https://static.tildacdn.net/tild6235-3237-4230-b632-326437376662/pexels-vinicius-quar.jpg',
      coronaFinal: 'https://static.tildacdn.net/tild3732-6364-4131-b837-353363666335/623915249_2629494717.png'
    };

    const FALLBACK_SAMPLE = {
      ok: true, tipo: 'plantilla',
      plantilla: { id: 'the-sacred-garden', nombre: 'The Sacred Garden', fondo: '#f9f0e0', texto: '#6c513f', acento: '#a67d2b', estilo: 'sacred-garden', media: SG_ASSETS },
      datos: {
        nombre1: 'Zohan', nombre2: 'Rose', tipo: 'Wedding Day', fecha: '2026-12-08T16:00:00-05:00', fechaCorta: '27.09.26',
        subtitulo: 'Two Souls\nOne destiny\nA Lifetime written by Allah',
        mensaje: 'Dear Friends and Family\nJoin us for an evening of love, laughter, duas, and unforgettable memories as we begin our forever.',
        lugar: 'Islamic Center of Melville', direccion: 'Address: 118 Old East Neck Road Melville, NY 11747',
        mapaUrl: 'https://maps.google.com/?q=Islamic+Center+of+Melville',
        mapaEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.060117798216!2d-73.40328222397078!3d40.78269247138302!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e82bdb8c8a016b%3A0x50d592c0865c6b6e!2sIslamic%20Center%20of%20Melville!5e0!3m2!1sen!2smu!4v1782314483584!5m2!1sen!2smu',
        vestimenta: 'We kindly ask guests to avoid deep red and maroon attire for the celebration.',
        regalos: 'Kindly, no boxed gifts please.', rsvpLimite: 'Please RSVP before August 09',
        despedida: 'Hope to see you there!',
        cronograma: [
          { hora: '5 PM', nombre: 'Guest Arrival', detalle: '' },
          { hora: '6 PM', nombre: 'Nikkah Ceremony', detalle: '' },
          { hora: '7 PM', nombre: 'Mocktail Hour', detalle: '' },
          { hora: '8 PM', nombre: 'Dinner', detalle: '' },
          { hora: '9 PM', nombre: 'Dance', detalle: '' }
        ],
        medios: {}, colores: {}
      }
    };

    const $ = id => document.getElementById(id);
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    function safeUrl(v) {
      const u = String(v || '').trim();
      if (!u || u === '__oculto__') return '';
      if (/^https:\/\//i.test(u)) return window.nsSiteUrl(u);
      // Los valores del panel usan /inv/assets/... y assets/uploads/...;
      // los dos deben resolver al subdirectorio correcto de GitHub Pages.
      if (/^\/(?:ns-atelier-web\/)?(?:assets|images|inv|demos|i)\//i.test(u)) return window.nsSiteUrl(u);
      if (/^(?:\.\/)?assets\//i.test(u)) return window.nsSiteUrl('inv/' + u.replace(/^\.\//, ''));
      if (/^(?:\.\/)?images\//i.test(u)) return window.nsSiteUrl(u.replace(/^\.\//, ''));
      if (/^\.\.\/assets\//i.test(u)) return window.nsSiteUrl('assets/' + u.slice('../assets/'.length));
      return '';
    }

    const DEMO_REGISTRY = window.NS_DEMO_REGISTRY;
    const DEMO_ALIASES = DEMO_REGISTRY.aliases;
    function getQuery() {
      const sp = new URLSearchParams(location.search);
      const shortEvent = /^#(?:([a-z0-9]+(?:-[a-z0-9]+)*)[.])?e[.]([A-Za-z0-9_-]{16})$/.exec(location.hash);
      if (shortEvent) return {tipo:'evento', ea:shortEvent[2], s:shortEvent[1] || ''};
      const namedGuest = /^#([a-z0-9]+(?:-[a-z0-9]+)*-[1-9][0-9]*)$/.exec(location.hash);
      if (namedGuest) return {tipo:'evento', individual:'1', invitadoNombre:namedGuest[1]};
      const shortGuest = /^#([A-Za-z0-9_-]{16})$/.exec(location.hash);
      if (shortGuest) return {tipo:'evento', individual:'1', ga:shortGuest[1]};
      const compact = /^#([a-z0-9]+(?:-[a-z0-9]+)*)[.]([A-Za-z0-9_-]{16}|[A-Za-z0-9_-]{22})$/.exec(location.hash);
      if (compact) return {tipo:'evento', individual:'1', a:compact[2], s:compact[1]};
      if (location.hash && !sp.has('t') && !sp.has('token') && !sp.has('demo') && !sp.has('para')) {
        return {tipo:'evento', individual:'1'};
      }
      if (sp.has('para')) {
        const code = location.hash.slice(1);
        if (!/^[A-Za-z0-9_-]{43}$/.test(code)) return {tipo:'evento', individual:'1'};
        try {
          const bytes = atob(code.replace(/-/g,'+').replace(/_/g,'/') + '=');
          const clave = Array.from(bytes, byte => byte.charCodeAt(0).toString(16).padStart(2,'0')).join('');
          return {tipo:'evento', individual:'1', g:clave, s:sp.get('para') || ''};
        } catch (_) {
          return {tipo:'evento', individual:'1'};
        }
      }
      const t = sp.get('t') || sp.get('token');
      if (t) return { tipo: 'evento', token: t, g: sp.get('g') || '', nocache: sp.get('v') ? '1' : '' };
      const demo = sp.get('demo');
      if (demo) {
        const sourceId = sp.get('modelo') || demo;
        if (!DEMO_REGISTRY.validDemoRoute(sourceId)) return {tipo:'plantilla',id:'',sourceId:'',preview:''};
        return {tipo:'plantilla',id:DEMO_REGISTRY.canonical(sourceId),sourceId,explicitId:sp.has('modelo'),preview:sp.get('preview') || ''};
      }
      const seg = location.pathname.split('/').filter(Boolean);
      const i = seg.indexOf('inv');
      if (i >= 0 && seg[i + 1] && seg[i + 1] !== 'index.html') return { tipo: 'evento', token: seg[i + 1], g: sp.get('g') || '' };
      return null;
    }

    let publishedRoutesPromise;
    function publishedDemoRoutes() {
      if (!publishedRoutesPromise) {
        publishedRoutesPromise = window.consultarPanel({tipo:'catalogo'}).then(response=>
          response?.ok && Array.isArray(response.items) ? DEMO_REGISTRY.catalogRoutes(response.items) : new Map()
        ).catch(()=>new Map()).finally(()=>{ publishedRoutesPromise = undefined; });
      }
      return publishedRoutesPromise;
    }

    async function updateDemoAddress(payload) {
      if (!payload.demoSourceId || new URLSearchParams(location.search).has('preview')) return;
      const route = payload.rutaDemo || (await publishedDemoRoutes()).get(payload.demoSourceId)?.rutaDemo;
      if (!DEMO_REGISTRY.validDemoRoute(route)) return;
      const current = new URLSearchParams(location.search);
      if (current.has('preview')) return;
      current.set('demo',route);
      current.delete('modelo');
      const search = '?' + current.toString();
      if (location.search !== search) history.replaceState(history.state,'',location.pathname + search + location.hash);
    }

    function showError(msg, retry) {
      $('loading').innerHTML = `<div class="errBox"><h2>Invitación no disponible</h2><p>${esc(msg)}</p><a href="../">Volver a N&amp;S ATELIER</a></div>`;
      if (retry) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = 'Reintentar';
        button.addEventListener('click', () => location.reload());
        $('loading').querySelector('.errBox').append(button);
      }
    }

    function setupIntro(media, textos, peoniaDemo) {
      const preference=textos?.pantallaCompletaInicio;
      const autoFullscreen=preference==='si'||(preference!=='no'&&
        (peoniaDemo||media.__nacar||media.__eleganza||media.__odette));
      const overlay = $('weiOverlay'), videoWrap = $('weiVideoWrap'), video = $('weiVideo');
      const audio = $('weiAudio'), dock = $('fabDock'), audioBtn = $('weiAudioBtn');
      const iPause = $('weiIconPause'), iPlay = $('weiIconPlay');
      const overImg = safeUrl(media.sobre) || SG_ASSETS.sobre;
      const vidSrc = safeUrl(media.video);
      const audSrc = safeUrl(media.musica);

      if (textos && textos.tapAbrir) $('weiTapLabel').textContent = textos.tapAbrir;
      if (!media.__personalizadoSinImagen) {
        const openingImage = $('weiImg');
        if (media.__eleganza) openingImage.fetchPriority = 'high';
        openingImage.src = overImg;
      }
      if (vidSrc) { video.src = vidSrc; video.load(); }
      if (audSrc) { audio.src = audSrc; audio.volume = 1; }
      else { audioBtn.style.display = 'none'; }

      overlay.hidden = false;
      document.body.classList.add('locked');

      let started = false, ended = false, timer = null, bufferingTimer, wantAudio = !!audSrc;
      let controlsTimer = null, overlayHideTimer, videoHideTimer;

      function showCinemaControls() {
        if (!ended || !dock.classList.contains('visible')) return;
        dock.classList.remove('is-idle');
        clearTimeout(controlsTimer);
        controlsTimer = setTimeout(() => dock.classList.add('is-idle'), 1600);
      }

      // Un toque muestra los controles sin bloquear clics, scroll ni enlaces.
      document.addEventListener('pointerdown', showCinemaControls, { capture: true, passive: true });
      if (!window.PointerEvent) {
        document.addEventListener('touchstart', showCinemaControls, { capture: true, passive: true });
      }
      document.addEventListener('pointermove', ev => {
        if (ev.pointerType === 'mouse') showCinemaControls();
      }, { passive: true });
      document.addEventListener('keydown', ev => {
        if (ev.key === 'Tab' || ev.key === 'Enter' || ev.key === ' ') showCinemaControls();
      }, { capture: true });


      // Priorizar pantalla completa REAL cuando el navegador lo permita.
      // En Safari iPhone y visores incrustados, usar el modo inmersivo CSS.
      const rootView = $('root');
      const fullButton = $('fullBtn');
      const nativeFullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement;
      const cssFullscreenActive = () => document.body.classList.contains('ns-mobile-immersive');

      function updateFullscreenButton() {
        const active = !!nativeFullscreenElement() || cssFullscreenActive();
        if (media.__eleganza) document.body.classList.toggle('eleganza-fullscreen', active);
        fullButton.classList.toggle('is-active', active);
        fullButton.setAttribute('aria-pressed', String(active));
        const label = active ? 'Salir de pantalla completa' : 'Pantalla completa';
        fullButton.setAttribute('aria-label', label);
        fullButton.title = label;
      }

      function enterMobileImmersive() {
        if (cssFullscreenActive()) return;
        const position = Math.max(0, window.scrollY);
        document.body.classList.add('ns-mobile-immersive');
        rootView.scrollTop = position;
        updateFullscreenButton();
      }

      function exitMobileImmersive() {
        if (!cssFullscreenActive()) return;
        const position = rootView.scrollTop;
        document.body.classList.remove('ns-mobile-immersive');
        window.scrollTo({ top: position, behavior: 'instant' });
        updateFullscreenButton();
      }

      async function toggleFullscreen() {
        const current = nativeFullscreenElement();
        if (current) {
          try {
            if (document.exitFullscreen) await document.exitFullscreen();
            else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
          } catch (error) {
            // Mantener la interfaz sincronizada incluso si se bloquea la salida.
          }
          if (cssFullscreenActive()) exitMobileImmersive();
          updateFullscreenButton();
          return;
        }
        if (cssFullscreenActive()) {
          exitMobileImmersive();
          return;
        }

        await enterFullscreen();
      }

      async function enterFullscreen() {
        // La solicitud se inicia dentro del gesto para conservar la activación del navegador.
        const el = document.documentElement;
        try {
          if (typeof el.requestFullscreen === 'function') {
            await el.requestFullscreen({ navigationUI: 'hide' });
          } else if (typeof el.webkitRequestFullscreen === 'function') {
            await Promise.resolve(el.webkitRequestFullscreen());
          } else {
            throw new Error('Fullscreen API no disponible');
          }
          if (!nativeFullscreenElement()) throw new Error('El navegador no entró en pantalla completa');
        } catch (error) {
          // iPhone Safari y navegadores que bloquean fullscreen del documento.
          enterMobileImmersive();
        }
        updateFullscreenButton();
      }

      function syncNativeFullscreen() {
        if (nativeFullscreenElement() && cssFullscreenActive()) exitMobileImmersive();
        updateFullscreenButton();
      }

      document.addEventListener('fullscreenchange', syncNativeFullscreen);
      document.addEventListener('webkitfullscreenchange', syncNativeFullscreen);
      window.addEventListener('pageshow', updateFullscreenButton);
      rootView.addEventListener('scroll', () => {
        if (cssFullscreenActive()) window.dispatchEvent(new Event('scroll'));
      }, { passive: true });
      document.addEventListener('keydown', ev => {
        if (ev.key === 'Escape') exitMobileImmersive();
      });
      updateFullscreenButton();
      function syncIcons() {
        iPlay.style.display = audio.paused ? 'block' : 'none';
        iPause.style.display = audio.paused ? 'none' : 'block';
        if (peoniaDemo) {
          const label = audio.paused ? 'Reproducir música' : 'Pausar música';
          audioBtn.classList.toggle('is-playing', !audio.paused);
          audioBtn.setAttribute('aria-label', label);
          audioBtn.title = label;
        }
      }
      audio.addEventListener('play', syncIcons);
      audio.addEventListener('pause', syncIcons);

      function tryPlayAudio() {
        if (!audSrc || !wantAudio) return;
        audio.muted = false;
        audio.volume = 1;
        const p = audio.play();
        if (p && p.then) p.then(syncIcons).catch(syncIcons);
      }

      // Desbloquear audio al primer toque (iOS Safari / Android Chrome / Brave)
      function primeAudio() {
        if (!audSrc || started) return;
        const p = audio.play();
        if (p && p.then) p.then(() => { if (!started) { audio.pause(); audio.currentTime = 0; } }).catch(() => {});
      }

      function finish() {
        if (ended) return; ended = true; clearTimeout(timer); clearTimeout(bufferingTimer);
        if (media.__nacar || media.__eleganza) video.pause();
        videoWrap.classList.remove('wei-video-in');
        videoWrap.classList.add('wei-video-out');
        videoHideTimer = setTimeout(() => { videoWrap.style.display = 'none'; }, 1000);
        document.body.classList.remove('locked');
        dock.classList.add('visible');
        showCinemaControls();
        syncIcons();
        document.querySelectorAll('.hero-delay').forEach(el => el.classList.add('is-visible'));
      }

      function start() {
        if (started) return; started = true;
        if(autoFullscreen)openFullscreenOnTap();
        if (media.__redVibrante || media.__dolceVita) {
          overlay.classList.add('opened');
          overlay.style.pointerEvents = 'none';
          tryPlayAudio();
          // Esperar a que se abran las cuatro solapas, antes de mostrar el contenido.
          setTimeout(() => {
            overlay.style.opacity = '0';
            setTimeout(() => { overlay.style.display = 'none'; }, 1050);
            finish();
          }, media.__dolceVita ? 2450 : 1850);
          return;
        }
        tryPlayAudio();
        playOpening();
      }

      function openFullscreenOnTap() {
        if (!editingView && !nativeFullscreenElement() && !cssFullscreenActive()) {
          void enterFullscreen();
        }
      }

      function playOpening() {
        overlay.style.opacity = '0'; overlay.style.pointerEvents = 'none';
        overlayHideTimer = setTimeout(() => { overlay.style.display = 'none'; }, 1100);
        if (vidSrc) {
          videoWrap.style.display = 'flex';
          videoWrap.classList.remove('wei-video-out');
          videoWrap.classList.add('wei-video-in');
          video.currentTime = 0;
          video.play().catch(() => setTimeout(finish, 900));
          if (!ended) {
            timer = setTimeout(finish, (media.__eleganza || media.__odette || media.__fresco || media.__theatre) ? 10500 : 15000);
            if (media.__eleganza) bufferingTimer = setTimeout(finish, 3200);
          }
        } else {
          setTimeout(finish, 450);
        }
      }

      // Reintentar audio en el siguiente toque si el navegador lo bloqueó al inicio
      document.addEventListener('click', function retryOnce() {
        if (started && wantAudio && audio.paused) tryPlayAudio();
      }, { passive: true });

      overlay.addEventListener('touchstart', primeAudio, { passive: true });
      overlay.addEventListener('click', start);
      $('skipVideoBtn').addEventListener('click', () => { video.pause(); finish(); });
      video.addEventListener('timeupdate', () => {
        if (!media.__nacar && video.duration && video.currentTime >= video.duration - 0.8) finish();
      });
      video.addEventListener('playing', () => {
        clearTimeout(bufferingTimer);
        if (!media.__eleganza && !media.__odette && !media.__fresco && !media.__theatre) clearTimeout(timer);
      });
      video.addEventListener('waiting', () => {
        if (!started || ended) return;
        if (media.__eleganza) {
          clearTimeout(bufferingTimer);
          bufferingTimer = setTimeout(finish, 3200);
        } else {
          clearTimeout(timer);
          timer = setTimeout(finish, 15000);
        }
      });
      video.addEventListener('ended', finish);
      video.addEventListener('error', () => { if (started) finish(); });

      audioBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (audio.paused) { wantAudio = true; tryPlayAudio(); }
        else { wantAudio = false; audio.pause(); }
      });

      fullButton.addEventListener('click', (ev) => {
        ev.stopPropagation();
        toggleFullscreen().finally(showCinemaControls);
      });

      if (media.__personalizadoDirecto && !canEditPreview()) {
        started = true;
        tryPlayAudio();
        overlay.hidden = true;
        overlay.style.display = 'none';
        $('repeatBtn').style.display = 'none';
        finish();
      }
      $('repeatBtn').addEventListener('click', (ev) => {
        ev.stopPropagation();
        started = false; ended = false;
        clearTimeout(overlayHideTimer);
        clearTimeout(videoHideTimer);
        clearTimeout(bufferingTimer);
        videoWrap.style.display = 'none';
        overlay.classList.remove('opened');
        overlay.style.display = 'flex'; overlay.style.opacity = '1'; overlay.style.pointerEvents = 'auto';
        clearTimeout(controlsTimer);
        dock.classList.remove('visible', 'is-idle');
        exitMobileImmersive();
        document.body.classList.add('locked');
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
    }

    function startCountdown(dateStr) {
      const target = new Date(String(dateStr || ''));
      const dEl = $('cdDays'), hEl = $('cdHours'), mEl = $('cdMins'), sEl = $('cdSecs');
      if (!dEl || isNaN(target.getTime())) return;
      function tick() {
        const dist = target - new Date();
        if (dist <= 0) { dEl.textContent = '0'; hEl.textContent = '00'; mEl.textContent = '00'; sEl.textContent = '00'; return; }
        dEl.textContent = String(Math.floor(dist / 86400000));
        hEl.textContent = String(Math.floor((dist % 86400000) / 3600000)).padStart(2, '0');
        mEl.textContent = String(Math.floor((dist % 3600000) / 60000)).padStart(2, '0');
        sEl.textContent = String(Math.floor((dist % 60000) / 1000)).padStart(2, '0');
      }
      tick(); setInterval(tick, 1000);
    }

    // Los videos decorativos conservan su archivo y se reproducen al entrar en el encuadre.
    let decorativeVideoObserver;
    function watchDecorativeVideo(video) {
      function play(element) {
        if (element.paused) element.play().catch(() => {});
      }
      if (canEditPreview() || !('IntersectionObserver' in window)) {
        play(video);
        return;
      }
      decorativeVideoObserver ??= new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) play(entry.target);
          else entry.target.pause();
        }
      }, { threshold: .05 });
      decorativeVideoObserver.observe(video);
    }

    function renderSacredGarden(d, t, m) {
      const tx = d.textos || {}; const n1 = d.nombre1 || 'Zohan', n2 = d.nombre2 || '';
      const fullNames = n1 + (n2 ? ' and ' + n2 : '');
      const sched = Array.isArray(d.cronograma) && d.cronograma.length ? d.cronograma : FALLBACK_SAMPLE.datos.cronograma;
      for(const item of sched){if(!item.nombre){const parts=String(item.hora||'').match(/^(\d{1,2}(?::\d{2})?(?:\s*[ap]\.?m\.?)?)\s+(.+)$/i);if(parts){item.hora=parts[1];item.nombre=parts[2];}}}
      const mapEmbed = safeUrl(d.mapaEmbedUrl);
      const mapUrl = safeUrl(d.mapaUrl);
      const gForm = safeUrl(d.googleFormUrl);
      const wa = String(d.whatsapp || '').replace(/\D/g, '');
      const waLink = (wa.length >= 10 && wa.length <= 15)
        ? ('https://wa.me/' + wa + '?text=' + encodeURIComponent('Hola, confirmo mi asistencia a ' + (d.tipo || 'el evento') + ' de ' + fullNames + '. Mi nombre es: '))
        : '';

      $('root').innerHTML = `
      <main class="sg-page">
        <section class="sg-artboard sg-hero">
          <div class="sg-hero-video">
            ${safeUrl(m.videoHero) ? `<video autoplay muted loop playsinline><source src="${esc(safeUrl(m.videoHero))}" type="video/mp4"><source src="${esc(safeUrl(m.videoHero))}" type="video/quicktime"></video>` : ''}
          </div>
          <div class="sg-hero-glow"></div>
          <div class="sg-type hero-delay anim-fadeinup">${esc(d.tipo || 'Wedding Day')}</div>
          <div class="sg-date hero-delay anim-fadeinup">${esc(d.fechaCorta || '')}</div>
          <div class="sg-names hero-delay anim-fadeinup">${esc(n1)}${n2 ? `<span class="sg-amp">&amp;</span>${esc(n2)}` : ''}</div>
          <a href="#sg-cd" class="sg-scroll-lbl">${esc(tx.deslizar || 'Scroll down')}</a>
          <a href="#sg-cd" class="sg-scroll-chev" aria-label="${esc(tx.deslizar || 'Scroll down')}"><svg viewBox="0 0 25 16"><path fill="none" stroke="var(--accent)" stroke-width="1" stroke-linecap="round" d="M1 1C4.4 5.4 9.1 9.6 12.5 14C16.8 9.6 19.7 5.4 24 1"/></svg></a>
          <div class="sg-branch-l"><img src="${esc(safeUrl(m.ramaIzq) || SG_ASSETS.branchL)}" alt=""></div>
          <div class="sg-branch-r"><img src="${esc(safeUrl(m.ramaDer) || SG_ASSETS.branchR)}" alt=""></div>
          <div class="sg-welcome-bg"><img src="${esc(safeUrl(m.flores) || SG_ASSETS.welcomeBg)}" alt=""></div>
          ${safeUrl(m.caligrafia || SG_ASSETS.caligrafia) ? `<img class="sg-calig" src="${esc(safeUrl(m.caligrafia) || SG_ASSETS.caligrafia)}" alt="">` : ''}
          <h1 class="sg-quote anim-fadein">${esc(d.subtitulo || 'Two Souls\nOne destiny\nA Lifetime written by Allah')}</h1>
          <p class="sg-msg anim-fadein">${esc(d.mensaje || '')}</p>
        </section>

        <section class="sg-artboard sg-countdown" id="sg-cd">
          <h2 class="sg-title">${esc(tx.tituloCuenta || "The Celebration Begins In")}</h2>
          <div class="sg-cd-row anim-fadeinup">
            <div class="sg-tb"><div class="sg-num" id="cdDays">--</div><div class="sg-lbl">Days</div></div>
            <div class="sg-sep">:</div>
            <div class="sg-tb"><div class="sg-num" id="cdHours">--</div><div class="sg-lbl">Hours</div></div>
            <div class="sg-sep">:</div>
            <div class="sg-tb"><div class="sg-num" id="cdMins">--</div><div class="sg-lbl">Minutes</div></div>
            <div class="sg-sep">:</div>
            <div class="sg-tb"><div class="sg-num" id="cdSecs">--</div><div class="sg-lbl">Seconds</div></div>
          </div>
        </section>

        <section class="sg-artboard sg-schedule" id="sg-sched">
          <div class="sg-sched-bg1"><img loading="lazy" decoding="async" src="${SG_ASSETS.schedTop}" alt=""></div>
          <div class="sg-sched-bg2"><img loading="lazy" decoding="async" src="${SG_ASSETS.schedBot}" alt=""></div>
          <div class="sg-sched-head">
            <img src="${SG_ASSETS.leftOrn}" alt="">
            <h2 class="sg-title">${esc(tx.tituloPrograma || "Schedule of Events")}</h2>
            <img src="${SG_ASSETS.rightOrn}" alt="">
          </div>
          <div class="sg-timeline">
            <img id="sgRose" loading="lazy" decoding="async" class="sg-rose" src="${esc(safeUrl(m.rosaLinea) || SG_ASSETS.rose)}" alt="">
            ${sched.map(item => `
              <div class="sg-row anim-fadein">
                <div class="sg-row-time">${esc(item.hora)}</div>
                <div class="sg-diamond"></div>
                <div class="sg-row-name">${esc(item.nombre)}${item.detalle ? `<small>${esc(item.detalle)}</small>` : ''}</div>
              </div>`).join('')}
          </div>
        </section>

        <section class="sg-artboard sg-location" id="sg-loc">
          <h2 class="sg-title">${esc(tx.tituloUbicacion || "Location")}</h2>
          <img loading="lazy" decoding="async" class="sg-loc-decor anim-zoomin" src="${SG_ASSETS.locDecor}" alt="">
          <div class="sg-venue anim-fadeinup">${esc(d.lugar || '')}</div>
          <div class="sg-addr anim-fadeinup">${esc(d.direccion || '')}</div>
          <img loading="lazy" decoding="async" class="sg-venue-art anim-zoomin" src="${esc(safeUrl(m.lugar) || SG_ASSETS.lugar)}" alt="">
          ${safeUrl(m.videoPetalos) ? `<video class="sg-petal-film" muted loop playsinline preload="none" src="${esc(safeUrl(m.videoPetalos))}"></video>` : ''}
          ${SG_ASSETS.petals.map((p, idx) => `<img loading="lazy" decoding="async" class="sg-petal p${idx + 1}" src="${esc(safeUrl(m.petalo) || p)}" alt="">`).join('')}
        </section>

        ${(mapEmbed || mapUrl) ? `
        <section class="sg-artboard sg-map">
          ${mapEmbed ? `
          <div class="sg-map-frame">
            <img loading="lazy" decoding="async" class="sg-map-border" src="${SG_ASSETS.mapBorder}" alt="">
            <iframe class="sg-map-iframe" title="Mapa del evento" src="${esc(mapEmbed)}" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            <img loading="lazy" decoding="async" class="sg-map-top" src="${SG_ASSETS.mapTop}" alt="">
            <img loading="lazy" decoding="async" class="sg-map-bot" src="${SG_ASSETS.mapBot}" alt="">
          </div>` : ''}
          ${mapUrl ? `<a class="sg-map-link" href="${esc(mapUrl)}" target="_blank" rel="noopener noreferrer">Abrir en Google Maps ↗</a>` : ''}
        </section>` : ''}

        <section class="sg-artboard sg-dg">
          <div class="sg-dg-bg"><img src="${SG_ASSETS.dgBg}" alt=""></div>
          <div class="sg-dg-r"><img src="${SG_ASSETS.dgR}" alt=""></div>
          <div class="sg-dg-l"><img src="${SG_ASSETS.dgL}" alt=""></div>
          <div class="sg-dg-inner">
            <h2 class="sg-title">${esc(tx.tituloVestimenta || "Dress Code")}</h2>
            <p class="sg-dg-text anim-fadeinup">${esc(d.vestimenta || '')}</p>
            <h2 class="sg-title" style="margin-top:44px">${esc(tx.tituloRegalos || "Gift Preference")}</h2>
            <p class="sg-dg-text anim-fadeinup">${esc(d.regalos || '')}</p>
          </div>
        </section>

        <section class="sg-artboard sg-rsvp">
          <h2 class="sg-title">${esc(tx.tituloRsvp || "Confirm Your Attendance")}</h2>
          <p class="sg-rsvp-desc anim-fadeinup">${esc(tx.textoRsvp || "To help us prepare for a joyful celebration, kindly confirm your attendance.")}</p>
          <button type="button" class="sg-seal-btn anim-zoomin" id="openSealBtn" aria-label="Confirmar asistencia">
            <img src="${esc(safeUrl(m.sello) || SG_ASSETS.sello)}" alt="Wax seal RSVP">
          </button>
          <div>
            <div class="sg-click-cue" id="openCueBtn" role="button" tabindex="0">
              <svg width="25" height="16" viewBox="0 0 25 16" style="transform:rotate(180deg)"><path fill="none" stroke="var(--accent)" stroke-width="1" stroke-linecap="round" d="M1 1C4.4 5.4 9.1 9.6 12.5 14C16.8 9.6 19.7 5.4 24 1"/></svg>
              <span>${esc(tx.clicAbrir || "Click to open")}</span>
            </div>
          </div>
          ${(gForm || waLink) ? `<div class="sg-rsvp-links">
            ${gForm ? `<a class="sg-pill-btn" href="${esc(gForm)}" target="_blank" rel="noopener noreferrer">Confirmar en Google Forms ↗</a>` : ''}
            ${waLink ? `<a class="sg-pill-btn outline" href="${esc(waLink)}" target="_blank" rel="noopener noreferrer">Confirmar por WhatsApp ↗</a>` : ''}
          </div>` : ''}
        </section>

        <section class="sg-artboard sg-footer">
          <img loading="lazy" decoding="async" class="sg-footer-photo" src="${esc(safeUrl(m.fotoCierre) || SG_ASSETS.fotoCierre)}" alt="">
          <div class="sg-footer-grad"></div>
          <h2 class="sg-title sg-footer-title anim-fadein">${esc(d.despedida || 'Hope to see you there!')}</h2>
          <div class="sg-footer-names anim-fadeinup">${esc(fullNames)}</div>
          ${safeUrl(m.ramoFinalIzq) || safeUrl(m.ramoFinalDer) ? ['ramoFinalIzq','ramoFinalDer'].map((key,i) => safeUrl(m[key]) ? `<img loading="lazy" decoding="async" class="sg-final-side side-${i}" src="${esc(safeUrl(m[key]))}" alt="">` : '').join('') : `<img loading="lazy" decoding="async" class="sg-footer-wreath" src="${esc(safeUrl(m.coronaFinal) || SG_ASSETS.coronaFinal)}" alt="">`}
        </section>
      </main>`;

      // Wire RSVP seal modal (or direct Google Form if configured)
      $('rsvpModalSub').textContent = d.rsvpLimite || 'Please RSVP before August 09';
      const openRsvp = () => {
        if (gForm) { window.open(gForm, '_blank', 'noopener'); return; }
        $('rsvpModal').classList.add('is-open');
      };
      $('openSealBtn').addEventListener('click', openRsvp);
      $('openCueBtn').addEventListener('click', openRsvp);

      // Scroll-linked rose
      const schedSec = $('sg-sched'), rose = $('sgRose');
      const moveRose = () => {
        const r = schedSec.getBoundingClientRect(), vh = window.innerHeight || 700;
        const p = Math.max(0, Math.min(1, (vh * 0.65 - r.top) / (vh * 0.4 + r.height * 0.45)));
        const maxTravel = Math.max(120, schedSec.querySelector('.sg-timeline').offsetHeight - 54);
        rose.style.transform = 'translateY(' + Math.round(p * maxTravel) + 'px) rotate(325deg)';
      };
      window.addEventListener('scroll', moveRose, { passive: true });
      moveRose();

      // Petals observer
      const petalFilm = document.querySelector('.sg-petal-film');
      if (petalFilm) {
        petalFilm.addEventListener('playing', () => petalFilm.classList.add('playing'));
        watchDecorativeVideo(petalFilm);
      }
      const locSec = $('sg-loc');
      if ('IntersectionObserver' in window) {
        const po = new IntersectionObserver(es => { if (es[0].isIntersecting) { locSec.classList.add('petals-on'); po.disconnect(); } }, { threshold: .2 });
        po.observe(locSec);
      } else locSec.classList.add('petals-on');
    }


    function renderUniversal(d, t, m) {
      const en = false;
      const L = en ? {
        scroll: 'Scroll down', cd: 'The Celebration Begins In', days: 'Days', hrs: 'Hours', mins: 'Minutes', secs: 'Seconds',
        sched: 'Schedule of Events', gallery: 'Our Memories', loc: 'Location', map: 'Open in Google Maps ↗',
        dress: 'Dress Code', gifts: 'Gift Preference', rsvp: 'Confirm Your Attendance',
        rsvpDesc: 'Kindly confirm your attendance to help us prepare for this special day.',
        rsvpBtn: 'Confirm Attendance', formBtn: 'Confirm with Form ↗', waBtn: 'Confirm via WhatsApp ↗'
      } : {
        scroll: 'Desliza hacia abajo', cd: 'La celebración comienza en', days: 'Días', hrs: 'Horas', mins: 'Min', secs: 'Seg',
        sched: 'Programa del evento', gallery: 'Nuestros recuerdos', loc: 'Ubicación', map: 'Abrir en Google Maps ↗',
        dress: 'Código de vestimenta', gifts: 'Regalos', rsvp: 'Confirma tu asistencia',
        rsvpDesc: 'Para ayudarnos a preparar una celebración inolvidable, confirma tu asistencia.',
        rsvpBtn: 'Confirmar asistencia', formBtn: 'Confirmar con formulario ↗', waBtn: 'Confirmar por WhatsApp ↗'
      };
      const tx = d.textos || {};
      if (tx.deslizar) L.scroll = tx.deslizar;
      if (tx.tituloCuenta) L.cd = tx.tituloCuenta;
      if (tx.tituloPrograma) L.sched = tx.tituloPrograma;
      if (tx.tituloUbicacion) L.loc = tx.tituloUbicacion;
      if (tx.tituloVestimenta) L.dress = tx.tituloVestimenta;
      if (tx.tituloRegalos) L.gifts = tx.tituloRegalos;
      if (tx.tituloRsvp) L.rsvp = tx.tituloRsvp;
      if (tx.textoRsvp) L.rsvpDesc = tx.textoRsvp;
      if (tx.clicAbrir) L.rsvpBtn = tx.clicAbrir;
      const n1 = d.nombre1 || 'Amelia', n2 = d.nombre2 || '';
      const fullNames = n1 + (n2 ? ' & ' + n2 : '');
      const photos = ['foto1', 'foto2', 'foto3'].map(k => safeUrl(m[k])).filter(Boolean);
      const sched = Array.isArray(d.cronograma) ? d.cronograma : [];
      const mapEmbed = safeUrl(d.mapaEmbedUrl), mapUrl = safeUrl(d.mapaUrl);
      const gForm = safeUrl(d.googleFormUrl);
      const wa = String(d.whatsapp || '').replace(/\D/g, '');
      const waLink = (wa.length >= 10 && wa.length <= 15)
        ? ('https://wa.me/' + wa + '?text=' + encodeURIComponent('Hola, confirmo mi asistencia a ' + (d.tipo || 'el evento') + ' de ' + fullNames + '. Mi nombre es: '))
        : '';
      const heroVid = safeUrl(m.videoHero), calig = safeUrl(m.caligrafia), orn = safeUrl(m.flores);
      const venueArt = safeUrl(m.lugar), sello = safeUrl(m.sello), fotoCierre = safeUrl(m.fotoCierre), corona = safeUrl(m.coronaFinal);

      $('root').innerHTML = `
      <main class="cl-wrap">
        <section class="cl-sec" style="position:relative;overflow:hidden;min-height:86vh;display:flex;flex-direction:column;justify-content:center;align-items:center">
          ${heroVid ? `<video autoplay muted loop playsinline style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.32;pointer-events:none"><source src="${esc(heroVid)}" type="video/mp4"><source src="${esc(heroVid)}" type="video/quicktime"></video>` : ''}
          <div style="position:relative;z-index:2;width:100%">
            <div class="cl-kicker hero-delay anim-fadeinup">${esc(d.tipo || 'INVITACIÓN ESPECIAL')}</div>
            ${orn ? `<img class="cl-orn" src="${esc(orn)}" alt="">` : ''}
            <h1 class="cl-names hero-delay anim-fadeinup" style="color:var(--accent)">${esc(n1)}${n2 ? `<span>&amp;</span>${esc(n2)}` : ''}</h1>
            <div class="cl-p hero-delay anim-fadeinup" style="font-size:22px;color:var(--accent);letter-spacing:.08em">${esc(d.fechaCorta || '')}</div>
            <div style="margin-top:34px;font-size:14px;color:var(--accent);opacity:.8">${L.scroll} ↓</div>
          </div>
        </section>

        ${(calig || d.subtitulo || d.mensaje) ? `
        <section class="cl-sec anim-fadein">
          ${calig ? `<img src="${esc(calig)}" alt="" style="max-width:240px;max-height:84px;margin:0 auto 14px;object-fit:contain">` : ''}
          ${d.subtitulo ? `<h2 class="cl-h2" style="white-space:pre-line">${esc(d.subtitulo)}</h2>` : ''}
          ${d.mensaje ? `<p class="cl-p">${esc(d.mensaje)}</p>` : ''}
        </section>` : ''}

        <section class="cl-sec anim-fadein">
          <div class="cl-kicker">${L.cd}</div>
          <div class="sg-cd-row">
            <div class="sg-tb"><div class="sg-num" id="cdDays">--</div><div class="sg-lbl">${L.days}</div></div>
            <div class="sg-sep">:</div>
            <div class="sg-tb"><div class="sg-num" id="cdHours">--</div><div class="sg-lbl">${L.hrs}</div></div>
            <div class="sg-sep">:</div>
            <div class="sg-tb"><div class="sg-num" id="cdMins">--</div><div class="sg-lbl">${L.mins}</div></div>
            <div class="sg-sep">:</div>
            <div class="sg-tb"><div class="sg-num" id="cdSecs">--</div><div class="sg-lbl">${L.secs}</div></div>
          </div>
        </section>

        ${sched.length ? `
        <section class="cl-sec anim-fadein">
          <h2 class="cl-h2">${L.sched}</h2>
          <div class="sg-timeline" style="margin-top:20px">
            ${sched.map(item => `<div class="sg-row"><div class="sg-row-time" style="color:var(--accent)">${esc(item.hora)}</div><div class="sg-diamond" style="background:var(--accent)"></div><div class="sg-row-name">${esc(item.nombre)}${item.detalle ? `<small>${esc(item.detalle)}</small>` : ''}</div></div>`).join('')}
          </div>
        </section>` : ''}

        ${photos.length ? `<section class="cl-sec anim-fadein"><h2 class="cl-h2">${L.gallery}</h2><div class="cl-gallery">${photos.map(u => `<img src="${esc(u)}" loading="lazy" alt="">`).join('')}</div></section>` : ''}

        ${(d.lugar || d.direccion || mapEmbed || mapUrl) ? `
        <section class="cl-sec anim-fadein">
          <div class="cl-kicker">${L.loc}</div>
          <h2 class="cl-h2">${esc(d.lugar || '')}</h2>
          ${venueArt ? `<img loading="lazy" decoding="async" class="sg-venue-art" src="${esc(venueArt)}" alt="">` : ''}
          ${d.direccion ? `<p class="cl-p">${esc(d.direccion)}</p>` : ''}
          ${mapEmbed ? `<div style="margin:18px auto 0;max-width:340px"><iframe class="sg-map-iframe" style="width:100%;height:300px" title="Mapa" src="${esc(mapEmbed)}" allowfullscreen loading="lazy"></iframe></div>` : ''}
          ${mapUrl ? `<p style="margin-top:16px"><a class="sg-pill-btn" href="${esc(mapUrl)}" target="_blank" rel="noopener noreferrer">${L.map}</a></p>` : ''}
        </section>` : ''}

        ${(d.vestimenta || d.regalos) ? `
        <section class="cl-sec anim-fadein">
          ${d.vestimenta ? `<h2 class="cl-h2">${L.dress}</h2><p class="cl-p">${esc(d.vestimenta)}</p>` : ''}
          ${d.regalos ? `<h2 class="cl-h2" style="margin-top:28px">${L.gifts}</h2><p class="cl-p">${esc(d.regalos)}</p>` : ''}
        </section>` : ''}

        <section class="cl-sec anim-fadein">
          <h2 class="cl-h2">${L.rsvp}</h2>
          <p class="cl-p">${L.rsvpDesc}</p>
          ${sello ? `<button type="button" class="sg-seal-btn" id="openUniRsvp"><img src="${esc(sello)}" alt="RSVP"></button>` : ''}
          <div class="sg-rsvp-links">
            ${gForm ? `<a class="sg-pill-btn" href="${esc(gForm)}" target="_blank" rel="noopener noreferrer">${L.formBtn}</a>` : `<button type="button" class="sg-pill-btn" id="openUniRsvpBtn">${L.rsvpBtn}</button>`}
            ${waLink ? `<a class="sg-pill-btn outline" href="${esc(waLink)}" target="_blank" rel="noopener noreferrer">${L.waBtn}</a>` : ''}
          </div>
        </section>

        <section class="cl-sec anim-fadein" style="position:relative;overflow:hidden;padding-bottom:64px">
          ${fotoCierre ? `<img src="${esc(fotoCierre)}" alt="" style="width:100%;max-height:360px;object-fit:cover;border-radius:12px;margin-bottom:20px">` : ''}
          <h2 class="cl-h2">${esc(d.despedida || '¡Te esperamos!')}</h2>
          <div style="font-size:28px;color:var(--accent);margin-top:6px">${esc(fullNames)}</div>
          ${corona ? `<img src="${esc(corona)}" alt="" style="max-width:280px;margin:16px auto 0">` : ''}
        </section>
      </main>`;

      $('rsvpModalSub').textContent = d.rsvpLimite || '';
      const openModal = () => { if (gForm) { window.open(gForm, '_blank', 'noopener'); return; } $('rsvpModal').classList.add('is-open'); };
      if ($('openUniRsvp')) $('openUniRsvp').addEventListener('click', openModal);
      if ($('openUniRsvpBtn')) $('openUniRsvpBtn').addEventListener('click', openModal);
    }

    function renderClassic(d, t, m) {
      const n1 = d.nombre1 || 'Amelia', n2 = d.nombre2 || '';
      const photos = ['foto1', 'foto2', 'foto3'].map(k => safeUrl(m[k])).filter(Boolean);
      const sched = Array.isArray(d.cronograma) ? d.cronograma : [];
      const gForm = safeUrl(d.googleFormUrl);
      const wa = String(d.whatsapp || '').replace(/\D/g, '');
      const waLink = (wa.length >= 10 && wa.length <= 15) ? ('https://wa.me/' + wa + '?text=' + encodeURIComponent('Hola, confirmo mi asistencia al evento de ' + n1 + (n2 ? ' y ' + n2 : ''))) : '';
      const mapUrl = safeUrl(d.mapaUrl);

      $('root').innerHTML = `
      <main class="cl-wrap">
        <section class="cl-sec">
          <div class="cl-kicker">${esc(d.tipo || 'INVITACIÓN ESPECIAL')}</div>
          ${safeUrl(m.flores) ? `<img class="cl-orn" src="${esc(safeUrl(m.flores))}" alt="">` : ''}
          <h1 class="cl-names">${esc(n1)}${n2 ? `<span>&amp;</span>${esc(n2)}` : ''}</h1>
          <div class="cl-p" style="font-size:22px;color:var(--accent)">${esc(d.fechaCorta || '')}</div>
        </section>
        <section class="cl-sec anim-fadein">
          <h2 class="cl-h2">Con todo nuestro cariño</h2>
          <p class="cl-p">${esc(d.mensaje || '')}</p>
        </section>
        <section class="cl-sec anim-fadein">
          <div class="cl-kicker">LA CELEBRACIÓN COMIENZA EN</div>
          <div class="sg-cd-row">
            <div class="sg-tb"><div class="sg-num" id="cdDays">--</div><div class="sg-lbl">Días</div></div>
            <div class="sg-sep">:</div>
            <div class="sg-tb"><div class="sg-num" id="cdHours">--</div><div class="sg-lbl">Horas</div></div>
            <div class="sg-sep">:</div>
            <div class="sg-tb"><div class="sg-num" id="cdMins">--</div><div class="sg-lbl">Min</div></div>
            <div class="sg-sep">:</div>
            <div class="sg-tb"><div class="sg-num" id="cdSecs">--</div><div class="sg-lbl">Seg</div></div>
          </div>
        </section>
        ${sched.length ? `<section class="cl-sec anim-fadein">
          <h2 class="cl-h2">Programa</h2>
          ${sched.map(x => `<p class="cl-p"><b>${esc(x.hora)}</b> · ${esc(x.nombre)} ${x.detalle ? '— ' + esc(x.detalle) : ''}</p>`).join('')}
        </section>` : ''}
        ${photos.length ? `<section class="cl-sec anim-fadein"><h2 class="cl-h2">Nuestros recuerdos</h2><div class="cl-gallery">${photos.map(u => `<img src="${esc(u)}" loading="lazy" alt="">`).join('')}</div></section>` : ''}
        <section class="cl-sec anim-fadein">
          <h2 class="cl-h2">${esc(d.lugar || 'Ubicación')}</h2>
          ${safeUrl(m.lugar) ? `<img loading="lazy" decoding="async" class="sg-venue-art" src="${esc(safeUrl(m.lugar))}" alt="">` : ''}
          <p class="cl-p">${esc(d.direccion || '')}</p>
          ${mapUrl ? `<p style="margin-top:16px"><a class="sg-pill-btn" href="${esc(mapUrl)}" target="_blank" rel="noopener noreferrer">Cómo llegar ↗</a></p>` : ''}
        </section>
        <section class="cl-sec anim-fadein">
          <h2 class="cl-h2">Detalles</h2>
          ${d.vestimenta ? `<p class="cl-p"><b>Vestimenta:</b> ${esc(d.vestimenta)}</p>` : ''}
          ${d.regalos ? `<p class="cl-p"><b>Regalos:</b> ${esc(d.regalos)}</p>` : ''}
        </section>
        <section class="cl-sec anim-fadein">
          <h2 class="cl-h2">Confirma tu asistencia</h2>
          <div class="sg-rsvp-links">
            ${gForm ? `<a class="sg-pill-btn" href="${esc(gForm)}" target="_blank" rel="noopener noreferrer">Confirmar con formulario</a>` : ''}
            ${waLink ? `<a class="sg-pill-btn outline" href="${esc(waLink)}" target="_blank" rel="noopener noreferrer">Confirmar por WhatsApp</a>` : ''}
          </div>
          <p class="cl-p" style="margin-top:24px;color:var(--accent)">${esc(d.despedida || '¡Te esperamos!')}</p>
        </section>
      </main>`;
    }

    function wireRsvpModal() {
      const close = () => $('rsvpModal').classList.remove('is-open');
      $('closeRsvp').addEventListener('click', close);
      $('doneRsvp').addEventListener('click', close);
      $('rsvpModal').addEventListener('click', e => { if (e.target === $('rsvpModal')) close(); });
      $('rsvpForm').addEventListener('submit', e => {
        e.preventDefault();
        const name = $('inName').value.trim(), guests = $('inGuests').value.trim(), kids = $('inKids').value.trim();
        const att = document.querySelector('input[name="att"]:checked');
        ['eName', 'eAtt', 'eGuests', 'eKids'].forEach(id => $(id).classList.remove('on'));
        let ok = true;
        if (!name) { $('eName').classList.add('on'); ok = false; }
        if (!att) { $('eAtt').classList.add('on'); ok = false; }
        if (!guests) { $('eGuests').classList.add('on'); ok = false; }
        if (!kids) { $('eKids').classList.add('on'); ok = false; }
        if (!ok) return;
        $('rsvpOkText').textContent = att.value === 'Accepts with pleasure'
          ? ('Thank you, ' + name + '! We are delighted you will join us (' + guests + ' guest(s)).')
          : ('Thank you for letting us know, ' + name + '. You will be warmly missed.');
        $('rsvpFormWrap').hidden = true;
        $('rsvpOkWrap').hidden = false;
      });
    }

    function initObservers() {
      const els = document.querySelectorAll('.anim-fadein, .anim-fadeinup, .anim-zoomin');
      if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-visible')); return; }
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting && !en.target.classList.contains('hero-delay')) {
            en.target.classList.add('is-visible'); io.unobserve(en.target);
          }
        });
      }, { threshold: .15 });
      els.forEach(e => { if (!e.classList.contains('hero-delay')) io.observe(e); });
    }


    function renderPerlaNacar(d, t, m, isDemo) {
      document.body.classList.add('pn-mode');
      const tx = d.textos || {};
      const n1 = d.nombre1 || 'Camila', n2 = d.nombre2 || 'Mateo';
      const init = (n1.trim()[0] || 'C').toUpperCase() + (n2 ? '&' + (n2.trim()[0] || 'M').toUpperCase() : '');
      const fullNames = n2 ? (esc(n1) + ' &amp; ' + esc(n2)) : esc(n1);
      const fechaCorta = d.fechaCorta || '20 · 05 · 2027';
      const crono = (d.cronograma && d.cronograma.length) ? d.cronograma : [
        { hora: '4:30 PM', nombre: 'Bienvenida', detalle: 'Cóctel de bienvenida en los jardines.' },
        { hora: '5:00 PM', nombre: 'Ceremonia', detalle: 'Nuestro «Sí, acepto» al atardecer.' },
        { hora: '6:30 PM', nombre: 'Brindis', detalle: 'Aperitivos y música en la terraza.' },
        { hora: '8:00 PM', nombre: 'Cena', detalle: 'Cena especial bajo las estrellas.' },
        { hora: '10:00 PM', nombre: 'Fiesta', detalle: '¡A bailar hasta el amanecer!' }
      ];
      const mapHref = d.mapaUrl || (d.direccion ? ('https://maps.google.com/?q=' + encodeURIComponent(d.direccion)) : '');
      const waNum = String(d.whatsapp || '').replace(/\D+/g, '');
      const scratchPhoto = m.foto1 || m.fotoCierre || '';
      const heroFrame = m.flores || '';
      const curtainFrame = m.coronaFinal || '';
      const dressArt = m.foto2 || '';
      const cdFrame = m.ramaIzq || '';
      const scratchFrame = m.ramaDer || '';
      const nacreBg = m.foto3 || '';
      const nacreStyle = nacreBg ? (' style="background-image:url(\'' + esc(nacreBg) + '\');background-size:cover;background-position:center"') : '';
      const sealHtml = m.sello
        ? '<img class="pn-seal-img" src="' + esc(m.sello) + '" alt="Sello" />'
        : '<div class="pn-wax-seal pearl">' + esc(init) + '</div>';

      const heroInner =
        '<div class="pn-pearl-dots"><span class="pn-pearl"></span><span class="pn-pearl lg"></span><span class="pn-pearl"></span></div>' +
        '<p class="pn-serif" style="font-size:17px;font-style:italic;opacity:.85">' + esc(d.subtitulo || 'Junto con nuestras familias') + '</p>' +
        '<h1 class="pn-script pn-hero-names">' + fullNames + '</h1>' +
        '<div class="pn-serif pn-hero-date">' + esc(fechaCorta) + '</div>' +
        (d.lugar ? '<div class="pn-script pn-hero-venue">' + esc(d.lugar) + '</div>' : '') +
        (d.direccion ? '<div class="pn-kicker">' + esc(d.direccion) + '</div>' : '') +
        '<div class="pn-pearl-dots" style="margin-top:20px"><span class="pn-pearl"></span><span class="pn-pearl"></span><span class="pn-pearl"></span></div>';

      const hasCoverMedia = !!(m.sobre || m.video);
      const builtInEnv = hasCoverMedia ? '' :
        '<div class="pn-env-overlay" id="pnBuiltinEnv" role="button" tabindex="0" aria-label="Toca para abrir">' +
          '<div class="pn-env-wing left"></div><div class="pn-env-wing right"></div>' +
          '<div class="pn-env-center">' +
            '<div class="pn-wax-seal" style="width:92px;height:92px;font-size:28px;margin-bottom:18px">' + esc(init) + '</div>' +
            '<div class="pn-kicker" style="color:#4a5d70;background:rgba(250,246,238,.88);padding:7px 18px;border-radius:999px;border:1px solid rgba(181,148,87,.35)">' + esc(tx.tapAbrir || 'Toca para abrir') + '</div>' +
          '</div>' +
        '</div>';

      $('root').innerHTML =
        builtInEnv +
        '<div class="pn-page"><div class="pn-wrap">' +
          '<section class="pn-hero-full pn-paper">' +
            (heroFrame ? '<img class="pn-hero-frame-img" src="' + esc(heroFrame) + '" alt="" aria-hidden="true" draggable="false" />' : '') +
            '<div class="pn-hero-content ' + (heroFrame ? '' : 'pn-arch-frame ') + 'pn-wait" id="pnHeroContent">' + heroInner + '</div>' +
          '</section>' +

          '<section class="pn-sec pn-linen-blue">' +
            (cdFrame
              ? '<div class="pn-cd-framed pn-scroll-fade"><img class="pn-cd-bg" src="' + esc(cdFrame) + '" alt="" aria-hidden="true" /><div class="pn-cd-overlay"><h2 class="pn-serif" style="font-size:24px;font-weight:500;margin-bottom:2px">' + esc(tx.tituloCuenta || 'Cuenta Regresiva') + '</h2><div class="pn-cd-grid" style="margin:6px 0 0;width:100%"><div class="pn-cd-cell"><b id="cd-d" style="font-size:26px">00</b><span>Días</span></div><div class="pn-cd-cell"><b id="cd-h" style="font-size:26px">00</b><span>Horas</span></div><div class="pn-cd-cell"><b id="cd-m" style="font-size:26px">00</b><span>Min</span></div><div class="pn-cd-cell"><b id="cd-s" style="font-size:26px">00</b><span>Seg</span></div></div></div></div>'
              : '<div class="pn-relief-card pn-scroll-fade"><h2 class="pn-serif" style="font-size:32px;font-weight:500">' + esc(tx.tituloCuenta || 'Cuenta Regresiva') + '</h2><div class="pn-cd-grid"><div class="pn-cd-cell"><b id="cd-d">00</b><span>Días</span></div><div class="pn-cd-cell"><b id="cd-h">00</b><span>Horas</span></div><div class="pn-cd-cell"><b id="cd-m">00</b><span>Min</span></div><div class="pn-cd-cell"><b id="cd-s">00</b><span>Seg</span></div></div></div>') +
            '<p class="pn-script pn-scroll-fade" style="font-size:34px;color:#fff;margin-top:16px">¡Nos vemos muy pronto!</p>' +
          '</section>' +

          '<section class="pn-sec pn-pearl-bg"' + nacreStyle + '>' +
            (scratchFrame
              ? '<div class="pn-scratch-framed pn-scroll-fade"><div class="pn-scratch-oval"><div class="pn-scratch-under">' + (scratchPhoto ? '<img src="' + esc(scratchPhoto) + '" alt="Foto especial" />' : '<div class="pn-wax-seal pearl" style="margin-bottom:8px">' + esc(init) + '</div>') + '</div><canvas class="pn-scratch-canvas" id="pnScratchCanvas" width="250" height="320"></canvas></div><img class="pn-scratch-mask" src="' + esc(scratchFrame) + '" alt="" aria-hidden="true" /></div><p class="pn-scratch-hint">Raspa con tu dedo para descubrir</p>'
              : '<div class="pn-scratch-outer pn-scroll-fade"><div class="pn-pearl-dots" style="margin-bottom:18px"><span class="pn-pearl"></span><span class="pn-pearl lg"></span><span class="pn-pearl"></span><span class="pn-pearl lg"></span><span class="pn-pearl"></span></div><div class="pn-scratch-oval"><div class="pn-scratch-under">' + (scratchPhoto ? '<img src="' + esc(scratchPhoto) + '" alt="Foto especial" />' : '<div class="pn-wax-seal pearl" style="margin-bottom:10px">' + esc(init) + '</div><p class="pn-script" style="font-size:32px">' + fullNames + '</p>') + '</div><canvas class="pn-scratch-canvas" id="pnScratchCanvas" width="250" height="320"></canvas></div><p class="pn-scratch-hint">Raspa con tu dedo para descubrir</p></div>') +
          '</section>' +

          '<section class="pn-sec pn-paper">' +
            '<div class="pn-scroll-fade">' +
              '<h2 class="pn-script" style="font-size:44px;margin-bottom:4px">' + esc(tx.tituloUbicacion || 'Ubicación') + '</h2>' +
              (d.lugar ? '<div class="pn-serif" style="font-size:28px;font-weight:500">' + esc(d.lugar) + '</div>' : '') +
              (d.direccion ? '<div class="pn-kicker" style="margin-bottom:14px">' + esc(d.direccion) + '</div>' : '') +
              (d.mensaje ? '<p style="font-size:13.5px;line-height:1.7;opacity:.88;max-width:340px;margin:0 auto 18px">' + esc(d.mensaje) + '</p>' : '') +
              (m.lugar ? '<div class="pn-venue-art"><img src="' + esc(m.lugar) + '" alt="Lugar" /></div>' : '') +
              (mapHref ? '<a class="pn-btn" href="' + esc(mapHref) + '" target="_blank" rel="noopener">Cómo llegar ↗</a>' : '') +
            '</div>' +
          '</section>' +

          '<section class="' + (curtainFrame ? 'pn-curtain-sec pn-paper' : 'pn-sec pn-pearl-bg') + '">' +
            (curtainFrame ? '<div class="pn-curtain-bg" style="border-image-source:url(\'' + esc(curtainFrame) + '\')"></div>' : '') +
            '<div class="' + (curtainFrame ? '' : 'pn-ivory-card ') + 'pn-scroll-fade" style="position:relative;z-index:2">' +
              '<h2 class="pn-script" style="font-size:44px;margin-bottom:8px">' + esc(tx.tituloPrograma || 'El Gran Día') + '</h2>' +
              '<div class="pn-timeline">' +
                crono.map(it => '<div class="pn-tl-item"><span class="pn-pearl lg"></span><div class="pn-tl-time">' + esc(it.hora) + '</div><div class="pn-tl-title">' + esc(it.nombre) + '</div><div class="pn-tl-desc">' + esc(it.detalle) + '</div></div>').join('') +
              '</div>' +
            '</div>' +
          '</section>' +

          (d.vestimenta ? '<section class="pn-sec pn-paper"><div class="pn-double-frame pn-scroll-fade"><div class="pn-kicker" style="margin-bottom:6px">' + esc(tx.tituloVestimenta || 'Código de Vestimenta') + '</div><h2 class="pn-script" style="font-size:40px;margin-bottom:10px">Etiqueta Formal</h2>' + (dressArt ? '<img class="pn-dress-art" src="' + esc(dressArt) + '" alt="Vestimenta" />' : '') + '<p style="font-size:13.5px;line-height:1.7;opacity:.88">' + esc(d.vestimenta) + '</p><div class="pn-seal-corner">' + sealHtml + '</div></div></section>' : '') +

          (d.regalos ? '<section class="pn-sec pn-linen-blue"><div class="pn-relief-card pn-scroll-fade"><h2 class="pn-script" style="font-size:42px;margin-bottom:10px">' + esc(tx.tituloRegalos || 'Detalle de Regalos') + '</h2><p style="font-size:13.5px;line-height:1.7;opacity:.9">' + esc(d.regalos) + '</p></div></section>' : '') +

          '<section class="pn-sec pn-deep-blue">' +
            '<h2 class="pn-serif pn-scroll-fade" style="font-size:32px;font-weight:500;letter-spacing:.06em">' + esc(tx.tituloRsvp || 'Confirmación de Asistencia') + '</h2>' +
            (d.rsvpLimite ? '<p class="pn-scroll-fade" style="font-size:13px;opacity:.85;margin-top:6px">' + esc(d.rsvpLimite) + '</p>' : '') +
            '<div class="pn-rsvp-env pn-scroll-fade" id="pnRsvpEnv">' +
              '<div class="pn-rsvp-flap" id="pnRsvpFlap"><div style="margin-bottom:8px">' + sealHtml + '</div><div class="pn-kicker pn-rsvp-tap">Toca para confirmar</div></div>' +
              '<form class="pn-rsvp-body" id="pnRsvpForm">' +
                '<div class="pn-field"><label>Tu nombre</label><input id="pnName" type="text" required placeholder="Nombre completo" /></div>' +
                '<div class="pn-field"><label>¿Asistirás?</label><div class="pn-pearl-opts" data-group="asiste"><div class="pn-pearl-opt active" data-val="Sí, asistiré"><span class="pn-pearl"></span>Sí, asistiré</div><div class="pn-pearl-opt" data-val="No podré asistir"><span class="pn-pearl"></span>No podré ir</div></div></div>' +
                '<div class="pn-field"><label>Acompañante</label><div class="pn-pearl-opts" data-group="plus"><div class="pn-pearl-opt" data-val="Con acompañante (+1)"><span class="pn-pearl"></span>Sí, +1</div><div class="pn-pearl-opt active" data-val="Solo yo"><span class="pn-pearl"></span>Solo yo</div></div></div>' +
                '<div class="pn-field"><label>Mensaje o alergias (opcional)</label><textarea id="pnNote" rows="2" placeholder="Escribe un mensaje…"></textarea></div>' +
                '<button type="submit" class="pn-btn" style="width:100%">Enviar confirmación</button>' +
              '</form>' +
            '</div>' +
          '</section>' +

          '<section class="pn-sec pn-paper" style="padding:44px 24px">' +
            '<div style="margin-bottom:14px">' + sealHtml + '</div>' +
            '<p class="pn-serif" style="font-size:21px;margin-bottom:8px">' + esc(d.despedida || '¡Esperamos celebrar contigo!') + '</p>' +
            '<p class="pn-script" style="font-size:38px;margin:4px 0">' + fullNames + '</p>' +
            '<div class="pn-kicker" style="margin-bottom:16px">' + esc(fechaCorta) + '</div>' +
            '<div style="font-size:10px;letter-spacing:.2em;text-transform:uppercase;opacity:.5">N&amp;S ATELIER</div>' +
          '</section>' +
        '</div></div>';

      // Revelado suave de la portada
      const revealHero = () => { const hc = $('pnHeroContent'); if (hc) hc.classList.remove('pn-wait'); };
      const builtin = $('pnBuiltinEnv');
      if (builtin) {
        document.body.classList.add('locked');
        builtin.addEventListener('click', () => {
          builtin.classList.add('opening');
          const a = $('weiAudio'); if (a && a.src) a.play().catch(() => {});
          setTimeout(() => { builtin.classList.add('opened'); document.body.classList.remove('locked'); revealHero(); }, 750);
        });
      } else {
        setTimeout(revealHero, 300);
      }

      // Observador de scroll suave para las secciones
      const fades = document.querySelectorAll('.pn-scroll-fade');
      if ('IntersectionObserver' in window) {
        const io2 = new IntersectionObserver(es => {
          es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io2.unobserve(en.target); } });
        }, { threshold: .12 });
        fades.forEach(el => io2.observe(el));
      } else {
        fades.forEach(el => el.classList.add('is-visible'));
      }

      // Raspadita real en Canvas
      const cv = $('pnScratchCanvas');
      if (cv) {
        const cx = cv.getContext('2d');
        const gr = cx.createLinearGradient(0, 0, cv.width, cv.height);
        gr.addColorStop(0, '#f7efe3'); gr.addColorStop(.5, '#e8dfd1'); gr.addColorStop(1, '#f3ebe0');
        cx.fillStyle = gr; cx.fillRect(0, 0, cv.width, cv.height);
        cx.fillStyle = '#8b7355'; cx.font = 'italic 22px Georgia, serif'; cx.textAlign = 'center';
        cx.fillText('Raspa para', cv.width / 2, cv.height / 2 - 8);
        cx.fillText('descubrir', cv.width / 2, cv.height / 2 + 20);
        let down = false;
        const rub = (e) => {
          const r = cv.getBoundingClientRect();
          cx.globalCompositeOperation = 'destination-out';
          cx.beginPath();
          cx.arc((e.clientX - r.left) * (cv.width / r.width), (e.clientY - r.top) * (cv.height / r.height), 24, 0, Math.PI * 2);
          cx.fill();
        };
        cv.addEventListener('pointerdown', e => { down = true; rub(e); });
        cv.addEventListener('pointermove', e => { if (down) rub(e); });
        window.addEventListener('pointerup', () => down = false);
      }
      // Sobre desplegable de confirmación
      const envEl = $('pnRsvpEnv'), flapEl = $('pnRsvpFlap');
      if (flapEl && envEl) flapEl.addEventListener('click', () => envEl.classList.toggle('open'));
      document.querySelectorAll('.pn-pearl-opts').forEach(g => {
        g.addEventListener('click', e => {
          const o = e.target.closest('.pn-pearl-opt'); if (!o) return;
          g.querySelectorAll('.pn-pearl-opt').forEach(x => x.classList.remove('active'));
          o.classList.add('active');
        });
      });
      const formEl = $('pnRsvpForm');
      if (formEl) {
        formEl.addEventListener('submit', e => {
          e.preventDefault();
          if (isDemo) { alert('Esta invitación es una demo. Tu respuesta no se guarda.'); return; }
          if (d.googleFormUrl) { window.open(d.googleFormUrl, '_blank', 'noopener'); return; }
          const nm = ($('pnName')?.value || '').trim();
          const as = document.querySelector('[data-group="asiste"] .active')?.dataset.val || 'Sí, asistiré';
          const pl = document.querySelector('[data-group="plus"] .active')?.dataset.val || 'Solo yo';
          const nt = ($('pnNote')?.value || '').trim();
          const msg = 'Hola, confirmo asistencia para ' + (n1 + (n2 ? ' & ' + n2 : '')) + ': ' + nm + ' — ' + as + ' (' + pl + ')' + (nt ? '. Nota: ' + nt : '');
          if (waNum) window.open('https://wa.me/' + waNum + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
          else alert('La confirmación aún no está habilitada para este evento.');
        });
      }
    }

    const editingView = window.parent !== window && new URLSearchParams(location.search).get('editor')==='1';
    const visualNodes = new Map();
    const visualMedia = new WeakSet();
    let vistaInvitado=false, inlineNacarEditor=false, integratedInspector=false;
    const canEditPreview=()=>editingView && !vistaInvitado;
    function trustedPanelOrigin(origin){
      return origin===location.origin||origin==='https://script.google.com'||
        /^https:\/\/(?:[a-z0-9-]+\.)*script\.googleusercontent\.com$/.test(origin)||
        /^https:\/\/[a-z0-9-]+-script\.googleusercontent\.com$/.test(origin);
    }
    let visualSelected, visualEdits = {}, panelOrigin, previewRevision, supportsGestures=false;
    function sendPanel(type, extra = {}) {
      if (editingView && panelOrigin) parent.postMessage({type, revision:previewRevision, ...extra}, panelOrigin === "null" ? "*" : panelOrigin);
    }
    const resourceNodes = new Map();
    const resourceLabels = {
      image:'Imagen', video:'Video', audio:'Audio', poster:'Imagen previa del video',
      background:'Imagen de fondo', mask:'Máscara', border:'Imagen del borde', frame:'Contenido incrustado', link:'Enlace'
    };
    const resourceSlots = [
      ['sobre','#weiImg'], ['caligrafia','.sg-calig'], ['lugar','.sg-venue-art,.location-img'],
      ['videoHero','.sg-hero-video video,.sg-hero-video source'], ['ramaIzq','.sg-branch-l img'], ['ramaDer','.sg-branch-r img'],
      ['flores','.sg-welcome-bg img'], ['rosaLinea','#sgRose,.rv-timeline-marker'], ['videoPetalos','.sg-petal-film'],
      ['sello','#openSealBtn img,#openUniRsvp img'], ['fotoCierre','.sg-footer-photo'],
      ['coronaFinal','.sg-footer-wreath'], ['ramoFinalIzq','.sg-final-side.side-0'], ['ramoFinalDer','.sg-final-side.side-1']
    ];
    const designResourceSlots = {
      redvibrante:[
        ['videoHero','#bgVideo,#bgVideo source'],['ramaIzq','.hero-flowers .fl-1'],
        ['ramaDer','.hero-flowers .fl-7'],['flores','.hero-flowers .fl-4'],
        ['fotoCierre','.footer-photo-wrap > img:first-child'],
        ['foto3','[data-rv-gallery-photo="foto3"]'],['foto4','[data-rv-gallery-photo="foto4"]'],
        ['foto5','[data-rv-gallery-photo="foto5"]'],['foto6','[data-rv-gallery-photo="foto6"]'],['foto7','[data-rv-gallery-photo="foto7"]'],['foto8','[data-rv-gallery-photo="foto8"]'],['foto9','[data-rv-gallery-photo="foto9"]'],
        ['foto1','.dress-row img.tilt-right'],['foto2','.dress-row img.tilt-left']
      ],
      theatre:[
        ['video','#curtain-video,#curtain-video source'],['lugar','img[alt="Villa Medicea di Artimino Illustration"]'],
        ['flores','img[alt="Decorative Menu Frame"]'],['fotoCierre','img[alt="Sam & Sofía decorative photo frame"]']
      ],
      fresco:[
        ['videoHero','#hero-video,#hero-video source'],['lugar','img[alt="Mediterranean garden fountain illustration"]'],
        ['flores','img[alt="Mediterranean floral arch"]'],['fotoCierre','img[alt="Son Bunyola Mediterranean villa illustration"]']
      ],
      eleganza:[
        ['flores','#hero-section img'],
        ['foto1','#when-where img'],
        ['lugar','[data-ele-slot="lugar"]'],
        ['foto3','[data-ele-slot="foto3"]'],
        ['foto2','[data-ele-slot="foto2"]'],
        ['regalosImagen','[data-ele-slot="regalosImagen"]'],
        ['rsvpImagen','[data-ele-slot="rsvpImagen"]'],
        ['fotoCierre','footer [data-ele-slot="fotoCierre"]']
      ],
      dolcevita:[
        ['videoHero','#hero-video,#hero-video source'],['lugar','img[alt*="Wedding Venue"]'],
        ['fotoCierre','footer img[alt="Alexa & Richard"]']
      ]
    };
    const mediaFields = ['videoHero','caligrafia','lugar','flores','ramaIzq','ramaDer','rosaLinea','videoPetalos',
      'petalo','sello','fotoCierre','coronaFinal','ramoFinalIzq','ramoFinalDer','regalosImagen','rsvpImagen','foto1','foto2','foto3','foto4','foto5','foto6','foto7','foto8','foto9'];
    const namedResources = [
      ['[data-odette-envelope="closed"]','Sobre cerrado de asistencia'],
      ['[data-odette-envelope="open"]','Sobre abierto de asistencia'],
      ['[data-odette-schedule] img','Marco del programa'],
      ['[data-odette-gallery-photo="foto1"]','Galería · Foto 1'],
      ['[data-odette-gallery-photo="foto2"]','Galería · Foto 2'],
      ['[data-odette-gallery-photo="foto3"]','Galería · Foto 3'],
      ['[data-odette-gallery-photo="foto4"]','Galería · Foto 4'],
      ['.nacar-root section[data-nacar-resource-group="Transporte"] a','Punto de encuentro · enlace de ubicación'],
      ['.eleganza-mode #weiImg','Sobre de portada'],
      ['.rv-calendar-bg','Placa decorativa de fecha'],
      ['[data-ele-slot="flores"]','Marco floral de portada'],
      ['[data-ele-slot="marcoCuenta"]','Marco de cuenta regresiva'],
      ['[data-ele-slot="foto1"]','Marco de cuándo y dónde'],
      ['[data-ele-slot="lugar"]','Ilustración del lugar'],
      ['[data-ele-slot="villaCelebracion"]','Ilustración de la celebración'],
      ['[data-ele-slot="adornoCelebracion"]','Adorno colgante de la celebración'],
      ['[data-ele-slot="foto3"]','Ilustración de vestimenta'],
      ['[data-ele-slot="foto2"]','Marco del programa'],
      ['[data-ele-slot="regalosImagen"]','Marco de regalos'],
      ['[data-ele-slot="rsvpImagen"]','Marco de confirmación'],
      ['[data-ele-slot="fotoCierre"]','Marco de cierre'],
      ['.sg-sched-bg1 img','Fondo superior del programa'], ['.sg-sched-bg2 img','Fondo inferior del programa'],
      ['.sg-loc-decor','Adorno de la ubicación'], ['.sg-map-border','Marco del mapa'],
      ['.sg-map-top','Adorno superior del mapa'], ['.sg-map-bot','Adorno inferior del mapa'],
      ['.sg-dg-bg img','Fondo de vestimenta y regalos'], ['.sg-dg-l img','Adorno izquierdo de vestimenta y regalos'],
      ['.sg-dg-r img','Adorno derecho de vestimenta y regalos'], ['.sg-petal','Pétalo'],
      ['.env-flap-left,.env-left','Solapa izquierda'], ['.env-flap-right,.env-right','Solapa derecha'],
      ['.env-flap-bottom,.env-bottom','Solapa inferior'], ['.env-flap-top,.env-top','Solapa superior'],
      ['.details-flowers .df-left','Ramo izquierdo de detalles'],['.details-flowers .df-mid','Ramo central de detalles'],
      ['.details-flowers .df-right','Ramo derecho de detalles'],['.wave-top','Borde superior'],['.wave-bottom','Borde inferior'],
      ['.footer-flowers img','Rosa del arreglo de cierre'],
      ['.footer-photo-overlay','Marco de la primera foto del cierre'],
      ['.rv-gallery > img:first-child','Galería del cierre · Foto 1'],
      ['[data-rv-gallery-photo="foto3"]','Galería del cierre · Foto 2'],
      ['[data-rv-gallery-photo="foto4"]','Galería del cierre · Foto 3'],
      ['#rv-petalo-rojo','Pétalos rojos'],
      ['#rv-petalo-marfil','Pétalos blancos'],
      ['#rv-corazon','Destellos de corazón']
    ];
    function resourceUrl(value) {
      if (!value || /^[#]/.test(value)) return '';
      try {
        const url = new URL(value, document.baseURI);
        return ['http:', 'https:', 'data:', 'blob:'].includes(url.protocol) ? url.href : '';
      } catch (error) { return ''; }
    }
    function resourcePath(el, root) {
      const path = [];
      for (let node = el; node !== root; node = node.parentElement) {
        if (/^[a-z][a-z0-9_-]*$/i.test(node.id) && document.getElementById(node.id) === node) {
          // Keep the same resource when an optional section is added before it.
          path.unshift('id' + [...node.id].map(char => char.charCodeAt(0).toString(16)).join(''));
          break;
        }
        const peers = [...node.parentElement.children].filter(peer => peer.tagName === node.tagName);
        path.unshift(node.localName.replace(/[^a-z0-9]/g, '') + peers.indexOf(node));
      }
      return path.length ? path.join('.') : 'root';
    }
    // The renderer that was actually used determines which fields the panel can edit.
    const namesAndDate = 'nombre1 nombre2 fechaCorta fecha zona';
    const venueFields = 'lugar direccion';
    const contactFields = 'googleFormUrl whatsapp';
    const common = namesAndDate + ' ' + venueFields + ' ' + contactFields;
    const commonMedia = 'sobre video musica';
    const standardFields = common + ' tipo subtitulo mensaje mapaUrl mapaEmbedUrl cronograma vestimenta regalos rsvpLimite despedida';
    const standardLabels = 'tx_deslizar tx_tituloCuenta tx_tituloPrograma tx_tituloUbicacion tx_tituloVestimenta tx_tituloRegalos tx_tituloRsvp tx_textoRsvp tx_clicAbrir';
    const standardMedia = 'videoHero caligrafia flores lugar sello fotoCierre coronaFinal';
    const modelFields = {
      universal: [standardFields, standardLabels, 'fuente fondo texto acento boton', standardMedia + ' foto1 foto2 foto3'],
      'sacred-garden': [standardFields, standardLabels, 'fuente fondo texto acento boton',
        standardMedia + ' ramaIzq ramaDer rosaLinea videoPetalos petalo ramoFinalIzq ramoFinalDer'],
      'perla-nacar': [common + ' subtitulo mensaje mapaUrl cronograma vestimenta regalos rsvpLimite despedida',
        'tx_tituloCuenta tx_tituloPrograma tx_tituloUbicacion tx_tituloVestimenta tx_tituloRegalos tx_tituloRsvp',
        'fondo texto acento boton', 'flores ramaIzq ramaDer lugar sello fotoCierre coronaFinal foto1 foto2 foto3'],
      'red-vibrante': [common + ' tipo mensaje cronograma vestimenta rsvpLimite despedida',
        'tx_tituloCuenta tx_tituloPrograma tx_tituloUbicacion tx_tituloVestimenta tx_tituloRsvp tx_textoRsvp tx_clicAbrir tx_tituloBienvenida tx_tituloCaballeros tx_textoCaballeros tx_tituloDamas tx_textoDamas tx_tituloDetalles tx_textoDetalles tx_regalosDetalles',
        'fuente fondo texto vestColor1 vestColor2 vestColor3 vestColor4', 'videoHero flores ramaIzq ramaDer lugar fotoCierre foto1 foto2 foto3 foto4 foto5 foto6 foto7 foto8 foto9 rosaLinea'],
      nacar: [common + ' mapaUrl cronograma vestimenta regalos rsvpLimite despedida', 'tx_tituloRegalos',
        'fondo texto', 'flores lugar fotoCierre sello foto1 foto2'],
      eleganza: [common + ' mapaUrl cronograma vestimenta regalos rsvpLimite despedida', '',
        'fondo texto acento', 'flores lugar fotoCierre foto1 foto2 foto3 regalosImagen rsvpImagen'],
      odette: [common + ' mapaUrl cronograma vestimenta regalos despedida', '',
        'fondo texto', 'videoHero flores lugar fotoCierre foto1 foto2 foto3 foto4'],
      'dolce-vita': ['nombre1 nombre2 fecha zona ' + venueFields + ' ' + contactFields + ' subtitulo cronograma vestimenta rsvpLimite despedida', '',
        'fondo texto acento', 'videoHero lugar fotoCierre foto1 foto2 foto3'],
      fresco: [common + ' mensaje mapaUrl cronograma vestimenta rsvpLimite despedida', '',
        'fondo texto acento', 'videoHero flores lugar fotoCierre foto1 foto2 foto3'],
      theatre: [common + ' mensaje mapaUrl vestimenta despedida', '',
        'fondo texto acento', 'flores lugar fotoCierre foto1 foto2 foto3'],
      'blossom-oud': [common + ' tipo mensaje mapaUrl cronograma vestimenta rsvpLimite despedida',
        'tx_tituloPrograma tx_tituloUbicacion tx_tituloVestimenta tx_tituloRsvp', '', 'videoHero lugar'],
      'ana-diego': [common + ' tipo mensaje mapaUrl cronograma vestimenta regalos despedida',
        'tx_tituloPrograma tx_tituloUbicacion tx_tituloVestimenta tx_tituloRegalos tx_tituloRsvp', '', 'fotoCierre foto1 foto2 foto3 foto4']
    };
    const fieldNames = names => names ? names.split(' ') : [];
    function editableStructure(model, design, mode, hasEnvelopeImage) {
      const fields = new Set(), media = new Set(fieldNames(commonMedia));
      const addFields = names => fieldNames(names).forEach(name=>fields.add(name));
      const addMedia = names => fieldNames(names).forEach(name=>media.add(name));
      if (model !== 'personalizado') {
        const [content, labels, appearance, assets] = modelFields[model];
        addFields(content);
        addFields(labels);
        addFields(appearance);
        addFields('tx_tapAbrir');
        addMedia(assets);
        if (model === 'red-vibrante' || model === 'dolce-vita') media.delete('video');
        if (mode === 'demo' && ['red-vibrante','odette'].includes(model)) fields.delete('googleFormUrl');
        if (mode === 'demo' && model === 'odette') fields.delete('regalos');
      } else {
        addFields('fondo texto acento fuente boton');
        if (design.apertura === 'directa') {
          media.delete('sobre');
          media.delete('video');
        } else {
          addFields('tx_tapAbrir');
          if (!hasEnvelopeImage) addFields('nombre1 nombre2 tipo');
        }
        const paragraphs = ['subtitulo','mensaje','vestimenta','regalos','despedida','rsvpLimite'];
        for (const b of design.bloques) {
          if (!b || b.oculto || !/^[a-z0-9][a-z0-9-]{0,29}$/.test(b.id)) continue;
          if (paragraphs.includes(b.origenTexto)) addFields(b.origenTexto);
          if (b.tipo === 'portada') {
            addFields('nombre1 nombre2 fechaCorta');
            if (!b.titulo) addFields('tipo');
            if (!b.texto) addFields('subtitulo');
            if (!b.archivo) addMedia('videoHero');
          }
          if (b.tipo === 'cuenta') {
            addFields('fecha zona');
            if (!b.titulo) addFields('tx_tituloCuenta');
          }
          if (b.tipo === 'programa') {
            addFields('cronograma');
            if (!b.titulo) addFields('tx_tituloPrograma');
          }
          if (b.tipo === 'ubicacion') {
            addFields('lugar direccion mapaEmbedUrl');
            if (!b.enlace) addFields('mapaUrl');
            if (!b.titulo) addFields('tx_tituloUbicacion');
            if (!b.archivo) addMedia('lugar');
          }
          if (b.tipo === 'galeria') addMedia('foto1 foto2 foto3 foto4 foto5 foto6 foto7 foto8 foto9');
          if (b.tipo === 'confirmacion') {
            if (!b.titulo) addFields('tx_tituloRsvp');
            if (!b.texto) addFields('tx_textoRsvp rsvpLimite');
            if (!b.enlace) addFields(contactFields);
          }
          if (b.tipo === 'cierre') {
            if (!b.texto) addFields('despedida');
            if (!b.archivo) addMedia('fotoCierre');
          }
        }
      }
      return {model,fields:[...fields],media:[...media]};
    }

    function listResources(t, d, m, structure, sections) {
      const base = t.media?._layout || {}, custom = d.layout || {};
      if (!editingView && ![...Object.keys(base), ...Object.keys(custom)].some(key => key.startsWith('resource.')) &&
          !Object.values(m).includes('__oculto__')) return;
      const items = [];
      const visibility = [];
      const groupCounts = new Map();
      const design = String(t.estilo || t.id || 'general').toLowerCase().replace(/[^a-z0-9]/g, '') || 'general';
      const slots = [...(designResourceSlots[design] || []), ...resourceSlots];
      function register(el, key, kind, value, set, fixedField) {
        const original = resourceUrl(value);
        if (!original) return;
        const patch = {...base[key], ...custom[key]};
        const mediaNode = ['image','video','audio'].includes(kind);
        const declared = mediaNode ? (el.dataset.odetteGalleryPhoto || slots.find(([,selector])=>el.matches(selector))?.[0]) : '';
        const hidden = !fixedField && (custom[key]?.src === '__oculto__' ||
          (patch.hidden ?? (patch.src === '__oculto__' || m[declared] === '__oculto__')));
        const display = el.style.getPropertyValue('display');
        const displayPriority = el.style.getPropertyPriority('display');
        const replacement = !fixedField && safeUrl(patch.src);
        if (hidden || replacement) set(replacement, hidden);
        if (!editingView || el.closest('.np-hidden-preview') || m.__personalizadoDirecto && el.closest('#weiOverlay,#weiVideoWrap')) return;
        const matches = !declared && mediaNode ? mediaFields.filter(name=>m[name] && safeUrl(m[name]) && resourceUrl(safeUrl(m[name])) === original) : [];
        const field = fixedField || declared || (matches.length === 1 ? matches[0] : '');
        const section = el.closest('section');
        let title = namedResources.find(([selector])=>el.matches(selector))?.[1] || el.getAttribute('alt') ||
          el.getAttribute('aria-label') || el.getAttribute('title') || (kind === 'link' ? el.textContent.trim() : '');
        const group = fixedField === 'musica' ? 'Música' : el.closest('#weiOverlay,#weiVideoWrap') ? 'Sobre y apertura' :
          section?.matches('.rv-root .hero,.sg-hero') ? 'Portada de la invitación' :
          el.closest('footer,.sg-footer') ? 'Cierre' : section?.matches('.sg-map') ? 'Mapa' :
          section?.dataset.nacarResourceGroup || section?.querySelector('h1,h2,h3')?.textContent.trim().slice(0, 110) || 'Interior';
        if (!title || title === 'Pétalo') {
          const label = title || resourceLabels[kind];
          const countKey = group + '|' + label;
          const count = (groupCounts.get(countKey) || 0) + 1;
          groupCounts.set(countKey,count);
          title = label + ' ' + count;
        }
        const url = replacement || original;
        const target = el.closest('video,audio') || el;
        const visualKey = target.dataset.visualKey;
        const legacyKey = visualKey || '';
        resourceNodes.set(key, target);
        if (!el.dataset.resourceKey) el.dataset.resourceKey = key;
        // A poster is an image, not the video itself. The first actual playback
        // source takes precedence over any poster / decorative resource.
        const primaryVideo=kind==='video' && target.matches('video') && !target.dataset.videoSourceKey;
        if (primaryVideo) {
          target.dataset.videoSourceKey=key;
          target.dataset.resourceKey=key;
        } else if (!target.dataset.resourceKey) target.dataset.resourceKey=key;
        const editorBlock = (el.hasAttribute('data-block-file') || kind === 'background') &&
          el.closest('[data-diseno-bloque]')?.dataset.disenoBloque;
        const item = {key, kind, title:title.trim().slice(0, 140), group, hidden, editorBlock,
          custom:!fixedField && !!patch.src, legacyKey,
          field, locatable:!el.matches('#weiVideo,#weiAudio'), url:!hidden && /^https?:\/\//i.test(url) ? url : '',
          embedded:!hidden && /^(data|blob):/.test(url)};
        items.push(item);
        const selectedVideo=primaryVideo && visualNodes.get(visualKey);
        if (selectedVideo && set && !fixedField) {
          selectedVideo.sourceResource={key,apply(value){
            // Keep the layer's current visibility; replacing is not publishing or showing it.
            set(value,item.hidden);
            item.url=item.hidden?'':resourceUrl(value);
            item.custom=true;
            sendPanel('atelier-resources',{items,structure,revision:previewRevision});
          }};
        }
        if (fixedField || !set) return;
        visibility.push({
          key, group, label:item.title, hidden, legacyHidden:custom[key]?.src === '__oculto__',
          apply(value) {
            if (!value && !display) el.style.removeProperty('display');
            else if (!value) el.style.setProperty('display', display, displayPriority);
            set(replacement || original, value);
            item.hidden = value;
            item.url = !value && /^https?:\/\//i.test(url) ? url : '';
            item.embedded = !value && /^(data|blob):/.test(url);
            sendPanel('atelier-resources', {items,structure,revision:previewRevision});
          }
        });
      }
      function describe(root, area) {
        for (const el of [root, ...root.querySelectorAll('*')]) {
          if (el.hasAttribute('data-rv-particle') || el.closest('.ele-atmosphere,[data-studio-page]')) continue;
          const add = (part, kind, value, set, field) => {
            if (!value) return;
            const key = 'resource.' + design + '.' + area + '.' + resourcePath(el, root) + '.' + part;
            register(el, key, kind, value, set, field);
          };
          const source = el.getAttribute('src');
          if (el.matches('img,video,audio,iframe,source,image')) {
            const field = el.id === 'weiImg' ? 'sobre' : '';
            const attr = el.matches('image') ? (el.hasAttribute('href') ? 'href' : 'xlink:href') : 'src';
            const owner = el.closest('video,audio');
            const kind = el.matches('iframe') ? 'frame' : owner ? owner.localName : 'image';
            add('source', kind, source || (attr !== 'src' ? el.getAttribute(attr) : ''), (url, hidden) => {
              if (el.hasAttribute('data-nacar-hotel-frame')) el.toggleAttribute('data-nacar-frame-hidden', hidden);
              if (hidden) {
                if (el.matches('source')) el.removeAttribute(attr);
                else el.style.setProperty('display', 'none', 'important');
              } else {
                if (el.matches('iframe')) el.referrerPolicy = 'no-referrer';
                if (el.matches('img')) el.removeAttribute('srcset');
                el.setAttribute(attr, url);
                // A replacement may be WebM rather than MP4 (or vice versa).
                // Let the browser determine the type; never retain a stale MIME hint.
                if(el.matches('source')&&owner?.matches('video'))el.removeAttribute('type');
                if (el.hasAttribute('data-fallback')) el.dataset.fallback = url;
              }
              if (owner && !hidden && (el === owner || (el.matches('source') && !owner.getAttribute('src')))) owner.load();
              if (owner && hidden && el === owner) owner.pause();
            }, field);
          }
          if (el.matches('video')) {
            add('poster', 'poster', el.getAttribute('poster'), (url, hidden) => {
              if (hidden) el.removeAttribute('poster'); else el.poster = url;
            });
          }
          if (el.matches('a[href]') && !el.closest('[data-invitation-calendar]')) {
            add('link', 'link', el.getAttribute('href'), (url, hidden) => {
              if (hidden) el.style.setProperty('display', 'none', 'important'); else el.href = url;
            });
          }
          const style = getComputedStyle(el);
          for (const [property,kind] of [['background-image','background'],['mask-image','mask'],['border-image-source','border']]) {
            if (el.matches('[data-calendar-art]')) continue;
            const image = style.getPropertyValue(property);
            if (!image.includes('url(')) continue;
            const layers = [...image.matchAll(/url\((?:"([^"]*)"|'([^']*)'|([^)]*))\)/g)];
            const changes = new Map();
            layers.forEach((layer, index) => add(kind + index, kind, layer[1] ?? layer[2] ?? layer[3], (url, hidden) => {
              changes.set(layer.index, {index:layer.index, length:layer[0].length, value:hidden ? 'none' : 'url(' + JSON.stringify(url) + ')'});
              let updated = image;
              const rightToLeft = [...changes.values()].sort((a,b)=>b.index-a.index);
              for (const change of rightToLeft) updated = updated.slice(0, change.index) + change.value + updated.slice(change.index + change.length);
              el.style.setProperty(property, updated, 'important');
            }));
          }
        }
      }
      describe($('weiOverlay'), 'cover');
      describe($('root'), 'interior');
      if (!editingView) return;
      if (!m.__redVibrante && !m.__dolceVita) register($('weiVideo'), 'video', 'video', m.video, null, 'video');
      register($('weiAudio'), 'musica', 'audio', m.musica, null, 'musica');
      sendPanel('atelier-resources', {items,structure,revision:previewRevision});
      if (canEditPreview()) mountVisibilityEditor(sections || [], visibility);
    }

    function mountVisibilityEditor(sections, resources) {
      const entries = [...sections.map(section=>({...section, label:'Sección completa'})), ...resources];
      if (!entries.length) return;
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'nacar-text-launch atelier-visibility-launch';
      trigger.dataset.nacarTextControl = '';
      trigger.textContent = 'Mostrar y ocultar';
      const dialog = document.createElement('dialog');
      dialog.className = 'nacar-text-dialog';
      dialog.dataset.nacarTextControl = '';
      dialog.setAttribute('aria-labelledby','atelier-visibility-title');
      dialog.innerHTML = `
        <form method="dialog">
          <header>
            <h2 id="atelier-visibility-title">Mostrar y ocultar</h2>
            <button aria-label="Cerrar">×</button>
          </header>
          <label>Buscar sección o recurso <input type="search"></label>
          <div class="atelier-visibility-list"></div>
          <p role="status">Guarda la invitación para conservar los cambios.</p>
        </form>`;
      const list = dialog.querySelector('.atelier-visibility-list');
      const search = dialog.querySelector('input');
      const status = dialog.querySelector('[role=status]');
      const normalize = value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
      function render() {
        const query = normalize(search.value.trim());
        const rows = entries.filter(item=>normalize(item.group+' '+item.label).includes(query)).map(item=>{
          const row = document.createElement('label');
          const input = document.createElement('input');
          input.type = 'checkbox';
          input.checked = !item.hidden;
          row.className = 'nacar-text-checkbox';
          row.append(input, item.group+' · '+item.label);
          input.onchange = () => {
            item.hidden = !input.checked;
            item.apply(item.hidden);
            const patch = {hidden:item.hidden};
            if (!item.hidden && item.legacyHidden) {
              patch.src = '';
              item.legacyHidden = false;
            }
            sendPanel('atelier-edit',{key:item.key,patch});
            status.textContent = (item.hidden ? 'Oculto' : 'Visible')+' en el borrador. Guarda la invitación.';
          };
          return row;
        });
        list.replaceChildren(...rows);
        if (!rows.length) list.textContent = 'Sin coincidencias.';
      }
      search.addEventListener('input', render);
      search.addEventListener('keydown',event=>{ if (event.key === 'Enter') event.preventDefault(); });
      trigger.onclick = () => { render(); dialog.showModal(); };
      document.body.append(trigger,dialog);
    }
    let explicitMedia={};
    function nacarTextGroups(root, entries, base, custom) {
      const combined = new Map();
      const candidates = root.querySelectorAll('p,h1,h2,h3');
      for (const el of candidates) {
        if (!root.hasAttribute('data-invitation-calendar') && el.closest('[data-invitation-calendar]')) continue;
        const children = [...el.children];
        if (!children.length || !children.every(child=>child.matches('br,span,strong,em,b,i') && !child.children.length)) continue;
        const parts = [el,...children].flatMap(node=>entries.get(node) || [])
          .sort((a,b)=>a.node.compareDocumentPosition(b.node) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
        if (parts.length < 2) continue;
        const first = parts[0].item;
        const key = first.key + '.frase';
        const saved = {...base[key], ...custom[key]};
        const shown = parts.filter(part=>!part.item.hidden);
        const phrase = parts.map(part=>part.item.label).join(' ');
        const legacy = shown.length ? shown : parts;
        const text = saved.text ?? legacy.map(part=>part.item.text).filter(Boolean).join(' ');
        const hidden = saved.hidden ?? !shown.length;
        const output = document.createElement('span');
        output.style.whiteSpace = 'pre-line';
        let edited = saved.text !== undefined;
        const display = el.style.getPropertyValue('display');
        const priority = el.style.getPropertyPriority('display');
        const apply = value=>{
          edited ||= value.text !== text;
          if (edited) {
            if (el.firstChild !== output) el.replaceChildren(output);
            output.textContent = value.text;
          }
          if (value.hidden || !value.text.trim()) el.style.setProperty('display','none','important');
          else if (display === 'none') el.style.removeProperty('display');
          else el.style.setProperty('display',display,priority);
        };
        if (saved.text !== undefined || saved.hidden !== undefined) apply({text,hidden});
        combined.set(first,{key,group:first.group,label:phrase,text,hidden,apply});
        for (const part of parts.slice(1)) combined.set(part.item,null);
      }
      return combined;
    }
    function visualLayer(root, sectionKey, base, custom, textGroup, textItems) {
      // Keep each name independently selectable inside headings with a decorative separator.
      root.querySelectorAll('.sg-names,.cl-names').forEach(heading=>{
        [...heading.childNodes].filter(n=>n.nodeType===3 && n.textContent.trim()).forEach(n=>{
          const span=document.createElement('span');span.style.cssText='display:inline;font:inherit;color:inherit';n.replaceWith(span);span.append(n);
        });
      });
      const selector = 'img,video,h1,h2,h3,p,span,small,div,a,button,strong,b';
      const candidates = root.querySelectorAll(textGroup ? selector + ',label,li,em,option,input[placeholder],textarea[placeholder]' : selector);
      const nacarLinks = new Set();
      const textEntries = new Map();
      const localTextItems = [];
      const textDisplay = new Map();
      function setTextVisibility(el) {
        if (!el.textContent.trim()) {
          if (!textDisplay.has(el)) textDisplay.set(el,[el.style.getPropertyValue('display'),el.style.getPropertyPriority('display')]);
          el.style.setProperty('display','none','important');
        } else if (textDisplay.has(el)) {
          const [value,priority] = textDisplay.get(el);
          el.style.setProperty('display',value,priority);
          textDisplay.delete(el);
        }
      }
      for (const el of candidates) {
        if (el.closest('svg,script,style,.odette-gallery-controls') || /^cd(Days|Hours|Mins|Secs|-days|-hours|-minutes|-seconds)$/.test(el.id)) continue;
        if (textGroup && (el.closest('[style*="visibility: hidden"],[style*="visibility:hidden"]') ||
            (el.closest('#rsvp-confirmation') && el !== el.closest('#rsvp-confirmation').firstElementChild))) continue;
        const media = el.matches('img,video');
        if (media && visualMedia.has(el)) continue;
        const placeholder = textGroup && el.getAttribute('placeholder');
        const words = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim());
        if (!media && !words.length && !placeholder && !el.hasAttribute('data-odette-icon')) continue;
        let path = [];
        for (let n=el; n && n!==root; n=n.parentElement) {
          const peers = [...n.parentElement.children].filter(k=>k.tagName===n.tagName);
          path.unshift(n.tagName.toLowerCase()+peers.indexOf(n));
        }
        const key = el.dataset.odetteGalleryPhoto ? 'odette-gallery.' + el.dataset.odetteGalleryPhoto : sectionKey + '.' + path.join('.');
        if (media) {
          // Some renderers use utility class names that cannot be stored as layout keys.
          if (!/^[a-zA-Z0-9_-]+(?:\.[a-z0-9]+)+$/.test(key)) continue;
          visualMedia.add(el);
        }
        if (placeholder) {
          const saved = {...base[key], ...custom[key]};
          const text = saved.text ?? placeholder;
          const hidden = saved.hidden === true;
          const apply = patch=>el.setAttribute('placeholder',patch.hidden ? '' : patch.text);
          apply({text,hidden});
          if (editingView) localTextItems.push({key,group:textGroup,label:placeholder,text,hidden,apply});
          continue;
        }
        const original = words.map(n=>n.textContent.trim()).join(' ');
        const patch = {...base[key], ...custom[key]};
        const slot=el.dataset.odetteGalleryPhoto || (el.matches('.sg-calig')?'caligrafia':el.matches('.sg-venue-art')?'lugar':'');
        if(slot && explicitMedia[slot] && !custom[key]?.src)delete patch.src;
        const visualSource = media && safeUrl(patch.src);
        if (visualSource) {
          if (el.matches('img')) el.removeAttribute('srcset');
          if (el.hasAttribute('data-fallback')) el.dataset.fallback = visualSource;
          el.src = visualSource;
        }
        const editable = !el.hasAttribute('data-atelier-variable') && words.length === 1;
        if (!media && patch.text !== undefined && editable) words[0].textContent = studioText(patch.text);
        if (textGroup && !media && !el.hasAttribute('data-atelier-variable') && el.id !== 'iban-value') {
          const labelSources = words.map(word=>word.textContent.trim());
          if (editable) labelSources[0] = original;
          const link = el.closest('a[href]');
          const onlyText = [...el.children].every(child=>child.matches('br'));
          let hasTextPatch = false;
          words.forEach((word,index)=>{
            const label = labelSources[index];
            if (!/[\p{L}\p{N}]/u.test(label)) return;
            const textKey = editable ? key : key + '.part' + index;
            const saved = {...base[textKey], ...custom[textKey]};
            const value = saved.text ?? word.textContent;
            const hidden = saved.hidden === true;
            function apply(next) {
              word.textContent = next.hidden && !(editable && canEditPreview()) ? '' : studioText(next.text);
              if (editable && canEditPreview()) el.toggleAttribute('data-atelier-hidden',!!next.hidden);
              if (next.text.trim().includes('\n')) el.style.whiteSpace = 'pre-line';
              if (el.parentElement?.id === 'scratch-container') el.dispatchEvent(new Event('atelier-text-update'));
            }
            if (editable && hidden && !canEditPreview()) delete patch.hidden;
            if (saved.text !== undefined || saved.hidden !== undefined) {
              apply({text:value,hidden});
              hasTextPatch = true;
            }
            const item = {key:textKey,group:textGroup,label,text:value.trim(),hidden,
              apply(next) {
                apply(next);
                if (onlyText) setTextVisibility(el);
                if (link && link !== el) setTextVisibility(link);
                if (editable && !next.hidden) delete el.dataset.atelierHidden;
              }
            };
            if (!textEntries.has(el)) textEntries.set(el,[]);
            textEntries.get(el).push({node:word,item});
            if (editingView) localTextItems.push(item);
          });
          if (hasTextPatch) {
            if (link && link !== el) nacarLinks.add(link);
            if (onlyText) setTextVisibility(el);
          }
        }
        applyGeometry(el,patch);
        if (!canEditPreview()) continue;
        el.dataset.visualKey=key;
        visualNodes.set(key,{el, words, media, original, editable});
        visualEdits[key] = patch;
        if (media) el.style.pointerEvents='auto';
      }
      for (const link of nacarLinks) setTextVisibility(link);
      if (textGroup) {
        const combined = nacarTextGroups(root,textEntries,base,custom);
        for (const item of localTextItems) {
          const field = combined.has(item) ? combined.get(item) : item;
          if (field) textItems.push(field);
        }
      }
    }
    function mountNacarTextEditor(items, sections, model) {
      // The preview can also run inside versions of the panel without a text list.
      if (!items.length) return;
      const titleName = {eleganza:'Jardín de Como', odette:'Odette', nacar:'Nácar'}[model];
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'nacar-text-launch';
      trigger.textContent = model === 'nacar' ? 'Editar textos de Nácar' : 'Textos';
      trigger.dataset.nacarTextControl = '';

      const dialog = document.createElement('dialog');
      dialog.className = 'nacar-text-dialog';
      dialog.dataset.nacarTextControl = '';
      dialog.setAttribute('aria-labelledby','nacar-text-dialog-title');
      dialog.innerHTML = `
        <form>
          <header>
            <h2 id="nacar-text-dialog-title">Textos de ${titleName}</h2>
            <button type="button" data-close aria-label="Cerrar">×</button>
          </header>
          <label>Sección <select name="section"></select></label>
          <label class="nacar-text-checkbox" data-section-toggle hidden><input type="checkbox" name="hideSection"> Ocultar esta sección</label>
          <label>Texto que quieres editar <select name="field"></select></label>
          <label>Texto <textarea name="text" rows="4" maxlength="2000"></textarea></label>
          <label class="nacar-text-checkbox"><input type="checkbox" name="hide"> Ocultar este texto</label>
          <button type="submit">Aplicar al borrador</button>
          <p role="status">Guarda los cambios desde el panel.</p>
        </form>`;
      const form = dialog.querySelector('form');
      const section = form.elements.namedItem('section');
      const hideSectionWrap = dialog.querySelector('[data-section-toggle]');
      const hideSection = form.elements.namedItem('hideSection');
      const field = form.elements.namedItem('field');
      const input = form.elements.namedItem('text');
      const hide = form.elements.namedItem('hide');
      const status = dialog.querySelector('[role="status"]');
      const groups = new Map();
      const byKey = new Map();
      const sectionByGroup = new Map((sections || []).map(item=>[item.group,item]));
      for (const item of items) {
        if (!groups.has(item.group)) groups.set(item.group, []);
        groups.get(item.group).push(item);
        byKey.set(item.key,item);
      }
      for (const sec of (sections || [])) {
        if (!groups.has(sec.group)) groups.set(sec.group, []);
      }
      section.replaceChildren(...[...groups.keys()].map(group=>new Option(group,group)));
      function chooseField() {
        const item = byKey.get(field.value);
        if (!item) {
          input.value = '';
          input.disabled = true;
          hide.checked = false;
          hide.disabled = true;
          return;
        }
        input.disabled = false;
        hide.disabled = false;
        input.value = item.text;
        hide.checked = item.hidden;
        status.textContent = 'Guarda los cambios desde el panel.';
      }
      function chooseGroup() {
        const list = groups.get(section.value) || [];
        field.replaceChildren(...list.map(item=>
          new Option(item.label.length > 62 ? item.label.slice(0,61)+'…' : item.label,item.key)));
        const sec = sectionByGroup.get(section.value);
        hideSectionWrap.hidden = !sec;
        if (sec) hideSection.checked = Boolean(sec.hidden);
        chooseField();
      }
      section.addEventListener('change',chooseGroup);
      field.addEventListener('change',chooseField);
      hideSection.addEventListener('change',()=>{
        const sec = sectionByGroup.get(section.value);
        if (!sec) return;
        sec.hidden = hideSection.checked;
        sec.apply(sec.hidden);
        sendPanel('atelier-edit',{key:sec.key,patch:{hidden:sec.hidden}});
        status.textContent = 'Sección actualizada en el borrador. Guarda desde el panel.';
      });
      form.addEventListener('submit',event=>{
        event.preventDefault();
        const item = byKey.get(field.value);
        if (!item) return;
        const patch = {text:input.value,hidden:hide.checked};
        item.text = patch.text;
        item.hidden = patch.hidden;
        item.apply(patch);
        sendPanel('atelier-edit',{key:item.key,patch});
        status.textContent = 'Aplicado al borrador. Guarda desde el panel para conservarlo.';
      });
      dialog.querySelector('[data-close]').onclick=()=>dialog.close();
      trigger.onclick=()=>dialog.showModal();
      chooseGroup();
      document.body.append(trigger,dialog);
    }

    const CANVA_FONT_MAP = {
      'Cormorant Garamond': "'Cormorant Garamond', Georgia, serif",
      'Playfair Display': "'Playfair Display', Georgia, serif",
      'Bodoni Moda': "'Bodoni Moda', Georgia, serif",
      'Great Vibes': "'Great Vibes', 'Cormorant Garamond', cursive",
      'Parisienne': "'Parisienne', 'Cormorant Garamond', cursive",
      'Cinzel': "'Cinzel', Georgia, serif",
      'Ovo': "'Ovo', Georgia, serif",
      'Lora': "'Lora', Georgia, serif",
      'Montserrat': "'Montserrat', Arial, sans-serif",
      'Jost': "'Jost', Arial, sans-serif",
      'Manrope': "'Manrope', Arial, sans-serif",
      'Georgia': "Georgia, serif",
      'Arial': "Arial, sans-serif",
      'Alex Brush': "'Alex Brush', 'Cormorant Garamond', cursive",
      'Allura': "'Allura', 'Cormorant Garamond', cursive",
      'DM Sans': "'DM Sans', Arial, sans-serif",
      'DM Serif Display': "'DM Serif Display', Georgia, serif",
      'Fraunces': "'Fraunces', Georgia, serif",
      'Instrument Serif': "'Instrument Serif', Georgia, serif",
      'Libre Baskerville': "'Libre Baskerville', Georgia, serif",
      'Marcellus': "'Marcellus', Georgia, serif",
      'Mea Culpa': "'Mea Culpa', 'Cormorant Garamond', cursive",
      'Pinyon Script': "'Pinyon Script', 'Cormorant Garamond', cursive",
      'Prata': "'Prata', Georgia, serif",
      'Raleway': "'Raleway', Arial, sans-serif",
      'Sacramento': "'Sacramento', 'Cormorant Garamond', cursive"
    };

    const addedInvitationFonts=new Set(["Alex Brush","Allura","DM Sans","DM Serif Display","Fraunces","Instrument Serif","Libre Baskerville","Marcellus","Mea Culpa","Pinyon Script","Prata","Raleway","Sacramento"]);
    const loadedInvitationFonts=new Set();
    function loadInvitationFont(name){
      if(!addedInvitationFonts.has(name)||loadedInvitationFonts.has(name))return;
      loadedInvitationFonts.add(name);
      const link=document.createElement('link');
      link.rel='stylesheet';
      const fontQuery={
        'DM Sans':':ital,wght@0,400;0,600;0,700;1,400','Fraunces':':ital,wght@0,400;0,600;0,700;1,400',
        'Instrument Serif':':ital@0;1','Libre Baskerville':':ital,wght@0,400;0,700;1,400','Raleway':':ital,wght@0,400;0,600;0,700;1,400',
        'DM Serif Display':':ital@0;1'
      };
      link.href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(name).replace(/%20/g,'+')+(fontQuery[name]||'')+'&display=swap';
      link.onerror=()=>{loadedInvitationFonts.delete(name);link.remove();};
      document.head.append(link);
    }

    // Optional Studio effects: existing invitation animations are untouched
    // unless an administrator explicitly assigns an effect to a layer.
    // Curated, already published design resources only. Never index uploads or client folders.
    const studioLibrary=[{"path":"/inv/assets/apertura-original.mp4","category":"Colección general","name":"apertura original","video":true},{"path":"/inv/assets/blossom-oud/beldi.webp","category":"Blossom Oud","name":"beldi","video":false},{"path":"/inv/assets/eleganza/adorno-celebracion.webp","category":"Jardín de Como","name":"adorno celebracion","video":false},{"path":"/inv/assets/eleganza/apertura-lavanda.mp4","category":"Jardín de Como","name":"apertura lavanda","video":true},{"path":"/inv/assets/eleganza/marco-cierre.webp","category":"Jardín de Como","name":"marco cierre","video":false},{"path":"/inv/assets/eleganza/marco-confirmacion.webp","category":"Jardín de Como","name":"marco confirmacion","video":false},{"path":"/inv/assets/eleganza/marco-cuenta-regresiva.webp","category":"Jardín de Como","name":"marco cuenta regresiva","video":false},{"path":"/inv/assets/eleganza/marco-interior.webp","category":"Jardín de Como","name":"marco interior","video":false},{"path":"/inv/assets/eleganza/marco-regalos.webp","category":"Jardín de Como","name":"marco regalos","video":false},{"path":"/inv/assets/eleganza/marco-ubicacion.webp","category":"Jardín de Como","name":"marco ubicacion","video":false},{"path":"/inv/assets/eleganza/petalos-lila.webp","category":"Jardín de Como","name":"petalos lila","video":false},{"path":"/inv/assets/eleganza/petalos-perla.webp","category":"Jardín de Como","name":"petalos perla","video":false},{"path":"/inv/assets/eleganza/programa-lavanda.webp","category":"Jardín de Como","name":"programa lavanda","video":false},{"path":"/inv/assets/eleganza/sobre-lavanda.webp","category":"Jardín de Como","name":"sobre lavanda","video":false},{"path":"/inv/assets/eleganza/vestimenta-lavanda.webp","category":"Jardín de Como","name":"vestimenta lavanda","video":false},{"path":"/inv/assets/eleganza/villa-celebracion.webp","category":"Jardín de Como","name":"villa celebracion","video":false},{"path":"/inv/assets/eleganza/villa-lavanda.webp","category":"Jardín de Como","name":"villa lavanda","video":false},{"path":"/inv/assets/jardin-venue.svg","category":"Colección general","name":"jardin venue","video":false},{"path":"/inv/assets/odette/sobre-abierto.webp","category":"Clair de Lune","name":"sobre abierto","video":false},{"path":"/inv/assets/odette/sobre-cerrado.webp","category":"Clair de Lune","name":"sobre cerrado","video":false},{"path":"/inv/assets/ornamento.svg","category":"Colección general","name":"ornamento","video":false},{"path":"/inv/assets/peonia-flor-marfil.webp","category":"Peonía Carmesí","name":"peonia flor marfil","video":false},{"path":"/inv/assets/peonia/destello-corazon.svg","category":"Peonía Carmesí","name":"destello corazon","video":false},{"path":"/inv/assets/peonia/galeria-acantilado.webp","category":"Peonía Carmesí","name":"galeria acantilado","video":false},{"path":"/inv/assets/peonia/galeria-playa.webp","category":"Peonía Carmesí","name":"galeria playa","video":false},{"path":"/inv/assets/peonia/petalo-marfil.webp","category":"Peonía Carmesí","name":"petalo marfil","video":false},{"path":"/inv/assets/peonia/petalo-rojo.webp","category":"Peonía Carmesí","name":"petalo rojo","video":false},{"path":"/inv/assets/peonia/placa-agendar.webp","category":"Peonía Carmesí","name":"placa agendar","video":false},{"path":"/inv/assets/perla-nacar/apertura-nacar-poster.webp","category":"Nácar","name":"apertura nacar poster","video":false},{"path":"/inv/assets/perla-nacar/countdown-frame.webp","category":"Nácar","name":"countdown frame","video":false},{"path":"/inv/assets/perla-nacar/hero-frame.webp","category":"Nácar","name":"hero frame","video":false},{"path":"/inv/assets/perla-nacar/intro-bridge-poster.webp","category":"Nácar","name":"intro bridge poster","video":false},{"path":"/inv/assets/perla-nacar/intro-bridge.mp4","category":"Nácar","name":"intro bridge","video":true},{"path":"/inv/assets/perla-nacar/transport-nacre-bg.webp","category":"Nácar","name":"transport nacre bg","video":false},{"path":"/inv/assets/perla-nacar/welcome-families.webp","category":"Nácar","name":"welcome families","video":false},{"path":"/inv/assets/sobre-portada.webp","category":"Colección general","name":"sobre portada","video":false},{"path":"https://template-odette.thedigitalyes.com/assets/countdown-frame-2-DAHgXkww.png","category":"Clair de Lune","name":"countdown frame 2 DAHgXkww","video":false,"external":true},{"path":"https://template-odette.thedigitalyes.com/assets/venue-frame-CgsOQZy1.png","category":"Clair de Lune","name":"venue frame CgsOQZy1","video":false,"external":true},{"path":"https://template-odette.thedigitalyes.com/assets/schedule-frame-C3rlUPOf.png","category":"Clair de Lune","name":"schedule frame C3rlUPOf","video":false,"external":true},{"path":"https://template-odette.thedigitalyes.com/__l5e/assets-v1/c803899c-c8c4-4b53-8347-b2320d4f94a8/cisnes4.png","category":"Clair de Lune","name":"cisnes4","video":false,"external":true},{"path":"https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/e4c841be-b806-4cde-b447-86c587fc090b/hero-frame.png","category":"Nácar","name":"hero frame","video":false,"external":true},{"path":"https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/42200f78-409f-4ed1-ad40-e98c348d1091/countdown-frame.png","category":"Nácar","name":"countdown frame","video":false,"external":true},{"path":"https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/fdadd5b8-efba-4830-bd1c-a0ab2209de2a/dresscode-frame-narrow.png","category":"Nácar","name":"dresscode frame narrow","video":false,"external":true},{"path":"https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/ae1931cf-3334-46bf-8b2a-6a46b065648f/dresscode-seal.png","category":"Nácar","name":"dresscode seal","video":false,"external":true},{"path":"https://motherofpearl.thedigitalyes.com/assets/hotel-pearl-frame-DwCN7mtx.png","category":"Nácar","name":"hotel pearl frame DwCN7mtx","video":false,"external":true},{"path":"https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/380bcd4a-1638-444c-aeed-57bdb7c0e415/gift-frame-3b.png","category":"Nácar","name":"gift frame 3b","video":false,"external":true},{"path":"https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/92975728-5ff1-4e43-bd99-fd8116d4ab6d/rsvp-envelope-cerrado.png","category":"Nácar","name":"rsvp envelope cerrado","video":false,"external":true},{"path":"https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/66d85f68-15cb-430b-91c5-0bb336c4c7ea/rsvp-envelope-abierto.png","category":"Nácar","name":"rsvp envelope abierto","video":false,"external":true},{"path":"https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/ded5dc3b-2809-4259-a52d-b90d16eebd6d/footer-seal.png","category":"Nácar","name":"footer seal","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/6b69c57c-57b6-484c-8db9-c783be8b0493/marco-azul-impasto.png","category":"Fresco","name":"marco azul impasto","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/8df08ac6-36bb-4467-8f71-589d2a644e65/nubes-impasto.png","category":"Fresco","name":"nubes impasto","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/7736de9b-ec54-4d61-ae90-f6fd85a994b6/marco-oliva-nuevo-cap.webp","category":"Fresco","name":"marco oliva nuevo cap","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/130510f4-9621-4ac2-8978-1c7b4b824730/marco-oliva-nuevo-alto.webp","category":"Fresco","name":"marco oliva nuevo alto","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/c430255e-7bdf-4923-bf15-5c956154390d/boda-floral-arco.png","category":"Fresco","name":"boda floral arco","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/abf9f09d-08b9-4fb0-bfaa-12bbc54e3bcb/marco-arco-oliva-base.png","category":"Fresco","name":"marco arco oliva base","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/a4cb9cc6-b0b7-4d3b-bed6-9ba52b5053ea/guirnalda-arco-rosa.png","category":"Fresco","name":"guirnalda arco rosa","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/6466ade9-8edf-4a2b-913a-dd7e87572cbf/petalo-1.png","category":"Fresco","name":"petalo 1","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/f30fc0a0-8fe8-4ea2-859a-91dfd78077a2/petalo-2.png","category":"Fresco","name":"petalo 2","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/48226a6e-75b1-43a7-b429-92a7b7b4f06a/petalo-3.png","category":"Fresco","name":"petalo 3","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/200f6074-0dd5-424f-8902-fadb7c213c3a/guirnalda-petalos-union.png","category":"Fresco","name":"guirnalda petalos union","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/a416b06c-ce8e-49cc-8154-5ec0ef098b53/petalo-crema.png","category":"Fresco","name":"petalo crema","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/be466532-b573-4d0d-8767-38a4c5a638b0/rama-floral.png","category":"Fresco","name":"rama floral","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/175541f8-19ec-43b6-b49f-56b2b16c95f1/flor-son-bunyola.png","category":"Fresco","name":"flor son bunyola","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/d743a59d-ed4e-43c8-add2-47a764e39c5a/petalo-azul.png","category":"Fresco","name":"petalo azul","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/53ed49d0-3ba6-492d-84a1-0c4508e13ac9/flor-blanca.png","category":"Fresco","name":"flor blanca","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/4c697e62-1c67-4c8d-8feb-998bda911008/flor-almendro.png","category":"Fresco","name":"flor almendro","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/ff7e25f6-c6d1-409a-98fe-4d27ec02f403/flor-almendro-grande.png","category":"Fresco","name":"flor almendro grande","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/marco-gifts-anim-alpha.webp","category":"Fresco","name":"marco gifts anim alpha","video":false,"external":true},{"path":"https://fresco-template.thedigitalyes.com/__l5e/assets-v1/efc6081e-f3d0-465f-9b7a-a296356f1bd1/ventana-mediterranea-flores-v2.png","category":"Fresco","name":"ventana mediterranea flores v2","video":false,"external":true},{"path":"https://theatre-demo.thedigitalyes.com/assets/menu-frame-BFE5kCs7.png","category":"Theatre","name":"menu frame BFE5kCs7","video":false,"external":true}];
    let studioEventData={};
    const studioVariables=['nombre_1','nombre_2','nombres','fecha','dia','mes','hora','lugar','direccion'];
    function studioText(value){
      const text=String(value??'');
      if(canEditPreview())return text;
      const d=studioEventData||{},date=String(d.fecha||'');
      const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(date);
      const parsed=m?new Date(Date.UTC(Number(m[1]),Number(m[2])-1,Number(m[3]))):null;
      const valid=parsed&&Number.isFinite(+parsed)&&parsed.toISOString().slice(0,10)===m[0];
      const formatted=valid?new Intl.DateTimeFormat('es-PE',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(parsed):'';
      const values={nombre_1:d.nombre1||'',nombre_2:d.nombre2||'',nombres:[d.nombre1,d.nombre2].filter(Boolean).join(' y '),
        fecha:formatted||d.fechaCorta||'',dia:valid?String(Number(m[3])):'',mes:valid?new Intl.DateTimeFormat('es-PE',{month:'long',timeZone:'UTC'}).format(parsed):'',
        hora:/T(\d{2}:\d{2})/.exec(date)?.[1]||d.hora||'',lugar:d.lugar||'',direccion:d.direccion||''};
      return text.replace(/\{\{([a-z0-9_]+)\}\}/g,(all,key)=>studioVariables.includes(key)?String(values[key]??''):all);
    }
    const studioMotionStates=new Map();
    let studioMotionReady=false,studioMotionFrame=0;
    const studioEffects=['fade','typing','pulse','wind','glow','rise','left','right','drop','zoom','float','reveal','breathe','ink'];
    function playStudioMotion(el,v){
      if(!studioEffects.includes(v.motion)||typeof el.animate!=='function'||
         matchMedia('(prefers-reduced-motion: reduce)').matches)return null;
      const style=getComputedStyle(el),opacity=Number(style.opacity);
      let frames,easing='ease-in-out',composite='replace';
      const timing={
        duration:Math.max(250,Math.min(6000,Number(v.motionDuration)||1000)),
        delay:Math.max(0,Math.min(3000,Number(v.motionDelay)||0)),
        fill:'backwards'
      };
      switch(v.motion){
        case 'left':
        case 'right':
        case 'drop': {
          const start = {left:'translateX(-24px)',right:'translateX(24px)',drop:'translateY(-20px)'};
          frames=[{transform:start[v.motion]},{transform:'translate(0,0)'}];
          composite='add';
          easing='ease-out';
          break;
        }
        case 'float':
          frames=[{transform:'translateY(0)'},{transform:'translateY(-8px)'},{transform:'translateY(0)'}];
          composite='add';
          break;
        case 'zoom':
        case 'breathe': {
          const transformFrames=v.motion==='zoom'
            ? [{transform:'scale(.87)'},{transform:'scale(1)'}]
            : [{transform:'scale(.97)'},{transform:'scale(1.035)'},{transform:'scale(1)'}];
          frames=transformFrames;
          composite='add';
          if(v.motion==='breathe'){
            const fade=el.animate([{opacity:0},{opacity}],{
              ...timing,duration:timing.duration*.48,easing:'ease-out'
            });
            const motion=el.animate(frames,{...timing,composite,easing});
            motion.oncancel=()=>fade.cancel();
            return motion;
          }
          break;
        }
        case 'reveal':
          frames=[{clipPath:'inset(-20% 50%)'},{clipPath:'inset(-20% -10%)'}];
          break;
        case 'ink':
          frames=[{clipPath:'inset(-20% 100% -20% -10%)',opacity:0},
            {clipPath:'inset(-20% -10% -20% -10%)',opacity}];
          easing='steps('+Math.min(90,Math.max(12,Array.from(el.textContent.trim()).length)) + ',end)';
          break;
        case 'fade':frames=[{opacity:0},{opacity}];break;
        case 'typing':frames=[{clipPath:'inset(-20% 100% -20% -10%)'},{clipPath:'inset(-20% -10% -20% -10%)'}];easing='steps(24,end)';break;
        case 'pulse':frames=[{transform:'scale(1)'},{transform:'scale(1.045)'},{transform:'scale(1)'}];composite='add';break;
        case 'wind':frames=[{transform:'rotate(0deg)'},{transform:'rotate(2deg)'},{transform:'rotate(-2deg)'},{transform:'rotate(0deg)'}];composite='add';break;
        case 'rise':frames=[{transform:'translateY(14px)'},{transform:'translateY(0)'}];composite='add';easing='ease-out';break;
        case 'glow':{
          const filter=style.filter==='none'?'':style.filter+' ';
          frames=[{filter:filter+'brightness(1)'},{filter:filter+'brightness(1.24)'},{filter:filter+'brightness(1)'}];break;
        }
      }
      try{return el.animate(frames,{...timing,easing,composite});}catch{return null;}
    }
    function scheduleStudioMotion(){
      if(!studioMotionFrame)studioMotionFrame=requestAnimationFrame(()=>{
        studioMotionFrame=0;
        const height=document.documentElement.clientHeight||innerHeight;
        const paused=document.hidden||document.body.classList.contains('locked')||canEditPreview()||matchMedia('(prefers-reduced-motion: reduce)').matches;
        for(const [el,state] of studioMotionStates){
          if(!el.isConnected){state.animation?.cancel();studioMotionStates.delete(el);continue;}
          if(paused)continue;
          const rect=el.getBoundingClientRect();
          if(rect.bottom < -140||rect.top > height+140){
            state.animation?.cancel();state.animation=null;
            if(state.settings.motionRepeat==='enter')state.armed=true;
            continue;
          }
          if(!state.armed||!rect.width||!rect.height||Math.min(rect.bottom,height)-Math.max(rect.top,0)<Math.min(15,rect.height*.25))continue;
          if(getComputedStyle(el).visibility==='hidden'||el.closest('[hidden],[data-atelier-section-hidden]'))continue;
          if(el.parentElement?.closest('[data-studio-motion]')?.dataset.studioMotion===state.settings.motion)continue;
          state.armed=false;state.animation=playStudioMotion(el,state.settings);
        }
      });
    }
    function registerStudioMotion(el,v){
      if(canEditPreview()||!studioEffects.includes(v.motion)||v.hidden)return;
      el.dataset.studioMotion=v.motion;
      studioMotionStates.set(el,{settings:{...v},armed:true,animation:null});
      if(!studioMotionReady){
        studioMotionReady=true;
        document.addEventListener('scroll',scheduleStudioMotion,{capture:true,passive:true});
        window.addEventListener('resize',scheduleStudioMotion,{passive:true});
        window.addEventListener('load',scheduleStudioMotion,{once:true});
        document.addEventListener('visibilitychange',scheduleStudioMotion);
        new MutationObserver(scheduleStudioMotion).observe(document.body,{attributes:true,attributeFilter:['class']});
      }
      scheduleStudioMotion();
    }
    function applyGeometry(el,v) {
      if(Number.isFinite(v.layerOrder)){
        if(getComputedStyle(el).position==='static')el.style.position='relative';
        el.style.zIndex=String(Math.max(-999,Math.min(999,Math.round(v.layerOrder))));
      }
      if(canEditPreview() && 'locked' in v) el.toggleAttribute('data-atelier-locked',v.locked===true);
      if(el.matches('img,video')){
        if(el.matches('img')&&['contain','cover','fill'].includes(v.imageFit))el.style.objectFit=v.imageFit;
        if(Number.isFinite(v.focusX)||Number.isFinite(v.focusY)){
          const x=Math.max(0,Math.min(100,Number.isFinite(v.focusX)?v.focusX:50));
          const y=Math.max(0,Math.min(100,Number.isFinite(v.focusY)?v.focusY:50));
          el.style.objectPosition=x+'% '+y+'%';
        }
        // Opt-in sizes only; no existing image/video is resized by default.
        if(Number.isFinite(v.frameWidth)){el.style.width=Math.max(12,Math.min(1200,v.frameWidth))+'px';el.style.maxWidth='none';}
        if(Number.isFinite(v.frameHeight)){el.style.height=Math.max(12,Math.min(1600,v.frameHeight))+'px';el.style.maxHeight='none';}
      }
      if(el.matches('video')){
        if(['contain','cover','fill'].includes(v.videoFit))el.style.objectFit=v.videoFit;
        if(typeof v.videoLoop==='boolean')el.loop=v.videoLoop;
        if(Number.isFinite(v.videoRate))el.defaultPlaybackRate=el.playbackRate=Math.max(.25,Math.min(2,v.videoRate));
      }
      if(v.font){
        loadInvitationFont(v.font);
        el.style.fontFamily=CANVA_FONT_MAP[v.font]||v.font;
      }
      if(v.px)el.style.fontSize=v.px+'px';
      if(/^#[a-f0-9]{6}$/i.test(v.color||'')){
        el.style.color=v.color;
        if(el.hasAttribute('data-odette-icon')) el.querySelectorAll('svg').forEach(svg=>{ svg.style.color=v.color; });
      }
      if(v.bgColor==='none')el.style.backgroundColor='transparent';
      else if(/^#[a-f0-9]{6}$/i.test(v.bgColor||''))el.style.backgroundColor=v.bgColor;
      else if('bgColor' in v && v.bgColor==='')el.style.backgroundColor='';
      if(['left','center','right'].includes(v.align))el.style.textAlign=v.align;
      if(Number.isFinite(v.letterSpacing))el.style.letterSpacing=v.letterSpacing+'px';
      if(Number.isFinite(v.lineHeight))el.style.lineHeight=(v.lineHeight/100).toFixed(2);
      if(Number.isFinite(v.radius))el.style.borderRadius=v.radius>=999?'999px':v.radius+'px';
      const isMedia = el.matches('img,video');
      const shadowMap = isMedia
        ? { none:'none', soft:'drop-shadow(0 6px 14px rgba(0,0,0,.18))', medium:'drop-shadow(0 12px 24px rgba(0,0,0,.28))', strong:'drop-shadow(0 18px 34px rgba(0,0,0,.42))' }
        : { none:'none', soft:'0 4px 12px rgba(0,0,0,.10)', medium:'0 10px 24px rgba(0,0,0,.18)', strong:'0 16px 36px rgba(0,0,0,.28)' };
      if(!isMedia && v.shadow && Object.hasOwn(shadowMap, v.shadow)) {
        if(v.shadow==='none'){el.style.boxShadow='';el.style.textShadow='';}
        else if((v.bgColor && v.bgColor!=='none') || parseFloat(getComputedStyle(el).borderRadius)>0 || (Number(v.radius)||0)>0){
          el.style.boxShadow=shadowMap[v.shadow];el.style.textShadow='';
        } else {
          el.style.textShadow='0 2px '+(v.shadow==='strong'?'14px rgba(0,0,0,.38)':v.shadow==='medium'?'9px rgba(0,0,0,.24)':'5px rgba(0,0,0,.14)');
          el.style.boxShadow='';
        }
      }
      const fParts=[];
      if(Number.isFinite(v.brightness) && v.brightness!==100) fParts.push('brightness('+v.brightness+'%)');
      if(Number.isFinite(v.contrast) && v.contrast!==100) fParts.push('contrast('+v.contrast+'%)');
      if(Number.isFinite(v.saturate) && v.saturate!==100) fParts.push('saturate('+v.saturate+'%)');
      if(Number.isFinite(v.sepia) && v.sepia>0) fParts.push('sepia('+v.sepia+'%)');
      if(isMedia && v.shadow && v.shadow!=='none' && shadowMap[v.shadow]) fParts.push(shadowMap[v.shadow]);
      if('brightness' in v || 'contrast' in v || 'saturate' in v || 'sepia' in v || (isMedia && 'shadow' in v)) {
        el.style.filter = fParts.length ? fParts.join(' ') : '';
      }
      if(Number.isFinite(v.rotation))el.style.rotate=v.rotation+'deg';
      if(Number.isFinite(v.opacity))el.style.opacity=v.opacity/100;
      if (el.hasAttribute('data-nacar-hotel-frame') && typeof v.hidden === 'boolean') {
        el.toggleAttribute('data-nacar-visual-frame-hidden', v.hidden);
      }
      if(v.hidden===true){
        if(canEditPreview())el.dataset.atelierHidden='';
        else el.style.setProperty('display','none','important');
      }
      if(v.hidden===false && canEditPreview())delete el.dataset.atelierHidden;
      if(typeof v.bold==='boolean')el.style.fontWeight=v.bold?'700':'400';
      if(typeof v.italic==='boolean')el.style.fontStyle=v.italic?'italic':'normal';
      if ((v.x !== undefined || v.y !== undefined || v.size !== undefined || Number.isFinite(v.rotation) || typeof v.flipX === 'boolean') &&
          getComputedStyle(el).display === 'inline') {
        el.style.display = 'inline-block';
      }
      if (v.x !== undefined || v.y !== undefined) el.style.translate = (Number(v.x)||0)+'px '+(Number(v.y)||0)+'px';
      if (v.size !== undefined || typeof v.flipX === 'boolean') {
        const sc = (Number(v.size) || 100) / 100;
        const dir = v.flipX ? -1 : 1;
        el.style.scale = (sc * dir) + ' ' + sc;
      }
      registerStudioMotion(el,v);
    }
    function highlightPreviewTarget(node, missing, block = 'center') {
      document.querySelector('[data-resource-highlight]')?.removeAttribute('data-resource-highlight');
      if (!node?.getClientRects().length) {
        sendPanel('atelier-view',{status:missing,ready:true});
        return;
      }
      node.setAttribute('data-resource-highlight','');
      node.scrollIntoView({block,behavior:'instant'});
    }
    function showEditorSection(cover,end){
      const overlay=$('weiOverlay');
      overlay.hidden=!cover;
      overlay.style.display=cover?'flex':'none';
      overlay.style.opacity='1';
      overlay.style.pointerEvents=cover?'auto':'none';
      $('weiVideoWrap').style.display='none';
      document.body.classList.remove('locked');
      const hero = document.querySelector('.rv-root #bgVideo');
      if (hero) {
        if (cover) hero.pause();
        else if (hero.getClientRects().length && !hero.closest('[data-atelier-hidden],[data-atelier-section-hidden]')) {
          hero.defaultMuted = hero.muted = true;
          hero.playsInline = true;
          if (hero.paused) hero.play().catch(() => {});
        }
      }
      let status=cover?'Mostrando el sobre':'Mostrando el interior';
      if(end){
        const last=document.querySelector('.sg-footer,.rv-root .footer-section,.eleganza-root footer,.nacar-root footer') || [...$('root').querySelectorAll('section')].pop() || $('root');
        last.scrollIntoView({block:'end',behavior:'instant'});
        const flower=last.querySelector('.sg-footer-wreath[data-visual-key],.sg-final-side[data-visual-key]');
        if(flower && getComputedStyle(flower).display!=='none'){flower.click();status='Cierre · ramo seleccionado';}else status='Mostrando el cierre';
      }else scrollTo({top:0,behavior:'instant'});
      sendPanel('atelier-view',{status,ready:true,cover,hasCorona:!!document.querySelector('.sg-footer-wreath')});
    }
    function sectionControl(model, group, section, index, base, custom) {
      const prefix = model === 'nacar' ? 'nacar-section.' : model + '-section.';
      const key = prefix + index;
      section.dataset.nacarResourceGroup = group;
      const hidden = Boolean(custom[key]?.hidden ?? base[key]?.hidden);
      const wrapper = section.parentElement.matches('.reveal') ? section.parentElement : section;
      const display = wrapper.style.getPropertyValue('display');
      const priority = wrapper.style.getPropertyPriority('display');
      function apply(value) {
        wrapper.toggleAttribute('data-atelier-section-hidden', value);
        if (value) wrapper.style.setProperty('display','none','important');
        else wrapper.style.setProperty('display',display,priority);
      }
      apply(hidden);
      return {key,group,hidden,apply,wrapper,area:section};
    }
    function mountInvitationCalendar(data) {
      const root = $('root');
      const legacy = [...root.querySelectorAll('a[href*="calendar.google.com/calendar/"],a[data-ele-calendar]')];
      const first = legacy[0];
      const date = /^(\d{4}-\d{2}-\d{2})(?:T|$)/.exec(String(data.fecha || '').trim())?.[1];
      const start = date && new Date(date + 'T00:00:00Z');
      const validDate = start && Number.isFinite(+start) && start.toISOString().slice(0,10) === date;
      const editable = canEditPreview();

      for (const link of legacy) {
        if (link === first && (validDate || editable)) continue;
        if (link.matches('.rv-calendar-link')) {
          link.querySelector('.rv-calendar-label')?.remove();
          link.replaceWith(...link.childNodes);
        } else link.remove();
      }
      if (!validDate && !editable) return;

      const wrapper = document.createElement('div');
      wrapper.dataset.invitationCalendar = '';
      const link = first || document.createElement('a');
      if (first) first.before(wrapper);
      else {
        const cover = root.querySelector('section:not([hidden])');
        if (cover) cover.after(wrapper);
        else (root.querySelector('main') || root).append(wrapper);
        link.className = 'invitation-calendar-button';
        const label = document.createElement('span');
        label.textContent = 'Agendar';
        link.append(label);
      }
      wrapper.append(link);
      link.removeAttribute('aria-label');
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.href = '#';
      if (!validDate) return;
      const format = day => day.replace(/-/g,'');
      const end = new Date(+start + 86400000).toISOString().slice(0,10);
      const url = new URL('https://calendar.google.com/calendar/render');
      const names = [data.nombre1,data.nombre2].filter(Boolean).join(' y ');
      const title = [data.tipo || 'Celebración',names].filter(Boolean).join(' · ');
      url.search = new URLSearchParams({
        action:'TEMPLATE',
        hl:'es',
        text:title,
        dates:format(date) + '/' + format(end),
        location:[data.lugar,data.direccion].filter(Boolean).join(', ')
      });
      link.href = url.href;
    }

    function registerVisualImage(el, key, base, custom, background = false) {
      const patch = {...base[key], ...custom[key]};
      const attr = el.matches('image') ? (el.hasAttribute('xlink:href') && !el.hasAttribute('href') ? 'xlink:href' : 'href') : 'src';
      const artwork = el.matches('[data-calendar-art]') ? el.querySelector('img') : null;
      const initial = artwork?.getAttribute('src') || (background
        ? getComputedStyle(el).backgroundImage.match(/^url\(["']?(.*?)["']?\)$/)?.[1] || ''
        : el.getAttribute(attr) || '');
      let current = initial;
      function setSource(value) {
        const url = safeUrl(value);
        if (!url) return;
        current = url;
        if (artwork) {
          artwork.removeAttribute('srcset');
          artwork.src = url;
        } else if (background) el.style.backgroundImage = 'url(' + JSON.stringify(url) + ')';
        else el.setAttribute(attr, url);
        if(el.matches('video'))el.load();
      }
      setSource(patch.src);
      applyGeometry(el,patch);
      if (!canEditPreview()) return;
      el.dataset.visualKey = key;
      visualEdits[key] = patch;
      visualNodes.set(key, {
        el, words:[], media:true, editable:false, setSource,
        getSource:() => current
      });
    }

    function connectVisual(t,d,model) {
      const base=t.media?._layout || {}, custom=d.layout || {};
      const nacar = model === 'nacar';
      const eleganza = model === 'eleganza';
      const odette = model === 'odette';
      const richText = nacar || eleganza || odette;
      if(!canEditPreview() && !(richText && editingView) && !Object.keys(base).length && !Object.keys(custom).length)return;
      const textItems = [];
      const calendar = $('root').querySelector('[data-invitation-calendar]');
      if (calendar) {
        const button = calendar.firstElementChild;
        button.dataset.calendarArt = '';
        for (const node of [...button.childNodes]) {
          if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) continue;
          const label = document.createElement('span');
          node.replaceWith(label);
          label.append(node);
        }
        registerVisualImage(button,'invitation-calendar.plate',base,custom,true);
        visualLayer(calendar,'invitation-calendar',base,custom,richText ? 'Agendar fecha' : '',textItems);
      }
      visualLayer($('weiOverlay'),'cover',base,custom,richText ? 'Sobre' : '',textItems);
      const sections = [...$('root').querySelectorAll('section')];
      const sectionControls = [];
      if (!sections.length) sections.push($('root'));
      const counts = {};
      const odetteGallery = odette ? $('root').querySelector('#odette-gallery') : null;
      const nacarGroups = ['Portada','Cuenta regresiva','Foto raspable','Ubicación','El día','Código de vestimenta','Transporte','Dónde hospedarse','Regalos','Confirmación'];
      const eleganzaGroups = ['Portada','Cuenta regresiva','Cuándo y dónde','El lugar','La celebración','Ilustración de vestimenta','Programa','Regalos','Confirmación'];
      sections.forEach((sec,index)=>{
        const name=sec.id || [...sec.classList].filter(c=>!c.startsWith('anim-')).join('-') || 'section';
        counts[name]=(counts[name]||0)+1;
        const existingKey = name+counts[name];
        const sectionKey = richText && !/^[a-zA-Z0-9_-]+$/.test(existingKey) ? model + '-section-' + (index+1) : existingKey;
        const odetteGroup = {'hero':'Portada','countdown':'Cuenta regresiva','when-where':'Ubicación','rsvp':'Confirmación','odette-gallery':'Galería'};
        const group = nacar ? (nacarGroups[index] || 'Interior') : eleganza ? (eleganzaGroups[index] || 'Interior') :
          odette ? (odetteGroup[sec.id] || (sec.matches('.odette-photo-frame') ? 'Galería' : sec.querySelector('h2')?.textContent.trim()) || 'Interior') : '';
        sec.dataset.studioAnchor=sectionKey;
        if(canEditPreview())sec.dataset.atelierSection=group || 'Sección '+(index+1);
        visualLayer(sec,sectionKey,base,custom,group,textItems);
        if (sec !== $('root')) {
          const sectionLabel = group || sec.querySelector('h1,h2,h3')?.textContent.trim() || 'Sección ' + (index+1);
          // Keep RSVP visibility keys compatible with the former optional fourth photo.
          const sectionIndex = odetteGallery && sec === odetteGallery ? 'gallery' :
            odetteGallery && odetteGallery.dataset.legacyPhoto4 !== 'true' && sec.id === 'rsvp' ? index-1 : index;
          sectionControls.push(sectionControl(model,sectionLabel,sec,sectionIndex,base,custom));
        }
      });
      if (model === 'red-vibrante') {
        const footer = $('root').querySelector('.rv-root .footer-section');
        if (footer) visualLayer(footer,'peonia-footer',base,custom);
      }
      if (richText) {
        const footer = $('root').querySelector(nacar ? '.nacar-root footer' : odette ? '.odette-root footer' : '.eleganza-root footer');
        const gifts = nacar ? $('registry-modal') : null;
        if (footer) {
          const footerGroup = nacar ? 'Despedida' : 'Cierre';
          visualLayer(footer, nacar ? 'nacar-footer' : odette ? 'odette-footer' : 'eleganza-footer', base, custom, footerGroup, textItems);
          sectionControls.push(sectionControl(model, footerGroup, footer, 'footer', base, custom));
        }
        if (gifts) visualLayer(gifts,'nacar-gifts',base,custom,'Ventana de regalos',textItems);
        if (editingView) {
          sendPanel('atelier-nacar-texts',{
            items:textItems.map(({key,group,label,text,hidden})=>({key,group,label,text,hidden})),
            sections:sectionControls.map(({key,group,hidden})=>({key,group,hidden})),
            revision:previewRevision
          });
          if (!inlineNacarEditor) mountNacarTextEditor(textItems, sectionControls, model);
          const editableText = new Map(textItems.map(item=>[item.key,item]));
          const editableSections = new Map(sectionControls.map(section=>[section.key,section]));
          window.addEventListener('message',event=>{
            const message = event.data;
            if (event.source !== parent || event.origin !== panelOrigin) return;
            if (message?.type === 'atelier-nacar-focus' && canEditPreview()) {
              const key = message.key;
              const section = key === 'gifts' ? sectionControls.find(page=>page.group === 'Regalos') : editableSections.get(key);
              if (key === 'cover' || section) {
                showEditorSection(key === 'cover',false);
                highlightPreviewTarget(section?.wrapper || $('weiOverlay'), 'Esta sección está oculta en la invitación.', 'start');
              }
              return;
            }
            if (message?.type !== 'atelier-nacar-change' ||
                message.revision !== previewRevision) return;
            const patch = message.patch;
            if (!patch || typeof patch !== 'object') return;
            const section = editableSections.get(message.key);
            if (section && typeof patch.hidden === 'boolean') section.apply(patch.hidden);
            const item = editableText.get(message.key);
            if (!item) return;
            if (typeof patch.text === 'string') item.text = patch.text.slice(0,2000);
            if (typeof patch.hidden === 'boolean') item.hidden = patch.hidden;
            item.apply(item);
            if(visualNodes.has(message.key))visualEdits[message.key]={...visualEdits[message.key],...patch};
          });
        }
      }
      const savedImages = Object.keys({...base,...custom}).some(key => key.startsWith('visual-image.'));
      if (canEditPreview() || savedImages) for (const [area, container] of [['cover', $('weiOverlay')], ['interior', $('root')]]) {
        const images = container.querySelectorAll('img,svg image,div:empty,span:empty');
        for (const el of images) {
          if (visualMedia.has(el) || el.closest('.ele-atmosphere,[data-rv-particle]')) continue;
          const background = !el.matches('img,image');
          if (background && !getComputedStyle(el).backgroundImage.startsWith('url(')) continue;
          const key = 'visual-image.' + area + '.' + resourcePath(el,container);
          if (canEditPreview() || base[key] || custom[key]) registerVisualImage(el,key,base,custom,background);
        }
      }
      // Include video backgrounds outside ordinary sections (fixed canvases and
      // root-level video layers). Preserve the existing keys of registered layers.
      for(const el of $('root').querySelectorAll('video')){
        if(visualMedia.has(el)||el.closest('.ele-atmosphere,[data-rv-particle]'))continue;
        const key='visual-video.interior.'+resourcePath(el,$('root'));
        if(canEditPreview()||base[key]||custom[key]){
          registerVisualImage(el,key,base,custom);
          visualMedia.add(el);
          if(canEditPreview())el.style.pointerEvents='auto';
        }
      }
      // Las capas libres se montan después de asignar las claves originales.
      // Include closing artwork in the same free-layer system as the other pages.
      const closingHosts=[...$('root').querySelectorAll('footer,.rv-root .footer-section')].filter(el=>!el.closest('[data-studio-anchor]'));
      closingHosts.forEach((el,i)=>{
        el.dataset.studioAnchor=i===0?'studio-footer':'studio-footer-'+i;
        if(canEditPreview())el.dataset.atelierSection='Cierre';
      });
      const freeHosts=[...new Set([...sections,...closingHosts,$('weiOverlay')])];
      // Section metadata uses the existing section keys; newly inserted pages
      // have their own namespace, so original layer keys never change.
      const pageMeta=new Map();
      const originalPages=sectionControls.map((control,index)=>{
        const {area,wrapper,key,group}=control;
        const page={area,wrapper,key,label:group,index,control,added:false,patch:{...base[key],...custom[key]},
          minHeight:wrapper.style.minHeight,background:wrapper.style.backgroundColor};
        pageMeta.set(area,page);return page;
      });
      function applyPage(page,patch){
        Object.assign(page.patch,patch);
        const p=page.patch,area=page.area,wrapper=page.wrapper;
        if('pageTitle' in patch&&canEditPreview())area.dataset.atelierSection=String(p.pageTitle||page.label);
        if('pageHeight' in patch)wrapper.style.minHeight=Number(p.pageHeight)>0?Math.max(180,Math.min(1800,p.pageHeight))+'px':page.minHeight;
        if('pageBg' in patch)wrapper.style.backgroundColor=/^#[a-f0-9]{6}$/i.test(p.pageBg||'')?p.pageBg:page.background;
        if(page.added){
          wrapper.hidden=Boolean(p.hidden||p.removed);
          wrapper.toggleAttribute('data-atelier-section-hidden',Boolean(p.hidden||p.removed));
        }else if('hidden' in patch)page.control.apply(Boolean(p.hidden));
      }
      for(const page of originalPages){
        const appearance={};
        for(const key of ['pageTitle','pageHeight','pageBg'])if(Object.hasOwn(page.patch,key))appearance[key]=page.patch[key];
        applyPage(page,appearance);
      }
      let pageBand;
      function ensurePageBand(){
        if(pageBand)return pageBand;
        const root=$('root'),modelRoot=sections.find(s=>s!==root)?.closest('.odette-root,.nacar-root,.eleganza-root,.rv-root,.sg-root')||root;
        pageBand=document.createElement('div');
        pageBand.dataset.studioPageBand='';
        pageBand.style.cssText='width:100%;max-width:540px;margin:0 auto;position:relative;';
        // Append after all original content, preserving resource paths.
        modelRoot.append(pageBand);
        return pageBand;
      }
      function mountPage(key,patch){
        if(!/^studioSection\.[a-f0-9]{32}$/.test(key)||patch.removed)return null;
        const area=document.createElement('section');
        area.dataset.studioPage='';
        area.dataset.studioAnchor='studio-page-'+key.split('.')[1];
        area.dataset.atelierSection=String(patch.pageTitle||'Nueva sección');
        area.style.cssText='position:relative;isolation:isolate;box-sizing:border-box;width:100%;min-height:500px;overflow:hidden;margin:0;padding:0;background:var(--bg,#fff9ef);color:var(--ink,#4b3030);';
        ensurePageBand().append(area);
        const page={area,wrapper:area,key,label:'Nueva sección',added:true,index:pageMeta.size,patch:{},
          minHeight:'500px',background:'var(--bg,#fff9ef)'};
        pageMeta.set(area,page);freeHosts.push(area);
        applyPage(page,patch);return page;
      }
      for(const key of new Set([...Object.keys(base),...Object.keys(custom)])){
        if(key.startsWith('studioSection.'))mountPage(key,{...base[key],...custom[key]});
      }
      function pageSiblings(page){
        if(!page)return [];
        const candidates=[...pageMeta.values()].filter(p=>!p.patch.removed&&p.added===page.added&&p.wrapper.parentElement===page.wrapper.parentElement);
        // Do not reorder shared wrappers, nested pages, footer or the root.
        return candidates.filter(p=>p.added||(
          p.area.matches('section')&&p.area!==$('root')&&
          !['absolute','fixed'].includes(getComputedStyle(p.wrapper).position)&&
          !p.area.matches('.rv-atmosphere,.ele-atmosphere,[data-rv-particle]')&&
          (p.wrapper===p.area||p.wrapper.querySelectorAll('section').length===1)&&
          !candidates.some(q=>q!==p&&(q.wrapper===p.wrapper||p.wrapper.contains(q.wrapper)||q.wrapper.contains(p.wrapper)))
        ));
      }
      const byDocument=(a,b)=>a.wrapper===b.wrapper?0:((a.wrapper.compareDocumentPosition(b.wrapper)&Node.DOCUMENT_POSITION_FOLLOWING)?-1:1);
      function orderPageGroup(group){
        if(group.length<2||!group.some(p=>Number.isFinite(p.patch.pageOrder)))return;
        const current=[...group].sort(byDocument);
        const desired=[...group].sort((a,b)=>(a.patch.pageOrder??a.index)-(b.patch.pageOrder??b.index)||a.index-b.index);
        if(current.every((p,i)=>p===desired[i]))return;
        const markers=current.map(p=>{
          const marker=document.createComment('studio-page-slot');
          p.wrapper.before(marker);return marker;
        });
        current.forEach(p=>p.wrapper.remove());
        markers.forEach((marker,i)=>marker.replaceWith(desired[i].wrapper));
      }
      function applyPageOrders(){
        const handled=new Set();
        for(const page of pageMeta.values()){
          if(handled.has(page))continue;
          const group=pageSiblings(page);
          group.forEach(p=>handled.add(p));
          orderPageGroup(group);
        }
      }
      // The normal resource inventory is registered against the original DOM
      // before optional page reordering. This keeps saved resource paths stable.
      if([...pageMeta.values()].some(p=>Number.isFinite(p.patch.pageOrder)))requestAnimationFrame(applyPageOrders);
      function pageList(){
        return [$('weiOverlay'),...freeHosts.filter(area=>area!==$('weiOverlay')&&!pageMeta.get(area)?.patch.removed).sort((a,b)=>a===b?0:(a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1))].map(area=>{
          const p=pageMeta.get(area);
          return {area,label:area===$('weiOverlay')?'Sobre':String(p?.patch.pageTitle||area.dataset.atelierSection||p?.label||'Interior'),
            editable:!!p,added:!!p?.added,hidden:!!p?.wrapper.hasAttribute('data-atelier-section-hidden'),
            height:p?.patch.pageHeight||0,bg:p?.patch.pageBg||'',canMove:pageSiblings(p).includes(p)&&pageSiblings(p).length>1};
        });
      }
      const hostFor=el=>el?.closest('#weiOverlay')||el?.closest('[data-studio-anchor]')||sections[0];
      function mountFree(key,p){
        const area=freeHosts.find(s=>s.dataset.studioAnchor===p.anchor);
        if(!area||p.removed||!['text','photo','video'].includes(p.freeType))return;
        const media=p.freeType!=='text',src=media?safeUrl(p.src):'';
        if(media&&!src)return;
        if(getComputedStyle(area).position==='static')area.style.position='relative';
        const el=document.createElement(media?(p.freeType==='video'?'video':'img'):'div');
        el.dataset.studioFree=key;
        const percent=(value,fallback)=>Number.isFinite(value)?Math.max(0,Math.min(100,value)):fallback;
        el.style.cssText='position:absolute;display:block;inset:auto;box-sizing:border-box;margin:0;padding:0;transform:translate(-50%,-50%);transform-origin:center;max-width:none;max-height:none;height:auto;min-height:0;object-fit:contain;overflow-wrap:anywhere;white-space:pre-wrap;line-height:1.2;pointer-events:none;';
        el.style.left=percent(p.leftPct,50)+'%';el.style.top=percent(p.topPct,50)+'%';
        el.style.width=Math.max(2,percent(p.widthPct,media?48:72))+'%';
        if(media){
          if(p.freeType==='video'){
            el.muted=true;el.playsInline=true;el.preload=canEditPreview()?'metadata':'none';
            el.loop=true;
            el.style.aspectRatio=Number.isFinite(p.ratio)&&p.ratio>0?String(p.ratio):'auto 16 / 9';
          }else{el.alt='';el.decoding='async';if(!canEditPreview())el.loading='lazy';}
          el.src=src;
          el.addEventListener('loadedmetadata',redrawFree);
          el.addEventListener('load',redrawFree);
        }else el.append(document.createTextNode(studioText(p.text??'Texto nuevo')));
        function redrawFree(){if(canEditPreview())window.dispatchEvent(new Event('studio-repaint'));}
        area.append(el);
        applyGeometry(el,p);
        if(p.freeType==='video'&&!canEditPreview())watchDecorativeVideo(el);
        if(canEditPreview()){
          el.style.pointerEvents='auto';el.dataset.visualKey=key;
          visualEdits[key]={...p};
          visualNodes.set(key,{el,media,editable:!media,words:media?[]:[el.firstChild],original:p.text||''});
        }
        return el;
      }
      $('weiOverlay').dataset.studioAnchor='cover';
      for(const key of new Set([...Object.keys(base),...Object.keys(custom)])){
        if(key.startsWith('studioFree.'))mountFree(key,{...base[key],...custom[key]});
      }
      if (!canEditPreview()) return sectionControls;
      const root=document.documentElement;
      root.classList.add('visual-editor');
      const selection=new Set();
      let activateLayer;
      if (trustedPanelOrigin(panelOrigin)) {
        activateLayer=atelierLayers(visualNodes,pickVisualNode,commit,showEditorSection,visualEdits,CANVA_FONT_MAP,panelOrigin,context,supportsGestures?replaceMedia:null,choose,selection,redraw,studioCommands,integratedInspector);
      }
      document.addEventListener('keydown', e=>{
        if (e.target.closest?.('[data-atelier-layers]') && e.composedPath()[0]?.matches?.('input,textarea,select'))return;
        if ((!e.ctrlKey && !e.metaKey) || e.altKey || e.isComposing || e.defaultPrevented ||
            e.target.closest?.('input,textarea,select,[contenteditable]')) return;
        const key = e.key.toLowerCase();
        if(key==='a'){e.preventDefault();selectSectionLayers();return;}
        if(key==='s'){e.preventDefault();sendPanel('atelier-save-local');return;}
        if(key==='x'&&canCutLayers()){e.preventDefault();cutLayers();return;}
        if(key==='g'&&selection.size>1&&e.shiftKey===sameGroup()){
          e.preventDefault();groupAction();return;
        }
        if(key==='c'&&selection.size&&studioCommands('canCopy')&&!window.getSelection()?.toString()){
          e.preventDefault();copyLayers();return;
        }
        if(key==='v'&&readCopiedLayers().length){
          e.preventDefault();pasteLayers(currentArea());return;
        }
        if(key==='d'&&selection.size&&studioCommands('canCopy')){e.preventDefault();duplicate();return;}
        if (key !== 'z' && key !== 'y') return;
        e.preventDefault();
        sendPanel('atelier-history',{direction:key==='y' || e.shiftKey ? 1 : -1,revision:previewRevision});
      });

      const keyOf=el=>el.dataset.visualKey;
      const locked=el=>visualEdits[keyOf(el)]?.locked===true;
      const overlay=document.createElement('div');
      overlay.dataset.atelierLayers='';
      overlay.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:2147483647';
      document.body.append(overlay);
      const ui=overlay.attachShadow({mode:'open'});
      ui.innerHTML=`<style>
        button{border:0;background:white;color:#48192a;cursor:pointer;font:600 14px system-ui;pointer-events:auto}
        .corner{position:absolute;padding:0;width:23px;height:23px;border-radius:50%;border:1px solid #8a294a;box-shadow:0 1px 4px #0003;transform:translate(-50%,-50%);touch-action:none}
        @media(pointer:coarse){
          .corner{width:34px;height:34px}
          .rotate{width:38px;height:38px}
        }
        .corner:hover{background:#631732;color:white}
        [hidden]{display:none!important}
        .rotate{position:absolute;width:29px;height:29px;border:1px solid #8a294a;border-radius:50%;box-shadow:0 1px 5px #0003;transform:translate(-50%,-50%);touch-action:none;cursor:grab;font-size:20px;padding:0}
        .rotate:hover{background:#631732;color:white}
        .selection-box{position:absolute;border:1px solid #a62b63;pointer-events:none}
        .move-handle{position:absolute;border:1px solid #8a294a;border-radius:9px;padding:6px 11px;box-shadow:0 1px 5px #0003;transform:translate(-50%,-50%);touch-action:none;cursor:move;font-size:12px;white-space:nowrap}
        .move-handle:hover{background:#631732;color:#fff}
        #menu{position:absolute;width:204px;max-height:70vh;overflow:auto;pointer-events:auto;background:white;box-shadow:0 5px 25px #24101740;border-radius:13px;padding:6px}
        #menu button{display:block;text-align:left;padding:10px;border-radius:8px;width:100%}
        #menu button:hover,#menu button:focus{background:#f7ece6}
        #menu button:disabled{opacity:.5}
      </style><div id="menu" hidden></div><input hidden type="file">`;
      const menu=ui.querySelector('#menu'), file=ui.querySelector('input');
      const marquee=document.createElement('div');
      marquee.hidden=true;
      marquee.style.cssText='position:absolute;inset:0;z-index:1;pointer-events:auto;touch-action:none;cursor:crosshair';
      const marqueeBox=document.createElement('div');
      marqueeBox.style.cssText='position:absolute;box-sizing:border-box;border:1px dashed #7b2148;background:#92295032;pointer-events:none';
      const cancelMarquee=document.createElement('button');
      cancelMarquee.textContent='Cancelar selección';
      cancelMarquee.style.cssText='position:absolute;top:9px;left:9px;padding:8px;border:1px solid #b95a79;border-radius:9px';
      const marqueeHint=document.createElement('small');
      marqueeHint.textContent='Arrastra para encerrar las capas';
      marqueeHint.style.cssText='position:absolute;bottom:12px;left:10px;padding:8px;background:#fff8f2;color:#591831;border-radius:8px;font:13px system-ui;pointer-events:none';
      marquee.append(marqueeBox,cancelMarquee,marqueeHint);
      ui.append(marquee);
      let marqueeStart=null;
      function stopMarquee(){
        marqueeStart=null;
        marquee.hidden=true;
        redraw();
      }
      cancelMarquee.onclick=stopMarquee;
      function startMarquee(){
        menu.hidden=true;
        marqueeBox.hidden=true;
        marquee.hidden=false;
        cancelMarquee.focus({preventScroll:true});
        redraw();
      }
      function getMarqueeBounds(event){
        const x=Math.max(0,Math.min(innerWidth,event.clientX)),y=Math.max(0,Math.min(innerHeight,event.clientY));
        return {left:Math.min(marqueeStart.x,x),top:Math.min(marqueeStart.y,y),
          right:Math.max(marqueeStart.x,x),bottom:Math.max(marqueeStart.y,y)};
      }
      marquee.onpointerdown=event=>{
        if(event.target!==marquee||event.button!==0)return;
        event.preventDefault();
        marquee.setPointerCapture(event.pointerId);
        marqueeStart={x:event.clientX,y:event.clientY,id:event.pointerId};
      };
      marquee.onpointermove=event=>{
        if(marqueeStart?.id!==event.pointerId)return;
        const box=getMarqueeBounds(event);
        marqueeBox.hidden=false;
        Object.assign(marqueeBox.style,{left:box.left+'px',top:box.top+'px',width:(box.right-box.left)+'px',height:(box.bottom-box.top)+'px'});
      };
      marquee.onpointercancel=stopMarquee;
      marquee.onpointerup=event=>{
        if(marqueeStart?.id!==event.pointerId)return;
        const box=getMarqueeBounds(event);
        if(box.right-box.left<6||box.bottom-box.top<6){marqueeBox.hidden=true;marqueeStart=null;return;}
        const cover=$('weiOverlay');
        const showingCover=cover.getClientRects().length&&Number(getComputedStyle(cover).opacity)>0;
        const matches=[];
        for(const {el} of visualNodes.values()){
          if(Boolean(cover.contains(el))!==Boolean(showingCover)||
            el.closest('[hidden],[data-atelier-hidden],[data-atelier-section-hidden]')||
            locked(el)||!el.getClientRects().length||getComputedStyle(el).visibility==='hidden')continue;
          const bounds=el.getBoundingClientRect();
          if(bounds.width>0&&bounds.height>0&&bounds.left>=box.left&&bounds.right<=box.right&&
            bounds.top>=box.top&&bounds.bottom<=box.bottom)matches.push(el);
        }
        resetSelection();
        marquee.hidden=true;
        marqueeStart=null;
        // Prefer the inner layer when both a wrapper and its content are enclosed.
        const distinct=matches.filter(el=>!matches.some(other=>other!==el&&el.contains(other)));
        for(const el of distinct)if(!selection.has(el))choose(el,true);
        if(visualSelected)pickVisualNode(visualSelected.el,false,true);
        else studioCommands('clear');
        redraw();
      };
      marquee.onkeydown=event=>{
        if(event.key==='Escape'){event.preventDefault();event.stopPropagation();stopMarquee();}
      };
      let drag=null,suppressPickedClick=false,paintId=0;
      const corners=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([sx,sy],i)=>{
        const b=document.createElement('button');
        b.hidden=true;b.className='corner';b.textContent=sx===sy?'⤡':'⤢';
        b.style.cursor=sx===sy?'nwse-resize':'nesw-resize';
        b.setAttribute('aria-label','Cambiar tamaño '+['arriba izquierda','arriba derecha','abajo izquierda','abajo derecha'][i]);
        b.oncontextmenu=e=>context(e,visualSelected.el);
        b.onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();b.setPointerCapture(e.pointerId);begin(e,visualSelected.el,[sx,sy]);};
        ui.append(b);return {b,sx,sy};
      });
      const rotateHandle=document.createElement('button');
      rotateHandle.hidden=true;rotateHandle.className='rotate';rotateHandle.textContent='↻';
      rotateHandle.title='Girar selección · Shift: pasos de 15°';rotateHandle.setAttribute('aria-label',rotateHandle.title);
      rotateHandle.onpointerdown=e=>{
        if(e.button!==0||!visualSelected)return;
        e.preventDefault();rotateHandle.setPointerCapture(e.pointerId);
        begin(e,visualSelected.el,null,true);
      };
      const selectionBox=document.createElement('div');
      selectionBox.hidden=true;selectionBox.className='selection-box';
      const moveHandle=document.createElement('button');
      moveHandle.hidden=true;moveHandle.className='move-handle';moveHandle.textContent='↔ Mover capa';
      moveHandle.setAttribute('aria-label','Arrastrar capa seleccionada');
      moveHandle.onpointerdown=e=>{
        if(e.button!==0||!visualSelected)return;
        e.preventDefault();moveHandle.setPointerCapture(e.pointerId);
        begin(e,visualSelected.el);
      };
      ui.prepend(selectionBox);ui.append(rotateHandle,moveHandle);
      function bounds(){
        const boxes=[...selection].filter(el=>!locked(el)&&el.getClientRects().length).map(el=>el.getBoundingClientRect());
        if(!boxes.length)return null;
        return {l:Math.min(...boxes.map(r=>r.left)),r:Math.max(...boxes.map(r=>r.right)),t:Math.min(...boxes.map(r=>r.top)),b:Math.max(...boxes.map(r=>r.bottom))};
      }
      function paint(){
        paintId=0;const box=bounds();
        const listOpen=!marquee.hidden||!!document.querySelector('[data-atelier-layers][data-list-open]');
        selectionBox.hidden=listOpen||!box;
        moveHandle.hidden=listOpen||!box||box.b<0||box.t>innerHeight||box.r<0||box.l>innerWidth;
        if(!moveHandle.hidden){
          moveHandle.style.left=Math.max(52,Math.min(innerWidth-52,(box.l+box.r)/2))+'px';
          const visibleTop=Math.max(0,box.t),visibleBottom=Math.min(innerHeight,box.b);
          moveHandle.style.top=Math.max(20,Math.min(innerHeight-20,visibleTop+Math.min(44,(visibleBottom-visibleTop)/2)))+'px';
        }
        if(!selectionBox.hidden)Object.assign(selectionBox.style,{left:box.l+'px',top:box.t+'px',width:(box.r-box.l)+'px',height:(box.b-box.t)+'px'});
        rotateHandle.hidden=listOpen||!box||box.b<0||box.t>innerHeight||box.r<0||box.l>innerWidth;
        if(!rotateHandle.hidden){
          rotateHandle.style.left=Math.max(16,Math.min(innerWidth-16,(box.l+box.r)/2))+'px';
          rotateHandle.style.top=Math.max(16,Math.min(innerHeight-16,box.t>=38?box.t-27:box.b+26))+'px';
        }
        for(const {b,sx,sy} of corners){
          const x=box&&(sx<0?box.l:box.r),y=box&&(sy<0?box.t:box.b);
          b.hidden=listOpen||!box||y<0||y>innerHeight||x< -15||x>innerWidth+15;
          if(!b.hidden){b.style.left=Math.max(12,Math.min(innerWidth-12,x))+'px';b.style.top=Math.max(12,Math.min(innerHeight-12,y))+'px';}
        }
      }
      function redraw(){if(!paintId)paintId=requestAnimationFrame(paint);}
      window.addEventListener('scroll',()=>{menu.hidden=true;redraw();},true);
      window.addEventListener('resize',redraw);
      window.addEventListener('studio-repaint',redraw);
      const sizeObserver=new ResizeObserver(redraw);
      function resetSelection(){
        for(const el of selection)el.removeAttribute('data-picked');
        selection.clear();sizeObserver.disconnect();visualSelected=null;redraw();
      }
      function choose(el,multi=false){
        if(!el||!visualNodes.has(keyOf(el)))return;
        if(!multi)resetSelection();
        else if(selection.has(el)){
          for(const member of [...selection]){
            if(member!==el&&(!groupId(el)||groupId(member)!==groupId(el)))continue;
            selection.delete(member);sizeObserver.unobserve(member);member.removeAttribute('data-picked');
          }
          el=[...selection].pop();
          if(!el){visualSelected=null;redraw();sendPanel('atelier-clear',{});activateLayer?.(null);return;}
        }
        for(const other of selection)if(el!==other&&(el.contains(other)||other.contains(el))){
          selection.delete(other);other.removeAttribute('data-picked');sizeObserver.unobserve(other);
        }
        for(const {el:member} of visualNodes.values()){
          if(member!==el&&(!groupId(el)||groupId(member)!==groupId(el)))continue;
          selection.add(member);sizeObserver.observe(member);member.dataset.picked='';
        }
        visualSelected=visualNodes.get(keyOf(el));redraw();
      }
      function batch(changes){
        if(!changes.length)return;
        for(const {key,patch} of changes){
          visualEdits[key]={...visualEdits[key],...patch};
          applyGeometry(visualNodes.get(key).el,visualEdits[key]);
        }
        if(supportsGestures)sendPanel('atelier-gesture',{changes,revision:previewRevision});
        else for(const change of changes)sendPanel('atelier-edit',change);
        redraw();
      }
      const guides=['x','y'].map(axis=>{
        const line=document.createElement('div');
        line.hidden=true;line.style.cssText='position:absolute;background:#a62b63;pointer-events:none;box-shadow:0 0 0 1px #ffffff70;'+(axis==='x'?'top:0;bottom:0;width:1px':'left:0;right:0;height:1px');
        ui.append(line);return line;
      });
      function snapTargets(node){
        const area=hostFor(node),box=area.getBoundingClientRect();
        const xs=[(box.left+box.right)/2,box.left,box.right],ys=[(box.top+box.bottom)/2,box.top,box.bottom];
        for(const {el} of visualNodes.values()){
          if(selection.has(el)||hostFor(el)!==area||el.hasAttribute('data-atelier-hidden')||el.contains(node)||node.contains(el))continue;
          const r=el.getBoundingClientRect();
          if(!r.width||!r.height||r.bottom<0||r.top>innerHeight)continue;
          xs.push(r.left,r.right,(r.left+r.right)/2);ys.push(r.top,r.bottom,(r.top+r.bottom)/2);
        }
        return [xs,ys];
      }
      function snapAxis(index,delta,from,to,targets){
        let best=5,adjust=0,guide;
        for(const point of [(from+to)/2,from,to])for(const target of targets){
          const diff=target-point-delta;
          if(Math.abs(diff)<best){best=Math.abs(diff);adjust=diff;guide=target;}
        }
        guides[index].hidden=guide===undefined;
        if(guide!==undefined)guides[index].style[index?'top':'left']=guide+'px';
        return delta+adjust;
      }
      const uid=()=>Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16).padStart(8,'0')).join('');
      const pendingMedia=new Map();
      function currentArea(){
        if($('weiOverlay').getClientRects().length&&getComputedStyle($('weiOverlay')).visibility!=='hidden'&&Number(getComputedStyle($('weiOverlay')).opacity)>0)return $('weiOverlay');
        const size=s=>{const r=s.getBoundingClientRect();return Math.max(0,Math.min(innerHeight,r.bottom)-Math.max(0,r.top));};
        const eligible=freeHosts.filter(area=>area!==$('weiOverlay')&&area.isConnected&&area.getClientRects().length&&
          !area.closest('[hidden],[data-atelier-section-hidden]')&&!area.matches('.rv-atmosphere,.ele-atmosphere,[data-rv-particle]')&&
          !['fixed','absolute'].includes(getComputedStyle(area).position));
        return eligible.reduce((a,b)=>!a||size(b)>size(a)?b:a,null)||$('root');
      }
      function addFree(key,patch){
        const el=mountFree(key,patch);
        if(!el)return;
        batch([{key,patch}]);pickVisualNode(el);
      }
      function createFree(type){
        const area=currentArea(),box=area.getBoundingClientRect();
        const cy=(Math.max(0,box.top)+Math.min(innerHeight,box.bottom))/2;
        const key='studioFree.'+uid();
        const patch={anchor:area.dataset.studioAnchor,freeType:type,leftPct:50,topPct:100*(cy-box.top)/Math.max(1,box.height),layerOrder:30};
        if(type==='text'){
          addFree(key,{...patch,text:'Texto nuevo',px:24,color:'#591831',align:'center',font:'Cormorant Garamond'});
        }else{
          const video=type==='video';
          file.accept=video?'video/mp4,video/webm':'image/jpeg,image/png,image/webp,image/gif';
          file.value='';file.onchange=()=>{
            if(!file.files[0])return;
            pendingMedia.set(key,patch);
            sendPanel('atelier-upload',{key,video,file:file.files[0],revision:previewRevision});
          };
          file.click();
        }
      }
      function groupId(el){return visualEdits[keyOf(el)]?.studioGroup;}
      function sameGroup(){
        if(selection.size<2)return false;
        const id=groupId([...selection][0]);
        return !!id&&[...selection].every(el=>groupId(el)===id);
      }
      function groupAction(){
        if(selection.size<2)return;
        const studioGroup=sameGroup()?'':uid();
        batch([...selection].map(el=>({key:keyOf(el),patch:{studioGroup}})));
        pickVisualNode(visualSelected.el,false,true);
      }
      let copiedLayers=[];
      const layerClipboardKey='nys-studio-copied-layers-v1';
      function snapshotLayer(el){
        const item=visualNodes.get(keyOf(el)),previous=visualEdits[keyOf(el)]||{};
        if(!item||locked(el)||el.hasAttribute('data-atelier-hidden'))return null;
        const area=hostFor(el),box=area.getBoundingClientRect(),r=el.getBoundingClientRect();
        const style=getComputedStyle(el);
        const scale=Math.abs(parseFloat(el.style.scale)||1);
        const designWidth=Math.max(1,area.clientWidth);
        const measuredWidth=el.offsetWidth?el.offsetWidth*scale/designWidth*box.width:r.width;
        const measuredHeight=el.offsetHeight?el.offsetHeight*scale/designWidth*box.width:r.height;
        const freeType=item.media?(el.matches('video')?'video':'photo'):'text';
        const text=previous.text??(item.editable?item.words.map(node=>node.textContent).join('').trim():(el.innerText||el.textContent||'').trim());
        if(!item.media&&!item.editable&&!item.words.length)return null;
        const src=item.media?safeUrl(item.getSource?.()||el.currentSrc||el.src||el.querySelector('source')?.src):'';
        if((item.media&&!src)||(!item.media&&!text)||!box.width||!box.height||!r.width||!r.height)return null;
        const patch={...previous,anchor:area.dataset.studioAnchor,freeType,studioGroup:'',locked:false,hidden:false,removed:false,
          leftPct:100*(r.left+r.width/2-box.left)/box.width,topPct:100*(r.top+r.height/2-box.top)/box.height,
          widthPct:Math.min(100,100*measuredWidth/box.width),x:0,y:0,size:100,layerOrder:Math.max(30,(parseInt(style.zIndex)||0)+1)};
        // The geometry already includes the source element's scale.
        if(Number.isFinite(previous.frameWidth))patch.frameWidth=Math.max(12,Math.min(1200,Math.round(previous.frameWidth*scale)));
        if(Number.isFinite(previous.frameHeight))patch.frameHeight=Math.max(12,Math.min(1600,Math.round(previous.frameHeight*scale)));
        if(item.media){patch.src=src;patch.ratio=measuredWidth/measuredHeight;}
        else{
          const rgb=style.color.match(/\d+/g)||[];
          Object.assign(patch,{text,px:Math.round((parseFloat(style.fontSize)||18)*scale),font:style.fontFamily.split(',')[0].replace(/["']/g,''),
            color:'#'+rgb.slice(0,3).map(n=>Number(n).toString(16).padStart(2,'0')).join(''),bold:parseInt(style.fontWeight)>=600,italic:style.fontStyle==='italic',align:style.textAlign});
        }
        return {area,patch,rect:r};
      }
      function insertLayerCopies(patches,grouped){
        const changes=[],added=[];
        const group=grouped&&patches.length>1?uid():'';
        for(const source of patches){
          const key='studioFree.'+uid();
          const patch={...source,studioGroup:group};
          const copy=mountFree(key,patch);
          if(copy){changes.push({key,patch});added.push(copy);}
        }
        if(!added.length)return 0;
        if(added.length===1)changes[0].patch.studioGroup='';
        batch(changes);pickVisualNode(added[0]);
        return added.length;
      }
      function duplicate(){
        const snapshots=[...selection].map(snapshotLayer).filter(Boolean);
        const patches=snapshots.map(({area,patch})=>({...patch,leftPct:patch.leftPct+1200/Math.max(1,area.clientWidth),topPct:patch.topPct+1200/Math.max(1,area.clientHeight)}));
        insertLayerCopies(patches,patches.length>1&&snapshots.every(item=>item.area===snapshots[0].area));
      }
      function copyLayers(){
        const snapshots=[...selection].map(snapshotLayer).filter(Boolean);
        if(!snapshots.length){announceStudio('Selecciona un texto, una imagen o un video desbloqueado.');return;}
        if(snapshots.some(item=>item.area!==snapshots[0].area)){
          announceStudio('Para copiar juntas varias capas, elígelas dentro de la misma sección.');
          return;
        }
        if(snapshots.length>30){announceStudio('Selecciona hasta 30 capas por copia.');return;}
        const minX=Math.min(...snapshots.map(({rect})=>rect.left)),maxX=Math.max(...snapshots.map(({rect})=>rect.right));
        const minY=Math.min(...snapshots.map(({rect})=>rect.top)),maxY=Math.max(...snapshots.map(({rect})=>rect.bottom));
        const centerX=(minX+maxX)/2,centerY=(minY+maxY)/2;
        const layout=snapshots[0].area.getBoundingClientRect();
        copiedLayers=snapshots.map(({patch,rect})=>({
          patch, dx:(rect.left+rect.width/2-centerX)/layout.width,
          dy:(rect.top+rect.height/2-centerY)/layout.width
        }));
        try{sessionStorage.setItem(layerClipboardKey,JSON.stringify(copiedLayers));}catch(_){}
        const count=copiedLayers.length;
        announceStudio(count===1?'Capa copiada. Elige una sección para pegarla.':count+' capas copiadas. Elige una sección para pegarlas.');
        return true;
      }
      function readCopiedLayers(){
        if(copiedLayers.length)return copiedLayers;
        try{
          const items=JSON.parse(sessionStorage.getItem(layerClipboardKey)||'[]');
          return Array.isArray(items)?items.slice(0,30).filter(item=>item&&item.patch&&Number.isFinite(item.dx)&&Number.isFinite(item.dy)):[];
        }catch(_){return [];}
      }
      function pasteLayers(area){
        const items=readCopiedLayers();
        if(!items.length){announceStudio('Copia una o más capas primero.');return false;}
        if(!area?.isConnected||!area.dataset.studioAnchor||area.closest('[hidden],[data-atelier-section-hidden]')){
          announceStudio('Elige una sección visible para pegar las capas.');return false;
        }
        const frame=area.getBoundingClientRect();
        if(!frame.width||!frame.height)return false;
        const visibleTop=Math.max(frame.top,0),visibleBottom=Math.min(frame.bottom,innerHeight);
        const y=visibleBottom>visibleTop?(visibleTop+visibleBottom)/2-frame.top:frame.height/2;
        let offsets=items.map(item=>item.dy*frame.width);
        const span=Math.max(...offsets)-Math.min(...offsets);
        if(span>frame.height*.72)offsets=offsets.map(offset=>offset*frame.height*.72/span);
        const centerY=Math.max(frame.height*.12-Math.min(...offsets),Math.min(frame.height*.88-Math.max(...offsets),y));
        const patches=items.map(({patch,dx},index)=>({...patch,anchor:area.dataset.studioAnchor,
          leftPct:Math.max(4,Math.min(96,50+dx*100)),topPct:100*(centerY+offsets[index])/frame.height}));
        const count=insertLayerCopies(patches,true);
        if(count)announceStudio(count===1?'Capa pegada.':count+' capas pegadas.');
        return Boolean(count);
      }
      function canCutLayers(){
        return selection.size>0&&[...selection].every(el=>el.dataset.studioFree&&!locked(el)&&!el.hasAttribute('data-atelier-hidden'));
      }
      function cutLayers(){if(canCutLayers()&&copyLayers())removeFree();}
      function selectSectionLayers(){
        const area=visualSelected?hostFor(visualSelected.el):currentArea();
        const candidates=[...visualNodes.values()].map(item=>item.el).filter(el=>
          hostFor(el)===area&&!locked(el)&&el.getClientRects().length&&
          !el.closest('[hidden],[data-atelier-hidden],[data-atelier-section-hidden]')&&getComputedStyle(el).visibility!=='hidden');
        resetSelection();
        for(const el of candidates){
          if(candidates.some(other=>other!==el&&el.contains(other)))continue;
          selection.add(el);sizeObserver.observe(el);el.dataset.picked='';
        }
        const last=[...selection].pop();
        if(last){visualSelected=visualNodes.get(keyOf(last));pickVisualNode(last,false,true);}
        else studioCommands('clear');
        redraw();
      }
      document.addEventListener('keydown',event=>{
        const target=event.composedPath()[0];
        if(event.key!=='Delete'||event.defaultPrevented||event.isComposing||
          target?.closest?.('input,textarea,select,[contenteditable],dialog')||!canCutLayers())return;
        event.preventDefault();removeFree();
      });
      function removeFree(){
        if(!selection.size||![...selection].every(el=>el.dataset.studioFree&&!locked(el)))return;
        const targets=[...selection];
        batch(targets.map(el=>({key:keyOf(el),patch:{removed:true}})));
        resetSelection();
        for(const el of targets){visualNodes.delete(keyOf(el));el.remove();}
        activateLayer?.(null);sendPanel('atelier-clear',{});
      }
      function alignSelection(action){
        const items=[...selection].filter(el=>!locked(el)&&el.getClientRects().length)
          .map(el=>({el,r:el.getBoundingClientRect(),unit:parseFloat(getComputedStyle(el.closest('.odette-uniform-layout')||el).getPropertyValue('--odette-preview-scale'))||1}));
        if(items.length<2||!items.every(i=>hostFor(i.el)===hostFor(items[0].el)))return;
        const l=Math.min(...items.map(i=>i.r.left)),r=Math.max(...items.map(i=>i.r.right));
        const t=Math.min(...items.map(i=>i.r.top)),b=Math.max(...items.map(i=>i.r.bottom));
        const deltas=new Map();
        if(action==='distribute-x'||action==='distribute-y'){
          if(items.length<3)return;
          const horizontal=action==='distribute-x',start=horizontal?'left':'top',end=horizontal?'right':'bottom',length=horizontal?'width':'height';
          const sorted=[...items].sort((a,b)=>a.r[start]-b.r[start]);
          const gap=(sorted.at(-1).r[end]-sorted[0].r[start]-sorted.reduce((sum,i)=>sum+i.r[length],0))/(sorted.length-1);
          let pos=sorted[0].r[start];
          for(const i of sorted){deltas.set(i.el,horizontal?[pos-i.r.left,0]:[0,pos-i.r.top]);pos+=i.r[length]+gap;}
        }else for(const i of items){
          const box=i.r,dx=action==='left'?l-box.left:action==='right'?r-box.right:action==='center-x'?(l+r-box.left-box.right)/2:0;
          const dy=action==='top'?t-box.top:action==='bottom'?b-box.bottom:action==='center-y'?(t+b-box.top-box.bottom)/2:0;
          deltas.set(i.el,[dx,dy]);
        }
        batch(items.map(i=>{
          const [x,y]=(i.el.style.translate||'0 0').split(' ').map(parseFloat),[dx,dy]=deltas.get(i.el);
          return {key:keyOf(i.el),patch:{x:Math.round((x||0)+dx/i.unit),y:Math.round((y||0)+dy/i.unit)}};
        }));
        pickVisualNode(visualSelected.el,false,true);
      }
      const motionPreview=new WeakMap();
      function savePageChanges(changes){
        if(!changes.length)return;
        if(supportsGestures)sendPanel('atelier-gesture',{changes,revision:previewRevision});
        else for(const change of changes)sendPanel('atelier-edit',change);
      }
      function movableLayerDestinations(){
        if(!selection.size||![...selection].every(el=>el.dataset.studioFree&&!locked(el)&&!el.hasAttribute('data-atelier-hidden')))return [];
        const first=hostFor([...selection][0]);
        if(![...selection].every(el=>hostFor(el)===first))return [];
        return pageList().filter(p=>p.area!==first&&p.area!==$('root')&&p.area.isConnected&&!p.hidden&&
          p.area.dataset.studioAnchor&&p.area!==$('weiOverlay')&&
          !p.area.matches('.rv-atmosphere,.ele-atmosphere,[data-rv-particle]')&&
          !['fixed','absolute'].includes(getComputedStyle(p.area).position))
          .map(p=>({anchor:p.area.dataset.studioAnchor,label:p.label}));
      }
      function moveFreeLayers(anchor){
        if(!movableLayerDestinations().some(p=>p.anchor===anchor))return false;
        const area=freeHosts.find(s=>s.dataset.studioAnchor===anchor);
        if(!area)return false;
        // Only detached Studio layers can change hosts. Existing template nodes
        // and their resource keys stay where their renderer created them.
        const targets=[...selection],from=hostFor(targets[0]);
        if(targets.some(el=>el.contains(area)))return false;
        const old=from.getBoundingClientRect();
        if(!old.width||!old.height)return false;
        const patches=targets.map(el=>{
          const r=el.getBoundingClientRect();
          const x=(r.left+r.width/2-old.left)/old.width*100,y=(r.top+r.height/2-old.top)/old.height*100;
          return {key:keyOf(el),patch:{anchor,leftPct:Math.max(0,Math.min(100,x)),topPct:Math.max(0,Math.min(100,y)),x:0,y:0}};
        });
        if(getComputedStyle(area).position==='static')area.style.position='relative';
        for(let i=0;i<targets.length;i++){
          const el=targets[i],p=patches[i].patch;
          area.append(el);el.style.left=p.leftPct+'%';el.style.top=p.topPct+'%';
        }
        batch(patches);
        showEditorSection(false,false);
        area.scrollIntoView({block:'start',behavior:'instant'});
        if(visualSelected)pickVisualNode(visualSelected.el,false,true);
        return true;
      }
      const appearanceKeys=['opacity','color','bgColor','font','px','bold','italic','align','letterSpacing','lineHeight','radius','shadow','brightness','contrast','saturate','sepia','motion','motionDuration','motionDelay','motionRepeat'];
      let copiedAppearance=null;
      const reusableKey='nys-studio-section-library-v1';
      const quickBlock=(title,lines)=>({
        title,page:{pageTitle:title,pageHeight:330, pageBg:'#faf5ee'},
        layers:[title,...lines].map((text,index)=>({freeType:'text',text,widthPct:84,leftPct:50,topPct:23+index*21,
          font:'Cormorant Garamond',px:index===0?34:21,color:'#5b1e36',align:'center',layerOrder:30,motion:'fade'}))
      });
      const builtInBlocks=[
        quickBlock('Programa',['{{fecha}}','{{hora}} · Inicio del evento','Edita aquí las actividades']),
        quickBlock('Transporte',['Punto de encuentro','{{direccion}}','Añade el horario y las indicaciones']),
        quickBlock('Confirma tu asistencia',['{{nombres}}','Comunícate con los anfitriones','Edita aquí el plazo de confirmación'])
      ];
      function savedBlocks(){
        try{
          const items=JSON.parse(localStorage.getItem(reusableKey)||'[]');
          return Array.isArray(items)?items.filter(item=>item&&item.page&&Array.isArray(item.layers)&&typeof item.title==='string'): [];
        }catch(_){return [];}
      }
      function saveReusableSection(area){
        const page=pageMeta.get(area);
        if(!page?.added)return false;
        const layers=Object.entries({...base,...custom,...visualEdits})
          .filter(([key,patch])=>key.startsWith('studioFree.')&&patch.anchor===area.dataset.studioAnchor&&!patch.removed)
          .map(([,patch])=>({...patch}));
        if(!layers.length)return false;
        const items=savedBlocks();
        const title=String(page.patch.pageTitle||page.label).slice(0,70);
        const entry={id:uid(),title,page:{pageTitle:title,pageHeight:page.patch.pageHeight,pageBg:page.patch.pageBg},layers};
        try{
          localStorage.setItem(reusableKey,JSON.stringify([entry,...items].slice(0,20)));
          return true;
        }catch(_){return false;}
      }
      function colorHex(color){
        const parts=color.match(/\d+/g)||[];
        return Number(parts[3])===0?'none':'#'+parts.slice(0,3).map(n=>Math.min(255,Number(n)).toString(16).padStart(2,'0')).join('');
      }
      function copyAppearance(){
        if(selection.size!==1||!visualSelected)return;
        const el=visualSelected.el, style=getComputedStyle(el), current=visualEdits[keyOf(el)]||{};
        const computed={opacity:Math.round(Number(style.opacity)*100),color:colorHex(style.color),bgColor:colorHex(style.backgroundColor),
          font:style.fontFamily.split(',')[0].replace(/["']/g,''),px:Math.round(parseFloat(style.fontSize)),bold:Number(style.fontWeight)>=600,
          italic:style.fontStyle==='italic',align:style.textAlign,letterSpacing:parseFloat(style.letterSpacing)||0,
          radius:Math.round(parseFloat(style.borderRadius)||0),motion:'none'};
        copiedAppearance={media:visualSelected.media,patch:Object.fromEntries(appearanceKeys
          .map(key=>[key,current[key]??computed[key]]).filter(([,value])=>value!==undefined))};
        try{sessionStorage.setItem('nys-studio-appearance',JSON.stringify(copiedAppearance));}catch(_){}
        announceStudio('Estilo copiado. Selecciona la capa de destino y pulsa Pegar estilo.');
      }
      function getAppearance(){
        if(copiedAppearance)return copiedAppearance;
        try{return JSON.parse(sessionStorage.getItem('nys-studio-appearance'));}catch(_){return null;}
      }
      function announceStudio(message){sendPanel('atelier-studio-notice',{message,revision:previewRevision});}
      function pasteAppearance(){
        const appearance=getAppearance();
        if(!appearance?.patch){announceStudio('Copia el estilo de una capa primero.');return;}
        const targets=[...selection].filter(el=>!locked(el)&&Boolean(visualNodes.get(keyOf(el))?.media)===Boolean(appearance.media));
        if(!targets.length){announceStudio('Selecciona una capa del mismo tipo que esté desbloqueada.');return;}
        const patch=Object.fromEntries(appearanceKeys.filter(key=>Object.hasOwn(appearance.patch,key)).map(key=>[key,appearance.patch[key]]));
        batch(targets.map(el=>({key:keyOf(el),patch})));
        if(visualSelected)pickVisualNode(visualSelected.el,false,true);
        announceStudio(targets.length===1?'Estilo aplicado.':'Estilo aplicado a '+targets.length+' capas.');
      }
      function studioCommands(action,arg){
        if(action==='selectSection')return selectSectionLayers();
        if(action==='dockMedia'){
          const src=safeUrl(arg?.url),area=currentArea();
          const box=area.getBoundingClientRect();
          if(!src||!area.dataset.studioAnchor||!box.width||!box.height){
            announceStudio('No se pudo insertar el archivo. Abre una sección visible y vuelve a intentarlo.');
            return;
          }
          const top=Math.max(0,box.top),bottom=Math.min(innerHeight,box.bottom);
          const center=bottom>top?(top+bottom)/2-box.top:box.height/2;
          addFree('studioFree.'+uid(),{anchor:area.dataset.studioAnchor,freeType:arg.video?'video':'photo',
            src,widthPct:55,leftPct:50,topPct:Math.max(5,Math.min(95,center*100/box.height)),layerOrder:30});
          announceStudio(arg.video?'Video añadido al borrador.':'Foto añadida al borrador.');
          return;
        }
        if(action==='layerCopy')return copyLayers();
        if(action==='layerPaste')return pasteLayers(arg||currentArea());
        if(action==='hasCopiedLayers')return Boolean(readCopiedLayers().length);
        if(action==='appearanceCopy')return copyAppearance();
        if(action==='appearancePaste')return pasteAppearance();
        if(action==='reusableList')return [...builtInBlocks,...savedBlocks()];
        if(action==='reusableSave')return saveReusableSection(arg);
        if(action==='reusableRemove'){
          try{localStorage.setItem(reusableKey,JSON.stringify(savedBlocks().filter(item=>item.id!==arg)));return true;}catch(_){return false;}
        }
        if(action==='marquee'){startMarquee();return;}
        if(action==='moveLayerDestinations')return movableLayerDestinations();
        if(action==='moveLayerTo')return moveFreeLayers(arg);
        if(action==='catalogLibrary')return studioLibrary;
        if(action==='reuseCatalog'){
          const item=studioLibrary.find(x=>x.path===arg);
          if(!item||!safeUrl(item.path))return false;
          const area=currentArea(),box=area.getBoundingClientRect();
          if(!box.height||!box.width)return false;
          const cy=(Math.max(0,box.top)+Math.min(innerHeight,box.bottom))/2;
          addFree('studioFree.'+uid(),{anchor:area.dataset.studioAnchor,freeType:item.video?'video':'photo',
            leftPct:50,topPct:Math.max(0,Math.min(100,100*(cy-box.top)/box.height)),widthPct:48,layerOrder:30,src:item.path});
          return true;
        }
        if(action==='variables')return studioVariables;
        if(['pageCreate','pageDuplicate','pageFromBlock'].includes(action)){
          const source=action==='pageDuplicate'?pageMeta.get(arg):null;
          const block=action==='pageFromBlock'?studioCommands('reusableList')[arg]:null;
          if(action==='pageFromBlock'&&!block)return null;
          if(action==='pageDuplicate'&&!source?.added)return null;
          if([...pageMeta.values()].filter(p=>p.added&&!p.patch.removed).length>=24)return null;
          const key='studioSection.'+uid();
          const order=Math.max(-1,...[...pageMeta.values()].filter(p=>p.added).map(p=>p.patch.pageOrder??p.index))+1;
          const patch={...(source?.patch||{}),pageTitle:source?String(source.patch.pageTitle||source.label).slice(0,70)+' · copia':'Nueva sección',
            pageHeight:source?.patch.pageHeight||500,pageOrder:order,hidden:false,removed:false};
          if(block)Object.assign(patch,block.page,{pageOrder:order,hidden:false,removed:false});
          const page=mountPage(key,patch);
          if(!page)return null;
          const changes=[{key,patch}],groupIds=new Map();
          if(source){
            for(const [old,p] of Object.entries({...base,...custom,...visualEdits})){
              if(!old.startsWith('studioFree.')||p.anchor!==source.area.dataset.studioAnchor||p.removed)continue;
              const copy={...p,anchor:page.area.dataset.studioAnchor};
              if(copy.studioGroup){
                if(!groupIds.has(copy.studioGroup))groupIds.set(copy.studioGroup,uid());
                copy.studioGroup=groupIds.get(copy.studioGroup);
              }
              const copyKey='studioFree.'+uid();
              if(mountFree(copyKey,copy))changes.push({key:copyKey,patch:copy});
            }
          }
          if(block){
            for(const layer of block.layers){
              const copy={...layer,anchor:page.area.dataset.studioAnchor};
              if(copy.studioGroup){
                if(!groupIds.has(copy.studioGroup))groupIds.set(copy.studioGroup,uid());
                copy.studioGroup=groupIds.get(copy.studioGroup);
              }
              const copyKey='studioFree.'+uid();
              if(mountFree(copyKey,copy))changes.push({key:copyKey,patch:copy});
            }
          }
          savePageChanges(changes);
          resetSelection();activateLayer?.(null);sendPanel('atelier-clear',{});
          orderPageGroup(pageSiblings(page));showEditorSection(false,false);
          page.area.scrollIntoView({block:'start',behavior:'instant'});
          return page.area;
        }
        if(action==='pagePatch'){
          const page=pageMeta.get(arg?.area),patch=arg?.patch;
          if(!page||!patch||typeof patch!=='object'||page.patch.removed)return false;
          if(patch.removed&&!page.added)return false;
          applyPage(page,patch);savePageChanges([{key:page.key,patch}]);
          if(patch.hidden||patch.removed){resetSelection();activateLayer?.(null);sendPanel('atelier-clear',{});}
          redraw();return true;
        }
        if(action==='pageMove'){
          const page=pageMeta.get(arg?.area);
          const group=pageSiblings(page).sort(byDocument);
          const index=group.indexOf(page),target=arg?.target?pageMeta.get(arg.target):group[index+(arg?.direction||0)];
          if(index<0||!target||target===page||!group.includes(target))return false;
          const desired=group.filter(p=>p!==page);
          desired.splice(desired.indexOf(target)+(arg?.target?(arg.before?0:1):(arg.direction<0?0:1)),0,page);
          const changes=desired.map((p,i)=>{const patch={pageOrder:i};Object.assign(p.patch,patch);return {key:p.key,patch};});
          orderPageGroup(group);savePageChanges(changes);redraw();return true;
        }
        if(action==='testMotion'){
          if(!visualSelected||locked(visualSelected.el))return;
          const el=visualSelected.el;
          const last=motionPreview.get(el);last?.cancel();
          const animation=playStudioMotion(el,visualEdits[keyOf(el)]||{});
          if(animation)motionPreview.set(el,animation);
          return;
        }
        if(action==='canReorder'){
          const {source,target}=arg||{};
          return Boolean(source&&target&&source!==target&&source.parentElement===target.parentElement&&
            !locked(source)&&!locked(target)&&!source.contains(target)&&!target.contains(source)&&
            !groupId(source)&&!groupId(target));
        }
        if(action==='reorder'){
          if(!studioCommands('canReorder',arg))return false;
          const {source,target,before}=arg;
          const z=el=>Number.isFinite(visualEdits[keyOf(el)]?.layerOrder)?visualEdits[keyOf(el)].layerOrder:(parseInt(getComputedStyle(el).zIndex,10)||0);
          const siblings=[...visualNodes.values()].map(i=>i.el).filter(el=>el.parentElement===source.parentElement)
            .sort((a,b)=>z(b)-z(a)||((a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING)?1:-1));
          const desired=siblings.filter(el=>el!==source);
          desired.splice(desired.indexOf(target)+(before?0:1),0,source);
          const index=desired.indexOf(source),above=desired[index-1],below=desired[index+1];
          // Use a single patch when there is room in the existing z-order.
          let next=above&&below?Math.floor((z(above)+z(below))/2):above?z(above)-1:below?z(below)+1:z(source);
          if(next>=-999&&next<=999&&(!above||next<z(above))&&(!below||next>z(below))){
            batch([{key:keyOf(source),patch:{layerOrder:next}}]);return true;
          }
          // Renumber only siblings, never cross stacking contexts or move locked/grouped layers.
          if(desired.some(el=>locked(el)||groupId(el))||desired.length>1999)return false;
          const low=Math.max(-999,Math.min(Math.min(...siblings.map(z)),999-desired.length+1));
          batch(desired.map((el,i)=>({key:keyOf(el),patch:{layerOrder:low+desired.length-1-i}})));
          return true;
        }
        if(action==='reuse'){
          const item=visualNodes.get(arg);
          const el=item?.el;
          if(!item?.media||!el?.matches('img,video')||!el.isConnected)return false;
          const src=safeUrl(item.getSource?.()||el.currentSrc||el.getAttribute('src')||el.querySelector('source')?.src);
          if(!src)return false;
          const area=currentArea(),box=area.getBoundingClientRect();
          if(!box.height||!box.width)return false;
          const cy=(Math.max(0,box.top)+Math.min(innerHeight,box.bottom))/2;
          const r=el.getBoundingClientRect();
          const patch={anchor:area.dataset.studioAnchor,freeType:el.matches('video')?'video':'photo',
            leftPct:50,topPct:100*(cy-box.top)/box.height,widthPct:48,layerOrder:30,src};
          if(r.width&&r.height)patch.ratio=r.width/r.height;
          addFree('studioFree.'+uid(),patch);return true;
        }
        if(action==='sections')return pageList();
        if(action==='jump'){
          const area=arg;
          if(!freeHosts.includes(area))return;
          const cover=area===$('weiOverlay');
          showEditorSection(cover,false);
          if(!cover)area.scrollIntoView({block:'start',behavior:'instant'});
          return;
        }
        if(action==='canAlign')return selection.size>1&&[...selection].every(el=>!locked(el)&&el.getClientRects().length&&hostFor(el)===hostFor(visualSelected?.el));
        if(['left','right','center-x','top','bottom','center-y','distribute-x','distribute-y'].includes(action))return alignSelection(action);
        if(action==='undo'||action==='redo')return sendPanel('atelier-history',{direction:action==='undo'?-1:1,revision:previewRevision});
        if(action==='clear'){resetSelection();activateLayer?.(null);sendPanel('atelier-clear',{});return;}
        if(action==='resetGeometry'){
          batch([...selection].filter(el=>!locked(el)).map(el=>({key:keyOf(el),patch:{x:0,y:0,size:100,rotation:0}})));
          if(visualSelected)pickVisualNode(visualSelected.el,false,true);
          return;
        }
        if(action==='group')return groupAction();
        if(action==='copy')return duplicate();
        if(action==='remove')return removeFree();
        if(action==='title')return sameGroup()?'Desagrupar':'Agrupar';
        if(action==='canCopy')return selection.size>0&&[...selection].every(el=>{const item=visualNodes.get(keyOf(el));return !locked(el)&&(item.media||item.words.some(n=>n.textContent.trim()));});
        if(action==='canRemove')return selection.size>0&&[...selection].every(el=>el.dataset.studioFree&&!locked(el));
        if(['text','photo','video'].includes(action))createFree(action);
      }
      function begin(e,node,corner=null,rotating=false){
        const box=bounds();
        if(!box)return;
        const items=[...selection].filter(el=>!locked(el)).map(el=>{
          const [x,y]=(el.style.translate||'0 0').split(' ').map(parseFloat);
          const r=el.getBoundingClientRect(),root=el.closest('.odette-uniform-layout');
          return {el,key:keyOf(el),x:x||0,y:y||0,cx:r.left+r.width/2,cy:r.top+r.height/2,
            unit:root?parseFloat(getComputedStyle(root).getPropertyValue('--odette-preview-scale'))||1:1,
            size:visualEdits[keyOf(el)]?.size??(Math.abs(parseFloat(el.style.scale)||1)*100),
            rotation:parseFloat(el.style.rotate)||0,
            original:[el.style.translate,el.style.scale,el.style.display,el.style.rotate]};
        });
        const cx=(box.l+box.r)/2,cy=(box.t+box.b)/2;
        drag={node,items,box,corner,rotating,cx,cy,angle:Math.atan2(e.clientY-cy,e.clientX-cx),
          targets:corner||rotating?null:snapTargets(node),x:e.clientX,y:e.clientY,id:e.pointerId};
      }
      document.addEventListener('keydown',e=>{
        if(!selection.size||e.ctrlKey||e.metaKey||e.altKey||e.defaultPrevented||drag||
           e.target.closest?.('[contenteditable=true],[contenteditable=plaintext-only],input,select,textarea,[data-atelier-layers],dialog'))return;
        const axis={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
        if(!axis)return;
        e.preventDefault();
        const step=e.shiftKey?10:1;
        batch([...selection].filter(el=>!locked(el)).map(el=>{
          const xy=(el.style.translate||'0 0').split(' ').map(parseFloat);
          return {key:keyOf(el),patch:{x:Math.round(xy[0]||0)+step*axis[0],y:Math.round(xy[1]||0)+step*axis[1]}};
        }));
        pickVisualNode(visualSelected.el,false,true);
      });
      function changeGesture(e){
        if(!drag||e.pointerId!==drag.id)return;
        const {items,box,corner,rotating}=drag;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;
        if(!drag.changes&&Math.hypot(dx,dy)<3)return;
        if(!corner&&!rotating&&!e.altKey){
          dx=snapAxis(0,dx,box.l,box.r,drag.targets[0]);
          dy=snapAxis(1,dy,box.t,box.b,drag.targets[1]);
        }else guides.forEach(line=>line.hidden=true);
        if(rotating){
          const {cx,cy,angle}=drag;
          let degrees=(Math.atan2(e.clientY-cy,e.clientX-cx)-angle)*180/Math.PI;
          degrees=((degrees+540)%360)-180;
          if(e.shiftKey)degrees=Math.round(degrees/15)*15;
          const rad=degrees*Math.PI/180,cos=Math.cos(rad),sin=Math.sin(rad);
          drag.changes=items.map(i=>{
            const x=i.cx-cx,y=i.cy-cy;
            const patch={x:Math.round(i.x+(x*cos-y*sin-x)/i.unit),y:Math.round(i.y+(x*sin+y*cos-y)/i.unit),
              rotation:Math.round(((i.rotation+degrees+540)%360)-180)};
            applyGeometry(i.el,{...visualEdits[i.key],...patch});
            return {key:i.key,patch};
          });
          redraw();return;
        }
        let scale=1,ax=0,ay=0;
        if(corner){
          const [sx,sy]=corner,w=box.r-box.l,h=box.b-box.t;
          ax=sx<0?box.r:box.l;ay=sy<0?box.b:box.t;
          scale=Math.max(...items.map(i=>5/i.size),Math.min(...items.map(i=>400/i.size),1+(sx*w*dx+sy*h*dy)/Math.max(1,w*w+h*h)));
        }
        drag.changes=items.map(i=>{
          const patch={x:Math.round(i.x+(corner?(i.cx-ax)*(scale-1):dx)/i.unit),y:Math.round(i.y+(corner?(i.cy-ay)*(scale-1):dy)/i.unit)};
          if(corner)patch.size=Math.round(i.size*scale);
          applyGeometry(i.el,{...visualEdits[i.key],...patch});
          return {key:i.key,patch};
        });
        redraw();
      }
      function finishGesture(e){
        if(!drag||drag.id!==e.pointerId)return;
        const d=drag;drag=null;guides.forEach(line=>line.hidden=true);
        if(!d.changes)return;
        if(e.type==='pointercancel'){
          for(const {el,original} of d.items)[el.style.translate,el.style.scale,el.style.display,el.style.rotate]=original;
          redraw();return;
        }
        batch(d.changes);suppressPickedClick=true;setTimeout(()=>suppressPickedClick=false,0);
        pickVisualNode(visualSelected.el,false,true);
      }
      function replaceMedia(node){
        if(locked(node))return;
        const key=keyOf(node), video=node.tagName==='VIDEO';
        file.accept=video?'video/mp4,video/webm':'image/jpeg,image/webp,image/png,image/gif';
        file.value='';
        file.onchange=()=>{if(file.files[0])sendPanel('atelier-upload',{key,video,file:file.files[0],revision:previewRevision});};
        file.click();
      }
      function context(e,node){
        e.preventDefault();e.stopPropagation();
        if(!selection.has(node))pickVisualNode(node);
        const item=visualNodes.get(keyOf(node));
        menu.replaceChildren();
        const option=(title,fn)=>{
          const button=document.createElement('button');button.textContent=title;
          button.onclick=()=>{menu.hidden=true;fn();};menu.append(button);
        };
        if(studioCommands('canAlign')){
          option('Alinear al centro horizontal',()=>alignSelection('center-x'));
          option('Alinear al centro vertical',()=>alignSelection('center-y'));
        }
        if(canCutLayers())option('Cortar capas',cutLayers);
        if(studioCommands('canCopy'))option('Copiar capas',copyLayers);
        option('Seleccionar capas de la sección',selectSectionLayers);
        if(readCopiedLayers().length)option('Pegar en esta sección',()=>pasteLayers(hostFor(node)));
        if(selection.size===1)option('Copiar estilo',copyAppearance);
        if(getAppearance())option('Pegar estilo',pasteAppearance);
        if(selection.size>1)option(studioCommands('title'),groupAction);
        if(studioCommands('canCopy'))option('Duplicar',duplicate);
        if(studioCommands('canRemove'))option('Eliminar capa añadida',removeFree);
        if(item.media&&!locked(node)&&selection.size===1&&supportsGestures){
          const video=node.tagName==='VIDEO';
          option(video?'Reemplazar video':'Reemplazar imagen',()=>replaceMedia(node));
          if(video)option(node.paused?'Reproducir video':'Pausar video',()=>node.paused?node.play().catch(()=>{}):node.pause());
        }
        for(const [prop,yes,no] of [['hidden','Mostrar','Ocultar'],['locked','Desbloquear','Bloquear']]){
          const value=prop==='hidden'?node.hasAttribute('data-atelier-hidden'):locked(node);
          option(value?yes:no,()=>{batch([...selection].map(el=>({key:keyOf(el),patch:{[prop]:!value}})));pickVisualNode(visualSelected.el,false,true);});
        }
        option('Deshacer último cambio',()=>studioCommands('undo'));
        option('Rehacer último cambio',()=>studioCommands('redo'));
        option('Cerrar',()=>{});
        menu.hidden=false;menu.style.left=Math.max(2,Math.min(e.clientX,innerWidth-menu.offsetWidth-4))+'px';
        menu.style.top=Math.max(2,Math.min(e.clientY,innerHeight-menu.offsetHeight-4))+'px';
      }
      document.addEventListener('contextmenu',e=>{
        if(e.target.closest('[data-atelier-layers]'))return;
        const node=resolveVisualTarget(e.target);if(node)context(e,node);
      },true);
      document.addEventListener('keydown',e=>{
        if(e.key!=='Escape'||e.target.closest?.('input,textarea,select,[contenteditable=true],[contenteditable=plaintext-only],dialog,[data-atelier-layers]'))return;
        if(!menu.hidden){menu.hidden=true;return;}
        if(!drag&&selection.size)studioCommands('clear');
      });
      function commit(v) {
        if(selection.size>1 && !('src' in v || 'text' in v)){
          batch([...selection].filter(el=>!locked(el)||'locked' in v||'hidden' in v).map(el=>({key:keyOf(el),patch:v})));
          return;
        }
        const key=visualSelected.el.dataset.visualKey;
        visualEdits[key]={...visualEdits[key], ...v};
        applyGeometry(visualSelected.el,visualEdits[key]);
        redraw();sendPanel('atelier-edit',{key,patch:v});
      }
      function pickVisualNode(node,localOnly=false,keep=false){
        if(!node||!visualNodes.has(node.dataset.visualKey))return;
        if(!keep)choose(node);
        if(!visualSelected)return;
        node=visualSelected.el;
        // A tool-list rendering problem must not prevent the parent inspector
        // from receiving the current selection.
        try{activateLayer?.(visualSelected);}catch(error){console.warn('Studio layer controls:',error);}
        const computed=getComputedStyle(node);
        const editState=visualEdits[node.dataset.visualKey] || {};
        const toHex=raw=>{
          const m=(raw||'').match(/\d+/g)||[];
          if(m.length>=4 && Number(m[3])===0) return '';
          return m.length>=3?'#'+m.slice(0,3).map(x=>Math.min(255,+x).toString(16).padStart(2,'0')).join(''):'';
        };
        const isIcon=node.hasAttribute('data-odette-icon');
        const colorSample=isIcon ? getComputedStyle(node.querySelector('svg') || node).color : computed.color;
        const rgbHex=toHex(colorSample) || '#222222';
        const bgHex=editState.bgColor==='none'?'':(editState.bgColor || toHex(computed.backgroundColor));
        const fontPx=parseFloat(computed.fontSize) || 16;
        const compLh=parseFloat(computed.lineHeight);
        const lhPct=Number.isFinite(editState.lineHeight)?editState.lineHeight:(Number.isFinite(compLh)?Math.round((compLh/fontPx)*100):135);
        const lsPx=Number.isFinite(editState.letterSpacing)?editState.letterSpacing:(computed.letterSpacing==='normal'?0:Math.round(parseFloat(computed.letterSpacing)||0));
        const radPx=Number.isFinite(editState.radius)?editState.radius:Math.min(200,Math.round(parseFloat(computed.borderRadius)||0));
        const xy=(node.style.translate || '0 0').split(' ').map(parseFloat);
        const video=node.matches('video');
        const sourceValue=video?(node.getAttribute('src')||node.querySelector('source[src]')?.getAttribute('src')||node.currentSrc||''):(visualSelected.getSource?.() || node.currentSrc || node.getAttribute('src') || '');
        sendPanel('atelier-pick',{count:selection.size,locked:locked(node),layerOrder:editState.layerOrder??(parseInt(computed.zIndex,10)||0),color:rgbHex, bgColor:bgHex, hasBg:Boolean(bgHex) && editState.bgColor!=='none', icon:isIcon,
          align:computed.textAlign, rotation:parseFloat(node.style.rotate)||0,
          letterSpacing:lsPx, lineHeight:lhPct, radius:radPx, shadow:editState.shadow||'none',
          brightness:editState.brightness??100, contrast:editState.contrast??100, saturate:editState.saturate??100, sepia:editState.sepia??0,
          flipX:Boolean(editState.flipX),
          fit:computed.objectFit,focusX:editState.focusX??(computed.objectPosition.split(' ')[0]?.endsWith('%')?parseFloat(computed.objectPosition):50),
          focusY:editState.focusY??(computed.objectPosition.split(' ')[1]?.endsWith('%')?parseFloat(computed.objectPosition.split(' ')[1]):50),
          frameWidth:editState.frameWidth??node.offsetWidth,frameHeight:editState.frameHeight??node.offsetHeight,
          videoRate:node.matches('video')?node.playbackRate:1,videoLoop:node.matches('video')?node.loop:false,
          motion:editState.motion||'none',motionRepeat:editState.motionRepeat||'once',
          motionDuration:editState.motionDuration??1000,motionDelay:editState.motionDelay??0,
          canAlign:studioCommands('canAlign'),canCopy:studioCommands('canCopy'),canRemove:studioCommands('canRemove'),groupTitle:studioCommands('title'),
          moveDestinations:studioCommands('moveLayerDestinations'),
          x:xy[0]||0,y:xy[1]||0,opacity:Math.round(Number(computed.opacity)*100),hidden:node.hasAttribute('data-atelier-hidden'),
          bloque:node.closest('[data-diseno-bloque]')?.dataset.disenoBloque, key:node.dataset.visualKey, resourceKey:video?(node.dataset.videoSourceKey||''):(node.dataset.resourceKey || node.closest('a[data-resource-key]')?.dataset.resourceKey), media:visualSelected.media, kind:node.tagName.toLowerCase(),
          src:sourceValue, backgroundVideo:video && (['absolute','fixed'].includes(computed.position)||computed.pointerEvents==='none'||node.id==='bgVideo'),
          text:visualSelected.words.map(n=>n.textContent.trim()).join(' '), editable:visualSelected.editable,
          px:Math.round(fontPx),font:computed.fontFamily.split(',')[0].replace(/["']/g,''),bold:parseInt(computed.fontWeight)>=600,italic:computed.fontStyle==='italic',
          size:Number.isFinite(editState.size)?editState.size:Math.round(Math.abs(parseFloat(node.style.scale)||1)*100)});
      }
      // Apply source changes at their actual persistent key; selecting a
      // background video must not overwrite its poster or create a stale
      // visual src which would shadow the resource version after a reload.
      function replaceSelectedSource(item,value){
        const url=safeUrl(value);
        if(!item?.media||!url||locked(item.el))return false;
        if(item.sourceResource){
          item.sourceResource.apply(url);
          sendPanel('atelier-edit',{key:item.sourceResource.key,patch:{src:url}});
        }else{
          if(item.setSource)item.setSource(url);
          else{item.el.removeAttribute('srcset');item.el.src=url;}
          if(item.el.matches('video'))item.el.load();
          batch([{key:keyOf(item.el),patch:{src:url}}]);
        }
        return true;
      }
      function resolveVisualTarget(target) {
        const direct = target.closest?.('[data-visual-key]');
        if (direct) return direct;
        const wrap = target.closest?.('button:not([data-nacar-text-control]),a');
        if (!wrap) return null;
        const kids = wrap.querySelectorAll('[data-visual-key]');
        return kids.length === 1 ? kids[0] : null;
      }
      document.addEventListener('dragstart', e=>{
        if (e.target.closest?.('[data-visual-key],img,a,video')) e.preventDefault();
      }, true);
      document.addEventListener('click',e=>{
        if (e.target.closest('[data-nacar-text-control],[data-atelier-layers],.rv-gallery-controls')) return;
        const node=resolveVisualTarget(e.target);
        if(e.target.isContentEditable)return;
        e.preventDefault();e.stopImmediatePropagation();
        if (suppressPickedClick) { suppressPickedClick = false; return; }
        if (!node) {studioCommands('clear');return;}
        if(e.ctrlKey||e.metaKey||e.shiftKey){choose(node,true);if(visualSelected)pickVisualNode(visualSelected.el,false,true);return;}
        pickVisualNode(node);
      },true);
      document.addEventListener('dblclick',e=>{
        const node=resolveVisualTarget(e.target);
        if(!node || visualEdits[node.dataset.visualKey]?.locked || !visualSelected || visualSelected.el!==node || !visualSelected.editable || node.children.length)return;
        node.contentEditable='plaintext-only';node.focus();
        node.oninput=()=>commit({text:node.textContent});
        node.onblur=()=>{node.contentEditable='false';visualSelected && (visualNodes.get(node.dataset.visualKey).words=[...node.childNodes].filter(n=>n.nodeType===3));};
      });
      document.addEventListener('pointerdown',e=>{
        if(!e.composedPath().includes(menu))menu.hidden=true;
        if(e.button!==0||drag||e.ctrlKey||e.metaKey||e.shiftKey)return;
        if (e.target.closest('[data-nacar-text-control],[data-atelier-layers],.rv-gallery-controls'))return;
        const node=resolveVisualTarget(e.target);
        if(!node||node.isContentEditable||locked(node))return;
        if(node.matches('img,a,video')||!visualNodes.get(keyOf(node))?.editable)e.preventDefault();
        if(!selection.has(node))pickVisualNode(node);
        begin(e,node);
        try{node.setPointerCapture(e.pointerId);}catch{}
      });
      document.addEventListener('pointermove',changeGesture);
      document.addEventListener('pointerup',finishGesture);
      document.addEventListener('pointercancel',finishGesture);
      window.addEventListener('message',e=>{
        if(e.source!==parent || e.origin!==panelOrigin)return;
        const v=e.data;
        if(v?.type==='atelier-inspector-refresh'){
          if(visualSelected?.el.isConnected)pickVisualNode(visualSelected.el,false,true);
          else sendPanel('atelier-clear',{});
          return;
        }
        if(v?.type==='atelier-center'){
          showEditorSection(false,true);
          const corona=document.querySelector('.sg-footer-wreath');
          if(corona){visualSelected?.el.removeAttribute('data-picked');visualSelected=visualNodes.get(corona.dataset.visualKey)||null;if(visualSelected){corona.dataset.picked='';commit({x:0,y:0,size:100});sendPanel('atelier-view',{status:'Corona centrada · guarda para aplicar',ready:true});}else sendPanel('atelier-view',{status:'Corona centrada en el diseño; no hay edición activa.',ready:true});}
          else sendPanel('atelier-view',{status:'Este cierre usa ramos separados o tiene la corona oculta.',ready:true});
          return;
        }
        if(v?.type==='atelier-section'){
          showEditorSection(v.cover,v.end);return;
        }
        if(v?.type==='atelier-design-focus' && typeof v.id === 'string'){
          const section=$('ns-block-'+v.id);
          if(section){
            showEditorSection(false,false);
            document.querySelector('[data-resource-highlight]')?.removeAttribute('data-resource-highlight');
            section.setAttribute('data-resource-highlight','');
            section.scrollIntoView({block:'start',behavior:'instant'});
          }
          return;
        }
        if(v?.type==='atelier-resource-focus'){
          const node=resourceNodes.get(v.key);
          if (!node || node.id==='weiAudio' || node.id==='weiVideo') {
            sendPanel('atelier-view',{status:'Este recurso no está disponible en la vista previa.',ready:true});
            return;
          }
          node.dispatchEvent(new CustomEvent('atelier-reveal-target',{bubbles:true}));
          showEditorSection(Boolean(node.closest('#weiOverlay')),false);
          if (node.closest('.rv-gallery,.odette-gallery')) node.dispatchEvent(new Event('atelier-focus-gallery'));
          const target = getComputedStyle(node).display === 'none' ? node.parentElement : node;
          highlightPreviewTarget(target,'Este recurso está en una sección oculta.');
          if (target.hasAttribute('data-resource-highlight') && target.dataset.visualKey) pickVisualNode(target);
          return;
        }
        if(v?.type==='atelier-pick-key' && typeof v.key==='string'){
          if(v.revision!==undefined&&v.revision!==previewRevision)return;
          const vKey=v.key.replace(/\.part\d+$/,'');
          const node=visualNodes.get(vKey)?.el || [...visualNodes.values()].find(n=>n.el?.dataset.visualKey===vKey)?.el;
          if(!node){
            sendPanel('atelier-view',{status:'Este elemento no se puede seleccionar aquí.',ready:true});
            return;
          }
          node.dispatchEvent(new CustomEvent('atelier-reveal-target',{bubbles:true}));
          showEditorSection(Boolean(node.closest('#weiOverlay')),false);
          const target=getComputedStyle(node).display==='none'?node.parentElement:node;
          highlightPreviewTarget(target,'Este texto está en una sección oculta.');
          if(target?.dataset.visualKey)pickVisualNode(target);
          return;
        }
        if(v?.type==='atelier-file-ready' && v.revision===previewRevision){
          const item=visualNodes.get(v.key), url=safeUrl(v.url);
          if(pendingMedia.has(v.key)&&url){
            const patch=pendingMedia.get(v.key);pendingMedia.delete(v.key);
            addFree(v.key,{...patch,src:url});return;
          }
          if(!replaceSelectedSource(item,url))return;
          pickVisualNode(item.el);return;
        }
        if(v?.type==='atelier-inspector-action'){
          if(!visualSelected||v.key!==keyOf(visualSelected.el)||v.revision!==previewRevision)return;
          const action=v.action;
          if(action==='appearanceCopy'||action==='appearancePaste')return studioCommands(action);
          if(action==='toggleVideo'){
            const el=visualSelected.el;
            if(selection.size===1&&!locked(el)&&el.matches('video')){
              if(el.paused)el.play().catch(()=>sendPanel('atelier-view',{status:'No se pudo reproducir este video.',ready:true}));
              else el.pause();
            }
            return;
          }
          if(action==='testMotion'&&selection.size===1&&!locked(visualSelected.el))return studioCommands(action);
          if(action==='moveLayerTo'&&typeof v.anchor==='string')return studioCommands(action,v.anchor);
          if(action==='copy'&&studioCommands('canCopy'))return studioCommands(action);
          if(action==='remove'&&studioCommands('canRemove'))return studioCommands(action);
          if(action==='resetGeometry'&&[...selection].some(el=>!locked(el)))return studioCommands(action);
          if(action==='group'&&selection.size>1&&[...selection].every(el=>!locked(el)))return studioCommands(action);
          if(['left','right','center-x','top','bottom','center-y','distribute-x','distribute-y'].includes(action)&&studioCommands('canAlign'))return studioCommands(action);
          return;
        }
        if(v?.type!=='atelier-change'||!visualSelected)return;
        if(v.key!==undefined&&v.key!==keyOf(visualSelected.el))return;
        if(v.revision!==undefined&&v.revision!==previewRevision)return;
        if(!v.patch||typeof v.patch!=='object'||Array.isArray(v.patch))return;
        if(locked(visualSelected.el)&&!('hidden' in v.patch||'locked' in v.patch))return;
        if(selection.size>1&&!('src' in v.patch||'text' in v.patch)){
          batch([...selection].filter(el=>!locked(el)||'locked' in v.patch||'hidden' in v.patch).map(el=>({key:keyOf(el),patch:v.patch})));
          if('locked' in v.patch||'hidden' in v.patch)pickVisualNode(visualSelected.el,false,true);
          return;
        }
        if(v.patch.text!==undefined && visualSelected.editable) visualSelected.words[0].textContent=v.patch.text;
        if (Object.hasOwn(v.patch,'src')){
          if(selection.size!==1||!replaceSelectedSource(visualSelected,v.patch.src))return;
          const {src,...rest}=v.patch;
          if(Object.keys(rest).length)commit(rest);
          pickVisualNode(visualSelected.el,false,true);return;
        }
        commit(v.patch);redraw();
        if('locked' in v.patch||'hidden' in v.patch)pickVisualNode(visualSelected.el,false,true);
      });
      document.body.classList.remove('locked');
      return sectionControls;
    }

    const invitationAssets = {
      'red-vibrante': ['red-vibrante.css?v=columna-390-1','red-vibrante.js?v=placa-agendar-2'],
      nacar: ['nacar.css?v=columna-390-1','nacar-original.js?v=brillo-repetible','nacar.js?v=brillo-programa'],
      eleganza: ['eleganza.css?v=columna-390-1','eleganza-original.js?v=jardin-agendar-1','eleganza.js?v=movimiento-estable-1'],
      odette: ['odette.css?v=columna-390-1','odette.js?v=movimiento-estable-1'],
      'dolce-vita': ['dolce-vita.css?v=columna-390-1','dolce-vita-original.js?v=carta3','dolce-vita.js?v=carta3'],
      fresco: ['fresco.css?v=columna-390-1','fresco-original.js','fresco.js'],
      theatre: ['theatre.css','theatre-original.js?v=es','theatre.js?v=es'],
      'blossom-oud': ['blossom-oud.css?v=columna-390-1','blossom-oud.js'],
      'ana-diego': ['ana-diego.css?v=columna-390-1','ana-diego.js'],
      personalizado: ['diseno-personalizado.css?v=constructor-5','diseno-personalizado.js?v=constructor-5']
    };

    const modelLoads = new Map();
    function loadModelAssets(model) {
      if (modelLoads.has(model)) return modelLoads.get(model);
      // Descargar el código mientras llega la respuesta del panel.
      const assets = Promise.all(invitationAssets[model].map((path,index)=>new Promise((resolve,reject)=>{
        const node = document.createElement(index ? 'script' : 'link');
        node.onload = resolve;
        node.onerror = () => reject(Error('No se pudieron cargar los archivos del diseño. Vuelve a abrir la invitación.'));
        const url = window.nsAssetUrl('inv/' + path);
        if (index) node.src = url;
        else { node.rel = 'stylesheet'; node.href = url; }
        document.head.append(node);
      }))).catch(error => {
        modelLoads.delete(model);
        throw error;
      });
      modelLoads.set(model, assets);
      return assets;
    }

    const optimizedImages = new Map([
      'inv/assets/perla-nacar/hero-frame.png',
      'inv/assets/perla-nacar/transport-nacre-bg.png',
      'inv/assets/uploads/the-sacred-garden/20261122-233441-70dc4117-sobre-beige-con-sello-de-cera-roja-a-e.png',
      'inv/assets/uploads/the-sacred-garden/20261122-233425-a4bc00c1-sobre-beige-con-sello-de-cera-roja-a-e.png'
    ].map(path=>[window.nsSiteUrl(path),window.nsSiteUrl(path.replace(/\.png$/,'.webp'))]));

    function datosParaConfirmacion(payload) {
      const datos = payload.datos || {};
      if (payload.tipo !== 'evento') return datos;
      const metodo = datos.rsvpMetodo || (safeUrl(datos.googleFormUrl) ? 'formulario' : 'whatsapp');
      if (metodo === 'formulario') return { ...datos, whatsapp: '' };
      if (metodo === 'whatsapp') return { ...datos, googleFormUrl: '' };
      return datos;
    }

    async function renderAll(payload) {
      const d = datosParaConfirmacion(payload), t = payload.plantilla || {};
      studioEventData=d;
      explicitMedia=d.medios||{};
      const m = Object.assign({}, t.media || {});
      Object.entries(d.medios || {}).forEach(([k, v]) => { if (v) m[k] = v; });
      const hiddenIntro = ['sobre','video','musica'].filter(key => m[key] === '__oculto__');
      const eleganzaLegacyFiles = {
        'eleganza-poster.jpg':'inv/assets/eleganza/sobre-lavanda.webp',
        'eleganza.mp4':'inv/assets/eleganza/apertura-lavanda.mp4',
        'hero-frame-oval.png':'inv/assets/eleganza/marco-interior.webp',
        'when-where-frame.png':'inv/assets/eleganza/marco-ubicacion.webp',
        'venue-villa.png':'inv/assets/eleganza/villa-lavanda.webp',
        'programme-linen.png':'inv/assets/eleganza/programa-lavanda.webp',
        'dress-code-frame.png':'inv/assets/eleganza/vestimenta-lavanda.webp',
        'gifts-frame.png':'inv/assets/eleganza/marco-regalos.webp',
        'rsvp-frame.png':'inv/assets/eleganza/marco-confirmacion.webp',
        'footer-frame.png':'inv/assets/eleganza/marco-cierre.webp',
        'villa-illustration.png':'inv/assets/eleganza/villa-celebracion.webp',
        'key-tassel.png':'inv/assets/eleganza/adorno-celebracion.webp'
      };
      const isEleganzaTarget = t.id === 'eleganza' || t.id === 'jardin-eterno' || t.estilo === 'eleganza' || (DEMO_ALIASES[payload.demoId] || payload.demoId) === 'eleganza';
      Object.entries(m).forEach(([key, value]) => {
        if (typeof value === 'string' && value !== '__oculto__' && !key.startsWith('_')) {
          let normalized = safeUrl(value);
          if (isEleganzaTarget && normalized) {
            const cleanPath = normalized.split(/[?#]/)[0];
            const baseFile = cleanPath.split('/').pop() || '';
            if (Object.hasOwn(eleganzaLegacyFiles, baseFile) && (/\/__l5e\/assets-v1\//i.test(cleanPath) || /digitalyes/i.test(cleanPath))) {
              normalized = window.nsSiteUrl(eleganzaLegacyFiles[baseFile]);
            }
          }
          if (normalized) m[key] = optimizedImages.get(normalized) || normalized;
        }
      });
      const c = d.colores || {};
      const bg = c.fondo || t.fondo || '#f9f0e0';
      let ink = c.texto || t.texto || '#6c513f';
      let accent = c.acento || t.acento || '#a67d2b';
      const btnBg = c.boton || t.boton || '#5a0f1b';
      if (ink.toLowerCase() === bg.toLowerCase()) ink = t.texto && t.texto.toLowerCase() !== bg.toLowerCase() ? t.texto : '#6c513f';
      if (accent.toLowerCase() === bg.toLowerCase()) accent = t.acento && t.acento.toLowerCase() !== bg.toLowerCase() ? t.acento : '#a67d2b';

      document.documentElement.style.setProperty('--bg', bg);
      document.documentElement.style.setProperty('--ink', ink);
      document.documentElement.style.setProperty('--accent', accent);
      document.documentElement.style.setProperty('--btn-bg', btnBg);
      const fontMap = CANVA_FONT_MAP;
      const activeFont = d.fuente || t.fuente || 'Cormorant Garamond';
      if (fontMap[activeFont]) {
        loadInvitationFont(activeFont);
        document.documentElement.style.setProperty('--font-display', fontMap[activeFont]);
      }
      document.querySelector('meta[name="theme-color"]').setAttribute('content', bg);
      document.title = (d.nombre1 || 'Invitación') + (d.nombre2 ? ' & ' + d.nombre2 : '') + ' · N&S ATELIER';

      // Los IDs privados de PLANTILLAS no son los identificadores públicos.
      // Cada demo pública utiliza su slug único, las antiguas URLs son alias.
      const demoId = payload.demoId;
      const isPublicDemo = Boolean(demoId) && payload.tipo === 'plantilla';
      const isPreview = editingView && !demoId && payload.tipo === 'plantilla';
      const publicId = DEMO_ALIASES[demoId] || demoId;
      const peoniaDemo = isPublicDemo && publicId === 'red-vibrante';
      const id = String(t.id || '');
      const style = String(t.estilo || '');
      const red = (isPublicDemo && publicId === 'red-vibrante' &&
        (id === 'red-vibrante' || id === 'jardin-seda')) ||
        (isPreview && id === 'red-vibrante') || style === 'red-vibrante';
      const nacar = (isPublicDemo && publicId === 'nacar' &&
        (id === 'nacar' || id === 'olivo-marfil')) ||
        (isPreview && id === 'nacar') || style === 'nacar';
      const eleganza = (isPublicDemo && publicId === 'eleganza' &&
        (id === 'eleganza' || id === 'jardin-eterno')) ||
        (isPreview && id === 'eleganza') || style === 'eleganza';
      const odette = (isPublicDemo && publicId === 'odette' &&
        (id === 'odette' || id === 'noche-dorada')) ||
        (isPreview && id === 'odette') || style === 'odette';
      const dolceVita = (isPublicDemo && publicId === 'dolce-vita' && id === 'dolce-vita') ||
        (isPreview && id === 'dolce-vita') || style === 'dolce-vita';
      const fresco = (isPublicDemo && publicId === 'fresco' && id === 'fresco') ||
        (isPreview && id === 'fresco') || style === 'fresco';
      const theatre = (isPublicDemo && publicId === 'theatre' && id === 'theatre') ||
        (isPreview && id === 'theatre') || style === 'theatre';
      const blossomOud = id === 'blossom-oud' || style === 'blossom-oud';
      let model = 'universal';
      if (style === 'personalizado') await loadModelAssets(style);
      if (style === 'personalizado' && typeof window.renderDisenoPersonalizado === 'function' && window.renderDisenoPersonalizado($('root'),m._diseno,d,m,{esc,safeUrl,preview:canEditPreview(),simulation:editingView})) {
        model = 'personalizado';
        m.__personalizadoDirecto = m._diseno.apertura === 'directa';
        if (m.__personalizadoDirecto && !canEditPreview()) m.video='';
        if (!safeUrl(m.sobre)) {
          m.__personalizadoSinImagen = true;
          const overlay=$('weiOverlay');
          overlay.classList.add('np-letter');
          const card=document.createElement('div');
          card.className='np-envelope';
          const caption=document.createElement('small');
          caption.textContent=d.tipo || 'Invitación';
          const headline=document.createElement('p');
          headline.textContent=[d.nombre1,d.nombre2].filter(Boolean).join(' & ') || t.nombre;
          card.append(caption,headline);
          overlay.prepend(card);
        }
      }
      else if (id === 'ana-diego' || style === 'ana-diego') { model = 'ana-diego'; await loadModelAssets(model); window.renderAnaDiego(d,m,payload.tipo === 'plantilla',esc,safeUrl); }
      else if (blossomOud) { model = 'blossom-oud'; await loadModelAssets(model); window.renderBlossomOud(d,m,payload.tipo === 'plantilla',esc,safeUrl); }
      else if (theatre) { model = 'theatre'; await loadModelAssets(model); await window.renderTheatre(d,t,m,payload); }
      else if (fresco) { model = 'fresco'; await loadModelAssets(model); await window.renderFresco(d,t,m,payload); }
      else if (dolceVita) { model = 'dolce-vita'; await loadModelAssets(model); await window.renderDolceVita(d,t,m,payload); }
      else if (odette) { model = 'odette'; await loadModelAssets(model); await window.renderOdette(d,t,m,payload); }
      else if (eleganza) { model = 'eleganza'; await loadModelAssets(model); await window.renderEleganza(d,t,m,payload); }
      else if (nacar) { model = 'nacar'; await loadModelAssets(model); await window.renderNacar(d,t,m,payload); }
      else if (red) {
        model = 'red-vibrante';
        await loadModelAssets(model);
        await window.renderRedVibrante(d,t,m,payload,peoniaDemo);
      }
      else if (style === 'sacred-garden' || id === 'the-sacred-garden') { model = 'sacred-garden'; renderSacredGarden(d,t,m); }
      else if (style === 'perla-nacar' || id === 'perla-nacar') { model = 'perla-nacar'; renderPerlaNacar(d,t,m,payload.tipo === 'plantilla'); }
      else renderUniversal(d,t,m);

      document.body.dataset.invitationModel=model;
      const portrait=document.getElementById('root');
      if(addedInvitationFonts.has(activeFont)){
        const headings=portrait.querySelectorAll('h1,h2,.hero-names,.hero-amp,.sg-names,.cl-names,.pn-names');
        for(const heading of headings){
          heading.style.fontFamily=fontMap[activeFont];
          for(const part of heading.querySelectorAll('span')){
            if(!part.closest('[aria-hidden=true]'))part.style.fontFamily='inherit';
          }
        }
      }
      for (const key of hiddenIntro) m[key] = '__oculto__';
      const suppressed={sobre:'#weiImg',ramaIzq:'.sg-branch-l',ramaDer:'.sg-branch-r',rosaLinea:'#sgRose',lugar:'.sg-venue-art',sello:'#openSealBtn img',fotoCierre:'.sg-footer-photo',coronaFinal:'.sg-footer-wreath',flores:'.sg-welcome-bg',caligrafia:'.sg-calig',petalo:'.sg-petal'};
      for(const [key,sel] of Object.entries(suppressed))if(m[key]==='__oculto__')document.querySelectorAll(sel).forEach(el=>el.style.display='none');
      if(editingView){
        for(const [selector,label] of [['.sg-calig','Caligrafía'],['.sg-venue-art','Imagen del lugar'],['#weiVideo','Video de apertura']]){
          const node=document.querySelector(selector);
          if(!node)continue;
          const avisar=()=>sendPanel('atelier-view',{status:label+' no disponible: '+(node.currentSrc||node.src),ready:true});
          node.addEventListener('error',avisar);
        }
      }
      // Retirar cualquier crédito o enlace externo heredado.
      for (const link of $('root').querySelectorAll('a[href]')) {
        if (/digital\s*yes/i.test(link.href) || /the\s*digital\s*yes/i.test(link.textContent)) {
          const creditLine = link.closest('p');
          if (creditLine && /(?:made with|hecho con|created)/i.test(creditLine.textContent)) creditLine.remove();
          else link.remove();
        }
      }
      for (const creditNode of $('root').querySelectorAll('footer p, footer span')) {
        if (/^\s*the\s*digital\s*yes\s*$/i.test(creditNode.textContent)) {
          const creditLine = creditNode.closest('p');
          if (creditLine) creditLine.remove();
          else creditNode.remove();
        }
      }
      const mark = $('atelierDemoMark');
      mark.hidden = editingView || !isPublicDemo;
      if (!mark.hidden) {
        for (const zone of [$('root'), $('weiOverlay'), $('weiVideoWrap')]) {
          for (const type of ['contextmenu', 'dragstart']) {
            zone.addEventListener(type, event => {
              if (event.target.matches('img, video, audio')) event.preventDefault();
            });
          }
          for (const medium of zone.querySelectorAll('video, audio')) {
            medium.setAttribute('controlslist', 'nodownload noremoteplayback');
            medium.setAttribute('disableremoteplayback', '');
            if (medium.matches('video')) medium.disablePictureInPicture = true;
          }
        }
      }
      setupIntro(m, d.textos || {}, model === 'red-vibrante' && peoniaDemo);
      mostrarInvitacionES();
      mountInvitationCalendar(d);
      const sections = connectVisual(t,d,model);
      const mode = demoId ? 'demo' : payload.tipo === 'evento' ? 'event' : 'template';
      const structure = editingView ? editableStructure(model,m._diseno,mode,!!safeUrl(m.sobre)) : undefined;
      listResources(t,d,m,structure,sections);
      startCountdown(d.fecha);
      wireRsvpModal();
      initObservers();
      $('loading').classList.add('hidden');
    }

    async function loadInvitation(query) {
      if (!query) return FALLBACK_SAMPLE;
      if (query.individual && !query.g && !query.a && !query.ga && !query.invitadoNombre) return {ok:false,error:'El enlace individual está incompleto.'};
      if (query.tipo !== 'plantilla') return window.consultarPanel(query);
      if (!query.id) throw Error('Esta demostración no está disponible.');
      let missingDemo=null;
      async function fetchDemo(id, route) {
        const response = await window.consultarPanel({tipo:query.tipo,id,preview:query.preview});
        if(response?.codigo==='DEMO_NO_EXISTE'||response?.error==='Plantilla no encontrada'){
          missingDemo={ok:false,error:'Esta demo no está disponible.'};return null;
        }
        if (response?.codigo === 'DEMO_OCULTA') return response;
        if (!response?.ok) return null;
        const modelId = response.demoId || response.plantilla?.id || id;
        return {...response,demoId:DEMO_REGISTRY.canonical(modelId),demoSourceId:modelId,rutaDemo:response.rutaDemo || route};
      }
      try {
        const formerIds = Object.keys(DEMO_ALIASES).filter(alias=>DEMO_ALIASES[alias]===query.id);
        const attempts = new Set([query.sourceId,query.id,...formerIds]);
        for (const id of attempts) {
          const result = await fetchDemo(id);
          if (result) return result;
        }
        // Older deployments accept sheet IDs only; use the public catalog to resolve new short URLs.
        if (!query.explicitId && !query.preview) {
          for (const [id,{rutaDemo}] of await publishedDemoRoutes()) {
            if (rutaDemo !== query.sourceId || attempts.has(id)) continue;
            const result = await fetchDemo(id,rutaDemo);
            if (result) return result;
            break;
          }
        }
      } catch (error) {
        if (query.preview) throw error;
      }
      if(missingDemo)return missingDemo;
      if (query.preview) throw Error('La vista previa de esta demo ya no está disponible.');
      if (query.id === 'ana-diego' && !query.preview) return window.anaDiegoDemo();
      if (query.id === 'blossom-oud' && !query.preview) return window.blossomOudDemo();
      // Respaldo local exclusivo de la demo: la plantilla privada no se modifica.
      if (query.id === 'nacar') {
        return {
          ok:true, tipo:'plantilla',
          plantilla:{id:'nacar',nombre:'Nácar',categoria:'Boda',
            descripcion:'Perlas, encaje, sobre animado y fotografía interactiva.',
            estilo:'editorial',fondo:'#f8f6f2',texto:'#3c4b5d',acento:'#cbb486',media:{}},
          datos:{nombre1:'Cornelia',nombre2:'James',tipo:'Wedding Day',
            fecha:'2027-05-20T16:30:00+02:00',fechaCorta:'20.05.2027',
            lugar:'Villa Aurelia',direccion:'Rome, Italy',
            vestimenta:'Formal Attire',regalos:'Your presence is our greatest gift.',
            despedida:'We cannot wait to celebrate with you.',
            rsvpLimite:'Please reply by May 1, 2027',
            cronograma:[{hora:'4:30 PM',nombre:'Welcome',detalle:'Drinks in the gardens'},
              {hora:'5:00 PM',nombre:'Ceremony',detalle:'We say I do'},
              {hora:'6:00 PM',nombre:'Cocktail Hour',detalle:'Aperitivo'},
              {hora:'8:00 PM',nombre:'Dinner',detalle:'Under the stars'},
              {hora:'10:30 PM',nombre:'Dancing',detalle:'Until late'}]}
        };
      }
      // Catálogo público descargado con el proyecto: seis demostraciones de boda.
      if (query.id === 'red-vibrante') {
        // Respaldo exclusivamente para la demo pública; nunca suplanta datos de clientes.
        return {
          ok: true, tipo: 'plantilla',
          plantilla: { id: 'red-vibrante', nombre: 'Red Vibrante', categoria: 'Boda premium',
            descripcion: 'Borgoña, flores rubí y ceremonia elegante.', estilo: 'red-vibrante',
            fondo: '#66021f', texto: '#fffaf8', acento: '#fffaf8', media: {} },
          datos: { nombre1: 'Viktor', nombre2: 'Paula', tipo: 'Wedding Day',
            fecha: '2027-07-10T16:15:00-05:00', fechaCorta: '10.07.27',
            lugar: 'Chateau de Paon', direccion: 'Petit Chemin de Saint-Gilles, 13200 Arles, France',
            despedida: 'Hope to see you there!',
            cronograma: [{hora:'16:00',nombre:'Wedding Ceremony'},{hora:'17:00',nombre:'Cocktail Hour'},
              {hora:'19:00',nombre:'Dinner'},{hora:'20:00',nombre:'Party'}] }
        };
      }
      if (query.id === 'theatre') {
        return {
          ok:true,tipo:'plantilla',
          plantilla:{id:'theatre',nombre:'Theatre',categoria:'Boda premium',
            descripcion:'Telón animado, monedas raspables y romance en tonos borgoña y marfil.',
            estilo:'theatre',fondo:'#FAF8F5',texto:'#5C2018',acento:'#a89367',media:{}},
          datos:{nombre1:'Sam',nombre2:'Sofía',tipo:'Nuestra boda',
            fecha:'2027-09-10T16:00:00+02:00',fechaCorta:'10 de septiembre de 2027',
            lugar:'Villa Medicea di Artimino',direccion:'Artimino, Florence, Italy',
            mapaUrl:'https://www.google.com/maps/search/?api=1&query=Villa+Medicea+di+Artimino',
            vestimenta:'Formal Attire',
            mensaje:'We invite you to celebrate the most special day of our lives.',
            despedida:'Thank you for celebrating with us.',
            whatsapp:'',googleFormUrl:''}
        };
      }
      if (query.id === 'fresco') {
        return {
          ok:true,tipo:'plantilla',
          plantilla:{id:'fresco',nombre:'Fresco',categoria:'Boda premium',
            descripcion:'Mediterráneo pintado a mano, sobre en video, cenefas y RSVP bilingüe.',
            estilo:'fresco',fondo:'#faf8f4',texto:'#2c3327',acento:'#566544',media:{}},
          datos:{nombre1:'Diana',nombre2:'Richard',tipo:'Wedding Day',
            fecha:'2027-07-27T17:30:00+02:00',fechaCorta:'Tuesday, 27 July 2027',
            lugar:'Son Bunyola',direccion:'Mallorca, España',
            mapaUrl:'https://www.google.com/maps/search/?api=1&query=Son+Bunyola+Mallorca',
            vestimenta:'Black Tie',
            rsvpLimite:'The favour of a reply is kindly requested by May 15, 2027.',
            despedida:'With Love, Diana & Richard',
            cronograma:[
              {hora:'17:00',nombre:'Guests Arrival & Welcome Drinks'},
              {hora:'17:30',nombre:'Ceremony'},
              {hora:'19:15',nombre:'Cocktail Hour'},
              {hora:'20:30',nombre:'Dinner'},
              {hora:'22:30',nombre:'Cake & Toasts'},
              {hora:'23:00',nombre:'First Dance'},
              {hora:'23:15',nombre:'Dancing under the Stars'},
              {hora:'02:00',nombre:'Goodnight'}
            ]}
        };
      }
      if (query.id === 'dolce-vita') {
        return {
          ok:true,tipo:'plantilla',
          plantilla:{id:'dolce-vita',nombre:'Dolce Vita',categoria:'Boda premium',
            descripcion:'Romance mediterráneo, sobre animado, fecha para raspar y nubes flotantes.',
            estilo:'dolce-vita',fondo:'#fffdfb',texto:'#3a3a3a',acento:'#64a0bd',media:{}},
          datos:{nombre1:'Alexa',nombre2:'Richard',tipo:'Wedding Day',
            fecha:'2027-09-14T17:00:00-05:00',fechaCorta:'14 September 2027',
            subtitulo:'are getting married!',lugar:'Casa del Mar',
            direccion:'Cancún, México',vestimenta:'Elegant summer dress code · pastel tones',
            rsvpLimite:'Please RSVP before August 30, 2027.',
            despedida:'Hope to see you there!',
            cronograma:[
              {hora:'16:30',nombre:'Opening of the doors'},
              {hora:'17:00',nombre:'Ceremony'},
              {hora:'18:00',nombre:'Cocktail and dancing time'},
              {hora:'20:00',nombre:'Dinner'},
              {hora:'21:00',nombre:'Party and Open Bar'},
              {hora:'23:00',nombre:'End of the celebration'}
            ]}
        };
      }
      if (query.id === 'odette') {
        return {
          ok:true,tipo:'plantilla',
          plantilla:{id:'odette',nombre:'Odette',categoria:'Boda premium',
            descripcion:'Bordados azul empolvado y cisnes inspirados en el Lago de los Cisnes.',
            estilo:'odette',fondo:'#c8ced2',texto:'#1a2a40',acento:'#b79a6c',media:{}},
          datos:{nombre1:'Waleed',nombre2:'Julia',tipo:'Wedding Day',
            fecha:'2026-09-29T15:30:00-03:00',fechaCorta:'September 29, 2026',
            lugar:'Mansão Alvite',direccion:'Santa Teresa, Rio de Janeiro',
            mapaUrl:'https://www.google.com/maps/search/?api=1&query=Mans%C3%A3o+Alvite+Rio+de+Janeiro',
            vestimenta:'Smart – Dress to Impress',
            regalos:'Your presence is the greatest gift.',
            despedida:'Waleed & Julia',
            cronograma:[{hora:'3:00 PM',nombre:'Welcome Drinks'},
              {hora:'4:00 PM',nombre:'Ceremony'},
              {hora:'5:00 PM',nombre:'Cocktail Hour'},
              {hora:'6:00 PM',nombre:'Dinner'},
              {hora:'11:00 PM',nombre:'End of Party'}]}
        };
      }
      if (query.id === 'eleganza') {
        return {
          ok:true, tipo:'plantilla',
          plantilla:{id:'eleganza',nombre:'Jardín de Como',categoria:'Boda',
            descripcion:'Elegancia italiana, marcos botánicos y celebración en el Lago de Como.',
            estilo:'eleganza',fondo:'#faf7f2',texto:'#3a3430',acento:'#4a3f3a',media:{}},
          datos:{nombre1:'Alessia',nombre2:'Matteo',tipo:'Día de Boda',
            fecha:'2027-09-12T17:00:00+02:00',fechaCorta:'12 de Septiembre, 2027',
            lugar:'Villa Cipressi',direccion:'Lago de Como, Italia',
            mapaUrl:'https://maps.google.com/?q=Villa+Cipressi+Lake+Como+Italy',
            vestimenta:'Etiqueta formal de jardín italiano',regalos:'Su presencia es el mejor regalo. Si desean contribuir a nuestra nueva vida juntos, aquí encontrarán los datos.',
            rsvpLimite:'Por favor confirmar antes del 1 de abril de 2027.',
            despedida:'Estamos felices de celebrar junto a ustedes.',
            cronograma:[
              {hora:'5:30 PM',nombre:'Recepción'},
              {hora:'6:00 PM',nombre:'Ceremonia'},
              {hora:'7:00 PM',nombre:'Cóctel'},
              {hora:'9:00 PM',nombre:'Cena'},
              {hora:'11:30 PM',nombre:'Baile'}
            ]}
        };
      }
      if (query.id === 'the-sacred-garden') {
        return {
          ...FALLBACK_SAMPLE,
          plantilla: {
            ...FALLBACK_SAMPLE.plantilla,
            media: {
              ...SG_ASSETS,
              sobre: window.nsSiteUrl('inv/assets/uploads/the-sacred-garden/20261122-233425-a4bc00c1-sobre-beige-con-sello-de-cera-roja-a-e.png'),
              video: window.nsSiteUrl('inv/assets/uploads/multimedia/20261122-233206-2193ef39-20261122-224925-envelope_flaps_unfold_revealing_-_0f191339.mp4'),
              videoHero: window.nsSiteUrl('inv/assets/uploads/eventos/20261123-003755-698f8ba0-fondo-.mp4'),
              caligrafia: window.nsSiteUrl('inv/assets/uploads/the-sacred-garden/20261122-235527-00eee4e2-con_la_bendicion_de_jehova_transparente.webp'),
              lugar: window.nsSiteUrl('inv/assets/uploads/eventos/20261123-003710-135f1b38-salon_del_reino.webp')
            }
          }
        };
      }
      const publicIds = new Set(['perla-nacar', 'encaje-marfil', 'vitral-floral', 'villa-toscana', 'costa-azul', 'gala-terciopelo']);
      if (publicIds.has(query.id)) {
        const response = await fetch(window.nsSiteUrl('assets/demos-coleccion-lujo.json'), {cache: 'no-cache'});
        if (response.ok) {
          const demos = await response.json();
          if (Object.prototype.hasOwnProperty.call(demos, query.id)) return demos[query.id];
        }
      }
      throw Error('Esta demostración no está disponible.');
    }

    function mountAttendance(config) {
      if (!config?.url) return;
      const url = new URL(config.url);
      if (url.origin !== 'https://script.google.com' ||
          !/^\/macros\/s\/[\w-]+\/exec$/.test(url.pathname)) return;

      const dialog = document.createElement('dialog');
      dialog.setAttribute('aria-label', 'Confirma tu asistencia');
      dialog.className = 'attendance-dialog';
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'attendance-close';
      close.setAttribute('aria-label', 'Cerrar');
      close.textContent = '×';
      close.addEventListener('click', () => dialog.close());
      const frame = document.createElement('iframe');
      frame.title = 'Formulario de confirmación de asistencia';
      frame.referrerPolicy = 'no-referrer';
      frame.className = 'attendance-frame';
      const actions = document.createElement('div');
      actions.className = 'attendance-actions';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.className = 'attendance-reload';
      retry.textContent = 'Recargar formulario';
      retry.addEventListener('click', () => {
        const refreshed = new URL(url);
        refreshed.searchParams.set('_', Date.now().toString(36));
        frame.src = refreshed.href;
      });
      actions.append(retry, close);
      dialog.append(actions,frame);
      document.body.append(dialog);

      function openForm() {
        if (!frame.hasAttribute('src')) frame.src = url.href;
        if (!dialog.open) dialog.showModal();
      }
      const attendanceButtons = '#open-rsvp, #openSealBtn, #openCueBtn, #openUniRsvp, #openUniRsvpBtn';
      document.addEventListener('click', event => {
        const target = event.target;
        const link = target.closest?.('a[href]');
        if (link?.href !== url.href && !target.closest?.(attendanceButtons)) return;
        event.preventDefault();
        event.stopPropagation();
        openForm();
      },true);
      if (!document.querySelector(attendanceButtons) &&
          ![...document.links].some(link => link.href === url.href)) {
        const section = document.createElement('section');
        Object.assign(section.style, {padding:'1.5rem',textAlign:'center'});
        const heading = document.createElement('h2');
        heading.textContent = config.nombre ? config.nombre + ', confirma tu asistencia' : 'Confirma tu asistencia';
        const button = document.createElement('button');
        button.className = 'sg-pill-btn';
        button.type = 'button';
        button.textContent = 'Responder invitación';
        button.addEventListener('click',openForm);
        section.append(heading,button);
        (document.querySelector('main') || document.body).append(section);
      }
    }

    if (!editingView) {
      const params = new URLSearchParams(location.search);
      const usaFragmento = params.has('para') || !(params.has('t') || params.has('token') || params.has('demo'));
      if (usaFragmento) {
        window.addEventListener('hashchange', () => {
          const loading = $('loading');
          loading.hidden = false;
          loading.style.display = '';
          location.reload();
        });
      }
    }
    // A public demo may be tried with local data only. Nothing is submitted to
    // Apps Script, written to a template, or included in the invitation URL.
    function demoTrialName(value){
      const text=String(value??'').normalize('NFC').trim().replace(/\s+/g,' ');
      return text.length<=60&&/^[\p{L}\p{M}][\p{L}\p{M} .’'-]*$/u.test(text)?text:'';
    }
    function demoTrialDate(value){
      const date=String(value||'');
      if(!/^(19\d{2}|20\d{2}|2100)-\d{2}-\d{2}$/.test(date))return '';
      const d=new Date(date+'T00:00:00Z');
      return Number.isFinite(+d)&&d.toISOString().slice(0,10)===date?date:'';
    }
    function demoTrialPhoto(value){
      return typeof value==='string'&&value.length<650000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(value)?value:'';
    }
    function trialKey(payload){
      return 'nys-demo-local-v1:'+String(payload.demoSourceId||payload.demoId||'').replace(/[^A-Za-z0-9_-]/g,'').slice(0,100);
    }
    function readTrial(key){
      try{
        const input=JSON.parse(sessionStorage.getItem(key)||'null');
        if(!input||typeof input!=='object')return null;
        const name1=demoTrialName(input.name1),date=demoTrialDate(input.date);
        if(!name1||!date)return null;
        return {name1,name2:demoTrialName(input.name2),date,photo:demoTrialPhoto(input.photo)};
      }catch{return null;}
    }
    function applyDemoTrial(payload,trial){
      if(!trial)return payload;
      const original=payload.datos||{},d={...original};
      d.nombre1=trial.name1;d.nombre2=trial.name2;
      const suffix=/T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})?$/.exec(String(original.fecha||''))?.[0]||'T16:00:00-05:00';
      d.fecha=trial.date+suffix;
      const [year,month,day]=trial.date.split('-');
      const short=/^\d{1,2}([./-])\d{1,2}\1(\d{2}|\d{4})$/.exec(String(original.fechaCorta||''));
      d.fechaCorta=short?[day,month,short[2].length===2?year.slice(-2):year].join(short[1]):
        new Intl.DateTimeFormat('es-PE',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(trial.date+'T00:00:00Z'));
      for(const joiner of [' & ',' y ',' + ']){
        if(original.nombre2&&original.despedida===original.nombre1+joiner+original.nombre2)d.despedida=[d.nombre1,d.nombre2].filter(Boolean).join(joiner);
      }
      return {...payload,datos:d};
    }
    async function prepareLocalPhoto(file){
      if(!file||!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>12*1024*1024)throw Error('Selecciona JPG, PNG o WebP de hasta 12 MB.');
      const url=URL.createObjectURL(file);
      try{
        const image=await new Promise((resolve,reject)=>{
          const img=new Image();
          img.onload=()=>resolve(img);img.onerror=()=>reject(Error('No se pudo leer la fotografía.'));
          img.src=url;
        });
        if(!image.naturalWidth||!image.naturalHeight)throw Error('Fotografía inválida.');
        const canvas=document.createElement('canvas');
        let scale=Math.min(1,1200/Math.max(image.naturalWidth,image.naturalHeight));
        for(let attempt=0;attempt<5;attempt++){
          canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
          canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
          const ctx=canvas.getContext('2d');
          if(!ctx)throw Error('El navegador no puede preparar la fotografía.');
          ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0,canvas.width,canvas.height);
          const result=canvas.toDataURL('image/jpeg',.78-attempt*.08);
          if(demoTrialPhoto(result))return result;
          scale*=.8;
        }
        throw Error('La fotografía es demasiado grande para la vista temporal.');
      }finally{URL.revokeObjectURL(url);}
    }
    function mountTrialPhoto(trial){
      const photo=demoTrialPhoto(trial?.photo);
      if(!photo)return;
      const root=$('root');
      const existing=[...root.querySelectorAll('img[data-odette-gallery-photo],img[data-rv-gallery-photo]')].find(el=>!el.hidden&&!el.closest('[hidden]')&&el.style.display!=='none');
      if(existing){
        existing.removeAttribute('srcset');existing.removeAttribute('data-fallback');existing.src=photo;
        existing.alt='Tu fotografía de prueba';return;
      }
      // Do not replace arbitrary foto1/foto2 slots: some are dress-code
      // artwork or other illustrations. Use a dedicated local photo instead.
      const section=document.createElement('section');section.className='ns-demo-trial-photo';
      section.style.cssText='margin:0 auto;padding:30px 24px 56px;width:100%;max-width:540px;text-align:center;background:var(--bg);color:var(--ink);';
      const heading=document.createElement('h2');heading.textContent='Nuestros recuerdos';
      heading.style.cssText='font:600 25px var(--font-display,Georgia,serif);margin:0 0 16px;';
      const img=document.createElement('img');img.src=photo;img.alt='Tu fotografía de prueba';img.draggable=false;
      img.style.cssText='width:min(100%,320px);max-height:420px;object-fit:contain;margin:auto;border-radius:16px;';
      const hint=document.createElement('p');hint.textContent='Fotografía temporal de la demostración';
      hint.style.cssText='font:12px system-ui,sans-serif;margin-top:12px;opacity:.8;';
      section.append(heading,img,hint);
      const modelRoot=root.querySelector('.odette-root,.nacar-root,.eleganza-root,.rv-root,.sg-root')||root;
      modelRoot.append(section);
    }
    function mountDemoTrial(payload,key,trial){
      if(editingView||payload.tipo!=='plantilla'||!payload.demoId)return;
      const button=document.createElement('button');
      button.className='ns-trial-launch';button.type='button';button.textContent=trial?'Editar mi prueba':'Probar mis datos';
      const dialog=document.createElement('dialog');dialog.className='ns-trial-dialog';dialog.setAttribute('aria-labelledby','ns-trial-title');
      dialog.innerHTML='<form class="ns-trial-form"><header><div><small>NYS ATELIER · DEMOSTRACIÓN</small><h2 id="ns-trial-title">Imagínala con tus datos</h2></div><button type="button" data-close aria-label="Cerrar">×</button></header><p>Prueba nombres, fecha y una fotografía. No se modifica el diseño original ni se publica una invitación.</p><label>Nombre principal<input name="name1" maxlength="60" required autocomplete="off"></label><label>Segundo nombre (opcional)<input name="name2" maxlength="60" autocomplete="off"></label><label>Fecha del evento<input name="date" type="date" min="1900-01-01" max="2100-12-31" required></label><label>Fotografía de prueba (opcional)<input name="photo" type="file" accept="image/jpeg,image/png,image/webp"></label><label class="ns-trial-remove" hidden><input name="removePhoto" type="checkbox"> Quitar la fotografía anterior</label><small>Tu prueba se guarda únicamente en esta pestaña. Los archivos no se suben a nuestro servidor.</small><p role="status" class="ns-trial-status" aria-live="polite"></p><button class="ns-trial-primary" type="submit">Ver mi demostración</button><button class="ns-trial-reset" type="button" data-reset>Restaurar demo original</button></form>';
      if(typeof dialog.showModal!=='function')return;
      const form=dialog.querySelector('form'),status=dialog.querySelector('[role=status]'),d=payload.datos||{};
      const field=name=>form.elements.namedItem(name);
      field('name1').value=trial?.name1||String(d.nombre1||'').slice(0,60);
      field('name2').value=trial?.name2??String(d.nombre2||'').slice(0,60);
      field('date').value=trial?.date||demoTrialDate(String(d.fecha||'').slice(0,10));
      dialog.querySelector('.ns-trial-remove').hidden=!trial?.photo;
      dialog.querySelector('[data-reset]').hidden=!trial;
      function clearOpenFlag(){
        const params=new URLSearchParams(location.search);params.delete('personalizar');
        history.replaceState(history.state,'',location.pathname+(params.size?'?'+params.toString():'')+location.hash);
      }
      function close(){dialog.close();}
      button.addEventListener('click',()=>{if(!dialog.open)dialog.showModal();});
      dialog.querySelector('[data-close]').onclick=close;
      dialog.querySelector('[data-reset]').onclick=()=>{
        try{sessionStorage.removeItem(key);clearOpenFlag();location.reload();}
        catch{status.textContent='No se pudo borrar la prueba local.';}
      };
      form.addEventListener('submit',async event=>{
        event.preventDefault();
        const submit=form.querySelector('[type=submit]'),name1=demoTrialName(field('name1').value),raw2=field('name2').value.trim(),name2=demoTrialName(raw2),date=demoTrialDate(field('date').value);
        if(!name1||(raw2&&!name2)||!date){status.textContent='Revisa los nombres y la fecha. Usa letras, espacios, puntos, guiones o apóstrofes.';return;}
        submit.disabled=true;status.textContent='Preparando tu vista de prueba…';
        try{
          let photo=field('removePhoto').checked?'':trial?.photo||'';
          if(field('photo').files[0])photo=await prepareLocalPhoto(field('photo').files[0]);
          sessionStorage.setItem(key,JSON.stringify({name1,name2,date,photo}));
          clearOpenFlag();location.reload();
        }catch(error){status.textContent=error.name==='QuotaExceededError'?'No hay espacio para esta fotografía en la pestaña. Prueba otra más pequeña.':error.message||'No se pudo preparar la prueba.';submit.disabled=false;}
      });
      dialog.addEventListener('close',clearOpenFlag);
      const back=document.createElement('a');
      back.className='ns-demo-return';
      back.href=window.nsSiteUrl('catalogo.html');
      back.textContent='← Volver al catálogo';
      document.body.append(back,button,dialog);
      if(new URLSearchParams(location.search).get('personalizar')==='1'){
        clearOpenFlag();dialog.showModal();
      }
    }
    (async () => {
      if(editingView){
        window.addEventListener('message',async function init(e){
          if(e.source!==parent || !trustedPanelOrigin(e.origin) || e.data?.type!=='atelier-init' || !e.data.payload)return;
          window.removeEventListener('message',init);panelOrigin=e.origin;
          vistaInvitado=Boolean(e.data.prueba);
          inlineNacarEditor = e.data.inlineNacarEditor === true;
          integratedInspector = e.data.integratedInspector === true;
          previewRevision=e.data.revision;
          supportsGestures=e.data.gestures===true;
          document.documentElement.classList.add('atelier-phone-preview');
          try {
            await renderAll(e.data.payload);
            if(vistaInvitado){
              const direct=e.data.payload.plantilla?.media?._diseno?.apertura==='directa';
              sendPanel('atelier-view',{status:direct?'Modo invitado':'Modo invitado · toca para abrir',ready:true,guest:true});
            }else showEditorSection(!e.data.interior,Boolean(e.data.end));
          }catch(error){sendPanel('atelier-view',{status:'Error al abrir la invitación: '+error.message,ready:false});}
        });
        return;
      }
      const q = getQuery();
      if (q?.tipo === 'plantilla' && !q.preview) {
        const publicModels = {'jardin-de-como':'eleganza', 'peonia-carmesi':'red-vibrante'};
        const model = publicModels[q.id] || q.id;
        if (Object.hasOwn(invitationAssets, model)) loadModelAssets(model).catch(() => {});
      }
      try {
        const data = await loadInvitation(q);
        if (!data || !data.ok) throw Error(data?.error || 'Invitación no encontrada');
        if (q?.tipo === 'plantilla') {
          data.demoId ||= q.id;
          void updateDemoAddress(data);
        }
        const demoTrialEnabled=q?.tipo==='plantilla'&&!q.preview&&data.tipo==='plantilla'&&Boolean(data.demoId);
        const key=demoTrialEnabled?trialKey(data):'';
        const trial=demoTrialEnabled?readTrial(key):null;
        await renderAll(trial?applyDemoTrial(data,trial):data);
        if(demoTrialEnabled){
          try{mountTrialPhoto(trial);mountDemoTrial(data,key,trial);}catch(error){console.warn('No se pudo activar la personalización temporal.',error);}
        }
        if (q?.tipo === 'evento') mountAttendance(data.confirmacion);
      } catch (err) {
        showError(err.message, q?.tipo === 'evento');
      }
    })();

function atelierLayers(nodes,select,commit,showSection,edits,fonts,panelOrigin,context,replaceMedia,choose,selection,redraw,command,integratedInspector=false) {
  const host=document.createElement('div');
  host.dataset.atelierLayers='';
  host.style.cssText='position:fixed;right:10px;top:12px;z-index:2147483646';
  const ui=host.attachShadow({mode:'open'});
  ui.innerHTML=`<style>
    :host{font:14px/1.4 system-ui;color:#362726;letter-spacing:0;text-align:left}
    *{box-sizing:border-box} [hidden]{display:none!important}
    button,input,select,textarea{border:1px solid #e5dbd3;border-radius:10px;padding:9px;font:inherit;color:inherit;background:white;min-width:0;max-width:100%}
    button,select{cursor:pointer}button:hover,button[aria-pressed=true]{background:#f4e4df;color:#691832}
    :focus-visible{outline:2px solid #a17230;outline-offset:1px}
    #toggle{float:right;display:flex;align-items:center;min-height:38px;padding:8px 15px;font-weight:600;background:#60182b;color:white;font-weight:600;box-shadow:0 3px 14px #34172026}
    section,aside{background:#fffcf9;border:1px solid #dfd6cd;box-shadow:0 9px 35px #29151c30;border-radius:16px;padding:10px;overflow:auto;overscroll-behavior:contain}
    section{clear:both;width:min(90vw,350px);max-height:calc(100vh - 105px)}
    nav,.row,header,footer{display:flex;align-items:center;gap:5px}
    #search,textarea{width:100%;margin:6px 0}
    nav select,.pick,header strong{flex:1}
    .row{margin:6px 0;border-radius:11px;background:#fff;border:1px solid #eadfd7}
    .row.active{border-color:#8a4355;background:#fbefec}
    .row.drop-above{box-shadow:0 -3px 0 #a62b63}
    .row.drop-below{box-shadow:0 3px 0 #a62b63}
    .grip{cursor:grab!important;padding:8px 5px!important;color:#946378!important}
    .grip:active{cursor:grabbing!important}
    #library{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:8px 0}
    #library button{display:grid;gap:5px;text-align:left;min-width:0}
    #library img{width:100%;height:85px;object-fit:contain;background:#f6eee5;border-radius:6px}
    #library small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    #library-tools{display:grid;gap:5px;margin:6px 0}
    #library-tools input,#library-tools select{width:100%}
    #page-tools{display:grid;gap:7px;background:#f7efe8;border:1px solid #e9d7cb;border-radius:10px;padding:8px;margin:6px 0}
    #page-tools label{display:grid;gap:4px}
    #page-tools button{font-size:12px}
    #page-order-list{display:grid;gap:3px;max-height:160px;overflow:auto}
    .page-entry{display:flex;align-items:center;gap:3px;padding:3px;border-radius:6px;background:white;cursor:grab}
    .page-entry button{flex:1;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .page-entry[data-current]{outline:1px solid #a05b6d}
    .page-entry[data-drop]{box-shadow:inset 0 2px #a62b63}
    #pages{display:flex;align-items:center;gap:5px;margin:6px 0}
    #pages select{flex:1}
    .row button{border:0;background:transparent}
    .row button:hover{background:#f4e4df}
    .row img{width:34px;height:40px;object-fit:contain;margin-left:5px}
    .pick{text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600}
    small{display:block;color:#835f4b;font-size:12px;font-weight:400}
    aside{position:fixed;bottom:10px;left:50%;transform:translateX(-50%);width:min(96vw,490px);max-height:45vh;padding:7px}
    header{padding-left:6px}header strong{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    footer{flex-wrap:wrap;justify-content:center;background:#352526;color:white;border-radius:12px;padding:4px}
    footer button{background:transparent;border:0;padding:7px 9px;font-size:13px}
    #fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:6px 2px}
    label{font-size:12px}label input,label select{width:100%;display:block;font-size:14px;padding:6px;height:35px}
    textarea,.wide{grid-column:1/-1}
  </style>
  <button id="insert" style="float:right;margin-left:4px;background:#fff7ed;color:#61162a;padding:8px 11px" aria-label="Añadir elemento">＋ Añadir</button><button id="toggle" aria-expanded="false">▱ Capas</button>
  <section hidden>
    <div id="create" style="display:flex;gap:4px;margin:0 0 8px;flex-wrap:wrap"><button data-type="text">＋ Texto</button><button data-type="photo">Imagen</button><button data-type="video">Video</button><button id="reuse" type="button">Biblioteca</button></div>
    <div id="selection-tools" style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px"><button id="marquee-select" type="button">Seleccionar por área</button><button id="multi-select" type="button" aria-pressed="false">Selección múltiple</button></div>
    <div id="library-tools" hidden><select id="library-scope" aria-label="Origen de recursos"><option value="current">Diseño actual</option><option value="all">Colecciones locales</option><option value="external">Decoraciones externas del catálogo</option></select><select id="library-category" aria-label="Colección" hidden><option value="">Todas las colecciones</option></select><input id="library-search" type="search" placeholder="Buscar marco, flor, video…" aria-label="Buscar recurso"><small id="library-status" role="status"></small></div>
    <div id="library" hidden></div>
    <div id="pages"><button id="prev-section" aria-label="Sección anterior">‹</button><select id="jump" aria-label="Ir a sección"></select><button id="next-section" aria-label="Siguiente sección">›</button><button id="manage-pages" type="button" title="Gestionar secciones">Secciones</button></div>
    <div style="display:flex;gap:5px;flex-wrap:wrap;margin:0 0 7px">
      <button id="copy-layers" type="button">Copiar capas</button>
      <button id="paste-layers" type="button">Pegar en sección</button>
    </div>
    <div id="page-tools" hidden></div>
    <button id="blocks-toggle" type="button" aria-expanded="false">Bloques reutilizables</button>
    <div id="blocks-tools" hidden></div>
    <div style="display:flex;gap:5px;margin:0 0 7px"><button id="undo" title="Deshacer último cambio">↶ Deshacer</button><button id="redo" title="Rehacer">↷ Rehacer</button></div>
    <small style="margin:0 0 7px">Ctrl o ⌘ + clic selecciona varias capas. Arrastra ↻ para girar; Shift ajusta a 15°. Alt desactiva guías.</small>
    <nav><select id="group" aria-label="Sección"><option value="">Todas las secciones</option></select>
    <select id="kind" aria-label="Tipo"><option value="">Todo</option><option>Textos</option><option>Imágenes</option><option>Videos</option><option>Iconos</option><option>Ocultas</option><option>Bloqueadas</option></select></nav>
    <input id="search" type="search" placeholder="Buscar una capa" aria-label="Buscar una capa">
    <small id="layer-status" role="status"></small><main></main>
  </section>
  <aside hidden><header><strong></strong><button id="close" aria-label="Cerrar herramientas">×</button></header>
  <footer></footer><div id="fields" hidden></div></aside>`;
  const get=s=>ui.querySelector(s), list=get('main'), panel=get('section'), bar=get('aside'), fields=get('#fields');
  const make=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;return el;};
  const state=el=>edits[el.dataset.visualKey]||{};
  const group=el=>el.closest('#weiOverlay')?'Sobre':el.closest('[data-atelier-section]')?.dataset.atelierSection||'Interior';
  const kind=item=>item.el.matches('video')?'Videos':item.el.hasAttribute('data-odette-icon')?'Iconos':item.media?'Imágenes':'Textos';
  const name=item=>(item.words.map(n=>n.textContent).join(' ').trim()||item.original||item.el.alt||item.el.getAttribute('aria-label')||(item.el.matches('video')?'Video '+((item.el.id==='bgVideo'||['absolute','fixed'].includes(getComputedStyle(item.el).position))?'de fondo · '+group(item.el):group(item.el)):'')||({Iconos:'Icono',Imágenes:'Imagen o fondo',Videos:'Video',Textos:'Texto'})[kind(item)]).slice(0,85);
  const order=el=>Number.isFinite(state(el).layerOrder)?state(el).layerOrder:(parseInt(getComputedStyle(el).zIndex,10)||0);
  const entries=()=>[...nodes.values()].filter(item=>item.el.isConnected);
  for(const title of new Set(entries().map(item=>group(item.el)))) get('#group').append(make('option',title));
  let selected=null,draggedLayer=null,multiSelect=false;
  const multiButton=get('#multi-select');
  multiButton.onclick=()=>{
    multiSelect=!multiSelect;
    multiButton.setAttribute('aria-pressed',String(multiSelect));
    multiButton.textContent=multiSelect?'Terminar selección':'Selección múltiple';
    if(!multiSelect)open(false);
  };
  get('#marquee-select').onclick=()=>{open(false);command('marquee');};
  let pageItems=[],activePage=null,dragPage=null;
  function drawBlocks(){
    const container=get('#blocks-tools');
    container.replaceChildren();
    for(const [index,block] of command('reusableList').entries()){
      const row=make('div','');row.className='row';
      const apply=make('button','Agregar '+block.title);
      apply.onclick=()=>{
        const area=command('pageFromBlock',index);
        if(area){refreshPages(area);open(false);}
        else get('#layer-status').textContent='No se pudo añadir el bloque. Revisa el límite de secciones.';
      };
      row.append(apply);
      if(block.id){
        const remove=make('button','Quitar');remove.setAttribute('aria-label','Quitar bloque '+block.title+' de mi biblioteca');
        remove.onclick=()=>{if(command('reusableRemove',block.id))drawBlocks();};
        row.append(remove);
      }
      container.append(row);
    }
    const active=pageItems.find(page=>page.area===activePage);
    if(active?.added){
      const save=make('button','Guardar sección como bloque');
      save.onclick=()=>{
        const saved=command('reusableSave',active.area);
        if(saved)drawBlocks();
        get('#layer-status').textContent=saved?'Sección guardada en este navegador.':'Añade capas a la sección y revisa el almacenamiento de tu navegador.';
      };
      container.append(save);
    }
  }
  get('#blocks-toggle').onclick=()=>{
    const box=get('#blocks-tools');
    box.hidden=!box.hidden;
    get('#blocks-toggle').setAttribute('aria-expanded',String(!box.hidden));
    if(!box.hidden)drawBlocks();
  };
  function refreshPages(area=activePage){
    pageItems=command('sections')||[];
    const index=Math.max(0,pageItems.findIndex(p=>p.area===area));
    activePage=pageItems[index]?.area||null;
    const selectBox=get('#jump');selectBox.replaceChildren();
    pageItems.forEach((p,i)=>{
      const opt=make('option',(i+1)+' · '+p.label+(p.hidden?' (oculta)':''));opt.value=String(i);selectBox.append(opt);
    });
    selectBox.value=String(index);
    get('#prev-section').disabled=index===0;get('#next-section').disabled=index>=pageItems.length-1;
    if(!get('#page-tools').hidden)drawPageTools();
    if(!get('#blocks-tools').hidden)drawBlocks();
  }
  function jump(index){
    if(!pageItems.length)return;
    const i=Math.max(0,Math.min(pageItems.length-1,index)),p=pageItems[i];
    refreshPages(p.area);
    if(!p.hidden){if(get('#page-tools').hidden)open(false);command('jump',p.area);}
  }
  function drawPageTools(){
    const box=get('#page-tools'),p=pageItems.find(x=>x.area===activePage);
    box.replaceChildren();
    const action=(label,fn,disabled=false)=>{
      const b=make('button',label);b.type='button';b.disabled=disabled;b.onclick=fn;box.append(b);return b;
    };
    action('＋ Nueva sección',()=>{
      const area=command('pageCreate');
      if(area){refreshPages(area);draw();}else get('#layer-status').textContent='Límite de 24 secciones nuevas.';
    });
    const listBox=make('div','');listBox.id='page-order-list';
    for(const item of pageItems){
      const row=make('div','');row.className='page-entry';row.toggleAttribute('data-current',item.area===activePage);
      row.draggable=item.canMove;
      const label=make('button',(item.canMove?'⠿ ':'')+item.label+(item.hidden?' · oculta':''));label.type='button';
      label.onclick=()=>jump(pageItems.indexOf(item));row.append(label);
      row.ondragstart=e=>{dragPage=item.area;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain','section');};
      row.ondragend=()=>{dragPage=null;listBox.querySelectorAll('[data-drop]').forEach(n=>n.removeAttribute('data-drop'));};
      row.ondragover=e=>{if(dragPage&&dragPage!==item.area&&item.canMove){e.preventDefault();row.setAttribute('data-drop','');}};
      row.ondragleave=()=>row.removeAttribute('data-drop');
      row.ondrop=e=>{
        e.preventDefault();row.removeAttribute('data-drop');
        if(!dragPage||dragPage===item.area)return;
        const area=dragPage,bounds=row.getBoundingClientRect();dragPage=null;
        if(command('pageMove',{area,target:item.area,before:e.clientY<bounds.top+bounds.height/2}))refreshPages(area);
        else get('#layer-status').textContent='Solo se pueden ordenar secciones del mismo contenedor.';
      };
      listBox.append(row);
    }
    box.append(listBox);
    if(!p?.editable){box.append(make('small','La apertura y los contenedores especiales conservan su estructura original.'));return;}
    function patch(value){
      if(command('pagePatch',{area:p.area,patch:value})){refreshPages(p.area);draw();}
    }
    const field=(title,type,value,onChange)=>{
      const label=make('label',title),input=make('input','');input.type=type;input.value=String(value);
      input.onchange=()=>onChange(input);label.append(input);box.append(label);return input;
    };
    const title=field('Nombre de sección','text',p.label,input=>patch({pageTitle:input.value.trim().slice(0,90)}));title.maxLength=90;
    const height=field('Altura mínima (px; 0 = original)','number',p.height,input=>{
      if(input.value!==''&&input.checkValidity())patch({pageHeight:Number(input.value)===0?0:Math.max(180,Number(input.value))});
    });height.min=0;height.max=1800;height.step=1;
    field('Color de fondo','color',/^#[a-f0-9]{6}$/i.test(p.bg)?p.bg:'#fff9ef',input=>patch({pageBg:input.value}));
    action('Restaurar altura y fondo',()=>patch({pageHeight:0,pageBg:'none'}));
    action(p.hidden?'Mostrar sección':'Ocultar sección',()=>patch({hidden:!p.hidden}));
    action('↑ Subir sección',()=>{if(command('pageMove',{area:p.area,direction:-1}))refreshPages(p.area);},!p.canMove);
    action('↓ Bajar sección',()=>{if(command('pageMove',{area:p.area,direction:1}))refreshPages(p.area);},!p.canMove);
    if(p.added){
      action('Duplicar sección añadida',()=>{
        const area=command('pageDuplicate',p.area);
        if(area){refreshPages(area);draw();}
      });
      action('Eliminar sección añadida',()=>{
        if(!window.confirm('¿Quitar esta sección? Puedes recuperar el cambio con Deshacer.'))return;
        if(command('pagePatch',{area:p.area,patch:{removed:true}})){refreshPages();draw();}
      });
    }
    box.append(make('small','El orden solo cambia entre secciones hermanas. Los cambios se conservan al guardar con Código.gs v5.8.'));
  }
  get('#jump').onchange=()=>jump(Number(get('#jump').value));
  get('#prev-section').onclick=()=>jump(Number(get('#jump').value)-1);
  get('#next-section').onclick=()=>jump(Number(get('#jump').value)+1);
  get('#manage-pages').onclick=()=>{const box=get('#page-tools');box.hidden=!box.hidden;refreshPages();};
  refreshPages();
  function drawLibrary(){
    const library=get('#library');library.replaceChildren();
    const seen=new Set();
    const query=get('#library-search').value.trim().toLocaleLowerCase('es');
    const scope=get('#library-scope').value,category=get('#library-category');
    category.hidden=scope==='current';
    if(scope!=='current'){
      const available=(command('catalogLibrary')||[]).filter(item=>Boolean(item.external)===(scope==='external'));
      const prior=category.value;
      category.replaceChildren(make('option','Todas las colecciones'));category.firstChild.value='';
      for(const name of [...new Set(available.map(x=>x.category))].sort())category.append(make('option',name));
      category.value=[...category.options].some(o=>o.value===prior)?prior:'';
      const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
      const matches=available.filter(item=>(!category.value||item.category===category.value)&&normalize([item.name,item.category,item.video?'video':'imagen'].join(' ')).includes(normalize(query)));
      get('#library-status').textContent=matches.length+' recursos · '+(scope==='external'?'archivos externos sujetos a disponibilidad y autorización de uso':'colecciones locales, sin archivos de clientes');
      for(const item of matches){
        const b=make('button','');b.type='button';
        if(!item.video){
          const img=make('img','');img.alt='';img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';
          img.addEventListener('error',()=>{img.hidden=true;b.prepend(make('small','Vista previa no disponible'));b.disabled=true;},{once:true});
          img.src=item.external?item.path:window.nsSiteUrl(item.path);b.append(img);
        }
        else b.append(make('span','▷ Video'));
        b.append(make('small',item.name),make('small',item.category));b.title='Añadir '+item.name;
        b.onclick=()=>{open(false);command('reuseCatalog',item.path);};library.append(b);
      }
      return;
    }
    let count=0;
    for(const item of entries()){
      const el=item.el;
      if(!item.media||!el.matches('img,video'))continue;
      const src=item.getSource?.()||el.currentSrc||el.getAttribute('src');
      if(!src||seen.has(src)||![name(item),src,group(el)].join(' ').toLocaleLowerCase('es').includes(query))continue;
      seen.add(src);count++;
      const b=make('button','');
      if(el.matches('img')){
        const img=make('img','');img.src=src;img.alt='';img.loading='lazy';b.append(img);
      }else b.append(make('span','▷ Video'));
      const label=make('small',name(item));b.append(label);b.title='Añadir copia · '+name(item);
      b.onclick=()=>{open(false);command('reuse',el.dataset.visualKey);};library.append(b);
    }
    get('#library-status').textContent=count+' recursos del diseño';
    if(!library.children.length)library.append(make('small','No hay imágenes o videos que coincidan.'));
  }
  get('#reuse').onclick=()=>{
    const library=get('#library');library.hidden=!library.hidden;
    get('#library-tools').hidden=library.hidden;
    if(!library.hidden)drawLibrary();
  };
  get('#library-search').oninput=drawLibrary;
  get('#library-scope').onchange=()=>{get('#library-category').value='';drawLibrary();};
  get('#library-category').onchange=drawLibrary;
  function open(value){
    host.toggleAttribute('data-list-open',value);
    redraw();
    panel.hidden=!value;bar.hidden=integratedInspector||value||!selected;
    get('#toggle').textContent=value?'Cerrar capas':'▱ Capas';
    get('#toggle').setAttribute('aria-expanded',String(value));
    if(value){
      get('#paste-layers').disabled=!command('hasCopiedLayers');
      refreshPages();draw();if(!get('#library').hidden)drawLibrary();}else if(selected)activate(selected);
  }
  function draw(){
    const groupBox=get('#group'),previous=groupBox.value;
    groupBox.replaceChildren(make('option','Todas las secciones'));groupBox.firstChild.value='';
    for(const title of new Set(entries().map(item=>group(item.el))))groupBox.append(make('option',title));
    groupBox.value=[...groupBox.options].some(o=>o.value===previous)?previous:'';
    const query=get('#search').value.trim().toLocaleLowerCase('es'), filter=get('#kind').value, section=groupBox.value;
    const y=list.scrollTop;
    list.replaceChildren();
    const matches=entries().filter(item=>{
      const el=item.el;
      if(section&&group(el)!==section)return false;
      if(filter==='Ocultas'?!el.hasAttribute('data-atelier-hidden'):filter==='Bloqueadas'?!state(el).locked:filter&&filter!==kind(item))return false;
      return [name(item),group(el),kind(item)].join(' ').toLocaleLowerCase('es').includes(query);
    });
    matches.sort((a,b)=>order(b.el)-order(a.el)||((a.el.compareDocumentPosition(b.el)&Node.DOCUMENT_POSITION_FOLLOWING)?1:-1));
    for(const item of matches){
      const el=item.el, label=name(item), hidden=el.hasAttribute('data-atelier-hidden');
      const row=make('div',''), pick=make('button',''), eye=make('button',hidden?'Mostrar':'Ocultar');
      row.className='row'+(selection.has(el)?' active':'');
      if(!state(el).locked&&!state(el).studioGroup){
        const grip=make('button','⠿');grip.className='grip';grip.draggable=true;
        grip.title='Arrastra para cambiar el orden entre capas hermanas';
        grip.setAttribute('aria-label',grip.title+' · '+label);
        grip.ondragstart=e=>{draggedLayer=el;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',el.dataset.visualKey);};
        grip.ondragend=()=>{draggedLayer=null;list.querySelectorAll('.drop-above,.drop-below').forEach(n=>n.classList.remove('drop-above','drop-below'));};
        row.append(grip);
        // Keyboard-accessible layer ordering also works on touch devices.
        for(const [symbol,before] of [['↑',true],['↓',false]]){
          const move=make('button',symbol);
          move.title=before?'Subir una capa':'Bajar una capa';move.setAttribute('aria-label',move.title+' · '+label);
          move.onclick=()=>{
            const siblings=entries().map(i=>i.el).filter(n=>n.parentElement===el.parentElement)
              .sort((a,b)=>order(b)-order(a)||((a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING)?1:-1));
            const target=siblings[siblings.indexOf(el)+(before?-1:1)];
            if(target&&command('reorder',{source:el,target,before}))draw();
            else get('#layer-status').textContent='No hay una capa editable en esa dirección.';
          };
          row.append(move);
        }
      }
      row.ondragover=e=>{
        if(!command('canReorder',{source:draggedLayer,target:el}))return;
        e.preventDefault();e.dataTransfer.dropEffect='move';
        const r=row.getBoundingClientRect(),before=e.clientY<r.top+r.height/2;
        row.classList.toggle('drop-above',before);row.classList.toggle('drop-below',!before);
      };
      row.ondragleave=e=>{if(!row.contains(e.relatedTarget))row.classList.remove('drop-above','drop-below');};
      row.ondrop=e=>{
        if(!command('canReorder',{source:draggedLayer,target:el}))return;
        e.preventDefault();
        const r=row.getBoundingClientRect(),before=e.clientY<r.top+r.height/2;
        const ok=command('reorder',{source:draggedLayer,target:el,before});
        draggedLayer=null;draw();
        if(!ok)get('#layer-status').textContent='No se puede cambiar ese orden sin afectar capas bloqueadas o agrupadas.';
      };
      if(el.tagName==='IMG'&&el.currentSrc){
        const img=make('img','');img.alt='';img.loading='lazy';img.src=el.currentSrc;row.append(img);
      }
      pick.className='pick';pick.title=label;pick.setAttribute('aria-pressed',String(selection.has(el)));
      pick.append(make('small',group(el)+' · '+kind(item)+(state(el).studioGroup?' · Grupo':'')+(state(el).locked?' · Bloqueada':'')),label);
      pick.oncontextmenu=e=>{open(false);select(el);context(e,el);};
      pick.onclick=e=>{
        if(multiSelect||e.ctrlKey||e.metaKey||e.shiftKey){
          choose(el,true);const last=[...selection].pop();if(last)select(last,false,true);
          draw();return;
        }
        open(false);
        const cover=!!el.closest('#weiOverlay');
        if(cover!==!!document.getElementById('weiOverlay')?.getClientRects().length)showSection(cover,false);
        select(el,true);
        const rect=el.getBoundingClientRect();
        if(!cover)window.scrollBy({top:rect.top+rect.height/2-innerHeight*.4,behavior:'instant'});};
      eye.setAttribute('aria-label',eye.textContent+' '+label);
      eye.onclick=()=>{select(el,true);commit({hidden:!hidden});draw();};
      row.append(pick);
      if(item.media&&replaceMedia&&!state(el).locked){
        const swap=make('button','⇄');swap.title=el.matches('video')?'Reemplazar video':'Reemplazar imagen';
        swap.setAttribute('aria-label',swap.title+' · '+label);swap.onclick=()=>{open(false);select(el);replaceMedia(el);};
        row.append(swap);
      }
      row.append(eye);list.append(row);
    }
    get('#layer-status').textContent=matches.length?matches.length+(matches.length===1?' capa':' capas')+' · Arrastra ⠿ para ordenar dentro del mismo grupo visual':'Sin coincidencias';
    list.scrollTop=y;
  }
  let dockEnabled=false;
  function sendDockLayers(){
    if(!dockEnabled)return;
    sendPanel('atelier-dock-items',{items:entries().map(item=>{
      const el=item.el;
      const image=el.matches('img')?safeUrl(item.getSource?.()||el.currentSrc||el.getAttribute('src')):'';
      return {key:el.dataset.visualKey,label:name(item),group:group(el),kind:kind(item),image,
        selected:selection.has(el),hidden:el.hasAttribute('data-atelier-hidden'),locked:state(el).locked===true};
    })});
  }
  function activate(item){
    sendDockLayers();
    selected=item;
    if(!item){bar.hidden=true;return;}
    if(!panel.hidden){draw();return;}
    if(integratedInspector){bar.hidden=true;return;}
    bar.hidden=false;fields.hidden=true;
    const el=item.el, style=getComputedStyle(el), v=state(el), tools=get('footer');
    get('strong').textContent=selection.size>1?selection.size+' capas seleccionadas':name(item);
    tools.replaceChildren();
    function button(text,fn){const b=make('button',text);b.onclick=fn;tools.append(b);}
    function update(patch){commit(patch);select(el,true,true);}
    function editor(build){
      fields.replaceChildren();fields.hidden=false;build();
    }
    function field(label,key,value,min,max){
      const wrap=make('label',label), input=make('input','');
      input.type='number';input.min=min;input.max=max;input.value=Math.round(value);
      input.onchange=()=>{
        if(input.value===''||!input.checkValidity()){input.reportValidity();input.value=Math.round(state(el)[key]??value);return;}
        commit({[key]:Number(input.value)});
      };
      wrap.append(input);fields.append(wrap);
    }
    if(!v.locked){
      if(selection.size===1)button('Posición',()=>editor(()=>{
        const xy=(el.style.translate||'0 0').split(' ').map(parseFloat);
        field('X (px)','x',xy[0]||0,-2000,2000);field('Y (px)','y',xy[1]||0,-2000,2000);
        field('Giro (°)','rotation',parseFloat(el.style.rotate)||0,-180,180);
        field('Escala (%)','size',v.size??(Math.abs(parseFloat(el.style.scale)||1)*100),5,400);field('Opacidad (%)','opacity',v.opacity??Number(style.opacity)*100,1,100);
        field('Orden','layerOrder',order(el),-999,999);
        const reset=make('button','Restablecer posición y giro');reset.className='wide';reset.onclick=()=>command('resetGeometry');fields.append(reset);
        const move=(label,dir)=>{
          const b=make('button',label);
          b.onclick=()=>{
            const siblings=entries().filter(x=>x.el!==el&&x.el.parentElement===el.parentElement);
            const next=dir>0?Math.max(order(el),...siblings.map(x=>order(x.el)))+1:Math.min(order(el),...siblings.map(x=>order(x.el)))-1;
            update({layerOrder:Math.max(-999,Math.min(999,next))});
          };
          fields.append(b);
        };
        move('Al frente',1);move('Al fondo',-1);
        const note=make('small','El orden se aplica dentro del mismo grupo visual.');note.className='wide';fields.append(note);
      }));
      if(selection.size===1&&kind(item)==='Textos')button('Texto',()=>editor(()=>{
        if(item.editable&&item.words.length===1){
          const input=make('textarea','');input.setAttribute('aria-label','Texto');input.value=item.words[0].textContent;
          input.oninput=()=>{item.words[0].textContent=input.value;commit({text:input.value});get('strong').textContent=name(item);};
          fields.append(input);
          const variables=make('select','');variables.className='wide';variables.setAttribute('aria-label','Insertar variable');
          const first=make('option','＋ Insertar variable del evento');first.value='';variables.append(first);
          for(const key of command('variables')||[]){const opt=make('option','{{'+key+'}}');opt.value='{{'+key+'}}';variables.append(opt);}
          variables.onchange=()=>{
            if(!variables.value)return;
            const start=input.selectionStart??input.value.length,end=input.selectionEnd??start;
            input.setRangeText(variables.value,start,end,'end');input.dispatchEvent(new Event('input'));variables.value='';input.focus();
          };fields.append(variables);
        }
        const font=make('select','');font.className='wide';font.setAttribute('aria-label','Tipo de letra');
        const current=style.fontFamily.split(',')[0].replace(/["']/g,'').trim();
        for(const f of new Set([current,...Object.keys(fonts)]))font.append(make('option',f));
        font.onchange=()=>commit({font:font.value});fields.append(font);
        field('Tamaño','px',parseFloat(style.fontSize),6,240);
        for(const [label,key,active] of [['Negrita','bold',parseInt(style.fontWeight)>=600],['Cursiva','italic',style.fontStyle==='italic']]){
          const b=make('button',label);b.setAttribute('aria-pressed',String(active));
          b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));commit({[key]:on});};fields.append(b);
        }
        field('Espaciado de letras','letterSpacing',Number.isFinite(v.letterSpacing)?v.letterSpacing:parseFloat(style.letterSpacing)||0,-20,40);
        field('Interlineado (%)','lineHeight',v.lineHeight??(parseFloat(style.lineHeight)/Math.max(1,parseFloat(style.fontSize))*100||120),50,300);
        const align=make('select','');align.className='wide';align.setAttribute('aria-label','Alineación de texto');
        for(const [value,label] of [['left','Izquierda'],['center','Centrado'],['right','Derecha']]){
          const opt=make('option',label);opt.value=value;opt.selected=value===style.textAlign;align.append(opt);
        }
        align.onchange=()=>commit({align:align.value});fields.append(align);
        const color=make('input','');color.type='color';color.setAttribute('aria-label','Color de texto');
        color.value='#'+(style.color.match(/\d+/g)||[]).slice(0,3).map(n=>Number(n).toString(16).padStart(2,'0')).join('');
        color.onchange=()=>commit({color:color.value});fields.append(color);
      }));
      if(item.media&&replaceMedia&&selection.size===1)button('Reemplazar',()=>replaceMedia(el));
      if(item.media&&selection.size===1)button(el.matches('video')?'Video':'Imagen',()=>editor(()=>{
        if(el.matches('img')){
          const fit=make('select','');fit.className='wide';fit.setAttribute('aria-label','Encuadre de imagen');
          for(const [value,label] of [['contain','Ver imagen completa'],['cover','Recortar al marco'],['fill','Ajustar al marco (puede deformar)']]){
            const opt=make('option',label);opt.value=value;opt.selected=style.objectFit===value;fit.append(opt);
          }
          fit.onchange=()=>commit({imageFit:fit.value});fields.append(fit);
        }
        if(el.matches('img,video')){
          const pos=style.objectPosition.split(' ');
          field('Encuadre X (%)','focusX',v.focusX??(pos[0]?.endsWith('%')?parseFloat(pos[0]):50),0,100);
          field('Encuadre Y (%)','focusY',v.focusY??(pos[1]?.endsWith('%')?parseFloat(pos[1]):50),0,100);
          if(el.hasAttribute('data-studio-free')){
            field('Ancho (px)','frameWidth',v.frameWidth??el.offsetWidth,12,1200);
            field('Alto (px)','frameHeight',v.frameHeight??el.offsetHeight,12,1600);
          }
          const note=make('small','El encuadre desplaza la imagen dentro de su marco. Las capas nuevas también permiten cambiar ancho y alto por separado.');note.className='wide';fields.append(note);
        }
        if(el.matches('video')){
          const playback=make('button',el.paused?'▶ Reproducir vista previa':'Ⅱ Pausar vista previa');playback.className='wide';
          playback.onclick=()=>{if(el.paused){el.play().then(()=>playback.textContent='Ⅱ Pausar vista previa').catch(()=>playback.textContent='Video no disponible');}else{el.pause();playback.textContent='▶ Reproducir vista previa';}};
          fields.append(playback);
          const scrub=make('input','');scrub.type='range';scrub.min='0';scrub.max='100';scrub.step='0.1';scrub.className='wide';
          scrub.setAttribute('aria-label','Posición de reproducción de vista previa');
          const setScrub=()=>{const valid=Number.isFinite(el.duration)&&el.duration>0;scrub.disabled=!valid;if(valid)scrub.value=String(100*el.currentTime/el.duration);};
          setScrub();
          scrub.oninput=()=>{if(Number.isFinite(el.duration)&&el.duration>0)el.currentTime=el.duration*Number(scrub.value)/100;};
          // Preview-only seeking does not change the published video's settings.
          el.addEventListener('loadedmetadata',setScrub,{once:true});
          fields.append(scrub);
          const fit=make('select','');fit.className='wide';fit.setAttribute('aria-label','Encuadre del video');
          for(const [value,label] of [['contain','Ver video completo'],['cover','Cubrir marco']]){
            const opt=make('option',label);opt.value=value;opt.selected=style.objectFit===value;fit.append(opt);
          }
          fit.onchange=()=>commit({videoFit:fit.value});fields.append(fit);
          const loop=make('button',el.loop?'Quitar repetición':'Repetir video');loop.className='wide';
          loop.onclick=()=>{commit({videoLoop:!el.loop});loop.textContent=el.loop?'Quitar repetición':'Repetir video';};fields.append(loop);
          const speed=make('select','');speed.className='wide';speed.setAttribute('aria-label','Velocidad del video');
          for(const n of [.5,.75,1,1.25,1.5,2]){const opt=make('option','Velocidad · '+n+'×');opt.value=n;opt.selected=n===el.playbackRate;speed.append(opt);}
          speed.onchange=()=>commit({videoRate:Number(speed.value)});fields.append(speed);
        }
        field('Brillo (%)','brightness',v.brightness??100,0,200);
        field('Contraste (%)','contrast',v.contrast??100,0,200);
        field('Saturación (%)','saturate',v.saturate??100,0,200);
        const flip=make('button','Voltear horizontalmente');flip.className='wide';flip.onclick=()=>commit({flipX:!state(el).flipX});fields.append(flip);
      }));
    }
    if(!v.locked&&selection.size===1)button('Animación',()=>editor(()=>{
      const effect=make('select','');effect.className='wide';effect.setAttribute('aria-label','Animación individual');
      for(const [value,label] of [['none','Original / sin efecto adicional'],['fade','Aparición suave'],['typing','Tipeo'],['pulse','Latido'],['wind','Viento suave'],['glow','Brillo'],['rise','Subir suavemente'],["left","Desde la izquierda"],["right","Desde la derecha"],["drop","Desde arriba"],["zoom","Acercamiento suave"],["float","Flotar"],["reveal","Desplegar desde el centro"],["breathe","Aparecer y latir"],["ink","Tipeo suave"]]){
        const opt=make('option',label);opt.value=value;opt.selected=(v.motion||'none')===value;effect.append(opt);
      }
      effect.onchange=()=>commit({motion:effect.value});fields.append(effect);
      field('Duración (ms)','motionDuration',v.motionDuration??1000,250,6000);
      field('Retraso (ms)','motionDelay',v.motionDelay??0,0,3000);
      const repeat=make('select','');repeat.className='wide';repeat.setAttribute('aria-label','Repetición');
      for(const [value,label] of [['once','Una vez'],['enter','Al regresar a la pantalla']]){
        const opt=make('option',label);opt.value=value;opt.selected=(v.motionRepeat||'once')===value;repeat.append(opt);
      }
      repeat.onchange=()=>commit({motionRepeat:repeat.value});fields.append(repeat);
      const test=make('button','▶ Probar animación');test.className='wide';test.onclick=()=>command('testMotion');fields.append(test);
      const note=make('small','Efecto adicional solo para esta capa. El movimiento original del modelo se conserva.');note.className='wide';fields.append(note);
    }));
    if(command('canAlign'))button('Alinear',()=>editor(()=>{
      for(const [label,action] of [['Izquierda','left'],['Centro H','center-x'],['Derecha','right'],['Arriba','top'],['Centro V','center-y'],['Abajo','bottom'],['Distribuir H','distribute-x'],['Distribuir V','distribute-y']]){
        const b=make('button',label);b.disabled=action.startsWith('distribute')&&selection.size<3;
        b.onclick=()=>command(action);fields.append(b);
      }
      const note=make('small','Alineación y espacios entre capas de la misma sección.');note.className='wide';fields.append(note);
    }));
    if(selection.size>1)button(command('title'),()=>command('group'));
    if(command('canCopy'))button('Duplicar',()=>command('copy'));
    if(command('canRemove'))button('Eliminar',()=>command('remove'));
    button(v.locked?'Desbloquear':'Bloquear',()=>update({locked:!v.locked}));
    button(el.hasAttribute('data-atelier-hidden')?'Mostrar':'Ocultar',()=>update({hidden:!el.hasAttribute('data-atelier-hidden')}));
  }
  get('#copy-layers').onclick=()=>{
    command('layerCopy');
    get('#paste-layers').disabled=!command('hasCopiedLayers');
  };
  get('#paste-layers').onclick=()=>{
    if(!activePage)return;
    const destination=activePage;
    if(pageItems.find(item=>item.area===destination)?.hidden)return;
    open(false);
    command('jump',destination);
    command('layerPaste',destination);
  };
  get('#undo').onclick=()=>command('undo');
  get('#redo').onclick=()=>command('redo');
  get('#insert').onclick=()=>open(panel.hidden);
  get('#create').onclick=e=>{if(!e.target.dataset.type)return;open(false);command(e.target.dataset.type);};
  get('#toggle').onclick=()=>open(panel.hidden);
  window.addEventListener('message',event=>{
    if(event.source!==parent||event.origin!==panelOrigin)return;
    const message=event.data;
    if(message?.type==='atelier-open-layers'){open(panel.hidden);return;}
    if(message?.type!=='atelier-dock-tool'||message.revision!==previewRevision)return;
    const tool=message.tool;
    if(tool==='layers'){
      dockEnabled=true;
      if(!panel.hidden)open(false);
      sendDockLayers();
      return;
    }
    if(tool==='select-section'){command('selectSection');return;}
    if(tool==='insert-media'){open(false);command('dockMedia',{url:message.url,video:message.video===true});return;}
    if(tool==='pick'){
      const item=nodes.get(message.key);
      if(!item?.el.isConnected)return;
      const el=item.el,cover=Boolean(el.closest('#weiOverlay'));
      if(cover!==Boolean(document.getElementById('weiOverlay')?.getClientRects().length))showSection(cover,false);
      if(message.multiple){
        choose(el,true);
        const last=[...selection].pop();
        if(last)select(last,false,true);
      }else select(el);
      if(!cover){
        const rect=el.getBoundingClientRect();
        window.scrollBy({top:rect.top+rect.height/2-innerHeight*.4,behavior:'instant'});
      }
      sendDockLayers();
      return;
    }
    if(['text','photo','video'].includes(tool)){open(false);command(tool);return;}
    if(['library','blocks','sections'].includes(tool)){
      open(true);
      const controls={library:['#library-tools','#reuse'],blocks:['#blocks-tools','#blocks-toggle'],sections:['#page-tools','#manage-pages']};
      const [container,button]=controls[tool];
      if(get(container).hidden)get(button).click();
    }
  });
  get('#close').onclick=()=>{bar.hidden=true;};
  get('#search').oninput=draw;get('#kind').onchange=draw;get('#group').onchange=draw;
  ui.addEventListener('keydown',e=>{if(e.key==='Escape'){open(false);bar.hidden=true;}});
  document.body.append(host);
  return activate;
}
