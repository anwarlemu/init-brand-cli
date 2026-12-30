---
name: sheet
title: Sheet
type: registry:ui
group: ui
description: "A side panel that opens over the page."
use_for: "Details, filters or settings beside what someone is doing: a list's filters, a person's details. Right is the default; left, top and bottom when the layout asks for it."
never:
  - "A short question or a confirmation: use Dialog or Alert Dialog"
  - "A shadow or a glow of its own: the thin line and the ground set it apart"
  - "Two sheets open at once"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Sheet.tsx
examples:
  - "Filters | Filters at the right edge"
  - "Sides | The four sides"
---
