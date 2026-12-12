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
  // Shared logical mobile canvas: every saved pixel position, font and
  // decoration scales together, rather than reflowing in the panel iframe.
  function mountUniformLayout(rv,host) {
    if(!window.CSS?.supports('zoom','0.9'))return;
    const designWidth=390, maxWidth=540;
    let last=0;
    function fit(){
      if(!rv.isConnected){observer?.disconnect();window.removeEventListener('resize',fit);return;}
      const available=host.clientWidth;
      if(!available)return;
      const width=Math.min(available,maxWidth);
      if(width===last)return;
      last=width;
      rv.style.setProperty('--odette-preview-scale',String(width/designWidth));
      rv.classList.add('odette-uniform-layout');
    }
    const observer=typeof ResizeObserver==='function'?new ResizeObserver(fit):null;
    observer?.observe(host);
    window.addEventListener('resize',fit,{passive:true});
    window.addEventListener('pagehide',()=>{observer?.disconnect();window.removeEventListener('resize',fit);},{once:true});
    fit();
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
      const scale=track.clientWidth ? track.getBoundingClientRect().width/track.clientWidth : 1;
      const left=track.scrollLeft+(slide.getBoundingClientRect().left-track.getBoundingClientRect().left)/(scale||1);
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
  // Non-destructive, viewport-scoped animation of the original artwork.
  // Canvas only composites existing pixels; it never reads them back (remote assets are supported).
  function mountArtworkMotion(rv) {
    const sources=[
      [rv.querySelector('#hero video'),'hero'],
      [rv.querySelector('#countdown img'),'countdown'],
      [rv.querySelector('#when-where img'),'venue'],
      [rv.querySelector('img[alt="Ilustración del código de vestimenta"]'),'dress']
    ].filter(([source])=>source);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    if(reduced.matches||!('IntersectionObserver' in window))return;
    const layers=new Map();
    const visible=new Set();
    let frame=0,last=0;
    function createLayer(source,kind) {
      const parent=source.parentElement;
      if(getComputedStyle(parent).position==='static')parent.style.position='relative';
      const canvas=document.createElement('canvas');
      canvas.className='odette-art-motion';canvas.setAttribute('aria-hidden','true');
      canvas.hidden=true;
      source.after(canvas);
      const ctx=canvas.getContext('2d');
      const original=document.createElement('canvas'),patch=document.createElement('canvas');
      const orig=original.getContext('2d'),p=patch.getContext('2d');
      if(!ctx||!orig||!p){canvas.remove();return null;}
      return {source,kind,canvas,ctx,original,orig,patch,p,started:0,entered:0};
    }
    function sync(layer) {
      const {source,canvas,original}=layer;
      const style=getComputedStyle(source);
      const w=source.clientWidth,h=source.clientHeight;
      if(!w||!h||style.display==='none'||style.visibility==='hidden'||Number(style.opacity)===0)return false;
      const video=source.tagName==='VIDEO';
      const iw=video?source.videoWidth:source.naturalWidth,ih=video?source.videoHeight:source.naturalHeight;
      if(!iw||!ih||(video&&source.readyState<2))return false;
      // Keep animation light on phones; the actual full-resolution artwork is still underneath.
      const ratio=Math.min(1,540/w,960/h);
      const cw=Math.max(1,Math.round(w*ratio)),ch=Math.max(1,Math.round(h*ratio));
      if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;original.width=cw;original.height=ch;}
      canvas.style.left=source.offsetLeft+'px';canvas.style.top=source.offsetTop+'px';
      canvas.style.width=w+'px';canvas.style.height=h+'px';
      canvas.style.transform=style.transform;canvas.style.transformOrigin=style.transformOrigin;
      canvas.style.translate=style.translate;canvas.style.rotate=style.rotate;canvas.style.scale=style.scale;
      canvas.style.opacity=style.opacity;
      canvas.style.borderRadius=style.borderRadius;
      const fit=style.objectFit;
      let dw=cw,dh=ch;
      if(fit==='contain'||fit==='cover'){
        const factor=fit==='contain'?Math.min(cw/iw,ch/ih):Math.max(cw/iw,ch/ih);
        dw=iw*factor;dh=ih*factor;
      }
      layer.orig.clearRect(0,0,cw,ch);
      try{layer.orig.drawImage(source,(cw-dw)/2,(ch-dh)/2,dw,dh);}
      catch{return false;}
      return true;
    }
    // Each bend is feathered at its edges, so the stationary background and
    // the moving embroidery blend together without moving the text or architecture.
    function wind(layer,x,y,width,height,t,phase,strength,side) {
      const {canvas,ctx,original,patch,p}=layer;
      const W=canvas.width,H=canvas.height;
      const sx=Math.round(x*W),sy=Math.round(y*H);
      const pw=Math.max(2,Math.round(width*W)),ph=Math.max(2,Math.round(height*H));
      if(patch.width!==pw||patch.height!==ph){patch.width=pw;patch.height=ph;}
      p.clearRect(0,0,pw,ph);
      const strips=Math.min(32,Math.ceil(ph/6));
      for(let i=0;i<strips;i++){
        const a=Math.floor(i*ph/strips),b=Math.floor((i+1)*ph/strips);
        const u=(a+b)/(2*ph);
        const bend=Math.sin(t*1.35+phase+u*2.7)*strength*W*Math.sin(Math.PI*u);
        const shift=side*bend;
        // The crop is taken from the same artwork and never stretches its layout box.
        const fromX=Math.max(0,Math.min(W-pw,sx-shift));
        p.drawImage(original,fromX,sy+a,pw,b-a,0,a,pw,b-a);
      }
      p.globalCompositeOperation='destination-in';
      const horizontal=p.createLinearGradient(0,0,pw,0);
      const mask=alpha=>'rgba(0,0,0,'+alpha+')';
      horizontal.addColorStop(0,mask(side===1?.92:0));
      horizontal.addColorStop(.18,mask(1));horizontal.addColorStop(.82,mask(1));
      horizontal.addColorStop(1,mask(side===-1?.92:0));
      p.fillStyle=horizontal;p.fillRect(0,0,pw,ph);
      const vertical=p.createLinearGradient(0,0,0,ph);
      vertical.addColorStop(0,mask(0));vertical.addColorStop(.15,mask(1));
      vertical.addColorStop(.85,mask(1));vertical.addColorStop(1,mask(0));
      p.fillStyle=vertical;p.fillRect(0,0,pw,ph);
      p.globalCompositeOperation='source-over';
      ctx.drawImage(patch,sx,sy);
    }
    function rings(layer,t) {
      const {canvas,ctx,original}=layer,W=canvas.width,H=canvas.height;
      // The original image contains the four rings, while the numbers are HTML.
      // Rotate only the circular image crops around their original centers.
      [.165,.3875,.61,.833].forEach((fraction,i)=>{
        const x=W*fraction,y=H*.607,r=W*.104;
        ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.clip();
        ctx.translate(x,y);ctx.rotate(t*(i%2?-.17:.17));
        ctx.drawImage(original,-x,-y);ctx.restore();
      });
    }
    function sparkles(layer,t) {
      const {canvas,ctx}=layer,W=canvas.width,H=canvas.height;
      // Small glints follow the line of the embroidered garments rather than
      // flashing the entire image or the accompanying text.
      const points=[[.105,.68],[.205,.54],[.315,.70],[.42,.47],[.52,.64],[.63,.52],[.74,.69],[.86,.55],[.92,.70]];
      points.forEach(([x,y],i)=>{
        const wave=(t*.46+i*.117)%1;
        const alpha=Math.pow(Math.max(0,Math.sin(wave*Math.PI*2)),9)*.9;
        if(alpha<.025)return;
        const px=x*W,py=y*H,r=W*.014;
        const glow=ctx.createRadialGradient(px,py,0,px,py,r*2.2);
        glow.addColorStop(0,'rgba(255,250,231,'+alpha+')');
        glow.addColorStop(1,'rgba(255,250,231,0)');
        ctx.fillStyle=glow;ctx.fillRect(px-r*2.2,py-r*2.2,r*4.4,r*4.4);
        ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle='#fffdf0';
        ctx.beginPath();ctx.moveTo(px,py-r);ctx.quadraticCurveTo(px,py,px+r*.7,py);
        ctx.quadraticCurveTo(px,py,px,py+r);ctx.quadraticCurveTo(px,py,px-r*.7,py);
        ctx.quadraticCurveTo(px,py,px,py-r);ctx.fill();ctx.restore();
      });
    }
    function paint(layer,now) {
      if(!sync(layer)){layer.canvas.hidden=true;return;}
      const {canvas,ctx,kind}=layer;
      const t=(now-layer.started)/1000;
      ctx.clearRect(0,0,canvas.width,canvas.height);
      // Fade the motion in on each re-entry, rather than jump to a new pose.
      ctx.globalAlpha=Math.min(1,t/.35);
      if(kind==='hero'){
        wind(layer,0,.055,.32,.87,t,.2,.014,1);
        wind(layer,.68,.055,.32,.87,t,2.3,.014,-1);
      }else if(kind==='countdown'){
        wind(layer,.04,.015,.92,.34,t,.7,.013,1);
        wind(layer,.11,.79,.78,.20,t,2,.009,-1);
        rings(layer,t);
      }else if(kind==='venue'){
        wind(layer,0,.015,.245,.86,t,.4,.016,1);
        wind(layer,.755,.015,.245,.86,t,2.5,.016,-1);
      }else if(kind==='dress'){
        sparkles(layer,t);
      }
      ctx.globalAlpha=1;canvas.hidden=false;
    }
    function permitted(){
      return rv.isConnected&&!document.hidden&&!reduced.matches&&
        !document.body.classList.contains('locked')&&!document.documentElement.classList.contains('visual-editor');
    }
    function tick(now){
      frame=0;
      if(!permitted()||!visible.size){
        layers.forEach(layer=>{layer.canvas.hidden=true;layer.started=0;});return;
      }
      if(now-last>=40){
        last=now;
        for(const source of visible){
          const layer=layers.get(source);if(!layer)continue;
          if(!layer.started)layer.started=now;
          try{paint(layer,now);}catch(error){layer.canvas.hidden=true;visible.delete(source);console.warn('Odette: animación decorativa no disponible',error);}
        }
      }
      if(visible.size)frame=requestAnimationFrame(tick);
    }
    function wake(){
      if(!rv.isConnected){observer.disconnect();stateObserver.disconnect();return;}
      if(!permitted()){
        if(frame)cancelAnimationFrame(frame);frame=0;
        layers.forEach(layer=>{layer.canvas.hidden=true;layer.started=0;});
      }else if(visible.size&&!frame)frame=requestAnimationFrame(tick);
    }
    const observer=new IntersectionObserver(entries=>{
      for(const {target,isIntersecting} of entries){
        if(isIntersecting)visible.add(target);
        else{
          visible.delete(target);
          const layer=layers.get(target);if(layer){layer.canvas.hidden=true;layer.started=0;}
        }
      }
      wake();
    },{threshold:.08});
    sources.forEach(([source,kind])=>{
      const layer=createLayer(source,kind);
      if(layer){layers.set(source,layer);observer.observe(source);}
    });
    const stateObserver=new MutationObserver(wake);
    stateObserver.observe(document.body,{attributes:true,attributeFilter:['class']});
    stateObserver.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
    document.addEventListener('visibilitychange',wake);
    reduced.addEventListener?.('change',wake);
  }
  // Text typing is driven by stable layout rectangles, never by the
  // intersection of the animated (clipped) lettering itself.
  function mountTextTyping(rv) {
    if(typeof Element.prototype.animate!=='function')return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const groups=new Map();
    const selector='h1,h1 span,h2,h3,p,#hero .flex-1 > span,[data-odette-schedule] .grid > span';
    for(const node of rv.querySelectorAll(selector)){
      if(node.matches('h1')&&node.querySelector('span'))continue;
      if(node.closest('form,.odette-rsvp-envelope,.odette-gallery-controls,[data-nacar-text-control],#countdown'))continue;
      if(node.closest('h1 span')&&node.parentElement.closest('h1 span'))continue;
      const length=Array.from(node.textContent.trim()).length;
      if(length<2)continue;
      const section=node.closest('section,footer')||rv;
      if(!groups.has(section))groups.set(section,[]);
      groups.get(section).push({node,armed:true,animation:null,length});
    }
    let pending=0,disposed=false;
    const cancel=state=>{
      if(state.animation){state.animation.cancel();state.animation=null;}
    };
    function dispose(){
      if(disposed)return;
      disposed=true;
      if(pending)cancelAnimationFrame(pending);
      for(const states of groups.values())states.forEach(cancel);
      document.removeEventListener('scroll',queue,true);
      window.removeEventListener('resize',queue);
      document.removeEventListener('visibilitychange',queue);
      reduced.removeEventListener?.('change',queue);
      statusObserver.disconnect();
    }
    function scan(){
      pending=0;
      if(!rv.isConnected){dispose();return;}
      if(document.hidden||reduced.matches||document.body.classList.contains('locked')||
         document.documentElement.classList.contains('visual-editor')){
        for(const states of groups.values())states.forEach(cancel);
        return;
      }
      const height=document.documentElement.clientHeight||window.innerHeight;
      // Re-arm only when a text is completely beyond the viewport with a
      // generous margin. Tiny scroll movements cannot restart its animation.
      const margin=90;
      for(const [section,states] of groups){
        const bounds=section.getBoundingClientRect();
        if(bounds.bottom < -margin || bounds.top > height+margin){
          for(const state of states){cancel(state);state.armed=true;}
          continue;
        }
        for(const state of states){
          const {node,length}=state;
          const rect=node.getBoundingClientRect();
          if(!rect.width||!rect.height||!node.isConnected){
            cancel(state);continue;
          }
          if(rect.bottom < -margin || rect.top > height+margin){
            cancel(state);state.armed=true;continue;
          }
          const visible=Math.min(rect.bottom,height)-Math.max(rect.top,0);
          if(!state.armed||visible<Math.min(rect.height*.35,18)||node.closest('[data-studio-motion]'))continue;
          state.armed=false;
          const style=getComputedStyle(node);
          if(style.visibility==='hidden'||Number(style.opacity)===0||
             node.closest('[hidden],[data-atelier-section-hidden]'))continue;
          // One finite stepped reveal. The underlying text is never replaced
          // or hidden, and the animation has no persistent fill.
          try{
            const animation=node.animate([
              {clipPath:'inset(-35% 100% -35% -18%)'},
              {clipPath:'inset(-35% -18% -35% -18%)'}
            ],{duration:Math.max(420,Math.min(1450,230+length*24)),
               easing:'steps('+Math.max(4,Math.min(48,length))+', end)',
               iterations:1,fill:'none'});
            state.animation=animation;
            animation.onfinish=()=>{if(state.animation===animation)state.animation=null;};
          }catch{/* Unsupported effects leave the original text fully visible. */}
        }
      }
    }
    function queue(){
      if(!disposed&&!pending)pending=requestAnimationFrame(scan);
    }
    const statusObserver=new MutationObserver(queue);
    statusObserver.observe(document.body,{attributes:true,attributeFilter:['class']});
    statusObserver.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
    document.addEventListener('scroll',queue,{passive:true,capture:true});
    window.addEventListener('resize',queue,{passive:true});
    document.addEventListener('visibilitychange',queue);
    reduced.addEventListener?.('change',queue);
    window.addEventListener('pagehide',dispose,{once:true});
    queue();
  }
  function makeReveals(rv) {
    if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    if(document.documentElement.classList.contains('visual-editor'))return;
    const artwork=new Set([rv.querySelector('#countdown img'),rv.querySelector('#when-where img'),
      rv.querySelector('img[alt="Ilustración del código de vestimenta"]')]);
    const observer=new IntersectionObserver(entries=>{
      for(const {target,isIntersecting} of entries){
        if(!isIntersecting || document.body.classList.contains('locked'))continue;
        // Only decorative artwork repeats. Ordinary image reveals run once.
        observer.unobserve(target);
        target.classList.add('odette-in-view');
      }
    },{threshold:.08});
    function observeContent(){
      if(document.body.classList.contains('locked'))return;
      unlocked.disconnect();
      // Never observe or animate text with a clipping mask: animated geometry
      // can retrigger visibility and cause lettering to flicker.
      for(const node of rv.querySelectorAll('img')){
        if(node.closest('form,.odette-rsvp-envelope,.odette-gallery')||artwork.has(node))continue;
        node.classList.add('odette-image-motion');
        observer.observe(node);
      }
      mountArtworkMotion(rv);
      mountTextTyping(rv);
    }
    const unlocked=new MutationObserver(observeContent);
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
    mountUniformLayout(rv,root);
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
