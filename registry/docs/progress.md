---
name: progress
title: Progress
type: registry:ui
group: ui
description: "A progress bar."
use_for: "An import, a scan or a run that can be counted, with the number in text beside it; a long job with no known end."
never:
  - "Percentages with no label or number beside the bar"
  - "A striped or glowing bar"
  - "Work that ends in under a second: show nothing"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Progress.tsx
examples:
  - "Import | Counted and open-ended | center"
---
