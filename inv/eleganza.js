/* Eleganza · adaptador del HTML de Alessia y Matteo.
 * IDs públicos canónicos: eleganza. Alias heredado: jardin-eterno.
 */
(function(){
  'use strict';
  const SITE='https://template-eleganza.thedigitalyes.com/__l5e/assets-v1/';
  const MEDIA={
    sobre:SITE+'6723d25f-ddc5-4eaf-bad3-fc4055c37c4d/eleganza-poster.jpg',
    video:SITE+'05b5d3ba-6bd3-4ea8-a841-58d6ff656661/eleganza.mp4',
    hero:SITE+'8fb78d79-0490-4642-b16b-185377d48444/hero-frame-oval.png',
    when:SITE+'3915452c-8a51-4f96-8e6f-42ee02b69673/when-where-frame.png',
    venue:SITE+'485f0f75-d204-407c-b2c2-53409fce7922/venue-villa.png',
    programme:SITE+'ecd1261b-1ba0-4778-9268-da6cc192e797/programme-linen.png',
    dress:SITE+'0fdede2c-f70e-4a98-ae71-81f0c9a85d04/dress-code-frame.png',
    gifts:SITE+'f1b926d0-7ea3-45d2-9101-954ae88ea171/gifts-frame.png',
    rsvp:SITE+'f8dd714c-0111-4644-b87b-b539bfc093c2/rsvp-frame.png',
    footer:SITE+'f3d34d2c-bd46-449a-8527-094613acd545/footer-frame.png'
  };
  const uploaded = '/inv/assets/uploads/eventos/';
  const lighterAssets = new Map([
    [uploaded+'20261201-040816-64198b50-panel-floral-bordado-con-lazo-lavanda.webp','sobre-lavanda.webp',760,1350],
    [uploaded+'20261201-040753-0adf6cf5-silk_ribbon_opening_panels_66c876fb.mp4','apertura-lavanda.mp4'],
    [uploaded+'20261201-041014-478f3cfa-marco-oval-bordado-lavanda-e-marfil.webp','marco-interior.webp',900,1438],
    [uploaded+'20261201-042404-53c3402b-villa-nupcial-bordada-entre-flores-lavanda.webp','villa-lavanda.webp',1050,1154],
    [uploaded+'20261201-042515-74cd552a-imagen-de-chatgpt-30-nov-2026-23_25_05.webp','programa-lavanda.webp',1125,1398],
    [uploaded+'20261201-043019-88467dfb-boda-bordada-en-lavanda-y-crema.webp','vestimenta-lavanda.webp',1100,1367],
    [uploaded+'20261201-043228-7a536980-marco-floral-bordado-en-lavanda.webp','marco-ubicacion.webp',1125,1398],
    [MEDIA.gifts,'marco-regalos.webp',1000,1242],
    [MEDIA.rsvp,'marco-confirmacion.webp',1000,1242],
    [MEDIA.footer,'marco-cierre.webp',1120,625],
    [SITE+'14c85bd5-d8fd-4897-b67a-eef5d9d15427/villa-illustration.png','villa-celebracion.webp',804,618],
    [SITE+'59745157-22d7-443c-8b72-353ad416e54c/key-tassel.png','adorno-celebracion.webp',180,224]
  ].map(([original,file,width,height])=>[
    window.nsSiteUrl(original), {url:window.nsSiteUrl('inv/assets/eleganza/'+file),width,height}
  ]));

  let templateRequest;
  function loadTemplate() {
    if (!templateRequest) {
      templateRequest = fetch(window.nsAssetUrl('inv/eleganza-template.html?v=jardin-inmersivo'))
        .then(response=>{
          if (!response.ok) throw Error('No se encontró la maqueta completa de Eleganza.');
          return response.text();
        })
        .catch(error=>{
          templateRequest = undefined;
          throw error;
        });
    }
    return templateRequest;
  }
  loadTemplate().catch(()=>{});

  const legacy=/^\/?(?:inv\/assets\/)?(?:sobre-portada|apertura-original|melodia-original|jardin-venue|ornamento)\.(?:jpg|webp|png|mp4|mp3|svg)$/i;
  function valid(value) {
    if(!value||typeof value!=='string'||value==='__oculto__')return '';
    if(/^https:\/\//i.test(value))return value;
    if(/^\/(?:ns-atelier-web\/)?(?:inv|assets|images)\//i.test(value))return window.nsSiteUrl(value);
    return '';
  }
  function selected(value,fallback) {
    if(!value || value==='__oculto__'||legacy.test(value))return fallback;
    return valid(value)||fallback;
  }
  function setText(el,value){if(el&&value!==null&&value!==undefined&&String(value).trim())el.textContent=String(value);}
  function fmtDate(input) {
    const date=new Date(input);
    if(!Number.isFinite(date.valueOf()))return '';
    const m=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    return date.getDate()+' de '+m[date.getMonth()]+' de '+date.getFullYear();
  }
  function applyPictures(rv,media) {
    const q=selector=>rv.querySelector(selector);
    function img(selector,value,fallback){
      const el=q(selector),url=selected(value,fallback);
      if(el&&url){el.src=url;el.decoding='async';el.loading='lazy';}
    }
    img('#hero-section img',media.flores,MEDIA.hero);
    img('#when-where img',media.foto1,MEDIA.when);
    img('img[src*="venue-villa.png"]',media.lugar,MEDIA.venue);
    img('img[src*="dress-code-frame.png"]',media.foto3,MEDIA.dress);
    img('img[src*="programme-linen.png"]',media.foto2,MEDIA.programme);
    img('img[src*="gifts-frame.png"]',media.regalosImagen,MEDIA.gifts);
    img('img[src*="rsvp-frame.png"]',media.rsvpImagen,MEDIA.rsvp);
    img('footer img[src*="footer-frame.png"]',media.fotoCierre,MEDIA.footer);
  }
  function applyTexts(rv,data) {
    const n1=data.nombre1||'Alessia', n2=data.nombre2||'Matteo';
    const date=data.fechaCorta || fmtDate(data.fecha) || '12 September 2027';
    const hero=rv.querySelector('#hero-section');
    const names=hero?.querySelectorAll('h1 span');
    if(names?.length>=3){setText(names[0],n1);setText(names[2],n2);}
    const hp=hero?.querySelectorAll('div.mt-10 p');
    if(hp?.length) setText(hp[0],date);
    const when=rv.querySelector('#when-where');
    const where=when?.querySelector('div.font-body.leading-relaxed');
    const wherePs=where?.querySelectorAll('p')||[];
    if(wherePs.length>=4){
      setText(wherePs[0],data.lugar);
      setText(wherePs[1],data.direccion);
      setText(wherePs[2],date);
    }
    const heroLocation=hero?.querySelectorAll('p')||[];
    if(heroLocation.length>=2) setText(heroLocation[heroLocation.length-1],data.direccion);
    const sections=[...rv.querySelectorAll('section')];
    const venue=sections.find(s=>s.textContent.includes('Our Venue'));
    if(venue){
      const ps=venue.querySelectorAll('p');
      if(ps.length>=3){setText(ps[1],data.lugar);setText(ps[2],data.direccion);}
    }
    const celebrations=sections.find(s=>s.textContent.includes('The Celebrations'));
    if(celebrations){
      const title=celebrations.querySelector('h3');
      if(title&&data.lugar)title.textContent=data.lugar;
      const dateLabel=[...celebrations.querySelectorAll('p')].find(p=>p.textContent.includes('12 September 2027'));
      setText(dateLabel,date);
    }
    if(data.vestimenta){
      const dressText=[...rv.querySelectorAll('p')].find(p=>p.textContent.includes('Italian Garden Formal'));
      setText(dressText,data.vestimenta);
    }
    if(data.regalos){
      const gift=sections.find(s=>s.textContent.includes('A Thoughtful Gesture'));
      const copy=gift?.querySelector('.font-body.leading-relaxed p');
      setText(copy,data.regalos);
    }
    if(data.rsvpLimite){
      const txt=rv.querySelector('#rsvp h2 + p');
      setText(txt,data.rsvpLimite);
    }
    const footer=rv.querySelector('footer');
    if(footer){
      const ps=footer.querySelectorAll('p');
      if(ps.length>=3) {
        setText(ps[0],data.despedida);
        setText(ps[1],(n1+' & '+n2).toUpperCase());
        setText(ps[2],(data.lugar||'LAKE COMO')+' · '+date);
      }
    }
    if(data.mapaUrl&&/^https:\/\//i.test(data.mapaUrl)){
      rv.querySelectorAll('a[href*="maps"]').forEach(link=>link.href=data.mapaUrl);
    }
    const schedules=rv.querySelector('img[src*="programme-linen.png"]')?.parentElement;
    const rows=schedules?.querySelectorAll('.flex.items-baseline');
    if(rows?.length&&Array.isArray(data.cronograma)&&data.cronograma.length){
      [...rows].forEach((row,i)=>{
        const entry=data.cronograma[i];
        if(!entry){row.style.visibility='hidden';return;}
        const spans=row.querySelectorAll('span');
        if(spans.length>=3){
          const time=String(entry.hora||'').trim().split(' ');
          setText(spans[0],time[0]||'');
          setText(spans[1],time.slice(1).join(' ')||'');
          setText(spans[2],entry.nombre||'');
        }
      });
    }
    const iban=rv.querySelector('#iban-text');
    const copy=rv.querySelector('#copy-iban-btn');
    if(iban) {
      if(data.iban){iban.textContent=data.iban;if(copy)copy.disabled=false;}
      else {iban.textContent='Datos bancarios no configurados';if(copy){copy.disabled=true;copy.title='No se aceptan pagos en esta demo';}}
    }
  }
  function setupFonts(){
    if(document.getElementById('eleganza-fonts'))return;
    const link=document.createElement('link');
    link.id='eleganza-fonts';
    link.rel='stylesheet';
    link.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Bodoni+Moda:opsz,wght@6..96,500;6..96,600&family=Jost:wght@300;400;500&family=Parisienne&display=swap';
    link.media='print';link.onload=()=>link.media='all';
    document.head.appendChild(link);
  }
  function prepareEleganzaFrames(root) {
    const groups = [
      ['hero','#hero-section img'],
      ['where','#when-where img'],
      ['programme','img[src*="programme-linen.png"]'],
      ['gifts','img[src*="gifts-frame.png"]'],
      ['rsvp','#rsvp img'],
      ['footer','footer img']
    ];
    const sizes = {
      where: 'h2, [data-ele-copy] > p, .leading-relaxed, a',
      programme: '[data-ele-copy] > p, .items-baseline span:first-child, .items-baseline span:last-child',
      gifts: '[data-ele-copy] > p, .leading-relaxed',
      rsvp: 'h2, h2 + p, #rsvp-form :is(label, button, span, input)',
      footer: '[data-ele-copy] > p'
    };
    const spacing = {
      where: '[data-ele-copy] > p, .leading-relaxed, a',
      rsvp: 'h2 + p, #rsvp-form, #rsvp-form > div, label[for="rsvp-dietary"]',
      footer: '[data-ele-copy] > p:last-child'
    };
    const frames = [];
    for (const [name,selector] of groups) {
      const art = root.querySelector(selector);
      if (!art) continue;
      const artwork = name === 'hero' ? art.parentElement : art;
      const frame = artwork.parentElement;
      const copy = artwork.nextElementSibling;
      if (!copy) continue;
      frame.dataset.eleFrame = name;
      copy.dataset.eleCopy = '';
      // Quitar medidas heredadas antes de que el panel aplique ajustes personalizados.
      if (sizes[name]) frame.querySelectorAll(sizes[name]).forEach(node=>node.style.removeProperty('font-size'));
      if (spacing[name]) frame.querySelectorAll(spacing[name]).forEach(node=>node.style.removeProperty('margin-top'));
      if (name === 'programme') {
        copy.firstElementChild.style.removeProperty('margin-bottom');
        copy.lastElementChild.style.removeProperty('gap');
        copy.querySelectorAll('.items-baseline span').forEach(node=>{
          node.style.removeProperty('width');
          node.style.removeProperty('margin-left');
          node.style.removeProperty('line-height');
        });
      }
      frames.push({frame,copy,art});
    }
    let frameRequest = 0;
    function fitCopy() {
      frameRequest = 0;
      for (const {frame,copy,art} of frames) {
        frame.classList.remove('ele-frame-spacious');
        if (!art.offsetHeight || !copy.offsetHeight) continue;
        const bounds = copy.getBoundingClientRect();
        if (frame.dataset.eleFrame === 'gifts') {
          const imageBounds = art.getBoundingClientRect();
          frame.classList.toggle('ele-frame-spacious',bounds.bottom > imageBounds.top + imageBounds.height * .45);
          continue;
        }
        const overflows = [...copy.children].some(child=>{
          const area = child.getBoundingClientRect();
          return area.height && (area.top < bounds.top - 1 || area.bottom > bounds.bottom + 1);
        });
        frame.classList.toggle('ele-frame-spacious',overflows);
      }
    }
    function scheduleFit() {
      if (!frameRequest) frameRequest = requestAnimationFrame(fitCopy);
    }
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(scheduleFit) : null;
    for (const {art} of frames) {
      art.addEventListener('load',scheduleFit);
      observer?.observe(art);
    }
    document.fonts?.ready.then(scheduleFit);
    scheduleFit();
  }

  function typeEleganzaText(element) {
    const walker = document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
    const textNodes = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.data.trim()) textNodes.push(node);
    }
    const runs = textNodes.map(node=>{
      const letters = Array.from(node.data);
      const visible = document.createTextNode('');
      const pending = document.createElement('span');
      pending.className = 'ele-type-pending';
      pending.textContent = node.data;
      node.replaceWith(visible,pending);
      return {node,letters,visible,pending};
    });
    const total = runs.reduce((length,run)=>length + run.letters.length,0);
    if (!total) return ()=>{};
    const duration = Math.min(1500,Math.max(480,total * 46));
    const started = performance.now();
    let frame = 0, restored = false;
    function restore() {
      if (restored) return;
      restored = true;
      cancelAnimationFrame(frame);
      for (const {node,visible,pending} of runs) {
        visible.replaceWith(node);
        pending.remove();
      }
    }
    function render(now) {
      if (!element.isConnected || now >= started + duration) {
        restore();
        if (element.isConnected) element.classList.add('ele-title-finished');
        return;
      }
      let remaining = Math.floor(total * Math.max(0,now - started) / duration);
      for (const {letters,visible,pending} of runs) {
        const count = Math.max(0,remaining);
        visible.data = letters.slice(0,count).join('');
        pending.textContent = letters.slice(count).join('');
        remaining -= letters.length;
      }
      frame = requestAnimationFrame(render);
    }
    frame = requestAnimationFrame(render);
    return ()=>{
      restore();
      element.classList.remove('ele-title-finished');
    };
  }

  function followEleganzaScroll(root) {
    const images = [...root.querySelectorAll('img')];
    let frame = 0;
    let listening = true;
    function update() {
      frame = 0;
      if (!root.isConnected) {
        listening = false;
        window.removeEventListener('scroll',schedule);
        window.removeEventListener('resize',schedule);
        return;
      }
      const height = window.innerHeight;
      const locked = document.body.classList.contains('locked');
      const progress = images.map(image=>{
        if (locked || !image.complete) return 0;
        const bounds = image.getBoundingClientRect();
        if (!bounds.height) return 0;
        const shown = Math.min(bounds.bottom,height) - Math.max(bounds.top,0);
        if (shown <= 0) return 0;
        return Math.min(1,shown / Math.min(height * .36,bounds.height * .70));
      });
      images.forEach((image,index)=>{
        image.style.setProperty('--ele-image-progress',progress[index].toFixed(3));
        image.classList.toggle('ele-image-visible',progress[index] >= .98);
      });
    }
    function schedule() {
      if (listening && !frame) frame = requestAnimationFrame(update);
    }
    for (const image of images) {
      image.classList.add('ele-image-reveal');
      if (image.matches('.ele-celebration-art img, .ele-celebration-tassel')) {
        image.classList.add('ele-image-float');
      }
      image.addEventListener('load',schedule);
      image.addEventListener('error',schedule);
    }
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;
    resize?.observe(root);
    schedule();
    return schedule;
  }

  function startEleganzaMotion(root,host) {
    if (new URLSearchParams(location.search).get('editor') === '1' ||
        matchMedia('(prefers-reduced-motion: reduce)').matches ||
        !('IntersectionObserver' in window)) return;

    const scheduleImages = followEleganzaScroll(root);
    const effects = new Map();
    const titles = root.querySelectorAll([
      'h1,h2,h3',
      '[data-ele-frame="programme"] [data-ele-copy] > p',
      'footer [data-ele-copy] > p:first-child',
      'section > div > img + div > p.font-display:first-child',
      'section:has(#cd-days) .reveal > p:first-child',
      'section:has(#copy-iban-btn) img + div > p:first-child'
    ].join(','));
    for (const title of titles) effects.set(title,()=>typeEleganzaText(title));

    const rows = root.querySelectorAll('[data-ele-frame="programme"] .items-baseline');
    rows.forEach((row,index)=>{
      row.style.setProperty('--ele-row-delay',Math.min(index * 80,240) + 'ms');
      effects.set(row,()=>{
        row.classList.add('ele-programme-visible');
        return ()=>row.classList.remove('ele-programme-visible');
      });
    });

    const visible = new Set();
    const active = new Map();
    function updateMotion() {
      scheduleImages();
      const locked = document.body.classList.contains('locked');
      for (const [element,reset] of active) {
        if (locked || !visible.has(element)) {
          reset();
          active.delete(element);
        }
      }
      if (locked) return;
      for (const element of visible) {
        if (!active.has(element)) active.set(element,effects.get(element)());
      }
    }

    const observer = new IntersectionObserver(entries=>{
      for (const entry of entries) {
        const {target,isIntersecting,intersectionRatio} = entry;
        if (!isIntersecting) visible.delete(target);
        else if (intersectionRatio >= .12) visible.add(target);
      }
      updateMotion();
    },{threshold:[0,.12]});
    for (const element of effects.keys()) observer.observe(element);
    new MutationObserver(updateMotion).observe(document.body,{attributes:true,attributeFilter:['class']});

    document.querySelector('.ele-petals')?.remove();
    const petals = document.createElement('div');
    petals.className = 'ele-petals';
    petals.setAttribute('aria-hidden','true');
    const shapes = ['lila-abierto','perla-curvo','lila-curvo','perla-abierto'];
    for (let index = 0; index < 10; index++) {
      const petal = document.createElement('span');
      petal.dataset.petal = shapes[index % shapes.length];
      petal.style.setProperty('--ele-petal-angle',(index * 39 % 165 - 82) + 'deg');
      petal.style.setProperty('--ele-petal-x',(4 + index * 31 % 90) + '%');
      petal.style.setProperty('--ele-petal-size',(15 + index % 5 * 4) + 'px');
      petal.style.setProperty('--ele-petal-delay',(-index * 1.72) + 's');
      petal.style.setProperty('--ele-petal-duration',(13 + index % 4 * 2) + 's');
      petal.style.setProperty('--ele-petal-drift',(index % 2 ? 38 : -38) + 'px');
      petals.append(petal);
    }
    host.after(petals);
  }

  window.renderEleganza=async function(data,template,media,payload){
    const doc=new DOMParser().parseFromString(await loadTemplate(),'text/html');
    const source=doc.querySelector('.eleganza-root');
    if(!source || !source.querySelector('#rsvp-form') || !source.querySelector('#hero-section'))
      throw Error('El diseño Eleganza está incompleto.');
    setupFonts();
    const root=document.getElementById('root');
    const rv=document.importNode(source,true);
    if(data.colores?.fondo)rv.style.setProperty('--color-background',data.colores.fondo);
    if(data.colores?.texto)rv.style.setProperty('--color-foreground',data.colores.texto);
    if(data.colores?.acento)rv.style.setProperty('--color-primary',data.colores.acento);
    prepareEleganzaFrames(rv);
    applyTexts(rv,data);
    applyPictures(rv,media);
    const editing = new URLSearchParams(location.search).get('editor') === '1';
    if (!editing) {
      for (const image of rv.querySelectorAll('img')) {
        const light = lighterAssets.get(image.src);
        if (!light) continue;
        const original = image.src;
        image.addEventListener('error',()=>{ image.src=original; },{once:true});
        image.width = light.width;
        image.height = light.height;
        image.src = light.url;
      }
    }
    // Mantener cargado el arte de entrada sin esperar a las secciones de abajo.
    const hero = rv.querySelector('#hero-section img');
    hero.loading = 'eager';
    root.replaceChildren(rv);
    document.body.classList.add('eleganza-mode');
    const intro=document.getElementById('weiOverlay');
    intro.classList.add('eleganza-opening');
    const openingArt = intro.querySelector('#weiImg');
    if (openingArt) {
      const fitOpeningArt = () => {
        if (!openingArt.naturalHeight) return;
        intro.style.setProperty('--ele-cover-ratio',String(openingArt.naturalWidth / openingArt.naturalHeight));
        intro.style.setProperty('--ele-cover-art','url(' + JSON.stringify(openingArt.currentSrc) + ')');
      };
      openingArt.addEventListener('load',fitOpeningArt);
      fitOpeningArt();
    }
    media.sobre=selected(media.sobre,MEDIA.sobre);
    media.video=selected(media.video,MEDIA.video);
    if (!editing) {
      media.sobre=lighterAssets.get(media.sobre)?.url || media.sobre;
      media.video=lighterAssets.get(media.video)?.url || media.video;
    }
    media.__eleganza=true;
    window.__ELE_DATE=data.fecha||'2027-09-12T17:00:00+02:00';
    window.__ELE_DEMO=payload.tipo!=='evento';
    window.__ELE_RSVP_FORM=data.googleFormUrl||'';
    window.__ELE_WHATSAPP=data.whatsapp||'';
    if(typeof window.startEleganzaOriginal!=='function')
      throw Error('Las interacciones originales de Eleganza no están disponibles.');
    window.startEleganzaOriginal();
    startEleganzaMotion(rv,root);
    // La música ambiental del HTML original se activa solo con la primera interacción.
    if(!media.musica){
      intro.addEventListener('click',()=>{try{window.__startEleganzaAudio?.();}catch(_){}},{once:true});
    }else{
      const ambient=rv.querySelector('#audio-toggle-btn');
      if(ambient)ambient.hidden=true;
    }
    const dock=document.getElementById('fabDock'),amb=rv.querySelector('#audio-toggle-btn');
    if(dock&&amb) {
      const sync=()=>amb.classList.toggle('is-idle',dock.classList.contains('is-idle')||!dock.classList.contains('visible'));
      new MutationObserver(sync).observe(dock,{attributes:true,attributeFilter:['class']});
      sync();
    }
    document.title=(template.nombre || 'Eleganza')+' · N&S ATELIER';
    return rv;
  };
})();
