import { createCanvas } from '@napi-rs/canvas';
import { tokens } from '../lib/brand.js';
import { generator } from './scene.js';

type Rgb = [number, number, number];
type Look = { wash: Rgb[]; high: Rgb; line: Rgb; lit: Rgb[] };
type Point = { x: number; y: number; w: number };
type Path = [number, number, number, number, number][];
type Drawn = { clock: number; path: Path; pose: () => void; range: (top: number, height: number, width: number) => [number, number] | null; draw: (soft: unknown, lines: unknown, from: number, to: number, o?: { fade?: number; lineWidth?: number }) => void; light: (x: number, y: number, on: boolean, dt: number) => boolean; drawLight: (ctx: unknown, width?: number) => void };
type RibbonModule = {
	ribbonPlaces: (route: string | Point[], w: number, h: number, scale?: number) => Point[];
	ribbonPath: (places: Point[]) => Path;
	grainStill: (wash: Uint8ClampedArray, w: number, h: number, ground: (y: number) => Rgb, amount?: number, size?: number) => Uint8ClampedArray;
	Ribbon: new (path: Path, o: { night: Look; day: Look; dayAt?: (y: number) => number; threads?: number }) => Drawn;
};

export type Scheme = 'dark' | 'light';
export const ROUTES = ['lead', 'side', 'cross', 'rise', 'close'];
export const SKIES = ['lead', 'dusk', 'dawn', 'day', 'evening', 'close', 'foot'];

const value = (name: string, scheme: Scheme) => {
	const t = tokens()[name];
	if (!t) throw new Error(`There is no token ${name}.`);
	return t[scheme];
};
const rgb = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;

function look(scheme: Scheme, day: boolean): Look {
	const p = day ? '--ds-ribbon-day' : '--ds-ribbon';
	return {
		wash: value(`${p}-wash`, scheme).split(/\s+/).map(rgb),
		high: rgb(value(`${p}-high`, scheme)),
		line: rgb(value(`${p}-line`, scheme)),
		lit: [1, 2, 3].map((i) => rgb(value(`--ds-color-lit-${i}`, day ? 'light' : scheme))),
	};
}

export function skyStops(name: string, scheme: Scheme): [string, number][] {
	if (!SKIES.includes(name)) throw new Error(`Unknown sky \`${name}\`. Choose from: ${SKIES.join(', ')}.`);
	const list = [...value(`--ds-gradient-${name}`, scheme).matchAll(/(#[0-9a-f]{6})\s*([\d.]+%)?/gi)].map((m): [string, number] => [m[1]!, m[2] ? Number.parseFloat(m[2]) / 100 : -1]);
	if (list[0]![1] < 0) list[0]![1] = 0;
	if (list[list.length - 1]![1] < 0) list[list.length - 1]![1] = 1;
	return list;
}

function rowColor(stops: [string, number][]) {
	const list = stops.map(([c, at]) => [rgb(c), at] as const);
	return (y: number): Rgb => {
		if (y <= list[0]![1]) return list[0]![0];
		for (let i = 1; i < list.length; i++) {
			const [b, at] = list[i]!;
			const [a, from] = list[i - 1]!;
			if (y <= at) return a.map((v, k) => v + (b[k]! - v) * ((y - from) / (at - from || 1))) as Rgb;
		}
		return list[list.length - 1]![0];
	};
}

export type RibbonDraw = { width: number; height: number; unit?: number; scheme: Scheme; ground: [string, number][]; route?: string | Point[]; day?: boolean; scale?: number; clock?: number; grain?: boolean; light?: { x: number; y: number; age: number }; threads?: number };

function placesFor(mod: RibbonModule, route: string | Point[], w: number, h: number, scale: number): Point[] {
	if (typeof route !== 'string' || w / h >= 1.2) return mod.ribbonPlaces(route, Math.max(900, w), h, scale).map((p) => (w >= 900 ? p : { ...p, x: (p.x * w) / 900, w: Math.min(p.w, (p.w * w) / 900 + h * 0.12) }));
	const band = Math.min(720, w * 0.54) / 420;
	return mod.ribbonPlaces(route, 899, h, scale).map((p) => ({ x: (p.x * w) / 899, y: p.y, w: p.w * band }));
}

export async function ribbonMeets(o: { width: number; height: number; unit?: number; route?: string | Point[]; scale?: number }, boxes: [number, number, number, number][]): Promise<boolean> {
	const mod = await generator<RibbonModule>('ribbon');
	const u = Math.max(0.2, o.unit ?? 1, Math.min(o.width, o.height) / 1200);
	const path = mod.ribbonPath(placesFor(mod, o.route ?? 'lead', o.width / u, o.height / u, o.scale ?? 1));
	return path.some(([x, y, w, nx, ny]) => {
		for (let i = -6; i <= 6; i++) {
			const px = (x + (nx * w * 0.52 * i) / 6) * u;
			const py = (y + (ny * w * 0.52 * i) / 6) * u;
			if (boxes.some((b) => px >= b[0] && px <= b[0] + b[2] && py >= b[1] && py <= b[1] + b[3])) return true;
		}
		return false;
	});
}

const kept = new Map<string, { wash: string; lines: string }>();

export async function drawRibbon(o: RibbonDraw): Promise<{ wash: string; lines: string }> {
	const key = JSON.stringify(o);
	const hit = kept.get(key);
	if (hit) return hit;
	const mod = await generator<RibbonModule>('ribbon');
	const W = Math.max(1, Math.round(o.width));
	const H = Math.max(1, Math.round(o.height));
	const u = Math.max(0.2, o.unit ?? 1, Math.min(W, H) / 1200);
	const w = W / u;
	const h = H / u;
	const route = o.route ?? 'lead';
	const ribbon = new mod.Ribbon(mod.ribbonPath(placesFor(mod, route, w, h, o.scale ?? 1)), { night: look(o.scheme, false), day: look(o.scheme, true), dayAt: () => (o.day ? 1 : 0), threads: o.threads });
	ribbon.clock = o.clock ?? 6;
	ribbon.pose();
	const soft = createCanvas(W, H);
	const sharp = W * H > 5_000_000 ? 1 : 2;
	const lines = createCanvas(W * sharp, H * sharp);
	const a = soft.getContext('2d');
	const b = lines.getContext('2d');
	a.scale(u, u);
	b.scale(u * sharp, u * sharp);
	const reach = ribbon.range(0, h, w);
	if (reach) ribbon.draw(a, b, reach[0], reach[1]);
	if (o.light) {
		const steps = Math.max(1, Math.round(o.light.age / 16));
		for (let i = 0; i < steps; i++) ribbon.light(o.light.x * w, o.light.y * h, i < 12, 1 / 60);
		ribbon.drawLight(b);
	}
	const row = rowColor(o.ground);
	const px = a.getImageData(0, 0, W, H);
	const grain = mod.grainStill(px.data as unknown as Uint8ClampedArray, W, H, row, o.grain === false || Math.min(W, H) < 340 ? 0 : undefined, Math.max(1, Math.round(u)));
	const flat = createCanvas(W, H);
	const c = flat.getContext('2d');
	const out = c.createImageData(W, H);
	out.data.set(grain);
	c.putImageData(out, 0, 0);
	const made = { wash: `data:image/png;base64,${flat.toBuffer('image/png').toString('base64')}`, lines: `data:image/png;base64,${lines.toBuffer('image/png').toString('base64')}` };
	if (kept.size > 12) kept.clear();
	kept.set(key, made);
	return made;
}
