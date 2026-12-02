# ReserveHub Development Progress

Last updated: 2026-12-02

## Current Status

- Current closure branch: `docs/deployment-closure`
- Latest completed milestone: **Sprint 1.9 — Deployment & CI/CD**
- Next step: **Sprint 2 — Customer Restaurant Discovery**. Implementation has not started.

## Completed

### Sprint 0 — Environment Setup

- [x] Vue 3 + TypeScript + Vite
- [x] Vue Router
- [x] Pinia
- [x] VS Code configuration
- [x] ESLint / Oxlint / Prettier
- [x] Sass
- [x] Axios
- [x] date-fns
- [x] Lucide Vue
- [x] Git / GitHub setup

### Sprint 1.1 — Project Structure

- [x] Create customer views
- [x] Configure initial routing
- [x] Create HomeView
- [x] Configure App.vue

### Sprint 1.2 — Customer Layout

- [x] Create AppHeader
- [x] Create AppFooter
- [x] Create CustomerLayout
- [x] Create RestaurantsView
- [x] Configure nested routes
- [x] Basic responsive layout
- [x] Update App.spec.ts
- [x] Fix get().exists() TypeScript errors

### Sprint 1.3 — SCSS Design System

- [x] Environment and architecture audit
- [x] Global SCSS architecture
- [x] Primitive and semantic color tokens
- [x] CSS Custom Properties
- [x] SCSS Variables
- [x] Border width, radius and shadow tokens
- [x] Spacing system
- [x] Container width tokens
- [x] Mobile-first breakpoints
- [x] Responsive mixins
- [x] Modern CSS Reset
- [x] Typography system
- [x] AppHeader refactor
- [x] AppFooter refactor
- [x] CustomerLayout refactor
- [x] HomeView refactor
- [x] RestaurantsView refactor
- [x] Responsive regression testing
- [x] Sass compilation and mixin validation
- [x] Keyboard focus and reduced motion validation
- [x] Document language and metadata
- [x] Lint, type-check, unit tests and production build

### Sprint 1.4 — Restaurant Dashboard Layout

- [x] Dashboard layout and nested `/dashboard` route
- [x] Named route and route lazy loading
- [x] DashboardHeader and DashboardSidebar
- [x] Responsive sidebar with keyboard controls
- [x] Escape handling and focus restoration
- [x] Overview statistics and recent reservations with mock data
- [x] Dashboard and customer route regression tests
- [x] Browser validation
- [x] Format, lint, type-check, unit tests and production build

### Sprint 1.5 — Platform Admin Layout

- [x] Repository and architecture audit
- [x] Nested `/admin` route
- [x] Named route and route lazy loading
- [x] AdminLayout
- [x] AdminHeader
- [x] AdminSidebar
- [x] AdminOverviewView
- [x] Platform overview statistics with mock data
- [x] Locale-aware number formatting
- [x] Responsive sidebar and statistics grid
- [x] Keyboard interaction and ARIA attributes
- [x] Integration with existing SCSS design system
- [x] Admin route and navigation tests
- [x] Customer, Dashboard and Admin layout regression tests
- [x] Browser validation
- [x] Format, lint, type-check, unit tests and production build

### Sprint 1.6 — Base Components & Refactoring

#### Sprint 1.6.0 — Repository Audit

- [x] Audit duplicated UI patterns
- [x] Evaluate component responsibilities
- [x] Define component abstraction boundaries
- [x] Plan incremental refactoring

#### Sprint 1.6.1 — BaseCard & StatCard

- [x] Create BaseCard
- [x] Create StatCard
- [x] Refactor Dashboard overview statistics
- [x] Refactor Admin overview statistics
- [x] Reuse BaseCard for the reservations table region
- [x] Preserve semantic description list structure
- [x] Preserve locale-aware number formatting
- [x] Preserve existing responsive breakpoints
- [x] Verify default slots and attribute fallthrough
- [x] Add component unit tests
- [x] Browser and engineering validation

