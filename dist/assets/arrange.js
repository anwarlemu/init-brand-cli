import { gridOf } from '../design/compose.js';
const WORDS = [
    ['card', ['pricing card', 'plan card', 'price card', 'card', 'pricing', 'plan', 'price', 'offer']],
    ['pictures', ['photos', 'photo', 'images', 'image', 'pictures', 'picture', 'creatives', 'creative', 'screenshots', 'screenshot', 'photo grid', 'photo row', 'rail', 'strips']],
    ['headline', ['headline', 'title', 'heading', 'head']],
    ['body', ['supporting line', 'supporting', 'subhead', 'body', 'line', 'text', 'copy', 'description']],
    ['eyebrow', ['label', 'eyebrow', 'kicker', 'badge', 'tag']],
    ['stat', ['stat', 'figure', 'number', 'metric', 'result']],
    ['quote', ['quote', 'testimonial', 'review']],
    ['list', ['features', 'feature list', 'list', 'bullets', 'points']],
    ['stamps', ['stamps', 'stamp', 'stamp row']],
    ['chart', ['chart', 'graph', 'bars']],
    ['button', ['button', 'cta', 'call to action']],
    ['logo', ['logo', 'lockup', 'wordmark']],
];
const COUNTS = { one: 1, two: 2, three: 3, four: 4, a: 1, pair: 2 };
function partOf(text) {
    const t = ` ${text.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim()} `;
    let kind;
    let at = Infinity;
    for (const [k, words] of WORDS)
        for (const w of words) {
            const i = t.indexOf(` ${w} `);
            if (i >= 0 && (i < at || (i === at && kind === undefined))) {
                kind = k;
                at = i;
            }
        }
    if (!kind)
        throw new Error(`Layout: "${text.trim()}" names no part. Name one of: headline, supporting line, label, stat, quote, pricing card, features, stamps, photos, chart, button, logo (with left, right, center, top, bottom, big or small).`);
    const n = /\b(\d)\b/.exec(t)?.[1];
    const word = Object.keys(COUNTS).find((w) => t.includes(` ${w} `) && w !== 'a');
    const align = / left /.test(t) ? 'left' : / right /.test(t) ? 'right' : / (center|centre|centered|middle) /.test(t) ? 'center' : undefined;
    return { kind, count: n ? Number(n) : word ? COUNTS[word] : / (row|grid) /.test(t) && kind === 'pictures' ? 3 : undefined, align, big: / (big|bigger|large|larger|huge|hero) /.test(t), small: / (small|smaller|little) /.test(t) };
}
export function parseLayout(lines) {
    return lines
        .map((l) => l.replace(/^[-*\d.)\s]+/, '').trim())
        .filter(Boolean)
        .map((line) => {
        const pin = /\b(at the )?(top|first)\b/i.test(line) && !/\btop (left|right)\b/i.test(line) ? undefined : undefined;
        void pin;
        const parts = line.split(/,|;|\bnext to\b|\bbeside\b|\band then\b/i).map((s) => s.trim()).filter(Boolean).map(partOf);
        const p = line.toLowerCase();
        return { parts, pin: /\b(bottom|foot|footer|at the end)\b/.test(p) ? 'bottom' : /\b(top|header)\b/.test(p) ? 'top' : undefined };
    });
}
const has = (b, f) => Boolean(b.copy[f]?.trim());
function partsOf(b, stamps) {
    const out = [];
    if (has(b, 'label'))
        out.push({ kind: 'eyebrow' });
    if (has(b, 'headline'))
        out.push({ kind: 'headline' });
    if (has(b, 'supporting'))
        out.push({ kind: 'body' });
    if (has(b, 'stat'))
        out.push({ kind: 'stat' });
    if (has(b, 'quote'))
        out.push({ kind: 'quote' });
    const card = has(b, 'plan') || has(b, 'offer');
    if (card)
        out.push({ kind: 'card' });
    else if (has(b, 'features'))
        out.push({ kind: stamps ? 'stamps' : 'list' });
    if (b.images.length)
        out.push({ kind: 'pictures', count: Math.min(3, b.images.length) });
    if (has(b, 'cta') && !card)
        out.push({ kind: 'button' });
    return out;
}
const TEXT = ['eyebrow', 'headline', 'body'];
const FLEX = ['pictures', 'chart', 'stamps'];
export function arrangements(b, size, W, H, opts) {
    const F = W / H > 1.2 && H > 400 ? 2 : 1;
    const R = F * Math.max(4, Math.min(24, Math.round((12 * H) / W)));
    const grid = { cols: 12, rows: R };
    const G = gridOf({ size: { id: size, width: W, height: H }, grid });
    const g = G.g;
    const cell0 = G.cell({ col: 0, row: 0, cols: 1, rows: 1 });
    const rowPx = cell0.h + g;
    const u = W / H > 1.2 ? Math.min(W / 1200, H / 630) : W / 1080;
    const rowsFor = (px) => Math.max(1, Math.ceil((px * u - g) / rowPx));
    const out = [];
    if (b.layout?.length) {
        const groups = parseLayout(b.layout);
        const named = new Set(groups.flatMap((x) => x.parts.map((p) => p.kind)));
        const rest = partsOf(b, named.has('stamps')).filter((p) => !named.has(p.kind) && !(p.kind === 'button' && named.has('card')));
        const extra = rest.filter((p) => p.kind !== 'button').map((p) => ({ parts: [p] }));
        const button = rest.find((p) => p.kind === 'button');
        const footLine = groups.find((x) => x.parts.length === 1 && x.parts[0].kind === 'button' && (x.pin === 'bottom' || x === groups[groups.length - 1]));
        const body = groups.filter((x) => x !== footLine);
        const foot = footLine ?? (button ? { parts: [button] } : undefined);
        const a = build('asked', 'the brief\'s layout', [...body, ...extra], foot, 'left', true);
        if (a)
            out.push(a);
        return out;
    }
    const parts = partsOf(b, Boolean(opts.stamps));
    const button = parts.find((p) => p.kind === 'button');
    const body = parts.filter((p) => p.kind !== 'button');
    if (H / W < 0.3 && H < 300 && has(b, 'headline'))
        return [strip(Boolean(button))];
    const stacked = build('stacked', 'stacked, left', body.map((p) => ({ parts: [p] })), button && { parts: [button] }, 'left', false);
    if (stacked)
        out.push(stacked);
    const centered = build('centered', 'centered', body.map((p) => ({ parts: [{ ...p, align: 'center' }] })), button && { parts: [{ ...button, align: 'center' }] }, 'center', false);
    if (centered && !(opts.ribbon && W / H <= 1.2 && body.some((p) => p.kind === 'stamps')))
        out.push(centered);
    const words = body.filter((p) => TEXT.includes(p.kind));
    const shows = body.filter((p) => !TEXT.includes(p.kind));
    if (shows.length && words.length && W / H > 0.55 && (shows[0].kind !== 'stamps' || W / H > 1.2)) {
        const split = build('split', 'two columns', [{ parts: [{ kind: 'headline', count: -1 }, ...shows.slice(0, 1)] }, ...shows.slice(1).map((p) => ({ parts: [p] }))], button && { parts: [button] }, 'left', false, words);
        if (split)
            out.push(split);
    }
    return out;
    function strip(button) {
        const tiny = H < 80;
        const cols = button ? (tiny ? 8 : 9) : 12;
        const from = tiny ? 2 : 3;
        const size = tiny ? 13 : Math.round(Math.min(H * 0.27, 48));
        const blocks = [
            { id: 'logo', type: 'logo', at: { col: 0, row: 1, cols: tiny ? 1 : 2, rows: Math.max(1, R - 2) } },
            { id: 'headline', type: 'headline', at: { col: from, row: 0, cols: cols - from, rows: R } },
        ];
        const copy = { 'headline.text': b.copy.headline.trim() };
        if (button) {
            blocks.push({ id: 'button', type: 'button', at: { col: cols, row: 0, cols: 12 - cols, rows: R } });
            copy['button.text'] = b.copy.cta.trim();
        }
        return {
            id: 'row',
            name: 'one row',
            grid,
            blocks,
            copy,
            options: { 'logo.lockup': tiny ? 'mark' : 'horizontal', 'headline.size': size, 'headline.valign': 'center', ...(button ? { 'button.valign': 'center', 'button.align': 'right' } : {}) },
            pictures: {},
            draws: button ? ['headline', 'cta'] : ['headline'],
            asked: false,
        };
    }
    function build(id, name, groupsIn, foot, align, asked, column) {
        for (const z of [1, 0.86, 0.74, 0.62, 0.5]) {
            const made = lay(id, name, groupsIn, foot, align, asked, z, column);
            if (made)
                return made;
        }
        return undefined;
    }
    function lay(id, name, groupsIn, foot, align, asked, z, column) {
        const blocks = [];
        const copy = {};
        const options = {};
        const pictures = {};
        const draws = new Set();
        const ids = new Map();
        const idFor = (base) => {
            const n = (ids.get(base) ?? 0) + 1;
            ids.set(base, n);
            return n === 1 ? base : `${base}-${n}`;
        };
        let images = [...b.images];
        const wide = W / H > 1.2;
        const story = H / W > 1.6;
        const logoPart = groupsIn.flatMap((x) => x.parts).find((p) => p.kind === 'logo');
        const logoAsked = logoPart ? groupsIn.find((x) => x.parts.includes(logoPart))?.pin : undefined;
        const groups = groupsIn.map((x) => ({ ...x, parts: x.parts.filter((p) => p.kind !== 'logo') })).filter((x) => x.parts.length);
        const side = opts.ribbon && wide && align === 'left' && !groups.some((x) => x.parts.length > 1 || !TEXT.includes(x.parts[0].kind));
        const band = opts.ribbon && !wide;
        const logoFoot = logoAsked === 'bottom';
        const stamped = groups.some((x) => x.parts.some((p) => p.kind === 'stamps'));
        const bandRows = band ? Math.max(2, Math.round(R * (stamped ? 0.24 : 0.36))) : 0;
        const top0 = (logoFoot ? 0 : F) + bandRows;
        const statement = Boolean(opts.statement && has(b, 'headline') && has(b, 'supporting'));
        const end = R - (foot || logoFoot ? F : 0) - (stamped && foot && R > 12 ? 1 : 0);
        const HEAD = wide ? 76 : 108;
        const BODY = wide ? 26 : 32;
        const heightOf = (p, cols) => {
            const k = p.big ? 1.3 : p.small ? 0.8 : 1;
            const w = (cols / 12) * (W / u - 140);
            const lines = (text, size) => Math.max(1, Math.ceil(((text?.length ?? 20) * size * 0.5) / w + 0.1));
            const span = (own) => Math.min(cols, own);
            switch (p.kind) {
                case 'eyebrow': return rowsFor(28);
                case 'headline': {
                    const s = HEAD * k * z;
                    const at = Math.floor((w * 12) / cols);
                    return rowsFor(Math.max(1, Math.ceil(((statement ? `${b.copy.headline} ${b.copy.supporting}` : b.copy.headline).length * s * 0.52) / ((at * span(widthOf(p))) / 12) + (statement ? 0.45 : 0.1))) * s * 1.12 + 12);
                }
                case 'body': return statement ? 0 : rowsFor(Math.ceil(((b.copy.supporting?.length ?? 20) * BODY * 0.5) / (((W / u - 140) * span(widthOf(p))) / 12) + 0.1) * BODY * 1.5 + (asked ? 8 : 36));
                case 'stat': return rowsFor(220 * k);
                case 'quote': return rowsFor(lines(b.copy.quote, 44 * k) * 50 * k + 96);
                case 'card': {
                    const items = (b.copy.features ?? '').split('|').filter((s) => s.trim()).length;
                    return rowsFor(40 + 44 + 56 + (has(b, 'offer') ? 48 : 0) + items * 44 + (has(b, 'cta') ? 104 : 0) + 40);
                }
                case 'list': {
                    const items = (b.copy.features ?? '').split('|').filter((s) => s.trim()).length;
                    return rowsFor(items * 44);
                }
                case 'stamps': return rowsFor(wide ? 330 : 400);
                case 'pictures': return rowsFor((opts.rail ? 420 : p.big ? 460 : 300) * (story ? 1.2 : 1));
                case 'chart': return rowsFor(300);
                case 'button': return F;
                default: return 1;
            }
        };
        const colHeight = column ? column.reduce((s, p) => s + heightOf(p, 6), 0) + Math.max(0, column.length - 1) * 0 : 0;
        const rowsOf = (x) => Math.max(...x.parts.map((p) => (p.count === -1 ? colHeight : heightOf(p, Math.floor(12 / x.parts.length)))));
        const need = groups.map(rowsOf);
        for (let i = need.length - 1; i >= 0; i--)
            if (need[i] === 0) {
                need.splice(i, 1);
                groups.splice(i, 1);
            }
        let room = end - top0;
        let air = !logoFoot && !band ? 1 : 0;
        let gap = 1;
        const wordy = (i) => groups[i]?.parts.length === 1 && TEXT.includes(groups[i].parts[0].kind);
        const after = (i) => (i >= groups.length - 1 ? 0 : !asked && wordy(i) && wordy(i + 1) ? 0 : gap);
        const total = () => need.reduce((s, n, i) => s + n + after(i), 0);
        if (total() + air <= room)
            room -= air;
        else
            air = 0;
        if (total() > room)
            gap = 0;
        for (let i = groups.length - 1; i >= 0 && total() > room; i--)
            if (groups[i].parts.some((p) => FLEX.includes(p.kind)))
                need[i] = Math.max(groups[i].parts.some((p) => p.kind === 'stamps') ? 4 * F : 2, need[i] - (total() - room));
        if (total() > room)
            return undefined;
        let spare = room - total();
        const flex = need.findIndex((_, i) => groups[i].parts.some((p) => FLEX.includes(p.kind)));
        if (flex >= 0 && align === 'left' && !asked) {
            const grow = Math.min(spare, Math.round(rowsFor(560) - need[flex]));
            if (grow > 0) {
                need[flex] += grow;
                spare -= grow;
            }
        }
        const firstBottom = groups.findIndex((x) => x.pin === 'bottom');
        let row = top0 + air + (align === 'center' && !asked ? Math.floor(spare / 2) : 0);
        const low = !asked && align === 'left' && groups.every((x) => x.parts.every((p) => p.count === -1 || !FLEX.includes(p.kind)));
        if (low)
            row += spare;
        const between = asked && firstBottom < 0 && groups.length > 1 ? Math.floor(spare / groups.length) : 0;
        groups.forEach((x, i) => {
            if (i > 0)
                row += between;
            if (i === firstBottom || (firstBottom < 0 && i === groups.length - 1 && align === 'left' && !asked && !low && groups.length > 1 && groups[i].parts.some((p) => FLEX.includes(p.kind) || p.kind === 'card')))
                row += spare;
            const h = need[i];
            let col = 0;
            const n = x.parts.length;
            const span = Math.floor(12 / n);
            x.parts.forEach((p, j) => {
                const cols = n === 1 ? widthOf(p) : span;
                const c0 = n === 1 ? (p.align === 'center' || (align === 'center' && p.align !== 'left' && p.align !== 'right') ? Math.floor((12 - cols) / 2) : p.align === 'right' ? 12 - cols : 0) : j * span + (j === n - 1 ? 12 - span * n : 0);
                place(p, { col: c0, row, cols: n === 1 ? cols : j === n - 1 ? 12 - j * span : span, rows: h }, n === 1 ? (p.align ?? align) : 'left');
                col += cols;
            });
            row += h + (asked ? gap : after(i));
        });
        if (band) {
            blocks.unshift({ id: 'ribbon', type: 'ribbon', at: { col: 0, row: 0, cols: 12, rows: R } });
            options['ribbon.route'] = 'lead';
        }
        if (side) {
            blocks.unshift({ id: 'ribbon', type: 'ribbon', at: { col: 0, row: 0, cols: 12, rows: R } });
            options['ribbon.route'] = 'side';
        }
        blocks.push({ id: 'logo', type: 'logo', at: { col: 0, row: logoFoot ? R - 1 : 0, cols: Math.max(2, Math.round((230 * u) / (cell0.w + g))), rows: 1 } });
        if (foot) {
            const p = foot.parts[0];
            const right = logoFoot || p.align === 'right';
            const center = !logoFoot && (p.align === 'center' || align === 'center');
            place(p, { col: right ? 8 : center ? 4 : 0, row: R - F, cols: 4, rows: F }, right ? 'right' : center ? 'center' : 'left');
        }
        if (blocks.filter((x) => !['ribbon', 'logo'].includes(x.type)).length === 0)
            return undefined;
        return { id, name, grid, blocks, copy, options, pictures, draws: [...draws], asked };
        function widthOf(p) {
            switch (p.kind) {
                case 'headline': return wide ? (side ? 7 : align === 'center' ? 10 : 9) : 12;
                case 'body': return wide ? 6 : align === 'center' ? 10 : 9;
                case 'eyebrow': return 6;
                case 'stamps': return 12;
                case 'stat': return 6;
                case 'quote': return align === 'center' ? 12 : 11;
                case 'list': return 8;
                case 'card': return wide ? 6 : 8;
                case 'button': return 4;
                default: return 12;
            }
        }
        function place(p, at, al) {
            if (p.count === -1 && column) {
                let r = at.row + Math.max(0, at.rows - colHeight);
                for (const c of column) {
                    const h = heightOf(c, 6);
                    place(c, { col: 0, row: r, cols: 6, rows: h }, 'left');
                    r += h;
                }
                return;
            }
            const set = (blockId, slot, field, value) => {
                const v = value ?? b.copy[field];
                if (!v?.trim())
                    return false;
                copy[`${blockId}.${slot}`] = v.trim();
                draws.add(field);
                return true;
            };
            const align = (blockId) => {
                if (al !== 'left')
                    options[`${blockId}.align`] = al;
            };
            switch (p.kind) {
                case 'eyebrow': {
                    const id = idFor('eyebrow');
                    if (set(id, 'text', 'label')) {
                        blocks.push({ id, type: 'eyebrow', at });
                        align(id);
                    }
                    break;
                }
                case 'headline': {
                    const id = idFor('headline');
                    if (!set(id, 'text', 'headline'))
                        break;
                    if (statement)
                        set(id, 'rest', 'supporting');
                    blocks.push({ id, type: 'headline', at });
                    options[`${id}.size`] = Math.round(HEAD * z * (p.big ? 1.3 : p.small ? 0.8 : 1) * u);
                    if (!asked)
                        options[`${id}.valign`] = 'bottom';
                    align(id);
                    break;
                }
                case 'body': {
                    if (statement)
                        break;
                    const id = idFor('body');
                    if (set(id, 'text', 'supporting')) {
                        blocks.push({ id, type: 'body', at });
                        options[`${id}.size`] = Math.max(10, Math.round(BODY * u));
                        align(id);
                    }
                    break;
                }
                case 'stat': {
                    const id = idFor('stat');
                    const [value, ...label] = (b.copy.stat ?? '').split('|');
                    if (!value?.trim())
                        break;
                    copy[`${id}.value`] = value.trim();
                    if (label.join('|').trim())
                        copy[`${id}.label`] = label.join('|').trim();
                    draws.add('stat');
                    blocks.push({ id, type: 'stat', at });
                    align(id);
                    break;
                }
                case 'quote': {
                    const id = idFor('quote');
                    if (!set(id, 'text', 'quote'))
                        break;
                    set(id, 'name', 'name');
                    set(id, 'role', 'role');
                    blocks.push({ id, type: 'quote', at });
                    align(id);
                    break;
                }
                case 'card': {
                    const id = idFor('card');
                    const priced = has(b, 'offer');
                    let any = set(id, 'title', priced ? 'offer' : 'plan');
                    if (priced)
                        any = set(id, 'text', 'plan') || any;
                    if (column)
                        options[`${id}.valign`] = 'bottom';
                    if (b.copy.features?.trim())
                        any = set(id, 'items', 'features', b.copy.features.split('|').map((s) => s.trim()).filter(Boolean).join('|')) || any;
                    any = set(id, 'cta', 'cta') || any;
                    if (any)
                        blocks.push({ id, type: 'card', at });
                    break;
                }
                case 'list': {
                    const id = idFor('list');
                    if (b.copy.features?.trim() && set(id, 'items', 'features', b.copy.features.split('|').map((s) => s.trim()).filter(Boolean).join('|'))) {
                        blocks.push({ id, type: 'list', at });
                        align(id);
                    }
                    break;
                }
                case 'stamps': {
                    const list = (b.copy.features ?? '').split('|').map((s) => s.trim()).filter(Boolean).slice(0, 3);
                    const tones = ['blue', 'cream', 'beige'];
                    const leans = [-2, 1.6, -1];
                    const each = Math.floor(at.cols / Math.max(1, list.length));
                    list.forEach((line, i) => {
                        const sid = idFor('stamp');
                        const [title, ...rest] = line.split(':');
                        copy[`${sid}.title`] = title.trim();
                        if (rest.join(':').trim())
                            copy[`${sid}.text`] = rest.join(':').trim();
                        options[`${sid}.tone`] = tones[i];
                        options[`${sid}.lean`] = leans[i];
                        blocks.push({ id: sid, type: 'stamp', at: { col: at.col + i * each, row: at.row, cols: each, rows: at.rows } });
                    });
                    if (list.length)
                        draws.add('features');
                    break;
                }
                case 'pictures': {
                    const n = Math.max(1, Math.min(p.count ?? images.length, images.length, opts.rail ? 6 : 4));
                    if (!images.length)
                        break;
                    const each = opts.rail ? 2 : Math.floor((at.cols + 1) / n);
                    for (let i = 0; i < n; i++) {
                        const id = idFor('picture');
                        pictures[id] = images[i];
                        blocks.push({ id, type: 'picture', at: { col: at.col + i * each, row: at.row, cols: opts.rail ? each : i === n - 1 ? at.cols - i * each : each, rows: at.rows } });
                    }
                    images = images.slice(n);
                    break;
                }
                case 'button': {
                    const id = idFor('button');
                    if (set(id, 'text', 'cta')) {
                        blocks.push({ id, type: 'button', at });
                        align(id);
                        if (at.row === R - F)
                            options[`${id}.valign`] = 'bottom';
                    }
                    break;
                }
                default: break;
            }
        }
    }
}
