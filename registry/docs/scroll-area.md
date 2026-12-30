---
name: scroll-area
title: Scroll Area
type: registry:ui
group: ui
description: "A scrollable region with thin scrollbars."
use_for: "A long list in a short box (runbooks in a side panel) or a row that scrolls across. Its edges fade while there is more to see. Give it a label so a keyboard can reach it."
never:
  - "Custom drawn scrollbars that break native scrolling"
  - "A scroll box a keyboard can't reach: give it a label"
  - "Hiding the scrollbar on content people need to find"
  - "A scroll box inside a scroll box going the same way"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/ScrollArea.tsx
examples:
  - "Lists | Down and across | center"
---
