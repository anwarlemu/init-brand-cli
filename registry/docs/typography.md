---
name: typography
title: Typography
type: registry:ui
group: ui
description: "The text styles: headings, body, labels and code."
use_for: "Any text: page and card titles, a lead under a hero, body copy, captions, the label over a field or a list, inline code. Pick the step by role, not by look."
never:
  - "A size, weight or line height outside the scale: every step comes from tokens.css"
  - "Weights above 500: Init sets regular and medium only"
  - "Capitals: Init writes in sentence case"
  - "DM Mono for running copy: it is for code, commands and IDs"
  - "Gradients or glows on text"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Text.tsx
examples:
  - "Scale | The scale"
  - "Article | An article"
---
