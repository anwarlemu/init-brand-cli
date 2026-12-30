---
name: logo
title: Logo
type: registry:ui
group: visuals
description: "The logo: the lettering, or the mark alone."
use_for: "The lettering in the site header, the footer and a post's corner. The mark for the favicon, an avatar and Init in a chat."
never:
  - "Recoloring, outlining, stretching or rotating it"
  - "The mark and the lettering side by side"
  - "Rounding or cutting the mark's corners"
  - "Text or pictures inside its clear space"
source: "init.inc: the lettering (28px high in the header). The Init app: the mark, and its scan and typing loops."
files:
  - react/components/visuals/Logo.tsx
  - lib/logos.ts
  - lib/site.ts
examples:
  - "Lockups | Lettering and mark | center"
  - "Tones | Tones | center"
  - "Loops | Loading and typing | center"
---
