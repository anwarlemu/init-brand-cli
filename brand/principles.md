# Init: what good looks like

Init is an AI coworker for IT: it understands a company's systems, takes on complex IT work and finds problems before
they reach the team. The site is written for the person who runs IT. How it looks comes from two sources: the website
(init.inc, color 6 for dark and 6B for light, effect 2, hover 6) and the product (the init-branding branch of the
platform).

## Product

- The page is near-white (#FDFDFF) in light and night blue (#0C1230) in dark, with the type in night blue or white. Cards
  and menus sit one step above the page and fields one step below it. Every grey in the system leans blue.
- Blue (#4F6AAE) is the one action color: the filled button, the selected tab, a checked box, the mark. Links and focus on
  dark use the lighter blue (#7E9FEE). Red, amber and green only say that something failed, needs care or is done.
- One font family, DM Sans, at two weights: 400 for text and 500 for labels, buttons, names and small heads. DM Mono is
  for keys, ids and code. The app is set at 13px, the site at 16px. Sentence case everywhere, nothing in capitals.
- Everything is square except radio buttons, status dots and spinners. A control, a card or a dialog has one cut corner,
  always the top right: 6px on an app control, 12px on an app card, 8px and 16px on the site. The line follows the cut.
- Lines are thin and blue-grey, 1px. Depth comes from a step in the ground, not from a shadow; only what floats (menus,
  dialogs, app windows, stamps) casts one.
- One filled button per view. The second button is a thin line, the third plain text. A destructive button is red words on
  the quiet button, and it asks before it acts.
- Rows and controls are compact: 32px in the app and 48px on the site, at least 44px where a finger presses.
- Motion by frequency: hover changes color in 160ms; a menu opens in 160ms and leaves in 120ms; a dialog opens in 240ms; a
  press scales a button to 0.97. One strong ease-out, cubic-bezier(0.23, 1, 0.32, 1). Never ease-in. Icons never move.

## Website and assets

- The ribbon is the signature: a band of about 46 fine threads that twists across the page, washed blue, violet and pink,
  with a fine grain over the color. On dark it glows; on light it is the same band in clear blue. One ribbon per page,
  behind the words and never across them.
- Under a pointer, light runs along the threads from where it moved and fades. It is a soft pulse, never a flash, and it
  stops with reduced motion.
- The page moves through a day: night, dusk, dawn, day, evening and back to night in the dark theme, and the same steps in
  pale blue and lilac in the light theme. Each gradient is a step in that order; do not mix or reorder them.
- Headlines are DM Sans 400, large, tightly tracked (-0.045em) and set in one or two short lines. The words sit at the
  foot left of the first screen, with one filled button and one thin one.
- Stamps carry the use cases: perforated sheets in blue, cream, ink and beige, each with one object drawn in threads, leaning
  one to three degrees. Up to five in a row, or one large with two small.
- Objects are drawn in the same threads as the ribbon: a lock, a key, a laptop, licenses, servers. Never a flat icon blown
  up, never a photo.
- Proof is shown as the product at work: an app window with a real exchange, a runbook, a dry run. Numbers and
  certifications are only what Init can show.
- Logo: the lettering, in the text color of its ground, or the mark, the n on a blue square. Never both side by side, never
  recolored, stretched, outlined or rounded.

## Always

- Keep each view's principal objective the most prominent thing; layer the rest so it is still reachable.
- Touch targets at least 44px on phones; a visible focus ring everywhere.
- Every scroll area and cut-off line fades at its edge, so it is clear there is more.
- Check light and dark, and check with reduced motion.

## Refuse

- Rounded corners on controls and cards, a cut on any corner but the top right, pill buttons, floating bars, bold or black
  weights, a third font family, capitals, sizes off the scale, soft shadows on resting cards, a second ribbon, a ribbon
  crossing words, colors outside the palette, neon or flashing light, icons that move on hover, other icon sets, stock photos,
  emoji, other companies' logos, invented customers, quotes, figures or certifications.

## Voice (for any text an agent writes)

Calm, exact and a little dry, like a senior engineer who has done this before. Short sentences that end with a period.
Say what Init does with a concrete job ("Renews certificates before they expire."), not what it could enable. Talk to the
reader as "you" and call Init a coworker or a hire, not a bot or a platform. American spelling, sentence case, no em dashes.
Never promise what Init cannot show.

Never: seamless, revolutionary, cutting-edge, supercharge, next-generation, robust, powerful, leverage, empower, unlock, delve, elevate, game-changing, best-in-class, world-class, effortless, copilot, magic.
