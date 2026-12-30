---
name: navigation-menu
title: Navigation Menu
type: registry:ui
group: ui
description: "Top navigation with dropdown panels of links."
use_for: "A site header with more than a handful of links: product, customers, company. A few entries, each panel a handful of links with a line each."
never:
  - "App navigation: use the Sidebar"
  - "Actions: use Dropdown Menu or Menubar"
  - "A chevron that turns or moves on hover"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/NavigationMenu.tsx
  - react/components/ui/NavigationMenuItem.tsx
  - react/components/ui/NavigationMenuLink.tsx
examples:
  - "Site | The site's header"
---
