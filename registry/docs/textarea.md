---
name: textarea
title: Textarea
type: registry:ui
group: ui
description: "A multi-line text field."
use_for: "Text longer than a line: a runbook brief, a note on a run, feedback. Label it, and say under it what the text is for."
never:
  - "A one-line answer: use Input"
  - "A red line before anything is wrong"
  - "Under 16px on phones (it switches to 16px there)"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Textarea.tsx
examples:
  - "Brief | With a label | center"
  - "Invalid | Invalid | center"
---
