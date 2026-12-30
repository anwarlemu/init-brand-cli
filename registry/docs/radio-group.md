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
source: "shadcn's component, drawn in Init's tokens from the Init app and init.inc: square corners with one cut corner, thin blue lines, DM Sans."
files:
  - react/components/ui/RadioGroup.tsx
examples:
  - "Visibility | With hints"
  - "Inline | In a row | center"
---
