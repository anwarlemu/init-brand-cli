---
name: run-bars
title: Run bars
type: registry:ui
group: product
description: "A row of small bars, one a day."
use_for: "How often something ran, in a table row."
never:
  - "A chart with an axis: use Chart"
  - "More than 60 bars"
source: "The Init app: the runs column of the runbook list."
files:
  - react/components/product/RunBars.tsx
examples:
  - "Bars | A month | center"
---
