# Contract: Article Front Matter

Every article is a Markdown page in the Articles section. Page bundles
(`content/articles/<slug>/index.md`) are recommended so banner and inline images can be co-located.

## Example

```yaml
---
title: "Writing Accessible Dark Mode"
date: 2026-11-18
description: "A practical checklist for building a theme that works in both appearances."
banner: "banner.webp"
draft: false
---
```

```yaml
---
title: "When to Split a Function"
date: 2026-10-02
description: ""
banner: ""
draft: false
---
```

## Fields

| Field | Type | Required | Default | Rules |
|-------|------|----------|---------|-------|
| `title` | string | Yes | — | Non-empty; shown on card and article page |
| `date` | date | No | — | ISO-8601 (`YYYY-MM-DD`); hidden when absent |
| `description` | string | No | — | Rendered as card summary and article intro; block omitted when empty |
| `banner` | image ref | No | — | Page resource (e.g. `banner.webp`), `assets/` path, or static path; fallback when broken |
| `draft` | boolean | No | `false` | Drafts excluded from the index and production build |
| body | Markdown | No | — | Supports `alert` and `image` shortcodes |

## Guarantees

- An article with all of `banner`, `description`, and `date` renders all three on both the article
  page and the index (FR-010, FR-011, SC-003).
- Missing `banner`, `description`, or `date` MUST omit the corresponding element without leaving an
  empty container or broken layout (FR-015).
- A broken banner reference MUST NOT produce a broken image icon; alt/fallback is used.
- `description` MUST be plain text or inline Markdown; block-level Markdown is not rendered in the
  card summary.
