# 0001: Appearance via CSS custom properties

## Status

Accepted (2026-12-06)

## Context

The theme has a dark appearance, configurable colors, and no appearance switch. It still needs a
consistent set of surface, border, text, and accent tokens that a consuming site can theme without a
preprocessor.

## Decision

Set `data-theme="dark"` on `<html>` for clarity and define appearance tokens as CSS custom
properties in `tokens.css`. Derive surfaces, borders, muted text, links, and focus rings from the
configured primary, secondary, and dark colors. Ship no appearance toggle and no appearance script.

## Consequences

- The site has a single appearance, so there is no flash of the wrong theme on load.
- Configuration can be emitted as custom properties on `:root` without a preprocessor.
- Invalid color values must be validated at build time so they cannot make text unreadable.
- Adding a second appearance later would mean introducing its token overrides and an explicit
  switch, rather than enabling dormant light-mode CSS.
