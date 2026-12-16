# Proposal: Rediseño 03 — Home profesional

## Context & Problem
Con la base compartida de Jekyll y navegación responsive lista en `redesign-02-jekyll-shell-nav` (Issue #4), este cambio (Issue #5) implementa el layout editorial del Home (`_layouts/home.html`) fiel a las referencias aprobadas `desktop/home` y `mobile/home` del grupo **VERSIÓN APROBADA**.

Actualmente `_layouts/home.html` conserva la estructura heredada del tema anterior (hero con ilustración, grid de tarjetas con imágenes y estilos antiguos que ya no están cargados en `default.html`).

## Scope (Rediseño 03 / Issue #5)
- Reemplazar `_layouts/home.html` y añadir los estilos de secciones del Home en `assets/css/site.css` usando exclusivamente Jekyll y los tokens aprobados.
- Hero editorial con titular de propuesta profesional, retrato real monocromo (`assets/images/silverio-bernal.webp`) con `alt` descriptivo, colocado a la izquierda del texto en desktop y antes del texto en móvil, más enlaces textuales (`View experience` → `/case-studies/`, `Discuss a project` → `/contact/`).
- Sección de práctica profesional (3 pilares arquitectónicos verificables: Sistemas Distribuidos, Modernización Cloud-Native, Estrategia Técnica).
- Sección de experiencia / casos verificables (2–3 casos reales sin métricas, testimonios ni cargos inventados) con enlace `Explore case studies` → `/case-studies/`.
- Sección de artículos seleccionados alimentada dinámicamente desde `site.posts` (3 publicaciones recientes) con enlace hacia el índice completo (`/articles/`).
- Bloque de contacto mediante enlaces de texto reales (`mailto:{{ site.email }}`, Calendly `https://calendly.com/silverio-bernal`, GitHub, LinkedIn) sin formularios ni botones CTA.
- **Fuera de alcance:** Colección Markdown de Case Studies (#6), índice/detalle Articles (#7), páginas About/Contact (#8).
