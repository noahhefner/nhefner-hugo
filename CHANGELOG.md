# Changelog

All notable changes to this theme are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses semantic versioning.

## [Unreleased]

### Changed

- The home page now combines the author bio on the left with the paginated article cards on the
  right. The separate About layout and `/about/` route are gone.
- The header no longer renders About and Articles navigation links; only the site title remains.
- Article pages now include a back link to the article index.
- The theme is dark-only. The light appearance, toggle, and appearance scripts were removed.
- The site footer was removed.
- The default palette is now forest green (`#3a9d4a`), burnt orange (`#d2691e`), and neutral
  dark gray (`#1f1f1f`). Derived surface, border, and text tokens are now monochrome.

### Fixed

- Article and index banners are anchored to the top so their upper edge is no longer cropped.

## [1.0.0] - 2026-12-06

### Added

- Dark-first appearance with a persistent, pre-paint light/dark toggle.
- Configurable primary, secondary, and dark colors plus a configurable font family.
- Self-hosted Cascadia Code WOFF2 files with the SIL OFL 1.1 license.
- Article layout with banner, description, date, and readable prose styles.
- Paginated article index with cards, banners, descriptions, and dates.
- About page with profile photo, bio, LinkedIn, and GitHub links.
- GitHub-style `alert` shortcode with five types and custom titles.
- Responsive `image` shortcode with width, alignment, caption, and border options.
- Configurable article content width.
- Demo site with six articles, documentation, and end-to-end tests.
