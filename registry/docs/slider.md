---
name: slider
title: Slider
type: registry:ui
group: ui
description: "A slider for picking a value in a range."
use_for: "A rough value where the range matters more than the digit: how long to keep logs, a share, hours per week. Show the value beside it."
never:
  - "Exact values a person would rather type: use Input"
  - "A round, glowing or growing thumb"
  - "Animating the thumb: it follows the hand"
source: "shadcn's component, drawn in Init's tokens from the Init app and init.inc: square corners with one cut corner, thin blue lines, DM Sans."
files:
  - react/components/ui/Slider.tsx
examples:
  - "Filter | As a filter | center"
  - "States | States | center"
---
