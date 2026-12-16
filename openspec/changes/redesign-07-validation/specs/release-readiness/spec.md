# Delta Spec: Release Readiness & Local Validation

## ADDED Requirements

### Requirement: End-to-End Jekyll Build & Link Integrity
A clean local Jekyll build SHALL pass with zero broken internal links across all redesigned routes (`/`, `/case-studies/`, the 3 case studies, `/articles/`, `/archive/`, `/tags/`, `/about/`, `/contact/`, `/privacy-policy/`, `/terms/`, `/feed.xml`, `/search.json`) and all 17 historical post permalinks.

#### Scenario: All routes, feeds, SEO tags, and internal links pass local verification
- **Given** a clean `bundle exec jekyll build --destination _site`
- **When** the validation suite checks every route and internal link in headless Chrome
- **Then** all routes return HTTP 200, `feed.xml` includes all 17 posts, SEO/canonical tags are present, and zero horizontal overflow occurs at `390px`, `768px`, and `1440px`.

### Requirement: Baseline Measurement Status & Rollback Plan
Before production approval, the validation report SHALL explicitly record the status of Issue #1 baseline measurement (currently `disabled` / not yet enabled) without installing analytics in this change, and provide a reproducible Git rollback plan.

#### Scenario: Validation report records Issue #1 status and rollback commands
- **Given** Issue #1 remains `disabled`
- **When** finalizing Rediseño 07 local delivery
- **Then** `design.md` documents the absence of production baseline analytics, reproducible Mac verification commands, modified file inventory, and rollback instructions without merging or deploying.
