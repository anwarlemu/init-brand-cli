---
name: decision-card
title: Decision card
type: registry:ui
group: product
description: "A change that waits for someone to approve or deny it."
use_for: "Anything Init asks before it acts."
never:
  - "A choice that changes nothing"
  - "Hiding what the change affects"
source: "The Init app: the approval card (an amber line while it waits)."
files:
  - react/components/product/DecisionCard.tsx
examples:
  - "Waiting | Waiting and done | center"
---
