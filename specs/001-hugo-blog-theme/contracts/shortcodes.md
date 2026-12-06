# Contract: Shortcodes

Two author-facing shortcodes: `alert` and `image`. Both are invoked with Hugo shortcode syntax and
render stable CSS class names so users may extend styling.

## `alert`

GitHub-style callout supporting the five standard GitHub alert types.

### Syntax

```text
{{< alert type="note" >}}
Use a guard clause instead of a nested `if`.
{{< /alert >}}

{{< alert type="warning" title="Breaking change" >}}
This release renames the configuration key.
{{< /alert >}}
```

### Parameters

| Parameter | Type | Required | Default | Allowed values |
|-----------|------|----------|---------|----------------|
| `type` | string | Yes | `note` (when invalid) | `note`, `tip`, `important`, `warning`, `caution` |
| `title` | string | No | Type label | Any text |

### Rendering contract

- Root: `div.alert.alert--<type>` with `role="note"`.
- Visible label: the `title` when provided, otherwise the capitalized type.
- Body: inner Markdown rendered as HTML.
- Each type MUST be visually distinct and legible in both dark and light appearances.
- Unknown/missing `type` MUST fall back to `note` and still render the body.
- Empty body MUST render a valid, non-collapsed alert.

### Type reference

| Type | GitHub meaning |
|------|----------------|
| `note` | Useful information |
| `tip` | Helpful advice |
| `important` | Key information |
| `warning` | Urgent attention |
| `caution` | Negative consequences |

## `image`

Responsive image embed with width, alignment, and primary-color border controls.

### Syntax

```text
{{< image src="diagram.png" alt="Request flow diagram" >}}
{{< image src="diagram.png" alt="Request flow diagram" width="480" align="left" >}}
{{< image src="photo.webp" alt="Server rack" width="full" align="center" border="true" >}}
{{< image src="https://example.com/chart.png" alt="External chart" width="640" align="right" border="true" caption="Latency by region" >}}
```

### Parameters

| Parameter | Type | Required | Default | Rules |
|-----------|------|----------|---------|-------|
| `src` | string | Yes | — | Page resource → `assets/` → external URL → static path; missing renders nothing |
| `alt` | string | Recommended | `""` | Passed to `img`; empty allowed for decorative images |
| `width` | `full` \| integer | No | `full` | Integer = pixels; clamped to content width |
| `align` | string | No | `center` | `left`, `right`, `center` |
| `border` | boolean | No | `false` | `true` draws a border in `--color-primary` |
| `caption` | string | No | — | Rendered as `figcaption` |

### Rendering contract

- Root: `figure.image.image--<align>` plus `image--bordered` when `border="true"`.
- Local raster images are processed by Hugo image processing and emit `srcset` plus explicit
  `width`/`height` to prevent layout shift (FR-023, performance goals).
- External and non-processable images render a plain `img` with `max-width: 100%`.
- A numeric `width` larger than the content column MUST be clamped by CSS, never overflow.
- `align="left"`/`"right"` MUST stack (full width) below the mobile breakpoint to avoid horizontal
  scrolling.
- Missing `src` MUST render nothing (no broken image element).
