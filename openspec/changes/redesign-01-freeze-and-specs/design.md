# Design: Rediseño 01 — Inventario, Tokens y Contrato de Regresión

## 1. Referencias congeladas (VERSIÓN APROBADA)
Todas las referencias aprobadas están congeladas en `docs/design/README.md` y `docs/design/_stitch/{desktop,mobile}/` (rama `docs/stitch-diseno-aprobado`, commit `602e87e`, PR #10):
- **Desktop (7 vistas):** `home` (`34bb6be3d6854cc285c0986479ad5d22`), `case-studies` (`0db1cfedd56e4438bab7e4b98423a311`), `case-study` (`9ae29119718b4ecdbe24582bdf07bc7b`), `articles` (`5e7014e0a120406285f993aa7886248c`), `article` (`ab14edc7a553413ca0fc7df8de468e15`), `about` (`1bcae7902ad14cc795e61130bc18c2b4`), `contact` (`b98e52ab5478485d9e804d3a5a42585e`).
- **Mobile (8 vistas):** `home` (`2ed5e50f9ddc436fbdd03fef487262b3`), `case-studies` (`f2b5c1d9670d464f989d98a6da93faf0`), `case-study` (`64bcb6922008480cacde08020c022f35`), `articles` (`8db09361abb74ff4951cc3c50a589ab6`), `article` (`d8b14fdbe6dc4d5d96a2ed9dbb313cdb`), `about` (`3a1a106bfd664a77a4bcb084f22b62b1`), `contact` (`773a0ab015614d4b831caa4bae671dea`), `menu-expanded` (`74f827f7dfaa4528b8ae98c7a3160251`).
- **Retrato aprobado:** `assets/images/silverio-bernal.webp` (59,330 bytes, presente en el repositorio).

## 2. Tokens de diseño derivados (de Stitch `VERSIÓN APROBADA`)
Extraídos de `docs/design/_stitch/desktop/home.html` para implementarse como CSS Custom Properties en Jekyll (sin Tailwind CDN):

### Colores
- `--color-bg`: `#faf9f6` (`background` / `surface` / `surface-bright`)
- `--color-surface-low`: `#f4f3f1` (`surface-container-low`)
- `--color-surface`: `#efeeeb` (`surface-container`)
- `--color-surface-high`: `#e9e8e5` (`surface-container-high`)
- `--color-surface-highest`: `#e3e2e0` (`surface-container-highest`)
- `--color-surface-lowest`: `#ffffff` (`surface-container-lowest`)
- `--color-ink`: `#1a1c1a` (`on-surface` / `on-background`)
- `--color-ink-variant`: `#464742` (`on-surface-variant`)
- `--color-ink-muted`: `#5f5e5a` (`secondary`)
- `--color-border`: `#c7c7c0` (`outline-variant`)
- `--color-border-strong`: `#767872` (`outline`)
- `--color-primary`: `#000000` (`primary`)
- `--color-on-primary`: `#ffffff` (`on-primary`)
- `--color-error`: `#ba1a1a` (`error`)
- **Regla cromática:** Sin degradados ni acentos púrpura/rosa en producción; énfasis mediante tipografía, peso, subrayado y contraste WCAG AA.

### Tipografía
- **Display / Editorial:** `Newsreader` (pesos `400`, `500`, itálica `400`)
- **UI / Labels / Meta:** `Inter` (pesos `400`, `500`)
- **Escala tipográfica:**
  - `display-lg`: `56px / 62px`, `-0.02em`, `400` (móvil: `36px / 42px`)
  - `headline-lg`: `40px / 46px`, `-0.015em`, `400` (móvil: `28px / 34px`)
  - `headline-md`: `28px / 34px`, `-0.01em`, `400`
  - `headline-sm`: `22px / 28px`, `-0.005em`, `500`
  - `body-lg`: `20px / 32px`, `400`
  - `body-md`: `18px / 28px`, `400`
  - `body-sm`: `14px / 22px`, `400`
  - `label-lg`: `13px / 18px`, `0.02em`, `500`
  - `label-md`: `12px / 16px`, `0.04em`, `500`
  - `label-sm`: `11px / 14px`, `0.06em`, `500`

### Espaciado, Radios y Breakpoints
- **Espaciado:** `xs: 0.25rem`, `sm: 0.5rem`, `md: 1rem`, `gutter: 1.5rem`, `lg / margin: 2rem`, `xl: 4rem`
- **Radios:** `default: 0.25rem`, `lg: 0.5rem`, `xl: 0.75rem`, `full: 9999px`
- **Viewports de verificación:** `390px` (móvil), `768px` (tablet), `1440px` (desktop), contenedor máx. `max-w-6xl` (`72rem` / `1152px`).

## 3. Inventario actual del sitio Jekyll
- **Configuración (`_config.yml`, `Gemfile`):**
  - `url: "https://silverman.pro"`, `baseurl: ""`, `CNAME: silverman.pro`
  - `markdown: kramdown`, `permalink: /:year/:month/:day/:title/`
  - Plugins: `jekyll-feed`, `jekyll-seo-tag` (`github-pages`, `webrick`)
- **Layouts (`_layouts/`):** `default.html`, `home.html`, `page.html`, `post.html`, `archive.html`, `tags.html`
- **Includes (`_includes/`):** `header.html`, `footer.html`, `sidebar.html`, `search.html`
- **Páginas raíz:**
  - `/` (`index.md` → `home`)
  - `/about/` (`about.md` → `page`, enlaza a `/assets/docs/resume.pdf`)
  - `/contact/` (`contact.md` → `page`, contiene `https://calendly.com/silverio-bernal`, `mailto:silverio.bernal@gmail.com` y formulario Formspree `https://formspree.io/f/xpwzazyg`)
  - `/archive/` (`archive.md` → `archive`)
  - `/tags/` (`tags.md` → `tags`)
  - `/privacy-policy/` (`privacy-policy.md` → `page`)
  - `/terms/` (`terms.md` → `page`)
  - `/search.json` (`layout: null`)
  - `/feed.xml` (generado por `jekyll-feed`)
- **Contenido (`_posts/`):** 17 artículos en Markdown publicados entre `2026-05-12` y `2026-08-12`.
- **Datos y Assets:** `_data/tags.yml`, `assets/css/main.css`, `assets/js/common.js`, `assets/js/scripts.js`, `assets/docs/resume.pdf`, `assets/images/silverio-bernal.webp`.
- **Automatización editorial:** No hay workflows en `.github/workflows/`; la publicación de posts se realiza directamente vía commits a `_posts/` en `main`.

## 4. Contrato de regresión y mapa de cambios siguientes
- **Preservar sin cambios:** `permalink: /:year/:month/:day/:title/`, front matter de los 17 `_posts/`, `/feed.xml`, `/privacy-policy/`, `/terms/`, `/search.json` (o compatibilidad equivalente), `jekyll-feed` y `jekyll-seo-tag`.
- **Preservar compatibilidad de rutas:** `/archive/` y `/tags/` deben seguir resolviendo sin 404 al unificarse en `/articles/` (Rediseño 05).
- **Contacto:** Mantener `https://calendly.com/silverio-bernal` y `mailto:silverio.bernal@gmail.com`; evaluar el formulario Formspree existente en Rediseño 06 sin eliminarlo sin autorización.
- **Secuencia recomendada:** Rediseño 02 (#4) → Rediseño 03 (#5), 04 (#6), 05 (#7), 06 (#8) → Rediseño 07 (#9) + verificación de línea base (#1).
