# NyS Atelier

Web de invitaciones digitales y videohistorias 3D publicada en [GitHub Pages](https://ns-atelier.github.io/ns-atelier-web/). El catálogo y el visor consultan el panel de Google Apps Script. Los cambios de la web se publican desde la rama `main`.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `index.html` | Inicio, muestras y cotizadores de WhatsApp. |
| `catalogo.html` | Catálogo público de demos. |
| `assets/` | Código, estilos, fuentes, logotipo, portadas y videos de la web. |
| `assets/web-fields.json` y `assets/web-content.json` | Campos editables y valores publicados desde el panel. |
| `inv/` | Visor, diseños y recursos de invitaciones y demos. |
| `inv/assets/uploads/` | Medios publicados desde el panel, con rutas que pueden estar en uso. |
| `demos/` e `images/` | Demos estáticas anteriores y las tres portadas que usa su índice. |
| `i/` | Invitaciones estáticas con enlaces no listados. |
| `tools/` y `.github/workflows/` | Herramientas y procesos de generación y optimización. |
| `docs/` | Guías de mantenimiento y documentos históricos. |

## Vista previa local

Desde la raíz del repositorio, ejecuta `python -m http.server 8000` y abre `http://localhost:8000/`. Revisa el inicio, el catálogo y la demo afectada antes de publicar. Las funciones que consultan el panel necesitan conectividad con Apps Script.

## Mantenimiento

- [Cambiar el video y optimizar multimedia](docs/COMO_CAMBIAR_VIDEO_Y_COMPRIMIR.md).
- [Guías de versiones anteriores](docs/archivo/). Sirven como referencia histórica.
- Comprueba las rutas desde la web, los datos del panel y los enlaces compartidos antes de mover medios publicados. Un archivo puede estar en uso aunque el buscador del repositorio no encuentre su nombre.
