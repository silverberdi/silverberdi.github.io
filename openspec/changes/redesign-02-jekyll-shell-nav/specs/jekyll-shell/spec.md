# Delta Spec: Jekyll Shell & Shared Stylesheet

## ADDED Requirements

### Requirement: Native Jekyll Base Layout & Editorial Tokens
The site SHALL use a native Jekyll `_layouts/default.html` and shared CSS stylesheet implementing the approved Stitch tokens (`#faf9f6` warm background, `#1a1c1a` primary ink, `#464742` secondary ink, `#c7c7c0` hairline borders, `Newsreader` and `Inter` typography) without Tailwind CDN, purple accents, gradients, or CTA buttons.

#### Scenario: Base layout renders with approved tokens and preserves SEO/RSS
- **Given** a page rendered through `_layouts/default.html`
- **When** Jekyll builds the HTML output
- **Then** the document loads `Newsreader` and `Inter` fonts, applies the `#faf9f6` surface and `#1a1c1a` ink tokens, preserves canonical/OpenGraph/Twitter/RSS tags, and contains no purple gradient or dark-mode lock-in.

### Requirement: Brand Header Signature
The shared header (`_includes/header.html`) SHALL display the brand signature `Silverio Bernal` followed inline by `Solutions Architect` in smaller muted gray typography, matching `desktop/home` and `mobile/home`.

#### Scenario: Brand signature renders inline across viewports
- **Given** any page using `_includes/header.html`
- **When** viewed at `390px`, `768px`, or `1440px`
- **Then** `Silverio Bernal` and `Solutions Architect` render cleanly without wrapping collisions or horizontal overflow.

### Requirement: Editorial Footer with Legal Links
The shared footer (`_includes/footer.html`) SHALL follow the minimal editorial layout from the approved references while preserving links to `/privacy-policy/` and `/terms/`.

#### Scenario: Footer preserves legal links
- **Given** any page rendered with `_includes/footer.html`
- **When** a user inspects the footer navigation
- **Then** links to `/privacy-policy/` and `/terms/` are present, legible with WCAG AA contrast, and resolve with HTTP 200.
