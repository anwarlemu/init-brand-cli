import { readFileSync, writeFileSync } from 'node:fs';
const TAG = '{tagline}';
const DIM = '$soft';
const H = { xl: [120, 132], l: [96, 108], m: [80, 90], h1: [64, 74], h2: [44, 54], h4: [32, 42] };
const T = { body: [28, 42], small: [24, 36], label: [20, 28] };
const logo = (o = {}) => ({ type: 'logo', lockup: 'horizontal', color: '$mark', box: [96, 84, 107.8, 60], align: 'left', corner: 'top-left', ...o });
const I = (slot, face, size, leading, gap = 0, o = {}) => ({ type: 'text', slot, face, size, leading, gap, ...o });
const S = (box, items, o = {}) => ({ type: 'stack', box, items, ...o });
const P = (index, box, o = {}) => ({ type: 'photo', index, box, ...o });
const RIBBON = (route = 'lead', o = {}) => ({ type: 'ribbon', id: 'ribbon', route, ...(route === 'lead' ? { spare: 'rise' } : {}), scheme: '$scheme', ...o });
const SKY = (sky) => ({ type: 'sky', id: 'sky', sky, scheme: '$scheme' });
const STAMP = (n, box, tone, lean) => ({ type: 'stamp', id: `stamp-${n}`, title: `stamp-${n}`, tone, scheme: '$scheme', lean, box, over: [1, 2, 3, 4, 5].map((k) => `stamp-${k}`).filter((k) => k !== `stamp-${n}`) });
const ROW = (x, y, h) => [[1, 'blue', -2], [2, 'cream', 1.6], [3, 'ink', -1], [4, 'beige', 2.4], [5, 'blue', -1.6]].map(([n, tone, lean], i) => STAMP(n, [x + i * (h * 0.763), y, (h * 428) / 548, h], tone, lean));
const DRAW = (art, box, o = {}) => ({ type: 'drawing', id: 'drawing', art, box, ink: '$accent', paper: '$ground', ...o });
const label = () => ({ type: 'text', slot: 'label', face: 'label', size: T.label[0], leading: T.label[1], x: 1224, top: 104, w: 600, align: 'right', maxLines: 1, min: 14, corner: 'top-right', color: DIM });
const head = (slot, step, gap = 0, o = {}) => I(slot, 'display', H[step][0], H[step][1], gap, { color: '$fg', ...o });
const text = (slot, gap = 0, o = {}) => I(slot, 'body', T.body[0], T.body[1], gap, { color: DIM, ...o });
const small = (slot, gap = 0, o = {}) => I(slot, 'label', T.label[0], T.label[1], gap, { color: DIM, ...o });
const BUTTON = { type: 'button', slot: 'cta', w: 240, h: 72, size: 24, fill: '$action', color: '$actionFg' };
const D = { width: 1920, height: 1080, frame: [96, 96, 1728, 888], unit: 1.333 };
const QUOTE = [head('quote', 'h1', 0, { maxLines: 5 }), I('name', 'body', T.body[0], T.body[1], 48, { maxLines: 1, color: '$fg' }), small('role', 8, { maxLines: 2 })];
const NUM = (n, x, y) => [{ type: 'panel-box', id: `box-${n}`, kind: 'button', box: [x, y, 56, 56], fill: '$action' }, { type: 'text', id: `n-${n}`, slot: `n-${n}`, text: String(n), face: 'medium', size: 26, leading: 34, x, top: y + 19, w: 56, align: 'center', color: '$actionFg', over: [`box-${n}`] }];
const WINDOW = (box) => [{ type: 'panel-box', id: 'window', box, fill: '$card', stroke: '$edge', over: ['ribbon', 'sky'] }, { type: 'rect', id: 'bar', box: [box[0] + 2, box[1] + 56, box[2] - 4, 2], fill: '$line', over: ['window', 'ribbon', 'sky'] }, P(0, [box[0] + 2, box[1] + 58, box[2] - 4, box[3] - 60], { id: 'picture', over: ['window', 'ribbon', 'sky'] })];
const WORDS = { 'stamp-1': 'IT security: Renews certificates before they expire.', 'stamp-2': 'Access: Lets people back in, day or night.', 'stamp-3': 'Devices: Sets up laptops before day one.', 'stamp-4': 'Licenses: Frees the seats nobody uses.', 'stamp-5': 'Servers: Moves everything off, then shuts it down.' };
const slides = [
  { id: 'cover', group: 'cover', name: 'Cover, ribbon', source: 'The home page opening: the ribbon with the words at the foot left', description: 'The ribbon, the lettering top left, the title and a line at the foot left.', themes: 2,
    slots: { headline: TAG, body: 'Init takes on complex IT work and finds problems before they reach your team.' }, required: ['headline'],
    layers: [RIBBON(), logo(), S([96, 420, 1150, 564], [head('headline', 'xl', 0, { maxLines: 3 }), text('body', 72, { w: 820, maxLines: 3 })], { valign: 'bottom' })] },
  { id: 'cover-stamps', group: 'cover', name: 'Cover, stamps', source: 'The use case section: leaning stamps on the dusk gradient', description: 'A title over a row of five stamps on the dusk gradient.', themes: 2,
    slots: { headline: 'What you can hand to Init.', ...WORDS }, required: ['headline', ...Object.keys(WORDS)],
    layers: [SKY('dusk'), logo(), S([96, 200, 1400, 220], [head('headline', 'l', 0, { maxLines: 2 })]), ...ROW(86, 520, 450)] },
  { id: 'cover-stamp', group: 'cover', name: 'Cover, large stamp', source: 'The closing stamp in the footer', description: 'A stamp the size of the slide with the curl of threads, the lettering and the title.', themes: 2,
    slots: { headline: 'Great infrastructure is invisible.', body: '' }, required: ['headline'],
    layers: [SKY('close'), { type: 'stamp', id: 'cover', art: 'curl', sheet: '$cover', ink: '$coverInk', scheme: '$scheme', box: [64, 64, 1792, 952], required: true }, logo({ box: [160, 152, 125.8, 70], over: ['cover'] }), S([160, 420, 1200, 500], [head('headline', 'xl', 0, { maxLines: 3 }), text('body', 72, { maxLines: 2 })], { valign: 'bottom', over: ['cover'] })] },
  { id: 'section', group: 'content', name: 'Section', source: 'The numbered sections of the home page', description: 'A section opener: a short label and the title at the foot left, with the ribbon at the side.', themes: 2,
    slots: { kicker: 'Change management', headline: 'Dry run every change before it goes live.' }, required: ['headline'],
    layers: [RIBBON('side'), logo(), S([96, 300, 1240, 684], [small('kicker', 0, { maxLines: 1, color: '$accent' }), head('headline', 'l', 56, { maxLines: 4 })], { valign: 'bottom' })] },
  { id: 'statement', group: 'content', name: 'Statement', source: 'The section heads of the home page', description: 'One statement and a line on a plain ground.', themes: 3,
    slots: { headline: 'Fixes it like an engineer, before the next ticket.', body: 'It renews the other 39 before they expire, so your team never gets those tickets.', label: '' }, required: ['headline'],
    layers: [logo(), label(), S([96, 240, 1500, 744], [head('headline', 'l', 0, { maxLines: 4 }), text('body', 72, { w: 900, maxLines: 4 })], { valign: 'bottom' })] },
  { id: 'bullets', group: 'content', name: 'Bullets', source: 'The three states of the ITSM section', description: 'A title on the left and up to six points on the right.', themes: 3,
    slots: { headline: 'How Init works.', items: 'Works in Teams and Slack | Uses the apps you already have | Asks before it changes anything | Keeps a record of every step', label: '' }, required: ['headline', 'items'],
    layers: [logo(), label(), S([96, 240, 700, 744], [head('headline', 'h1', 0, { maxLines: 4 })], { valign: 'top' }), S([960, 240, 864, 744], [{ type: 'list', slot: 'items', face: 'body', size: 40, leading: 56, w: 864, itemGap: 64, maxLines: 2, min: 26, color: '$fg' }], { valign: 'bottom' })] },
  { id: 'steps', group: 'content', name: 'Steps', source: 'The numbered product sections (1, 2, 3)', description: 'A title and three numbered steps in columns.', themes: 3,
    slots: { headline: 'Hand Init a runbook, like any new hire.', 'step-1': 'Describe the job in a sentence.', 'step-2': 'Init drafts the runbook with your scripts and logins.', 'step-3': 'You read it and publish it.', label: '' }, required: ['headline', 'step-1', 'step-2', 'step-3'],
    layers: [logo(), label(), S([96, 240, 1300, 300], [head('headline', 'h1', 0, { maxLines: 2 })]), { type: 'rect', id: 'rule', box: [96, 620, 1728, 2], fill: '$line' }, ...[0, 1, 2].flatMap((n) => [...NUM(n + 1, 96 + n * 592, 670), S([96 + n * 592, 766, 500, 220], [text(`step-${n + 1}`, 0, { maxLines: 4, color: '$fg' })])])] },
  { id: 'stat', group: 'content', name: 'Figure', source: 'The figures in the home page copy and the voice wave on its stamps', description: 'One figure at the largest step and what it means, with the wave of threads.', themes: 3,
    slots: { value: '39', body: 'certificates renewed before they expired.', label: '' }, required: ['value'],
    layers: [DRAW('voice', [984, 176, 936, 760], { id: 'wave', fade: 'left' }), logo(), label(), S([96, 300, 860, 684], [head('value', 'xl', 0, { maxLines: 1, size: 300, leading: 312 }), text('body', 96, { maxLines: 3, size: 36, leading: 50, color: '$fg', w: 700 })], { valign: 'bottom' })] },
  { id: 'quote', group: 'content', name: 'Quote', source: 'The curl of threads in the footer', description: 'A quote with the name and role, beside the curl of threads or your portrait.', themes: 3, photos: 1, minPhotos: 0,
    slots: { quote: 'The queue is empty by Monday noon.', name: 'Sam Lee', role: 'IT manager, Acme' }, required: ['quote'],
    layers: [{ ...DRAW('curl', [1380, 0, 540, 760]), when: 'no-pictures' }, P(0, [1296, 240, 528, 744], { id: 'picture', when: 'pictures' }), logo(), S([96, 260, 1080, 724], [head('quote', 'm', 0, { maxLines: 6 }), I('name', 'medium', T.body[0], T.body[1], 88, { maxLines: 1, color: '$fg' }), text('role', 28, { maxLines: 1 })], { valign: 'bottom' })] },
  { id: 'image', group: 'content', name: 'App window', source: 'The app windows beside each section', description: 'Your picture in an app window on the right, a title and a line on the left, with the ribbon behind.', themes: 2, photos: 1, minPhotos: 1,
    slots: { headline: 'Dry run every change before it goes live.', body: 'Init tries the change on a copy of your company first and shows you who it would affect.' }, required: ['headline'],
    layers: [RIBBON('side'), logo(), ...WINDOW([840, 160, 984, 760]), S([96, 240, 660, 744], [head('headline', 'h1', 0, { maxLines: 5 }), text('body', 60, { maxLines: 6 })], { valign: 'bottom' })] },
  { id: 'agenda', group: 'content', name: 'Agenda', source: 'The section heads and thin lines of the site', description: 'A title on the left and the items on the right at the heading step.', themes: 3,
    slots: { headline: 'Agenda', items: 'What Init does | How it signs in | What it asks first | Your questions', label: '' }, required: ['headline', 'items'],
    layers: [logo(), label(), S([96, 240, 700, 744], [head('headline', 'l', 0, { maxLines: 2 })]), S([960, 240, 864, 744], [{ type: 'list', slot: 'items', face: 'display', size: H.h1[0], leading: H.h1[1], w: 864, itemGap: 72, maxLines: 2, min: 30, color: '$fg' }], { valign: 'bottom' })] },
  { id: 'timeline', group: 'content', name: 'Timeline', source: 'The ITSM section: states on thin lines', description: 'A title, then up to four steps on a line, each a short label and a sentence.', themes: 3,
    slots: { headline: 'The first month.', 'when-1': 'Week 1', 'step-1': 'Connect your identity provider and your ticket queue.', 'when-2': 'Week 2', 'step-2': 'Init answers access requests in Teams or Slack.', 'when-3': 'Week 4', 'step-3': 'Your runbooks run on their own, with approvals.', 'when-4': '', 'step-4': '', label: '' }, required: ['headline', 'step-1'],
    layers: [logo(), label(), S([96, 240, 1500, 260], [head('headline', 'h1', 0, { maxLines: 2 })]), { type: 'rect', id: 'rule', box: [96, 600, 1728, 2], fill: '$line' }, ...[0, 1, 2, 3].map((n) => S([96 + n * 444, 640, 396, 340], [small(`when-${n + 1}`, 0, { maxLines: 1, color: '$accent' }), text(`step-${n + 1}`, 32, { maxLines: 5, color: '$fg' })]))] },
  { id: 'team', group: 'content', name: 'Team', source: 'The square, unrounded pictures of the site', description: 'A title and up to four people: a picture each (yours), the name and the role.', themes: 3, photos: 4, minPhotos: 1,
    slots: { headline: 'The team.', 'name-1': 'Sam Lee', 'role-1': 'IT manager', 'name-2': 'Alex Kim', 'role-2': 'Security', 'name-3': 'Jo Park', 'role-3': 'Support', 'name-4': 'Max Reed', 'role-4': 'Systems', label: '' }, required: ['headline', 'name-1'],
    layers: [logo(), label(), S([96, 216, 1500, 100], [head('headline', 'h1', 0, { maxLines: 1 })]), ...[0, 1, 2, 3].map((n) => P(n, [96 + n * 440, 360, 408, 460], { id: `picture-${n + 1}` })), ...[0, 1, 2, 3].map((n) => S([96 + n * 440, 848, 408, 130], [I(`name-${n + 1}`, 'medium', T.body[0], T.body[1], 0, { maxLines: 1, color: '$fg' }), text(`role-${n + 1}`, 26, { maxLines: 1, size: 24, leading: 34 })]))] },
  { id: 'comparison', group: 'content', name: 'Comparison', source: 'The panels of the change management section', description: 'A title and two panels side by side, each a heading and its points.', themes: 3,
    slots: { headline: 'Who does what.', 'left-title': 'Init', 'left-items': 'Drafts the runbook | Tries it on a copy | Shows who it affects', 'right-title': 'Your team', 'right-items': 'Reads the draft | Approves the change | Keeps the record', label: '' }, required: ['headline'],
    layers: [logo(), label(), S([96, 216, 1500, 100], [head('headline', 'h1', 0, { maxLines: 1 })]), ...['left', 'right'].map((side, n) => S([96 + n * 880, 400, 848, 584], [{ type: 'card', id: `${side}-card`, w: 848, pad: 72, fill: '$card', items: [head(`${side}-title`, 'h2', 0, { maxLines: 1 }), { type: 'list', slot: `${side}-items`, face: 'body', size: 32, leading: 46, itemGap: 40, gap: 84, maxLines: 2, min: 22, color: DIM }] }], { valign: 'bottom' }))] },
  { id: 'image-grid', group: 'content', name: 'Image grid', source: 'The integration grid: square tiles with small gaps', description: 'A title and up to six pictures in a grid (yours).', themes: 3, photos: 6, minPhotos: 1,
    slots: { headline: 'From the product.', label: '' }, required: ['headline'],
    layers: [logo(), label(), S([96, 216, 1500, 100], [head('headline', 'h1', 0, { maxLines: 1 })]), ...[0, 1, 2, 3, 4, 5].map((n) => P(n, [96 + (n % 3) * 582, 360 + Math.floor(n / 3) * 318, 564, 300], { id: `picture-${n + 1}` }))] },
  { id: 'qa', group: 'content', name: 'Questions', source: 'The seals of the trust panel', description: 'The questions slide: a large title, a line and the address, with a seal of threads.', themes: 3,
    slots: { headline: 'Questions?', body: 'Ask us anything about access, approvals or your data.', url: '{domain}' }, required: ['headline'],
    layers: [DRAW('net', [1080, 180, 720, 720]), logo(), S([96, 300, 900, 600], [head('headline', 'xl', 0, { maxLines: 1 }), text('body', 72, { maxLines: 3, w: 760 })], { valign: 'bottom' }), { type: 'text', slot: 'url', face: 'label', size: 24, leading: 34, x: 96, top: 956, w: 800, maxLines: 1, min: 16, color: DIM }] },
  { id: 'closing', group: 'content', name: 'Closing', source: 'The sign-up section: the words over the evening gradient', description: 'The last slide: a statement, a line, and the button over the ribbon.', themes: 2,
    slots: { headline: 'What would you give Init on day one?', body: 'Bring a project your IT team has been meaning to get to.', cta: 'Get early access' }, required: ['headline'],
    layers: [RIBBON('lead'), logo(), S([96, 380, 1150, 604], [head('headline', 'l', 0, { maxLines: 3 }), text('body', 72, { w: 820, maxLines: 3 }), { ...BUTTON, gap: 72 }], { valign: 'bottom' })] },
];
const { themes } = JSON.parse(readFileSync(new URL('../../brand/assets/palette.json', import.meta.url), 'utf8'));
const ALL = ['top-left', 'top', 'top-right', 'bottom-left', 'bottom', 'bottom-right'];
const PLACES = { 'cover-stamps': ALL.slice(0, 3), section: ['top-left', 'top', 'top-right', 'bottom-right'], bullets: ALL.filter((a) => a !== 'bottom'), stat: ['top-left', 'top', 'top-right', 'bottom-left'], quote: ALL.filter((a) => a !== 'top-right'), image: ['top-left', 'bottom-left'], agenda: ALL.filter((a) => a !== 'bottom'), 'image-grid': ALL.slice(0, 3), qa: ['top-left', 'top', 'top-right', 'bottom'] };
const out = slides.map(({ layers, themes: n, ...t }) => ({ ...t, logoAnchors: PLACES[t.id] ?? ALL, variants: Object.fromEntries(['dark', 'light', 'blue'].slice(0, n).map((k) => [k, themes[k]])), sizes: { slide: { ...D, layers } } }));
writeFileSync(process.argv[2], JSON.stringify({ $comment: 'Deck slides at 1920 by 1080: the ribbon, the stamps and the closing stamp as covers, and content slides by the same rules (DM Sans 400 at the display steps, copy in the soft color, thin lines, panels with one cut corner, the blue button). Colors with a dollar sign come from the theme drawn. A deck is a list of slides: `deck --input deck.json` with { "slides": [{ "type": "cover", "headline": "..." }] }. Written by scripts/assets/gen-deck.mjs.', templates: out }, null, 1) + '\n');
console.log(out.length, 'slides');
