# Delta Spec: Site Regression Contract

## ADDED Requirements

### Requirement: Jekyll & GitHub Pages Compatibility
The site SHALL remain a pure Jekyll static site compatible with GitHub Pages (`github-pages`, `kramdown`, `jekyll-feed`, `jekyll-seo-tag`) configured in `_config.yml` and `Gemfile`.

#### Scenario: Clean Jekyll build succeeds locally
- **Given** the repository configuration in `_config.yml` and `Gemfile`
- **When** running `bundle exec jekyll build` locally on Mac
- **Then** the build completes without errors and generates `feed.xml` and SEO metadata tags.

### Requirement: Historical URL & Permalink Preservation
All existing published URLs, post permalinks (`/:year/:month/:day/:title/`), legal pages, search endpoint, and RSS feed SHALL remain accessible without breaking historical inbound links.

#### Scenario: Historical post permalinks remain unchanged
- **Given** the 17 existing Markdown posts in `_posts/` (from `2026-05-12-de-la-idea-al-director.md` through `2026-08-12-not-every-aggregate-needs-events-on-day-one.md`)
- **When** the site is rebuilt during or after the redesign
- **Then** every post resolves at `/:year/:month/:day/:title/` with its existing front matter, categories, tags, images, and code blocks intact.

#### Scenario: Legacy index and utility routes remain resolvable
- **Given** the existing root routes `/`, `/about/`, `/contact/`, `/archive/`, `/tags/`, `/privacy-policy/`, `/terms/`, `/search.json`, and `/feed.xml`
- **When** `/archive/` and `/tags/` are unified into `/articles/` in Rediseño 05
- **Then** `/archive/` and `/tags/` remain reachable via compatible pages or static redirects without 404 regressions.

### Requirement: No Production Modifications During Rediseño 01
Rediseño 01 SHALL only freeze references, document the inventory/regression contract, and validate OpenSpec artifacts without modifying production templates, styles, or content.

#### Scenario: Production files remain untouched in Rediseño 01
- **Given** the `redesign-01-freeze-and-specs` change
- **When** comparing against `docs/stitch-diseno-aprobado`
- **Then** no files in `_layouts/`, `_includes/`, `_posts/`, `assets/`, or root `.md` pages are modified.
