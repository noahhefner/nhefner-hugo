# Shortcodes

The theme provides two shortcodes: `alert` and `image`. Both render stable CSS class names, so you
can extend them from your own stylesheet.

## alert

GitHub-style callout with five types.

```text
{{< alert type="note" >}}
Use a guard clause instead of a nested `if`.
{{< /alert >}}

{{< alert type="warning" title="Breaking change" >}}
This release renames the configuration key.
{{< /alert >}}
```

| Parameter | Required | Default          | Allowed values                                   |
| --------- | -------- | ---------------- | ------------------------------------------------ |
| `type`    | No       | `note`           | `note`, `tip`, `important`, `warning`, `caution` |
| `title`   | No       | Capitalized type | Any text                                         |

- Unknown or missing types fall back to `note` and still render the body.
- An empty body still renders a valid, non-collapsed callout.
- Rendered structure: `div.alert.alert--<type>` with `role="note"` and a visible `.alert__title`.

## image

Responsive image embed with width, alignment, caption, and border controls.

```text
{{< image src="diagram.png" alt="Request flow diagram" >}}

{{< image src="diagram.png" alt="Request flow diagram" width="480" align="left" >}}

{{< image src="photo.webp" alt="Server rack" width="full" align="center" border="true" >}}

{{< image
  src="https://example.com/chart.png"
  alt="External chart"
  width="640"
  align="right"
  border="true"
  caption="Latency by region"
>}}
```

| Parameter | Required    | Default  | Rules                                                  |
| --------- | ----------- | -------- | ------------------------------------------------------ |
| `src`     | Yes         | —        | Page resource → `assets/` → external URL → static path |
| `alt`     | Recommended | `""`     | Passed to the `img` element                            |
| `width`   | No          | `full`   | `full` or an integer number of pixels                  |
| `align`   | No          | `center` | `left`, `right`, `center`                              |
| `border`  | No          | `false`  | `true` draws a border in `--color-primary`             |
| `caption` | No          | —        | Rendered as a `figcaption`                             |

- Local raster images are processed by Hugo and emit `srcset` and explicit `width`/`height`.
- SVGs, external URLs, and static files render as plain images with `max-width: 100%`.
- Numeric widths larger than the content column are clamped by CSS.
- `left` and `right` figures stack below 640px to avoid horizontal scrolling.
- A missing or unresolvable `src` renders nothing.
- Rendered structure: `figure.image.image--<align>`, plus `image--bordered` and `image--full`.
