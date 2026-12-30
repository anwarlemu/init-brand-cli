---
name: sonner
title: Sonner
type: registry:ui
group: ui
description: "Where toast notifications stack up."
use_for: "Saying something just happened, for a moment: a runbook shared, a message sent, a link copied. Mount one Toaster per app and call toast(title, { description, action }) from anywhere."
never:
  - "Errors that need an answer: keep them where they happened"
  - "What the page already shows"
  - "Notes that leave while someone is reading them: the time holds while the stack is pointed at"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Sonner.tsx
  - lib/sonner.ts
examples:
  - "Project | Share a runbook"
---
