---

description: "Task list for the Hugo Tech Blog Theme feature"
---

# Tasks: Hugo Tech Blog Theme

**Input**: Design documents from `/specs/001-hugo-blog-theme/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: Automated verification tasks are included because `plan.md` (Testing) and the project
constitution (Principle V: Verifiable Clarity and Review) mandate build, lint, and end-to-end gates.
They are validation tasks, not a TDD requirement.

**Organization**: Tasks are grouped by user story so each story can be implemented, tested, and
demonstrated independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: Owning user story (`US1`–`US6`); setup, foundational, and polish tasks carry no label
- Every task includes an exact file path

## Path Conventions

This is a single Hugo theme at the repository root. Theme code lives in `layouts/`, `assets/`,
`static/`, `i18n/`, and `archetypes/`; the demo lives in `exampleSite/`; feature docs live in
`specs/001-hugo-blog-theme/`. Automated end-to-end tests live in `tests/e2e/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the theme project skeleton and developer tooling.

- [X] T001 Create the theme directory skeleton (`archetypes/`, `assets/css/`, `assets/js/`,
      `assets/fonts/`, `layouts/_default/`, `layouts/partials/`, `layouts/shortcodes/`, `i18n/`,
      `exampleSite/content/`, `exampleSite/assets/`, `docs/`, `tests/e2e/`, `static/`) per plan.md
- [X] T002 [P] Create theme metadata in `theme.toml` (name, license, description, min Hugo version
      0.128.0, features)
- [X] T003 [P] Create root `hugo.toml` with module mounts for `layouts`, `assets`, `static`, `i18n`
      and a documented default-params block
- [X] T004 [P] Create `package.json` with dev scripts (`build`, `lint`, `format`, `test:e2e`) and
      devDependencies (`prettier`, `stylelint`, `eslint`, `@playwright/test`, `html-validate`)
- [X] T005 [P] Create lint/format configs: `.editorconfig`, `.prettierignore`, `stylelint.config.mjs`,
      `eslint.config.mjs`
- [X] T006 [P] Create `.gitignore` covering `public/`, `resources/`, `node_modules/`, and
      `exampleSite/public/`
- [X] T007 [P] Create `i18n/en.toml` with UI strings for nav, theme toggle, pagination, About page,
      and alert type labels
- [X] T008 [P] Create `archetypes/default.md` with the article front-matter contract fields
- [X] T009 [P] Create `.github/workflows/ci.yml` running Hugo build, lint/format, and Playwright
      against `exampleSite/` on push and pull request

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared chrome, design tokens, asset pipeline, and demo config that every story needs.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T010 Create `layouts/_default/baseof.html` with the HTML shell, skip link, header/footer
      partial calls, `main` block, and appearance bootstrap hook
- [X] T011 [P] Create `layouts/partials/head.html` with required meta tags, canonical URL, RSS link,
      title, asset include, and font preload
- [X] T012 [P] Create `layouts/partials/header.html` with site title, primary nav (Home, Articles,
      About), and the theme-toggle partial call
- [X] T013 [P] Create `layouts/partials/footer.html` with copyright and minimal footer navigation
- [X] T014 [P] Create `layouts/partials/style-vars.html` emitting default `--color-primary`,
      `--color-secondary`, `--color-dark`, and `--content-width` custom properties
