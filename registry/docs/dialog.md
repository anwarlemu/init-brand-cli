---
name: dialog
title: Dialog
type: registry:ui
group: ui
description: "A modal window with a title, content and actions."
use_for: "A short task that needs the whole attention for a moment: naming a new runbook, inviting a teammate, a setting with a few fields. Escape, the close button and the scrim close it."
never:
  - "A long flow or a whole page in a window"
  - "Two primary buttons in the foot"
  - "A shadow or a glow of its own: the thin line and the ground set it apart"
  - "Opening one with the page"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Dialog.tsx
examples:
  - "NewProject | A short form | center"
  - "Partnership | Buttons at the foot | center"
---
