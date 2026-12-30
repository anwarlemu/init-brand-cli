---
name: resizable
title: Resizable
type: registry:ui
group: ui
description: "Two panes with a draggable divider."
use_for: "A list beside the thing that is open (runbooks and a run), or a log over notes, where people want to choose how much room each gets."
never:
  - "A thick or colored divider: the line is the handle"
  - "Panes that can close to nothing: set a minimum"
  - "Easing on the drag: the split follows the hand"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Resizable.tsx
examples:
  - "Panes | Side by side, with a grip | center"
  - "Vertical | One over the other | center"
---
