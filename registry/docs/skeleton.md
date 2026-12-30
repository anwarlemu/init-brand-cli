---
name: skeleton
title: Skeleton
type: registry:ui
group: ui
description: "Placeholder shapes shown while content loads."
use_for: "Holding the place of a runbook card, a row or a chart while it loads, sized to the part it stands for so nothing moves when it lands."
never:
  - "A shimmer or a gradient sweep"
  - "A layout that jumps when the content lands: size each block to its part"
  - "A skeleton for something that loads in under 300ms"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Skeleton.tsx
  - lib/image.ts
examples:
  - "Work | A work card | center"
---
When the picture it holds the place of arrives, pass it as `src` (with `alt`, `fit` and `position`): the block shows it, still,
in the same shape and corner. Without `src` the block carries `data-ds-placeholder`, so a page can be checked for
pictures still to fill.
