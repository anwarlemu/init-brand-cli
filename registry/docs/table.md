---
name: table
title: Table
type: registry:ui
group: ui
description: "A table for rows of data."
use_for: "Runs, devices, accounts with a few columns to compare. Numbers right-aligned in tabular figures; a total in the footer; a caption under it."
never:
  - "A table for one record: use Item or a card"
  - "Zebra stripes, colored rows or shadows: the thin line separates"
  - "A scroll box a keyboard can't reach: give a framed table a label"
  - "Heads in capitals: heads are small DM Sans in sentence case"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Table.tsx
examples:
  - "Projects | Boards with a total"
  - "Clients | Framed with actions"
---
