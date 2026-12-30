---
name: aspect-ratio
title: Aspect ratio
type: registry:ui
group: ui
description: "Keeps its content at a fixed shape, such as 1:1, 4:5 or 16:9."
use_for: "Images in a grid, a screenshot of the app, a video or a slide that must not reflow while it loads."
never:
  - "Stretching or cropping a logo to fit the box"
  - "Grading or filtering the picture inside"
source: "shadcn's component, drawn in Init's tokens from the Init app and init.inc: square corners with one cut corner, thin blue lines, DM Sans."
files:
  - react/components/ui/AspectRatio.tsx
examples:
  - "Formats | The brand's canvases | center"
---
