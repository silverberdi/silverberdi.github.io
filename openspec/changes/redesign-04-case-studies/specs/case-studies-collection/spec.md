# Delta Spec: Case Studies Markdown Collection

## ADDED Requirements

### Requirement: Independent Jekyll Collection for Case Studies
The site SHALL configure an independent `case_studies` Jekyll collection (`_case_studies/`) outputting pages at `/case-studies/:name/` and rendered by `_layouts/case-study.html`, plus an index page at `/case-studies/` rendered by `_layouts/case-studies.html` without requiring HTML edits when adding new Markdown files.

#### Scenario: Adding a new Markdown case study updates index and detail automatically
- **Given** a valid Markdown file in `_case_studies/` with documented front matter (`title`, `summary`, `slug`, `order`, `role`, `engagement`, `scope`, `published: true`)
- **When** Jekyll builds the site
- **Then** the case study appears in `/case-studies/` and resolves at `/case-studies/<slug>/` without editing any HTML layout.

### Requirement: Draft Exclusion & No Decorative Images
Case studies marked `published: false` or `draft: true` SHALL be excluded from both `/case-studies/` and generated detail pages, and case study layouts SHALL NOT include decorative images.

#### Scenario: Draft case studies are excluded from build output
- **Given** a file in `_case_studies/` with `draft: true` or `published: false`
- **When** Jekyll builds `_site`
- **Then** the draft does not appear in `/case-studies/` and is not published as a live route.

### Requirement: Bidirectional Relation via Stable Identifiers
Case studies SHALL support a `related_articles` list of stable post slugs (`YYYY-MM-DD-slug` or post filename stem) that resolves to real posts in `site.posts`, and articles SHALL be able to reference a `case_study` slug back to the corresponding case study.

#### Scenario: Related articles resolve dynamically from site.posts
- **Given** a published case study listing valid post slugs in `related_articles`
- **When** viewing the case study detail page
- **Then** each matching post renders as a working link to its permalink URL without hardcoded HTML links.
