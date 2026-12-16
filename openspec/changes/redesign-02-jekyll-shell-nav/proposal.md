# Proposal: Rediseño 02 — Plantilla Jekyll original y navegación responsive

## Context & Problem
Una vez congeladas las 15 referencias visuales y el contrato de regresión en `redesign-01-freeze-and-specs` (Issue #3), el siguiente paso (Issue #4) es construir la base compartida de Jekyll: layout base, header, footer, navegación desktop/móvil y hoja de estilos compartida con los tokens aprobados de Stitch.

Actualmente el sitio usa un tema heredado con modo oscuro por defecto (`Poppins` + `Roboto Mono`, `assets/css/main.css`, `assets/js/scripts.js`, botones/gradientes y estructura anterior). Se requiere reemplazar esa carcasa por una plantilla Jekyll original fiel a las referencias `desktop/home`, `mobile/home` y `mobile/menu-expanded` del grupo **VERSIÓN APROBADA**.

## Technical Decision: Todo el sitio en Jekyll
Layouts, includes, CSS y JS mínimo de navegación se implementan nativamente en Jekyll (`_layouts/`, `_includes/`, `assets/css/`, `assets/js/`). No se usa Tailwind CDN ni el HTML exportado de Stitch como plantilla de producción.

## Scope (Rediseño 02 / Issue #4)
- Actualizar `_layouts/default.html` con metadatos SEO/RSS intactos, carga de fuentes `Newsreader` + `Inter`, nueva hoja de estilos compartida con tokens aprobados (`#faf9f6`, `#1a1c1a`, `#464742`, `#c7c7c0`), sin modo oscuro forzado ni gradientes/púrpura.
- Crear/actualizar `_includes/header.html` con la firma `Silverio Bernal` + `Solutions Architect` inline menor gris, navegación desktop (`Home`, `Case Studies`, `Articles`, `About`, `Contact`) y botón hamburguesa móvil accesible.
- Implementar menú móvil vertical accesible (cerrado por defecto, `aria-expanded`, soporte de teclado y cierre con `Escape` devolviendo foco al botón).
- Actualizar `_includes/footer.html` manteniendo el estilo editorial limpio y conservando los enlaces legales (`/privacy-policy/`, `/terms/`).
- Verificar build local limpio con Jekyll y capturas/inspección en `390px`, `768px` y `1440px` sin overflow horizontal, con foco visible y contraste WCAG AA.
- **Fuera de alcance:** Contenido definitivo de Home (#5), colección Case Studies (#6), índice/detalle Articles (#7) y páginas About/Contact (#8).
