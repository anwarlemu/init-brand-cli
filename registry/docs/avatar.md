---
name: avatar
title: Avatar
type: registry:ui
group: ui
description: "A profile picture, or initials when there is no picture. Square on the site, round in the product."
use_for: "A runbook's team, the account in a header, who left a comment."
never:
  - "A real person's photo or name in examples: use Acme"
  - "A color behind the initials"
  - "The logomark as an avatar for anything but the brand itself"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/Avatar.tsx
examples:
  - "Sizes | Sizes and a stack | center"
---
