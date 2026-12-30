---
name: switch
title: Switch
type: registry:ui
group: ui
description: "An on/off switch."
use_for: "A setting that takes effect at once: a digest, an alert, asking before each change. The row beside it says what it turns."
never:
  - "On and Off written beside it"
  - "A switch with no line saying what it does"
  - "A second color for the on state: it takes the blue fill"
  - "A choice that waits for a Save button: use a checkbox"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Switch.tsx
examples:
  - "Settings | In settings | center"
---
