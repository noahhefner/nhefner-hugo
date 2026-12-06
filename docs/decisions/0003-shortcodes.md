# 0003: Two focused shortcodes

## Status

Accepted (2026-12-06)

## Context

Technical articles need callouts and figures. A large shortcode collection adds maintenance cost and
inconsistent styling.

## Decision

Ship one `alert` shortcode with GitHub's five types and one `image` shortcode with width, alignment,
caption, and border controls. Keep their markup and class names stable so users can extend them.

## Consequences

- The theme covers the common authoring needs without a plugin ecosystem.
- Shortcode behavior is documented and covered by end-to-end tests.
- New variants should be additive rather than changing existing class names.
