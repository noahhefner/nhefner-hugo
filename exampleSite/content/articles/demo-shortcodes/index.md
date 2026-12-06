---
title: "Shortcodes in Practice"
date: 2026-11-02
description: "Alerts, aligned images, captions, and primary-color borders — all in one article."
banner: "banner.png"
draft: false
---

The theme ships two author-facing shortcodes: `alert` for GitHub-style callouts and `image` for
responsive figures with width, alignment, caption, and border controls.

## Alerts

{{< alert type="note" >}}
Notes add useful context without interrupting the flow of an article.
{{< /alert >}}

{{< alert type="tip" >}}
Tips share a shortcut or a better way to do something.
{{< /alert >}}

{{< alert type="important" title="Read this first" >}}
Important callouts highlight information the reader should not miss.
{{< /alert >}}

{{< alert type="warning" >}}
Warnings flag changes that need urgent attention.
{{< /alert >}}

{{< alert type="caution" >}}
Cautions describe negative consequences, such as data loss.
{{< /alert >}}

An unknown type falls back to `note`, so a typo never breaks the page:

{{< alert type="mystery" >}}
This callout still renders because the shortcode resolves unknown types to `note`.
{{< /alert >}}

## Images

The default embed spans the content column:

{{< image src="diagram.png" alt="Request and response flow diagram" caption="Default: full width, centered, with a caption." >}}

A numeric width with left alignment lets text wrap beside the figure:

{{< image src="photo.png" alt="Abstract sunset over mountains" width="360" align="left" caption="Left aligned at 360 pixels." >}}

Floating figures are cleared automatically, so the next paragraph starts below the image. This is
useful for small illustrations that support a nearby paragraph without taking over the page. On
narrow screens the figure stacks and becomes full width to avoid horizontal scrolling.

A right-aligned image can add visual rhythm to a long section:

{{< image src="photo.png" alt="Abstract sunset over mountains" width="360" align="right" border="true" caption="Right aligned with a primary-color border." >}}

Use the border option sparingly; it draws attention to diagrams that need separation from the
surrounding prose. The border color follows `params.colors.primary`, so it updates with the rest of
the theme.

A full-width image with a border and caption works well for screenshots and diagrams:

{{< image src="diagram.png" alt="Request and response flow diagram" width="full" align="center" border="true" caption="Full width, centered, bordered." >}}

The shortcode also accepts images from the site's `assets/` directory and external URLs. Missing
sources render nothing rather than a broken image element.
