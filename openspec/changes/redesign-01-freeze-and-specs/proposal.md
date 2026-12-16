# Proposal: Rediseño 01 — Congelar referencias aprobadas y especificación OpenSpec

## Context & Problem
El sitio `silverman.pro` (`silverberdi.github.io`) es un sitio estático en Jekyll publicado en GitHub Pages. Antes de implementar el rediseño visual en Jekyll (issues #4–#9), es necesario congelar formalmente las 15 referencias visuales aprobadas de Stitch (grupo **VERSIÓN APROBADA**, sin *FINAL*), derivar los tokens de diseño reutilizables, inventariar todas las rutas, layouts, posts, assets y dependencias actuales, y establecer un contrato de regresión verificable mediante OpenSpec.

## Technical Decision: Todo el sitio en Jekyll
Portada, índice y detalle de casos de estudio, índice y detalle de artículos, About y Contact se generarán y desplegarán íntegramente con Jekyll en el mismo repositorio (`_layouts/`, `_includes/`, CSS nativo). No se creará ningún frontend híbrido, segunda aplicación ni páginas HTML independientes fuera de Jekyll. Los archivos exportados de Stitch en `docs/design/_stitch/` son únicamente referencia visual/estructural; no se sirven como páginas ni se copian como plantillas de producción.

## Scope (Rediseño 01 / Issue #3)
- Verificar el manifiesto de las 15 capturas PNG y HTML de referencia en `docs/design/README.md` y la disponibilidad del retrato real en `assets/images/silverio-bernal.webp`.
- Derivar y documentar los tokens de diseño (colores, tipografía, escala tipográfica, espaciado, radios y breakpoints) a partir de las referencias aprobadas.
- Inventariar la arquitectura actual de Jekyll: `_config.yml`, `Gemfile`, `_layouts/`, `_includes/`, páginas raíz, 17 artículos en `_posts/`, `_data/tags.yml`, `assets/`, `search.json`, `feed.xml` y enlaces externos de contacto.
- Definir el contrato de regresión (URLs históricas, permalinks `/:year/:month/:day/:title/`, `kramdown`, `jekyll-feed`, `jekyll-seo-tag`, flujo de publicación Markdown).
- **Fuera de alcance:** Modificar archivos de producción (`_layouts/`, `_includes/`, `assets/css/`, páginas o `_posts/`), instalar analítica o desplegar/fusionar automáticamente.

## Impact
- **Archivos nuevos:** Únicamente artefactos OpenSpec bajo `openspec/changes/redesign-01-freeze-and-specs/`.
- **Riesgo en producción:** Ninguno; no altera el build ni las rutas publicadas.
