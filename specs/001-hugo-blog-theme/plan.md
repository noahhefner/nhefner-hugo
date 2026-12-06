# Implementation Plan: Hugo Tech Blog Theme

**Branch**: `001-hugo-blog-theme` | **Date**: 2026-12-06 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-hugo-blog-theme/spec.md`, plus authoring scope
confirmed during planning (local demo docs, sample articles, GitHub alert and image shortcodes,
configurable article content width, vanilla CSS/JS only).

**Note**: This template is filled in by the `/speckit.plan` command; its definition describes the
execution workflow.

## Summary

Build a reusable, dependency-light Hugo theme for a single-author technical blog. The theme ships
dark by default with a persistent light/dark toggle, owner-configurable primary/secondary/dark
colors, Cascadia Code typography, a paginated article index, article pages with banner/description/
date, and an About Me page with profile photo, bio, LinkedIn and GitHub links.

Authoring support is delivered through two shortcodes — GitHub-style alert callouts (NOTE, TIP,
IMPORTANT, WARNING, CAUTION) and a flexible image shortcode (fixed or full width, left/right/center
alignment, primary-color border toggle) — plus an owner-configurable article content width. A
bundled `exampleSite/` provides three or more demonstration articles, and documentation explains how
to run the demo locally. All client behavior and styling use vanilla CSS and JavaScript; the only
required tool is Hugo.

## Technical Context

**Language/Version**: Hugo 0.171.0 (minimum supported 0.128.0 for `pagination.pagerSize`); Go
templates; HTML5; vanilla CSS (modern features with fallbacks); vanilla JavaScript (ES2020, no
framework).

**Primary Dependencies**: Hugo built-in Pipes (`resources.Concat`, `js.Build`, `minify`,
`fingerprint`, image processing); Cascadia Code self-hosted under SIL OFL 1.1. No runtime CSS or JS
frameworks and no CSS preprocessor.

**Storage**: Filesystem only — Markdown content, page-bundle images, `hugo.toml` configuration. No
database or server-side runtime.

**Testing**: `hugo --gc --minify` build gate; Playwright (Node 26) end-to-end checks for theme
toggle persistence, pagination, shortcode output, About links, and responsive overflow; stylelint,
eslint, and prettier for static checks; HTML/link validation against the built `public/` output.

**Target Platform**: Static site served from any file host; current evergreen browsers (Chrome,
Edge, Firefox, Safari); JavaScript-disabled visitors receive readable dark-mode content.

**Project Type**: Hugo theme (reusable library) with a bundled demo site (`exampleSite/`).

**Performance Goals**: Lighthouse performance >= 90 on article and index pages; LCP < 2.5 s; CLS <
0.1; minified and fingerprinted CSS/JS; responsive images with explicit dimensions; font preloaded
with `font-display: swap`.

**Constraints**: Vanilla CSS/JS only; dark appearance by default; configurable primary, secondary,
and dark colors; configurable article content width and index page length; Cascadia Code; latest
Hugo conventions; WCAG AA contrast and keyboard-operable toggle; no horizontal scrolling at common
breakpoints.

**Scale/Scope**: Single author; 3+ demo articles; design scales to hundreds of statically generated
pages; five alert types; one image shortcode with four layout axes (width, alignment, border,
caption/alt).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Readability First** — Partials and shortcodes are small, single-purpose, and use guard
  clauses; no clever template or JS tricks. **PASS.**
- **II. Intentional Naming** — Configuration keys (`params.colors.primary`,
  `params.layout.contentWidth`), the `data-theme` attribute, CSS tokens, and shortcode parameters
  use consistent, intent-revealing names. **PASS.**
- **III. Documentation as a Deliverable** — README, `docs/` guides, copy-ready shortcode examples,
  configuration reference, demo instructions, and a changelog ship in the same change set.
  **PASS.**
- **IV. Consistent Structure and Simplicity** — Standard Hugo theme layout, vanilla assets, no
  framework or preprocessor, and only justified dev-time tooling. **PASS.**
- **V. Verifiable Clarity and Review** — Build gate, lint/format checks, Playwright end-to-end
  tests, and link/HTML validation run in CI and block merges. **PASS.**

No violations; Complexity Tracking is intentionally empty.

**Post-design re-check (Phase 1 complete)**: Re-evaluated after defining the data model, contracts,
and quickstart. The design keeps templates/partials small and single-purpose (I), names config keys,
tokens, and shortcode parameters consistently (II), makes README/docs/changelog and copy-ready
shorthand examples part of the deliverable (III), uses standard Hugo layout with vanilla assets and
no framework (IV), and defines build, lint, Playwright, and link/HTML gates (V). **All gates still
PASS.**

## Project Structure

### Documentation (this feature)

```text
specs/001-hugo-blog-theme/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
# Reusable Hugo theme at the repository root
archetypes/
└── default.md
assets/
├── css/
│   ├── tokens.css         # Design tokens and light/dark variable maps
│   ├── base.css           # Reset, typography, accessibility helpers
│   ├── layout.css         # Header, footer, page shell, article width
│   ├── components.css     # Shared nav, theme toggle, buttons
│   ├── article.css        # Article header, banner, metadata
│   ├── index.css          # Article cards, index grid, pagination
│   ├── about.css          # Profile, bio, social links
│   └── shortcodes.css     # Alert and image shortcode styling
├── js/
│   ├── theme-toggle.js    # Persisted light/dark toggle (vanilla)
│   └── theme-boot.js      # Inline pre-paint appearance bootstrap source
└── fonts/
    └── cascadia-code/     # Self-hosted WOFF2 files + license
exampleSite/
├── hugo.toml              # Demo config (theme = "nhefner-hugo", themesDir)
├── content/
│   ├── _index.md
│   ├── about.md
│   └── articles/
│       ├── _index.md
│       ├── demo-alerts/index.md + images
│       ├── demo-images/index.md + images
│       └── demo-theming/index.md + images
└── assets/images/         # Demo banners, profile photo, inline images
layouts/
├── _default/
│   ├── baseof.html
│   ├── list.html          # Paginated article index
│   ├── single.html        # Article page
│   └── about.html         # About Me page
├── index.html             # Home / landing
├── partials/
│   ├── head.html
│   ├── header.html
│   ├── footer.html
│   ├── theme-toggle.html
│   ├── article-card.html
│   ├── pagination.html
│   ├── social-links.html
│   └── style-vars.html    # Emits configurable CSS custom properties
└── shortcodes/
    ├── alert.html         # GitHub-style alert callouts
    └── image.html         # Width/alignment/border image embed
docs/
├── DEMO.md                # How to run the demo locally
├── CONFIGURATION.md       # All site params and defaults
├── SHORTCODES.md          # Alert and image usage with examples
└── decisions/             # Short architecture decision records
i18n/
└── en.toml
static/
theme.toml
hugo.toml                  # Theme module defaults (if consumed as a module)
README.md
CHANGELOG.md
.github/workflows/ci.yml
```

**Structure Decision**: Single Hugo theme project at the repository root, following standard Hugo
lookup conventions. The demo lives in `exampleSite/` and points at the root theme via `themesDir`,
so users can run it with Hugo alone. Vanilla assets are bundled by Hugo Pipes; there is no separate
frontend application or backend.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None      | —          | —                                   |
