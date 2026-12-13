// MP3 ambiental alojado en el mismo hosting. Independiente de las tres canciones.
(() => {
  const button=document.getElementById('music');
  if(!button)return;
  const ambient=new Audio('assets/musica/ambiental-graduacion-2026.mp3');
  ambient.preload='none';
  ambient.loop=true;
  ambient.volume=0.38;
  function setState(playing){
    button.textContent=playing?'Ⅱ':'♫';
    button.setAttribute('aria-pressed',String(playing));
    button.setAttribute('aria-label',playing?'Pausar música de fondo':'Activar música de fondo');
    button.title=playing?'Pausar música de fondo':'Reproducir música de fondo';
  }
  button.addEventListener('click',async()=>{
    if(!ambient.paused){ambient.pause();setState(false);return;}
    const playlist=document.getElementById('graduation-player');
    if(playlist&&!playlist.paused)playlist.pause();
    try{await ambient.play();setState(true)}
    catch(err){setState(false);button.title='Toca de nuevo para reproducir música';}
  });
  ambient.addEventListener('pause',()=>setState(false));
  ambient.addEventListener('play',()=>setState(true));
  ambient.addEventListener('error',()=>{setState(false);button.title='No se pudo cargar el archivo de audio MP3';});
})();
