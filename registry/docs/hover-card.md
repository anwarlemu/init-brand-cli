---
name: hover-card
title: Hover Card
type: registry:ui
group: ui
description: "A card that appears when hovering over a link."
use_for: "A preview of a teammate or a runbook named in text, with a few numbers. The link must lead to the same thing on its own."
never:
  - "The only way to reach what it shows: the link must work on its own"
  - "Actions someone has to take: use Popover or Dropdown Menu"
  - "A shadow or a glow of its own: the thin line and the ground set it apart"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/HoverCard.tsx
examples:
  - "Client | A teammate in a sentence | center"
---
