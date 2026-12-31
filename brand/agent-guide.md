# {{brand}} design system: instructions for agents

Use this system to build {{brand}} interfaces, web pages and brand assets in any web stack: React (Next.js, Vite, React
Router), Vue and Nuxt, Svelte and SvelteKit, Astro, Angular, Solid, plain HTML and server templates (Rails, Laravel,
Django, PHP, Liquid, Twig, Handlebars, EJS), with Tailwind 4, Tailwind 3 or plain CSS. These instructions work with any
agent that can read text and edit project files.

## Start here

1. Run `{{cli}} manifest --json`. That document lists every command, template, size, component, token and rule.
   `describe` is the same command. If a name is not in it, the command exits 1. Do not invent a substitute.
2. Read the project's instructions, then run `{{cli}} info`: it names the stack, the library flavor (React or web
   components), the package manager, Tailwind's version (or none), the main stylesheet and the layouts.
3. Query the brand with `{{cli}} brand --json` and the rules with `{{cli}} principles --json` (`--surface product` for
   interfaces, `--surface website` for pages and assets). The library is at {{registry}}; each item is also at
   {{registryHost}}/r/<name>.json with its files, its examples, what it requires and its packages.
4. Reuse the library's components. `{{cli}} component list --json`, `{{cli}} component inspect <item> --json` and
   `{{cli}} view <item> --json` return the real parts, props and states in the app's flavor. Do not recreate a
   component from a screenshot.

## Install and prepare a project

Requires Node.js 20 or later. Run commands from the app's root (an app with no package.json, such as Rails, Django or
a plain site, runs them with `--cwd <app>`).

```sh
bun add -d {{source}}      # or npm install --save-dev {{source}}
{{cli}} init
{{cli}} add button site-header page-head
```

`init` writes `brand.css` (fonts, tokens, and base styles scoped to the library's components; a whole-app `apply`
makes them page-wide) where the app loads its styles. With Tailwind 4 it adds `theme.css` (the utilities); with
Tailwind 3 a preset wired into the config; with no Tailwind `kinds.css` (the library's look as `ds-*` classes). It
copies the fonts to `<static folder>/{{bin}}/` and writes this guide and the contract in AGENTS.md. `add` copies each
item in the app's flavor: React files into the source folder with their library imports made to resolve there (and
their packages installed, such as `@phosphor-icons/react`), web components as prebuilt modules into
`<static folder>/{{bin}}/elements/` with the `<script type="module">` line to put on the pages that use them. Existing
files that differ are kept unless `--overwrite` is passed.

To restyle what the app already has, `{{cli}} apply` converts style values to the tokens and gives buttons, fields,
cards and the rest the library's look, without changing copy, markup, template code or behavior. Name a selection to
limit it: `{{cli}} apply button card`, `{{cli}} apply /settings`; `--dry-run --json` lists every change first.

## Library flavors

React is the source of every component; the web components are ported from it and render the same (checked pixel by
pixel). `{{cli}} add` writes React in React apps with Tailwind, and web components everywhere else.
`--framework react|elements` picks one by name.

