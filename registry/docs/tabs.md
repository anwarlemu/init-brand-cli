---
name: tabs
title: Tabs
type: registry:ui
group: ui
description: "Tabs for switching between views."
use_for: "Two to six views of the same thing: kinds of ticket, a runbook's sections. Arrow keys move between tabs; the panel follows."
never:
  - "Actions: use Button"
  - "More than six views: use a Select or a menu"
  - "Bold on the current tab: the fill or the blue line marks it"
  - "A sliding or bouncing indicator"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Tabs.tsx
examples:
  - "Segmented | Segmented control | center"
  - "Line | Line tabs | center"
---
