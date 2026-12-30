---
name: item
title: Item
type: registry:ui
group: ui
description: "A list row with media, a title, a description and actions."
use_for: "A runbook, a teammate, a setting or a notification as one row; a list of them in a card. With href the whole row is a link."
never:
  - "Buttons inside a row that is a link"
  - "A chevron or arrow that moves on hover"
  - "A row of rows for many columns: use Table"
  - "A shadow or a glow of its own: the thin line and the ground set it apart"
source: "shadcn's component, drawn in Init's tokens from the Init app and init.inc: square corners with one cut corner, thin blue lines, DM Sans."
files:
  - react/components/ui/Item.tsx
  - react/components/ui/ItemGroup.tsx
examples:
  - "Variants | Variants | center"
  - "Projects | Rows in a card | center"
---
