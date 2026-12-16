# Delta Spec: Responsive Navigation

## ADDED Requirements

### Requirement: Desktop Primary Navigation
On desktop viewports, `_includes/header.html` SHALL render horizontal text links for `Home` (`/`), `Case Studies` (`/case-studies/`), `Articles` (`/articles/`), `About` (`/about/`), and `Contact` (`/contact/`), marking the active route with an underline and zero CTA buttons.

#### Scenario: Desktop navigation highlights active route
- **Given** a desktop viewport (`1440px`)
- **When** the user visits `/` or `/about/`
- **Then** the 5 primary navigation links are visible inline in a single row, the current section link is visually distinguished with an underline, and focus outlines are clearly visible on keyboard `Tab`.

### Requirement: Accessible Mobile Hamburger Menu
On mobile viewports (`390px` and `768px` or below the desktop breakpoint), `_includes/header.html` SHALL collapse the primary links behind a toggle button closed by default (`aria-expanded="false"`), revealing a vertical accessible menu matching `mobile/menu-expanded` when activated.

#### Scenario: Mobile menu is closed by default and opens on toggle
- **Given** a mobile viewport (`390px`)
- **When** the page initially loads
- **Then** the menu toggle button has `aria-expanded="false"` and the vertical navigation drawer is hidden without causing horizontal overflow.

#### Scenario: Keyboard Escape closes expanded mobile menu
- **Given** the mobile navigation menu is open (`aria-expanded="true"`)
- **When** the user presses the `Escape` key
- **Then** the menu closes (`aria-expanded="false"`) and keyboard focus returns to the menu toggle button.
