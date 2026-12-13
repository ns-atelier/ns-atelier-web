(() => {
  const slides=[...document.querySelectorAll('.cover-bg-slider .bg-slide')];
  let index=0,timer;
  function show(n){index=(n+slides.length)%slides.length;slides.forEach((im,k)=>im.classList.toggle('active',k===index));}
  function start(){clearInterval(timer);if(slides.length>1)timer=setInterval(()=>show(index+1),4200)}
  document.addEventListener('visibilitychange',()=>document.hidden?clearInterval(timer):start());
  start();

})();

// Ajusta el bloque completo al espacio disponible, incluso con barras del navegador móviles.
(() => {
 const page=document.querySelector('.cover-luxury');
 const content=document.querySelector('.cover-content');
 if(!page||!content)return;
 function fitCover(){
   content.style.transform='none';
   const bounds=page.getBoundingClientRect();
   const start=content.getBoundingClientRect().top-bounds.top;
   const available=Math.max(200,bounds.height-start-24);
   const actual=content.scrollHeight;
   const scale=Math.min(1,available/actual);
   content.style.transform=`scale(${scale})`;
 }
 window.addEventListener('resize',fitCover,{passive:true});
 window.visualViewport?.addEventListener('resize',fitCover,{passive:true});
 document.fonts?.ready.then(fitCover);
 window.addEventListener('load',fitCover);
 requestAnimationFrame(fitCover);
})();
