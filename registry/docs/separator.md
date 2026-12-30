---
name: separator
title: Separator
type: registry:ui
group: ui
description: "A dividing line, horizontal or vertical."
use_for: "Splitting a card's head from its body, or links in a row. Decorative by default; mark it semantic when it splits content a screen reader should hear as split."
never:
  - "A rule where spacing already separates"
  - "A thick, colored or glowing line: lines are 1px"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Separator.tsx
examples:
  - "Profile | Across and down | center"
---
