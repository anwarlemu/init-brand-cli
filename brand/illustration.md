# Init imagery

What the brand's own imagery is, as the website draws it. Each rule names where it comes from. `illustrate` follows these
rules, and `brand/assets/illustrate.json` holds its styles.

Sources: **site** = init.inc (color 6 and 6B, effect 2, hover 6); **product** = the platform's init-branding branch;
**tokens** = `brand/tokens.css`.

## The ribbon

1. **A band of fine threads that twists along a curve, wide and narrow by turns: 46 threads on a wide canvas, 30 on a
   narrow one.** (site, the canvas behind the page; `registry/lib/ribbon.ts`)
2. **A wash of color runs along it with a fine grain over the top.** On dark: night, blue, violet, pink. On light: pale
   blue, clear blue, violet, pink. (site, effect 2; tokens, `--ds-ribbon-*`)
3. **It enters or leaves at an edge. It never starts or ends in the open, and it never crosses words.** (site)
4. **It drifts slowly and holds still with reduced motion.** `--time` picks a moment; the same inputs draw the same
   picture. (site; `registry/lib/ribbon.ts`)
5. **Light runs along the threads from the pointer and fades: orange on dark, blue to orange on light.** (site, hover 6)
6. **Routes: `lead` (the first screen), `side`, `cross`, `rise` and `close`, or your own points in code.** (site, where the
   band passes in each section)

## The gradients

7. **Seven steps of one day: `lead`, `dusk`, `dawn`, `day`, `evening`, `close`, `foot`.** Each starts on the color the one
   before it ends on. They run top to bottom. (site, the section grounds; tokens, `--ds-gradient-*`)
8. **The ribbon and the gradients belong to the dark and light themes. The blue ground stays flat.** (site, the blue
   stamps and panels)

## Drawings in threads

9. **Objects made of parallel threads: lock, key, laptop, licenses, servers.** They are real solids turned a little and
   drawn as evenly spaced lines, with lit threads in warm colors. (site, the stamps; `registry/lib/thread-art.ts`)
10. **Fields made of the same threads: `voice`, `field`, `peak` (waves), `curl` and `swirl` (the last stamp), `net` and
    `rays` (seals).** (site, the stamps, the closing panel and the trust seals)
11. **A new object is built the same way, from solids: `illustrate drawing --parts part.json`.** A part is one of:
    - `{ "slab": { "x", "y", "z", "w", "h", "d", "cut", "face", "gap", "slices", "tilt", "mark" } }`, a plate or a box
    - `{ "ring": { "y", "r", "tube", "from", "to", "legs" } }`, a bent bar (a shackle, a handle)
    - `{ "bar": { "from": [x, y, z], "to": [x, y, z], "r" } }`, a straight bar

    The drawing is about 240 units across with 0, 0, 0 at its center, and y runs down.
12. **Two or three solids are enough. Draw the object people know, not its details.** (site)

## Stamps

13. **A perforated sheet with a title at the top, one drawing and a line of text at the foot.** Tones: blue, cream, ink,
    beige. (site, use cases)
14. **Stamps lean between one and three degrees, in turns.** A row holds up to five in the order blue, cream, ink, beige,
    blue. (site)
15. **The shadow under a stamp is small and close.** (site; tokens, `--ds-shadow-stamp`)

## The mark

16. **The mark is the n, three bars in a blue square. It is the product's icon; the lettering is the site's logo.** (product,
    the rail; site, the header)
17. **Only the mark moves, and only its bars: a scan while loading, typing while Init writes.** (product)

## Never

- A photo, a stock picture or a flat icon where a drawing belongs.
- A ribbon in another color, without its grain, with thick lines or moving fast.
- Flashing light, glows around objects, blurred color blobs.
- Third-party logos, or seals that claim a certification Init does not have.