| | React | Web components |
| --- | --- | --- |
| Use it | `import { Button } from '@/components/ui/Button'` | `<script type="module" src="/{{bin}}/elements/button.js">` once per page, then `<{{elementPrefix}}-button>` |
| Data in | props | attributes, or properties for lists and objects (`el.items = [...]`) |
| Two-way value | `value` + `onValueChange` (`defaultValue` alone uncontrolled) | the `value` property with `input` and `change` events |
| Events | `onSearch` | `addEventListener('search', ...)`; details in `event.detail` |
| Children | `children` or a prop (`actions={...}`) | `slot="actions"` on a child |
| `title` | `title` | `heading` (`title` is HTML's tooltip) |

React files start with `'use client'` where they need it, so a Next server component can import and render them.
Angular needs `schemas: [CUSTOM_ELEMENTS_SCHEMA]` for the elements; Vue and Nuxt need `isCustomElement` for the
`{{elementPrefix}}-` prefix (add sets it where the config allows).

## Compose

- The look comes from two sources: the website (init.inc) and the
  product (the init-branding branch of the platform). `brand/principles.md` holds the rules.
- Themes: `data-theme="dark"` on `<html>` for dark, nothing for light. `data-surface="product"` on an app's root sets the
  app's look: 13px text, 32px controls, round corners and frosted glass. Without it the site's apply: 16px, 48px and one
  cut corner of 8px or 16px. `app-shell` draws the app's frame (`wash` behind, `pane` for the page) and sets the surface;
  put `app-rail` in its `rail`. `data-ground="day"` keeps a section light inside a dark page, `data-ground="blue"` is for words on blue.
- Surfaces: `bg-surface` (the page), `bg-surface-raised` (cards, menus), `bg-surface-subtle` and `bg-surface-hover`
  (a quiet block, a hovered row), `bg-surface-field` (fields), `bg-surface-accent` (blue), `bg-surface-inverse`. Text:
  `text-fg`, `text-fg-soft` (running copy), `text-fg-muted` (labels, times), `text-fg-faint` (placeholders),
  `text-fg-accent` (links, a small label), `text-fg-danger`, `text-fg-caution`, `text-fg-success`. Lines: `border-edge`
  (between rows), `border-edge-strong` (around a control), `border-edge-focus`.
- The surface sets the corners: square with one cut corner, top right, on the website, round in the product. `notch-control`, `notch-field`, `notch-container`, `notch-panel`
  and `notch-dialog` cut an element and draw its line along the cut; color that line with `rim-<color>` (`border
  notch-container rim-edge`). `plate-*` draws the same shape behind an element that must not be clipped (it needs
  `relative`): use it where a menu, a focus ring or a shadow leaves the box. For a plain box use
  `rounded-control`, `rounded-container` or `rounded-panel` (square on the website). Never a fixed `rounded-*`, except
  `rounded-full` on radios, dots and spinners. Never write your own blur or shadow: `frost-*`, `lift-*` and `shadow-ds-*`
  hold them and turn solid when the reader asks for less transparency.
- One primary button per view: `Button variant="primary"` (solid blue on the site, a blue tint in the product), `secondary`
  (a thin line on the site, clear glass in the product), `ghost` (bare), `danger` (red
  words), `inverse` (white, on blue and night grounds). Sizes `xs`, `sm`, `md`, `lg`, `form`: 32, 40, 48, 56 and 56px on
  the site, 24, 28, 32, 36 and 36px in the product.
- Type: DM Sans at 400 and 500, DM Mono for keys and code. `type-display-fluid` for the home headline (92px, 44px on
  phones), `type-section` for section heads (56px, 36px), `type-heading-2` to `type-heading-4`, `type-body-xl` and
  `type-body-lg` for leads, `type-body`, `type-ui`, `type-label` (500, buttons), `type-caption`, `type-small`,
  `type-code`. Sentence case, nothing in capitals.
- Grounds: `bg-lead`, `bg-dusk`, `bg-dawn`, `bg-day`, `bg-evening`, `bg-close` and `bg-foot` are the steps of the page's
  day, in that order from top to bottom. The library's home page shows them in place.
- The ribbon is the `ribbon` component: one per page, behind the words (`route="lead"` for a first screen, `side`, `cross`,
  `rise`, `close`, or `page` to follow sections marked `data-ribbon`). It is drawn live, answers the pointer with a soft
  light and holds still with reduced motion. Never replace it with a picture or a CSS gradient.
- Use cases sit on stamps (`stamp`, `stamp-row`), objects are `thread-art` (lock, key, laptop, licenses, servers) and
  the page's one long explanation is a `cause-figure`, and
  proof is an `app-window` with the product's own parts (`chat-message`, `decision-card`, `run-bars`, `status-badge`).
- Icons are Phosphor, regular weight, 16px in the product and 20px on the site. No other set.
- Data comes through props; components call no API and read no session.

## Pages, pictures and copy

- Pages keep their words apart from their markup: the home page reads `lib/pages/home.ts`, the chat and tickets pages read
  `lib/pages/app.ts`. Change those files, not the components. To leave a section out or move it, edit the page file `add`
  copied; each section stands alone.
- Every picture box is an image slot: `src`, `alt` (empty for decoration), `fit` (object-fit: `cover` by default,
  `contain`, `fill`, `none`, `scale-down`) and `position` (object-position, `"50% 20%"`, `"top"`). Without `src` an item
  keeps its placeholder, and every placeholder carries `data-ds-placeholder`: before you ship a page, check that none is
  left (through shadow roots for the web components).
- Use the user's own pictures, never a third party's. The library's sample copy (Acme, Sam Lee, the counts) is sample
  copy: replace all of it, and never keep a figure or a quote the user did not give.

```tsx
<AppShell rail={<AppRail items={pages} current="chat" />}>
  <ChatMessage>Trying it on a copy.</ChatMessage>
</AppShell>
```

```html
<{{elementPrefix}}-app-shell>
  <{{elementPrefix}}-app-rail slot="rail"></{{elementPrefix}}-app-rail>
  <{{elementPrefix}}-chat-message>Trying it on a copy.</{{elementPrefix}}-chat-message>
</{{elementPrefix}}-app-shell>
```

## Assets

`{{cli}} illustrate` writes the brand's own imagery at any size: `ribbon` (`--route`, `--sky`), `sky` (a gradient alone),
`drawing` (`--art lock`, or your own object with `--parts`), `stamp` and `stamps` (`--words "Title: line"`, `--tone`).
`{{cli}} image` draws posts, ads, banners, the avatar, logo grounds, Open Graph and story cards at every shared size (og,
square, portrait, story, landscape, linkedin, linkedin-square, x-banner, linkedin-banner, linkedin-page, youtube,
youtube-thumbnail, email, or `--size custom`; carousels with `--input`). `{{cli}} deck`, `{{cli}} video` and `{{cli}} merch`
do slides, loops and print. All of them use the tokens, the fonts, the ribbon, the drawings and the logo files, and take
`--theme dark|light|blue` where the template has it; `--list` on each names every template, size and slot.
`{{cli}} brand --section logos` lists the lettering and the mark in every color; use those files as they are.

## Any layout, never only the templates

The templates are starting points, not limits. When a person asks for an arrangement no template has, make it:

- **Ads and posts from a brief:** `{{cli}} design ad brief.md` lays the brief's parts (headline, supporting line, label,
  stat, quote, plan, offer, features, pictures, button) out on the brand's grid in its own blocks. A
  `## Layout` section says how in plain words, one row per line from the top, parts side by side split by commas:
  `headline top left`, `stat left, quote right`, `three photos in a row`, `button bottom right`. Without one it makes
  stacked, centered and two-column arrangements of every part. Each result passes the brand check and is a design file.
  `{{cli}} ad brief.md` does the same and also ranks the templates that fit the brief, beside the layouts it makes.
