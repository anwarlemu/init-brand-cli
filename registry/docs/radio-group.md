---
name: radio-group
title: Radio Group
type: registry:ui
group: ui
description: "A set of options where only one can be picked."
use_for: "A pick of one from two to five choices that each need a word of explanation: who can see a runbook, when Init asks first."
never:
  - "More than five options: use Select"
  - "Views of one thing: use Tabs"
  - "A second color for the picked mark: it takes the blue fill"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/RadioGroup.tsx
examples:
  - "Visibility | With hints"
  - "Inline | In a row | center"
---
