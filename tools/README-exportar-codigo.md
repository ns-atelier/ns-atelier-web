# Descargar solo el código web
Desde GitHub, abre **Actions → Descargar solo el código web → Run workflow**, mantén la rama `main` y ejecuta. Abre el resultado más reciente cuando termine y descarga el artefacto **NyS-Atelier-Codigo-Web** desde Artifacts. Contiene un ZIP con las fuentes de la revisión; no incluye archivos separados de imagen, audio, video, fuentes tipográficas ni subidas. No descarga datos de Apps Script o Drive. El artefacto caduca a los tres días: descárgalo antes si lo necesitas.

El exportador incluye HTML, CSS, JavaScript, TypeScript, Markdown y ciertos manifest de proyecto; excluye directorios de medios, datos privados, dependencias, archivos ocultos y nombres de credenciales. Solo utiliza archivos de texto rastreados del commit actual, nunca archivos sin confirmar. Los recursos incrustados dentro de código existente siguen formando parte de ese código.

Con un repositorio ya disponible localmente: `python3 tools/exportar-codigo.py --output NyS-Atelier-Codigo-Web.zip`. Pruebas sin red: `python3 tools/test-exportar-codigo.py`. No modifica la web ni los archivos originales.
