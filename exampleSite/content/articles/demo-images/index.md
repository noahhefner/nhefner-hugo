---
title: "Placing Images in Prose"
date: 2026-10-09
description: "Width, alignment, captions, and borders for the image shortcode."
banner: "banner.png"
draft: false
---

The `image` shortcode covers the common ways a technical article needs to place a figure. Every
example below uses the same two source images.

## Full width, centered

{{< image src="diagram.png" alt="Request and response flow diagram" caption="The default is full width, centered, with an optional caption." >}}

## Left aligned

{{< image src="photo.png" alt="Abstract sunset over mountains" width="320" align="left" caption="A small left-aligned figure." >}}

Text wraps beside left-aligned figures. The article clears the float automatically, so following
headings and paragraphs start below the figure even when the surrounding text is short. On narrow
screens the image stacks and spans the full content width.

## Right aligned with a border

{{< image src="photo.png" alt="Abstract sunset over mountains" width="320" align="right" border="true" caption="Right aligned, with a primary-color border." >}}

The border uses `params.colors.primary`, so it stays consistent with links, focus rings, and other
accents. Use it when a diagram needs a visual edge against the page background.

The float is cleared before the next section begins.

## Full width with a border

{{< image src="diagram.png" alt="Request and response flow diagram" width="full" align="center" border="true" caption="Full width, centered, bordered." >}}

## Sources

The shortcode resolves local page resources first, then files under `assets/`, then external URLs,
then static paths. A missing source renders nothing instead of a broken image.

## Missing sources

A missing source renders nothing, not a broken image icon:

{{< image src="does-not-exist.png" alt="This image should not appear" >}}
