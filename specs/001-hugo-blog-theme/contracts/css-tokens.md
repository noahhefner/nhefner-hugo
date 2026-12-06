# Contract: CSS Tokens and Theme Attribute

The theme exposes styling hooks for consumers and documents the appearance contract.

## Themes

`<html>` carries `data-theme="dark"` or `data-theme="light"`. Dark is the server-rendered default;
the inline bootstrap script may set `light` before first paint.

## Custom properties

Emitted on `:root` from `params.colors.*` and `params.layout.contentWidth`:

| Property | Source | Default | Purpose |
|----------|--------|---------|---------|
| `--color-primary` | `params.colors.primary` | `#3a9d4a` | Accent, links, focus rings, image border |
| `--color-secondary` | `params.colors.secondary` | `#d2691e` | Secondary accent |
| `--color-dark` | `params.colors.dark` | `#1f1f1f` | Dark surface base |
| `--content-width` | `params.layout.contentWidth` | `72ch` | Article content column width |

Derived tokens (defined per appearance, not owner-set):

| Property | Purpose |
|----------|---------|
| `--color-bg` | Page background |
| `--color-surface` | Cards, alerts, header |
| `--color-text` | Primary text |
| `--color-text-muted` | Secondary text and metadata |
| `--color-border` | Neutral borders and dividers |

## Appearance maps

- `:root, html[data-theme="dark"]` — `--color-bg: var(--color-dark)`, light text derived for WCAG
  AA contrast.
- `html[data-theme="light"]` — light background, text derived from `--color-dark`, same
  `--color-primary`/`--color-secondary` accents.
- Contrast MUST meet WCAG AA (4.5:1 for body text, 3:1 for large text and UI borders) in both
  appearances.

## Accessibility contract

- The theme toggle is a `<button>` with `aria-pressed` reflecting the current appearance and an
  accessible name that states the action.
- Focus styles use `--color-primary` and remain visible in both appearances.
- `prefers-reduced-motion: reduce` disables non-essential transitions.
- All text remains readable when JavaScript is disabled (dark default stays rendered).

## Stability

- The token names above are a public contract. Renaming or removing one is a breaking change to the
  theme's documentation and MUST be noted in the changelog.
