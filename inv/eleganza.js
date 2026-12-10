/* Eleganza (Jardín de Como) · adaptador editable, calendario y animaciones.
 * IDs públicos canónicos: eleganza. Alias heredado: jardin-eterno.
 */
(function(){
  'use strict';
  const ASSET_DIR='inv/assets/eleganza/';
  const asset=file=>window.nsSiteUrl(ASSET_DIR+file);
  const MEDIA={
    sobre:asset('sobre-lavanda.webp'),
    video:asset('apertura-lavanda.mp4'),
    hero:asset('marco-interior.webp'),
    when:asset('marco-ubicacion.webp'),
    venue:asset('villa-lavanda.webp'),
    programme:asset('programa-lavanda.webp'),
    dress:asset('vestimenta-lavanda.webp'),
    gifts:asset('marco-regalos.webp'),
    rsvp:asset('marco-confirmacion.webp'),
    footer:asset('marco-cierre.webp'),
    celebration:asset('villa-celebracion.webp'),
    ornament:asset('adorno-celebracion.webp'),
    countdown:asset('marco-cuenta-regresiva.webp')
  };
  const legacyFileMap=new Map([
    ['eleganza-poster.jpg',{url:MEDIA.sobre,width:760,height:1350}],
    ['eleganza.mp4',{url:MEDIA.video}],
    ['hero-frame-oval.png',{url:MEDIA.hero,width:900,height:1438}],
    ['when-where-frame.png',{url:MEDIA.when,width:1125,height:1398}],
    ['venue-villa.png',{url:MEDIA.venue,width:1050,height:1154}],
    ['programme-linen.png',{url:MEDIA.programme,width:1125,height:1398}],
    ['dress-code-frame.png',{url:MEDIA.dress,width:1100,height:1367}],
    ['gifts-frame.png',{url:MEDIA.gifts,width:1000,height:1242}],
    ['rsvp-frame.png',{url:MEDIA.rsvp,width:1000,height:1242}],
    ['footer-frame.png',{url:MEDIA.footer,width:1120,height:625}],
    ['villa-illustration.png',{url:MEDIA.celebration,width:804,height:618}],
    ['key-tassel.png',{url:MEDIA.ornament,width:180,height:224}]
  ]);
  const uploaded='/inv/assets/uploads/eventos/';
  const lighterAssets=new Map([
    [uploaded+'20261201-040816-64198b50-panel-floral-bordado-con-lazo-lavanda.webp','sobre-lavanda.webp',760,1350],
    [uploaded+'20261201-040753-0adf6cf5-silk_ribbon_opening_panels_66c876fb.mp4','apertura-lavanda.mp4'],
    [uploaded+'20261201-041014-478f3cfa-marco-oval-bordado-lavanda-e-marfil.webp','marco-interior.webp',900,1438],
    [uploaded+'20261201-042404-53c3402b-villa-nupcial-bordada-entre-flores-lavanda.webp','villa-lavanda.webp',1050,1154],
    [uploaded+'20261201-042515-74cd552a-imagen-de-chatgpt-30-nov-2026-23_25_05.webp','programa-lavanda.webp',1125,1398],
    [uploaded+'20261201-043019-88467dfb-boda-bordada-en-lavanda-y-crema.webp','vestimenta-lavanda.webp',1100,1367],
    [uploaded+'20261201-043228-7a536980-marco-floral-bordado-en-lavanda.webp','marco-ubicacion.webp',1125,1398]
  ].map(([original,file,width,height])=>[
    window.nsSiteUrl(original),{url:asset(file),width,height}
  ]));

  let templateRequest;
  function loadTemplate() {
    if (!templateRequest) {
      templateRequest=fetch(window.nsAssetUrl('inv/eleganza-template.html?v=jardin-agendar-1'))
        .then(response=>{
          if (!response.ok) throw Error('No se encontró la maqueta completa de Jardín de Como.');
          return response.text();
        })
        .catch(error=>{
          templateRequest=undefined;
          throw error;
        });
    }
    return templateRequest;
  }
  loadTemplate().catch(()=>{});

  const legacy=/^\/?(?:inv\/assets\/)?(?:sobre-portada|apertura-original|melodia-original|jardin-venue|ornamento)\.(?:jpg|webp|png|mp4|mp3|svg)$/i;
  function mapLegacyAsset(value) {
    if (!value || typeof value!=='string') return '';
    const clean=value.split(/[?#]/)[0];
    const name=clean.split('/').pop()||'';
    if (legacyFileMap.has(name) && (/\/__l5e\/assets-v1\//i.test(clean) || /digitalyes/i.test(clean))) {
      return legacyFileMap.get(name).url;
    }
    return '';
  }
  function valid(value) {
    if(!value||typeof value!=='string'||value==='__oculto__')return '';
    const mapped=mapLegacyAsset(value);
    if(mapped)return mapped;
    if(/^https:\/\//i.test(value))return value;
    if(/^\/(?:ns-atelier-web\/)?(?:inv|assets|images)\//i.test(value))return window.nsSiteUrl(value);
    if(/^(?:\.\/)?assets\//i.test(value))return window.nsSiteUrl('inv/'+value.replace(/^\.\//,''));
    return '';
  }
  function selected(value,fallback) {
    if(!value || value==='__oculto__'||legacy.test(value))return fallback;
    return valid(value)||fallback;
  }
  function localizeDateText(input) {
    const raw=String(input||'').trim();
    if (!raw) return '';
    const months={january:'enero',february:'febrero',march:'marzo',april:'abril',may:'mayo',june:'junio',july:'julio',august:'agosto',september:'septiembre',october:'octubre',november:'noviembre',december:'diciembre'};
    const m1=/^(\d{1,2})\s+(january|february|march|april|may|june|july|august|september|october|november|december),?\s+(\d{4})$/i.exec(raw);
    if (m1) return m1[1]+' de '+months[m1[2].toLowerCase()]+' de '+m1[3];
    const m2=/^(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{1,2}),?\s+(\d{4})$/i.exec(raw);
    if (m2) return m2[2]+' de '+months[m2[1].toLowerCase()]+' de '+m2[3];
    return raw;
  }
  function setText(el,value){if(el&&value!==null&&value!==undefined&&String(value).trim())el.textContent=String(value);}
  function fmtDate(input) {
    const raw=String(input||'').trim();
    const m=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    const parts=/^(\d{4})-(\d{2})-(\d{2})/.exec(raw);
    if (parts) {
      const year=+parts[1], month=+parts[2]-1, day=+parts[3];
      if (month>=0 && month<12 && day>=1 && day<=31) return day+' de '+m[month]+' de '+year;
    }
    const date=new Date(raw);
    if(!Number.isFinite(date.valueOf()))return '';
    return date.getDate()+' de '+m[date.getMonth()]+' de '+date.getFullYear();
  }
  function buildCalendarUrl(data,n1,n2) {
    const raw=String(data.fecha||'').trim();
    const parsed=raw?new Date(raw):null;
    let dates='';
    if (parsed && Number.isFinite(parsed.valueOf()) && /T\d{2}:\d{2}/.test(raw)) {
      const stamp=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
      dates=stamp(parsed)+'/'+stamp(new Date(parsed.getTime()+4*3600000));
    } else {
      const day=/^(\d{4}-\d{2}-\d{2})/.exec(raw)?.[1]||'2027-09-12';
      const start=new Date(day+'T00:00:00Z');
      const end=Number.isFinite(+start)?new Date(+start+86400000).toISOString().slice(0,10):day;
      dates=day.replace(/-/g,'')+'/'+end.replace(/-/g,'');
    }
    const calendar=new URL('https://calendar.google.com/calendar/render');
    const titlePrefix=(data.tipo && !/^wedding day$/i.test(data.tipo))?data.tipo:'Boda';
    const couple=[n1,n2].filter(Boolean).join(' & ');
    calendar.search=new URLSearchParams({
      action:'TEMPLATE',
      text:titlePrefix+(couple?' · '+couple:''),
      dates,
      location:[data.lugar,data.direccion].filter(Boolean).join(', '),
      details:'Celebración de '+(couple||'nuestra boda')+'.'
    });
    return calendar.href;
  }
  function applyPictures(rv,media) {
    const q=selector=>rv.querySelector(selector);
    function img(selector,value,fallback){
      const el=q(selector),url=selected(value,fallback);
      if(el&&url){el.src=url;el.decoding='async';el.loading='lazy';}
    }
    img('[data-ele-slot="flores"]',media.flores,MEDIA.hero);
    img('[data-ele-slot="marcoCuenta"]',media.marcoCuenta,MEDIA.countdown);
    img('[data-ele-slot="foto1"]',media.foto1,MEDIA.when);
    img('[data-ele-slot="lugar"]',media.lugar,MEDIA.venue);
    img('[data-ele-slot="villaCelebracion"]',media.villaCelebracion,MEDIA.celebration);
    img('[data-ele-slot="adornoCelebracion"]',media.adornoCelebracion,MEDIA.ornament);
    img('[data-ele-slot="foto3"]',media.foto3,MEDIA.dress);
    img('[data-ele-slot="foto2"]',media.foto2,MEDIA.programme);
    img('[data-ele-slot="regalosImagen"]',media.regalosImagen,MEDIA.gifts);
    img('[data-ele-slot="rsvpImagen"]',media.rsvpImagen,MEDIA.rsvp);
    img('[data-ele-slot="fotoCierre"]',media.fotoCierre,MEDIA.footer);
  }
  function applyTexts(rv,data) {
    const n1=data.nombre1||'Alessia', n2=data.nombre2||'Matteo';
    const date=localizeDateText(data.fechaCorta) || fmtDate(data.fecha) || '12 de septiembre de 2027';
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
    const venue=rv.querySelector('[data-ele-section="venue"]');
    if(venue){
      const ps=venue.querySelectorAll('p');
      if(ps.length>=3){setText(ps[1],data.lugar);setText(ps[2],data.direccion);}
    }
    const celebrations=rv.querySelector('[data-ele-section="celebrations"]');
    if(celebrations){
      const title=celebrations.querySelector('h3');
      if(title&&data.lugar)title.textContent=data.lugar;
      const dateLabel=celebrations.querySelector('.space-y-1\\.5 p:first-child');
      setText(dateLabel,date);
    }
    if(data.vestimenta){
      const dressText=celebrations?.querySelector('.ele-celebration-dress p:nth-child(2)');
      setText(dressText,data.vestimenta);
    }
    if(data.regalos){
      const gift=rv.querySelector('[data-ele-section="gifts"]');
      const lines=gift?.querySelectorAll('.font-body.leading-relaxed p')||[];
      const trimmed=String(data.regalos).trim();
      const isDefault=/^(?:Your presence is the greatest gift\.|Su presencia es el mejor regalo\.)$/i.test(trimmed);
      if (lines.length && trimmed) {
        setText(lines[0],trimmed);
        if (!isDefault) [...lines].slice(1).forEach(line=>{line.textContent='';line.style.display='none';});
      }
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
        setText(ps[2],(data.lugar||'LAGO DE COMO')+' · '+date);
      }
    }
    if(data.mapaUrl&&/^https:\/\//i.test(data.mapaUrl)){
      rv.querySelectorAll('a[href*="maps"]').forEach(link=>link.href=data.mapaUrl);
    }
    const calendarHref=buildCalendarUrl(data,n1,n2);
    rv.querySelectorAll('[data-ele-calendar]').forEach(link=>{link.href=calendarHref;});
    const schedules=rv.querySelector('[data-ele-section="programme"]');
    const rows=schedules?.querySelectorAll('.flex.items-baseline');
    if(rows?.length&&Array.isArray(data.cronograma)&&data.cronograma.length){
      [...rows].forEach((row,i)=>{
        const entry=data.cronograma[i];
        if(!entry){row.style.visibility='hidden';return;}
        row.style.visibility='';
        const spans=row.querySelectorAll('span');
        if(spans.length>=3){
          const time=String(entry.hora||'').trim().split(/\s+/).filter(Boolean);
          spans[0].textContent=time[0]||'';
          spans[1].textContent=time.slice(1).join(' ');
          spans[2].textContent=entry.nombre||'';
        }
      });
    }
    const iban=rv.querySelector('#iban-text');
    const copy=rv.querySelector('#copy-iban-btn');
    if(iban && copy) {
      const syncIban=()=>{
        const text=iban.textContent.trim();
        const empty=!text || text==='Datos bancarios no configurados';
        copy.disabled=empty;
        copy.title=empty?'No se aceptan pagos en esta demo':'Copiar datos bancarios';
      };
      if(data.iban) iban.textContent=data.iban;
      else iban.textContent='Datos bancarios no configurados';
      syncIban();
      new MutationObserver(syncIban).observe(iban,{childList:true,characterData:true,subtree:true});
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
    const groups=[
      ['hero','#hero-section img'],
      ['where','#when-where img'],
      ['programme','[data-ele-section="programme"] img'],
      ['gifts','[data-ele-section="gifts"] img'],
      ['rsvp','#rsvp img'],
      ['footer','footer img']
    ];
    const sizes={
      where:'h2, [data-ele-copy] > p, .leading-relaxed, a',
      programme:'[data-ele-copy] > p, .items-baseline span:first-child, .items-baseline span:last-child',
      gifts:'[data-ele-copy] > p, .leading-relaxed',
      rsvp:'h2, h2 + p, #rsvp-form :is(label, button, span, input)',
      footer:'[data-ele-copy] > p'
    };
    const spacing={
      where:'[data-ele-copy] > p, .leading-relaxed, .ele-where-actions a',
      rsvp:'h2 + p, #rsvp-form, #rsvp-form > div, label[for="rsvp-dietary"]',
      footer:'[data-ele-copy] > p:last-child'
    };
    const frames=[];
    for (const [name,selector] of groups) {
      const art=root.querySelector(selector);
      if (!art) continue;
      const artwork=name==='hero'?art.parentElement:art;
      const frame=artwork.parentElement;
      const copy=artwork.nextElementSibling;
      if (!copy) continue;
      frame.dataset.eleFrame=name;
      copy.dataset.eleCopy='';
      // Quitar medidas heredadas antes de que el panel aplique ajustes personalizados.
      if (sizes[name]) frame.querySelectorAll(sizes[name]).forEach(node=>node.style.removeProperty('font-size'));
      if (spacing[name]) frame.querySelectorAll(spacing[name]).forEach(node=>node.style.removeProperty('margin-top'));
      if (name==='programme') {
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
    let frameRequest=0;
    function fitCopy() {
      frameRequest=0;
      for (const {frame,copy,art} of frames) {
        frame.classList.remove('ele-frame-spacious');
        if (!art.offsetHeight || !copy.offsetHeight) continue;
        const bounds=copy.getBoundingClientRect();
        if (frame.dataset.eleFrame==='gifts') {
          const imageBounds=art.getBoundingClientRect();
          frame.classList.toggle('ele-frame-spacious',bounds.bottom>imageBounds.top+imageBounds.height*.45);
          continue;
        }
        const overflows=[...copy.children].some(child=>{
          const area=child.getBoundingClientRect();
          return area.height && (area.top<bounds.top-1 || area.bottom>bounds.bottom+1);
        });
        frame.classList.toggle('ele-frame-spacious',overflows);
      }
    }
    function scheduleFit() {
      if (!frameRequest) frameRequest=requestAnimationFrame(fitCopy);
    }
    const observer=typeof ResizeObserver==='function'?new ResizeObserver(scheduleFit):null;
    for (const {art} of frames) {
      art.addEventListener('load',scheduleFit);
      observer?.observe(art);
    }
    document.fonts?.ready.then(scheduleFit);
    scheduleFit();
  }

  function typeEleganzaText(element,delayMs=0) {
    const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
    const textNodes=[];
    for (let node=walker.nextNode(); node; node=walker.nextNode()) {
      if (node.data.trim()) textNodes.push(node);
    }
    const runs=textNodes.map(node=>{
      const letters=Array.from(node.data);
      const visible=document.createTextNode('');
      const soft1=document.createElement('span');
      const soft2=document.createElement('span');
      const soft3=document.createElement('span');
      const pending=document.createElement('span');
      soft1.className='ele-type-soft-1';
      soft2.className='ele-type-soft-2';
      soft3.className='ele-type-soft-3';
      pending.className='ele-type-pending';
      pending.textContent=node.data;
      node.replaceWith(visible,soft1,soft2,soft3,pending);
      return {node,letters,visible,soft1,soft2,soft3,pending};
    });
    const total=runs.reduce((length,run)=>length+run.letters.length,0);
    if (!total) return ()=>{};
    element.setAttribute('data-ele-typing','');
    element.classList.remove('ele-type-primed','ele-title-finished');
    const duration=Math.min(1300,Math.max(420,total*32));
    const started=performance.now()+delayMs;
    let frame=0, restored=false;
    function restore() {
      if (restored) return;
      restored=true;
      cancelAnimationFrame(frame);
      for (const {node,visible,soft1,soft2,soft3,pending} of runs) {
        visible.replaceWith(node);
        soft1.remove();
        soft2.remove();
        soft3.remove();
        pending.remove();
      }
      element.removeAttribute('data-ele-typing');
    }
    function render(now) {
      if (!element.isConnected) { restore(); return; }
      const elapsed=now-started;
      if (elapsed<0) { frame=requestAnimationFrame(render); return; }
      if (elapsed>=duration) {
        restore();
        if (element.isConnected && element.matches('h1,h2,h3,[data-ele-frame="programme"] [data-ele-copy] > p,footer [data-ele-copy] > p:first-child')) {
          element.classList.add('ele-title-finished');
        }
        return;
      }
      const progress=Math.min(1,elapsed/duration);
      const eased=1-Math.pow(1-progress,1.35);
      let cursor=Math.floor((total+3)*eased);
      for (const {letters,visible,soft1,soft2,soft3,pending} of runs) {
        const len=letters.length;
        const solidCount=Math.max(0,Math.min(len,cursor-3));
        const s1=cursor-2>0&&cursor-3<len?letters[cursor-3]||'':'';
        const s2=cursor-1>0&&cursor-2<len?letters[cursor-2]||'':'';
        const s3=cursor>0&&cursor-1<len?letters[cursor-1]||'':'';
        const restStart=Math.max(0,Math.min(len,cursor));
        visible.data=letters.slice(0,solidCount).join('');
        soft1.textContent=solidCount<len?s1:'';
        soft2.textContent=solidCount+1<len?s2:'';
        soft3.textContent=solidCount+2<len?s3:'';
        pending.textContent=letters.slice(restStart).join('');
        cursor-=len;
      }
      frame=requestAnimationFrame(render);
    }
    frame=requestAnimationFrame(render);
    return ()=>{
      restore();
      element.classList.remove('ele-title-finished');
    };
  }

  function buildAtmosphere(host) {
    document.querySelector('.ele-petals')?.remove();
    document.querySelector('.ele-atmosphere')?.remove();
    const layer=document.createElement('div');
    layer.className='ele-atmosphere';
    layer.dataset.rvParticle='1';
    layer.setAttribute('aria-hidden','true');

    const petals=document.createElement('div');
    petals.className='ele-petals';
    const shapes=['lila-abierto','perla-curvo','lila-curvo','perla-abierto'];
    for (let index=0; index<14; index++) {
      const petal=document.createElement('span');
      petal.dataset.petal=shapes[index%shapes.length];
      petal.style.setProperty('--ele-petal-angle',(index*43%165-82)+'deg');
      petal.style.setProperty('--ele-petal-x',(3+index*29%92)+'%');
      petal.style.setProperty('--ele-petal-size',(14+index%5*4)+'px');
      petal.style.setProperty('--ele-petal-delay',(-index*1.45)+'s');
      petal.style.setProperty('--ele-petal-duration',(12+index%4*2.2)+'s');
      petal.style.setProperty('--ele-petal-drift',(index%2?42:-42)+'px');
      petals.append(petal);
    }

    const sparkles=document.createElement('div');
    sparkles.className='ele-sparkles';
    const tones=['lila','perla','oro'];
    for (let index=0; index<18; index++) {
      const spark=document.createElement('span');
      spark.className='ele-sparkle';
      spark.dataset.sparkleTone=tones[index%tones.length];
      spark.style.setProperty('--ele-sp-x',(5+index*37%90)+'%');
      spark.style.setProperty('--ele-sp-y',(8+index*23%84)+'%');
      spark.style.setProperty('--ele-sp-size',(8+index%4*3)+'px');
      spark.style.setProperty('--ele-sp-delay',(-index*0.95)+'s');
      spark.style.setProperty('--ele-sp-duration',(4.2+index%5*1.1)+'s');
      spark.style.setProperty('--ele-sp-drift',((index%2?1:-1)*(10+index%3*6))+'px');
      sparkles.append(spark);
    }

    layer.append(petals,sparkles);
    host.after(layer);
  }

  function startEleganzaMotion(root,host) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

    const controller=typeof AbortController==='function'?new AbortController():null;
    window.__eleMotionCleanup?.();
    const stopAll=()=>controller?.abort();
    function isEditor() { return document.documentElement.classList.contains('visual-editor'); }
    const isLocked=()=>document.body.classList.contains('locked');

    // Imágenes y marcos: aparecen suavemente al entrar desde arriba o abajo y laten con suavidad.
    const images=[...root.querySelectorAll('img')];
    const visibleImages=new Set();
    for (const image of images) {
      image.classList.add('ele-image-reveal');
      if (image.matches('.ele-celebration-art img, .ele-celebration-tassel')) {
        image.classList.add('ele-image-float');
      } else {
        image.classList.add('ele-image-pulse');
      }
    }
    const imageObserver=new IntersectionObserver(entries=>{
      for (const entry of entries) {
        if (entry.isIntersecting) visibleImages.add(entry.target);
        else visibleImages.delete(entry.target);
      }
      syncImages();
    },{threshold:[0,0.03]});
    for (const image of images) imageObserver.observe(image);

    function syncImages() {
      if (isEditor()) {
        images.forEach(img=>img.classList.add('ele-image-visible'));
        return;
      }
      if (isLocked()) {
        images.forEach(img=>img.classList.remove('ele-image-visible'));
        return;
      }
      const h=window.innerHeight||800;
      for (const img of images) {
        const inView=visibleImages.has(img) || (()=>{
          const b=img.getBoundingClientRect();
          return b.height>0 && b.bottom>8 && b.top<h-8;
        })();
        img.classList.toggle('ele-image-visible',inView);
      }
    }

    // Todos los textos visibles con tipeo suave repetible al desplazarse arriba o abajo.
    const textSelector=[
      '#hero-section h1 span',
      '#hero-section [data-ele-copy] > div p',
      '#hero-section [data-ele-calendar] span',
      '[data-ele-countdown] .reveal > p',
      '[data-ele-countdown] .tabular-nums + p',
      '#when-where h2',
      '#when-where [data-ele-copy] > p',
      '#when-where .leading-relaxed p',
      '#when-where [data-ele-copy] a',
      '[data-ele-section="venue"] p',
      '[data-ele-section="venue"] a',
      '[data-ele-section="celebrations"] h2',
      '[data-ele-section="celebrations"] h3',
      '[data-ele-section="celebrations"] .ele-celebration-card p',
      '[data-ele-section="celebrations"] .ele-celebration-card a',
      '[data-ele-frame="programme"] [data-ele-copy] > p',
      '[data-ele-frame="programme"] .items-baseline span',
      '[data-ele-frame="gifts"] [data-ele-copy] > p',
      '[data-ele-frame="gifts"] .leading-relaxed p',
      '#iban-text',
      '#rsvp h2',
      '#rsvp [data-ele-copy] > p',
      '#rsvp-form label',
      '#rsvp-form > div > span',
      '#rsvp-form button',
      'footer [data-ele-copy] > p'
    ].join(',');
    const textElements=[...root.querySelectorAll(textSelector)].filter(el=>{
      if (el.closest('#rsvp-confirmation')) return false;
      if (el.closest('.items-baseline') && el.closest('.items-baseline').style.visibility==='hidden') return false;
      return Boolean(el.textContent.trim());
    });
    const effects=new Map();
    const sectionOrder=new Map();
    textElements.forEach(el=>{
      const sec=el.closest('section, footer')||root;
      const idx=sectionOrder.get(sec)||0;
      sectionOrder.set(sec,idx+1);
      const delay=Math.min(idx*95,480);
      effects.set(el,()=>typeEleganzaText(el,delay));
      el.classList.add('ele-type-primed');
    });

    const visibleTexts=new Set();
    const activeTexts=new Map();
    let scrollTimer=0;

    function isActuallyInView(el) {
      const b=el.getBoundingClientRect();
      const h=window.innerHeight||800;
      return b.height>0 && b.bottom>4 && b.top<h-4;
    }

    function updateMotion() {
      syncImages();
      if (isEditor()) {
        for (const [el,reset] of activeTexts) { reset(); activeTexts.delete(el); }
        for (const el of textElements) el.classList.remove('ele-type-primed');
        return;
      }
      const locked=isLocked();
      for (const [el,reset] of activeTexts) {
        if (locked || (!visibleTexts.has(el) && !isActuallyInView(el))) {
          reset();
          activeTexts.delete(el);
          el.classList.add('ele-type-primed');
        }
      }
      if (locked) {
        for (const el of textElements) {
          if (!activeTexts.has(el)) el.classList.add('ele-type-primed');
        }
        return;
      }
      for (const el of textElements) {
        if (visibleTexts.has(el) || isActuallyInView(el)) {
          if (!activeTexts.has(el)) activeTexts.set(el,effects.get(el)());
        } else if (!activeTexts.has(el)) {
          el.classList.add('ele-type-primed');
        }
      }
    }

    const observer=new IntersectionObserver(entries=>{
      for (const entry of entries) {
        if (!entry.isIntersecting) visibleTexts.delete(entry.target);
        else if (entry.intersectionRatio>=0.04) visibleTexts.add(entry.target);
      }
      updateMotion();
    },{threshold:[0,0.04]});
    for (const el of textElements) observer.observe(el);

    const onScroll=()=>{
      clearTimeout(scrollTimer);
      scrollTimer=setTimeout(updateMotion,45);
    };
    const signalOption=controller?{passive:true,signal:controller.signal}:{passive:true};
    window.addEventListener('scroll',onScroll,signalOption);
    window.addEventListener('resize',updateMotion,signalOption);
    const bodyObserver=new MutationObserver(updateMotion);
    bodyObserver.observe(document.body,{attributes:true,attributeFilter:['class']});
    const htmlObserver=new MutationObserver(updateMotion);
    htmlObserver.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
    buildAtmosphere(host);
    updateMotion();
    window.__eleMotionCleanup=()=>{
      stopAll();
      observer.disconnect();
      imageObserver.disconnect();
      bodyObserver.disconnect();
      htmlObserver.disconnect();
      clearTimeout(scrollTimer);
      for (const [,reset] of activeTexts) reset();
      activeTexts.clear();
    };
  }

  window.renderEleganza=async function(data,template,media,payload){
    const doc=new DOMParser().parseFromString(await loadTemplate(),'text/html');
    const source=doc.querySelector('.eleganza-root');
    if(!source || !source.querySelector('#rsvp-form') || !source.querySelector('#hero-section'))
      throw Error('El diseño Jardín de Como está incompleto.');
    setupFonts();
    const root=document.getElementById('root');
    const rv=document.importNode(source,true);
    if(data.colores?.fondo)rv.style.setProperty('--color-background',data.colores.fondo);
    if(data.colores?.texto)rv.style.setProperty('--color-foreground',data.colores.texto);
    if(data.colores?.acento)rv.style.setProperty('--color-primary',data.colores.acento);
    prepareEleganzaFrames(rv);
    applyTexts(rv,data);
    applyPictures(rv,media);
    const editing=new URLSearchParams(location.search).get('editor')==='1';
    if (!editing) {
      for (const image of rv.querySelectorAll('img')) {
        const light=lighterAssets.get(image.src);
        if (!light) continue;
        const original=image.src;
        image.addEventListener('error',()=>{ image.src=original; },{once:true});
        image.width=light.width;
        image.height=light.height;
        image.src=light.url;
      }
    }
    // Mantener cargado el arte de entrada sin esperar a las secciones de abajo.
    const hero=rv.querySelector('#hero-section img');
    hero.loading='eager';
    root.replaceChildren(rv);
    document.body.classList.add('eleganza-mode');
    const intro=document.getElementById('weiOverlay');
    intro.classList.add('eleganza-opening');
    const openingArt=intro.querySelector('#weiImg');
    if (openingArt) {
      const fitOpeningArt=()=>{
        if (!openingArt.naturalHeight) return;
        intro.style.setProperty('--ele-cover-ratio',String(openingArt.naturalWidth/openingArt.naturalHeight));
        intro.style.setProperty('--ele-cover-art','url('+JSON.stringify(openingArt.currentSrc)+')');
      };
      openingArt.addEventListener('load',fitOpeningArt);
      fitOpeningArt();
    }
    media.sobre=selected(media.sobre,MEDIA.sobre);
    media.video=selected(media.video,MEDIA.video);
    if (!editing) {
      media.sobre=lighterAssets.get(media.sobre)?.url||media.sobre;
      media.video=lighterAssets.get(media.video)?.url||media.video;
    }
    media.__eleganza=true;
    window.__ELE_DATE=data.fecha||'2027-09-12T17:00:00+02:00';
    window.__ELE_DEMO=payload.tipo!=='evento';
    window.__ELE_RSVP_FORM=data.googleFormUrl||'';
    window.__ELE_WHATSAPP=data.whatsapp||'';
    if(typeof window.startEleganzaOriginal!=='function')
      throw Error('Las interacciones originales de Jardín de Como no están disponibles.');
    window.startEleganzaOriginal();
    // Esperar a connectVisual/mostrarInvitacionES antes de animar nodos de texto.
    requestAnimationFrame(()=>{
      if (rv.isConnected) startEleganzaMotion(rv,root);
    });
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
    document.title=(template.nombre||'Jardín de Como')+' · N&S ATELIER';
    return rv;
  };
})();
