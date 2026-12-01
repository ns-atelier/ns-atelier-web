/* Nácar — integración pública del HTML suministrado. ID interno: olivo-marfil.
 * Las plantillas privadas con ese ID conservan su renderizador anterior.
 */
(function () {
  'use strict';
  const SRC = Object.freeze({
    seal: 'https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/ded5dc3b-2809-4259-a52d-b90d16eebd6d/footer-seal.png',
    frame: 'https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/e4c841be-b806-4cde-b447-86c587fc090b/hero-frame.png',
    photo: 'https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/b046e35e-445d-4ccc-a1fb-979e535f3261/couple-scratch.png',
    venue: 'https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/ecfb6efe-f4df-4d4a-8b1b-8256d7086d6f/venue-illustration.png',
    attire: 'https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/97476ad4-c3da-4edf-8db5-e0e4af770951/dresscode-attire-2.png'
  });
  const legacy = /(?:sobre-portada|apertura-original|melodia-original|jardin-venue|ornamento)\.(?:jpg|webp|png|mp4|mp3|svg)/i;
  const url = v => {
    const str = String(v || '').trim();
    if (!str || str === '__oculto__') return '';
    if (/^https:\/\//i.test(str)) return str;
    if (/^\/(?:ns-atelier-web\/)?(?:inv|assets|images|demos)\//i.test(str))
      return window.nsSiteUrl(str);
    if (/^(?:\.\/)?assets\//i.test(str)) return window.nsSiteUrl('inv/' + str.replace(/^\.\//,''));
    return '';
  };
  function source(value, fallback) {
    if (!value || value === '__oculto__' || legacy.test(value)) return fallback;
    return url(value) || fallback;
  }
  function put(selector, value, base) {
    if (!value && value !== 0) return;
    const el=base.querySelector(selector);
    if (el) el.textContent=String(value);
  }
  function image(selector,value,base) {
    const el=base.querySelector(selector),src=url(value);
    if(el && src) {el.src=src;el.decoding='async';el.loading='lazy';}
  }
  function prettyDate(iso) {
    const date=new Date(iso);
    if(!Number.isFinite(date.valueOf()))return '';
    return String(date.getDate()).padStart(2,'0')+'.'+String(date.getMonth()+1).padStart(2,'0')+'.'+date.getFullYear();
  }
  function configureIntro(data,media) {
    const overlay=document.getElementById('weiOverlay');
    const seal=source(media.sobre,SRC.seal);
    overlay.classList.add('nacar-opening');
    overlay.setAttribute('aria-label','Abrir la invitación Nácar');
    overlay.innerHTML=[
      '<div class="nacar-cover" aria-hidden="true"></div>',
      '<div class="nacar-welcome">',
      '<p>Estás invitado</p>',
      '<img id="weiImg" alt="Sello de Nácar para abrir la invitación" draggable="false">',
      '<div id="weiTapWrap"><div id="weiTapLabel">Toca para abrir</div></div>',
      '<h2 id="nacarWelcomeNames"></h2>',
      '</div>'
    ].join('');
    document.getElementById('weiImg').src=seal;
    const tx=data.textos||{};
    put('#weiTapLabel',tx.tapAbrir||'Toca para abrir',overlay);
    put('#nacarWelcomeNames',(data.nombre1||'Cornelia')+' & '+(data.nombre2||'James'),overlay);
    media.sobre=seal;
    if (media.video !== '__oculto__') {
      const bridge = window.nsSiteUrl('inv/assets/perla-nacar/intro-bridge.mp4');
      const originalBridge = 'https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/7781d503-b1ec-46c6-bc7b-d41a48374f14/intro-bridge.mp4';
      media.video = media.video === originalBridge ? bridge : source(media.video,bridge);
      const approvedOpening = '/inv/assets/uploads/eventos/20261125-140646-d2ee517d-opening_wedding_invitation_card_8abd3aa1.mp4';
      const poster = new URL(media.video).pathname.endsWith(approvedOpening)
        ? 'apertura-nacar-poster.webp'
        : 'intro-bridge-poster.webp';
      const posterUrl = window.nsSiteUrl('inv/assets/perla-nacar/' + poster);
      overlay.querySelector('.nacar-cover').style.backgroundImage = 'url("' + posterUrl + '")';
      document.getElementById('weiVideo').poster = posterUrl;
    }
    // El HTML original incluye música ambiental sintetizada en el botón de la demo.
    // No activar simultáneamente el viejo MP3 genérico de Jardín de Olivo.
    if(legacy.test(media.musica||''))media.musica='';
  }
  function setSchedule(rv,items) {
    if(!Array.isArray(items)||!items.length)return;
    const sec=[...rv.querySelectorAll('section')].find(s=>/the\s*day|theday/i.test(s.textContent));
    const list=sec?.querySelector('.space-y-10');
    if(!list)return;
    const rows=[...list.children];
    const sample=rows[0];
    if(!sample)return;
    list.replaceChildren();
    items.slice(0,12).forEach(item=>{
      if(!item || typeof item!=='object')return;
      const row=sample.cloneNode(true);
      const tim=row.querySelector('.font-display');
      const title=row.querySelector('.font-body');
      const detail=row.querySelector('.font-helvetica');
      if(tim)tim.textContent=item.hora||'';
      if(title)title.textContent=item.nombre||'';
      if(detail)detail.textContent=item.detalle||'';
      list.appendChild(row);
    });
  }
  function applyTexts(rv,data,template) {
    const name1=data.nombre1||'Cornelia',name2=data.nombre2||'James';
    const date=data.fechaCorta||prettyDate(data.fecha)||'20.05.2027';
    const hero=rv.querySelector('#hero-content');
    const n=hero?.querySelectorAll('h1.font-ballet');
    if(n?.length>=2){n[0].textContent=name1;n[1].textContent=name2;}
    const lead=hero?.querySelectorAll(':scope > p');
    if(lead?.length>=2)lead[1].textContent=date;
    const loc=hero?.querySelector(':scope > div:last-child');
    const v=loc?.querySelectorAll('p');
    if(v?.length>=2){if(data.lugar)v[0].textContent=data.lugar;if(data.direccion)v[1].textContent=data.direccion;}
    const sections=[...rv.querySelectorAll('section')];
    const venue=sections.find(s=>s.querySelector('h2')?.textContent.trim()==='Location');
    if(venue){
      if(data.lugar)put('p.font-doulaise',data.lugar,venue);
      if(data.direccion){const p=venue.querySelectorAll('p');if(p.length>1)p[1].textContent=data.direccion;}
      const map=venue.querySelector('a[href*="google.com/maps"]');
      if(map && /^https:\/\//.test(data.mapaUrl||''))map.href=data.mapaUrl;
    }
    if(data.vestimenta){
      const dress=sections.find(s=>s.textContent.includes('Formal Attire'));
      if(dress)put('p.font-doulaise',data.vestimenta,dress);
    }
    {
      const gifts=sections.find(s=>/wedding\s*gift/i.test(s.textContent));
      if(gifts) {
        if(data.regalos) {
          const ps=gifts.querySelectorAll('p.font-display');
          if(ps.length)ps[0].textContent=data.regalos;
        }
        const ibanLine=[...gifts.querySelectorAll('p')].find(p=>/\bIBAN\b/.test(p.textContent));
        if(ibanLine)ibanLine.textContent=data.iban
          ? 'IBAN: '+data.iban
          : 'Datos bancarios disponibles con los anfitriones.';
      }
    }
    if(data.rsvpLimite){
      const rsvp=rv.querySelector('#rsvp');
      if(rsvp){const copy=rsvp.querySelector('div.text-center p');if(copy)copy.textContent=data.rsvpLimite;}
    }
    const footer=rv.querySelector('footer');
    if(footer){
      const names=footer.querySelector('p.font-doulaise');
      if(names)names.textContent=name1+' & '+name2;
      const dateP=footer.querySelector('p:last-child');
      if(dateP)dateP.textContent=date;
      if(data.despedida){
        const copy=footer.querySelector('p.font-display');
        if(copy)copy.textContent=data.despedida;
      }
    }
    const registry=rv.querySelector('#registry-modal');
    if(registry){
      put('h3',data.textos?.tituloRegalos||'Wedding Gift',registry);
      const p=registry.querySelector('p.font-display');
      if(p)p.textContent=name1+' & '+name2;
      if(!data.iban){
        put('#iban-value','DEMO — Sin datos de pago',registry);
        const copyBtn=registry.querySelector('#copy-iban-btn');
        if(copyBtn){copyBtn.disabled=true;copyBtn.title='No se aceptan pagos en la demo';}
      }else put('#iban-value',data.iban,registry);
    }
    setSchedule(rv,data.cronograma);
  }
  function applyMedia(rv,media) {
    const custom=(key,defaultUrl)=>source(media[key],defaultUrl);
    image('section img[src*="hero-frame.png"]',custom('flores',SRC.frame),rv);
    image('#scratch-container > img',custom('foto1',SRC.photo),rv);
    image('img[src*="venue-illustration.png"]',custom('lugar',SRC.venue),rv);
    image('img[src*="dresscode-attire-2.png"]',custom('foto2',SRC.attire),rv);
    if(media.fotoCierre && !legacy.test(media.fotoCierre))
      image('footer > img',media.fotoCierre,rv);
    else if(media.sello && !legacy.test(media.sello))
      image('footer > img',media.sello,rv);
  }
  function styleNacarHeadings(root) {
    const titles = root.querySelectorAll('main h1, main h2, section.w-full.py-16 > div > .flex > .font-display');
    const subtitles = root.querySelectorAll('main h3, section.w-full.py-16 > div > .flex > .font-doulaise');
    titles.forEach(title=>title.dataset.nacarHeading = 'title');
    subtitles.forEach(subtitle=>subtitle.dataset.nacarHeading = 'subtitle');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const visibleTitles = new Set();
    const running = new Map();
    function playVisibleTitles() {
      if (document.body.classList.contains('locked')) return;
      for (const title of visibleTitles) {
        if (title.closest('.visual-editor, .reveal:not(.is-visible)') || title.hasAttribute('data-nacar-typed')) continue;
        running.set(title,animateNacarHeading(title));
      }
    }
    const observer = new IntersectionObserver(entries=>{
      for (const entry of entries) {
        const title = entry.target;
        if (!entry.isIntersecting) {
          visibleTitles.delete(title);
          running.get(title)?.();
          running.delete(title);
          delete title.dataset.nacarTyped;
          title.classList.remove('nacar-heading-shine');
        } else if (entry.intersectionRatio >= .15) {
          visibleTitles.add(title);
        }
      }
      playVisibleTitles();
    }, {threshold:[0,.15]});
    titles.forEach(title=>observer.observe(title));
    // Unlocking the cover or revealing a section can happen without scrolling.
    const visibility = new MutationObserver(playVisibleTitles);
    visibility.observe(document.body,{attributes:true,attributeFilter:['class']});
    for (const section of root.querySelectorAll('.reveal')) {
      visibility.observe(section,{attributes:true,attributeFilter:['class']});
    }
  }

  function animateNacarHeading(title) {
    title.dataset.nacarTyped = '';
    const walker = document.createTreeWalker(title,NodeFilter.SHOW_TEXT);
    const runs = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.data.trim()) runs.push({node, text:node.data, letters:Array.from(node.data)});
    }
    const total = runs.reduce((count,run)=>count + run.letters.length,0);
    if (!total) return;
    for (const run of runs) {
      run.ink = document.createTextNode('');
      run.tail = document.createElement('span');
      run.tail.className = 'nacar-typing-tail';
      run.tail.textContent = run.text;
      run.node.replaceWith(run.ink,run.tail);
    }
    title.classList.add('nacar-heading-enter');
    const hero = title.closest('#hero-content');
    const secondName = hero && title !== hero.querySelector('h1');
    const start = performance.now() + (secondName ? 520 : 0);
    const duration = hero
      ? Math.min(2600,Math.max(1400,total * 140))
      : Math.min(1250,Math.max(460,total * 34));
    let frame = 0;
    let finished = false;
    function restore() {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(frame);
      for (const run of runs) {
        run.ink.replaceWith(run.node);
        run.tail.remove();
      }
      title.classList.remove('nacar-heading-enter');
    }
    function draw(now) {
      let count = Math.floor(total * Math.max(0,Math.min(1,(now - start) / duration)));
      for (const run of runs) {
        const revealed = Math.max(0,count);
        run.ink.data = run.letters.slice(0,revealed).join('');
        run.tail.textContent = run.letters.slice(revealed).join('');
        count -= run.letters.length;
      }
      if (now - start < duration && title.isConnected) frame = requestAnimationFrame(draw);
      else {
        restore();
        if (title.isConnected) title.classList.add('nacar-heading-shine');
      }
    }
    frame = requestAnimationFrame(draw);
    return restore;
  }

  function animateNacarDetails(root) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const wearing = root.querySelector('section.w-full.py-16 > div > .flex > div img');
    if (wearing && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry])=>{
        wearing.classList.toggle('nacar-attire-shine',entry.intersectionRatio >= .35);
      },{threshold:[0,.35]});
      observer.observe(wearing);
    }

    const timeline = root.querySelector('section.pt-20 .space-y-10');
    if (!timeline) return;
    const pearls = [...timeline.querySelectorAll(':scope > div > img')];
    pearls.forEach(pearl=>pearl.classList.add('nacar-schedule-pearl'));
    let frame = 0, lit;
    function updatePearls() {
      frame = 0;
      if (!root.isConnected) {
        window.removeEventListener('scroll',scheduleUpdate);
        window.removeEventListener('resize',scheduleUpdate);
        return;
      }
      const readingLine = window.innerHeight * .55;
      const bounds = timeline.getBoundingClientRect();
      let nearest, distance = 48;
      if (bounds.top < readingLine + distance && bounds.bottom > readingLine - distance) {
        for (const pearl of pearls) {
          const rect = pearl.getBoundingClientRect();
          const offset = Math.abs(rect.top + rect.height / 2 - readingLine);
          if (rect.height && offset < distance) {
            nearest = pearl;
            distance = offset;
          }
        }
      }
      if (lit && lit !== nearest) lit.style.removeProperty('--pearl-glow');
      if (nearest) nearest.style.setProperty('--pearl-glow',String(1 - distance / 48));
      lit = nearest;
    }
    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updatePearls);
    }
    window.addEventListener('scroll',scheduleUpdate,{passive:true});
    window.addEventListener('resize',scheduleUpdate);
    scheduleUpdate();
  }

  function mountFallingPetals(root) {
    document.querySelector('.nacar-petals')?.remove();
    const layer = document.createElement('div');
    layer.className = 'nacar-petals';
    layer.setAttribute('aria-hidden','true');
    for (let index = 0; index < 10; index++) {
      const petal = document.createElement('span');
      petal.style.setProperty('--petal-left', (5 + (index * 37 % 90)) + '%');
      petal.style.setProperty('--petal-size', (6 + index % 5 * 2) + 'px');
      petal.style.setProperty('--petal-drift', (index % 2 ? 34 : -34) + 'px');
      petal.style.setProperty('--petal-duration', (13 + index % 4 * 2) + 's');
      petal.style.setProperty('--petal-delay', (-index * 1.9) + 's');
      layer.append(petal);
    }
    root.after(layer);
  }

  window.renderNacar=async function renderNacar(data,template,media,payload) {
    const res=await fetch(window.nsSiteUrl('inv/nacar-template.html'),{cache:'force-cache'});
    if(!res.ok)throw Error('No se pudo cargar el HTML de Nácar.');
    const doc=new DOMParser().parseFromString(await res.text(),'text/html');
    const markup=doc.querySelector('.nacar-root');
    if(!markup||!markup.querySelector('#scratch-container')||!markup.querySelector('#rsvp-form'))
      throw Error('La estructura interactiva de Nácar está incompleta.');
    const root=document.getElementById('root');
    if(!document.getElementById('nacar-fonts')) {
      const font=document.createElement('link');
      font.id='nacar-fonts';
      font.rel='stylesheet';
      font.href='https://fonts.googleapis.com/css2?family=Ballet:opsz@16..72&family=Jost:wght@300;400;500&family=Monsieur+La+Doulaise&display=swap';
      font.media='print';
      font.onload=()=>{font.media='all';};
      document.head.append(font);
    }
    root.replaceChildren(document.importNode(markup,true));
    const rv=root.querySelector('.nacar-root');
    document.body.classList.add('nacar-mode');
    const colors=data.colores||{};
    if(colors.fondo)rv.style.setProperty('--color-background',colors.fondo);
    if(colors.texto)rv.style.setProperty('--color-foreground',colors.texto);
    // Portada y video del diseño original si no hay un archivo personalizado.
    configureIntro(data,media);
    media.__nacar = true;
    applyTexts(rv,data,template);
    applyMedia(rv,media);
    const date=data.fecha||'2027-05-20T16:30:00+02:00';
    window.__NACAR_DATE=date;
    window.__NACAR_DEMO=payload.tipo!=='evento';
    window.__NACAR_RSVP_FORM=data.googleFormUrl||'';
    window.__NACAR_WHATSAPP=data.whatsapp||'';
    if(media.musica){
      const ambient=rv.querySelector('#audio-toggle-btn');
      if(ambient)ambient.style.display='none';
    }
    if(typeof window.startNacarOriginal!=='function')
      throw Error('El motor de interacciones de Nácar no está disponible.');
    window.startNacarOriginal();
    styleNacarHeadings(rv);
    animateNacarDetails(rv);
    mountFallingPetals(root);
    // El audio ambiental original inicia con el mismo toque que abre la invitación.
    if (!media.musica) {
      document.getElementById('weiOverlay')?.addEventListener('click',() => {
        try {window.__startWeddingAudio?.();} catch (_) {}
      },{once:true});
    }
    const originalAudio=rv.querySelector('#audio-toggle-btn');
    const dock=document.getElementById('fabDock');
    if(originalAudio && dock) {
      const sync=()=>originalAudio.classList.toggle('nacar-idle',dock.classList.contains('is-idle'));
      new MutationObserver(sync).observe(dock,{attributes:true,attributeFilter:['class']});
      sync();
    }
    document.title='Nácar · N&S ATELIER';
    return rv;
  };
})();
