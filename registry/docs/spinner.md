---
name: spinner
title: Spinner
type: registry:ui
group: ui
description: "A loading spinner."
use_for: "A search, a save or a load that takes more than a moment, beside the words that say what is happening or inside the busy button."
never:
  - "A spinner where the shape of the content is known: use Skeleton"
  - "Progress that can be counted: use Progress"
  - "A glowing spinner"
  - "A blank screen with only a spinner"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Spinner.tsx
examples:
  - "States | Where it goes | center"
---
