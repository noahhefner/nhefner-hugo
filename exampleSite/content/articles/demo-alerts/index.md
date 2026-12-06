---
title: "Writing Clear Alerts"
date: 2026-10-21
description: "When to use each GitHub-style alert type, with copy-ready examples."
banner: "banner.png"
draft: false
---

Alerts work best when each type keeps its meaning. The theme follows GitHub's five alert types so
readers already know how to interpret them.

## Note

{{< alert type="note" >}}
Notes add context or a reminder. Use them when the reader can safely skip the callout.
{{< /alert >}}

## Tip

{{< alert type="tip" >}}
Tips share a shortcut, a better default, or an easier way to verify a result.
{{< /alert >}}

## Important

{{< alert type="important" >}}
Important callouts contain information the reader needs to complete the task correctly.
{{< /alert >}}

## Warning

{{< alert type="warning" >}}
Warnings flag urgent problems, such as an irreversible migration step.
{{< /alert >}}

## Caution

{{< alert type="caution" >}}
Cautions describe negative consequences. Reserve them for the cases that deserve attention.
{{< /alert >}}

## Custom titles

Set `title` when the default label is too generic:

{{< alert type="warning" title="Breaking change in 2.0" >}}
The `colors.dark` key moved under `params.colors`. Update your configuration before upgrading.
{{< /alert >}}

## Empty alerts

An alert with no body still renders a valid box:

{{< alert type="tip" >}}{{< /alert >}}