- **Any graphic at any size:** `{{cli}} design new compose --size <size>`, then
  `{{cli}} design compose add|move|span|remove|order <file> ...` puts any of the brand's blocks (`{{cli}} design --help`
  lists them) on any cells. `{{cli}} design revise <file> "stat on the right, bigger headline"` takes plain words.
- **A template, rearranged:** start from a template and revise or move its parts; nothing stays in the template's
  arrangement unless the person wants it.
- **Pages and sections:** `{{cli}} design page compose outline.json` builds a page from the brand's sections in any
  order, and the library's components combine freely in code.

Only the brand's rules are fixed (its colors, type, logo, contrast and clear space); the arrangement is whatever the
person asks for.

## Revising a design

When a person wants a graphic they can react to (a banner, a post, a slide), make it as a design file and change it until
they are happy:

1. `{{cli}} design new <template> --headline "..." [--size x-banner] [--image picture=photo.jpg] -o banner.design.json`
   writes the file and its PNG. Only the copy you pass is drawn; `--sample` fills sample copy to look at a layout.
2. Look at the PNG, show it to the person, and ask what to change.
3. Change it: `{{cli}} design edit banner.design.json --set headline="..." --layer logo.anchor=top-right
   --layer headline.scale=1.2 --hide body --theme ... --size ...` (exact, best for an agent), or
   `{{cli}} design revise banner.design.json "bigger headline, logo top right"` (plain words; a part it does not
   understand fails the whole command, changes nothing and lists what it can do).
