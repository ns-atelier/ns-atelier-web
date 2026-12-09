# Gestión de invitados · NyS Atelier

## Alcance

Módulo complementario para el panel Apps Script v5.2 existente. Conserva las hojas PLANTILLAS, EVENTOS y DEMOS_WEB y sus editores. Crea RSVP_ACCESOS y RSVP_INVITADOS solamente cuando se habilita un evento publicado. No introduce dependencias de pago ni escribe información de clientes en GitHub.

- Un enlace privado de cliente por evento, con clave de 64 caracteres y hash SHA-256 almacenado en Sheets.
- Enlaces individuales con cupos, confirmación Sí/No y conteo de asistentes.
- Vigencia: 1m, 2m, 3m, otro número de meses (hasta 99), o fecha AAAA-MM-DD (fin del día en Perú).
- Regenerar el enlace de cliente invalida el anterior y conserva los invitados. Revocar el acceso deshabilita el módulo y los enlaces de ese evento.
- Los eventos anteriores sin acceso RSVP conservan su funcionamiento.
- Panel responsive, filtro, búsqueda, copiar y compartir por WhatsApp. La confirmación se integra en el visor, con enlace alternativo si el iframe no carga.

## Integrar en Apps Script (necesario antes de usar)

1. Guardar una copia de la versión actual y de la hoja administrativa. No reemplazar el código del editor.
2. Añadir un archivo de script llamado Invitados.gs con el contenido de tools/apps-script/Invitados.gs y un archivo HTML llamado Invitados con el contenido de tools/apps-script/Invitados.html.
3. En el onOpen existente, añadir antes de .addToUi():

    .addItem('Gestionar invitados y vigencia', 'nsRsvpAdminMenu')

4. En doGet(e), justo después de la declaración de p y antes de comprobar p.panel, añadir:

    const rsvpPage = nsRsvpRoute_(p);
    if (rsvpPage) return rsvpPage;

5. Sustituir exclusivamente la rama de consulta de evento de doGet:

    if (p.tipo === 'evento') result = nsRsvpEvento_(String(p.token || ''), String(p.g || ''));

   Dejar intactas las otras ramas y la función obtenerEventoPublico_.
6. Guardar y actualizar **la implementación web existente**, con una nueva versión (mantener URL /exec). Verificar que los invitados externos puedan acceder a las rutas cliente y confirmar y que el panel administrador continúe validando ADMIN_EMAIL.
7. Recargar la hoja, abrir N&S ATELIER > Gestionar invitados y vigencia. Elegir el ID de un evento publicado, indicar vigencia y copiar el enlace privado de cliente. Para revocar desde el editor, llamar nsRsvpAdminRevocar con el ID autorizado.

No activar en eventos reales hasta completar las pruebas.

## Pruebas de aceptación (crear dos eventos de prueba, no usar datos reales)

- [ ] Abrir una demo anterior y una invitación publicada sin módulo; verificar navegación y formulario anterior.
- [ ] Habilitar un evento de prueba, compartir enlace de cliente y abrirlo en incógnito y en celular.
- [ ] Crear dos invitados con distintos cupos. Verificar que los enlaces son diferentes y no incluyen nombres.
- [ ] Abrir invitación individual y confirmar desde el diseño. Verificar que la respuesta solo cambia tras guardarse correctamente.
- [ ] Confirmar Sí, cambiar a No, actualizar panel; los conteos deben coincidir.
- [ ] Intentar superar cupos, usar una clave incorrecta, cambiar token del evento en el enlace, acceder al panel desde una clave de invitado. Deben rechazarse.
- [ ] Probar filtro, copiar, WhatsApp, quitar invitado y rotación del enlace privado.
- [ ] Usar fecha de vencimiento corta en un evento de prueba y verificar la expiración de ambos tipos de acceso.
- [ ] Verificar consola, modo móvil, que no haya duplicados de confirmación y que no se abra el formulario antiguo.
- [ ] Validar que el administrador puede seguir editando por secciones, demos y plantillas.

## Privacidad y límites

Los enlaces son credenciales de acceso por posesión: compartirlos permite su uso por terceros. No publicar claves ni listas de invitados. La codificación de nombres en la hoja evita fórmulas inyectadas, pero no constituye cifrado; restringir los permisos de Sheets a administradores. No almacenar información personal innecesaria. El vencimiento no borra automáticamente datos históricos. Para eventos grandes, comprobar cuotas y tiempo de respuesta de Apps Script. Los archivos de este directorio son código fuente; GitHub Pages no ejecuta .gs. El editor visual por secciones existente no se reemplaza con este módulo.

## Estado de publicación

El código se versiona por GitHub. La instalación y las pruebas de la implementación Apps Script son una operación separada; no marcar la funcionalidad como activa hasta verificarla.
