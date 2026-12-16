# Design: Rediseño 07 — Validación integral y entrega local

## 1. Comandos reproducibles en Mac
```sh
# 1. Build limpio de Jekyll
bundle exec jekyll build --destination _site

# 2. Validación OpenSpec de todos los cambios del rediseño
for c in redesign-01-freeze-and-specs redesign-02-jekyll-shell-nav redesign-03-home redesign-04-case-studies redesign-05-articles redesign-06-about-contact redesign-07-validation; do
  openspec validate "$c" --strict
done

# 3. Previsualización local (sin publicar)
bundle exec jekyll serve --livereload
```

## 2. Estado de Línea Base (Issue #1) y Automatización Editorial
- **Línea base de medición (Issue #1):** Permanece en estado `disabled` (no hay analítica desplegada ni instalada en este cambio, cumpliendo la restricción de no mezclar analítica con el rediseño). Se registra explícitamente su ausencia previa a la aprobación de publicación.
- **Automatización editorial:** No hay workflows en `.github/workflows/`; la publicación editorial se realiza mediante archivos Markdown en `_posts/` con `permalink: /:year/:month/:day/:title/`, flujo que permanece intacto.

## 3. Lista de archivos modificados/creados (Rediseño 01–07)
- `_config.yml`, `_layouts/default.html`, `_layouts/home.html`, `_layouts/case-studies.html`, `_layouts/case-study.html`, `_layouts/articles.html`, `_layouts/post.html`
- `_includes/header.html`, `_includes/footer.html`
- `assets/css/site.css`, `assets/js/nav.js`, `assets/js/articles-filter.js`
- `case-studies.md`, `_case_studies/{pilopia,mini-me,content-factory}.md`, `articles.md`, `archive.md`, `tags.md`, `about.md`, `contact.md`
- `openspec/changes/redesign-01..07/`

## 4. Plan de reversión (Rollback)
1. Si aún no se ha fusionado a `main`: descartar o cerrar los PRs de las ramas `feat/redesign-*` y mantener `main` sin cambios.
2. Si ya se hubiera fusionado a `main`: revertir el merge commit con `git revert -m 1 <merge-commit-sha>` y hacer `git push origin main` para restaurar GitHub Pages en segundos.
