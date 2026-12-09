import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
function testRsvp(source,codecs){
 let passed=0;const check=(b,label)=>{if(!b)throw Error('FAIL: '+label);passed++};const rejects=(fn,label)=>{let failed=false;try{fn()}catch{failed=true}check(failed,label)};
 class Sheet{
  constructor(rows=[]){this.rows=rows.map(r=>r.slice());this.formulas={}}
  getLastRow(){return this.rows.length}
  getRange(r,c,n=1,w=1){if(typeof r==='string')return {setNumberFormat(){}};const s=this;return{getValues(){return Array.from({length:n},(_,i)=>Array.from({length:w},(_,j)=>s.rows[r-1+i]?.[c-1+j]??''))},getFormulas(){return Array.from({length:n},(_,i)=>Array.from({length:w},(_,j)=>s.formulas[(r+i)+':'+(c+j)]||''))},setValues(rows){for(let i=0;i<n;i++)for(let j=0;j<w;j++){s.rows[r-1+i]??=[];s.rows[r-1+i][c-1+j]=rows[i][j]}return this},setValue(v){return this.setValues([[v]])}}}
  appendRow(v){this.rows.push(v.slice())} deleteRow(r){this.rows.splice(r-1,1)} setFrozenRows(){}
 }
 const sheets=new Map(), events=['a','b','c'].map(k=>({id:k,token:k.repeat(40),titulo:'Evento '+k,estado:'Publicada'}));
 const demo=new Sheet([['ID','Nombre','Categoría','Descripción','Fondo','Texto','Acento','Estilo','Media','Actualizado'],['demo-a','Demo A','Boda','Desc','#fff','#000','#999','personalizado',JSON.stringify({_baseDemo:{categoria:'Boda'},_portadaWeb:'cover.webp',_filtroWeb:'boda'}),'old']]);demo.formulas['2:4']='=CONCAT("Des","c")';sheets.set('DEMOS_WEB',demo);
 let admin=true,seq=0,locked=false,lastSkip;
 const runtime={
  Utilities:{getUuid:()=> (++seq).toString(16).padStart(32,'0'),DigestAlgorithm:{SHA_256:'SHA_256'},Charset:{UTF_8:'UTF-8'},computeDigest:(_,k)=>codecs.digest(k),base64EncodeWebSafe:n=>codecs.encode(n),base64DecodeWebSafe:v=>codecs.decode(v),newBlob:v=>({getDataAsString:()=>v})},
  LockService:{getScriptLock:()=>({waitLock(){if(locked)throw Error('Nested lock');locked=true},releaseLock(){locked=false}})},ScriptApp:{getService:()=>({getUrl:()=>'https://script.google.com/macros/s/test/exec'})},CacheService:{getScriptCache:()=>({remove(){}})},
  ss_:()=>({getSheetByName:n=>sheets.get(n)||null}),hoja_:(_,n,h)=>{const s=sheets.get(n)||new Sheet();if(!s.getLastRow())s.appendRow(h);sheets.set(n,s);return s},
  leerEventos_:()=>events,leerConfig_:()=>({URL_WEB:'https://example.test'}),exigirAdministrador_:()=>{if(!admin)throw Error('Unauthorized')},
  obtenerEventoPublico_:(token,skip)=>{lastSkip=skip;const e=events.find(e=>e.token===token);return e?.estado==='Publicada'?{ok:true,datos:{titulo:e.titulo},plantilla:{}}:{ok:false}},
  filaId_:(s,id)=>{const i=s.rows.findIndex((r,i)=>i>0&&r[0]===id);if(i<0)throw Error('Not found');return i+1},
  json_:(s,d)=>{try{return JSON.parse(s)}catch{return d}},celda_:s=>/^[\s]*[=+\-@]/.test(s)?"'"+s:s,inferirFiltroWeb_:s=>s.includes('Aniversario')?'gala':'boda',fecha_:()=>new Date().toISOString(),limpiarCachePlantilla_:()=>{}
 };
 const names=['nsRsvpExpiry_','nsRsvpAdminHabilitar','nsRsvpAdminEstado','nsRsvpAdminVigencia','nsRsvpAdminRevocar','nsRsvpClientData','nsRsvpAddGuest','nsRsvpUpdateGuest','nsRsvpRemoveGuest','nsRsvpGuestData','nsRsvpRespond','nsRsvpEvento_','nsRsvpAdminBorrarDatos','nsPanelCambiarCategoriaDemo'];
 const a=new Function(...Object.keys(runtime),source+'\nreturn {'+names.join(',')+'};')(...Object.values(runtime));
 const k=u=>u.match(/[?&]k=([a-f0-9]+)/)[1],g=u=>u.match(/[?&]g=([a-f0-9]+)/)[1],jan=Date.parse('2027-01-31T14:00:00Z');
 check(new Date(a.nsRsvpExpiry_('1m',jan)).toISOString()==='2027-02-28T14:00:00.000Z','calendar months');
 check(new Date(a.nsRsvpExpiry_('2027-02-01',jan)).toISOString()==='2027-02-02T04:59:59.999Z','Peru end of day');
 rejects(()=>a.nsRsvpExpiry_('2027-02-30',jan),'invalid date');rejects(()=>a.nsRsvpExpiry_('0m',jan),'invalid duration');
 check(a.nsRsvpEvento_(events[2].token,'',true).ok&&lastSkip===true,'legacy cache bypass');
 admin=false;rejects(()=>a.nsRsvpAdminHabilitar('a','1m'),'admin only');rejects(()=>a.nsRsvpAdminEstado('a'),'private stats');rejects(()=>a.nsPanelCambiarCategoriaDemo('demo-a','Aniversario'),'private category');admin=true;
 const ka=k(a.nsRsvpAdminHabilitar('a','1m').url),kb=k(a.nsRsvpAdminHabilitar('b','1m').url);
 check(ka!==kb&&ka.length===64&&kb.length===64,'unique host keys');check(sheets.get('RSVP_ACCESOS').rows[1][1]!==ka,'hashed key');
 rejects(()=>a.nsRsvpClientData('f'.repeat(64)),'invalid key');
 const ga=g(a.nsRsvpAddGuest(ka,'=Familia de prueba',3).url),gb=g(a.nsRsvpAddGuest(kb,'Persona B',2).url);
 check(ga!==gb&&ga!==ka,'unique guest keys');check(a.nsRsvpClientData(ka).guests.length===1&&a.nsRsvpClientData(kb).guests.length===1,'isolated lists');
 check(a.nsRsvpGuestData(ga).nombre==='=Familia de prueba','preserved name');check(sheets.get('RSVP_INVITADOS').rows[1][2]!=='=Familia de prueba','encoded name');
 rejects(()=>a.nsRsvpAddGuest(ka,'Invitado',31),'capacity limit');rejects(()=>a.nsRsvpClientData(ga),'guest cannot read dashboard');rejects(()=>a.nsRsvpGuestData(ka),'host key not guest key');
 check(!a.nsRsvpEvento_(events[1].token,ga).ok,'cross-event rejected');check(a.nsRsvpEvento_(events[0].token,ga).confirmacion.nombre==='=Familia de prueba','personalized confirmation');
 rejects(()=>a.nsRsvpRespond(ga,'Sí',4),'capacity enforced');rejects(()=>a.nsRsvpRespond(ga,'Sí',0),'positive requires attendee');rejects(()=>a.nsRsvpRespond(ga,'other',1),'status validated');
 a.nsRsvpRespond(ga,'Sí',2);check(a.nsRsvpAdminEstado('a').asistentes===2,'attendee count');
 rejects(()=>a.nsRsvpUpdateGuest(ka,ga,'Familia',1),'capacity >= confirmed');rejects(()=>a.nsRsvpUpdateGuest(kb,ga,'Other',5),'cross-event edit blocked');
 a.nsRsvpUpdateGuest(ka,ga,'Familia editada',4);check(a.nsRsvpGuestData(ga).nombre==='Familia editada'&&a.nsRsvpGuestData(ga).asistentes===2,'edit preserves answer');
 a.nsRsvpRespond(ga,'No',99);check(a.nsRsvpGuestData(ga).asistentes===0&&a.nsRsvpAdminEstado('a').rechazados===1,'decline resets count');
 rejects(()=>a.nsRsvpAdminBorrarDatos('a'),'no active purge');a.nsRsvpAdminVigencia('a','2m');check(a.nsRsvpClientData(ka).guests.length===1&&a.nsRsvpGuestData(ga).cupos===4,'renew preserves links');
 const rotated=k(a.nsRsvpAdminHabilitar('a','3m').url);rejects(()=>a.nsRsvpClientData(ka),'old host key invalid');check(a.nsRsvpClientData(rotated).guests.length===1&&a.nsRsvpGuestData(ga).cupos===4,'rotation preserves guest');
 a.nsRsvpAdminRevocar('a');check(!a.nsRsvpEvento_(events[0].token,ga).ok&&!a.nsRsvpEvento_(events[0].token,'').ok,'revoke entire event');rejects(()=>a.nsRsvpRespond(ga,'Sí',1),'revoked cannot answer');rejects(()=>a.nsRsvpClientData(rotated),'revoked host cannot read');check(a.nsRsvpClientData(kb).guests.length===1,'other event unaffected');
 check(a.nsRsvpAdminBorrarDatos('a').eliminados===1,'purge count');check(a.nsRsvpAdminEstado('a').total===0,'purge clears guests');check(a.nsRsvpClientData(kb).guests.length===1,'isolated purge');
 a.nsRsvpRemoveGuest(kb,gb);rejects(()=>a.nsRsvpGuestData(gb),'deleted guest invalid');sheets.get('RSVP_ACCESOS').rows.find(r=>r[0]==='b')[2]=Date.now()-1;
 check(!a.nsRsvpAdminEstado('b').activo&&!a.nsRsvpEvento_(events[1].token,'').ok,'expiry');check(a.nsRsvpEvento_(events[2].token,'',false).ok,'legacy unaffected');
 a.nsPanelCambiarCategoriaDemo('demo-a','Aniversario');const row=demo.rows[1],media=JSON.parse(row[8]);check(row[2]==='Aniversario'&&media._filtroWeb==='gala','category filter');check(media._portadaWeb==='cover.webp'&&media._baseDemo.categoria==='Aniversario','preserved cover');check(row[3]==='=CONCAT("Des","c")','preserved formula');check(!locked,'released locks');return passed;
}
const here=path.dirname(fileURLToPath(import.meta.url));
const source=['Invitados.gs','MejorasPanel.gs'].map(p=>fs.readFileSync(path.join(here,p),'utf8')).join('\n');
const codec={digest:k=>[...createHash('sha256').update(k).digest()],encode:n=>Buffer.from(n,'utf8').toString('base64url'),decode:n=>Buffer.from(n,'base64url').toString('utf8')};
console.log(testRsvp(source,codec)+' pruebas de lógica aprobadas (Apps Script simulado).');
