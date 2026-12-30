---
name: alert-dialog
title: Alert dialog
type: registry:ui
group: ui
description: "A dialog that asks someone to confirm or cancel before continuing."
use_for: "Confirming what can't be undone: archiving a runbook, removing a teammate, ending a plan. Say exactly what goes away."
never:
  - "Confirming what can be undone: do it and offer undo"
  - "A scrim that closes it: only a choice does"
  - "A vague action label (\"OK\", \"Yes\"): name the action (\"Archive runbook\")"
  - "A shadow or a glow of its own: the thin line and the ground set it apart"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/AlertDialog.tsx
examples:
  - "Delete | Archive a runbook | center"
---
