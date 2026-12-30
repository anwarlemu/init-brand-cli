---
name: status-badge
title: Status badge
type: registry:ui
group: product
description: "A state as a small sign and a word."
use_for: "The state of a ticket, a run or a request."
never:
  - "Color alone, without the word"
  - "A new color for a state"
source: "The Init app: ticket and run states."
files:
  - react/components/product/StatusBadge.tsx
  - lib/status.ts
examples:
  - "All | Every state | center"
---
