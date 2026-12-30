---
name: combobox
title: Combobox
type: registry:ui
group: ui
description: "A dropdown with a search box for picking one option."
use_for: "One choice from a list long enough to filter: a team, a person, a runbook. With the filter off it is a plain listbox for a handful of options."
never:
  - "Many picks at once: it holds one value"
  - "Writing your own arrow, Escape or outside-press handling"
  - "A shadow or a glow of its own: the thin line and the ground set it apart"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Combobox.tsx
examples:
  - "Category | With a filter | center"
  - "Format | A plain listbox | center"
---

The value is `value` with `onValueChange` (React) or the `value` property with `change` (web component). `pinned`
options stay above a hairline and are never filtered ("All formats").
