---
name: theme-toggle
title: Theme toggle
type: registry:ui
group: site
description: "The button that switches the site between light and dark."
use_for: "The end of the footer's links. Run THEME_SCRIPT in the head so the first paint is right."
never:
  - "A menu with light, dark and system: the site follows the system until someone presses this"
  - "A second one on the page"
source: "init.inc: the footer button (a 24px square with a 4px cut corner in a 44px target, a sun in dark and a moon in light)."
files:
  - react/components/site/ThemeToggle.tsx
  - lib/theme-mode.ts
examples:
  - "Toggle | The button | center"
---
