---
name: sidebar
title: Sidebar
type: registry:ui
group: ui
description: "App navigation down the side of the screen."
use_for: "A second navigation with words, beside or in place of the app rail: runbooks, tickets, people and settings."
never:
  - "A second level of rows: a page's own sections go in Tabs"
  - "Two current pages: one row takes the fill"
  - "Animating the fold: it is pressed many times a day"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Sidebar.tsx
  - react/components/ui/SidebarLabel.tsx
  - react/components/ui/SidebarLink.tsx
examples:
  - "App | The app's rail"
---
