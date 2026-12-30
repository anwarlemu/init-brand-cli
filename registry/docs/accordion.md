---
name: accordion
title: Accordion
type: registry:ui
group: ui
description: "Rows of questions that open to show their answers."
use_for: "Questions on a contact or help page, filters a person opens one by one, settings that would crowd a view."
never:
  - "Hiding the one thing a person came for: put it on the page"
  - "A card per row: rows are hairlines"
  - "A chevron that moves on hover"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Accordion.tsx
  - react/components/ui/AccordionItem.tsx
examples:
  - "Faq | Questions | center"
  - "Multiple | Several open | center"
---
