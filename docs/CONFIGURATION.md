# Configuration Reference

All theme settings live in the consuming site's `hugo.toml` (or `config/_default/`). Unset or
invalid values fall back to the defaults below, and configuration changes take effect on the next
build.

## Full example

```toml
baseURL = "https://example.com/"
title = "My Tech Blog"
theme = "nhefner-hugo"
locale = "en-US"

[pagination]
  pagerSize = 10

[params]
  description = "Field notes on systems, tooling, and the web."
  author = "N. Hefner"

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

The header renders only the site title. The home page combines the bio sidebar with the paginated
article cards, and each article page links back to that home page.

## Keys

| Key                          | Type       | Default         | Applies to               | Notes                                                                                                   |
| ---------------------------- | ---------- | --------------- | ------------------------ | ------------------------------------------------------------------------------------------------------- |
| `theme`                      | string     | —               | Build                    | Must resolve to `nhefner-hugo`                                                                          |
| `locale`                     | string     | `en-US`         | All pages                | Sets the `lang` attribute through Hugo's language settings. `languageCode` is deprecated in Hugo 0.158+ |
| `pagination.pagerSize`       | integer    | `10`            | Home and section indexes | Number of cards per page                                                                                |
| `params.colors.primary`      | CSS color  | `#3a9d4a`       | All pages                | Links, focus rings, active pagination, image borders                                                    |
| `params.colors.secondary`    | CSS color  | `#d2691e`       | All pages                | Hover accent and warm counterpoint                                                                      |
| `params.colors.dark`         | CSS color  | `#1f1f1f`       | All pages                | Base background color from which surfaces, borders, and text are derived                                |
| `params.layout.contentWidth` | CSS length | `72ch`          | Article bodies           | Clamped so it never causes horizontal scrolling                                                         |
| `params.font.family`         | string     | `Cascadia Code` | All pages                | Falls back to a monospace stack                                                                         |
| `params.profile.photo`       | image ref  | unset           | Home bio                 | Page resource, `assets/` path, external URL, or static path                                             |
| `params.profile.bio`         | Markdown   | unset           | Home bio                 | Takes precedence over the `content/_index.md` body                                                      |
| `params.profile.linkedin`    | URL        | unset           | Home bio                 | Only `http(s)` URLs are rendered                                                                        |
| `params.profile.github`      | URL        | unset           | Home bio                 | Only `http(s)` URLs are rendered                                                                        |
| `params.social.linkedin`     | URL        | unset           | Home bio                 | Fallback when `profile.linkedin` is unset                                                               |
| `params.social.github`       | URL        | unset           | Home bio                 | Fallback when `profile.github` is unset                                                                 |

## Validation rules

- **Colors** accept hex, `rgb()`/`hsl()`/modern CSS color functions, and CSS named colors. Empty or
  malformed values fall back to the defaults instead of breaking rendering.
- **Content width** accepts a number followed by `ch`, `rem`, `em`, `px`, `vw`, or `%`. Anything else
  falls back to `72ch`. The rendered container uses `min(var(--content-width), 100%)`.
- **Profile links** render only when they start with `http://` or `https://`. Other values are
  omitted, so a placeholder such as `#` never becomes a broken link.
- **Profile fields** are independent. Remove any one and only that element disappears.

## Appearance

The theme is dark-only. `<html>` carries `data-theme="dark"` and `color-scheme: dark`, and all
surface, border, and text tokens are derived from `params.colors.dark`. No appearance toggle or
client-side script is shipped, so there is nothing to store and no flash of the wrong theme.
