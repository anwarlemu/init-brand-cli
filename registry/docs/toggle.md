---
name: toggle
title: Toggle
type: registry:ui
group: ui
description: "A button that stays pressed when on."
use_for: "One option that is on or off in a row of filters or tools: product only, saved only, show comments."
never:
  - "A setting saved at once: use Switch"
  - "A pick of one from several: use Toggle Group or Tabs"
  - "A color for the pressed state"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Toggle.tsx
examples:
  - "Toolbar | Filters | center"
  - "Sizes | Sizes | center"
---
