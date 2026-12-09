/** Mejoras del panel existente. No contiene datos privados. */
function nsPanelCambiarCategoriaDemo(id,categoria) {
  exigirAdministrador_();
  categoria=String(categoria||'').trim();
  if(!categoria||categoria.length>90||/[\x00-\x1f]/.test(categoria))
    throw new Error('Escribe una categoría válida de 1 a 90 caracteres.');
  const lock=LockService.getScriptLock();lock.waitLock(20000);
  try{
    const ss=ss_(),sh=ss.getSheetByName('DEMOS_WEB');
    if(!sh)throw new Error('No se encontró la hoja de demos.');
    const row=filaId_(sh,String(id));
    const range=sh.getRange(row,3,1,8), values=range.getValues()[0], formulas=range.getFormulas()[0];
    const media=json_(values[6],{});
    if(media._baseDemo)media._baseDemo.categoria=categoria;
    media._filtroWeb=inferirFiltroWeb_(categoria);
    const etiqueta=media._etiqueta||'';
    // Mantener fórmulas y recursos de las columnas que no se editan.
    const result=values.map((v,i)=>formulas[i]||(typeof v==='string'?celda_(v):v));
    result[0]=celda_(categoria);result[6]=JSON.stringify(media);result[7]=fecha_();
    range.setValues([result]);
    limpiarCachePlantilla_(String(id));
    return {categoria,filtroWeb:media._filtroWeb,etiqueta:etiqueta||categoria};
  }finally{lock.releaseLock();}
}
function nsRsvpAdminBorrarDatos(id) {
  exigirAdministrador_();
  return nsRsvpLocked_(()=>{
    const event=leerEventos_(ss_()).find(e=>e.id===String(id));
    if(!event)throw new Error('Evento no encontrado.');
    const access=nsRsvpAccess_(event.id);
    if(access&&Number(access.v[2])>Date.now())
      throw new Error('Desactiva primero el enlace para evitar cambios de invitados.');
    const rows=nsRsvpRows_(NS_RSVP.guests).filter(r=>String(r.v[0])===event.id).sort((a,b)=>b.row-a.row);
    const sh=ss_().getSheetByName(NS_RSVP.guests);
    rows.forEach(r=>sh.deleteRow(r.row));
    // Conservar la marca de revocación: borrar los invitados no reactiva el evento.
    return {eliminados:rows.length};
  });
}
