---
name: button
title: Button
type: registry:ui
group: ui
description: "Buttons in five styles (primary, secondary, ghost, danger, inverse) and five sizes, with one cut corner on the site and round corners in the product."
use_for: "Any action: get early access, approve a run, invite a teammate. One blue button per view or asset; the rest secondary or ghost. 48px tall on the site and 32px in the product by default."
never:
  - "Two primary buttons in one view"
  - "A corner of its own: the surface sets it"
  - "A gradient or a glow on a button, or a shadow the surface does not give it"
  - "An icon that moves on hover, or a size change on hover"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Button.tsx
examples:
  - "Variants | Variants | center"
  - "Sizes | Sizes | center"
  - "States | States and links | center"
---
