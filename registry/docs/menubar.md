---
name: menubar
title: Menubar
type: registry:ui
group: ui
description: "A row of menus, like an app menu bar."
use_for: "A tool's commands grouped under a few words, as in an editor: a runbook's actions, its view, its sharing. Three to five menus."
never:
  - "Site or app navigation: use the app rail, the sidebar or the navigation menu"
  - "One menu alone: use Dropdown Menu"
  - "The blue fill on the open trigger: it takes the quiet hover fill"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Menubar.tsx
  - react/components/ui/MenubarMenu.tsx
  - react/components/ui/MenubarItem.tsx
  - react/components/ui/MenubarLabel.tsx
  - react/components/ui/MenubarSeparator.tsx
examples:
  - "Project | A runbook's tools"
---
