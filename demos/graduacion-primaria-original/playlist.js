(() => {
  const paths=['https://raw.githubusercontent.com/yajuniDSJ/6primaria/2144e64ffa7a0cf2be05f8711ea1a2f211db716b/assets/musica/a-volar-alto-promocion.mp3','https://raw.githubusercontent.com/yajuniDSJ/6primaria/2144e64ffa7a0cf2be05f8711ea1a2f211db716b/assets/musica/con-el-corazon-version-1.mp3','https://raw.githubusercontent.com/yajuniDSJ/6primaria/2144e64ffa7a0cf2be05f8711ea1a2f211db716b/assets/musica/con-el-corazon-huayno.mp3'];
  const titles=['A volar alto · Promoción 2026','Con el corazón · Versión 1','Con el corazón · Huayno'];
  const player=document.getElementById('graduation-player'),now=document.getElementById('current-track');
  const rows=[...document.querySelectorAll('.track-row')];
  if (!player || !now) return;
  let current=-1;
  function update(){rows.forEach((row,i)=>{const b=row.querySelector('[data-play]');const active=i===current;const playing=active&&!player.paused;b.textContent=playing?'Ⅱ':'▶';b.setAttribute('aria-label',(playing?'Pausar ':'Reproducir ')+titles[i]);row.classList.toggle('is-playing',playing);row.classList.toggle('is-selected',active)})}
  async function select(i){
    if(i===current){if(player.paused){await play()}else player.pause();return}
    current=i;player.src=paths[i];now.textContent=titles[i];player.load();await play()
  }
  async function play(){
    // El audio ambiental del sitio se controla por separado, pero se pausa si estaba sonando para evitar mezclas.
    const ambient=document.getElementById('music');
    if(ambient?.getAttribute('aria-pressed')==='true')ambient.click();
    try{await player.play()}catch(e){/* Un toque posterior sobre el reproductor nativo permite reintentar. */}
    update()
  }
  rows.forEach((r,i)=>r.querySelector('[data-play]')?.addEventListener('click',()=>select(i)));
  player.addEventListener('play',()=>{const ambient=document.getElementById('music');if(ambient?.getAttribute('aria-pressed')==='true')ambient.click();update()});
  player.addEventListener('pause',update);
  player.addEventListener('ended',()=>{if(current>=0&&current<paths.length-1)select(current+1);else update()});
  update();
})();
