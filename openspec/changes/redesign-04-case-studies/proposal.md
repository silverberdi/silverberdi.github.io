# Proposal: Rediseño 04 — Colección Markdown de Case Studies

## Context & Problem
El Home (`_layouts/home.html`) y la navegación principal enlazan a `/case-studies/`, pero aún no existe una colección Jekyll ni layouts dedicados para publicar casos de estudio arquitectónicos en Markdown de forma independiente a `_posts/`.

## Scope (Rediseño 04 / Issue #6)
- Configurar la colección Jekyll `case_studies` en `_config.yml` (`output: true`, `permalink: /case-studies/:name/`) con defaults de layout `case-study`.
- Crear los layouts `_layouts/case-studies.html` (índice) y `_layouts/case-study.html` (detalle) fieles a las referencias `desktop/case-studies`, `desktop/case-study`, `mobile/case-studies` y `mobile/case-study`, sin imágenes decorativas.
- Crear la página índice `case-studies.md` (`/case-studies/`).
- Documentar y poblar la colección `_case_studies/` con casos verificables del autor (**Pilopia**, **Mini-Me**, **Content Factory**) basados en hechos verificables de sus publicaciones existentes, sin métricas ni testimonios inventados.
- Implementar relación bidireccional con artículos de `_posts/` mediante identificadores estables (`related_articles` con slugs de posts, y soporte en layout de post/case-study para enlazar entre sí), excluyendo borradores (`draft: true` o `published: false`).
