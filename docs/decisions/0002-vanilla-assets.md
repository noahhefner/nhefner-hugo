# 0002: Vanilla CSS through Hugo Pipes

## Status

Accepted (2026-12-06)

## Context

The theme should stay approachable and avoid a Node build step for consumers.

## Decision

Write plain CSS split by concern. Concatenate, minify, and fingerprint it with Hugo Pipes. Ship no
JavaScript.

## Consequences

- Consumers need only Hugo; Node is optional and used for linting and tests.
- A page loads one stylesheet and no scripts.
- Contributors must keep files small and use `@layer` to control precedence.
