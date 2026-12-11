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
      ['img[src*="schedule-frame"]',media.foto1],
      ['img[src*="dresscode-embroidery"]',media.foto2],
      ['img[src*="mesa-majestic"]',media.foto3],
      ['footer img',media.fotoCierre]
    ];
    for(const [selector,value] of images) {
      if(value&&value!=='__oculto__')setImage(el(rv,selector),value);
    }
    const extraPhoto = mediaUrl(media.foto4,'');
    if (extraPhoto) {
      const section = document.createElement('section');
      section.className = 'odette-photo-frame';
      const photo = document.createElement('img');
      photo.alt = 'Foto 4 de la pareja';
      photo.dataset.odettePhoto4 = '';
      setImage(photo,extraPhoto);
      section.append(photo);
      el(rv,'#rsvp').before(section);
    }
    // Si falla algún recurso externo, conservar una ilustración legible.
    rv.querySelectorAll('img').forEach(image=>{
      image.addEventListener('error',()=>{
        if(image.dataset.odetteFallback==='1')return;
        image.dataset.odetteFallback='1';
        image.src=poster;
        image.style.objectFit='contain';
      },{once:true});
    });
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
        if (node.closest('form')) continue;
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
    const card = form.parentElement;
    const envelope = document.createElement('button');
    envelope.type = 'button';
    envelope.className = 'odette-rsvp-envelope';
    envelope.setAttribute('aria-expanded','false');
    card.id = card.id || 'odette-rsvp-card';
    envelope.setAttribute('aria-controls',card.id);
    envelope.innerHTML = `
      <span class="odette-envelope-art">
        <img data-odette-envelope="closed" alt="Sobre cerrado" src="https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/92975728-5ff1-4e43-bd99-fd8116d4ab6d/rsvp-envelope-cerrado.png">
        <img data-odette-envelope="open" alt="Sobre abierto" src="https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/66d85f68-15cb-430b-91c5-0bb336c4c7ea/rsvp-envelope-abierto.png">
      </span>
      <span class="odette-envelope-label">Toca para abrir o cerrar el sobre</span>`;
    card.before(envelope);
    const editing = new URLSearchParams(location.search).get('editor') === '1' && window.parent !== window;
    const toggleForm = open => {
      envelope.setAttribute('aria-expanded',String(open));
      card.hidden = !open;
    };
    toggleForm(false);
    envelope.addEventListener('click',()=>toggleForm(card.hidden));
    if (editing) requestAnimationFrame(()=>{
      if (document.documentElement.classList.contains('visual-editor')) toggleForm(true);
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
    const namesBlock=Array.from(form.querySelectorAll('input[placeholder="Nombre completo"]'));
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
      if(payload.tipo==='evento'&&/^https:\/\//i.test(data.googleFormUrl||'')){
        try { window.open(linkInSpanish(data.googleFormUrl),'_blank','noopener'); toggleForm(false); return; } catch { /* Usar el siguiente método configurado. */ }
      }
      const number=String(data.whatsapp||'').replace(/\D/g,'');
      if(payload.tipo==='evento'&&number.length>=10){
        const msg='Confirmación de asistencia - '+name+' | '+(attend==='yes'?'Asistiré':'No asistiré')+
          ' | Invitados: '+guests+' | Transporte: '+(transport==='yes'?'Sí':'No');
        window.open('https://wa.me/'+number+'?text='+encodeURIComponent(msg),'_blank','noopener'); toggleForm(false); return;
      }
      if (payload.tipo !== 'evento') toggleForm(false);
      feedback.hidden=false;
      feedback.textContent=payload.tipo==='evento'?
        'Esta invitación aún no tiene un destino para confirmar asistencia.':'Esta es una demostración. No se ha enviado ni guardado ninguna confirmación.';
    });
    const hero=el(rv,'#hero');
    const heroRsvp = hero?.querySelector('button');
    if (heroRsvp) {
      heroRsvp.classList.add('odette-hero-rsvp');
      heroRsvp.addEventListener('click',()=>{
        toggleForm(true);
        section.scrollIntoView({behavior:'smooth'});
      });
    }
    const scrollBtn=hero?.querySelectorAll('button')[1];
    scrollBtn?.addEventListener('click',()=>el(rv,'#countdown')?.scrollIntoView({behavior:'smooth'}));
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
    const schedule = rv.querySelector('img[src*="schedule-frame"]')?.closest('section');
    if (schedule) {
      schedule.dataset.odetteSchedule = '';
      schedule.querySelectorAll('[data-odette-reveal].grid svg').forEach(icon=>{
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
