---
name: input
title: Input
type: registry:ui
group: ui
description: "A text field."
use_for: "Free text in forms and filters: an email, a company, a runbook name. Label every field (a visible label, or aria-label)."
never:
  - "A placeholder as the only label"
  - "A glowing focus ring: focus is a solid 2px blue outline"
  - "A gray field: fields take the field fill and a thin line"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Input.tsx
examples:
  - "Field | With a label | center"
  - "Sizes | Sizes | center"
  - "Invalid | Invalid | center"
---
