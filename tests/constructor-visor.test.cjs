'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'), vm=require('node:vm'), path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../inv/diseno-personalizado.js'),'utf8');
const visor=fs.readFileSync(path.join(__dirname,'../inv/visor.js'),'utf8');
const css=fs.readFileSync(path.join(__dirname,'../inv/diseno-personalizado.css'),'utf8');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=s=>typeof s==='string'&&/^https:\/\//.test(s)?s:'';
function lab(){
  let now=Date.parse('2027-01-01T00:00:00Z'), next=0;
  const timers=new Map();
  const outputs=Array.from({length:4},()=>({textContent:''}));
  const root={innerHTML:'',querySelectorAll:sel=>sel==='.np-count'&&root.innerHTML.includes('class="np-count"')?[{querySelectorAll:()=>outputs}]:[]};
  const window={setInterval(fn){timers.set(++next,fn);return next},clearInterval(id){timers.delete(id)}};
  class Clock extends Date{static now(){return now}}
  vm.runInNewContext(source,{window,Date:Clock});
  const render=(bloques,datos={},media={},mode={})=>window.renderDisenoPersonalizado(root,{apertura:'directa',bloques},datos,media,{esc,safeUrl:url,preview:false,...mode});
  return {render,root,outputs,timers,advance(ms){now+=ms;for(const fn of [...timers.values()])fn()}};
}
const b=(id,tipo,extra={})=>({id,tipo,...extra});
const integrated='https://script.google.com/macros/s/deployment-test/exec?rsvp=fixture&g=example';
test('renderiza los 11 tipos de bloque válidos en el orden almacenado',()=>{
 const x=lab(),types=['portada','texto','imagen','video','cuenta','programa','ubicacion','galeria','confirmacion','separador','cierre'];
 assert.equal(x.render(types.map(t=>b(t,t))),true);
 assert.deepEqual([...x.root.innerHTML.matchAll(/data-diseno-bloque="([^"]+)"/g)].map(m=>m[1]),types);
});
test('ocultos fuera de la vista de invitado, visibles e identificados al editar',()=>{
 const x=lab(),blocks=[b('programa','programa'),b('regalos','texto',{oculto:true,titulo:'Regalo de prueba'})];
 x.render(blocks);assert.doesNotMatch(x.root.innerHTML,/Regalo de prueba|ns-block-regalos/);
 x.render(blocks,{}, {},{preview:true});assert.match(x.root.innerHTML,/Oculto para invitados/);assert.match(x.root.innerHTML,/Regalo de prueba/);
 x.render(blocks,{}, {},{simulation:true});assert.doesNotMatch(x.root.innerHTML,/Regalo de prueba/);
});
test('duplicados conservan títulos y estilo independientes y se pueden reordenar',()=>{
 const x=lab();
 x.render([b('segundo','texto',{titulo:'B',color:'#112233'}),b('primero','texto',{titulo:'A',color:'#332211'})]);
 assert.match(x.root.innerHTML,/ns-block-segundo[\s\S]*--np-ink:#112233[\s\S]*<h2[^>]*>B<\/h2>[\s\S]*ns-block-primero[\s\S]*--np-ink:#332211[\s\S]*<h2[^>]*>A<\/h2>/);
});
test('galería recibe nueve fotografías además de una portada propia y carga diferida',()=>{
 const x=lab(),media=Object.fromEntries(Array.from({length:9},(_,i)=>['foto'+(i+1),'https://example.invalid/'+(i+1)+'.webp']));
 x.render([b('galeria','galeria',{archivo:'https://example.invalid/propia.webp',alt:'Portada de ejemplo'})],{},media);
 assert.equal((x.root.innerHTML.match(/<img /g)||[]).length,10);
 assert.equal((x.root.innerHTML.match(/loading="lazy"/g)||[]).length,10);
 assert.equal((x.root.innerHTML.match(/data-block-file/g)||[]).length,1);
 assert.match(x.root.innerHTML,/alt="Portada de ejemplo"/);
});
test('archivo de galería no válido no genera imagen vacía ni marca errónea',()=>{
 const x=lab();x.render([b('galeria','galeria',{archivo:'javascript:bad',alt:'No disponible'})],{}, {foto9:'https://example.invalid/9.webp'});
 assert.equal((x.root.innerHTML.match(/<img /g)||[]).length,1);assert.doesNotMatch(x.root.innerHTML,/data-block-file|No disponible|javascript/);
});
test('video bajo demanda y programa ignora filas dañadas',()=>{
 const x=lab();x.render([b('video','video',{archivo:'https://example.invalid/video.mp4'}),b('programa','programa')],{cronograma:[null,{hora:'18:00',nombre:'Recepción'},false]});
 assert.match(x.root.innerHTML,/preload="none"/);assert.match(x.root.innerHTML,/Recepción/);assert.equal((x.root.innerHTML.match(/<li>/g)||[]).length,1);
});
test('confirmación integrada siempre utiliza el enlace de la invitación emitido por el servidor',()=>{
 const x=lab();x.render([b('rsvp','confirmacion',{enlace:'https://example.invalid/otro-evento',etiqueta:'Responder'})],{rsvpMetodo:'integrado',googleFormUrl:integrated});
 assert.match(x.root.innerHTML,/deployment-test\/exec\?rsvp=fixture&amp;g=example/);
 assert.doesNotMatch(x.root.innerHTML,/otro-evento/);assert.match(x.root.innerHTML,/>Responder<\/a>/);
});
test('vista previa invitado y edición no transmiten RSVP ni usan enlaces reales',()=>{
 const x=lab(),blocks=[b('rsvp','confirmacion',{enlace:'https://example.invalid/otro-evento'})];
 for (const preview of [true,false]){
  x.render(blocks,{rsvpMetodo:'integrado',googleFormUrl:integrated},{},{simulation:true,preview});
  assert.match(x.root.innerHTML,/disabled/);assert.match(x.root.innerHTML,/no envía respuestas/);assert.doesNotMatch(x.root.innerHTML,/href=|deployment-test|otro-evento/);
 }
});
test('confirmación no integrada mantiene su enlace personalizado y WhatsApp cuando corresponde',()=>{
 const x=lab();x.render([b('rsvp','confirmacion',{enlace:'https://example.invalid/formulario'})],{rsvpMetodo:'formulario'});
 assert.match(x.root.innerHTML,/https:\/\/example.invalid\/formulario/);
 x.render([b('rsvp','confirmacion')],{rsvpMetodo:'whatsapp',whatsapp:'51900000000'});assert.match(x.root.innerHTML,/https:\/\/wa.me\/51900000000/);
});
test('el bloque sin datos evita imponer boda y escapa contenido y atributo',()=>{
 const x=lab();x.render([b('portada','portada'),b('texto','texto',{titulo:'<script>alert(1)</script>',texto:'"<img src=x>"',enlace:'javascript:alert(1)'})]);
 assert.match(x.root.innerHTML,/>Invitación<\/h1>/);assert.doesNotMatch(x.root.innerHTML,/Nuestra boda|<script>|<img src=x>|javascript:/);
 assert.match(x.root.innerHTML,/&lt;script&gt;/);
});
test('tamaño del título elegido controla tanto títulos pequeños como grandes',()=>{
 const x=lab();x.render([b('a','texto',{titulo:'A',tamanoTitulo:16}),b('b','portada',{tamanoTitulo:96})]);
 assert.match(x.root.innerHTML,/--np-title:16px/);assert.match(x.root.innerHTML,/--np-title:96px/);
 assert.equal((css.match(/font-size:var\(--np-title,clamp\(/g)||[]).length,2);
});
test('un único temporizador por renderizado y se detiene al alcanzar la fecha',()=>{
 const x=lab(),blocks=[b('cuenta','cuenta')],date={fecha:'2027-01-01T00:00:03Z'};
 x.render(blocks,date);assert.equal(x.timers.size,1);assert.equal(x.outputs[3].textContent,'03');
 x.render(blocks,date);assert.equal(x.timers.size,1);
 x.advance(3000);assert.equal(x.outputs[3].textContent,'00');assert.equal(x.timers.size,0);
 x.render(blocks,date);assert.equal(x.timers.size,0);
});
test('visor de integración envía modo simulación y ofrece las nueve fotos al panel',()=>{
 assert.match(visor,/preview:canEditPreview\(\),simulation:editingView/);
 assert.match(visor,/b\.tipo === 'galeria'\) addMedia\('foto1 foto2 foto3 foto4 foto5 foto6 foto7 foto8 foto9'\)/);
});
