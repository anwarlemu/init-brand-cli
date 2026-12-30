import { writeFileSync } from 'node:fs';
const R = 359.341 / 200;
const logo = (box, lockup = 'horizontal', align = 'center') => ({ type: 'logo', lockup, color: '$mark', box, align });
const T = (slot, face, size, leading, x, top, w, o = {}) => ({ type: 'text', slot, face, size, leading, x, top, w, color: '$ink', ...o });
const I = (slot, face, size, leading, gap = 0, o = {}) => ({ type: 'text', slot, face, size, leading, gap, color: '$ink', ...o });
const S = (box, items, o = {}) => ({ type: 'stack', box, items, ...o });
const RIBBON = (box, route = 'lead', o = {}) => ({ type: 'ribbon', id: 'ribbon', route, scheme: '$scheme', box, ...o });
const STAMP = (n, box, tone, lean, o = {}) => ({ type: 'stamp', id: `stamp-${n}`, title: `stamp-${n}`, tone, scheme: 'dark', lean, box, flat: true, over: [1, 2, 3, 4, 5, 6].map((k) => `stamp-${k}`).filter((k) => k !== `stamp-${n}`), ...o });
const DRAW = (art, box, o = {}) => ({ type: 'drawing', id: 'drawing', art, box, ink: '$ink', paper: '$paper', ...o });
const night = { ink: 'white', mark: 'white', ground: 'night', paper: 'night', scheme: 'dark' };
const light = { ink: 'night', mark: 'ink', ground: 'white', paper: 'white', scheme: 'light' };
const blue = { ink: 'white', mark: 'white', ground: 'blue', paper: 'blue', scheme: 'dark' };
const one = { white: { ink: 'white', mark: 'white', ground: 'none', paper: 'none', scheme: 'dark' }, ink: { ink: 'night', mark: 'ink', ground: 'none', paper: 'none', scheme: 'light' } };
const BODY = 'Init takes on complex IT work and finds problems before they reach your team.';
const LINE = 'Great infrastructure is invisible.';
const CONFIRM = 'Confirm against the print vendor’s template for the exact blank before ordering.';
const posterOf = (id, w, h, source) => {
  const k = w / 18;
  const v = h / 24;
  return { id, name: `Poster, ${w} by ${h} in`, size: [w, h], bleed: 0.125, safe: 0.5, method: 'digital or offset print', source,
    variants: { night, light, blue },
    layers: {
      blue: [DRAW('lock', [1.2 * k, 1.2 * k, 15.6 * k, 11 * v]), S([1.2 * k, 13 * v, 15.6 * k, 7.6 * v], [I('headline', 'display', 2.1 * k, 2.35 * k, 0, { maxLines: 3 }), I('body', 'body', 0.44 * k, 0.64 * k, 0.9 * k, { w: 11 * k, maxLines: 4 })], { valign: 'bottom' }), logo([1.2 * k, h - 2.2 * k, 1.8 * k, 1 * k], 'horizontal', 'left'), T('url', 'label', 0.26 * k, 0.36 * k, w - 7.2 * k, h - 1.55 * k, 6 * k, { align: 'right', maxLines: 1 })],
      default: [RIBBON([-0.125, -0.125, w + 0.25, h + 0.25]), S([1.2 * k, 12 * v, 15.6 * k, 8.6 * v], [I('headline', 'display', 2.1 * k, 2.35 * k, 0, { maxLines: 3 }), I('body', 'body', 0.44 * k, 0.64 * k, 0.9 * k, { w: 11 * k, maxLines: 4 })], { valign: 'bottom' }), logo([1.2 * k, h - 2.2 * k, 1.8 * k, 1 * k], 'horizontal', 'left'), T('url', 'label', 0.26 * k, 0.36 * k, w - 7.2 * k, h - 1.55 * k, 6 * k, { align: 'right', maxLines: 1 })],
    },
    slots: { headline: '{tagline}', body: BODY, url: '{domain}' }, required: ['headline'] };
};
const STICKERS = { 'stamp-1': 'IT security', 'stamp-2': 'Access', 'stamp-3': 'Devices', 'stamp-4': 'Licenses' };
const items = [
  { id: 'cap-front', name: 'Cap front panel', size: [4, 1.75], bleed: 0, safe: 0.125, method: 'embroidery',
    source: 'Common front embroidery area on a structured six-panel cap: 4 by 1.75 in. Embroidery is thread, so one color per file and no bleed. ' + CONFIRM,
    variants: { ...one }, layers: [logo([0.95, 0.29, 2.1, 1.17])] },
  { id: 'tee-front', name: 'T-shirt front', size: [12, 16], bleed: 0, safe: 0.5, method: 'DTG or screen print',
    source: 'Common adult tee front print area: 12 by 16 in (DTG standard). Garment prints are not trimmed, so no bleed; keep art inside the safe area. ' + CONFIRM,
    variants: { ...one }, layers: [logo([1, 1, 2.2, 1.22], 'horizontal', 'left')] },
  { id: 'tee-back', name: 'T-shirt back', size: [12, 16], bleed: 0, safe: 0.5, method: 'DTG or screen print',
    source: 'Common adult tee back print area: 12 by 16 in (DTG standard). No bleed. ' + CONFIRM,
    variants: { ...one },
    layers: [DRAW('lock', [2, 0.8, 8, 8]), S([1, 9.6, 10, 4.4], [I('headline', 'display', 1.3, 1.46, 0, { maxLines: 3 })]), T('url', 'label', 0.24, 0.32, 1, 15, 6, { maxLines: 1 })],
    slots: { headline: LINE, url: '{domain}' }, required: ['headline'] },
  { id: 'hoodie-front', name: 'Hoodie front', size: [12, 10], bleed: 0, safe: 0.5, method: 'DTG or screen print',
    source: 'Pullover hoodie front, above the pouch pocket: 12 by 10 in is a common area (vendors range from 11.5 by 11.5 to 12 by 12 in). No bleed. ' + CONFIRM,
    variants: { ...one }, layers: [logo([3, 3.3, 6, 6 / R])] },
  { id: 'tote', name: 'Tote bag', size: [12, 14], bleed: 0, safe: 0.5, method: 'screen print or DTG',
    source: 'Print area on a standard 15 by 16 in canvas tote: 12 by 14 in is common. No bleed. ' + CONFIRM,
    variants: { ...one }, layers: [DRAW('servers', [1.5, 0.8, 9, 8.6]), logo([4.6, 10.8, 2.8, 2.8 / R])] },
  { id: 'mug-wrap', name: 'Mug wrap, 11 oz', size: [9, 3.5], bleed: 0.125, safe: 0.25, method: 'sublimation',
    source: '11 oz mug wrap: 9 by 3.5 in is a common print area (vendors range from 8.5 to 9.5 in wide), with 0.125 in bleed for the full wrap. The lettering sits on one side of the handle, the drawing on the other. ' + CONFIRM,
    variants: { night, light, blue }, layers: { blue: [logo([0.6, 1.2, 2, 2 / R], 'horizontal', 'left'), DRAW('key', [5.6, 0.3, 2.9, 2.9])], default: [RIBBON([-0.125, -0.125, 9.25, 3.75]), logo([0.6, 2.1, 1.6, 1.6 / R], 'horizontal', 'left')] } },
  { id: 'sticker', name: 'Sticker, die-cut', size: [3, 1.75], bleed: 0.125, safe: 0.125, method: 'die-cut vinyl',
    source: 'Die-cut sticker 3 by 1.75 in, cut along the rectangle (CutContour path in the SVG, a spot line the cutter reads; it is not printed), 0.125 in bleed past the cut and 0.125 in safe inside it. ' + CONFIRM,
    cut: { radius: 0 }, variants: { blue, night, light }, layers: [logo([0.85, 0.51, 1.3, 1.3 / R])] },
  posterOf('poster', 18, 24, 'Standard 18 by 24 in poster with 0.125 in bleed on every side and a 0.5 in safe margin. ' + CONFIRM),
  posterOf('poster-11x17', 11, 17, 'Standard 11 by 17 in poster with 0.125 in bleed and a 0.5 in safe margin; the 18 by 24 layout scaled to it. ' + CONFIRM),
  posterOf('poster-24x36', 24, 36, 'Standard 24 by 36 in poster with 0.125 in bleed and a 0.5 in safe margin; the 18 by 24 layout scaled to it. ' + CONFIRM),
  { id: 'socks', name: 'Socks, leg panel', size: [3.5, 7], bleed: 0.125, safe: 0.25, method: 'sublimation',
    source: 'Crew sock leg panel, one side: 3.5 by 7 in is a common sublimation area (print twice for a pair, or mirror for the outside faces); 0.125 in bleed. ' + CONFIRM,
    variants: { night, light, blue }, layers: { blue: [logo([1, 2.9, 1.5, 1.5 / R])], default: [RIBBON([-0.125, -0.125, 3.75, 7.25]), logo([1, 5.6, 1.5, 1.5 / R])] } },
  { id: 'sticker-sheet', name: 'Sticker sheet, letter', size: [8.5, 11], bleed: 0.125, safe: 0.25, method: 'kiss-cut vinyl sheet',
    source: 'A letter-size kiss-cut sheet with six stickers (four stamps, the lettering and the mark), 0.125 in bleed. The cut lines come from the vendor\u2019s template; this file is the art. ' + CONFIRM,
    variants: { light, night },
    layers: [STAMP(1, [0.75, 0.6, 3.1, 3.97], 'blue', 0), STAMP(2, [4.65, 0.6, 3.1, 3.97], 'cream', 0), STAMP(3, [0.75, 4.9, 3.1, 3.97], 'ink', 0), STAMP(4, [4.65, 4.9, 3.1, 3.97], 'beige', 0), logo([1.4, 9.35, 1.8, 1]), logo([5.65, 9.3, 1.1, 1.1], 'mark')],
    slots: STICKERS },
  { id: 'notebook-cover', name: 'Notebook cover, A5', size: [5.83, 8.27], bleed: 0.125, safe: 0.25, method: 'digital print',
    source: 'A5 notebook cover (5.83 by 8.27 in) with 0.125 in bleed; the ribbon crosses the top, the lettering sits low. ' + CONFIRM,
    variants: { night, light, blue }, layers: { blue: [DRAW('servers', [0.9, 1.1, 4, 4]), logo([0.6, 7, 1.3, 1.3 / R], 'horizontal', 'left')], default: [RIBBON([-0.125, -0.125, 6.08, 8.52]), logo([0.6, 7, 1.3, 1.3 / R], 'horizontal', 'left')] } },
  { id: 'lanyard', name: 'Lanyard strap, 36 by 0.75 in', size: [36, 0.75], bleed: 0.0625, safe: 0.06, method: 'dye sublimation',
    source: 'A 36 by 0.75 in sublimated lanyard strap, the lettering repeated every 6 in, 1/16 in bleed. Vendors fold and stitch the ends, so 1 in stays clear at each end. ' + CONFIRM,
    variants: { blue, night, light }, layers: [1, 7, 13, 19, 25, 31].map((x, i) => ({ ...logo([x + 2.4, 0.155, 0.79, 0.44]), id: i ? `logo-${i + 1}` : 'logo' })) },
];
writeFileSync(process.argv[2], JSON.stringify({
  $comment: 'Merch print files only (no mockups). Each item: trim size and bleed and safe area in inches with its source or convention, the variants it takes (night, light and blue: full color on a ground; white and ink: one color on a clear ground, for garments), and layouts in inches from the trim. Files are SVG at physical size and PNG at 300 dpi (--dpi). Written by scripts/assets/gen-merch.mjs.',
  dpi: 300,
  items,
}, null, 1) + '\n');
console.log(items.length, 'items');