- [X] T015 Create `assets/css/tokens.css` with the dark/light appearance maps and derived tokens
      (`--color-bg`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-border`)
- [X] T016 [P] Create `assets/css/base.css` with reset, body typography, focus styles, and
      `prefers-reduced-motion` handling
- [X] T017 [P] Create `assets/css/layout.css` with the page shell, header/footer layout, container,
      and responsive breakpoints
- [X] T018 [P] Create `layouts/partials/theme-toggle.html` as an accessible `<button>` with
      `aria-pressed` and an accessible action label
- [X] T019 [P] Create `assets/js/theme-boot.js` — an inline pre-paint script that reads
      `localStorage` then `prefers-color-scheme`, defaulting to dark with no flash
- [X] T020 [P] Add self-hosted Cascadia Code WOFF2 files and the SIL OFL 1.1 license under
      `assets/fonts/cascadia-code/`
- [X] T021 Create `layouts/partials/assets.html` that concatenates the CSS list, minifies and
      fingerprints it, and builds/minifies/fingerprints JS; include it from
      `layouts/partials/head.html` and `layouts/_default/baseof.html`
- [X] T022 Create `exampleSite/hugo.toml` minimal demo config (`baseURL`, `theme = "nhefner-hugo"`,
      `themesDir = "../.."`, `[pagination] pagerSize`)
- [X] T023 Verify the foundational build with
      `hugo --source exampleSite --gc --minify --panicOnWarning` and fix any template errors

**Checkpoint**: The site builds with default styling and a working pre-paint appearance; user
stories can now proceed.

---

## Phase 3: User Story 1 - Read an Article with Light/Dark Toggle (Priority: P1) 🎯 MVP

**Goal**: Render an article with banner, description, authoring date, and body, and let readers
toggle a persistent light/dark appearance.

**Independent Test**: Open a sample article, confirm banner/description/date/body render, toggle the
appearance, navigate away and back, and reload; the choice persists and missing metadata still
renders cleanly.

### Implementation for User Story 1

- [X] T024 [P] [US1] Create `layouts/_default/single.html` rendering the banner, title, authoring
      date, description, and `.Content`
- [X] T025 [P] [US1] Create `assets/css/article.css` for the article header, banner, metadata, and
      readable prose styles
- [X] T026 [P] [US1] Create `assets/js/theme-toggle.js` that toggles `data-theme`, persists to
      `localStorage`, updates `aria-pressed`, and follows OS changes only when no manual choice is
      stored
- [X] T027 [US1] Wire `assets/js/theme-toggle.js` through `layouts/partials/assets.html` and ensure
      the toggle button from `layouts/partials/theme-toggle.html` is active
- [X] T028 [US1] Add conditional rendering for missing `banner`, `description`, and `date` in
      `layouts/_default/single.html` so no empty containers or broken images render (FR-015)
- [X] T029 [P] [US1] Add a sample article with full metadata at
      `exampleSite/content/articles/getting-started/index.md` plus a banner image
- [X] T030 [P] [US1] Add Playwright coverage for article rendering and toggle persistence in
      `tests/e2e/article.spec.ts`
- [X] T031 [US1] Validate User Story 1 against `quickstart.md` VS-1 and VS-2; confirm SC-001,
      SC-002, SC-003, SC-007

**Checkpoint**: The article experience and persisted toggle work independently (MVP).

---

## Phase 4: User Story 2 - Browse the Paginated Article Index (Priority: P2)

**Goal**: Provide an article index that lists each article's banner and description, paginated by
the configured page length.

**Independent Test**: Open `/articles/`, confirm banners and descriptions appear, the page length
matches `pagination.pagerSize`, and controls reach every article; controls disappear when only one
page exists.

### Implementation for User Story 2

- [X] T032 [P] [US2] Create `layouts/_default/list.html` using `$paginator := .Paginate .Pages` and
      render article cards
- [X] T033 [P] [US2] Create `layouts/partials/article-card.html` rendering banner (or fallback),
      title, description, date, and link
- [X] T034 [P] [US2] Create `layouts/partials/pagination.html` with previous, next, and numbered
      controls that hide when not applicable
- [X] T035 [US2] Create `assets/css/index.css` for the responsive card grid, card metadata, and
      pagination controls
- [X] T036 [US2] Create `exampleSite/content/articles/_index.md` so the section index renders with
      a title and intro
- [X] T037 [US2] Handle zero-article and single-page states in `layouts/_default/list.html` and
      `layouts/partials/pagination.html` (empty message, no controls)
- [X] T038 [P] [US2] Add Playwright coverage for pagination and card content in
      `tests/e2e/index.spec.ts`
- [X] T039 [US2] Validate User Story 2 with `pagination.pagerSize` set to 1, 10, and 50+; confirm
      SC-004

**Checkpoint**: The article index and pagination work independently.

---

## Phase 5: User Story 3 - View the About Me Page (Priority: P3)

**Goal**: Show a configurable profile photo, bio, LinkedIn link, and GitHub link on an About page.

**Independent Test**: Open `/about/` with all fields configured, then with each field removed;
configured items show, unconfigured items disappear without broken UI.

### Implementation for User Story 3

- [X] T040 [P] [US3] Create `layouts/_default/about.html` rendering the profile photo, bio, and
      social links
- [X] T041 [P] [US3] Create `layouts/partials/social-links.html` rendering LinkedIn and GitHub links
      from `params.profile`
- [X] T042 [P] [US3] Create `assets/css/about.css` for the profile layout, photo, bio, and social
      link styling
- [X] T043 [US3] Create `exampleSite/content/about.md` with `layout: about` and introductory content
- [X] T044 [US3] Omit missing or invalid profile fields in `layouts/_default/about.html` and
      `layouts/partials/social-links.html` (no empty elements or broken links; FR-015)
- [X] T045 [P] [US3] Add Playwright coverage for configured and unconfigured profile states in
      `tests/e2e/about.spec.ts`
- [X] T046 [US3] Validate User Story 3 against `quickstart.md` VS-5; confirm SC-005

**Checkpoint**: The About page works independently.

---

## Phase 6: User Story 4 - Configure the Site Appearance (Priority: P4)

**Goal**: Let the owner set primary, secondary, and dark colors and the Cascadia Code font, with
sane fallbacks.

**Independent Test**: Set distinct colors and a font, rebuild, and confirm they apply across article,
index, and About pages; then set an invalid color and confirm a legible fallback.

### Implementation for User Story 4

- [X] T047 [US4] Extend `layouts/partials/style-vars.html` to read `params.colors.primary`,
      `params.colors.secondary`, and `params.colors.dark` with documented fallbacks
- [X] T048 [US4] Update `assets/css/tokens.css` to derive readable text/background tokens from the
      configurable colors with WCAG AA contrast in both appearances
- [X] T049 [US4] Add `@font-face` rules and the configurable `params.font.family` fallback stack to
      `assets/css/base.css`, and preload the primary weight in `layouts/partials/head.html`
- [X] T050 [P] [US4] Add Playwright coverage for applied colors and font in
      `tests/e2e/theme-config.spec.ts`
- [X] T051 [US4] Validate User Story 4 against `quickstart.md` VS-3; confirm SC-008 and invalid
      color fallback

**Checkpoint**: Owner-configurable appearance works independently.

---

## Phase 7: User Story 5 - Author Content with Shortcodes and Content Width (Priority: P5)

**Goal**: Provide GitHub-style alert shortcodes, a flexible image shortcode, and configurable
article content width.

**Independent Test**: Author a page with all five alert types and images at fixed/full width in
left/right/center alignment with borders on and off, set a content width, then build and confirm
each variant renders correctly.

### Implementation for User Story 5

- [X] T052 [P] [US5] Create `layouts/shortcodes/alert.html` supporting `type`
      (`note`, `tip`, `important`, `warning`, `caution`) and optional `title`, rendering
      `div.alert.alert--<type>` with a visible label
- [X] T053 [P] [US5] Create `layouts/shortcodes/image.html` supporting `src`, `alt`, `width`
      (`full` or integer), `align` (`left`/`right`/`center`), `border`, and `caption`
- [X] T054 [P] [US5] Create `assets/css/shortcodes.css` for alert types, image alignment, primary
      color borders, and caption styling
- [X] T055 [US5] Add `params.layout.contentWidth` to `layouts/partials/style-vars.html` and apply the
      `--content-width` custom property to the article body container in
      `layouts/_default/single.html`, clamped with `min(var(--content-width), 100%)`
- [X] T056 [US5] Add alert type validation, `note` fallback, and empty-body handling to
      `layouts/shortcodes/alert.html` (FR-021, FR-022)
- [X] T057 [US5] Implement image source resolution (page resource → `assets/` → external → static),
      Hugo image processing with `srcset`/dimensions, and missing-`src` handling in
      `layouts/shortcodes/image.html` (FR-023, FR-024)
- [X] T058 [US5] Add responsive stacking for left/right aligned images and primary-color border
      rules to `assets/css/shortcodes.css` (FR-025, FR-026)
- [X] T059 [US5] Create a shortcode demonstration article at
      `exampleSite/content/articles/demo-shortcodes/index.md` using all alert types and image
      variants
- [X] T060 [P] [US5] Add Playwright coverage for alerts, image variants, and content width in
      `tests/e2e/shortcodes.spec.ts`
- [X] T061 [US5] Validate User Story 5 against `quickstart.md` VS-6, VS-7, and VS-8; confirm SC-010,
      SC-011, SC-012

**Checkpoint**: Shortcodes and configurable content width work independently.

---

## Phase 8: User Story 6 - Run the Demo and Read Documentation (Priority: P6)

**Goal**: Ship a runnable demo with several articles and documentation that explains local setup,
configuration, and shortcode usage.

**Independent Test**: From a clean checkout, follow the documentation exactly, run the demo, and
browse the sample articles and About page at the documented address.

### Implementation for User Story 6

- [X] T062 [P] [US6] Complete `exampleSite/hugo.toml` with demo `params.colors`, `params.profile`,
      `params.font`, `params.layout.contentWidth`, menus, and `[pagination] pagerSize`
- [X] T063 [P] [US6] Create the alert demo article at
      `exampleSite/content/articles/demo-alerts/index.md` demonstrating all five alert types
- [X] T064 [P] [US6] Create the image demo article at
      `exampleSite/content/articles/demo-images/index.md` demonstrating width, alignment, border,
      and caption variants
- [X] T065 [P] [US6] Create the theming demo article at
      `exampleSite/content/articles/demo-theming/index.md` describing colors, content width, and
      light/dark behavior
- [X] T066 [P] [US6] Add demo banner images, inline images, and the profile photo under
      `exampleSite/content/articles/*/` and `exampleSite/assets/images/`
- [X] T067 [US6] Create `exampleSite/content/_index.md` (home intro) and populate the About profile
      data in `exampleSite/hugo.toml`
- [X] T068 [P] [US6] Write `README.md` covering overview, install, configuration summary, shortcode
      links, and how to run the demo
- [X] T069 [P] [US6] Write `docs/DEMO.md` with prerequisites, exact commands, the local URL, and
      expected results
- [X] T070 [P] [US6] Write `docs/CONFIGURATION.md` documenting every key in
      `contracts/configuration.md` with defaults and examples
- [X] T071 [P] [US6] Write `docs/SHORTCODES.md` with copy-ready `alert` and `image` examples from
      `contracts/shortcodes.md`
- [X] T072 [P] [US6] Create `CHANGELOG.md` and short decision records under `docs/decisions/`
- [X] T073 [US6] Validate User Story 6 by following `docs/DEMO.md` from a clean checkout; confirm
      SC-009 and the documented URL

**Checkpoint**: All six user stories are independently functional and the demo is documented.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Cross-story quality gates required by the constitution and quickstart.

- [X] T074 [P] Accessibility audit and fixes across `layouts/` and `assets/css/` (WCAG AA contrast,
      keyboard toggle, focus visibility, ARIA, reduced motion)
- [X] T075 [P] Performance audit and fixes across `assets/` and `layouts/` (responsive image sizes,
      explicit dimensions, font preload, minify/fingerprint, LCP/CLS targets)
- [X] T076 Responsive audit across `assets/css/` and templates at mobile/tablet/desktop widths; fix
      any horizontal scrolling (SC-006)
- [X] T077 [P] Run `npx stylelint "assets/css/**/*.css"`, `npx eslint "assets/js/**/*.js"`, and
      `npx prettier --check .`; fix all findings
- [X] T078 [P] Validate HTML and links in `exampleSite/public/` with `html-validate` and fix broken
      references
- [X] T079 Run the full Playwright suite (`npx playwright test`) and fix failures
- [X] T080 Run end-to-end validation of `quickstart.md` (VS-1 through VS-10) and record results
- [X] T081 Final cleanup: remove dead code/commented-out code, update `CHANGELOG.md`, and confirm no
      unresolved TODOs

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately.
- **Foundational (Phase 2)**: Depends on Setup — **blocks all user stories**.
- **User Stories (Phases 3–8)**: Depend on Foundational. In priority order:
  - **US1 (P1)** → MVP.
  - **US2 (P2)**, **US3 (P3)**, **US4 (P4)** can start after US1's shared chrome is stable or in
    parallel with US1 if staffing allows (US2 depends on the article content model from US1).
  - **US5 (P5)** depends on article rendering (US1) for placement of shortcodes and content width.
  - **US6 (P6)** depends on all prior stories so the demo can exercise every feature.
- **Polish (Phase 9)**: Depends on all desired user stories being complete.

### User Story Dependencies

- **US1 (P1)**: Starts after Foundational — no story dependencies.
- **US2 (P2)**: Starts after Foundational; reuses the article front-matter contract from US1 but is
  independently testable.
- **US3 (P3)**: Starts after Foundational — independent.
- **US4 (P4)**: Starts after Foundational; independent, though it changes tokens used by US1–US3.
- **US5 (P5)**: Starts after US1 (needs `single.html`) — shortcodes and content width.
- **US6 (P6)**: Starts after US1–US5 — assembles the demo and docs.

### Within Each User Story

- Templates/partials before integration and validation.
- CSS may be written in parallel with templates when it targets a different file.
- Automated validation tasks run after the story's implementation tasks.
- Mark the story checkpoint before starting the next priority.

### Parallel Opportunities

- Setup tasks T002–T009 are parallel after T001.
- Foundational tasks T011–T020 touch distinct files and are parallel; T021 depends on them and T023
  depends on T021.
- Within US1: T024, T025, T026, T029, T030 touch distinct files. T027 depends on T026, T028 on T024,
  T031 on all.
- Within US2: T032, T033, T034, T038 touch distinct files. T037 depends on T032/T034.
- Within US3: T040, T041, T042, T045 touch distinct files.
- Within US4: T047 (style-vars), T048 (tokens), T049 (base.css/head) touch distinct files; T050
  depends on them.
- Within US5: T052, T053, T054, T059, T060 touch distinct files; T056–T058 refine specific files.
- Within US6: T062–T066 and T068–T072 touch distinct files; T067 depends on T062; T073 depends on
  all.
- Polish tasks T074, T075, T077, T078 touch distinct scopes.

---

## Parallel Example: User Story 1

```bash
# Launch independent US1 implementation files together:
Task: "Create layouts/_default/single.html ..."
Task: "Create assets/css/article.css ..."
Task: "Create assets/js/theme-toggle.js ..."
Task: "Add a sample article at exampleSite/content/articles/getting-started/index.md ..."
Task: "Add Playwright coverage in tests/e2e/article.spec.ts"
```

## Parallel Example: Foundational Phase

```bash
# After T010, launch shared chrome and assets together:
Task: "Create layouts/partials/head.html ..."
Task: "Create layouts/partials/header.html ..."
Task: "Create layouts/partials/footer.html ..."
Task: "Create layouts/partials/style-vars.html ..."
Task: "Create layouts/partials/theme-toggle.html ..."
Task: "Create assets/js/theme-boot.js ..."
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001–T009).
2. Complete Phase 2: Foundational (T010–T023) — **blocks all stories**.
3. Complete Phase 3: User Story 1 (T024–T031).
4. **STOP and VALIDATE**: Run `hugo --source exampleSite` and verify VS-1 and VS-2.
5. The MVP is a readable article with a persistent light/dark toggle.

### Incremental Delivery

1. Setup + Foundational → buildable theme shell.
2. US1 → article reading + toggle (MVP) → validate → demo.
3. US2 → paginated index → validate → demo.
4. US3 → About page → validate → demo.
5. US4 → configurable colors/font → validate → demo.
6. US5 → alert/image shortcodes + content width → validate → demo.
7. US6 → demo articles + documentation → validate → demo.
8. Polish → accessibility, performance, lint, HTML/link, full E2E, quickstart sign-off.

### Parallel Team Strategy

After Setup + Foundational:

- Developer A: US1 (P1), then US5 (shortcodes depend on article rendering).
- Developer B: US2 (P2) index and pagination.
- Developer C: US3 (P3) About page.
- Developer D: US4 (P4) colors/font.
- Then jointly: US6 demo and docs, followed by Polish.

Coordinate shared files (`layouts/partials/style-vars.html`, `assets/css/tokens.css`,
`layouts/partials/head.html`) to avoid edit conflicts.

---

## Notes

- `[P]` tasks touch different files and have no dependency on an incomplete task.
- The `[Story]` label maps each task to its user story for traceability and independent delivery.
- Every task names an exact path so it is immediately executable without extra context.
- Tests are validation gates here (plan + constitution), not a TDD mandate.
- Commit after each task or logical group, and stop at each checkpoint to validate the story.
- Avoid same-file conflicts when running tasks in parallel; sequence tasks that share a file.
