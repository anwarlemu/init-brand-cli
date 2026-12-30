---
name: breadcrumb
title: Breadcrumb
type: registry:ui
group: ui
description: "Shows where the current page sits, with links back to the pages above it."
use_for: "A run inside a runbook, a setting inside a section: two or more levels deep."
never:
  - "A breadcrumb on a page one level deep"
  - "Colors for the links"
  - "Icons that move on hover"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Breadcrumb.tsx
examples:
  - "Project | A run in a runbook | center"
---
