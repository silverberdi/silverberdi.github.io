# Design: Rediseño 04 — Colección Markdown de Case Studies

## 1. Referencias visuales
- `docs/design/_stitch/desktop/case-studies.png` y `mobile/case-studies.png`
- `docs/design/_stitch/desktop/case-study.png` y `mobile/case-study.png`

## 2. Configuración Jekyll (`_config.yml`)
- Añadir colección:
  - `collections: { case_studies: { output: true, permalink: /case-studies/:slug/ } }`
  - `defaults:` para `type: case_studies` → `layout: case-study`
- Añadir `exclude: [openspec, docs, prompts, ToDo]` para evitar que archivos internos de documentación/OpenSpec sean procesados como páginas por Jekyll.

## 3. Esquema de Front Matter de `_case_studies/*.md`
Campos documentados:
- `title`: Título del caso
- `slug`: Identificador estable de URL (`/case-studies/<slug>/`)
- `order`: Número de orden (`"01"`, `"02"`, `"03"`)
- `summary`: Resumen corto editorial
- `role`: Rol desempeñado
- `engagement`: Tipo de proyecto/compromiso
- `scope`: Lista o cadena de ámbitos arquitectónicos
- `context`, `decisions`, `outcomes`: Pueden ir en secciones Markdown del cuerpo (`## 01 · Architectural Challenge`, `## 02 · Decisions & Approach`, `## 03 · Verifiable Outcomes`) o front matter estructurado.
- `related_articles`: Lista de identificadores estables de `_posts/` (ej. `2026-05-12-de-la-idea-al-director`)
- `draft`: `false` (si `true` o `published: false`, se excluye del índice y del output).

## 4. Casos iniciales verificables
1. `01` — **Pilopia** (`pilopia`): Arquitectura de plataforma y diseño orientado al dominio.
2. `02` — **Mini-Me** (`mini-me`): Orquestación asistida por IA con contratos explícitos y guardrails arquitectónicos.
3. `03` — **Content Factory** (`content-factory`): Pipeline editorial determinista sobre Jekyll y Markdown.
Sin métricas inventadas, sin testimonios ni imágenes decorativas.
