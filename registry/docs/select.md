---
name: select
title: Select
type: registry:ui
group: ui
description: "A dropdown for picking one option."
use_for: "Picking one of a few known values in a form or a filter: a team, an order, a stage. Label it as any field."
never:
  - "A list that needs a filter: use Combobox"
  - "Options that do something at once: use Dropdown Menu"
  - "A glowing focus ring: focus is a solid 2px blue outline"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Select.tsx
examples:
  - "Filters | Two filters"
---
