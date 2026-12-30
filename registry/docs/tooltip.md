---
name: tooltip
title: Tooltip
type: registry:ui
group: ui
description: "A short label that appears on hover, for icon buttons."
use_for: "Naming icon buttons in a row of tools: share, copy link, download. The button still carries its aria-label."
never:
  - "Anything someone needs to read or act on: put it on the page"
  - "A tooltip on a button that already shows its label"
  - "Showing on touch: a tap presses the button"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Tooltip.tsx
examples:
  - "Tools | Icon buttons in a row | center"
---
