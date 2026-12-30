---
name: pagination
title: Pagination
type: registry:ui
group: ui
description: "Previous, next and page number links."
use_for: "Pages of a long list people come back to by place: a runbook's runs, an archive of tickets."
never:
  - "A filled current page: one primary per view, and this is not it"
  - "Infinite scroll for a list people need to come back to"
  - "Pages for a short list that fits on one screen"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Pagination.tsx
  - lib/page-range.ts
examples:
  - "Results | Pages | center"
---
