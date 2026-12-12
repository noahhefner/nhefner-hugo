# Contract: Site Configuration

The theme's public configuration surface. All keys live in the consuming site's `hugo.toml` (or
`config/_default/`). Unknown keys are ignored. Unset or invalid values fall back to theme defaults.

## Example

```toml
baseURL = "https://example.com/"
title = "My Tech Blog"
theme = "nhefner-hugo"
locale = "en-US"

[pagination]
  pagerSize = 10

[params]
  [params.colors]
    primary = "#3a9d4a"
    secondary = "#d2691e"
    dark = "#1f1f1f"

  [params.layout]
    contentWidth = "72ch"

  [params.font]
    family = "Cascadia Code"

  [params.profile]
    photo = "images/profile.png"
    bio = "I write about systems, tooling, and the web."
    linkedin = "https://www.linkedin.com/in/example"
    github = "https://github.com/example"

  [params.social]
    linkedin = "https://www.linkedin.com/in/example"
    github = "https://github.com/example"
```

## Keys

| Key | Type | Default | Applies to | Notes |
|-----|------|---------|------------|-------|
| `theme` | string | — | Build | Must resolve to this theme (`nhefner-hugo`) |
| `pagination.pagerSize` | integer | `10` | Article index | Values `< 1` fall back to `10` |
| `params.colors.primary` | CSS color | `#3a9d4a` | All pages | Accent and image border color |
| `params.colors.secondary` | CSS color | `#d2691e` | All pages | Secondary accent |
| `params.colors.dark` | CSS color | `#1f1f1f` | All pages | Dark background / text base |
| `params.layout.contentWidth` | CSS length | `72ch` | Article page | Clamped to available width |
| `params.font.family` | string | `Cascadia Code` | All pages | Falls back to monospace stack |
| `params.profile.photo` | image ref | unset | About page | Hidden when unset |
| `params.profile.bio` | Markdown/string | unset | About page | Omitted when empty |
| `params.profile.linkedin` | URL | unset | About page | Link hidden when unset |
| `params.profile.github` | URL | unset | About page | Link hidden when unset |

## Validation rules

- **Colors**: Any valid CSS color is accepted. Empty or malformed values MUST fall back to the
  theme default and MUST NOT break rendering.
- **Content width**: Empty or malformed values fall back to `72ch`. The rendered container MUST use
  `max-width: min(var(--content-width), 100%)` so it never causes horizontal scrolling.
- **Page size**: Non-integer or `< 1` values fall back to `6`.
- **Profile links**: Only `http(s)` URLs are rendered as links; invalid values are omitted.

## Rendering guarantees

- Configured colors are emitted once as CSS custom properties on `:root` and inherited by every
  page (see `css-tokens.md`).
- Configuration changes take effect on the next build; no runtime configuration is read.
