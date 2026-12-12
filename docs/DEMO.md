# Running the Demo

The repository includes a complete demo site in `exampleSite/`. It exercises every theme feature:
a combined home page with the author bio and article cards, pagination, articles with banners and
descriptions, alert and image shortcodes, and the dark-only appearance.

## Prerequisites

- Hugo **0.128.0** or newer. Check with `hugo version`.
- No Go installation is required.
- Node.js 24+ is only needed for the automated checks, not for the demo itself.

## Start the demo

From the repository root:

```sh
hugo server --source exampleSite
```

Or, after `npm install`:

```sh
npm run serve
```

Hugo prints the local address. Open:

<http://localhost:1313/>

The server watches files and rebuilds automatically. Stop it with `Ctrl+C`.

## Build once

```sh
hugo --source exampleSite --gc --cleanDestinationDir --minify --panicOnWarning
```

The generated site is written to `exampleSite/public/`.

## What to check

| Page            | URL                          | Expected                                                |
| --------------- | ---------------------------- | ------------------------------------------------------- |
| Home, page 1    | `/`                          | Bio at left; three cards with banner, description, date |
| Home, page 2    | `/page/2/`                   | Remaining cards; pagination controls show pages 1 and 2 |
| Section index   | `/articles/`                 | Same combined layout as the home page                   |
| Article         | `/articles/getting-started/` | Banner, title, description, date, prose, back link      |
| Shortcodes      | `/articles/demo-shortcodes/` | Five alert types and four image variants                |
| Minimal article | `/articles/minimal-note/`    | No banner, description, or date; layout stays clean     |

## Notes

- The demo sets `themesDir = "../.."` so Hugo resolves this checkout as the `nhefner-hugo` theme.
- `[pagination] pagerSize = 3` keeps the demo short enough to show pagination with six articles.
- Taxonomies are disabled in the demo because the theme does not ship taxonomy layouts.
