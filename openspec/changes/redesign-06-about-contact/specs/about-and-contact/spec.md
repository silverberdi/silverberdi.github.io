# Delta Spec: About & Contact Pages

## ADDED Requirements

### Requirement: Editorial About Page with Verifiable Trajectory
`/about/` SHALL render the approved editorial layout featuring verifiable career details, the real monochrome portrait (`assets/images/silverio-bernal.webp`), numbered sections (`01`, `02`, `03`), and a link to the existing public CV (`/assets/docs/resume.pdf`) without invented claims.

#### Scenario: About page renders portrait, trajectory, and CV link cleanly
- **Given** `/about/` built by Jekyll
- **When** viewed at `390px`, `768px`, and `1440px`
- **Then** `assets/images/silverio-bernal.webp` loads with `alt` text, `/assets/docs/resume.pdf` is linked, and there is zero horizontal overflow.

### Requirement: Contact Page Channels & Informative Engagement Scope
`/contact/` SHALL present Calendly (`https://calendly.com/silverio-bernal`) as the primary direct channel, `mailto:{{ site.email }}` as email backup, no fabricated WhatsApp number, and an informative-only `Engagement Scope` section.

#### Scenario: Contact page uses verified destinations and informative scope
- **Given** `/contact/` built by Jekyll
- **When** inspecting direct channels and Engagement Scope
- **Then** Calendly and `mailto:silverio.bernal@gmail.com` links are present, no unapproved phone/WhatsApp number is fabricated, Engagement Scope contains no interactive selector or form inputs, and `390px`/`768px`/`1440px` viewports have zero horizontal overflow.
