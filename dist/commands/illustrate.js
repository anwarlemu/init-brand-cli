import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { brand } from '../lib/brand.js';
import { display, format, int, list, str, write } from '../assets/io.js';
import { unknown } from '../assets/templates.js';
import { helpRow } from '../lib/help-row.js';
import { assetThemes } from '../assets/scene.js';
import { ROUTES, SKIES } from '../assets/ribbon.js';
import { DRAWINGS } from '../assets/threads.js';
import { illustrate, illustrateData, STAMP_TONES, STYLES } from '../illustrate/build.js';
export const ILLUSTRATE_FLAGS = ['art', 'words', 'parts', 'theme', 'route', 'sky', 'tone', 'turn', 'clear', 'seed', 'time', 'width', 'height', 'format', 'out', 'list', 'all'];
export function illustrateHelp() {
    const b = brand().bin;
    const row = (cmd, what) => helpRow(cmd, what, 64);
    return [
        "The brand's own imagery as files: the ribbon, the gradients, thread drawings and stamps, in every theme.",
        'PNG and SVG; the same inputs write the same bytes. Rules and sources: brand/illustration.md.',
        '',
        row(`${b} illustrate ribbon`, 'The ribbon on the dark ground'),
        row(`${b} illustrate ribbon --theme light --route side --sky dusk`, 'Another route, on a gradient'),
        row(`${b} illustrate drawing --art key --turn 20`, 'An object in threads, turned'),
        row(`${b} illustrate drawing --parts part.json --clear`, 'Your own object, on a clear ground'),
        row(`${b} illustrate stamp --words "Access: Lets people back in." --tone cream`, 'One stamp with your words'),
        row(`${b} illustrate stamps --words "..." --words "..."`, 'A leaning row of up to five'),
        row(`${b} illustrate --list`, 'Styles and their sources'),
        row(`${b} illustrate --all --out illustrations`, 'A gallery of every style'),
        '',
        `Styles: ${STYLES().join(', ')}. Themes: ${Object.keys(assetThemes()).join(', ')}.`,
        `--art: ${DRAWINGS.join(', ')}.`,
        `--route: ${ROUTES.join(', ')}. --sky: ${SKIES.join(', ')}. --tone: ${STAMP_TONES.join(', ')}.`,
        '--parts takes JSON or a .json file: a list of solids: slab { x, y, z, w, h, d, cut }, ring { y, r, tube, from, to } and bar { from, to, r } (see brand/illustration.md).',
        '--time (seconds) moves the ribbon along. --clear leaves the ground out of a drawing or a stamp.',
        '--width and --height override the frame. --format png, svg or both (default).',
        '--out is a directory (default illustrations/) or one .png or .svg file.',
    ].join('\n');
}
function catalog() {
    const d = illustrateData();
    return { styles: Object.entries(d.styles).map(([id, s]) => ({ id, ...s })) };
}
const num = (flags, key) => {
    const v = flags[key];
    if (v === undefined)
        return undefined;
    const n = Number(v);
    if (typeof v !== 'string' || !Number.isFinite(n))
        throw new Error(`--${key} takes a number, not \`${String(v)}\`.`);
    return n;
};
function partsOf(cwd, value) {
    if (!value)
        return undefined;
    const file = resolve(cwd, value);
    const raw = !value.trim().startsWith('[') && existsSync(file) ? readFileSync(file, 'utf8') : value;
    let parts;
    try {
        parts = JSON.parse(raw);
    }
    catch {
        throw new Error('--parts takes a JSON list of solids, or a .json file that holds one.');
    }
    if (!Array.isArray(parts) || !parts.length)
        throw new Error('--parts takes a JSON list with at least one solid.');
    return parts;
}
export async function runIllustrate(cwd, args, flags) {
    if (flags.list === true || args[0] === 'list') {
        const c = catalog();
        return {
            json: c,
            text: [
                ...c.styles.map((s) => `${s.id.padEnd(10)}${s.description}`),
            ].join('\n'),
        };
    }
    const fmt = format(flags, ['png', 'svg', 'both'], 'both');
    const seed = int(flags, 'seed', 0, 0, 1_000_000);
    const time = num(flags, 'time');
    if (time !== undefined && (time < 0 || time > 600))
        throw new Error('--time takes 0 to 600 seconds.');
    const jobs = [];
    if (flags.all === true) {
        if (args.length)
            throw new Error('Pass a style or --all, not both.');
        for (const style of STYLES())
            jobs.push({ name: style, req: { style, seed } });
    }
    else {
        const style = args[0];
        if (!style)
            throw new Error(`Name a style: ${STYLES().join(', ')}. ${brand().bin} illustrate --list`);
        if (!STYLES().includes(style))
            throw unknown('style', style, STYLES());
        if (args.length > 1)
            throw new Error(`illustrate takes one style; got ${args.join(' ')}.`);
        const takes = { route: ['ribbon'], time: ['ribbon'], sky: ['ribbon', 'sky', 'stamps'], art: ['drawing', 'stamp', 'stamps'], parts: ['drawing', 'stamp'], turn: ['drawing', 'stamp'], words: ['stamp', 'stamps'], tone: ['stamp', 'stamps'], clear: ['drawing', 'stamp', 'stamps'] };
        for (const [flag, styles] of Object.entries(takes))
            if (flags[flag] !== undefined && !styles.includes(style))
                throw new Error(`--${flag} goes with ${styles.join(', ')}, not ${style}.`);
        const req = { style: style, theme: str(flags.theme), art: list(flags.art), words: list(flags.words), parts: partsOf(cwd, str(flags.parts)), route: str(flags.route), sky: str(flags.sky), tone: str(flags.tone), turn: num(flags, 'turn'), clear: flags.clear === true, seed, time, width: num(flags, 'width'), height: num(flags, 'height') };
        jobs.push({ name: [style, String(seed)].join('-'), req });
    }
    const out = str(flags.out);
    const single = out && /\.(png|svg)$/i.test(out) ? resolve(cwd, out) : undefined;
    if (single && jobs.length > 1)
        throw new Error('--out names one file; --all writes many. Pass a directory.');
    const singleFormat = single ? (single.toLowerCase().endsWith('.svg') ? 'svg' : 'png') : fmt;
    const dir = resolve(cwd, out && !single ? out : 'illustrations');
    const files = [];
    for (const job of jobs) {
        const r = await illustrate(job.req);
        const base = single ? single.replace(/\.(png|svg)$/i, '') : join(dir, job.name);
        if (singleFormat !== 'svg') {
            write(`${base}.png`, r.png);
            files.push({ path: display(cwd, `${base}.png`), format: 'png', width: r.width, height: r.height, vector: false, ...r.meta });
        }
        if (singleFormat !== 'png') {
            write(`${base}.svg`, r.svg);
            files.push({ path: display(cwd, `${base}.svg`), format: 'svg', width: r.width, height: r.height, vector: r.vector, ...r.meta });
        }
    }
    return { json: { files }, text: files.map((f) => `${f.path}  ${f.width}x${f.height}`).join('\n') };
}
