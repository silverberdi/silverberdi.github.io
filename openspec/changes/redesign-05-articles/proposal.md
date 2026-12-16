# Proposal: Rediseño 05 — Articles: índice y detalle Markdown sin regresiones

## Context & Problem
El sitio tiene 17 artículos en `_posts/` y rutas heredadas `/archive/` y `/tags/` que aún usan layouts antiguos. El rediseño aprobado unifica Archive y Tags en un índice cronológico completo en `/articles/` con filtros temáticos y actualiza el layout de detalle de artículo (`_layouts/post.html`) preservando sin regresiones todos los posts existentes, sus permalinks, imágenes, bloques de código, RSS y SEO.

## Scope (Rediseño 05 / Issue #7)
- Crear `_layouts/articles.html` y `articles.md` (`/articles/`) mostrando todo el histórico cronológico por defecto, con filtros temáticos por tag y estado vacío cuando un filtro no arroje resultados.
- Preservar `/archive/` y `/tags/` mediante páginas compatibles (usando el índice unificado o redirección estática accesible) sin 404.
- Rediseñar `_layouts/post.html` fiel a `desktop/article` y `mobile/article` conservando `page.image`, bloques de código, `kramdown`, permalinks históricos (`/:year/:month/:day/:title/`), navegación anterior/siguiente y relación bidireccional automática con `site.case_studies` (excluyendo borradores).
- No reescribir ninguno de los 17 archivos Markdown existentes en `_posts/`.
