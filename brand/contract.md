# {{brand}} design system
- Read `.ds/agent-guide.md` before changing UI, pages or assets. It covers setup, component discovery, composition and
  verification.
- Start from `{{cli}} manifest --json` (`describe` is the same command). It lists every command, template, size,
  component, token and rule. If a name is not in that document, the command exits 1. Do not invent a substitute.
- Follow the user's brief. When only restyling, preserve existing content, links, order and behavior.
- Find components with `{{cli}} search <words>`, `{{cli}} list --json` or `{{cli}} component list --json`, and add them
  with `{{cli}} add <names...>` (`--dry-run` first). React apps get the React components; every other stack (and React
  apps without Tailwind) gets the web components, `<{{elementPrefix}}-*>` tags that carry their own styles
  (`--framework react|elements` to choose). Read `{{cli}} view <name> --json` for props, events, slots and examples in
  that flavor; do not guess them. Web components take properties for lists, fire DOM events and name `title` as
  `heading`.
{{appNote}}
- To restyle existing screens, run `{{cli}} apply` with what the user named (`apply button card`, `apply /settings`,
  `apply <page file>`), `--dry-run --json` first. It changes style values only, in any file type; `.ds/state.json`
  records the scope and `{{cli}} check` checks it.
- Style with brand tokens only: with Tailwind, the utilities from the installed theme (bg-surface, bg-surface-raised,
  text-fg, text-fg-muted, border-edge, bg-action-primary, text-action-primary-fg, notch-control, type-body,
  type-label...); without Tailwind, `var(--ds-*)` in CSS and the `ds-*` classes from kinds.css. `{{cli}} brand --json`
  lists color, type, spacing, radii, motion, fonts, logos and voice; `{{cli}} principles --json` is the guidance.
- The page is near-white or night blue (`data-theme="dark"` on html), and blue is the one action color. An app or a
  dashboard goes inside `data-surface="product"` (or the `app-shell` component): 13px text, 32px controls, round corners
  and frosted glass over a soft wash. A website does not.
- The surface sets the corners: `notch-control border rim-edge-strong` on a control and `relative plate-container
  rim-edge-strong` on a card are square with one cut corner, top right, on the website, and round in the product. Do not
  write your own radius, blur or shadow. DM Sans at 400
  and 500 only; sentence case, nothing in capitals. No ease-in, no transition-all, icons never move on hover.
- One primary button per view. A headline is one or two short lines in regular weight.
- The ribbon is generated, never pasted as an image: use the `ribbon` component once per page, behind the words, or
  `{{cli}} illustrate ribbon` for a file. Objects come from `thread-art` and stamps from `stamp`, never flat icons or
  photos in their place. Follow `brand/illustration.md`; social posts, decks, video and merch come from `image`, `deck`,
  `video` and `merch`. Figma work goes through `{{cli}} figma` (tokens, push, pull, check): it writes files and prints the
  Figma MCP calls. Use the logo files from `{{cli}} brand --section logos` (or the `logo` component); never redraw,
  recolor, stretch or outline them, and never set the mark beside the lettering.
- To make a graphic the user will react to, use `{{cli}} design new`, show the PNG, and change it with `design edit` or
  `design revise` until they are happy; never edit the PNG or SVG by hand. Only copy the user wrote is drawn.
- Nothing is cut off by a hard edge: a box that scrolls takes `fade-y` (down), `fade-x` (across) or `fade-xy` (both
  ways) from brand.css, so its edges fade while there is more past them.
- Icons are Phosphor, regular weight, 16px in a control.
- Example and sample data use Acme. Never use another company's logo, a real customer's name or a real person's photo.
- Run the project's checks and build, then `{{cli}} check --json`, and fix what it reports.
