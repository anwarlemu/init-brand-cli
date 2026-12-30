---
name: empty
title: Empty
type: registry:ui
group: ui
description: "What to show when a list has nothing in it yet."
use_for: "A new runbook, a search with no results, a list before the first item."
never:
  - "Big drawings inside it: a small one in the panel's art space at most"
  - "An empty state with no way forward"
  - "A color for the icon"
source: "shadcn's component, drawn in Init's tokens from the Init app and init.inc: square corners with one cut corner, thin blue lines, DM Sans."
files:
  - react/components/ui/Empty.tsx
examples:
  - "Project | An empty runbook | center"
  - "Search | No results | center"
---
