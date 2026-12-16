# Design: Rediseño 06 — About y Contact

## 1. Referencias visuales
- `docs/design/_stitch/desktop/about.png` y `mobile/about.png`
- `docs/design/_stitch/desktop/contact.png` y `mobile/contact.png`

## 2. Página About (`about.md`)
- Hero 2 columnas (`.about-hero`): texto introductorio (trayectoria real: 25+ años, Finance/Healthcare/Telco, Perficient, Azure/.NET/TypeScript/AI) a la izquierda y retrato real `assets/images/silverio-bernal.webp` monocromo a la derecha en desktop.
- Secciones numeradas (`.editorial-split`):
  - `01 · Architectural Philosophy`
  - `02 · Core Capabilities`
  - `03 · Selected Experience & Credentials` (incluyendo enlace a `/assets/docs/resume.pdf`, `Explore case studies →` y `Get in touch →`).

## 3. Página Contact (`contact.md`)
- Header editorial (`CONTACT & INQUIRIES`, `<h1>Let’s discuss your architecture.</h1>`).
- Grid 2 columnas (`.contact-grid`):
  - `01 · Direct Channels`:
    - `Schedule a call via Calendly →` (`https://calendly.com/silverio-bernal`)
    - `Send an email directly →` (`mailto:{{ site.email }}`)
    - WhatsApp: únicamente se renderiza si `site.whatsapp_url` está configurado con un número aprobado (actualmente ausente; no se inventa destino).
  - `02 · Engagement Scope`: 3 bloques informativos (`Architecture Reviews & Due Diligence`, `Platform Modernization Roadmaps`, `Principal-Level Remote Leadership`), sin controles de formulario ni selector.
- **Evaluación del formulario Formspree (`https://formspree.io/f/xpwzazyg`):**
  - El diseño aprobado de Stitch no incluye formulario, pero Issue #8 instruye *"Evaluar formulario duplicado sin retirar funcionalidad no autorizada."*
  - Decisión: se conserva el formulario funcional en un bloque editorial secundario debajo de las 2 columnas (con layout responsive 1 columna sin overflow en `390px`), dejando documentada la recomendación de retirarlo cuando el propietario lo autorice explícitamente.
