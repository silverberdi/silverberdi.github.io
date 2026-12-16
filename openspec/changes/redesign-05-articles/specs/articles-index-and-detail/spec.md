# Delta Spec: Articles Index & Markdown Post Detail

## ADDED Requirements

### Requirement: Unified Chronological Articles Index with Theme Filters
The site SHALL provide an `/articles/` index rendered by `_layouts/articles.html` displaying all published posts in `site.posts` in reverse chronological order by default, accompanied by topic filter controls and an empty-state message when no items match a selected filter.

#### Scenario: All historical posts are visible by default without filtering
- **Given** the 17 existing Markdown posts in `_posts/`
- **When** a user loads `/articles/`
- **Then** all 17 posts are visible in reverse chronological order by default, and clicking a topic filter narrows the list without hiding items on initial load.

#### Scenario: Adding a new Markdown post updates index, detail, and RSS automatically
- **Given** a new valid Markdown file added to `_posts/`
- **When** Jekyll builds the site
- **Then** the new post appears in `/articles/`, resolves at `/:year/:month/:day/:title/`, and is included in `/feed.xml` without editing any HTML layout.

### Requirement: Legacy Archive & Tags Route Preservation
The legacy routes `/archive/` and `/tags/` SHALL remain resolvable without 404 regressions.

#### Scenario: Legacy /archive/ and /tags/ routes remain accessible
- **Given** existing inbound links to `/archive/` and `/tags/`
- **When** requesting `/archive/` or `/tags/`
- **Then** both routes respond with HTTP 200 and present the unified articles index or static compatibility link to `/articles/`.

### Requirement: Editorial Post Detail & Case Study Backlinks
`_layouts/post.html` SHALL render existing `_posts/` Markdown content (headings, code blocks, images, links) in the approved editorial layout and automatically display a `Related Case Studies` section for any published case study in `site.case_studies` referencing the post.

#### Scenario: Post detail links back to referencing published case studies
- **Given** a post referenced in `related_articles` of a published case study in `_case_studies/`
- **When** viewing that post's permalink page
- **Then** the `Related Case Studies` section renders a working link to the case study and excludes any draft case studies.
