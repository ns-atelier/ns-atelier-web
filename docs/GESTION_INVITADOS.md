# Gestión de invitados · NyS Atelier

## Alcance

Módulo complementario para el panel Apps Script v5.2 existente. Conserva las hojas PLANTILLAS, EVENTOS y DEMOS_WEB y sus editores. Crea RSVP_ACCESOS y RSVP_INVITADOS solamente cuando se habilita un evento publicado. No introduce dependencias de pago ni escribe información de clientes en GitHub.

- Un enlace privado de cliente por evento, con clave de 64 caracteres y hash SHA-256 almacenado en Sheets.
- Enlaces individuales con cupos, confirmación Sí/No y conteo de asistentes.
- Vigencia: 1m, 2m, 3m, otro número de meses (hasta 99), o fecha AAAA-MM-DD (fin del día en Perú).
- Regenerar el enlace de cliente invalida el anterior y conserva los invitados. Revocar el acceso deshabilita el módulo y los enlaces de ese evento.
- Los eventos anteriores sin acceso RSVP conservan su funcionamiento.
- Panel responsive, edición de nombres y cupos, filtros, búsqueda, copiar y compartir por WhatsApp. La confirmación se integra en el visor, con nombre personalizado y enlace alternativo si el iframe no carga.

## Integrar en Apps Script (necesario antes de usar)

El integrador genera cinco archivos completos partiendo del Código.gs y Panel.html actuales, sin publicar los originales privados en el repositorio. Requiere Node.js 18 o superior. No ejecuta una implementación ni escribe en Google Sheets.

1. Guardar una copia de la versión actual de Apps Script y una copia de la hoja administrativa.
2. Desde la carpeta local del repositorio, con esta rama descargada:

   ```sh
   node tools/apps-script/integrar-panel.mjs "ruta/Código.gs" "ruta/Panel.html" "nys-actualizacion"
   node tools/apps-script/test-rsvp.mjs
   ```

   Si una firma del código no coincide, el integrador se detiene antes de escribir archivos. No usar una versión antigua del panel; fue comprobado con el Código.gs v5.2 y el Panel.html suministrados el 9 de diciembre de 2026. La salida debe ser una carpeta nueva.
3. En Apps Script, sustituir Código.gs y Panel.html por los archivos completos generados y añadir los tres archivos complementarios: Invitados.gs, Invitados.html y MejorasPanel.gs (el editor HTML utiliza el nombre Invitados sin extensión).
4. Guardar y actualizar **la implementación web existente** con una nueva versión, manteniendo su URL /exec. Verificar que las rutas cliente y confirmar funcionan sin sesión de Google y que el panel administrador conserva la validación ADMIN_EMAIL. No ampliar permisos de la hoja.
5. En el panel administrativo, abrir Invitaciones → Invitados y vigencia. Elegir 1, 2 o 3 meses, otro número de meses o fecha personalizada y crear el enlace privado. Renovar conserva enlaces; regenerar invalida solo la clave del cliente. El plazo empieza desde la fecha de renovación.
6. En Demos, usar Categoría. En Plantillas con estilo personalizado, usar Duplicar bloque o Copiar bloque de otra plantilla compatible. Los cambios permanecen en borrador hasta guardar, y conservan el historial Deshacer/Rehacer.
7. Antes de eliminar un evento que tenga invitados registrados, desactivar el enlace y borrar sus datos desde Invitados y vigencia, con confirmación explícita. Esto evita registros huérfanos.

No activar en eventos reales hasta completar las pruebas. Conservar en privado los archivos generados: no añadirlos a GitHub. Para volver atrás, restablecer los dos archivos originales y la versión anterior de Apps Script. No borrar las nuevas hojas si contienen respuestas de clientes.

### Comprobaciones realizadas

- El integrador se ejecutó sobre ambos archivos recuperados y se verificó que todos los puntos de modificación existieran exactamente una vez.
- Se validó la sintaxis JavaScript de ambos archivos generados, del complemento de invitados y del visor.
- 46 comprobaciones de lógica pasaron con un entorno simulado de Sheets y Apps Script: autorización, claves separadas, aislamiento entre eventos, cupos, confirmaciones, cambio de nombre, vencimiento, revocación, borrado y categorías.
- Las pruebas no equivalen a una comprobación en el navegador ni en una implementación real. Las pruebas de aceptación siguientes todavía deben ejecutarse.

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

Los enlaces son credenciales de acceso por posesión: compartirlos permite su uso por terceros. No publicar claves ni listas de invitados. La codificación de nombres en la hoja evita fórmulas inyectadas, pero no constituye cifrado; restringir los permisos de Sheets a administradores. No almacenar información personal innecesaria. El vencimiento no borra automáticamente datos históricos. Para eventos grandes, comprobar cuotas y tiempo de respuesta de Apps Script. Los archivos de este directorio son código fuente; GitHub Pages no ejecuta .gs. El editor visual por secciones existente no se reemplaza con este módulo. El vencimiento se aplica a las invitaciones dinámicas del visor que pasan por el API; no retira archivos estáticos ni multimedia previamente publicados. Los enlaces por posesión no autentican la identidad de la persona que responde. No subir fotografías privadas al repositorio público.

## Estado de publicación

El código se versiona por GitHub. La instalación y las pruebas de la implementación Apps Script son una operación separada; no marcar la funcionalidad como activa hasta verificarla.
