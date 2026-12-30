---
name: dropdown-menu
title: Dropdown menu
type: registry:ui
group: ui
description: "A button that opens a list of actions or options."
use_for: "A runbook's actions, a sort order, account actions: a handful of choices that don't need to stay on screen. Radio rows for one choice from a few."
never:
  - "Writing your own outside-click or arrow handling"
  - "A shadow or a glow of its own: the thin line and the ground set it apart"
  - "A color for a row or its marker"
  - "Two or three views of one thing (use tabs)"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/DropdownMenu.tsx
  - react/components/ui/MenuItem.tsx
  - react/components/ui/MenuLabel.tsx
  - react/components/ui/MenuSeparator.tsx
examples:
  - "Actions | A work's actions | center"
  - "Sort | Radio rows | center"
---

`MenuItem`, `MenuLabel` and `MenuSeparator` are the rows of every menu here (the context menu uses them too); they are
also exported under shadcn's names (`DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuSeparator`).
