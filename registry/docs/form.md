---
name: form
title: Form
type: registry:ui
group: ui
description: "Form layout with fields, an error message and actions."
use_for: "Any form with more than one field: a message, inviting a teammate, account settings. useForm holds the values, the rules and the send."
never:
  - "Errors while the first value is still being typed"
  - "The browser's own error bubbles"
  - "A red line at rest"
  - "Two primary buttons: one, the rest secondary or ghost"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Form.tsx
  - react/hooks/useForm.ts
examples:
  - "Enquiry | Send a message | center"
---
