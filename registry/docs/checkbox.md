---
name: checkbox
title: Checkbox
type: registry:ui
group: ui
description: "A checkbox with a label and an optional hint."
use_for: "Filters a person combines, consent in a form, picking rows. A setting that takes effect at once is a switch."
never:
  - "A second color for the checked box: it takes the blue fill"
  - "A checkbox that acts at once without a form or an apply step"
  - "Faded labels for disabled: they go to the faint text color"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Checkbox.tsx
examples:
  - "States | States | center"
  - "Group | A filter group | center"
---
