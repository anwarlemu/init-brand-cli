---
name: drawer
title: Drawer
type: registry:ui
group: ui
description: "A panel that slides in from the edge of the screen."
use_for: "A choice or a short list on a phone (a team, a sort, the pages), where a dropdown would be cramped. The scrim, Escape and the close button close it."
never:
  - "A long form: use a page"
  - "A shadow: the scrim and the thin line set it apart"
  - "A cut corner on the edge it slides from"
source: "shadcn's component, drawn in Init's tokens from the Init app and init.inc: square corners with one cut corner, thin blue lines, DM Sans."
files:
  - react/components/ui/Drawer.tsx
examples:
  - "Format | From the bottom | center"
  - "Navigation | From the left | center"
---