4. Every write runs the check and prints it. An error (words that do not fit, an overlap, contrast, a safe area, the
   logo's clear space or size, an off-brand value) blocks the write and leaves the file as it was. Composition rules can
   be accepted with `--allow <rule>`; brand rules never can.
5. Repeat until the person is happy. `design undo`, `redo` and `history` step through it; `design variants --by
   theme|seed|template` and `design sizes --to og,square,story,x-banner` make alternatives with one labeled sheet;
   `design compare a b` shows two side by side with what differs; `design render --format jpg,webp` draws the finals.

Never edit the PNG or SVG by hand: change the design file through the CLI, so the brand rules keep holding. `design show
<file> --json` lists every layer as drawn, what each can do and the phrases the design understands.

## Ads from a brief

When a person asks for ads ("ads for the Acme launch on LinkedIn and Instagram"), turn the request into a brief, run
it, look at the sheet, and revise the ads they pick.

1. Write the brief as a Markdown file (or JSON, or pipe it on stdin with `{{cli}} ad -`). Sections are headings
   (`## Headline`) or `Key: value` lines:

   | Section | What goes in | Required |
   | --- | --- | --- |
   | Goal | What the ads are for: a launch, an offer, a feature, a customer story, hiring, an event | yes |
   | Platforms | X, LinkedIn, Instagram feed, Instagram portrait, Instagram story, Facebook, TikTok cover, Google display, all social, or size ids | yes |
   | Headline | The headline, exactly as the person wrote or approved it | yes (a customer story may use Quote instead) |
   | CTA | The button label | yes |
   | Offer | The offer or price | for an offer, or a pricing card |
   | Supporting line, Label, Plan, Features, Quote, Quote name, Quote role, Stat | More copy, drawn where a layout has room | no |
   | Audience | Who sees them (read, never drawn) | no |
   | Look | dark or light theme, minimal or bold, picture-led or type-led, ribbon, stamps, two-tone statement, product UI, pricing card, photo grid | no |
   | Layout | Any arrangement in plain words, one row per line from the top, parts side by side split by commas: `headline top left`, `stat left, quote right`, `three photos in a row`, `pricing card center`, `button bottom right` (parts: headline, supporting line, label, stat, quote, pricing card, features, stamps, photos, chart, button, logo; with left, right, center, top, bottom, big, small). The ad drawn from it is ranked first; parts the brief gives that the Layout leaves out still go in, after it | no |
   | Images | One per line: `file.png: what it shows` (screenshots, creatives and photos are told apart by what it shows) | for picture-led |
   | Must-haves, Don'ts | One per line: "the price", "the CTA", "no ribbon", "no pictures" | no |

   Use only the person's words. Never write a headline, a price, a quote or a name they did not give: ask for it. Use
   only pictures they gave you (`--image name=file.png` adds one). Customers are Acme, never a real person or company.
   `brand/briefs/` has complete briefs to start from (`layout.md` asks for an arrangement no template has).

   Nothing is limited to the templates. Besides the templates that fit, `ad` always lays the brief out itself on the
   compose grid: stacked, centered, and in two columns, with every part the brief gives (so a stat and a quote both
   go in), or exactly as its `Layout` says. Every arrangement is drawn in the brand's blocks and checked like any other
   design. After that, `design compose add|move|remove|span <ad>.design.json ...` moves any block anywhere, and
   `design revise` takes plain words, so any layout a person describes can be made.
2. Run `{{cli}} ad brief.md` (`--variants 2..4`, `--format png,jpg,webp`, `--out <folder>`). It maps each platform to
   its sizes, ranks the layouts that can carry the brief there, draws each one and keeps only those that pass the brand
   check (whole words, contrast, the logo's clear space, the platform's safe areas) and still read at that size. Each
   size gets 2 to 4 ads that look different, as `<size>-<n>-<layout>.design.json` with its PNG, plus `sheet.png` and
   `ads.json`. A missing field fails and names it (`The brief is missing cta (## CTA).`); `--sample` fills sample copy
   only to look at the layouts. A size where fewer than two ads pass fails with the reasons and writes nothing.
3. Look at `sheet.png` yourself, then show it to the person. Each label names the layout and what it leaves out
   ("leaves out supporting"); the notes list must-haves the command cannot check, to check by eye.
4. Revise the ads they pick with `{{cli}} design revise <ad>.design.json "bigger headline"` or `design edit`, as in
   Revising a design. Change the brief and run `ad` again with `--force` for a new set (it replaces only the files the
   earlier set wrote).

## Illustrations

`{{cli}} illustrate <style>` writes PNG and SVG. The rules and their sources are `brand/illustration.md`; follow them:
draw objects only in threads, keep the lines one weight, one ribbon in a picture, words never across it, and stamps only in
blue, cream, ink and beige. For an object the set does not have, describe it as solids in a JSON file and pass `--parts`;
the rules file shows the format. `{{cli}} illustrate --list` names every style.

## Work in Figma

The CLI never calls Figma; it writes files and prints the Figma MCP calls to make, in order.

1. `{{cli}} figma tokens`: the tokens as variables (modes Dark and Light). Run the printed `use_figma` scripts.
2. `{{cli}} figma push <illustration|asset|slide|component|page> [target]`: an illustration (as `illustrate` takes it),
   any SVG or picture the CLI wrote (small SVGs as a script that imports editable layers and loads the brand fonts,
   bigger files through `upload_assets`), a library preview or a page as HTML for `html_to_figma`.
3. `{{cli}} figma pull <frame url>`: the reads to make (`get_variable_defs`, `get_design_context`) and where to save them.
4. `{{cli}} figma check <saved files>`: every off-brand color, font, size, radius or spacing with the nearest token
   (exit 1). Build from library items and tokens, never the raw values.

Load the figma-use skill before any `use_figma` call and figma-design-to-code before `get_design_context`; start every
file with `create_session`.

## Motion

- By frequency: a shortcut or a palette never animates; hover and list moves only change color in 160ms (`duration-160
  ease-out`); a menu enters in 160ms and leaves in 120ms; a dialog enters in 240ms; a sheet glides on `ease-drawer`.
- A press scales a button to 0.97 (`active:scale-[0.97]`) and stops with reduced motion. Hover styles only apply where a
  fine pointer hovers.
- Use the tokens `--ds-duration-*` and `--ds-easing-*`. Never ease-in, never `transition-all`. Icons never move on hover.
- The ribbon's light is a slow pulse, never a flash. Reduced motion keeps opacity and color and drops movement.

## Verify

1. Run the app's type check, tests and build.
2. Run `{{cli}} check --json`. Exit 0 means no token violations. Fix every finding and rerun. Register `{{cli}} hook`
   as your edit hook to check every edit as you make it.
3. Test every interaction with mouse and keyboard, at desktop and phone widths, with reduced motion on.
4. Compare with the library's previews at {{registry}}.

## I need X

The command for each kind of graphic, document, page or part (`{{cli}} manifest --json` carries the same table as `coverage`). Words are always yours; `--sample` fills sample copy (Acme) to look.

| I need | Made by | Run |
| --- | --- | --- |
| A set of ads from a brief: every platform size (X, LinkedIn, Instagram, Facebook, TikTok cover, Google display), 2 to 4 variants each, one contact sheet | command | `{{cli}} ad brief.md --image screenshot=shot.png (brief format: brand/briefs/*.md)` |
| X post, LinkedIn post, Instagram post or portrait, Threads, Facebook post | template | `{{cli}} image post-statement --headline "..." --body "..." --size square\|portrait\|linkedin\|facebook` |
| Instagram or TikTok story, Reels or TikTok cover | template | `{{cli}} image story --headline "..."` |
| Instagram carousel | command | `{{cli}} image --input carousel.json --out carousel` |
| Pinterest pin | template | `{{cli}} image post-statement --headline "..." --size pinterest` |
| YouTube thumbnail | template | `{{cli}} image post-window --headline "..." --image a.png --size youtube-thumbnail` |
| YouTube channel art, X header, LinkedIn banner and page cover, Facebook cover | template | `{{cli}} image banner-statement --headline "..." --size youtube\|x-banner\|linkedin-banner\|linkedin-page\|facebook-cover` |
| Profile picture for any platform | template | `{{cli}} image avatar` |
| Open Graph card (the ribbon with the lettering, or with your headline) | template | `{{cli}} image og (or og --headline "..." --body "...")` |
| Google display ads 300x250, 336x280, 728x90, 300x600, 320x50, 160x600, 970x250 | recipe | `{{cli}} recipe ad-300x250 --set headline.text="..." --set button.text="..."` |
| Meta feed and story ad, LinkedIn ad | recipe | `{{cli}} recipe meta-feed --size square\|story\|linkedin ...  (or image ad-statement, ad-stamp, ad-window, ad-offer)` |
| Quote, stat, customer story, launch or changelog, feature, comparison, pricing, event or webinar, hiring card | recipe | `{{cli}} recipe quote-card\|stat-card\|customer-story\|launch-card\|feature-card\|comparison\|pricing-card\|event-card\|hiring-card ...` |
| Screenshot in an app window, before and after | recipe | `{{cli}} recipe screenshot-card --image picture=shot.png ...; recipe before-after --image picture-1=a.png --image picture-2=b.png` |
| Chart (bar, line, donut), flow or architecture boxes | recipe | `{{cli}} recipe chart-card --set chart.data="Mon 12, Tue 18"; recipe flow-diagram ...` |
| Anything no template or recipe anticipated, at any size | compose | `{{cli}} design new compose --size <id\|custom>; design compose add <file> <block> "..."; design revise <file> "..."` |
| One-pager, report cover, letterhead, certificate (A4 or Letter) | recipe | `{{cli}} recipe one-pager\|report-cover\|letterhead\|certificate --size a4\|letter ...` |
| Business card (print size with bleed), event badge | recipe | `{{cli}} recipe business-card\|event-badge ...` |
| Email header, email signature | recipe | `{{cli}} recipe email-header\|email-signature ...` |
| Email templates (newsletter, announcement, receipt, password reset) that survive mail clients | command | `{{cli}} email newsletter\|announcement\|receipt\|password-reset --set headline="..."` |
| Deck: three covers, section, statement, bullets, steps, stat, quote, app window, closing, agenda, timeline, team, comparison, image grid, questions | template | `{{cli}} deck --list; deck <slide> --headline "..."; deck --input deck.json` |
| The ribbon as a loop, the light on its threads, a lettering reveal and a tagline sting (MP4, WebM, frames) | command | `{{cli}} video --list; video ribbon-loop\|ribbon-ground\|light-pulse\|logo-reveal\|rise --size square\|vertical\|landscape` |
| Favicon set, app icons, maskable icon, avatars, web manifest | command | `{{cli}} icons` |
| Video-call background, desktop and phone wallpaper | recipe | `{{cli}} recipe meeting-background\|desktop-wallpaper\|phone-wallpaper` |
| The ribbon, a gradient, a thread drawing or stamps as a still at any size, on any theme or a clear ground | command | `{{cli}} illustrate ribbon\|sky\|drawing\|stamp\|stamps --width W --height H; illustrate drawing --parts part.json for your own object` |
| Merch: cap, tee front and back, hoodie, tote, mug wrap, sticker, sticker sheet, posters (11x17, 18x24, 24x36), socks, A5 notebook cover, lanyard | command | `{{cli}} merch --list; merch <item> --headline "..."` |
| Any component, section or page for a web app or site | library | `{{cli}} list; add <item> (React or web components); design page compose outline.json --flavor react\|elements\|html` |
| Restyle an existing app to the brand | command | `{{cli}} apply; check` |

Not made, and why:

- Other companies' logos, customer names and photos of real people: Never shipped: use Acme and --image with your own pictures.
- Graded or filtered photo treatments: The principles refuse grading: pictures stay in their posted color.
- Lower thirds, animated stats and product walkthrough videos: Not built yet: the video command draws the ribbon loops and the two stings; words that move need a type-in rule the site does not set for video.
- A chart slide: Not a slide template: compose at the primary size (1920x1080) with the chart block makes one.
