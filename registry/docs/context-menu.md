---
name: context-menu
title: Context menu
type: registry:ui
group: ui
description: "A menu that opens on right-click."
use_for: "Shortcuts for a row in a dense list (open, copy a link, move, remove), alongside a visible way to do the same."
never:
  - "The only way to an action: right-clicks are hidden; keep a dropdown menu or a button in the row"
  - "Destructive actions that don't confirm: confirm with an alert dialog"
  - "A shadow or a glow of its own: the thin line and the ground set it apart"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/ContextMenu.tsx
examples:
  - "Project | A runbook's runs"
---

Put `data-context="<id>"` on each row; `onOpen` (React) or the `open` event (web component) gets the id of the row
that was clicked, so one menu serves the list. `PopoverPanel` is the floating panel every overlay here draws (the
context menu, the combobox, the date picker): portalled, placed beside its anchor or the pointer, flipped to the side
with room.
