/**
 * NyS Atelier · Gestión de invitados, módulo independiente para Apps Script V8.
 * Instalar junto a Código.gs v5.2. No contiene credenciales ni datos de clientes.
 * Ver docs/GESTION_INVITADOS.md antes de desplegar.
 */
const NS_RSVP = Object.freeze({
  access: 'RSVP_ACCESOS', guests: 'RSVP_INVITADOS',
  accessHead: ['Evento ID','Clave cliente SHA256','Vence (ms)','Actualizado'],
  guestHead: ['Evento ID','Clave invitado','Nombre codificado','Cupos','Respuesta','Asistentes','Actualizado']
});

function nsRsvpToken_() {
  return (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g,'').toLowerCase();
}
function nsRsvpHash_(key) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,key,Utilities.Charset.UTF_8)
    .map(n => ('0'+(n & 255).toString(16)).slice(-2)).join('');
}
function nsRsvpKey_(key) {
  if (!/^[a-f0-9]{64}$/.test(String(key))) throw new Error('Enlace inválido.');
  return String(key);
}
function nsRsvpRows_(name) {
  const sh = ss_().getSheetByName(name);
  if (!sh || sh.getLastRow() < 2) return [];
  const width=name===NS_RSVP.access?NS_RSVP.accessHead.length:NS_RSVP.guestHead.length;
  return sh.getRange(2,1,sh.getLastRow()-1,width).getValues()
    .map((v,i)=>({v,row:i+2}));
}
function nsRsvpSheet_(name,head) {
  const ss=ss_();
  const existing=ss.getSheetByName(name);
  if(existing&&existing.getLastRow()>0){
    const header=existing.getRange(1,1,1,head.length).getValues()[0];
    if(head.some((label,i)=>String(header[i])!==label))
      throw new Error('La estructura de '+name+' no coincide. No se ha modificado la hoja.');
    return existing;
  }
  const sh = hoja_(ss,name,head);
  sh.getRange('A:B').setNumberFormat('@');
  sh.setFrozenRows(1);
  return sh;
}
function nsRsvpLocked_(fn) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try { return fn(); } finally { lock.releaseLock(); }
}
function nsRsvpEvent_(id) {
  const event = leerEventos_(ss_()).find(x=>x.id===String(id));
  if (!event || event.estado !== 'Publicada') throw new Error('Invitación no disponible.');
  return event;
}
function nsRsvpAccess_(id) {
  return nsRsvpRows_(NS_RSVP.access).find(r=>String(r.v[0])===String(id));
}
function nsRsvpCheck_(access) {
  if (!access || !Number.isFinite(Number(access.v[2])) || Date.now() >= Number(access.v[2]))
    throw new Error('El enlace ha vencido o no está habilitado.');
  return nsRsvpEvent_(access.v[0]);
}
function nsRsvpClient_(key) {
  const hash = nsRsvpHash_(nsRsvpKey_(key));
  const access = nsRsvpRows_(NS_RSVP.access).find(r=>r.v[1]===hash);
  return {access,event:nsRsvpCheck_(access)};
}
function nsRsvpGuest_(key) {
  const guest = nsRsvpRows_(NS_RSVP.guests).find(r=>r.v[1]===nsRsvpKey_(key));
  if (!guest) throw new Error('Invitación no disponible.');
  const access = nsRsvpAccess_(guest.v[0]);
  return {guest,access,event:nsRsvpCheck_(access)};
}
function nsRsvpName_(v) {
  return Utilities.newBlob(Utilities.base64DecodeWebSafe(String(v))).getDataAsString('UTF-8');
}
function nsRsvpExpiry_(value,now) {
  const str=String(value).trim();
  if (/^[1-9][0-9]?m$/.test(str)) {
    const months=Number(str.slice(0,-1)), date=new Date(now);
    const day=date.getUTCDate(); date.setUTCDate(1); date.setUTCMonth(date.getUTCMonth()+months);
    const last=new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+1,0)).getUTCDate();
    date.setUTCDate(Math.min(day,last)); return date.getTime();
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(str)) throw new Error('Usa 1m, 2m, 3m o AAAA-MM-DD.');
  const parts=str.split('-').map(Number);
  const day=new Date(Date.UTC(parts[0],parts[1]-1,parts[2]));
  if (day.toISOString().slice(0,10)!==str) throw new Error('Fecha inválida.');
  const end=Date.parse(str+'T23:59:59.999-05:00');
  if (!Number.isFinite(end) || end<=now) throw new Error('La fecha debe ser futura.');
  return end;
}
function nsRsvpUrl_(kind,key) {
  const url=ScriptApp.getService().getUrl();
  if (!url || !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url))
    throw new Error('Publica la aplicación web antes de crear enlaces.');
  return url+'?ns='+kind+'&k='+encodeURIComponent(key);
}
function nsRsvpAdminHabilitar(id,periodo) {
  exigirAdministrador_();
  const expires=nsRsvpExpiry_(periodo,Date.now());
  const key=nsRsvpToken_(), url=nsRsvpUrl_('cliente',key);
  return nsRsvpLocked_(()=>{
    const event=nsRsvpEvent_(id);
    const sh=nsRsvpSheet_(NS_RSVP.access,NS_RSVP.accessHead);
    nsRsvpSheet_(NS_RSVP.guests,NS_RSVP.guestHead);
    const old=nsRsvpAccess_(id);
    // Habilitar de nuevo rota únicamente la clave del cliente; conserva invitados.
    const values=[event.id,nsRsvpHash_(key),expires,new Date().toISOString()];
    if(old) sh.getRange(old.row,1,1,values.length).setValues([values]); else sh.appendRow(values);
    CacheService.getScriptCache().remove('ns:'+event.token);
    return {url,vence:new Date(expires).toISOString()};
  });
}
function nsRsvpAdminMenu() {
  exigirAdministrador_();
  const ui=SpreadsheetApp.getUi();
  const events=leerEventos_(ss_()).filter(e=>e.estado==='Publicada');
  const first=ui.prompt('Gestión de invitados','ID del evento publicado:\n'+events.slice(0,20).map(e=>e.id+' · '+e.titulo).join('\n'),ui.ButtonSet.OK_CANCEL);
  if(first.getSelectedButton()!==ui.Button.OK)return;
  const second=ui.prompt('Vigencia','Escribe 1m, 2m, 3m u otro número de meses; o una fecha AAAA-MM-DD (hora Perú). Regenerar invalida el enlace anterior del cliente.',ui.ButtonSet.OK_CANCEL);
  if(second.getSelectedButton()!==ui.Button.OK)return;
  const result=nsRsvpAdminHabilitar(first.getResponseText().trim(),second.getResponseText());
  const escaped=result.url.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
  ui.showModalDialog(HtmlService.createHtmlOutput('<p>Enlace privado para el cliente. Cópialo y envíalo únicamente a la pareja.</p><textarea readonly style="width:95%;height:85px">'+escaped+'</textarea><p>Vence: '+result.vence+'</p>').setWidth(480).setHeight(210),'Enlace de cliente');
}
function nsRsvpAdminEstado(id) {
  exigirAdministrador_();
  const event = leerEventos_(ss_()).find(e=>e.id===String(id));
  if (!event) throw new Error('Evento no encontrado.');
  const row=nsRsvpAccess_(event.id);
  const expires=row?Number(row.v[2]):0;
  const guests=nsRsvpRows_(NS_RSVP.guests).filter(r=>String(r.v[0])===event.id);
  return {habilitado:!!row,vigente:!!row&&expires>Date.now(),activo:!!row&&expires>Date.now()&&event.estado==='Publicada',
    vence:expires>0?new Date(expires).toISOString():'',total:guests.length,
    confirmados:guests.filter(r=>r.v[4]==='Sí').length,
    rechazados:guests.filter(r=>r.v[4]==='No').length,
    pendientes:guests.filter(r=>r.v[4]==='Pendiente').length,
    asistentes:guests.reduce((n,r)=>n+(r.v[4]==='Sí'?Number(r.v[5])||0:0),0)};
}
function nsRsvpAdminVigencia(id,periodo) {
  exigirAdministrador_();
  return nsRsvpLocked_(()=>{
    const ev=nsRsvpEvent_(id), row=nsRsvpAccess_(ev.id);
    if(!row)throw new Error('Primero genera un enlace para el cliente.');
    const expires=nsRsvpExpiry_(periodo,Date.now());
    ss_().getSheetByName(NS_RSVP.access).getRange(row.row,3,1,2)
      .setValues([[expires,new Date().toISOString()]]);
    CacheService.getScriptCache().remove('ns:'+ev.token);
    return {vence:new Date(expires).toISOString()};
  });
}
function nsRsvpAdminRevocar(id) {
  exigirAdministrador_();
  return nsRsvpLocked_(()=>{
    const row=nsRsvpAccess_(id);
    if(!row) return false;
    ss_().getSheetByName(NS_RSVP.access).getRange(row.row,3,1,2).setValues([[0,new Date().toISOString()]]);
    const ev=leerEventos_(ss_()).find(e=>e.id===String(id));
    if(ev)CacheService.getScriptCache().remove('ns:'+ev.token);
    return true;
  });
}
function nsRsvpInviteUrl_(event,key) {
  const base=leerConfig_(ss_()).URL_WEB.replace(/\/+$/,'');
  return base+'/inv/?t='+encodeURIComponent(event.token)+'&g='+encodeURIComponent(key);
}
function nsRsvpClientData(key) {
  const {event,access}=nsRsvpClient_(key);
  const guests=nsRsvpRows_(NS_RSVP.guests).filter(r=>r.v[0]===event.id).map(({v})=>({
    key:v[1],nombre:nsRsvpName_(v[2]),cupos:Number(v[3]),estado:v[4],asistentes:Number(v[5])||0,
    url:nsRsvpInviteUrl_(event,v[1])
  }));
  return {titulo:event.titulo,vence:new Date(Number(access.v[2])).toISOString(),guests};
}
function nsRsvpAddGuest(key,name,capacity) {
  return nsRsvpLocked_(()=>{
    const {event}=nsRsvpClient_(key);
    name=String(name||'').trim(); capacity=Number(capacity);
    if(!name || name.length>100 || /[\x00-\x1f]/.test(name) || !Number.isInteger(capacity)||capacity<1||capacity>30)
      throw new Error('Indica un nombre válido y entre 1 y 30 cupos.');
    if(nsRsvpRows_(NS_RSVP.guests).filter(r=>r.v[0]===event.id).length>=1000)
      throw new Error('Límite de 1000 invitaciones por evento.');
    const token=nsRsvpToken_();
    nsRsvpSheet_(NS_RSVP.guests,NS_RSVP.guestHead).appendRow([
      event.id,token,Utilities.base64EncodeWebSafe(name,Utilities.Charset.UTF_8),capacity,'Pendiente',0,new Date().toISOString()
    ]);
    return {url:nsRsvpInviteUrl_(event,token)};
  });
}
function nsRsvpUpdateGuest(key,guestKey,name,capacity) {
  return nsRsvpLocked_(()=>{
    const {event}=nsRsvpClient_(key);
    const row=nsRsvpRows_(NS_RSVP.guests).find(r=>r.v[0]===event.id&&r.v[1]===nsRsvpKey_(guestKey));
    if(!row)throw new Error('Invitado no encontrado.');
    name=String(name||'').trim();capacity=Number(capacity);
    if(!name||name.length>100||/[\x00-\x1f]/.test(name)||!Number.isInteger(capacity)||capacity<1||capacity>30)
      throw new Error('Indica un nombre válido y entre 1 y 30 cupos.');
    if(row.v[4]==='Sí'&&capacity<Number(row.v[5]))throw new Error('Los cupos no pueden ser menores que los asistentes confirmados.');
    ss_().getSheetByName(NS_RSVP.guests).getRange(row.row,3,1,5).setValues([[
      Utilities.base64EncodeWebSafe(name,Utilities.Charset.UTF_8),capacity,row.v[4],Number(row.v[5])||0,new Date().toISOString()
    ]]);
    return {ok:true};
  });
}
function nsRsvpRemoveGuest(key,guestKey) {
  return nsRsvpLocked_(()=>{
    const {event}=nsRsvpClient_(key);
    const row=nsRsvpRows_(NS_RSVP.guests).find(r=>r.v[0]===event.id&&r.v[1]===nsRsvpKey_(guestKey));
    if(!row) throw new Error('Invitado no encontrado.');
    ss_().getSheetByName(NS_RSVP.guests).deleteRow(row.row);
    return true;
  });
}
function nsRsvpGuestData(key) {
  const {event,guest}=nsRsvpGuest_(key),v=guest.v;
  return {titulo:event.titulo,nombre:nsRsvpName_(v[2]),cupos:Number(v[3]),estado:v[4],asistentes:Number(v[5])||0};
}
function nsRsvpRespond(key,answer,count) {
  return nsRsvpLocked_(()=>{
    const {guest}=nsRsvpGuest_(key);
    if(!['Sí','No'].includes(answer)) throw new Error('Selecciona una respuesta.');
    count=answer==='No'?0:Number(count);
    if(!Number.isInteger(count)||count<0||count>Number(guest.v[3])||(answer==='Sí'&&count<1))
      throw new Error('Cantidad fuera de los cupos asignados.');
    ss_().getSheetByName(NS_RSVP.guests).getRange(guest.row,5,1,3)
      .setValues([[answer,count,new Date().toISOString()]]);
    return {ok:true};
  });
}
function nsRsvpEvento_(token,guestKey,skipCache) {
  // Mantiene la API existente. No comparte claves de cliente ni lista de invitados.
  if(!/^[a-f0-9]{40}$/i.test(String(token)))return {ok:false,error:'Invitación no disponible'};
  if(guestKey&&!/^[a-f0-9]{64}$/.test(String(guestKey)))return {ok:false,error:'Invitación no disponible'};
  const ev=leerEventos_(ss_()).find(e=>e.token===token);
  if(!ev)return {ok:false,error:'Invitación no disponible'};
  const access=nsRsvpAccess_(ev.id);
  try {
    if(access) nsRsvpCheck_(access);
    if(guestKey) {
      const {event,guest}=nsRsvpGuest_(guestKey);
      if(event.id!==ev.id)throw new Error('Invitación no disponible.');
      const result=obtenerEventoPublico_(token,true);
      if(!result.ok)return result;
      const url=nsRsvpUrl_('confirmar',guestKey);
      result.confirmacion={url,nombre:nsRsvpName_(guest.v[2])};
      result.datos=Object.assign({},result.datos,{rsvpMetodo:'formulario',googleFormUrl:url,whatsapp:''});
      return result;
    }
    return obtenerEventoPublico_(token,Boolean(access)||Boolean(skipCache));
  } catch(e) {return {ok:false,error:'Invitación no disponible o vencida.'};}
}
function nsRsvpRoute_(p) {
  if(!['cliente','confirmar'].includes(p.ns))return null;
  try {
    const key=nsRsvpKey_(p.k), client=p.ns==='cliente';
    if(client)nsRsvpClient_(key);else nsRsvpGuest_(key);
    const template=HtmlService.createTemplateFromFile('Invitados');
    template.key=key;template.mode=client?'cliente':'confirmar';
    const out=template.evaluate().setTitle(client?'NyS Atelier · Mis invitados':'NyS Atelier · Confirma tu asistencia')
      .addMetaTag('viewport','width=device-width, initial-scale=1');
    // Solo la respuesta individual se incrusta dentro del visor.
    if(!client)out.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
    return out;
  }catch(e){return HtmlService.createHtmlOutput('<p>Este enlace no está disponible o ha vencido.</p>');}
}
