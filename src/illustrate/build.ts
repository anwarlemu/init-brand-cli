import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { packageRoot } from '../lib/brand.js';
import { assetTheme, assetThemes, drawScene, rasterizeScene, type Box, type Layer, type Photo, type Scene } from '../assets/scene.js';
import { unknown } from '../assets/templates.js';
import { ROUTES, SKIES } from '../assets/ribbon.js';
import { DRAWINGS, SEALS, WAVES } from '../assets/threads.js';

export type StyleId = 'ribbon' | 'sky' | 'drawing' | 'stamp' | 'stamps';
export const STAMP_TONES = ['blue', 'cream', 'ink', 'beige'];
type StyleDef = { name: string; from: string; description: string; size: [number, number] | null; image: false | 'required' | 'optional' };
export type IllustrateData = {
	styles: Record<StyleId, StyleDef>;
	words: string[];
};

let cached: IllustrateData | undefined;
export function illustrateData(): IllustrateData {
	cached ??= JSON.parse(readFileSync(join(packageRoot, 'brand', 'assets', 'illustrate.json'), 'utf8')) as IllustrateData;
	return cached;
}

export const STYLES = (): StyleId[] => Object.keys(illustrateData().styles) as StyleId[];

export function pictureSize(data: Buffer): { w: number; h: number } {
	if (data[0] === 0x89 && data[1] === 0x50) return { w: data.readUInt32BE(16), h: data.readUInt32BE(20) };
	let i = 2;
	while (i + 9 < data.length) {
		if (data[i] !== 0xff) { i++; continue; }
		const marker = data[i + 1]!;
		const len = data.readUInt16BE(i + 2);
		if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) return { w: data.readUInt16BE(i + 7), h: data.readUInt16BE(i + 5) };
		i += 2 + len;
	}
	throw new Error('Could not read the picture size (a JPEG without a frame header).');
}

export type IllustrateRequest = {
	style: StyleId;
	photo?: Photo;
	photos?: Photo[];
	theme?: string;
	art?: string[];
	words?: string[];
	parts?: unknown[];
	route?: string;
	sky?: string;
	tone?: string;
	turn?: number;
	clear?: boolean;
	seed?: number;
	time?: number;
	width?: number;
	height?: number;
};

export type Illustration = { svg: string; png: Buffer; width: number; height: number; vector: boolean; meta: Record<string, unknown> };

function size(req: IllustrateRequest, fallback: [number, number]): [number, number] {
	const w = req.width ?? fallback[0];
	const h = req.height ?? fallback[1];
	if (!(w >= 16 && h >= 16 && w <= 6000 && h <= 6000)) throw new Error('--width and --height take 16 to 6000.');
	return [Math.round(w), Math.round(h)];
}

async function sceneOut(scene: Scene, meta: Record<string, unknown>): Promise<Illustration> {
	const drawn = await drawScene(scene);
	const r = await rasterizeScene(drawn);
	return { svg: drawn.svg, png: r.png, width: drawn.width, height: drawn.height, vector: true, meta };
}

export async function illustrate(req: IllustrateRequest): Promise<Illustration> {
	const data = illustrateData();
	const def = data.styles[req.style];
	if (!def) throw unknown('style', req.style, STYLES());
	const seed = Math.trunc(req.seed ?? 0);
	const photos = req.photos ?? (req.photo ? [req.photo] : []);
	if (photos.length && !def.image) throw new Error(`The ${req.style} style takes no --image. Pictures go to: ${STYLES().filter((s) => data.styles[s].image).join(', ')}.`);
	const [w, h] = size(req, def.size ?? [1080, 1080]);
	const pick = (what: string, v: string, pool: string[]) => {
		if (!pool.includes(v)) throw unknown(what, v, pool);
		return v;
	};
	const theme = pick('theme', req.theme ?? Object.keys(assetThemes())[0]!, Object.keys(assetThemes()));
	const th = assetTheme(theme);
	const ground = req.clear ? 'none' : th.ground;
	const meta: Record<string, unknown> = { style: req.style, theme, seed };
	const base = { width: w, height: h, ground, edge: th.edge, seed };
	if (req.style === 'ribbon') {
		const route = pick('route', req.route ?? 'lead', ROUTES);
		const sky = req.sky ? pick('gradient', req.sky, SKIES) : undefined;
		return sceneOut({ ...base, ground: th.ground, layers: [{ type: 'ribbon', id: 'ribbon', route, scheme: th.scheme, ...(sky ? { sky } : {}), ...(req.time !== undefined ? { clock: req.time } : {}) }] }, { ...meta, route, ...(sky ? { sky } : {}) });
	}
	if (req.style === 'sky') {
		const sky = pick('gradient', req.sky ?? 'dusk', SKIES);
		return sceneOut({ ...base, ground: th.ground, layers: [{ type: 'sky', id: 'sky', sky, scheme: th.scheme }] }, { ...meta, sky });
	}
	const turn = req.turn === undefined ? undefined : (req.turn * Math.PI) / 180;
	const known = (req.art ?? []).map((a) => pick('drawing', a, DRAWINGS));
	if (req.style === 'drawing') {
		const art = req.parts ?? known[0] ?? 'lock';
		const whole = typeof art === 'string' && (WAVES.includes(art) || art === 'curl');
		const side = Math.min(w, h) * (typeof art === 'string' && SEALS.includes(art) ? 0.7 : 0.78);
		const box: Box = whole ? [0, 0, w, h] : [(w - side) / 2, (h - side) / 2, side, side];
		return sceneOut({ ...base, layers: [{ type: 'drawing', id: 'drawing', art, box, ink: th.fg, paper: req.clear ? 'none' : th.ground, turn }] }, { ...meta, art });
	}
	const words = (req.words?.length ? req.words : req.style === 'stamp' ? data.words.slice(0, 1) : data.words).slice(0, 5);
	const slots = Object.fromEntries(words.map((v, i) => [`stamp-${i + 1}`, v]));
	const tone = req.tone ? pick('tone', req.tone, STAMP_TONES) : undefined;
	if (req.style === 'stamp') {
		const k = Math.min((w * 0.72) / 428, (h * 0.8) / 548);
		return sceneOut({ ...base, slots, layers: [{ type: 'stamp', id: 'stamp', title: 'stamp-1', tone: tone ?? th.stamp, scheme: th.scheme, lean: -2, turn, ...(req.parts ? { art: req.parts } : known[0] ? { art: known[0] } : {}), box: [(w - 428 * k) / 2, (h - 548 * k) / 2, 428 * k, 548 * k] }] }, { ...meta, words });
	}
	const sky = pick('gradient', req.sky ?? 'dusk', SKIES);
	const LEANS = [-2, 1.6, -1, 2.4, -1.6];
	const TONES = ['blue', 'cream', 'ink', 'beige', 'blue'];
	const step = 418;
	const k = Math.min((w * 0.9) / (step * words.length + 10), (h * 0.86) / 560);
	const x0 = (w - (step * words.length + 10) * k) / 2;
	const layers: Layer[] = [...(req.clear ? [] : [{ type: 'sky' as const, id: 'sky', sky, scheme: th.scheme }]), ...words.map((_, i): Layer => ({ type: 'stamp', id: `stamp-${i + 1}`, title: `stamp-${i + 1}`, tone: tone ?? TONES[i], scheme: th.scheme, lean: LEANS[i], ...(known[i] ? { art: known[i] } : {}), box: [x0 + i * step * k, (h - 548 * k) / 2, 428 * k, 548 * k] }))];
	return sceneOut({ ...base, slots, layers }, { ...meta, sky, words });
}
