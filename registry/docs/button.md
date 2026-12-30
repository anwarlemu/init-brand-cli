---
name: button
title: Button
type: registry:ui
group: ui
description: "Buttons in five styles (primary, secondary, ghost, danger, inverse) and five sizes, with one cut corner."
use_for: "Any action: get early access, approve a run, invite a teammate. One blue button per view or asset; the rest secondary or ghost. 48px tall on the site and 32px in the product by default."
never:
  - "Two primary buttons in one view"
  - "Rounded or pill buttons"
  - "A gradient, a glow or a shadow on a button"
  - "An icon that moves on hover, or a size change on hover"
source: "shadcn's component, drawn in Init's tokens from the Init app and init.inc: square corners with one cut corner, thin blue lines, DM Sans."
files:
  - react/components/ui/Button.tsx
examples:
  - "Variants | Variants | center"
  - "Sizes | Sizes | center"
  - "States | States and links | center"
---
