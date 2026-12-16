# Design: Rediseño 03 — Home profesional

## 1. Referencias visuales
- `docs/design/_stitch/desktop/home.png`
- `docs/design/_stitch/mobile/home.png`

## 2. Estructura de `_layouts/home.html`
1. **Hero editorial (`.home-hero`):**
   - Eyebrow (`Solutions Architecture & Technical Strategy`) + `<h1>` (`Designing resilient distributed systems and pragmatic technical architectures.`).
   - Grid de 2 columnas en desktop (`5 / 7` con divisor vertical `--color-border`):
     - Columna izquierda (y primera en orden DOM para móvil): `<figure class="home-portrait">` con `<img src="{{ '/assets/images/silverio-bernal.webp' | relative_url }}" alt="Silverio Bernal — Solutions Architect" width="600" height="800" loading="eager">` en `aspect-ratio: 3 / 4; object-fit: cover; filter: grayscale(100%);` y `<figcaption>`.
     - Columna derecha: 3 párrafos cortos de propuesta profesional (sin cargos ni métricas inventadas) + enlaces textuales `View experience` (`/case-studies/`) y `Discuss a project` (`/contact/`).
2. **Core Practice (`.home-practice`):**
   - Grid de 3 columnas en desktop (`01 Distributed Systems`, `02 Cloud-Native Modernization`, `03 Technical Strategy`) con divisores sutiles `--color-border`.
3. **Verifiable Case Studies (`.home-cases`):**
   - 2–3 proyectos verificables del autor (**Pilopia**, **Mini-Me**, **Content Factory**) en composición editorial sobria (sin métricas ni testimonios inventados) + enlace textual `Explore case studies` → `/case-studies/`.
4. **Selected Articles + Direct Correspondence (`.home-bottom-grid`):**
   - Columna izquierda (`7` cols): `Selected Articles` con los 3 posts más recientes de `site.posts` mostrando título enlazado a `post.url`, fecha y categoría/tag principal + enlace `All articles` → `/articles/`.
   - Columna derecha (`5` cols): `Contact & Inquiries` con enlaces reales (`mailto:{{ site.email }}`, `https://calendly.com/silverio-bernal`, GitHub y LinkedIn desde `_config.yml`).

## 3. Reglas de contenido y activos
- Fotografía: `assets/images/silverio-bernal.webp` (optimizada en WebP, dimensiones explícitas para evitar CLS).
- No copiar datos de muestra de Stitch (`hello@silverman.pro` ni fechas/cargos ficticios).
