# Phase 0 Research: Hugo Tech Blog Theme

**Feature**: `001-hugo-blog-theme` | **Date**: 2026-12-06

All Technical Context unknowns are resolved below. No `NEEDS CLARIFICATION` items remain.

## R1. Hugo baseline and "latest standards"

- **Decision**: Target Hugo 0.171.0 (verified locally) with a documented minimum of 0.128.0. Use
  `hugo.toml` site configuration, `[pagination] pagerSize`, Hugo Pipes, built-in image processing,
  and current layout/partial lookup conventions.
- **Rationale**: 0.128.0 introduced the `pagination.pagerSize` setting that replaces the legacy
  top-level `paginate` key. `hugo.toml` is the current preference over `config.toml`. Using only
  built-in Hugo features keeps the theme portable and dependency-free.
- **Alternatives considered**: Pinning an older Hugo (rejected — user asked for latest standards);
  using the legacy `paginate` key (rejected — deprecated direction, and `pagerSize` was verified to
  build cleanly on 0.171.0).

## R2. Theme distribution model

- **Decision**: Ship a classic Hugo theme at the repository root (`layouts/`, `assets/`, `static/`,
  `i18n/`, `archetypes/`, `theme.toml`) with a bundled `exampleSite/` that sets
  `theme = "nhefner-hugo"` and `themesDir = "../.."`.
- **Rationale**: A user can evaluate the theme with only Hugo installed. No Go toolchain, module
  proxy, or Git hosting is required, which satisfies the "Hugo only" success criterion.
- **Alternatives considered**: Hugo Modules with `go.mod` and module mounts (rejected as the
  primary path — requires Go/Git and adds onboarding friction; can be offered later as an option).
  A single site repo instead of a theme (rejected — user asked for a theme).

## R3. Dark/light appearance model

- **Decision**: Drive appearance with `data-theme="dark|light"` on `<html>`, a palette of CSS custom
  properties under `:root`, `html[data-theme="dark"]`, and `html[data-theme="light"]`, and a tiny
  inline pre-paint script in `<head>` that reads `localStorage` and defaults to dark before
  first paint. Dark is the fallback when neither is available.
- **Rationale**: Attribute-based theming avoids duplicated stylesheets, enables an instant toggle
  with no reload, and the inline boot script prevents a flash of the wrong theme (FOUC). Storing the
  choice in `localStorage` satisfies persistence across pages and visits.
- **Alternatives considered**: Separate light/dark stylesheets (rejected — double downloads and
  swap flicker); `prefers-color-scheme` only (rejected — no manual toggle); a JS framework store
  (rejected — must stay vanilla).

## R4. Configurable colors

- **Decision**: Expose `params.colors.primary`, `params.colors.secondary`, and `params.colors.dark`.
  Emit them as CSS custom properties (`--color-primary`, `--color-secondary`, `--color-dark`) from a
  single `partials/style-vars.html` inlined in `<head>`. Derive readable text/background tokens from
  the base three using `color-mix()` with static fallbacks.
- **Rationale**: A single source of truth keeps colors consistent across pages and both appearances.
  Derivation avoids forcing the owner to specify every shade while keeping WCAG AA contrast.
- **Alternatives considered**: Requiring the owner to set a full palette (rejected — burdensome);
  hard-coded GitHub-style palette only (rejected — user asked for configurable colors).

## R5. Configurable article content width

- **Decision**: Expose `params.layout.contentWidth` (default `72ch`). Emit it as `--content-width` and
  apply it to the article body container. Clamp with `max-width: min(var(--content-width), 100%)`
  and fall back to the default when the value is empty. Validate to a CSS length token; invalid
  values fall back.
- **Rationale**: A CSS custom property lets the width change without touching templates, and
  `min(..., 100%)` prevents overflow at narrow viewports. `ch` units tie width to readable line
  length.
- **Alternatives considered**: Fixed layout width (rejected — user asked for configurability);
  template-level numeric-only width (rejected — CSS lengths and responsive clamping are simpler).

## R6. Pagination

- **Decision**: Configure page length through `[pagination] pagerSize` in `hugo.toml` and render the
  index with `$paginator := .Paginate .Pages` plus a shared `partials/pagination.html`. Hide controls
  when there is a single page.
- **Rationale**: Uses the native Hugo pagination mechanism, which is the current standard and avoids
  a custom parameter with no added value.
- **Alternatives considered**: A custom `params.pageLength` fed into `.Paginate` (rejected — Hugo
  already owns pager size); client-side pagination (rejected — unnecessary JS and breaks without
  JavaScript).

## R7. GitHub-style alert shortcodes

- **Decision**: Provide one `layouts/shortcodes/alert.html` shortcode with a `type` parameter
  (`note`, `tip`, `important`, `warning`, `caution`) and an optional `title`. Render a labeled,
  icon-adorned callout with type-specific semantic colors; unknown or missing types fall back to
  `note` and still render inner content.
