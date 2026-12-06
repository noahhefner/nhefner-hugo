# Running the Demo

The repository includes a complete demo site in `exampleSite/`. It exercises every theme feature:
articles with banners and descriptions, pagination, the About page at the root, alerts, images, and
the dark-only appearance.

## Prerequisites

- Hugo **0.128.0** or newer. Check with `hugo version`.
- No Go installation is required.
- Node.js is only needed for the automated checks, not for the demo itself.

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

| Page             | URL                          | Expected                                               |
| ---------------- | ---------------------------- | ------------------------------------------------------ |
| About (root)     | `/`                          | Profile photo, bio, LinkedIn, and GitHub links         |
| Articles, page 1 | `/articles/`                 | Three cards with banner, description, and date         |
| Articles, page 2 | `/articles/page/2/`          | Remaining cards; pagination controls show page 1 and 2 |
| Article          | `/articles/getting-started/` | Banner, title, description, date, and prose            |
| Shortcodes       | `/articles/demo-shortcodes/` | Five alert types and four image variants               |
| Minimal article  | `/articles/minimal-note/`    | No banner, description, or date; layout stays clean    |

## Notes

- The demo sets `themesDir = "../.."` so Hugo resolves this checkout as the `nhefner-hugo` theme.
- `[pagination] pagerSize = 3` keeps the demo short enough to show pagination with six articles.
- Taxonomies are disabled in the demo because the theme does not ship taxonomy layouts.
