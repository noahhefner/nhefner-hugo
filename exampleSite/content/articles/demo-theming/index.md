---
title: "Theming with Three Colors"
date: 2026-09-28
description: "How primary, secondary, and dark colors drive the interface."
banner: "banner.png"
draft: false
---

The theme exposes three color settings. Everything else — surfaces, borders, muted text, focus
rings — is derived from them, so a small palette stays coherent across the interface.

## The three knobs

{{< alert type="note" title="Configuration lives in hugo.toml" >}}
Set `params.colors.primary`, `params.colors.secondary`, and `params.colors.dark`. Invalid values fall
back to the theme defaults instead of producing unreadable text.
{{< /alert >}}

- **Primary** is the accent used for links, active pagination, focus rings, and image borders.
- **Secondary** is the hover accent and the warm counterpoint in callouts.
- **Dark** is the base background color that surfaces, borders, and text are derived from.

## Content width

`params.layout.contentWidth` controls the article measure. The value is clamped with
`min(var(--content-width), 100%)`, so a large value never causes horizontal scrolling.

{{< image src="photo.png" alt="Abstract sunset over mountains" width="420" align="right" border="true" caption="Borders follow the primary color." >}}

## One appearance

The theme is dark-only. The configured dark color anchors the background while surface, border, and
text tokens are mixed from it, so the palette stays consistent without an appearance switch.

## Reduced motion

Animations and smooth scrolling are disabled when the reader asks for reduced motion.
