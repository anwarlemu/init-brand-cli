---
name: selection-bar
title: Selection bar
type: registry:ui
group: product
description: "The bar that floats over the bottom of a list while rows are selected."
use_for: "Acting on several rows at once: change, assign, clear. Place it last in a relative box around the list."
never:
  - "A bar that pushes the list down: rows stay where they are"
  - "More than four buttons"
source: "The Init app: the bar over the ticket list (44px high, raised glass, 12px from the bottom)."
files:
  - react/components/product/SelectionBar.tsx
examples:
  - "Tickets | Two rows selected | bleed"
---