#### Sprint 1.6.2 — Shared Management Navigation

- [x] Create ManagementHeader
- [x] Create ManagementSidebar
- [x] Define NavigationItem interface
- [x] Use typed props and emits
- [x] Render navigation icons with dynamic components
- [x] Preserve named routes and active link states
- [x] Preserve keyboard interaction and ARIA attributes
- [x] Remove duplicated navigation components
- [x] Add navigation component tests
- [x] Resolve jsdom native navigation diagnostics
- [x] Browser and engineering validation

#### Sprint 1.6.3 — ManagementShell & Interaction

- [x] Create ManagementShell
- [x] Centralize responsive management layout styles
- [x] Centralize sidebar interaction state
- [x] Centralize Escape handling and focus restoration
- [x] Compose page content using the default slot
- [x] Refactor DashboardLayout
- [x] Refactor AdminLayout
- [x] Preserve independent application route boundaries
- [x] Update existing regression tests
- [x] Verify state isolation between management layouts
- [x] Add ManagementShell component tests
- [x] Verify focus restoration using DOM mocks
- [x] Browser validation

#### Sprint 1.6.4 — Sprint Closure

- [x] Review component abstraction decisions
- [x] Evaluate composable extraction
- [x] Defer unnecessary abstractions
- [x] Update development progress
- [ ] Final format, lint and type-check
- [ ] Final unit and integration tests
- [ ] Final production build
- [ ] Final Git diff review

## Current Architecture

### Application Areas

| Area                 | Entry Route  | Layout          |
| -------------------- | ------------ | --------------- |
| Customer Frontend    | `/`          | CustomerLayout  |
| Restaurant Dashboard | `/dashboard` | DashboardLayout |
| Platform Admin       | `/admin`     | AdminLayout     |

Restaurant Dashboard manages single-restaurant operations.

Platform Admin manages platform-wide operations.

Route boundaries separate application areas but do not enforce authorization.

### Component Architecture

#### Base Components

- `src/components/base/BaseCard.vue`

#### Shared Components

- `src/components/shared/StatCard.vue`
- `src/components/shared/ManagementHeader.vue`
- `src/components/shared/ManagementSidebar.vue`

#### Customer Components

- `src/components/common/AppHeader.vue`
- `src/components/common/AppFooter.vue`

#### Layouts

- `src/layouts/CustomerLayout.vue`
- `src/layouts/DashboardLayout.vue`
- `src/layouts/AdminLayout.vue`
- `src/layouts/ManagementShell.vue`

#### Shared Types

- `src/types/navigation.ts`
- `src/types/restaurant.ts`
- `src/types/reservation.ts`

### SCSS Design System

- `src/assets/styles/main.scss`
- `src/assets/styles/abstracts/_index.scss`
- `src/assets/styles/abstracts/_variables.scss`
- `src/assets/styles/abstracts/_breakpoints.scss`
- `src/assets/styles/abstracts/_mixins.scss`
- `src/assets/styles/base/_tokens.scss`
- `src/assets/styles/base/_reset.scss`
- `src/assets/styles/base/_typography.scss`

### Testing

The final Sprint 1.7 regression suite passed 35 tests across 8 files.

## Architecture Decisions

- Keep Customer, Dashboard and Admin as separate route boundaries.
- Use route-level lazy loading for Dashboard and Admin.
- Share management layout structure through ManagementShell.
- Keep management navigation definitions in business-specific layouts.
- Keep sidebar interaction state local to each ManagementShell instance.
- Use typed props and emits for component communication.
- Use slots for content composition when appropriate.
- Reuse existing design tokens and responsive mixins.
- Preserve semantic HTML and keyboard accessibility.
- Prefer composition over unnecessary configuration.
- Extract composables only when reusable reactive logic justifies them.
- Defer BaseButton, BaseTable and BaseBadge until actual requirements arise.
- Use deterministic mock data until real API integration is introduced.
- Defer authentication, authorization and RBAC to future sprints.

