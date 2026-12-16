// Versión web de "Promo Olivo y Beige": sobre que se abre en video, señal para bajar, hojas que caen,
// aparición al hacer scroll, cuenta regresiva y música.
(() => {
  const root = document.documentElement;
  root.classList.add('anim');
  const audio = document.querySelector('audio');
  const hojas = document.querySelector('.hojas');

  // Apertura. El toque también permite iniciar la música (los celulares bloquean el audio sin un toque previo).
  // Si la página la controla el generador de video (window.__modoVideo), él decide cuándo quitarla.
  const apertura = document.getElementById('apertura');
  const params = new URLSearchParams(location.search);
  const editingOpening = window.parent !== window && params.get('atelierweb') === '1' && params.get('seccion') === 'apertura';
  if (apertura) {
    const originalButton = apertura.querySelector('.ap-boton');
    const replay = editingOpening ? document.createElement('button') : null;
    root.classList.add('bloqueado');
    window.scrollTo(0, 0);
    const video = apertura.querySelector('.ap-video');
    let mostrada = false, cerrada = false;
    let intento = 0;
    const cerrar = () => {
      if (cerrada) return;
      cerrada = true;
      apertura.classList.add('saliendo');
      if (hojas) hojas.classList.add('cayendo');
      setTimeout(() => {
        if (replay) {
          intento++;
          video?.pause();
          if (video?.readyState) video.currentTime = 0;
          apertura.classList.remove('abriendo', 'saliendo', 'con-tarjeta', 'acercando');
          hojas?.classList.remove('cayendo');
          mostrada = cerrada = false;
          replay.hidden = false;
          return;
        }
        root.classList.remove('bloqueado');
        apertura.remove();
      }, 850);
    };
    // El servidor manda el video entero (sin partes) y algunos iPhone no lo reproducen así: se descarga completo
    // y se usa desde la memoria. Si alguien toca antes de que termine, se queda con el enlace normal.
    if (video && window.fetch && /^http/.test(location.protocol)) {
      fetch(video.currentSrc || video.src)
        .then((res) => { if (!res.ok) throw new Error(res.status); return res.blob(); })
        .then((blob) => {
          if (apertura.classList.contains('abriendo')) return;
          video.src = URL.createObjectURL(blob.type ? blob : new Blob([blob], { type: 'video/mp4' }));
          video.load();
        })
        .catch(() => {});
    }
    // La tarjeta ya salió: aparece el escudo, se lee un momento y la tarjeta se acerca hasta dar paso a la portada.
    const mostrarTarjeta = () => {
      if (mostrada) return;
      mostrada = true;
      apertura.classList.add('con-tarjeta');
      setTimeout(() => apertura.classList.add('acercando'), 1300);
      setTimeout(cerrar, 1950);
    };
    const abrir = () => {
      if (apertura.classList.contains('abriendo')) return;
      apertura.classList.add('abriendo');
      const actual = ++intento;
      if (replay) replay.hidden = true;
      if (audio && !replay) audio.play().catch(() => {});
      if (window.__modoVideo) return;
      if (!video) { setTimeout(cerrar, 900); return; }
      video.addEventListener('ended', mostrarTarjeta, {once:true});
      video.addEventListener('error', cerrar, {once:true});
      // Se reproduce en el mismo toque (el video trae 0,45 s quietos al inicio, mientras se levanta el sello).
      // Respaldo: si no llega a moverse o se queda cargando, la invitación se abre igual.
      video.play().catch(cerrar);
      setTimeout(() => { if (actual === intento && video.currentTime < 0.1) cerrar(); }, 4000);
      setTimeout(() => { if (actual === intento && !mostrada) cerrar(); }, 9500);
    };
    if (replay) {
      replay.type = 'button';
      replay.dataset.celestePlay = '';
      replay.textContent = 'Reproducir apertura';
      apertura.append(replay);
      replay.addEventListener('click', abrir);
    } else {
      originalButton.addEventListener('click', abrir);
    }
  }

  // Señal para bajar: se ve en la portada y desaparece al bajar. Al tocarla, baja a la siguiente sección.
  const desliza = document.querySelector('.desliza');
  if (desliza) {
    const revisar = () => desliza.classList.toggle('oculta', !!window.__modoVideo || window.scrollY > 60);
    desliza.addEventListener('click', () => {
      const siguiente = document.querySelector('.portada + .sec');
      const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (siguiente) siguiente.scrollIntoView({ behavior: suave ? 'smooth' : 'auto' });
    });
    window.addEventListener('scroll', revisar, { passive: true });
    revisar();
  }

  // Aparición al hacer scroll.
  const items = document.querySelectorAll('.aparece');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.05 });
    items.forEach((item) => observer.observe(item));
  } else {
    items.forEach((item) => item.classList.add('visible'));
  }

  // Cuenta regresiva.
  const countdown = document.querySelector('.cuenta');
  if (countdown) {
    const cells = ['d', 'h', 'm', 's'].map((u) => countdown.querySelector(`[data-u="${u}"]`));
    const pad = (n) => String(n).padStart(2, '0');
    const tick = () => {
      const target = new Date(countdown.dataset.fecha).getTime();
      if (!Number.isFinite(target)) return;
      const s = Math.floor(Math.max(0, target - Date.now()) / 1000);
      [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60]
        .forEach((value, i) => { cells[i].textContent = pad(value); });
    };
    tick();
    setInterval(tick, 1000);
  }

  // Música.
  if (!audio) return;
  const floating = document.querySelector('.musica-flotante');
  const player = document.querySelector('.reproductor');
  const play = player && player.querySelector('.play');
  const progress = player && player.querySelector('.barra-progreso');
  const bar = player && player.querySelector('.barra');
  const current = player && player.querySelector('.t-actual');
  const total = player && player.querySelector('.t-total');
  const time = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;

  const toggle = () => (audio.paused ? audio.play() : audio.pause());
  if (play) play.addEventListener('click', toggle);
  if (floating) floating.addEventListener('click', toggle);
  if (bar) bar.addEventListener('click', (event) => {
    if (!audio.duration) return;
    const rect = bar.getBoundingClientRect();
    audio.currentTime = ((event.clientX - rect.left) / rect.width) * audio.duration;
  });

  const sync = () => {
    const playing = !audio.paused;
    if (play) play.classList.toggle('sonando', playing);
    if (floating) {
      floating.classList.toggle('sonando', playing);
      if (playing) floating.hidden = false;
    }
  };
  audio.addEventListener('play', sync);
  audio.addEventListener('pause', sync);
  // Los datos del audio pueden llegar antes que este script, así que también se revisa al cargar.
  const mostrarTotal = () => { if (total && Number.isFinite(audio.duration)) total.textContent = time(audio.duration); };
  audio.addEventListener('loadedmetadata', mostrarTotal);
  audio.addEventListener('durationchange', mostrarTotal);
  mostrarTotal();
  audio.addEventListener('timeupdate', () => {
    if (current) current.textContent = time(audio.currentTime);
    if (progress && audio.duration) progress.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
  });
})();
