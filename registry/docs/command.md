---
name: command
title: Command
type: registry:ui
group: ui
description: "A search box over a list of actions and pages, like a command palette."
use_for: "Jumping anywhere and running anything from the keyboard: runbooks, people, settings. CommandDialog for the app-wide Cmd+K menu."
never:
  - "Motion on opening or closing: it opens many times a day"
  - "Tab between rows: the field keeps focus and the arrows move"
  - "The blue fill on the highlighted row: it takes the quiet hover fill"
  - "The only way to an action: keep it in the interface too"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Command.tsx
  - react/components/ui/CommandDialog.tsx
examples:
  - "Menu | On the page | center"
  - "Palette | In a window with Cmd+K | center"
---

Rows are data: `groups` of `{ heading, items: [{ id, label, keywords, shortcut, icon, disabled }] }`. In the web
component, a row's icon is page content with `slot="icon-<id>"`.
