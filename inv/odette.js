/* Odette · visor público editable. ID canónico odette; alias noche-dorada.
 * La muestra nunca registra confirmaciones RSVP ni pagos ficticios.
 */
(function(){
  'use strict';
  const ORIGIN='https://template-odette.thedigitalyes.com';
  const COVER='assets/catalogo/odette.webp';
  const INTRO=ORIGIN+'/__l5e/assets-v1/65b140d3-15ac-4976-af1b-b43dabf43b3c/envelope-video-2.mp4';
  const EMPTY=/^(?:sobre-portada|apertura-original|melodia-original|jardin-venue|ornamento)\./i;

  function mediaUrl(value,fallback) {
    const str=String(value||'').trim();
    if(!str||str==='__oculto__'||EMPTY.test(str.split('/').pop()||'')) return fallback||'';
    if(/^https:\/\//.test(str))return str;
    if(/^\/(?:ns-atelier-web\/)?(?:assets|inv|images)\//.test(str))return window.nsSiteUrl(str);
    if(/^(?:\.\/)?assets\//.test(str))return window.nsSiteUrl('inv/'+str.replace(/^\.\//,''));
    return fallback||'';
  }
  function text(el,value) {if(el&&value!==null&&value!==undefined&&String(value).trim())el.textContent=String(value);}
  function el(rv,selector){return rv.querySelector(selector);}
  function readableDate(input) {
    const date=new Date(input);
    if(!Number.isFinite(date.getTime()))return '';
    return date.toLocaleDateString('es-PE',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  }
  function setImage(img,value) {
    const src=mediaUrl(value,'');
    if(!img||!src)return;
    img.src=src;
    img.loading='lazy'; img.decoding='async';
  }
  function setMedia(rv,data,media) {
    const poster=window.nsSiteUrl(COVER);
    const heroVideo=el(rv,'#hero video');
    const videoUrl=mediaUrl(media.videoHero,heroVideo?.src||'');
    if(heroVideo&&videoUrl){
      heroVideo.setAttribute('poster',poster);
      heroVideo.src=videoUrl;
      heroVideo.muted=true;
      heroVideo.playsInline=true;
      heroVideo.preload='metadata';
      heroVideo.addEventListener('error',()=>{
        heroVideo.style.opacity='0';
        heroVideo.parentElement.style.background='center / cover no-repeat url("'+poster+'")';
      },{once:true});
      heroVideo.play().catch(()=>{heroVideo.setAttribute('controls','controls');});
    }
    const images=[
      ['#countdown img',media.flores],
      ['#when-where img',media.lugar],
      ['footer img',media.fotoCierre]
    ];
    for(const [selector,value] of images) {
      if(value&&value!=='__oculto__')setImage(el(rv,selector),value);
    }
    // Gallery fields must never replace decorative section artwork.
    mountGallery(rv,media);
    // Si falla algún recurso externo, conservar una ilustración legible.
    rv.querySelectorAll('img').forEach(image=>{
      image.addEventListener('error',()=>{
        if(image.hasAttribute('data-odette-gallery-photo') || image.dataset.odetteFallback==='1')return;
        image.dataset.odetteFallback='1';
        image.src=poster;
        image.style.objectFit='contain';
      },{once:true});
    });
  }
  function mountGallery(rv,media) {
    const photos=['foto1','foto2','foto3','foto4']
      .map(field=>({field,src:mediaUrl(media[field],'')})).filter(p=>p.src);
    const anchor=el(rv,'#rsvp');
    if(!photos.length||!anchor)return;
    const section=document.createElement('section');
    section.id='odette-gallery';
    section.className='odette-gallery';
    section.dataset.legacyPhoto4=String(photos.some(p=>p.field==='foto4'));
    section.setAttribute('aria-labelledby','odette-gallery-title');
    const title=document.createElement('h2');
    title.id='odette-gallery-title';title.className='font-display';
    title.textContent='Nuestros recuerdos';
    const track=document.createElement('div');
    track.className='odette-gallery-track';track.id='odette-gallery-track';
    track.tabIndex=0;track.setAttribute('aria-label','Galería de fotografías; desliza para navegar');
    const slides=photos.map(({field,src})=>{
      const slide=document.createElement('div');
      slide.className='odette-gallery-slide';
      const photo=document.createElement('img');
      photo.id='odette-gallery-'+field;photo.dataset.odetteGalleryPhoto=field;
      photo.alt='Foto '+field.slice(4)+' de la pareja';photo.draggable=false;
      setImage(photo,src);slide.append(photo);track.append(slide);
      return slide;
    });
    const controls=document.createElement('div');
    controls.className='odette-gallery-controls';controls.dataset.nacarTextControl='';
    function button(label,symbol){
      const b=document.createElement('button');b.type='button';
      b.setAttribute('aria-label',label);b.setAttribute('aria-controls',track.id);
      b.textContent=symbol;return b;
    }
    const previous=button('Foto anterior','‹'),next=button('Foto siguiente','›');
    const count=document.createElement('span');count.setAttribute('aria-live','polite');
    controls.append(previous,count,next);section.append(title,track,controls);anchor.before(section);
    const available=()=>slides.filter(slide=>getComputedStyle(slide).display!=='none');
    function closestIndex(items){
      const left=track.getBoundingClientRect().left;
      return items.reduce((best,slide,i)=>Math.abs(slide.getBoundingClientRect().left-left)<
        Math.abs(items[best].getBoundingClientRect().left-left)?i:best,0);
    }
    function refresh(){
      const items=available(),index=items.length?closestIndex(items):0;
      controls.hidden=items.length<2;previous.disabled=index===0;next.disabled=index>=items.length-1;
      count.textContent=items.length?(index+1)+' / '+items.length:'';
    }
    function focusSlide(slide,instant=false){
      if(!slide)return;
      const left=track.scrollLeft+slide.getBoundingClientRect().left-track.getBoundingClientRect().left;
      track.scrollTo({left,behavior:instant||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
    function move(delta){
      const items=available();
      if(items.length)focusSlide(items[Math.max(0,Math.min(items.length-1,closestIndex(items)+delta))]);
    }
    previous.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
    track.addEventListener('scroll',refresh,{passive:true});
    track.addEventListener('keydown',event=>{
      if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
        event.preventDefault();move(event.key==='ArrowLeft'?-1:1);
      }
    });
    slides.forEach(slide=>slide.firstElementChild.addEventListener('atelier-focus-gallery',()=>focusSlide(slide,true)));
    const observer=new MutationObserver(refresh);
    observer.observe(track,{subtree:true,attributes:true,attributeFilter:['style','data-atelier-hidden','hidden']});
    refresh();
  }
  function linkInSpanish(href) {
    const url = new URL(href);
    if (['www.google.com','maps.google.com','docs.google.com'].includes(url.hostname)) {
      url.searchParams.set('hl','es');
    }
    return url.href;
  }

  function setTexts(rv,data) {
    const first=data.nombre1||'Waleed',second=data.nombre2||'Julia';
    const shortDate = String(data.fechaCorta || '').trim();
    const englishDate = /\b(?:january|february|march|april|may|june|july|august|september|october|november|december)\b/i;
    const date = (englishDate.test(shortDate) ? '' : shortDate) || readableDate(data.fecha) || '29 de septiembre de 2026';
    const heroSpans=rv.querySelectorAll('#hero h1 span');
    if(heroSpans.length>=3){text(heroSpans[0],first);text(heroSpans[2],second);}
    const heroDate=rv.querySelector('#hero .flex-1 > span:last-child');
    text(heroDate,date.toUpperCase());
    if (heroDate) {
      const calendar = document.createElement('a');
      calendar.dataset.eleCalendar = '';
      calendar.className = 'invitation-calendar-button';
      const label = document.createElement('span');
      label.textContent = 'Agendar';
      calendar.append(label);
      heroDate.after(calendar);
    }
    const foot=rv.querySelector('footer');
    if(foot) {
      text(foot.querySelector('.font-script'),first+' & '+second);
      text(foot.querySelector('.font-semibold'),date);
    }
    const when=rv.querySelector('#when-where');
    const where=when?.querySelectorAll('.absolute.inset-x-0.top-\\[68\\%\\] p')||[];
    if(where.length>=3){
      text(where[0],data.lugar);
      text(where[1],data.direccion);
      text(where[2],date);
    }
    const venueLink=when?.querySelector('a[href*="maps"]');
    if(venueLink&&/^https:\/\//i.test(data.mapaUrl||'')) venueLink.href=data.mapaUrl;
    for (const link of rv.querySelectorAll('a[href^="https://"]')) {
      try { link.href = linkInSpanish(link.href); } catch { /* Conservar enlace introducido. */ }
    }
    if(data.vestimenta) {
      const dress=Array.from(rv.querySelectorAll('section')).find(s=>s.textContent.includes('Código de vestimenta'));
      if(dress)text(dress.querySelector('.font-medium'),data.vestimenta);
    }
    if(Array.isArray(data.cronograma)&&data.cronograma.length) {
      const schedule=Array.from(rv.querySelectorAll('section')).find(s=>s.textContent.includes('Programa'));
      const rows=schedule?.querySelectorAll('.grid.grid-cols-\\[1fr_auto_1fr\\]')||[];
      [...rows].forEach((row,i)=>{
        const e=data.cronograma[i];if(!e){row.hidden=true;return;}
        const labels=row.querySelectorAll('span');
        if(labels.length>=2){text(labels[0],e.hora);text(labels[labels.length-1],e.nombre);}
      });
    }
    if(data.despedida)text(foot?.querySelector('p.font-script'),data.despedida);
  }
  function setCountdown(rv,value) {
    const target=new Date(value||'2026-09-29T15:30:00-03:00').valueOf();
    const spans=rv.querySelectorAll('#countdown .absolute span.font-display');
    function draw(){
      let ms=Math.max(0,target-Date.now());
      const values=[Math.floor(ms/86400000),Math.floor(ms/3600000)%24,
        Math.floor(ms/60000)%60,Math.floor(ms/1000)%60];
      spans.forEach((x,i)=>text(x,String(values[i]||0).padStart(2,'0')));
    }
    draw();const timer=setInterval(()=>{if(!rv.isConnected){clearInterval(timer);return;}draw();},1000);
  }
  function makeReveals(rv) {
    if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    if (document.documentElement.classList.contains('visual-editor')) return;
    const observer = new IntersectionObserver(entries=>{
      for (const {target,isIntersecting} of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (target.matches('img')) {
          if (target.complete && target.naturalWidth) target.classList.add('odette-in-view');
          else target.addEventListener('load',()=>target.classList.add('odette-in-view'),{once:true});
        } else {
          target.classList.add('odette-in-view');
        }
      }
    },{threshold:0.02});
    function observeContent() {
      if (document.body.classList.contains('locked')) return;
      unlocked.disconnect();
      for (const node of rv.querySelectorAll('h1 span,h2,h3,p,img')) {
        if (node.closest('form,.odette-rsvp-envelope,.odette-gallery')) continue;
        node.classList.add(node.matches('img')?'odette-image-motion':'odette-type-motion');
        observer.observe(node);
      }
    }
    const unlocked = new MutationObserver(observeContent);
    unlocked.observe(document.body,{attributes:true,attributeFilter:['class']});
    observeContent();
  }
  function enableGifts(rv,data,payload) {
    const section=Array.from(rv.querySelectorAll('section')).find(s=>s.textContent.includes('Regalos'));
    const btn=section?.querySelector('button[aria-label]');
    if(!btn)return;
    const panel=document.createElement('div');
    panel.className='odette-gifts-detail';
    panel.hidden=true;
    panel.textContent=payload.tipo==='evento'&&data.regalos?
      data.regalos:'El detalle de los regalos se personaliza para cada pareja.';
    btn.after(panel);
    btn.addEventListener('click',()=>{panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',String(!panel.hidden));});
  }
  function wireRsvp(rv,data,payload) {
    const section=el(rv,'#rsvp');
    const form=section?.querySelector('form');if(!form)return;
    section.querySelector('img[src*="cala-marcasitios"]')?.remove();
    const card = form.parentElement;
    card.id = card.id || 'odette-rsvp-card';
    card.classList.add('odette-rsvp-collapse');

    const editorBar = document.createElement('div');
    editorBar.className = 'odette-envelope-editor-bar';
    editorBar.dataset.nacarTextControl = '';
    const previewToggle = document.createElement('button');
    previewToggle.type = 'button';
    previewToggle.className = 'odette-envelope-preview-toggle';
    previewToggle.dataset.nacarTextControl = '';
    previewToggle.textContent = 'Abrir / cerrar sobre';
    editorBar.append(previewToggle);

    const closedSrc = window.nsSiteUrl('inv/assets/odette/sobre-cerrado.webp');
    const openSrc = window.nsSiteUrl('inv/assets/odette/sobre-abierto.webp');
    const envelope = document.createElement('button');
    envelope.type = 'button';
    envelope.className = 'odette-rsvp-envelope';
    envelope.setAttribute('aria-expanded','false');
    envelope.setAttribute('aria-controls',card.id);
    envelope.innerHTML = `
      <span class="odette-envelope-art">
        <img data-odette-envelope="closed" alt="Sobre cerrado de asistencia" draggable="false" src="${closedSrc}">
        <img data-odette-envelope="open" alt="Sobre abierto de asistencia" draggable="false" src="${openSrc}">
      </span>
      <span class="odette-envelope-label">Toca para abrir</span>`;
    card.before(editorBar, envelope);

    let isOpen = false;
    const toggleForm = (open, instant = false) => {
      isOpen = Boolean(open);
      if (instant) card.style.transition = 'none';
      envelope.setAttribute('aria-expanded', String(isOpen));
      card.classList.toggle('is-open', isOpen);
      card.inert = !isOpen;
      if (instant) {
        void card.offsetHeight;
        card.style.transition = '';
      }
    };
    toggleForm(false, true);

    envelope.addEventListener('click', () => {
      const next = !isOpen;
      toggleForm(next);
      if (next) {
        setTimeout(() => {
          if (isOpen && card.isConnected) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 260);
      }
    });

    previewToggle.addEventListener('click', () => {
      toggleForm(!isOpen);
    });

    section.addEventListener('atelier-reveal-target', event => {
      const t = event.target;
      if (!(t instanceof Element)) return;
      if (t.matches('[data-odette-envelope="closed"], .odette-envelope-label')) {
        toggleForm(false, true);
      } else if (t.matches('[data-odette-envelope="open"]') || card.contains(t)) {
        toggleForm(true, true);
      }
    });

    document.addEventListener('click', event => {
      if (!isOpen || !rv.isConnected) return;
      if (document.documentElement.classList.contains('visual-editor')) return;
      const t = event.target;
      if (!(t instanceof Element)) return;
      if (card.contains(t) || envelope.contains(t)) return;
      if (t.closest('#fabDock, dialog, [data-nacar-text-control], .odette-hero-rsvp')) return;
      toggleForm(false);
    });

    if (payload.tipo === 'evento' && /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec(?:\?|$)/.test(payload.confirmacion?.url || '')) {
      const integrated = document.createElement('button');
      integrated.id = 'open-rsvp';
      integrated.type = 'button';
      integrated.className = 'invitation-calendar-button';
      integrated.textContent = 'Completar confirmación';
      form.hidden = true;
      form.after(integrated);
      // El formulario integrado conserva el enlace privado y su propio registro.
      document.addEventListener('click',event=>{
        if (event.target.closest?.('#open-rsvp')) toggleForm(false);
      },true);
    }
    const groups=section.querySelectorAll('[role="radiogroup"]');
    groups.forEach(g=>g.addEventListener('click',event=>{
      const radio=event.target.closest('button[role="radio"]');
      if(!radio||!g.contains(radio))return;
      g.querySelectorAll('button[role="radio"]').forEach(x=>{x.setAttribute('aria-checked',String(x===radio));x.dataset.state=x===radio?'checked':'unchecked';});
    }));
    const stepper=Array.from(form.querySelectorAll('button[type="button"]')).filter(b=>b.textContent.trim()==='+'||b.textContent.trim()==='-');
    const countEl=stepper[0]?.parentElement?.querySelector('span');
    let guests=1;
    stepper.forEach(button=>button.addEventListener('click',()=>{
      guests=Math.max(1,Math.min(10,guests+(button.textContent.trim()==='+'?1:-1)));
      if(countEl)countEl.textContent=String(guests);
      stepper.forEach(b=>b.disabled=b.textContent.trim()==='-'&&guests===1);
    }));
    const namesBlock=Array.from(form.querySelectorAll('input:not([name="website"]):not([type="radio"]):not([type="checkbox"])'));
    const feedback=document.createElement('p');
    feedback.className='odette-rsvp-feedback';
    feedback.setAttribute('role','status');feedback.hidden=true;
    card.after(feedback);
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(!form.reportValidity())return;
      const name=namesBlock[0]?.value.trim()||'Invitado';
      const attend=groups[0]?.querySelector('button[aria-checked="true"]')?.value||'yes';
      const transport=groups[1]?.querySelector('button[aria-checked="true"]')?.value||'no';
      toggleForm(false);
      if(payload.tipo==='evento'&&/^https:\/\//i.test(data.googleFormUrl||'')){
        try { window.open(linkInSpanish(data.googleFormUrl),'_blank','noopener'); return; } catch { /* Usar el siguiente método configurado. */ }
      }
      const number=String(data.whatsapp||'').replace(/\D/g,'');
      if(payload.tipo==='evento'&&number.length>=10){
        const msg='Confirmación de asistencia - '+name+' | '+(attend==='yes'?'Asistiré':'No asistiré')+
          ' | Invitados: '+guests+' | Transporte: '+(transport==='yes'?'Sí':'No');
        window.open('https://wa.me/'+number+'?text='+encodeURIComponent(msg),'_blank','noopener'); return;
      }
      feedback.hidden=false;
      feedback.textContent=payload.tipo==='evento'?
        'Gracias, tu respuesta fue preparada. (Configura WhatsApp o Google Forms en el panel para recibirla).':'Gracias por confirmar (vista de demostración: la respuesta se guardó en el sobre sin enviarse).';
      envelope.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    const hero=el(rv,'#hero');
    const heroButtons = hero?.querySelectorAll('button') || [];
    const heroRsvp = heroButtons[0];
    if (heroRsvp) {
      heroRsvp.classList.add('odette-hero-rsvp');
      heroRsvp.addEventListener('click',()=>{
        toggleForm(true);
        section.scrollIntoView({behavior:'smooth'});
      });
    }
    const scrollBtn=heroButtons[1];
    if (scrollBtn) {
      scrollBtn.classList.add('odette-hero-scroll');
      scrollBtn.addEventListener('click',()=>el(rv,'#countdown')?.scrollIntoView({behavior:'smooth'}));
    }
  }
  function fonts(){
    if(document.getElementById('odette-fonts'))return;
    const link=document.createElement('link');link.id='odette-fonts';link.rel='stylesheet';
    link.href='https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:wght@400;500;600&family=Jost:wght@300;400;500;600&display=swap';
    link.media='print';link.onload=()=>link.media='all';document.head.append(link);
  }
  window.renderOdette=async function renderOdette(data,template,media,payload){
    const response=await fetch(window.nsSiteUrl('inv/odette-template.html?v=movimiento-es'),{cache:'no-cache'});
    if(!response.ok)throw Error('No se pudo cargar la demo Odette.');
    const doc=new DOMParser().parseFromString(await response.text(),'text/html');
    const markup=doc.querySelector('.odette-root');
    if(!markup||!markup.querySelector('#hero')||!markup.querySelector('#rsvp'))throw Error('La plantilla Odette está incompleta.');
    const root=document.getElementById('root');
    root.replaceChildren(document.importNode(markup,true));
    const rv=el(root,'.odette-root');
    fonts();document.body.classList.add('odette-mode');
    const background = String(data.colores?.fondo || '').trim();
    if (/^#[\da-f]{6}$/i.test(background) && !/^#(?:282421|000000)$/i.test(background)) {
      rv.style.background = background;
    }
    if(data.colores?.texto)rv.style.color=data.colores.texto;
    const scheduleFrame = rv.querySelector('img[src*="schedule-frame"]');
    const schedule = scheduleFrame?.closest('section');
    if (schedule) {
      scheduleFrame.removeAttribute('aria-hidden');
      scheduleFrame.alt = 'Marco del programa';
      schedule.dataset.odetteSchedule = '';
      schedule.querySelectorAll('.grid svg').forEach(icon=>{
        icon.parentElement.dataset.odetteIcon = '';
      });
    }
    setTexts(rv,data);setMedia(rv,data,media);setCountdown(rv,data.fecha);
    wireRsvp(rv,data,payload);enableGifts(rv,data,payload);
    requestAnimationFrame(()=>{ if(rv.isConnected) makeReveals(rv); });
    media.sobre=mediaUrl(media.sobre,window.nsSiteUrl(COVER));
    media.video=mediaUrl(media.video,INTRO);
    media.__odette=true;
    document.getElementById('weiOverlay').classList.add('odette-opening');
    document.title='Odette · N&S ATELIER';
    return rv;
  };
})();
