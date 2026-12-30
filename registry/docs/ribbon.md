---
name: ribbon
title: Ribbon
type: registry:ui
group: visuals
description: "The band of colored threads that runs behind a page."
use_for: "A page's first screen, a closing section, or a whole page with route=\"page\" and data-ribbon points on its sections."
never:
  - "Two ribbons on one screen"
  - "Behind long text without a clear side: route it past the words"
  - "Without grain on the site, or at full strength in the app"
source: "init.inc: the ribbon in colors 6 (dark) and 6B (light), grain effect 2 and pointer effect 6."
files:
  - react/components/visuals/Ribbon.tsx
  - lib/ribbon.ts
  - lib/pulse.ts
examples:
  - "Lead | A first screen | bleed"
  - "Day | The day colors | bleed"
  - "Points | Your own points | bleed"
---
