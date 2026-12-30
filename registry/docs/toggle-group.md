---
name: toggle-group
title: Toggle Group
type: registry:ui
group: ui
description: "A set of buttons where one or more stay pressed."
use_for: "Options that are on or off together in a filter row: which teams to show, a grid size. `multiple` for several at once."
never:
  - "Views of one thing: use Tabs"
  - "Actions: use Button"
  - "A shadow or a glow of its own: the thin line and the ground set it apart"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/ToggleGroup.tsx
examples:
  - "Teams | Several or one | center"
---
