---
name: button-group
title: Button group
type: registry:ui
group: ui
description: "Related buttons joined into one block."
use_for: "Paging, a pair of views, share with its options, an email field with its Invite button."
never:
  - "Unrelated actions in one group"
  - "Two primary buttons in one group"
  - "A cut corner on every button: only the group has one"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/ButtonGroup.tsx
examples:
  - "Toolbar | Toolbar | center"
  - "Field | A field and a stack | center"
---
