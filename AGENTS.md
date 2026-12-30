# Using this CLI

`init-ds` is the Init brand system, the component library and the brand graphics. An agent that has the CLI
does not invent tokens, components, templates, sizes or rules. Query them, then use the names the CLI returns.

From a checkout, build once (`bun run build`) and run `node bin.js`. When the package is installed, the same commands
are `npx init-ds`. Below, `init-ds` means that command.

## Start here

```sh
init-ds manifest --json
```

`describe` is the same command. The JSON document lists every command, flag, brand section, token name, principle,
group, component (with parts, states and examples), image, deck, video and merch template, slide, item and size, illustrate style, and figma action. If a name is not in the
document, the command exits 1 and names what is allowed. Do not substitute a similar value.

## Designs you revise

```sh
init-ds design new banner-statement --headline "Your next IT hire is AI." --size x-banner -o banner.design.json
init-ds design revise banner.design.json "bigger headline"
init-ds design edit banner.design.json --layer headline.anchor=bottom-right --size linkedin-banner
init-ds design undo banner.design.json
init-ds design variants banner.design.json --by template --count 4
init-ds design sizes banner.design.json --to og,square,story
```

A design is a small JSON file (template, size, theme, the copy you wrote, pictures, layer edits, history). Every write
is checked (whole words, nothing invented, overlap, contrast, safe areas, the logo's clear space and size) and errors
change nothing. Look at the PNG after each step; never edit it by hand.

## Brand

```sh
init-ds brand --json
init-ds brand --section color
init-ds brand --token --ds-color-surface-raised
init-ds principles --surface website --json
```

The page is near-white in light and night blue in dark. Blue (#4F6AAE) is the one action color. DM Sans at 400 and 500, DM
Mono for keys and code, sentence case, nothing in capitals. The website is square with one cut corner, top right,
and a 1px line that follows the cut. The app is rounded frosted glass over a soft wash (`data-surface="product"`). The ribbon of threads is the signature: one per page, behind the words. The
voice is calm and exact: short sentences that say what Init does with a concrete job.

## Components

```sh
init-ds list --json
init-ds view hero --json
init-ds component emit button --state variant:secondary
init-ds add button card --dry-run
```

React apps get React; everything else gets web components (`<init-button>`). Read `view` before using an item.

## Graphics

```sh
init-ds illustrate --list
init-ds illustrate ribbon --theme light
init-ds illustrate drawing --art servers --width 1080 --height 1350
init-ds illustrate stamps --words "Access: Lets people back in." --words "Devices: Sets up laptops."
init-ds figma tokens
init-ds figma push asset imagery/post-statement.svg
```

`illustrate` follows `brand/illustration.md` (each rule with its source). `figma` never calls Figma: it writes files and
prints the MCP calls in order; `figma check` flags off-brand values in saved Figma output.

The ribbon, the gradients and the drawings are generated; never paste them as images or imitate them in CSS. For an object
the set does not have, describe it as solids for `illustrate drawing --parts`. Logos are the files `brand --section logos`
lists; never redraw, recolor or stretch them.

## Check

```sh
init-ds check --json
```

Exit 0 means no values off the brand. Register `init-ds hook` as an edit hook to check each edit as it is made.
