---
name: site-header
title: Site header
type: registry:ui
group: site
description: "The logo, links and one or two buttons across the top."
use_for: "The top of every page on the site."
never:
  - "A floating or rounded bar"
  - "More than five links"
source: "init.inc: the bar over the first screen (the 28px logo on the page's left edge). Links and buttons are added for pages that need them."
files:
  - react/components/site/SiteHeader.tsx
examples:
  - "Solid | With links | bleed"
---
