// Node 18+. Generate complete Apps Script files from the private originals.
// Usage: node integrar-panel.mjs /path/Code.gs /path/Panel.html /path/output
// Never copies the originals to GitHub.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
function patchOnce(source, anchor, replacement, label) {
  const n=source.split(anchor).length-1;
  if(n!==1)throw new Error(label+': se esperaba una coincidencia, se encontraron '+n+'. No se ha cambiado ningún archivo.');
  return source.replace(anchor,()=>replacement);
}
function patchCode(code) {
  code=code.replace(/\r\n/g,'\n');
  code=patchOnce(code,"    .addItem('Abrir panel administrativo', 'abrirPanel')", "    .addItem('Abrir panel administrativo', 'abrirPanel')\n    .addItem('Gestionar invitados y vigencia', 'nsRsvpAdminMenu')","Menú");
  code=patchOnce(code,"function doGet(e) {\n  const p = (e && e.parameter) || {};", "function doGet(e) {\n  const p = (e && e.parameter) || {};\n  const rsvpPage=nsRsvpRoute_(p);\n  if(rsvpPage)return rsvpPage;","Ruta de Apps Script");
  code=patchOnce(code,"if (p.tipo === 'evento') result = obtenerEventoPublico_(String(p.token || ''), p.nocache === '1');","if (p.tipo === 'evento') result = nsRsvpEvento_(String(p.token || ''), String(p.g || ''), p.nocache === '1');","Consulta privada");
  code=patchOnce(code,`function eliminarEvento(id) {
  exigirAdministrador_();
  const ss = ss_();
  const sh = ss.getSheetByName(NS.EVENTS);
  const e = leerEventos_(ss).find(x => x.id === String(id));
  if (!e) throw new Error('No se encontró la invitación a eliminar');
  sh.deleteRow(filaId_(sh, e.id));
  CacheService.getScriptCache().remove('ns:' + e.token);
  return { ok: true };
}`,`function eliminarEvento(id) {
  exigirAdministrador_();
  return nsRsvpLocked_(()=>{
    const ss=ss_(),sh=ss.getSheetByName(NS.EVENTS);
    const e=leerEventos_(ss).find(x=>x.id===String(id));
    if(!e)throw new Error('No se encontró la invitación a eliminar');
    if(nsRsvpRows_(NS_RSVP.guests).some(r=>String(r.v[0])===e.id))
      throw new Error('En Invitados y vigencia, desactiva el enlace y elimina los datos de invitados antes de borrar el evento.');
    const access=nsRsvpAccess_(e.id);
    sh.deleteRow(filaId_(sh,e.id));
    if(access)ss.getSheetByName(NS_RSVP.access).deleteRow(access.row);
    CacheService.getScriptCache().remove('ns:'+e.token);
    return {ok:true};
  });
}`,"Protección de datos al eliminar evento");
  code=patchOnce(code,`function cambiarEstadoEvento(id, nuevoEstado) {
  exigirAdministrador_();
  if (!NS.STATUSES.includes(nuevoEstado)) throw new Error('Estado no permitido');
  const ss = ss_(); const sh = ss.getSheetByName(NS.EVENTS);
  const e = leerEventos_(ss).find(x => x.id === String(id));
  if (!e) throw new Error('No se encontró la invitación');
  if (nuevoEstado === 'Publicada') validarPublicacion_(e.datos);
  const n = filaId_(sh, e.id);
  sh.getRange(n, 5).setValue(nuevoEstado);
  sh.getRange(n, 9).setValue(fecha_());
  CacheService.getScriptCache().remove('ns:' + e.token);
  return { ok: true, estado: nuevoEstado };
}`,`function cambiarEstadoEvento(id, nuevoEstado) {
  exigirAdministrador_();
  if(!NS.STATUSES.includes(nuevoEstado))throw new Error('Estado no permitido');
  return nsRsvpLocked_(()=>{
    const ss=ss_(),sh=ss.getSheetByName(NS.EVENTS);
    const e=leerEventos_(ss).find(x=>x.id===String(id));
    if(!e)throw new Error('No se encontró la invitación');
    if(nuevoEstado==='Publicada')validarPublicacion_(e.datos);
    const n=filaId_(sh,e.id);
    sh.getRange(n,5).setValue(nuevoEstado);
    sh.getRange(n,9).setValue(fecha_());
    CacheService.getScriptCache().remove('ns:'+e.token);
    return {ok:true,estado:nuevoEstado};
  });
}`,"Bloqueo de cambios de estado");
  return code;
}
function patchPanel(panel, ui) {
  panel=panel.replace(/\r\n/g,'\n');
  panel=patchOnce(panel,"(e.estado === 'Publicada' ? '<button class=\"btn tiny\" data-act=\"copy-link\" data-id=\"' + esc(e.id) + '\">Enlace</button>' : '') +", "(e.estado === 'Publicada' ? '<button class=\"btn tiny\" data-act=\"copy-link\" data-id=\"' + esc(e.id) + '\">Enlace</button>' : '') +\n            '<button class=\"btn tiny gold\" data-act=\"ns-guest-settings\" data-id=\"' + esc(e.id) + '\">Invitados y vigencia</button>' +","Acción de invitados");
  panel=patchOnce(panel,"'<button class=\"btn tiny\" data-act=\"rename-demo\" data-id=\"' + esc(t.id) + '\">Cambiar nombre</button>' +","'<button class=\"btn tiny\" data-act=\"rename-demo\" data-id=\"' + esc(t.id) + '\">Cambiar nombre</button>' +\n            '<button class=\"btn tiny\" data-act=\"ns-demo-category\" data-id=\"' + esc(t.id) + '\">Categoría</button>' +","Categoría del catálogo");
  panel=patchOnce(panel,"+ eventTable(S.data.eventos.slice().reverse());", "+ '<div class=\"card\"><label for=\"nsEventSearch\">Buscar invitaciones</label><input id=\"nsEventSearch\" type=\"search\" placeholder=\"Cliente, nombre, diseño o estado\" autocomplete=\"off\" style=\"width:100%;margin-top:8px\"><p id=\"nsEventSearchCount\" role=\"status\" class=\"smallNote\"></p></div>' + eventTable(S.data.eventos.slice().reverse());","Buscador");
  panel=patchOnce(panel,"'<div id=\"designBlockFields\"></div></div><textarea", "'<div class=\"resourceControl\"><label for=\"nsCopySource\">Copiar bloque de otra plantilla compatible</label><select id=\"nsCopySource\" aria-label=\"Bloque de plantilla de origen\"></select><button type=\"button\" class=\"btn tiny\" id=\"nsCopyBlock\">Copiar</button></div>' +\n        '<div id=\"designBlockFields\"></div></div><textarea","Copiar bloque");
  panel=patchOnce(panel,"      let selected='';\n      function data() {",`      let selected='';
      let copyChoices=[];
      function copyBlock(design,block,after){
        if(design.bloques.length>=18){notice('El máximo es 18 bloques.',true);return}
        const copy=JSON.parse(JSON.stringify(block));
        const ids=new Set(design.bloques.map(b=>b.id));
        do { copy.id=copy.tipo+'-'+Math.random().toString(36).slice(2,9); } while(ids.has(copy.id));
        // Nunca heredar enlaces de confirmación de otra invitación.
        if(copy.tipo==='confirmacion')delete copy.enlace;
        design.bloques.splice(after+1,0,copy);
        if(JSON.stringify(design).length>14000){notice('El diseño supera el límite de tamaño. Reduce textos o enlaces.',true);return}
        selected=copy.id;
        save(design,true);
      }
      function data() {`,"Copia segura");
  panel=patchOnce(panel,"        $id('designAdd').disabled=design.bloques.length>=18;",`        $id('designAdd').disabled=design.bloques.length>=18;
        copyChoices=(S.data.plantillas||[]).filter(t=>t.estilo==='personalizado'&&t.id!==S.editing?.id)
          .flatMap(t=>(t.media?._diseno?.bloques||[]).filter(b=>Object.hasOwn(blockTypes,b.tipo)).map(b=>({label:t.nombre+' · '+(b.titulo||blockTypes[b.tipo]),block:b})));
        const picker=$id('nsCopySource');picker.replaceChildren();
        if(!copyChoices.length){const opt=document.createElement('option');opt.textContent='No hay otras plantillas compatibles';picker.append(opt)}
        else copyChoices.forEach((choice,i)=>{const opt=document.createElement('option');opt.value=String(i);opt.textContent=choice.label;picker.append(opt)});
        picker.disabled=!copyChoices.length||design.bloques.length>=18;
        $id('nsCopyBlock').disabled=picker.disabled;`,"Origen de bloques");
  panel=patchOnce(panel,"          '<button type=\"button\" class=\"btn tiny\" data-block-action=\"down\"'+(index===design.bloques.length-1?' disabled':'')+'>Bajar</button>' +","          '<button type=\"button\" class=\"btn tiny\" data-block-action=\"down\"'+(index===design.bloques.length-1?' disabled':'')+'>Bajar</button>' +\n          '<button type=\"button\" class=\"btn tiny\" data-block-action=\"duplicate\"'+(design.bloques.length>=18?' disabled':'')+'>Duplicar bloque</button>' +","Duplicar bloque");
  panel=patchOnce(panel,"        if (action==='delete') {\n          if (design.bloques.length===1", "        if(action==='duplicate'){copyBlock(design,design.bloques[index],index);return;}\n        if (action==='delete') {\n          if (design.bloques.length===1","Acción duplicar");
  panel=patchOnce(panel,"      $id('designAdd').onclick=()=>{",`      $id('nsCopyBlock').onclick=()=>{
        const choice=copyChoices[Number($id('nsCopySource').value)];
        if(!choice)return;
        const design=data();
        copyBlock(design,choice.block,design.bloques.findIndex(b=>b.id===selected));
      };
      $id('designAdd').onclick=()=>{`,"Acción copiar");
  panel=patchOnce(panel,"      try {\n        if (act === 'rename-template' || act === 'rename-demo') {","      try {\n        if(act==='ns-guest-settings'){await nsGuestSettings(id);return;}\n        if(act==='ns-demo-category'){await nsDemoCategory(id);return;}\n        if (act === 'rename-template' || act === 'rename-demo') {","Acciones panel");
  panel=patchOnce(panel,"    refresh();\n  </script>\n</body>",ui+"\n    refresh();\n  </script>\n</body>","Complemento de interfaz");
  return panel;
}
const ui="    // Complemento RSVP: usa exclusivamente el API administrativo autenticado.\n    function nsLocalDate(value){\n      return value?new Date(value).toLocaleString('es-PE',{timeZone:'America/Lima'}):'Sin fecha activa';\n    }\n    async function nsGuestSettings(id){\n      const event=S.data.eventos.find(e=>e.id===id);\n      if(!event)return;\n      if(document.getElementById('nsGuestModal'))return;\n      const dialog=document.createElement('dialog');\n      dialog.id='nsGuestModal';\n      dialog.style.cssText='width:min(560px,94vw);max-height:90dvh;overflow:auto;border:1px solid #e7dcd2;border-radius:18px;padding:22px;background:#fff;color:#372b27;';\n      dialog.innerHTML='<h2 style=\"margin-top:0\">Invitados y vigencia</h2><p data-v=\"title\" style=\"font-weight:600\"></p>'+\n        '<p data-v=\"stats\" role=\"status\">Consultando estado…</p>'+\n        '<label>Duración<select data-v=\"period\" style=\"width:100%;margin:8px 0\"><option value=\"1m\">1 mes</option><option value=\"2m\">2 meses</option><option value=\"3m\" selected>3 meses</option><option value=\"months\">Otros meses</option><option value=\"date\">Fecha personalizada</option></select></label>'+\n        '<label data-v=\"monthWrap\" hidden>Cantidad de meses (1–99)<input data-v=\"months\" type=\"number\" min=\"1\" max=\"99\" value=\"6\" style=\"width:100%\"></label>'+\n        '<label data-v=\"dateWrap\" hidden>Disponible hasta (hora Perú)<input data-v=\"date\" type=\"date\" style=\"width:100%\"></label>'+\n        '<p class=\"smallNote\">Generar de nuevo reemplaza únicamente la clave de la pareja. Renovar mantiene sus enlaces existentes. Desactivar vence también los enlaces de invitados.</p>'+\n        '<div class=\"actionRow\"><button type=\"button\" class=\"btn rose\" data-v=\"create\" disabled>Generar enlace privado</button><button type=\"button\" class=\"btn\" data-v=\"extend\" disabled>Renovar vigencia</button><button type=\"button\" class=\"btn\" data-v=\"revoke\" disabled>Desactivar</button><button type=\"button\" class=\"btn ghost\" data-v=\"purge\" disabled>Borrar datos de invitados</button></div>'+\n        '<div data-v=\"result\" hidden><label>Enlace privado de la pareja<textarea data-v=\"url\" readonly rows=\"3\" style=\"width:100%\"></textarea></label><button class=\"btn\" type=\"button\" data-v=\"copy\">Copiar enlace</button><p class=\"smallNote\">Envíalo únicamente a la pareja. No es el enlace de los invitados.</p></div>'+\n        '<p data-v=\"message\" role=\"status\" aria-live=\"polite\"></p><button class=\"btn\" data-v=\"close\" type=\"button\">Cerrar</button>';\n      const get=k=>dialog.querySelector('[data-v=\"'+k+'\"]');\n      get('title').textContent=event.titulo;\n      let state=null,working=false;\n      function controls(){\n        get('create').disabled=working||!state||event.estado!=='Publicada';\n        get('extend').disabled=working||!state?.habilitado||event.estado!=='Publicada';\n        get('revoke').disabled=working||!state?.vigente;\n        get('purge').disabled=working||!state||state.vigente||state.total===0;\n        get('close').disabled=working;\n      }\n      function msg(s){get('message').textContent=s}\n      async function load(){\n        state=await api('nsRsvpAdminEstado',id);\n        get('stats').textContent=(state.activo?'Activo hasta '+nsLocalDate(state.vence):state.habilitado?'Desactivado o vencido':'Sin gestión de invitados')+' · '+state.total+' invitaciones · '+state.confirmados+' confirmadas · '+state.rechazados+' no asistirán · '+state.pendientes+' pendientes · '+state.asistentes+' asistentes.';\n      }\n      function period(){\n        const p=get('period').value;\n        if(p==='date'){if(!get('date').value)throw Error('Selecciona una fecha.');return get('date').value}\n        if(p==='months'){const n=Number(get('months').value);if(!Number.isInteger(n)||n<1||n>99)throw Error('Indica entre 1 y 99 meses.');return n+'m'}\n        return p;\n      }\n      async function run(fn){\n        if(working)return;\n        working=true;controls();msg('Procesando…');\n        try{await fn()}catch(e){msg(e.message||String(e))}\n        finally{working=false;controls()}\n      }\n      get('period').onchange=()=>{\n        get('monthWrap').hidden=get('period').value!=='months';\n        get('dateWrap').hidden=get('period').value!=='date';\n      };\n      get('create').onclick=()=>run(async()=>{\n        if(state.habilitado&&!window.confirm('El enlace privado anterior de la pareja dejará de funcionar. ¿Generar otro?')){msg('Operación cancelada.');return}\n        const result=await api('nsRsvpAdminHabilitar',id,period());\n        get('url').value=result.url;get('result').hidden=false;\n        await load();msg('Enlace privado creado. Los enlaces de invitados existentes se conservan.');\n      });\n      get('extend').onclick=()=>run(async()=>{\n        await api('nsRsvpAdminVigencia',id,period());await load();msg('Vigencia renovada. Los enlaces no han cambiado.');\n      });\n      get('revoke').onclick=()=>run(async()=>{\n        if(!window.confirm('La invitación y el espacio privado dejarán de estar disponibles. ¿Desactivar?')){msg('Operación cancelada.');return}\n        await api('nsRsvpAdminRevocar',id);get('result').hidden=true;get('url').value='';await load();msg('Enlaces desactivados.');\n      });\n      get('purge').onclick=()=>run(async()=>{\n        if(!window.confirm('Se eliminarán definitivamente los nombres, cupos y respuestas de este evento. ¿Continuar?')){msg('Operación cancelada.');return}\n        const result=await api('nsRsvpAdminBorrarDatos',id);await load();msg(result.eliminados+' registros eliminados.');\n      });\n      get('copy').onclick=async()=>{\n        try{await navigator.clipboard.writeText(get('url').value);msg('Enlace copiado.')}\n        catch{get('url').focus();get('url').select();msg('Selecciona y copia el enlace.')}\n      };\n      get('close').onclick=()=>dialog.close();\n      dialog.addEventListener('cancel',e=>{if(working)e.preventDefault()});\n      dialog.addEventListener('close',()=>dialog.remove(),{once:true});\n      document.body.append(dialog);dialog.showModal();\n      await run(async()=>{await load();msg('')});\n    }\n    async function nsDemoCategory(id){\n      const demo=S.data.demos.find(t=>t.id===id);if(!demo)return;\n      const value=await askName('Categoría del catálogo','Cambia la categoría de esta demo sin modificar su diseño, portada ni enlace.',demo.categoria,false);\n      if(value===null||value===demo.categoria)return;\n      busy(true,'Actualizando categoría…');\n      try{\n        const result=await api('nsPanelCambiarCategoriaDemo',id,value);\n        Object.assign(demo,result);if(S.screen==='demos')draw();notice('Categoría actualizada.');\n      }finally{busy(false)}\n    }\n    document.addEventListener('input',e=>{\n      if(e.target.id!=='nsEventSearch')return;\n      const value=e.target.value.trim().toLocaleLowerCase('es').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');\n      const rows=[...$id('main').querySelectorAll('table.dataTable tbody tr')];let count=0;\n      rows.forEach(row=>{\n        const text=[...row.cells].slice(0,4).map(c=>c.textContent).join(' ').toLocaleLowerCase('es').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');\n        row.hidden=!!value&&!text.includes(value);\n        if(!row.hidden)count++;\n      });\n      $id('nsEventSearchCount').textContent=count+' de '+rows.length+' invitaciones';\n    });";
const [codePath,panelPath,outPath]=process.argv.slice(2);
if(!codePath||!panelPath||!outPath)throw new Error('Uso: node integrar-panel.mjs Código.gs Panel.html carpeta-salida');
const out=path.resolve(outPath);
const here=path.dirname(fileURLToPath(import.meta.url));
const sources={
  'Código.gs':patchCode(fs.readFileSync(codePath,'utf8').replace(/^\uFEFF/,'')),
  'Panel.html':patchPanel(fs.readFileSync(panelPath,'utf8').replace(/^\uFEFF/,''),ui),
  'Invitados.gs':fs.readFileSync(path.join(here,'Invitados.gs'),'utf8'),
  'Invitados.html':fs.readFileSync(path.join(here,'Invitados.html'),'utf8'),
  'MejorasPanel.gs':fs.readFileSync(path.join(here,'MejorasPanel.gs'),'utf8')
};
fs.mkdirSync(out,{recursive:true});
for(const name of Object.keys(sources))if(fs.existsSync(path.join(out,name)))throw new Error('La salida ya existe: '+name+'. Usa una carpeta nueva para no reemplazar archivos.');
for(const [name,data] of Object.entries(sources))fs.writeFileSync(path.join(out,name),data,{encoding:'utf8',flag:'wx'});
console.log('Paquete completo generado. Revisa las pruebas y actualiza Apps Script solo después de verificar.');
