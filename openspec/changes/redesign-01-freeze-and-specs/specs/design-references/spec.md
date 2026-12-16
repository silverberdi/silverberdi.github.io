# Delta Spec: Design References & Tokens

## ADDED Requirements

### Requirement: Approved Stitch Reference Manifest
The repository SHALL freeze and track the 15 approved Stitch reference views (7 desktop, 7 mobile, and mobile expanded menu) under `docs/design/_stitch/` with an index manifest in `docs/design/README.md` mapping each view name, dimensions, local PNG/HTML paths, and Stitch view ID without regenerating or altering them.

#### Scenario: All 15 approved Stitch references exist locally
- **Given** the branch `docs/stitch-diseno-aprobado` is checked out
- **When** a developer inspects `docs/design/README.md` and `docs/design/_stitch/`
- **Then** all 15 PNG screenshots and 15 HTML reference files exist locally and match the 15 Stitch IDs specified in Issue #3 (`desktop/home` `34bb6be3d6854cc285c0986479ad5d22`, `mobile/home` `2ed5e50f9ddc436fbdd03fef487262b3`, `desktop/case-studies` `0db1cfedd56e4438bab7e4b98423a311`, `desktop/case-study` `9ae29119718b4ecdbe24582bdf07bc7b`, `desktop/articles` `5e7014e0a120406285f993aa7886248c`, `desktop/article` `ab14edc7a553413ca0fc7df8de468e15`, `desktop/about` `1bcae7902ad14cc795e61130bc18c2b4`, `desktop/contact` `b98e52ab5478485d9e804d3a5a42585e`, `mobile/case-studies` `f2b5c1d9670d464f989d98a6da93faf0`, `mobile/case-study` `64bcb6922008480cacde08020c022f35`, `mobile/articles` `8db09361abb74ff4951cc3c50a589ab6`, `mobile/article` `d8b14fdbe6dc4d5d96a2ed9dbb313cdb`, `mobile/about` `3a1a106bfd664a77a4bcb084f22b62b1`, `mobile/contact` `773a0ab015614d4b831caa4bae671dea`, `mobile/menu-expanded` `74f827f7dfaa4528b8ae98c7a3160251`).

#### Scenario: Stitch HTML is treated as visual reference only
- **Given** Stitch HTML exports contain external Tailwind CDN scripts and sample copy
- **When** implementing any redesign issue (#4–#8)
- **Then** production templates MUST use native Jekyll layouts, includes, and CSS without serving `docs/design/_stitch/*.html` or copying sample data.

### Requirement: Required Brand Portrait Asset
The repository SHALL include the approved real portrait image at `assets/images/silverio-bernal.webp` before any visual implementation of Home or About proceeds.

#### Scenario: Approved portrait asset is present locally
- **Given** the repository assets directory `assets/images/`
- **When** checking for the portrait referenced in `docs/design/README.md`
- **Then** `assets/images/silverio-bernal.webp` is present and non-empty so visual implementation is not blocked.

### Requirement: Derived Design Tokens
The design system SHALL define explicit CSS tokens derived from the approved Stitch configuration: warm paper surface (`#faf9f6`), container surfaces (`#f4f3f1`, `#efeeeb`, `#e9e8e5`, `#e3e2e0`, `#ffffff`), primary dark ink (`#1a1c1a`), secondary ink (`#464742`, `#5f5e5a`), hairline borders (`#c7c7c0`), black primary (`#000000`), and typography pairing `Newsreader` (display/body editorial) with `Inter` (UI labels/meta), without purple accents or gradients.

#### Scenario: Derived tokens prohibit unapproved purple gradients
- **Given** the approved Stitch color palette in `design.md`
- **When** the shared Jekyll stylesheet is authored in Rediseño 02
- **Then** background, surface, ink, border, and typography tokens match the approved palette and exclude legacy pink/purple gradients.