## Sprint 1.7 — Responsive & Accessibility

### Sprint 1.7.1 — Static Source Audit

- [x] Complete the static source audit.

### Sprint 1.7.2 — Consolidated Fixes

- [x] Implement route titles, the skip link and SPA main-content focus handling.
- [x] Improve the responsive statistics grids, keyboard-scrollable reservations table and management sidebar.
- [x] Pass targeted type checking and the regression suite (8 files, 22 tests), including route and focus coverage with a memory router.
- [x] Pass milestone validation: `npm run format`, `npm run lint`, `npm run type-check`, `npm run test:unit -- --run`, `npm run build` and `git diff --check`.
- [x] Verify in the local Chromium browser: four page titles, skip-link focus, SPA focus, Escape focus restoration, focus handoff in both directions across the management breakpoint, and keyboard scrolling within the Dashboard table at 320 px. Dashboard and Admin showed no page-level horizontal overflow at the tested widths.

### Sprint 1.7.3 — Regression Tests & Sprint Closure

- [x] Split route, skip-link and initial-focus tests. Added regression coverage for responsive focus handoff and reservation table semantics.
- [x] Passed format, lint, type-check, 35 unit and integration tests, production build and Git diff check.
- [x] Headless Edge with page focus emulation: verified that Customer home, restaurant exploration, Dashboard and Admin had no page-level horizontal overflow at 320, 390, 768, 1023, 1024, 1280 and 1440 px.
- [x] Verified keyboard skip-link activation and main landmark accessibility tree on all four routes. Verified bidirectional 1023/1024 px focus handoff, Space/Tab/Escape and focus restoration in both management layouts.
- [x] Verified Dashboard table keyboard scrolling at 320 px and its accessible name and four column headers in the accessibility tree.
- [x] Verified reduced-motion emulation on Dashboard, including automatic scrolling behavior and zero transition duration for the sampled header link.

- [x] Lighthouse 13.6.0 reported 100/100 accessibility and passed the automated color-contrast audit on all four routes.
- [x] Verified that the focused skip link entered the viewport and showed a solid outline on all four routes.

#### Pending Manual Validation

- Firefox and Safari sidebar focus handoff and table operation.
- Screen-reader landmark and table announcements, physical touch scrolling, and visual review of focus indicators and contrast across interaction states.

## Sprint 1.8 — Code Review & Pull Request Preparation

- [x] Reviewed route and component boundaries, TypeScript models, API services, SCSS tokens and breakpoints, accessibility, test coverage, dependencies and production output.
- [x] Removed the unused scaffold counter store. Retained Pinia registration, the planned date-fns dependency and the typed API/model scaffolding. The Dashboard fixture has a local status model. Align it with a confirmed API contract before wiring the page to real data.
- [x] Confirmed that the build emits separate lazy layout and overview chunks for Dashboard and Admin. The entry JavaScript is about 38.2 kB gzip.
- [x] Added root developer guidance and a learning record, and documented setup, the three application areas and current feature limits in the README.
- [x] Passed format, lint, type-check, 8 test files / 35 tests, production build and Git diff check.
- [x] Push and open GitHub PR #1 to main.
- [x] PR #1 merged into main at `13a7a6c`. Confirmed the merge and matching feature tree from origin.

## Sprint 1.9 — Deployment & CI/CD (Complete)

