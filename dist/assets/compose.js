import { brand, packageRoot } from '../lib/brand.js';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { suggest } from '../lib/names.js';
import { blockRects, gridOf } from '../design/index.js';
import { assetTheme, assetThemes, drawScene, groundsOf, logoBox, mainTheme } from './scene.js';
import { findTemplate, sceneFor } from './templates.js';
import { ROUTES, SKIES } from './ribbon.js';
import { DRAWINGS } from './threads.js';
import { zonesOf } from './sizes.js';
import { faces } from '../image/fonts.js';
import { blockHeight, wrap } from '../image/text.js';
export const COMPOSE_THEMES = assetThemes();
const LOCKUPS = ['horizontal', 'mark'];
const ALIGN = ['left', 'center', 'right'];
const VALIGN = ['top', 'center', 'bottom'];
const TONES = ['blue', 'cream', 'ink', 'beige'];
export const BLOCKS = [
    { type: 'headline', names: ['title', 'heading', 'head', 'statement'], kind: 'text', description: 'DM Sans 400 at the display step with tight tracking; `rest` runs on after it in the soft color.', copy: [{ id: 'text', required: true }, { id: 'rest' }], options: [{ id: 'size', range: [12, 400] }, { id: 'align', values: ALIGN }, { id: 'valign', values: VALIGN }], span: { cols: 10, rows: 3 }, place: 'left', sample: { text: 'Your next IT hire is AI.' } },
    { type: 'body', names: ['text', 'paragraph', 'copy', 'line'], kind: 'text', description: 'Running copy in DM Sans, in the soft color.', copy: [{ id: 'text', required: true }], options: [{ id: 'size', range: [10, 120] }, { id: 'align', values: ALIGN }, { id: 'valign', values: VALIGN }], span: { cols: 8, rows: 2 }, place: 'left', sample: { text: 'Finds problems before they reach your team.' } },
    { type: 'eyebrow', names: ['label', 'kicker', 'overline'], kind: 'text', description: 'A short label over a headline, in sentence case.', copy: [{ id: 'text', required: true }], options: [{ id: 'align', values: ALIGN }, { id: 'valign', values: VALIGN }], span: { cols: 6, rows: 1 }, place: 'top-left', sample: { text: 'Root cause' } },
    { type: 'badge', names: ['tag', 'chip', 'filter'], kind: 'text', description: 'A word or two on a small square fill with one cut corner.', copy: [{ id: 'text', required: true }], options: [{ id: 'align', values: ALIGN }], span: { cols: 4, rows: 1 }, place: 'top-left', sample: { text: 'New' } },
    { type: 'logo', names: ['lockup', 'mark', 'logomark', 'wordmark', 'square'], kind: 'logo', description: 'The lettering (horizontal) or the mark, white or ink by the ground.', copy: [], options: [{ id: 'lockup', values: LOCKUPS }, { id: 'align', values: ALIGN }, { id: 'tone', values: ['white', 'ink', 'color'] }], span: { cols: 4, rows: 1 }, place: 'top-left' },
    { type: 'picture', names: ['image', 'photo', 'creative', 'screenshot'], kind: 'picture', description: 'A picture, square-cornered. `frame` sets it in an app window: a thin line and one cut corner. Without a picture it is a quiet fill, to look at a layout.', copy: [], image: {}, options: [{ id: 'treatment', values: ['plain', 'frame'] }, { id: 'geometry' }], span: { cols: 6, rows: 6 }, place: 'right', under: true },
    { type: 'ribbon', names: ['threads', 'band', 'wave', 'ribbons'], kind: 'art', description: 'The ribbon of threads with its grain, over its cells: `route` is the way it runs, `sky` sets it on one of the site\'s gradients, `day` takes the day colors. Keep words off the band.', copy: [], options: [{ id: 'route', values: ROUTES }, { id: 'sky', values: ['none', ...SKIES] }, { id: 'day', values: ['true', 'false'] }, { id: 'seed', range: [0, 9999] }, { id: 'geometry' }], span: { cols: 12, rows: 12 }, place: 'center', under: true },
    { type: 'sky', names: ['gradient', 'dusk', 'dawn'], kind: 'art', description: 'One of the site\'s gradients over its cells, without the ribbon.', copy: [], options: [{ id: 'sky', values: SKIES }], span: { cols: 12, rows: 12 }, place: 'center', under: true },
    { type: 'stamp', names: ['perforated', 'postage', 'use-case'], kind: 'panel', description: 'A perforated stamp: a title, a thread drawing and a line. The drawing follows the words unless `art` names one.', copy: [{ id: 'title', required: true }, { id: 'text' }], options: [{ id: 'art', values: ['auto', ...DRAWINGS] }, { id: 'tone', values: TONES }, { id: 'lean', range: [-6, 6] }], span: { cols: 4, rows: 6 }, place: 'right', sample: { title: 'IT security', text: 'Renews certificates before they expire.' } },
    { type: 'drawing', names: ['object', 'thread-art', 'illustration', 'seal', 'line-art'], kind: 'art', description: 'A thread drawing on the ground: an object (lock, key, laptop, licenses, servers), a wave (voice, field, peak), the curl or a seal (swirl, net, rays). `parts` takes your own object as JSON.', copy: [], options: [{ id: 'art', values: DRAWINGS }, { id: 'turn', range: [-180, 180] }, { id: 'parts' }], span: { cols: 5, rows: 6 }, place: 'right' },
    { type: 'card', names: ['panel', 'plan', 'box', 'tile'], kind: 'panel', description: 'A panel with a thin line and one cut corner: a title, a line, a list and a button, each optional.', copy: [{ id: 'title' }, { id: 'text' }, { id: 'items' }, { id: 'cta' }], options: [{ id: 'align', values: ALIGN }, { id: 'valign', values: VALIGN }], span: { cols: 6, rows: 6 }, place: 'center', sample: { title: 'Only company laptops can sign in', text: '14 people on the field team would be locked out.', cta: 'Apply' } },
    { type: 'stat', names: ['number', 'figure', 'metric'], kind: 'text', description: 'A figure at the display step over a line of text in the soft color.', copy: [{ id: 'value', required: true }, { id: 'label' }], options: [{ id: 'align', values: ALIGN }, { id: 'valign', values: VALIGN }], span: { cols: 4, rows: 3 }, place: 'center', sample: { value: '39', label: 'certificates renewed before they expired' } },
    { type: 'quote', names: ['testimonial', 'review'], kind: 'text', description: 'A quote, with the name and the role under it (Acme in samples, never a real person).', copy: [{ id: 'text', required: true }, { id: 'name' }, { id: 'role' }], options: [{ id: 'align', values: ALIGN }, { id: 'valign', values: VALIGN }], span: { cols: 10, rows: 5 }, place: 'center', sample: { text: 'The queue is empty by Monday noon.', name: 'Sam Lee', role: 'IT manager, Acme' } },
    { type: 'list', names: ['bullets', 'points', 'features', 'steps'], kind: 'text', description: 'Lines of DM Sans, one per item (separate them with |).', copy: [{ id: 'items', required: true }], options: [{ id: 'align', values: ALIGN }, { id: 'valign', values: VALIGN }], span: { cols: 6, rows: 4 }, place: 'left', sample: { items: 'Look up the new hire.|Create the account.|Reserve a laptop.' } },
    { type: 'button', names: ['cta', 'action'], kind: 'key', description: 'The button: the blue fill (white on the blue theme) and one cut corner.', copy: [{ id: 'text', required: true }], options: [{ id: 'align', values: ALIGN }, { id: 'valign', values: VALIGN }], span: { cols: 4, rows: 1 }, place: 'bottom-left', sample: { text: 'Get early access' } },
    { type: 'code', names: ['snippet', 'terminal'], kind: 'panel', description: 'Code in DM Mono on a panel.', copy: [{ id: 'text', required: true }], span: { cols: 8, rows: 3 }, place: 'center', sample: { text: 'npx acme init' } },
    { type: 'chart', names: ['graph', 'bars', 'donut'], kind: 'art', description: 'Bars, a line or a donut from your numbers ("Mon 12, Tue 18"), in the chart colors.', copy: [{ id: 'data', required: true }], options: [{ id: 'type', values: ['bar', 'line', 'donut'] }], span: { cols: 6, rows: 4 }, place: 'right', sample: { data: 'Mon 12, Tue 18, Wed 30, Thu 26' } },
    { type: 'table', names: ['grid-table', 'comparison'], kind: 'text', description: 'Rows of cells (cells split by |, rows by a new line), the first row as the head, thin lines between.', copy: [{ id: 'rows', required: true }], span: { cols: 10, rows: 4 }, place: 'center', sample: { rows: 'Team|Today|After the change\nFinance|Signs in|Signs in\nField team|Signs in|Locked out' } },
    { type: 'divider', names: ['rule', 'hairline', 'line-break'], kind: 'art', description: 'A thin line across its cells.', copy: [], span: { cols: 12, rows: 1 }, place: 'center' },
    { type: 'icon', names: ['glyph', 'symbol'], kind: 'art', description: 'A Phosphor icon (the library\'s set) in the regular weight.', copy: [], options: [{ id: 'name' }], span: { cols: 1, rows: 1 }, place: 'top-left' },
];
const themeOf = (doc) => assetTheme(doc.theme);
const box = (r) => [r.x, r.y, r.w, r.h];
const opt = (doc, id, key) => doc.options[`${id}.${key}`];
const str = (v, fallback) => (typeof v === 'string' && v ? v : fallback);
const num = (v, fallback) => (typeof v === 'number' ? v : typeof v === 'string' && v.trim() && !Number.isNaN(Number(v)) ? Number(v) : fallback);
const geometryOf = (doc, id) => {
    const v = opt(doc, id, 'geometry');
    if (typeof v !== 'string' || !v.trim())
        return undefined;
    let g;
    try {
        g = JSON.parse(v);
    }
    catch {
        throw new Error(`${id}.geometry is not a window (it is JSON a template writes).`);
    }
    const sx = g.W0 ? doc.size.width / g.W0 : 1;
    const sy = g.H0 ? doc.size.height / g.H0 : 1;
    const k = Math.max(sx, sy);
    const at = (b) => (b ? [b[0] * sx, b[1] * sy, b[2] * sx, b[3] * sy] : undefined);
    return { ...g, window: at(g.window), box: at(g.box), b: g.b ? [g.b[0] * sx - (g.b[2] * (k - sx)) / 2, g.b[1] * sy - (g.b[3] * (k - sy)) / 2, g.b[2] * k, g.b[3] * k] : undefined, shift: g.shift !== undefined ? g.shift * k : undefined, quad: g.quad?.map((p) => [p[0] * sx, p[1] * sy]), split: g.split !== undefined ? g.split * k : undefined };
};
function dataOf(text) {
    return text.split(/[,\n]/).map((p) => p.trim()).filter(Boolean).map((p) => {
        const m = /^(.*?)\s*(-?\d+(?:\.\d+)?)\s*%?$/.exec(p);
        if (!m)
            throw new Error(`The chart takes a label and a number for each point ("Mon 12, Tue 18"), not "${p}".`);
        return { label: m[1].trim(), value: Number(m[2]), raw: p };
    });
}
let glyphs;
function iconPath(name, x, y, s) {
    glyphs ??= JSON.parse(readFileSync(join(packageRoot, 'build', 'glyphs.json'), 'utf8'));
    const paths = glyphs[name];
    if (!paths) {
        const near = suggest(name, Object.keys(glyphs));
        throw new Error(`There is no Phosphor icon "${name}".${near.length ? ` Did you mean ${near.join(' or ')}?` : ' Names are as on phosphoricons.com, like magnifying-glass or arrow-right.'}`);
    }
    return paths.map((d) => scalePath(d, x, y, s / 256)).join('');
}
function scalePath(d, x, y, k) {
    const tokens = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
    let cmd = '';
    let i = 0;
    const out = [];
    const counts = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 };
    while (i < tokens.length) {
        const t = tokens[i];
        if (/[a-zA-Z]/.test(t)) {
            cmd = t;
            i++;
            if (i === 1 && t === 'm') {
                const [mx, my] = [Number(tokens[i]), Number(tokens[i + 1])];
                i += 2;
                out.push(`M${(x + mx * k).toFixed(2)} ${(y + my * k).toFixed(2)}`);
                cmd = 'l';
                if (i >= tokens.length || /[a-zA-Z]/.test(tokens[i]))
                    continue;
                out.push('l');
            }
            else
                out.push(cmd);
            if (cmd.toLowerCase() === 'z')
                continue;
        }
        const lower = cmd.toLowerCase();
        const abs = cmd !== lower;
        const n = counts[lower] ?? 2;
        const vals = tokens.slice(i, i + n).map(Number);
        i += n;
        const mapped = vals.map((v, j) => {
            if (lower === 'a') {
                if (j === 2 || j === 3 || j === 4)
                    return v;
                if (j < 2)
                    return v * k;
                return abs ? (j === 5 ? x + v * k : y + v * k) : v * k;
            }
            if (lower === 'h')
                return abs ? x + v * k : v * k;
            if (lower === 'v')
                return abs ? y + v * k : v * k;
            return abs ? (j % 2 === 0 ? x + v * k : y + v * k) : v * k;
        });
        out.push(mapped.map((v) => (Number.isInteger(v) ? String(v) : v.toFixed(2))).join(' '));
    }
    return out.join(' ');
}
export function windowLayers(id, at, u, th, index) {
    const bar = Math.min(48 * u, at[3] * 0.16);
    const line = Math.max(1, 1.5 * u);
    return [
        { type: 'panel-box', id: `${id}-frame`, box: at, fill: th.card, stroke: th.edge },
        { type: 'rect', id: `${id}-bar`, box: [at[0] + line, at[1] + bar, at[2] - 2 * line, line], fill: th.line, over: [`${id}-frame`] },
        { type: 'photo', id, box: [at[0] + line, at[1] + bar + line, at[2] - 2 * line, at[3] - bar - 2 * line], index, over: [`${id}-frame`] },
    ];
}
export function unitOf(W, H) {
    const r = W / H;
    if (r > 2.4)
        return Math.min(H / 500, W / 1200) ** 0.5;
    if (r > 1.2)
        return Math.min(W / 1200, H / 630);
    return W / 1080;
}
function composeScene(doc, photosIn, floor, fitted = {}) {
    const W = doc.size.width;
    const H = doc.size.height;
    const u0 = unitOf(W, H);
    const u = u0;
    const fl = (px) => Math.max(floor, px);
    const th = themeOf(doc);
    const plate = { fill: th.action, color: th.actionFg };
    const layers = [];
    const extra = [];
    const photos = [];
    let pictureCount = 0;
    let placeholders = false;
    const text = (id, slot, face, size, leading, o = {}) => ({ type: 'text', id, slot, face, size, leading, color: th.fg, ...o });
    const stackAt = (r, items, align, valign) => {
        const last = [...items].reverse().find((i) => 'size' in i);
        const drop = valign === 'top' || !last ? 0 : last.size * 0.3;
        return { type: 'stack', box: [r.x, r.y, r.w, r.h - drop], align: align, valign: valign, items };
    };
    for (const { block: b, rect: r } of blockRects(doc)) {
        const id = b.id;
        const align = str(opt(doc, id, 'align'), 'left');
        const valign = str(opt(doc, id, 'valign'), 'top');
        const lines = (size, leading) => Math.max(1, Math.floor((r.h - size * 0.3) / leading) + 1);
        switch (b.type) {
            case 'headline': {
                const s = fitted[id] ?? num(opt(doc, id, 'size'), Math.min(88 * u, r.h * 0.9));
                layers.push(stackAt(r, [text(id, `${id}.text`, 'display', s, s * 1.12, { maxLines: lines(s, s * 1.12), min: fitted[id] ?? Math.max(16 * u, s * 0.5), pinned: fitted[id] !== undefined, rest: `${id}.rest`, restColor: th.soft })], align, valign));
                break;
            }
            case 'body': {
                const s = fitted[id] ?? fl(num(opt(doc, id, 'size'), 30 * u));
                layers.push(stackAt(r, [text(id, `${id}.text`, 'body', s, s * 1.5, { maxLines: lines(s, s * 1.5), color: th.soft, ...(fitted[id] !== undefined ? { min: s, pinned: true } : {}) })], align, valign));
                break;
            }
            case 'eyebrow': {
                const s = fl(24 * u);
                layers.push(stackAt(r, [text(id, `${id}.text`, 'label', s, s * 1.34, { maxLines: lines(s, s * 1.34), tracking: 0, caps: brand().type.caps, color: th.accent })], align, valign));
                break;
            }
            case 'badge': {
                const h = Math.min(r.h, 42 * u);
                layers.push({ type: 'button', id, slot: `${id}.text`, box: [r.x, r.y + (r.h - h) / 2, Math.min(r.w, 72 * u), h], size: fl(22 * u), fill: th.inset, color: th.fg, align: align });
                break;
            }
            case 'logo': {
                const lockup = str(opt(doc, id, 'lockup'), 'horizontal');
                const tone = str(opt(doc, id, 'tone'), '');
                layers.push({ type: 'logo', id, lockup, color: ['white', 'ink', 'color'].includes(tone) ? tone : th.mark, box: box(r), align: align, ...(tone === 'auto' ? { tone: 'auto' } : {}) });
                break;
            }
            case 'picture': {
                const g = geometryOf(doc, id);
                const treatment = str(opt(doc, id, 'treatment'), 'plain');
                const index = pictureCount++;
                const photo = photosIn.find((p) => p.slot === id);
                if (photo)
                    photos[index] = photo;
                else
                    placeholders = true;
                const at = g?.box ?? box(r);
                if (g?.quad)
                    layers.push({ type: 'panel', id, quad: g.quad, index, bleeds: true });
                else if (treatment === 'frame') {
                    layers.push(...windowLayers(id, at, u, th, index));
                }
                else
                    layers.push({ type: 'photo', id, box: at, index, ...(g?.bleeds ? { bleeds: true } : {}) });
                break;
            }
            case 'ribbon':
            case 'sky': {
                const g = geometryOf(doc, id);
                const grid = doc.grid ?? { cols: 12, rows: 12 };
                const x0 = b.at.col === 0 ? 0 : r.x;
                const y0 = b.at.row === 0 ? 0 : r.y;
                const x1 = b.at.col + b.at.cols >= grid.cols ? W : r.x + r.w;
                const y1 = b.at.row + b.at.rows >= grid.rows ? H : r.y + r.h;
                const at = g?.box ?? [x0, y0, x1 - x0, y1 - y0];
                const sky = str(opt(doc, id, 'sky'), b.type === 'sky' ? 'dusk' : 'none');
                if (sky !== 'none' && !SKIES.includes(sky))
                    throw new Error(`The sky is ${SKIES.join(', ')} (not "${sky}").`);
                if (b.type === 'sky') {
                    layers.push({ type: 'sky', id, sky, scheme: th.scheme, box: at });
                    break;
                }
                const route = str(opt(doc, id, 'route'), 'lead');
                if (th.action !== 'blue' && sky === 'none')
                    throw new Error('The ribbon runs on the dark and light grounds. On this theme use a drawing or a stamp, or give the ribbon a sky.');
                if (!ROUTES.includes(route))
                    throw new Error(`The ribbon runs ${ROUTES.join(', ')} (not "${route}").`);
                layers.push({ type: 'ribbon', id, box: at, route: g?.route ?? route, ...(g?.route || opt(doc, id, 'route') ? {} : { spare: 'rise' }), scheme: th.scheme, day: String(opt(doc, id, 'day')) === 'true', ...(sky !== 'none' ? { sky } : {}), ...(g?.scale ? { scale: g.scale } : {}), seed: num(opt(doc, id, 'seed'), 0) });
                break;
            }
            case 'stamp': {
                const k = Math.min(r.w / 428, r.h / 548);
                const at = [r.x + (r.w - 428 * k) / 2, r.y + (r.h - 548 * k) / 2, 428 * k, 548 * k];
                const art = str(opt(doc, id, 'art'), 'auto');
                layers.push({ type: 'stamp', id, box: at, title: `${id}.title`, ...(doc.copy[`${id}.text`]?.trim() ? { text: `${id}.text` } : {}), tone: str(opt(doc, id, 'tone'), th.stamp), scheme: th.scheme, lean: num(opt(doc, id, 'lean'), 0), ...(art === 'auto' ? {} : { art }) });
                break;
            }
            case 'drawing': {
                const parts = opt(doc, id, 'parts');
                let art = str(opt(doc, id, 'art'), 'lock');
                if (typeof parts === 'string' && parts.trim()) {
                    try {
                        art = JSON.parse(parts);
                    }
                    catch {
                        throw new Error(`${id}.parts is not JSON: a list such as [{"slab":{"w":160,"h":100,"d":60}}].`);
                    }
                }
                layers.push({ type: 'drawing', id, art, box: box(r), ink: th.fg, paper: th.ground, turn: opt(doc, id, 'turn') === undefined ? undefined : (num(opt(doc, id, 'turn'), 0) * Math.PI) / 180 });
                break;
            }
            case 'card': {
                const pad = Math.min(44 * u, r.w * 0.09);
                const items = [
                    { type: 'text', id: `${id}-title`, slot: `${id}.title`, face: 'display', size: 40 * u, leading: 40 * 1.14 * u, maxLines: 2, color: th.fg },
                    { type: 'text', id: `${id}-text`, slot: `${id}.text`, face: 'body', size: fl(24 * u), leading: fl(24 * u) * 1.5, maxLines: 3, gap: 36 * u, color: th.soft },
                    { type: 'list', id: `${id}-items`, slot: `${id}.items`, face: 'body', size: fl(24 * u), leading: fl(24 * u) * 1.5, maxLines: 2, gap: 44 * u, itemGap: 28 * u, color: th.fg },
                    { type: 'button', id: `${id}-cta`, slot: `${id}.cta`, h: Math.max(76 * u, fl(22 * u) * 2.6), w: Math.min(216 * u, r.w - 2 * pad), size: fl(22 * u), gap: 48 * u, align: align, ...plate },
                ];
                layers.push({ type: 'stack', box: box(r), valign: valign, align: align, items: [{ type: 'card', id, w: r.w, pad, fill: th.card, items }] });
                break;
            }
            case 'stat':
                layers.push(stackAt(r, [text(id, `${id}.value`, 'display', Math.min(200 * u, r.h * 0.5, r.w * 0.5), Math.min(200 * u, r.h * 0.5, r.w * 0.5) * 1.14, { maxLines: 1, min: 24 * u }), text(`${id}-label`, `${id}.label`, 'body', fl(24 * u), fl(24 * u) * 1.5, { gap: 24 * u + Math.min(200 * u, r.h * 0.5, r.w * 0.5) * 0.16, maxLines: 3, color: th.soft })], align, valign));
                break;
            case 'quote': {
                const s = fitted[id] ?? 72 * u;
                layers.push(stackAt(r, [text(id, `${id}.text`, 'display', s, s * 1.14, { maxLines: lines(30 * u, 30 * 1.14 * u), min: Math.min(s, 30 * u) }), text(`${id}-name`, `${id}.name`, 'body', fl(24 * u), fl(24 * u) * 1.4, { gap: 68 * u, maxLines: 1 }), text(`${id}-role`, `${id}.role`, 'body', fl(24 * u), fl(24 * u) * 1.34, { gap: (doc.copy[`${id}.name`]?.trim() ? 24 : 68) * u, maxLines: 1, tracking: 0, caps: brand().type.caps, color: th.soft })], align, valign));
                break;
            }
            case 'list':
                layers.push(stackAt(r, [{ type: 'list', id, slot: `${id}.items`, face: 'body', size: fl(28 * u), leading: fl(28 * u) * 1.45, maxLines: 2, itemGap: 34 * u, color: th.fg }], align, valign));
                break;
            case 'button':
                {
                    const bw = Math.min(r.w, 216 * u);
                    const bh = Math.max(Math.min(r.h, 76 * u), fl(22 * u) * 2.6);
                    const bx = align === 'right' ? r.x + r.w - bw : align === 'center' ? r.x + (r.w - bw) / 2 : r.x;
                    const by = valign === 'center' ? r.y + (r.h - bh) / 2 : valign === 'bottom' ? r.y + r.h - bh : r.y;
                    layers.push({ type: 'button', id, slot: `${id}.text`, box: [bx, by, bw, bh], size: fl(22 * u), align: align, ...plate });
                }
                break;
            case 'code': {
                const pad = Math.min(24 * u, r.w * 0.06);
                layers.push({ type: 'stack', box: box(r), valign: 'top', align: 'left', items: [{ type: 'card', id, w: r.w, pad, fill: th.card, items: [{ type: 'text', id: `${id}-text`, slot: `${id}.text`, face: 'code', size: fl(22 * u), leading: fl(22 * u) * 1.36, maxLines: Math.max(1, Math.floor((r.h - 2 * pad) / (fl(22 * u) * 1.36))), color: th.fg }] }] });
                break;
            }
            case 'divider':
                layers.push({ type: 'rect', id, box: [r.x, r.y + r.h / 2, r.w, Math.max(1, Math.round(u))], fill: th.line });
                break;
            case 'chart': {
                const data = dataOf(doc.copy[`${id}.data`] ?? '');
                if (!data.length)
                    break;
                const kind = str(opt(doc, id, 'type'), 'bar');
                const labelH = fl(18 * u) * 1.4 + 12 * u;
                const plot = { x: r.x, y: r.y, w: r.w, h: r.h - labelH };
                const max = Math.max(...data.map((d) => d.value), 1);
                const ds = [];
                const n = data.length;
                const step = plot.w / n;
                const labelRow = () => data.forEach((d, i) => layers.push({ type: 'text', id: `${id}-label-${i + 1}`, text: d.raw, face: 'body', size: fl(18 * u), leading: fl(18 * u) * 1.33, x: plot.x + step * i, top: plot.y + plot.h + 10 * u, w: step, align: 'center', maxLines: 1, color: th.soft }));
                if (kind === 'donut') {
                    const cx = r.x + r.w / 2;
                    const cy = r.y + (r.h - labelH) / 2;
                    const R = Math.min(r.w, r.h - labelH) / 2;
                    const total = data.reduce((s, d) => s + Math.max(0, d.value), 0) || 1;
                    const steps = [1, 2, 3, 4, 5, 6].map((n) => `${th.scheme}:data-${n}`);
                    let a0 = -Math.PI / 2;
                    data.forEach((d, i) => {
                        const a1 = a0 + (Math.max(0, d.value) / total) * Math.PI * 2;
                        const p = (a, rr) => `${(cx + rr * Math.cos(a)).toFixed(2)} ${(cy + rr * Math.sin(a)).toFixed(2)}`;
                        const large = a1 - a0 > Math.PI ? 1 : 0;
                        const ri = R * 0.62;
                        layers.push({ type: 'path', id: `${id}-slice-${i + 1}`, d: `M${p(a0, R)}A${R.toFixed(2)} ${R.toFixed(2)} 0 ${large} 1 ${p(a1, R)}L${p(a1, ri)}A${ri.toFixed(2)} ${ri.toFixed(2)} 0 ${large} 0 ${p(a0, ri)}Z`, fill: steps[i % steps.length] });
                        a0 = a1;
                    });
                    labelRow();
                    extra.push({ id, kind: 'art', box: r, ink: [{ x: cx - R, y: cy - R, w: 2 * R, h: 2 * R }], can: { move: true, hide: true } });
                    break;
                }
                if (kind === 'line') {
                    const pts = data.map((d, i) => [plot.x + step * (i + 0.5), plot.y + plot.h - (d.value / max) * plot.h]);
                    ds.push(`M${pts.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join('L')}`);
                    layers.push({ type: 'path', id: `${id}-line`, d: ds[0], stroke: `${th.scheme}:data-1`, strokeWidth: Math.max(2, 3 * u) });
                }
                else {
                    data.forEach((d, i) => {
                        const bh = (d.value / max) * plot.h;
                        const bx = plot.x + step * i + step * 0.15;
                        layers.push({ type: 'rect', id: `${id}-bar-${i + 1}`, box: [bx, plot.y + plot.h - bh, step * 0.7, bh], fill: i === n - 1 ? th.accent : th.inset });
                    });
                }
                labelRow();
                extra.push({ id, kind: 'art', box: r, ink: [plot], can: { move: true, hide: true } });
                break;
            }
            case 'table': {
                const rows = (doc.copy[`${id}.rows`] ?? '').split('\n').map((row) => row.split('|').map((c) => c.trim())).filter((row) => row.some(Boolean));
                if (!rows.length)
                    break;
                const cols = Math.max(...rows.map((row) => row.length));
                const rh = Math.min(r.h / rows.length, 64 * u);
                const cw = r.w / cols;
                rows.forEach((row, i) => {
                    const y = r.y + i * rh;
                    row.forEach((c, j) => {
                        if (!c)
                            return;
                        layers.push({ type: 'text', id: i === 0 && j === 0 ? id : `${id}-r${i + 1}c${j + 1}`, text: c, face: 'body', size: fl(22 * u), leading: fl(22 * u) * 1.3, x: r.x + j * cw, top: y + (rh - 16 * u) / 2, w: cw - 12 * u, maxLines: 1, color: i === 0 ? th.fg : th.soft });
                    });
                    if (i > 0)
                        layers.push({ type: 'rect', id: `${id}-rule-${i}`, box: [r.x, y, r.w, Math.max(1, Math.round(u))], fill: th.line });
                });
                break;
            }
            case 'icon': {
                const s = Math.min(r.w, r.h);
                const d = iconPath(str(opt(doc, id, 'name'), 'magnifying-glass'), r.x + (r.w - s) / 2, r.y + (r.h - s) / 2, s);
                layers.push({ type: 'path', id: `${id}-glyph`, d, fill: th.fg });
                extra.push({ id, kind: 'art', box: r, ink: [{ x: r.x + (r.w - s) / 2, y: r.y + (r.h - s) / 2, w: s, h: s }], can: { move: true, scale: [0.5, 2], hide: true } });
                break;
            }
        }
    }
    return { layers, extra, photos, placeholders };
}
export async function drawCompose(doc, pictures) {
    const W = doc.size.width;
    const H = doc.size.height;
    const th = themeOf(doc);
    const z = zonesOf(doc.size.id, W, H);
    const tagged = Object.entries(pictures).map(([slot, p]) => ({ ...p, slot }));
    const f = await faces();
    const fitted = {};
    const u = unitOf(W, H);
    for (const { block: b, rect: r } of blockRects(doc)) {
        if (b.type === 'quote') {
            const words = (doc.copy[`${b.id}.text`] ?? '').trim();
            if (!words)
                continue;
            const named = Boolean(doc.copy[`${b.id}.name`]?.trim());
            const role = Boolean(doc.copy[`${b.id}.role`]?.trim());
            const under = (named ? 80 * u : 0) + (role ? (named ? 50 : 80) * u : 0) + 12 * u;
            let size = Math.floor(72 * u);
            for (const low = Math.max(z.floor, 22 * u); size > low; size--) {
                const lines = wrap(f.heading, words, size, r.w, 0);
                if (lines.every((l) => l.length) && blockHeight(f.heading, lines, size, 1.14) + under <= r.h)
                    break;
            }
            fitted[b.id] = size;
            continue;
        }
        if (b.type !== 'headline' && b.type !== 'body')
            continue;
        const lead = (doc.copy[`${b.id}.text`] ?? '').trim();
        const rest = b.type === 'headline' ? (doc.copy[`${b.id}.rest`] ?? '').trim() : '';
        const words = lead && rest ? `${lead} ${rest}` : lead;
        if (!words || doc.layers[b.id]?.hidden)
            continue;
        const display = b.type === 'headline';
        const face = display ? f.heading : f.text;
        const ratio = display ? 1.14 : 1.5;
        const start = num(doc.options[`${b.id}.size`], display ? Math.min(56 * u, r.h * 0.9) : 24 * u) * (doc.layers[b.id]?.scale ?? 1);
        const low = Math.max(z.floor, display ? 16 * u : 12 * u);
        let size = Math.max(low, Math.floor(start));
        for (; size >= low; size--) {
            const lines = wrap(face, words, size, r.w, 0);
            const room = (doc.options[`${b.id}.valign`] ?? 'top') === 'top' ? r.h : r.h - size * 0.3;
            if (lines.every((l) => l.length) && blockHeight(face, lines, size, ratio) <= room + 0.5 && !lines.some((l) => !words.includes(l.split(' ')[0])))
                break;
        }
        if (size < low)
            throw new Error(`The ${b.id}'s words are too long for its cells: shorten them, or give it more cells (make it wider or taller).`);
        fitted[b.id] = size;
    }
    const { layers, extra, photos, placeholders } = composeScene(doc, tagged, z.floor, fitted);
    const g = gridOf(doc);
    const frame = [g.m, g.m, W - 2 * g.m, H - 2 * g.m];
    const drawn = await drawScene({ width: W, height: H, ground: th.ground, edge: th.edge, blank: th.inset, layers, slots: doc.copy, photos, placeholders, seed: doc.seed, texture: true, frame, unit: unitOf(W, H), floor: z.floor, edits: doc.layers });
    const reported = await groundsOf(drawn);
    const ids = new Set(reported.map((l) => l.id));
    return { drawn, layers: [...reported, ...extra.filter((l) => !ids.has(l.id))] };
}
const snap = (doc, b, grid, mode = 'near') => {
    const g = gridOf({ ...doc, grid });
    const c0 = g.cell({ col: 0, row: 0, cols: 1, rows: 1 });
    const c1 = g.cell({ col: 1, row: 1, cols: 1, rows: 1 });
    const sx = c1.x - c0.x;
    const sy = c1.y - c0.y;
    const R = Math.round;
    const [lo, hi, loR, hiR] = mode === 'words' ? [R, R, R, Math.ceil] : mode === 'words-up' ? [R, R, Math.floor, R] : mode === 'inside' ? [Math.ceil, Math.floor, Math.ceil, Math.floor] : [R, R, R, R];
    const col = Math.max(0, Math.min(grid.cols - 1, lo((b[0] - c0.x) / sx)));
    const row = Math.max(0, Math.min(grid.rows - 1, loR((b[1] - c0.y) / sy)));
    const end = Math.min(grid.cols, Math.max(col + 1, hi((b[0] + b[2] - c0.x + g.g) / sx)));
    const endR = Math.min(grid.rows, Math.max(row + 1, hiR((b[1] + b[3] - c0.y + g.g) / sy)));
    return { col, row, cols: end - col, rows: endR - row };
};
export function recipeFor(template, size, copy) {
    let t;
    try {
        t = findTemplate('image', template);
    }
    catch {
        return undefined;
    }
    const { scene, width, height, variant } = sceneFor(t, { size, slots: copy, placeholders: true });
    const grid = { cols: width >= height ? 24 : Math.max(8, Math.round((24 * width) / height)), rows: height >= width ? 24 : Math.max(8, Math.round((24 * height) / width)) };
    const doc = { size: { id: size, width, height }, grid };
    const blocks = [];
    const out = {};
    const options = {};
    const used = new Set();
    const idFor = (base) => {
        let id = base.replace(/[^a-z0-9-]/g, '-').replace(/^-+|-+$/g, '') || 'block';
        if (!/^[a-z]/.test(id))
            id = `b-${id}`;
        let n = id;
        for (let i = 2; used.has(n); i++)
            n = `${id}-${i}`;
        used.add(n);
        return n;
    };
    const full = { col: 0, row: 0, cols: grid.cols, rows: grid.rows };
    const slotsOf = scene.slots ?? {};
    const value = (slot) => (slot ? (slotsOf[slot] ?? '').trim() : '');
    const textBlock = (face) => (face === 'display' ? 'headline' : face === 'label' ? 'eyebrow' : 'body');
    const estimate = (it, w) => {
        const v = [value(it.slot), value(it.rest)].filter(Boolean).join(' ');
        const chars = v.length * it.size * (it.face === 'display' ? 0.52 : 0.5);
        const lines = Math.max(1, Math.ceil(chars / Math.max(1, it.w ?? w)));
        return lines * it.leading + it.size * 0.2;
    };
    const parts = [];
    for (const l of scene.layers) {
        if (l.type === 'text' && value(l.slot))
            parts.push([l.x, l.top - l.size * 0.3, l.w, estimate(l, l.w)]);
        else if (l.type === 'logo')
            parts.push(logoBox(l));
        else if ((l.type === 'button' || l.type === 'stamp' || l.type === 'stack') && ('slot' in l ? value(l.slot) : true))
            parts.push(l.box);
    }
    const area = gridOf(doc).cell({ col: 0, row: 0, cols: grid.cols, rows: grid.rows });
    const F = parts.length ? [Math.min(...parts.map((b) => b[0])), Math.min(...parts.map((b) => b[1])), Math.max(...parts.map((b) => b[0] + b[2])), Math.max(...parts.map((b) => b[1] + b[3]))] : [area.x, area.y, area.x + area.w, area.y + area.h];
    const kx = Math.min(1, area.w / Math.max(1, F[2] - F[0]));
    const ky = Math.min(1, area.h / Math.max(1, F[3] - F[1]));
    const ox = Math.max(area.x, Math.min(F[0], area.x + area.w - (F[2] - F[0]) * kx));
    const oy = Math.max(area.y, Math.min(F[1], area.y + area.h - (F[3] - F[1]) * ky));
    const map = (b) => [ox + (b[0] - F[0]) * kx, oy + (b[1] - F[1]) * ky, b[2] * kx, b[3] * ky];
    const corners = zonesOf(size, width, height).avoid.filter((q) => q.x <= 0 && q.w < width / 2 && q.h < height - 1);
    const place = (b, mode) => {
        const at = snap(doc, map(b), grid, mode);
        if (!mode?.startsWith('words'))
            return at;
        const cells = gridOf(doc);
        while (at.cols > 1 && corners.some((q) => {
            const r = cells.cell(at);
            return r.x < q.x + q.w + 8 && r.y + r.h > q.y && r.y < q.y + q.h;
        })) {
            at.col++;
            at.cols--;
        }
        return at;
    };
    for (const l of scene.layers) {
        if (l.type === 'ribbon' || l.type === 'sky') {
            const id = idFor(l.id ?? l.type);
            blocks.push({ id, type: l.type, at: full });
            if (l.sky)
                options[`${id}.sky`] = l.sky;
            if (l.type === 'ribbon') {
                if (typeof l.route === 'string' && !l.spare)
                    options[`${id}.route`] = l.route;
                if (l.day)
                    options[`${id}.day`] = true;
            }
            if (l.box || (l.type === 'ribbon' && (typeof l.route !== 'string' || l.scale)))
                options[`${id}.geometry`] = JSON.stringify({ W0: width, H0: height, box: l.box, ...(l.type === 'ribbon' && l.route && typeof l.route !== 'string' ? { route: l.route } : {}), ...(l.type === 'ribbon' && l.scale ? { scale: l.scale } : {}) });
        }
        else if (l.type === 'stamp' && value(l.title)) {
            const id = idFor(l.id ?? 'stamp');
            blocks.push({ id, type: 'stamp', at: place(l.box, 'near') });
            out[`${id}.title`] = value(l.title);
            if (value(l.text))
                out[`${id}.text`] = value(l.text);
            if (l.tone)
                options[`${id}.tone`] = l.tone;
            if (l.lean)
                options[`${id}.lean`] = l.lean;
            if (typeof l.art === 'string')
                options[`${id}.art`] = l.art;
        }
        else if (l.type === 'drawing') {
            const id = idFor(l.id ?? 'drawing');
            blocks.push({ id, type: 'drawing', at: place(l.box, 'near') });
            if (typeof l.art === 'string')
                options[`${id}.art`] = l.art;
            else
                options[`${id}.parts`] = JSON.stringify(l.art);
        }
        else if (l.type === 'photo' || l.type === 'split' || l.type === 'panel') {
            const id = idFor(l.id ?? `picture-${l.index + 1}`);
            const b = l.type === 'panel' ? [Math.min(...l.quad.map((p) => p[0])), Math.min(...l.quad.map((p) => p[1])), Math.max(...l.quad.map((p) => p[0])) - Math.min(...l.quad.map((p) => p[0])), Math.max(...l.quad.map((p) => p[1])) - Math.min(...l.quad.map((p) => p[1]))] : l.box;
            blocks.push({ id, type: 'picture', at: place(b) });
            options[`${id}.geometry`] = JSON.stringify({ W0: width, H0: height, ...(l.type === 'panel' ? { quad: l.quad } : { box: l.box, ...(l.bleeds ? { bleeds: true } : {}) }) });
        }
        else if (l.type === 'logo') {
            const id = idFor('logo');
            blocks.push({ id, type: 'logo', at: place(logoBox(l)) });
            options[`${id}.lockup`] = l.lockup;
            if (l.tone === 'auto')
                options[`${id}.tone`] = 'auto';
            if (l.align)
                options[`${id}.align`] = l.align;
        }
        else if (l.type === 'text' && value(l.slot)) {
            const id = idFor(l.slot);
            const h = estimate(l, l.w);
            blocks.push({ id, type: textBlock(l.face), at: place([l.x, l.top - l.size * 0.3, l.w, h], 'words') });
            out[`${id}.text`] = value(l.slot);
            if (l.face !== 'label')
                options[`${id}.size`] = Math.round(l.size * 10) / 10;
            if (l.align)
                options[`${id}.align`] = l.align;
        }
        else if (l.type === 'button' && value(l.slot)) {
            const id = idFor(l.slot);
            blocks.push({ id, type: 'button', at: place(l.box, 'words') });
            out[`${id}.text`] = value(l.slot);
            if (l.align)
                options[`${id}.align`] = l.align;
        }
        else if (l.type === 'stack') {
            const items = l.items.filter((i) => (i.type === 'card' ? i.items.some((c) => 'slot' in c && value(c.slot)) : value(i.slot)));
            const heights = items.map((i) => (i.type === 'card' ? i.items.reduce((s, c) => s + (c.gap ?? 0) + (c.type === 'button' ? c.h : 'slot' in c && value(c.slot) ? estimate(c, i.w - 2 * i.pad) : 0), 2 * i.pad) : i.type === 'button' ? i.h : estimate(i, i.w ?? l.box[2])));
            const gaps = items.map((i, k) => (k === 0 ? 0 : (i.gap ?? 0)));
            const total = heights.reduce((s, h, k) => s + h + gaps[k], 0);
            const k = total > l.box[3] ? l.box[3] / total : 1;
            let y = l.valign === 'bottom' ? l.box[1] + l.box[3] - total * k : l.valign === 'center' ? l.box[1] + (l.box[3] - total * k) / 2 : l.box[1];
            items.forEach((i, n) => {
                y += gaps[n] * k;
                const h = heights[n] * k;
                const w = i.type === 'card' ? i.w : i.w ?? l.box[2];
                const x = l.align === 'center' ? l.box[0] + (l.box[2] - w) / 2 : l.align === 'right' ? l.box[0] + l.box[2] - w : l.box[0];
                const b = [x, y, w, h];
                if (i.type === 'card') {
                    const id = idFor(i.id ?? 'card');
                    blocks.push({ id, type: 'card', at: place(b, 'words') });
                    for (const c of i.items) {
                        const v = 'slot' in c ? value(c.slot) : '';
                        if (!v)
                            continue;
                        const s = c.type === 'button' ? 'cta' : c.type === 'list' ? 'items' : c.face === 'display' ? 'title' : 'text';
                        out[`${id}.${s}`] = out[`${id}.${s}`] ? `${out[`${id}.${s}`]} ${v}` : v;
                    }
                }
                else if (i.type === 'button') {
                    const id = idFor(i.slot ?? 'button');
                    blocks.push({ id, type: 'button', at: place(b, 'words') });
                    out[`${id}.text`] = value(i.slot);
                    options[`${id}.align`] = l.align ?? 'left';
                }
                else if (i.type === 'list') {
                    const id = idFor(i.slot ?? 'list');
                    blocks.push({ id, type: 'list', at: place(b, 'words') });
                    out[`${id}.items`] = value(i.slot);
                }
                else {
                    const id = idFor(i.slot ?? 'text');
                    blocks.push({ id, type: textBlock(i.face), at: place(b, l.valign === 'bottom' ? 'words-up' : 'words') });
                    out[`${id}.text`] = value(i.slot);
                    const restSlot = i.rest;
                    if (restSlot && value(restSlot)) {
                        if (i.face === 'display')
                            out[`${id}.rest`] = value(restSlot);
                        else
                            out[`${id}.text`] = `${value(i.slot)} ${value(restSlot)}`;
                    }
                    if (i.face !== 'label')
                        options[`${id}.size`] = Math.round(i.size * 10) / 10;
                    options[`${id}.align`] = i.align ?? l.align ?? 'left';
                    if (l.valign && l.valign !== 'top')
                        options[`${id}.valign`] = l.valign;
                }
                y += h;
            });
        }
    }
    const theme = variant && COMPOSE_THEMES[variant] ? variant : mainTheme();
    return { blocks, copy: out, grid, theme, options };
}
