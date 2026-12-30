---
name: popover
title: Popover
type: registry:ui
group: ui
description: "A small panel that opens from a button."
use_for: "A short form or a few settings beside the button that opens them: share a runbook, a filter with two fields. Focus moves into it; Escape closes it and returns focus."
never:
  - "A list of actions: use Dropdown Menu"
  - "Content someone must read to go on: put it on the page"
  - "A shadow or a glow of its own: the thin line and the ground set it apart"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Popover.tsx
  - react/components/ui/PopoverPanel.tsx
  - react/hooks/usePopover.ts
  - lib/placement.ts
examples:
  - "Project | Share a runbook | center"
---
