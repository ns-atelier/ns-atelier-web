(() => {
  // La vista anterior almacenada en la memoria de navegación (bfcache) se recarga al regresar.
  window.addEventListener('pageshow', event => {
    if (event.persisted) window.location.reload();
  });

  const fullscreen=document.getElementById('fullscreen');
  const setLabel=()=>{
    if(!fullscreen)return;
    const on=Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    fullscreen.textContent=on?'⤢':'⛶';
    fullscreen.setAttribute('aria-label',on?'Salir de pantalla completa':'Activar pantalla completa');
    fullscreen.title=on?'Salir de pantalla completa':'Pantalla completa';
    fullscreen.setAttribute('aria-pressed', String(on));
  };
  fullscreen?.addEventListener('click',async()=>{
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      } else {
        const root=document.documentElement;
        if (root.requestFullscreen) await root.requestFullscreen();
        else if (root.webkitRequestFullscreen) root.webkitRequestFullscreen();
        else {
          fullscreen.title='Este navegador no permite pantalla completa';
          return;
        }
      }
      setLabel();
    } catch(err) {
      fullscreen.title='Pantalla completa no disponible en este navegador';
    }
  });
  document.addEventListener('fullscreenchange',setLabel);
  document.addEventListener('webkitfullscreenchange',setLabel);
  setLabel();

  // Cada nueva navegación a portada/invitación lleva una URL diferente para solicitar la página de nuevo.
  document.querySelectorAll('a[href="index.html"],a[href="invitacion.html"]').forEach(link=>{
    link.addEventListener('click',()=>{
      const url=new URL(link.getAttribute('href'),window.location.href);
      url.searchParams.set('refresh', String(Date.now()));
      link.href=url.href;
    });
  });
})();
