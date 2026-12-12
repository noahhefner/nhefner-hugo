# nhefner-hugo

A dark-first Hugo theme for technical writing. It ships a combined home page with an author bio and
a paginated article index, a readable article layout with a back link, GitHub-style alert shortcodes,
and a responsive image shortcode. The CSS is vanilla and there is no JavaScript or build step beyond
Hugo Pipes.

![The theme's home page with the author bio and article cards](docs/screenshot.png)

## Requirements

- Hugo **0.128.0** or newer (developed and tested against 0.171.0)
- Node.js 24+ only if you want to run the lint and Playwright checks (run `nvm use` to match the
  provided `.nvmrc`)

## Install

Add the theme to your site's `themes/` directory, or point Hugo at a checkout with `themesDir`.

```toml
# hugo.toml
theme = "nhefner-hugo"
```

Set the minimum configuration:

```toml
baseURL = "https://example.com/"
title = "My Tech Blog"

[pagination]
  pagerSize = 10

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
```

The home page places the profile bio on the left and the paginated article cards on the right. Put
the bio in `params.profile.bio` or in the body of `content/_index.md`; `profile.bio` takes precedence
when both are set. The header contains only the site title, so the home page is the single entry
point for browsing.

Articles are Markdown pages in `content/articles/`. Page bundles are recommended:

```text
content/articles/my-article/
├── index.md
└── banner.png
```

```yaml
---
title: "My Article"
date: 2026-11-18
description: "A one-sentence summary for the index card."
banner: "banner.png"
---
```

## Documentation

- [Run the demo](docs/DEMO.md)
- [Configuration reference](docs/CONFIGURATION.md)
- [Shortcode reference](docs/SHORTCODES.md)
- [Architecture decisions](docs/decisions/)

## Demo

```sh
hugo server --source exampleSite
```

Open <http://localhost:1313/>. See [docs/DEMO.md](docs/DEMO.md) for details and expected results.

![Animated demo of browsing the home page and an article](docs/demo.gif)

## Development checks

```sh
npm install
npm run build        # hugo --source exampleSite --gc --cleanDestinationDir --minify --panicOnWarning
npm run lint         # stylelint + eslint
npm run format:check # prettier
npm run test:e2e     # Playwright against the demo site
```

## License

Theme code is MIT licensed. Cascadia Code is distributed under the SIL Open Font License 1.1; see
`static/fonts/cascadia-code/LICENSE`.
