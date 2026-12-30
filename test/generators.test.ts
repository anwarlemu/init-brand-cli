import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';

const root = join(__dirname, '..');
type Ribbons = typeof import('../registry/lib/ribbon.ts');
type Threads = typeof import('../registry/lib/threads.ts');
const ribbons = (await import(pathToFileURL(join(root, 'build/generators/ribbon.mjs')).href)) as Ribbons;
const threads = (await import(pathToFileURL(join(root, 'build/generators/threads.mjs')).href)) as Threads;

describe('the ribbon', () => {
	it('walks its route in even steps, the same for the same frame', () => {
		const path = ribbons.ribbonPath(ribbons.ribbonPlaces('lead', 1440, 900));
		expect(path).toEqual(ribbons.ribbonPath(ribbons.ribbonPlaces('lead', 1440, 900)));
		expect(path.length).toBeGreaterThan(40);
		for (let i = 1; i < path.length - 1; i++) expect(Math.hypot(path[i]![0] - path[i - 1]![0], path[i]![1] - path[i - 1]![1])).toBeLessThanOrEqual(ribbons.RIBBON_GAP * 1.2);
	});
	it('runs another way for every route', () => {
		const seen = (['lead', 'side', 'cross', 'rise', 'close'] as const).map((r) => JSON.stringify(ribbons.ribbonPlaces(r, 1440, 900)));
		expect(new Set(seen).size).toBe(5);
	});
	it('keeps its band inside the width on a phone', () => {
		for (const p of ribbons.ribbonPlaces('lead', 390, 844)) expect(p.w).toBeLessThanOrEqual(420);
	});
});

describe('the thread drawings', () => {
	it('draws every object, and turns it', () => {
		for (const kind of threads.THREAD_KINDS) {
			const model = threads.threadModel(kind);
			const at = (turn: number) => threads.threadsSvg(threads.threadOps(model, { x: 100, y: 100, size: 160, turn }), '#0C1230', '#FFFFFF');
			expect(at(0), kind).toMatch(/<path/);
			expect(at(0)).toBe(at(0));
			expect(at(0.4), kind).not.toBe(at(0));
		}
	});
	it('draws an object from parts', () => {
		const model = threads.threadObject([{ slab: { w: 1, h: 0.6, d: 0.2 } }, { bar: { from: -0.4, to: 0.4, r: 0.1 } }]);
		expect(threads.threadOps(model, { x: 0, y: 0, size: 100, turn: 0 }).length).toBeGreaterThan(4);
	});
	it('draws every wave and seal, and a perforated edge', () => {
		for (const kind of threads.WAVE_KINDS) for (const w of threads.waveLines(kind)) expect(threads.wavePath(w)).toMatch(/^M/);
		for (const kind of threads.SEAL_KINDS) expect(threads.sealPaths(kind).d).toMatch(/^M/);
		expect(threads.stampPath(320, 420)).toMatch(/^M[\s\S]*Z$/i);
	});
});