- **Rationale**: The user explicitly asked for shortcodes. One shortcode with a validated type keeps
  naming consistent and avoids five near-duplicate templates. Fixed semantic hues mirror GitHub's
  recognizable alert colors while remaining legible in both appearances.
- **Alternatives considered**: A blockquote render hook parsing `[!NOTE]` (rejected — user asked for
  shortcodes, and hooks would surprise authors); five separate shortcodes (rejected — duplication
  violates simplicity).

## R8. Image shortcode

- **Decision**: Provide `layouts/shortcodes/image.html` with parameters `src`, `alt`, `width`
  (`full` or a pixel number, default `full`), `align` (`left`/`right`/`center`, default `center`),
  `border` (`true`/`false`, default `false`), and optional `caption`. Resolve sources from page
  resources, then `assets/`, then external URLs, then static/relative paths. Process local raster
  images through Hugo image processing for responsive `srcset`, and set explicit `width`/`height` to
  prevent layout shift. Clamp width to the content column and stack side-aligned images on narrow
  screens via CSS.
- **Rationale**: Resource-aware processing gives optimized, correctly sized images while still
  supporting external and static images. CSS classes (`image--left`, `image--bordered`, etc.) keep
  alignment and border behavior declarative and reusable.
- **Alternatives considered**: Raw HTML `<img>` only (rejected — no optimization or responsive
  sizes); fixed pixel-only widths (rejected — user asked for "full width"); inline styles (rejected
  — harder to theme and test).

## R9. Vanilla JavaScript scope

- **Decision**: Only two scripts: the inline appearance bootstrap and `theme-toggle.js`. Use
  `js.Build` (esbuild, built into Hugo) with `minify` and `fingerprint`. The toggle updates
  `data-theme`, `localStorage`, `aria-pressed`, and the button label; it listens for OS changes only
  while no manual choice exists.
- **Rationale**: Meets "vanilla JS where needed" with the smallest possible footprint. Hugo's
  bundled esbuild avoids any Node requirement at build time.
- **Alternatives considered**: A theme-switching library (rejected — unnecessary); jQuery or a
  framework (rejected — explicit vanilla constraint).

## R10. Font loading

- **Decision**: Self-host Cascadia Code as subset WOFF2 files under `assets/fonts/cascadia-code/`
  with `@font-face`, `font-display: swap`, and a `<link rel="preload">` for the primary weight. Fall
  back to a monospace stack if the font fails. Include the SIL OFL 1.1 license file.
- **Rationale**: Self-hosting avoids third-party requests and privacy issues, and preloading reduces
  layout shift. The OFL permits redistribution.
- **Alternatives considered**: A CDN font link (rejected — third-party dependency and privacy);
  bundling without preload (rejected — avoidable delay).

## R11. Asset pipeline and CSS organization

- **Decision**: Split CSS into `tokens.css`, `base.css`, `layout.css`, `components.css`,
  `article.css`, `index.css`, `about.css`, and `shortcodes.css`; concatenate with
  `resources.Concat`, then `minify` and `fingerprint` in production. Use CSS `@layer` for predictable
  precedence, custom properties for the palette, and no preprocessor.
- **Rationale**: Small, named stylesheets satisfy readability and make shortcode styles easy to
  locate. Hugo Pipes keeps the build Hugo-only.
- **Alternatives considered**: One large `main.css` (rejected — harder to navigate); Sass/PostCSS
  (rejected — preprocessor not needed and adds tooling).

## R12. Configuration and content contracts

- **Decision**: Document site configuration (`params.colors.*`, `params.layout.*`, `params.profile.*`,
  `[pagination] pagerSize`), article front matter (`title`, `date`, `description`, `banner`), and
  shortcode parameters as explicit contracts with defaults and validation behavior.
- **Rationale**: These are the theme's public interfaces; documenting them is required by the
  constitution and enables users to adopt the theme without reading templates.
- **Alternatives considered**: Inline template comments only (rejected — not discoverable).

## R13. Verification strategy

- **Decision**: Gate on `hugo --gc --minify` (zero errors), stylelint/eslint/prettier, Playwright
  end-to-end checks (toggle persistence, pagination, shortcode rendering, About links, no horizontal
  overflow), and link/HTML validation of `public/`. Run all in CI.
- **Rationale**: Directly verifies the spec's measurable outcomes and the constitution's verifiable
  clarity principle.
- **Alternatives considered**: Manual QA only (rejected — not repeatable); unit-testing templates
  (rejected — Playwright against the built site gives higher confidence for rendered output).

## R14. Demo content

- **Decision**: Ship three page-bundle articles (`demo-alerts`, `demo-images`, `demo-theming`) plus a
  configured About page and home page under `exampleSite/`, with bundled banner and inline images.
- **Rationale**: Covers every feature (banners, descriptions, dates, all five alert types, every
  image variant, theming) so users can validate the theme end-to-end.
- **Alternatives considered**: Lorem-ipsum-only sample (rejected — does not demonstrate features).
