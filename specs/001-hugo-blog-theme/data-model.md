# Phase 1 Data Model: Hugo Tech Blog Theme

**Feature**: `001-hugo-blog-theme` | **Date**: 2026-12-06

This model describes the theme's content and configuration entities. It is implementation-facing
guidance for templates and shortcodes; it does not prescribe database storage (the site is static).

## Entity: Article

Represents a published blog post.

| Field | Type | Required | Source | Validation / Rules |
|-------|------|----------|--------|--------------------|
| `title` | string | Yes | Front matter | Non-empty; used in page title, card, pagination |
| `date` | date | No | Front matter | ISO-8601; omitted cleanly when absent (FR-015) |
| `description` | string | No | Front matter | Short summary; card and article header omit block when empty |
| `banner` | image ref | No | Front matter | Page resource, `assets/`, or static path; fallback when broken (FR-015) |
| `draft` | boolean | No | Front matter | Default `false`; drafts excluded from index |
| `_content` | Markdown | No | Body | Rendered through `.Content`; supports alert/image shortcodes |
| `permalink` | string | Derived | Hugo | Unique article URL |

**Relationships**:

- An Article belongs to the Articles section and appears in the paginated index.
- An Article may contain zero or more Alert embeds and Image embeds.
- An Article references at most one banner image.

**Validation**:

- Index includes published, non-draft articles only.
- Missing optional fields MUST not produce empty structural elements.

## Entity: Site Appearance Configuration

Owner-controlled theme settings in `hugo.toml`.

| Field | Type | Default | Validation / Rules |
|-------|------|---------|--------------------|
| `params.colors.primary` | CSS color | theme default | Invalid/empty falls back to default (FR-006, edge case) |
| `params.colors.secondary` | CSS color | theme default | Invalid/empty falls back to default |
| `params.colors.dark` | CSS color | theme default | Invalid/empty falls back to default |
| `params.layout.contentWidth` | CSS length | `72ch` | Empty/invalid falls back; clamped to `min(value, 100%)` (FR-027, FR-028) |
| `pagination.pagerSize` | integer | `10` | Values < 1 fall back to default (FR-007, edge case) |
| `params.font.family` | string | `Cascadia Code` | Fallback monospace stack if unavailable (FR-008) |

**Relationships**:

- Drives CSS custom properties consumed by every template and shortcode.
- `pagination.pagerSize` controls the Article index page size.

## Entity: Author Profile

Owner-controlled About Me data in `hugo.toml`.

| Field | Type | Required | Validation / Rules |
|-------|------|----------|--------------------|
| `params.profile.photo` | image ref | No | Omitted or neutral placeholder when absent (FR-015) |
| `params.profile.bio` | Markdown/string | No | Rendered as prose; omitted cleanly when empty |
| `params.profile.linkedin` | URL | No | External link; hidden when absent or invalid (FR-014, FR-015) |
| `params.profile.github` | URL | No | External link; hidden when absent or invalid |

**Relationships**:

- Rendered exclusively by the About page template.

## Entity: Reader Appearance Preference

The visitor's selected appearance.

| State | Trigger | Persistence |
|-------|---------|-------------|
| `unset` | First visit | None; resolve from OS preference or default dark |
| `dark` | Toggle to dark, or OS dark with no manual choice | `localStorage` key (e.g. `theme`) |
| `light` | Toggle to light, or OS light with no manual choice | `localStorage` key (e.g. `theme`) |

**Transitions**:

- `unset` → (`dark` \| `light`) on first paint, resolved from `prefers-color-scheme` (FR-004) with
  `dark` as fallback (FR-001).
- `dark` ↔ `light` on toggle activation (FR-002); the new value persists (FR-003).
- A stored manual value overrides later OS changes.
- With JavaScript disabled, state remains the server-rendered default (`dark`) (FR-018).

## Entity: Alert (shortcode embed)

An author-inserted callout.

| Parameter | Type | Required | Default | Validation / Rules |
|-----------|------|----------|---------|--------------------|
| `type` | enum | Yes | `note` on invalid | One of `note`, `tip`, `important`, `warning`, `caution` (FR-021) |
| `title` | string | No | Type label | Replaces the default visible label |
| inner content | Markdown | No | — | Rendered via `markdownify`; empty content renders safely |

**Output contract**: `div.alert.alert--<type>` with a visible label and type-specific styling
(FR-022).

## Entity: Image Embed (shortcode embed)

An author-inserted image.

| Parameter | Type | Required | Default | Validation / Rules |
|-----------|------|----------|---------|--------------------|
| `src` | image ref/URL | Yes | — | Page resource → `assets/` → external URL → static path; missing renders nothing (FR-023) |
| `alt` | string | Recommended | `""` | Rendered on `img` |
| `width` | `full` \| integer | No | `full` | Integer is a pixel width, clamped to content width (FR-024, edge case) |
| `align` | enum | No | `center` | `left`, `right`, `center` (FR-025) |
| `border` | boolean | No | `false` | `true` draws a 2px border in `--color-primary` (FR-026) |
| `caption` | string | No | — | Optional `figcaption` |

**Output contract**: `figure.image.image--<align>[.image--bordered]` containing `img` (with
`srcset`/dimensions when processed) and optional `figcaption`.

## Derived: Article Index Page

Not stored; computed per request at build time.

- Source: published Articles, newest first.
- Page size: `pagination.pagerSize`.
- Per item: banner, title, description, date, link.
- Pagination controls: previous, next, numbered pages, hidden when one page (FR-013).
