# Delta Spec: Home Page

## ADDED Requirements

### Requirement: Editorial Hero with Monochrome Portrait Ordering
The Home layout (`_layouts/home.html`) SHALL display the approved editorial hero featuring the real portrait (`assets/images/silverio-bernal.webp`) in monochrome treatment with descriptive `alt` text, positioned to the left of the introductory copy on desktop (`>= 1024px`) and above the introductory copy on mobile (`< 1024px`), followed by text links (`View experience`, `Discuss a project`) with zero CTA buttons.

#### Scenario: Portrait ordering adapts between desktop and mobile
- **Given** the Home page `/` rendered with `_layouts/home.html`
- **When** viewed on desktop (`1440px`) and mobile (`390px`)
- **Then** the monochrome portrait `assets/images/silverio-bernal.webp` appears to the left of the intro text on desktop and before the intro text on mobile, with a non-empty `alt` attribute and zero horizontal overflow.

### Requirement: Verifiable Cases & Core Practice Without Invented Claims
The Home page SHALL present 3 core architectural practice areas and 2–3 verifiable case summaries (such as Pilopia, Mini-Me, and Content Factory) with an `Explore case studies` text link to `/case-studies/`, without invented testimonials, metrics, client logos, or unapproved titles.

#### Scenario: Case studies section links to case studies index
- **Given** the Home page `/`
- **When** a user inspects the featured case studies section
- **Then** 2–3 verifiable case summaries and the `Explore case studies` text link pointing to `/case-studies/` are rendered without fabricated metrics or testimonials.

### Requirement: Dynamic Selected Articles & Real Contact Links
The Home page SHALL render selected articles dynamically from `site.posts` (linking to real post permalinks) and a direct correspondence section using real verified links (`mailto:{{ site.email }}`, Calendly, GitHub, LinkedIn) rather than Stitch sample placeholders.

#### Scenario: Selected articles link to real Jekyll posts
- **Given** the 17 Markdown posts in `_posts/`
- **When** Jekyll builds `/`
- **Then** the Selected Articles section displays recent posts from `site.posts` with working permalink URLs and no `#articles` placeholder links.
