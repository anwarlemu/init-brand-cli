---
name: date-picker
title: Date picker
type: registry:ui
group: ui
description: "A date field that opens a calendar."
use_for: "A single date in a form: when a runbook starts, when a review is due. The field reads the day in words."
never:
  - "A shadow or a glow of its own: the thin line and the ground set it apart"
  - "Typing a date into the button: it is picked from the calendar"
  - "A red edge for anything but an error"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/DatePicker.tsx
examples:
  - "Field | In a form"
  - "Picked | A picked day, later days blocked"
---

The web component is form-associated: give it a `name` and the form sends the day as an ISO date (2026-11-03).
