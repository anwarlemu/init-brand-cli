---
name: calendar
title: Calendar
type: registry:ui
group: ui
description: "A month view for picking a date or a range."
use_for: "Picking when a runbook starts or a review is due, on a page with room for the month. In a field, use the date picker."
never:
  - "A second color for the picked day: it takes the blue fill"
  - "Animating the change of month: it is pressed many times in a row"
  - "A calendar where a typed date would do (a birthday)"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Calendar.tsx
examples:
  - "Single | A launch day | center"
  - "Window | Bounds, Monday start and blocked days | center"
---
