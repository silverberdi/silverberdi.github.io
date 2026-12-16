# Proposal: Rediseño 06 — About y Contact

## Context & Problem
Las páginas `/about/` (`about.md`) y `/contact/` (`contact.md`) aún usan marcado heredado del tema anterior (incluyendo `about.png`, botones antiguos y un grid inline `grid-template-columns: 1fr 1fr` en `contact.md` que provoca overflow horizontal en `390px`). Se requiere alinear ambas páginas con las referencias aprobadas `desktop/about`, `mobile/about`, `desktop/contact` y `mobile/contact`.

## Scope (Rediseño 06 / Issue #8)
- Rediseñar `/about/` (`about.md`) con trayectoria verificable, retrato real monocromo (`assets/images/silverio-bernal.webp`), secciones editoriales numeradas (`01`, `02`, `03`) y acceso al CV existente (`/assets/docs/resume.pdf`).
- Rediseñar `/contact/` (`contact.md`) con `01 · Direct Channels` (Calendly existente como canal principal, correo `mailto:{{ site.email }}` como respaldo, y soporte condicional para WhatsApp solo si existe número aprobado en configuración—sin inventar números) y `02 · Engagement Scope` estrictamente informativo (sin selector ni formulario en esa columna).
- Evaluar el formulario Formspree existente (`https://formspree.io/f/xpwzazyg`) y conservarlo funcional en un bloque editorial responsive debajo (sin retirar funcionalidad sin autorización explícita y corrigiendo el overflow en móvil).
