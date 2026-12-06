# Quickstart & Validation Guide: Hugo Tech Blog Theme

Validation guide for proving the feature end-to-end. It references the configuration, front-matter,
shortcode, and CSS-token contracts instead of duplicating them. Implementation code belongs in
`tasks.md` and the implementation phase, not here.

## Prerequisites

- Hugo **0.171.0** or newer (minimum 0.128.0), extended edition recommended.
- Node.js 20+ **only** for development checks (lint, end-to-end tests). Not required to build,
  run, or evaluate the theme.
- No Go, database, or CSS/JS framework required.

## Run the demo locally

```bash
# From the repository root
hugo version

# Start the bundled demo (exampleSite/hugo.toml points themesDir at this repo)
hugo server --source exampleSite

# Open the printed URL, normally:
#   http://localhost:1313/
```

Expected: the site serves with dark mode by default; the article index, six demo articles, and
the About page are reachable from the header navigation.

```bash
# Production build sanity check
hugo --source exampleSite --gc --minify --panicOnWarning
```

Expected: build exits 0 and writes `exampleSite/public/`.

## Validation scenarios

### VS-1 — Article metadata (FR-009, FR-010, SC-003)

1. Open `/articles/demo-alerts/` (or any demo article with metadata).
2. Confirm the banner image, description, and authoring date are visible with the body content.
3. Temporarily blank `description` or `banner` in a copy of the front matter and rebuild.
4. Confirm the page still renders cleanly with no empty box or broken image.

**Expected**: All configured fields show; missing optional fields are omitted without layout damage.
See `front-matter.md`.

### VS-2 — Light/dark toggle and persistence (FR-001–FR-004, SC-001, SC-002, SC-007)

1. Load the site in a fresh profile with the OS set to light; note the default appearance.
2. Toggle to the other appearance.
3. Navigate to another page, then return; reload the tab; close and reopen.
4. Clear `localStorage` and reload.

**Expected**: Dark shows on first visit (no saved preference); toggling updates the whole page within
1 second; the choice persists across navigation and reload; clearing storage returns to the OS
preference or dark fallback. See `css-tokens.md`.

### VS-3 — Configurable colors and font (FR-005, FR-006, FR-008, SC-008)

1. Set distinct `params.colors.primary`, `secondary`, and `dark` values in `exampleSite/hugo.toml`.
2. Rebuild and inspect accents, surfaces, and links across article, index, and About pages.
3. Set an invalid color (e.g. `not-a-color`) and rebuild.

**Expected**: Valid colors apply consistently; invalid colors fall back to defaults while the page
stays legible. Body text uses Cascadia Code with a monospace fallback if the font is blocked. See
`configuration.md` and `css-tokens.md`.

### VS-4 — Pagination (FR-007, FR-012, FR-013, SC-004)

1. With the demo's default `pagination.pagerSize`, open `/articles/`.
2. Confirm entries shown per page do not exceed the configured size.
3. Reduce `pagerSize` to `1`, rebuild, and use next/previous/numbered controls to reach every
   article.
4. Restore `pagerSize` so all demo articles fit on one page.

**Expected**: Page size matches config; controls reach every article; controls disappear when only
one page exists.

### VS-5 — About page (FR-014, FR-015, SC-005)

1. Open `/about/` with all profile fields configured.
2. Confirm photo, bio, LinkedIn, and GitHub links render and point to the configured URLs.
3. Remove each optional field in turn and rebuild.

**Expected**: Every configured item shows; unconfigured items disappear with no empty element or
broken icon.

### VS-6 — GitHub alert shortcodes (FR-021, FR-022, SC-010)

1. Open `/articles/demo-alerts/`.
2. Confirm NOTE, TIP, IMPORTANT, WARNING, and CAUTION callouts each render with distinct styling and
   a visible label.
3. Add an alert with an unknown `type` and one with empty inner content; rebuild.

**Expected**: All five types are visually distinct and legible in both appearances; unknown types
fall back to `note`; empty alerts render a valid box. See `shortcodes.md`.

### VS-7 — Image shortcode (FR-023–FR-026, SC-011)

1. Open `/articles/demo-images/`.
2. Confirm images at fixed widths and `width="full"` render at the requested size or content width.
3. Confirm left, right, and center alignment combine with border on and off; bordered images use the
   configured primary color.
4. Resize to a mobile width; confirm no horizontal scrolling and side-aligned images stack.
5. Add an image with a missing `src`; rebuild.

**Expected**: All variants render as requested, clamp to available width, and collapse safely on
mobile; missing `src` renders nothing. See `shortcodes.md`.

### VS-8 — Configurable content width (FR-027, FR-028, SC-012)

1. Set `params.layout.contentWidth` to a narrow value (e.g. `48ch`), rebuild, and view an article.
2. Set it to a wide value (e.g. `120ch`), rebuild, and view the same article.
3. Resize to a mobile width.

**Expected**: The article column visibly narrows/widens on rebuild and never causes horizontal
scrolling. See `configuration.md`.

### VS-9 — Vanilla-only and no-JS behavior (FR-018, FR-029, SC-013)

1. Confirm no framework bundle or preprocessor output is required: `exampleSite/public/` contains
   only Hugo-generated, minified, fingerprinted CSS/JS.
2. Disable JavaScript and reload the site.

**Expected**: The site builds and runs with Hugo alone; content stays readable in dark mode with JS
disabled (toggle inactive but content intact).

### VS-10 — Developer quality gates (Constitution V)

```bash
npx stylelint "assets/css/**/*.css"
npx eslint "assets/js/**/*.js"
npx prettier --check .
npx playwright test
hugo --source exampleSite --gc --minify --panicOnWarning
```

**Expected**: Lint/format pass, Playwright scenarios pass, and the production build succeeds. CI runs
the same set and blocks merges on failure.

## Contract references

- Site configuration: `contracts/configuration.md`
- Article front matter: `contracts/front-matter.md`
- Shortcodes: `contracts/shortcodes.md`
- CSS tokens and appearance: `contracts/css-tokens.md`
- Entities and validation: `data-model.md`
- Decisions: `research.md`
