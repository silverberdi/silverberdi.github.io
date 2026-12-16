# Proposal: Rediseño 07 — Validación integral y entrega local

## Context & Problem
Tras implementar Rediseño 01–06 (Issues #3–#8), se requiere ejecutar la validación integral local (Issue #9) antes de solicitar aprobación humana para fusión o despliegue a producción.

## Scope (Rediseño 07 / Issue #9)
- Ejecutar build limpio de Jekyll en Mac y verificar navegación, accesibilidad, responsive (`390px`, `768px`, `1440px`), colección Case Studies, índice/detalle Articles, 17 permalinks históricos, RSS (`/feed.xml`), SEO/canonical y enlaces internos.
- Verificar la línea base de medición del Issue #1 (registrando explícitamente su ausencia actual al permanecer en estado `disabled`, sin instalar analítica en este cambio).
- Revisar automatización editorial sin disparar publicaciones (confirmado: no existen workflows automáticos en `.github/workflows/`; la publicación es por commits a `_posts/`).
- Documentar comandos reproducibles para Mac, evidencia de capturas, lista de archivos modificados y plan de reversión sin desplegar ni fusionar automáticamente.
