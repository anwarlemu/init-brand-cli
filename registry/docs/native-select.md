---
name: native-select
title: Native Select
type: registry:ui
group: ui
description: "The browser's own dropdown, styled to match the fields."
use_for: "A pick of one from a short, plain list in a form or a filter row, where the phone's own picker helps. Everywhere else use Select."
never:
  - "A list that needs search or custom rows: use Select"
  - "Options that do something at once: use Dropdown Menu"
  - "A gray field: fields take the field fill and a thin line"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/NativeSelect.tsx
examples:
  - "Filters | Filters"
  - "Sizes | Sizes | center"
---
