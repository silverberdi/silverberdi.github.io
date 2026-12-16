# Design: Rediseño 05 — Articles: índice y detalle Markdown

## 1. Referencias visuales
- `docs/design/_stitch/desktop/articles.png` y `mobile/articles.png`
- `docs/design/_stitch/desktop/article.png` y `mobile/article.png`

## 2. Índice `/articles/` (`_layouts/articles.html` + `articles.md`)
- Encabezado editorial (`WRITING & TECHNICAL NOTES`, `<h1>Articles</h1>`, descripción).
- Barra de filtros temáticos (`All` activo por defecto + botones por tags presentes en `site.tags`, ordenados por nombre).
- Lista cronológica completa de `site.posts` (sin paginación que oculte el histórico):
  - Meta: tags + fecha (`%b %Y`).
  - Título enlazado a `post.url` + resumen (`post.description` o `post.excerpt | strip_html | truncatewords: 35`).
  - Acciones: `Read article →` y, si algún `case_study` publicado lo referencia en `related_articles`, enlace `Related: <title> →`.
- Script ligero (`assets/js/articles-filter.js`): filtra tarjetas por `data-tags`, actualiza `aria-pressed` y muestra `[data-empty-state]` si 0 coincidencias. Sin JS, todos los artículos siguen visibles.
- Compatibilidad de rutas: `archive.md` (`/archive/`) y `tags.md` (`/tags/`) usan `layout: articles` para preservar HTTP 200 y acceso directo sin regresiones.

## 3. Detalle de artículo (`_layouts/post.html`)
- Breadcrumb `← Back to Articles` (`/articles/`).
- Header: tags + fecha + tiempo de lectura (`number_of_words / 200 + 1 min read`), `<h1>{{ page.title }}</h1>`, `page.description` opcional.
- Imagen destacada (`{% if page.image %}`) si el post la define.
- Cuerpo `{{ content }}` en columna editorial (`max-inline-size: 44rem`), estilos limpios para `blockquote`, `pre`, `code`, listas, tablas e imágenes.
- Sección `Related Case Studies` generada automáticamente recorriendo `site.case_studies` publicados cuyo `related_articles` coincida con `page.path` o `page.url`.
- Navegación `Previous` / `Next` post.
