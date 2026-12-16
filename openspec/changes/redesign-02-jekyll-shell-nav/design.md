# Design: Rediseño 02 — Plantilla Jekyll original y navegación responsive

## 1. Referencias visuales
- `docs/design/_stitch/desktop/home.png` (header y footer desktop)
- `docs/design/_stitch/mobile/home.png` (header móvil cerrado)
- `docs/design/_stitch/mobile/menu-expanded.png` (menú móvil desplegado)

## 2. Arquitectura de archivos en Jekyll
- **`assets/css/site.css`**: Hoja de estilos compartida con Custom Properties derivadas en Rediseño 01:
  - Superficies: `--color-bg: #faf9f6`, `--color-surface-low: #f4f3f1`, `--color-surface: #efeeeb`, `--color-surface-lowest: #ffffff`
  - Tinta: `--color-ink: #1a1c1a`, `--color-ink-variant: #464742`, `--color-ink-muted: #5f5e5a`
  - Bordes: `--color-border: #c7c7c0`, `--color-border-strong: #767872`
  - Tipografía: `Newsreader` (títulos/cuerpo editorial) e `Inter` (etiquetas/navegación/meta)
  - Foco visible: `:focus-visible { outline: 2px solid var(--color-ink); outline-offset: 3px; }`
  - Contenedor máximo: `72rem` (`1152px`), padding lateral `1.25rem` en móvil y `2rem` en tablet/desktop.
- **`assets/js/nav.js`**: Script ligero sin dependencias (~40 líneas) para el menú hamburguesa móvil:
  - Inicializa cerrado (`aria-expanded="false"`, panel `hidden`).
  - Al hacer clic en el botón, alterna `aria-expanded`, `hidden` y `aria-label` (`Open navigation menu` / `Close navigation menu`).
  - Al pulsar `Escape`, cierra el menú y devuelve el foco al botón toggle.
- **`_layouts/default.html`**:
  - Conserva `<link rel="canonical">`, `<link rel="alternate" type="application/rss+xml">`, OpenGraph, Twitter Cards y `{% seo %}` / metadatos existentes.
  - Carga `Newsreader` y `Inter` desde Google Fonts.
  - Elimina el script de `dark-mode` forzado, el botón flotante `.top` y la dependencia de `scripts.js` / `common.js` / `main.css`.
  - Incluye `{% include header.html %}`, `<main id="main-content" class="site-main">{{ content }}</main>` (con skip-link accesible) y `{% include footer.html %}`.
- **`_includes/header.html`**:
  - Marca: `<a href="{{ '/' | relative_url }}">Silverio Bernal <span>Solutions Architect</span></a>`.
  - Navegación desktop (`>= 768px`): `Home` (`/`), `Case Studies` (`/case-studies/`), `Articles` (`/articles/`), `About` (`/about/`), `Contact` (`/contact/`), con clase activa subrayada según `page.url`.
  - Botón móvil (`< 768px`) con icono SVG inline limpio (sin depender de Material Symbols CDN) y panel vertical desplegable `<nav id="mobile-nav" hidden>`.
- **`_includes/footer.html`**:
  - Copyright (`© {{ site.time | date: '%Y' }} Silverio Bernal. All rights reserved.`).
  - Enlaces de navegación (`Home`, `Case Studies`, `Articles`, `About`, `Contact`) y enlaces legales obligatorios (`Privacy Policy` → `/privacy-policy/`, `Terms` → `/terms/`).

## 3. Verificación requerida en Mac
- `bundle exec jekyll build` limpio sin errores.
- Servidor local (`bundle exec jekyll serve`) e inspección visual/DOM en `390px`, `768px` y `1440px`:
  - Sin overflow horizontal (`scrollWidth <= clientWidth`).
  - Menú móvil cerrado por defecto, apertura/cierre por clic y tecla `Escape`.
  - Contraste WCAG AA y foco visible con teclado.
