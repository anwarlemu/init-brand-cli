---
name: field
title: Field
type: registry:ui
group: ui
description: "A form field: label, control, and help or error text."
use_for: "Every labeled control in a form: an email, a runbook name, a note, a pick from a list. One Field per control."
never:
  - "A placeholder in place of the label"
  - "A red field before anything is wrong: errors show once a field is left or the form is sent"
  - "Fields under 16px on phones (the input switches to 16px there)"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Field.tsx
examples:
  - "Fields | Help and errors | center"
---