- [x] Added Vercel Vite configuration to build with npm into `dist` and rewrite SPA requests to `/index.html` while keeping Vue Router history mode.
- [x] Added the lazy `/demo` route, mock-data notice, three area links and a return path via Customer home. The build emitted separate Demo, Dashboard and Admin chunks.
- [x] Added a GitHub Actions workflow for PRs targeting `main` and pushes to `main`. CI uses Node 24, `npm ci` and check-only formatting and linting. Its repository token has read-only contents access.
- [x] Aligned Node engine minimums with the locked dependencies, repaired optional peer entries required by `npm ci`, and updated the existing transitive CI dependency `cross-spawn` to 7.1.2. Production dependency audit reported zero vulnerabilities. Five moderate development dependency advisories remain.
- [x] Passed clean install, format, lint, check-only format and lint, type-check, 8 test files / 41 tests, production build and Git diff check on Node 24.23.0.
- [x] Tested direct loads and reloads of `/`, `/demo`, `/restaurants`, `/dashboard`, and `/admin` in local Vite Preview with Edge. Verified page titles and no page-level horizontal overflow at 320, 390, 768, 1023, 1024 and 1440 px.
- [x] Verified Demo keyboard skip link, visible focus, keyboard navigation to Customer and back, SPA main focus and accessibility-tree landmark and link names. The lowest sampled default Demo text contrast was 5.23:1. Unit tests cover Demo links to all three areas.
- [x] GitHub Actions passed and deployment PR #2 was manually reviewed and merged into `main` at `9ea5f7e`. Merge verified from remote history and [main CI run](https://github.com/yargWang/reservehub/actions/runs/46899840327).
- [x] Maintainer verified Vercel Node.js 24.x, successful Preview and Production deployments, signed-out access to Production, direct navigation and reload of all five routes, and Demo Portal links to all three areas.
- [x] Closure independently confirmed unauthenticated HTTP 200 with the SPA entry at `/`, `/demo`, `/restaurants`, `/dashboard`, and `/admin`.
- Production: [ReserveHub](https://reservehub-flame.vercel.app/) · [Demo Portal](https://reservehub-flame.vercel.app/demo)

### Pending Manual Validation

- Firefox and Safari behavior, including sidebar focus handoff and keyboard table operation.
- Screen reader landmark and table announcements, physical touch scrolling, and Demo interaction-state contrast and visible focus.

### Technical Debt Before Sprint 2

- `lucide-vue-next` is deprecated. Evaluate migration to `@lucide/vue`, including icon exports, rendered accessibility attributes and bundle size.
- The five moderate audit entries are `@vue/test-utils`, `js-beautify`, `editorconfig`, `glob` and `minimatch`. The audit reports both affected tooling and transitive advisory paths. The relevant file-pattern processing is in the development/test chain. The production-only audit reported zero findings. Review whether CI or local tooling processes untrusted patterns, then test compatible tooling upgrades and re-run both audits.
- npm flagged the `@parcel/watcher` install script. Review its native-binary and source-build paths before changing install-script permissions. Recheck clean install and development file watching on Windows and Linux.
- Validate Node.js and npm compatibility across Windows and the Linux CI/build environment, including lockfile resolution and optional native packages. Record the Node/npm pairs used for clean installs.

## Sprint 2 — Customer Restaurant Discovery

Next milestone, pending kickoff. The proposed scope is to confirm the data source and contract, then build the restaurant listing and approved filters with loading, empty, error and retry states.

## Git Workflow

- Keep `main` as the stable branch.
- Use `docs/deployment-closure` for the Sprint 1.9 documentation handoff.
- Use Conventional Commits.
- Commit and push validated feature milestones.
- Open a documentation pull request to `main` after validation.
- Perform manual code review before Squash and Merge.
- Do not rewrite remote Git history.

## Development Rules

- Use Vue Composition API and TypeScript.
- Follow separation of concerns.
- Use SCSS design tokens and BEM naming.
- Prefer local state unless shared application state is required.
- Preserve responsive behavior and accessibility.
- Avoid unnecessary dependencies and premature abstraction.
- Group related implementation steps into meaningful feature milestones.
- Use targeted tests during incremental development when needed.
- Perform browser validation after feature integration.
- Run full format, lint, type-check, unit tests and production build at meaningful milestones and before commits.
- Apply stricter validation to high-risk business logic and security-sensitive functionality.
- Review changes before committing and merging.
- Update this document after each validated sprint.
