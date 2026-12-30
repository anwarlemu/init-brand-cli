---
name: chart
title: Chart
type: registry:ui
group: ui
description: "Bar and line charts in the brand colors."
use_for: "Runs per day, tickets closed per week, hours saved over a quarter. Every chart has a caption; every series is named in the legend."
never:
  - "Series out of order, or colors outside the series"
  - "Color alone to tell series apart: every other series is dashed and every series is in the legend"
  - "An axis that starts above 0"
  - "Bars that regrow on every hover: they rise once"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/BarChart.tsx
  - react/components/ui/LineChart.tsx
  - lib/chart.ts
examples:
  - "Runs | Runs per day | center"
  - "Categories | Five series in order"
---

`lib/chart.ts` holds the series colors (`CHART_COLORS`, five in order) and the axis helpers both flavors use; draw your
own charts with them so the order stays the brand's.
