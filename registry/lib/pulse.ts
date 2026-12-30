export type Rgb = [number, number, number]

/** The part of a 2D context the brand's lines draw with; a browser canvas and a node canvas both have it. */
export interface LineContext {
	setTransform(a: number, b: number, c: number, d: number, e: number, f: number): void
	translate(x: number, y: number): void
	clearRect(x: number, y: number, w: number, h: number): void
	beginPath(): void
	closePath(): void
	moveTo(x: number, y: number): void
	lineTo(x: number, y: number): void
	quadraticCurveTo(cx: number, cy: number, x: number, y: number): void
	createLinearGradient(x0: number, y0: number, x1: number, y1: number): { addColorStop(at: number, color: string): void }
	fill(): void
	stroke(): void
	fillStyle: unknown
	strokeStyle: unknown
	lineWidth: number
	lineJoin: string
	lineCap: string
	globalAlpha: number
}

export interface PulseLine { x: Float32Array; y: Float32Array; light: Float32Array; hue: Float32Array; fade?: Float32Array; shut?: boolean; gap: number; lit: number; spot: number; moved: boolean; time: number }

export const TONES = 32
const REACH = 150
const NEAR = 13
const RISES = 0.07
const FALLS = 0.55

export const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
export const smooth = (v: number) => { const u = clamp(v); return u * u * (3 - 2 * u) }
export const mix = <T extends number[]>(a: T, b: T, u: number): T => a.map((v, i) => v + (b[i]! - v) * u) as T

export function parseRgb(text: string): Rgb {
	const v = text.trim()
	if (v.startsWith('#')) {
		const h = v.length === 4 ? [...v.slice(1)].map((c) => c + c).join('') : v.slice(1)
		return [0, 2, 4].map((i) => Number.parseInt(h.slice(i, i + 2), 16)) as Rgb
	}
	const n = (v.match(/[\d.]+/g) ?? ['0', '0', '0']).slice(0, 3).map(Number)
	return [n[0] ?? 0, n[1] ?? 0, n[2] ?? 0]
}

export const pulseLine = (n: number, gap = 1, more: Partial<PulseLine> = {}): PulseLine => ({ x: new Float32Array(n), y: new Float32Array(n), light: new Float32Array(n), hue: new Float32Array(n), gap, lit: 0, spot: 0, moved: false, time: 0, ...more })

/** Three colors, near the pointer to far from it, as "r,g,b" steps. */
export const pulseRamp = (lit: Rgb[]): string[] => Array.from({ length: TONES + 1 }, (_, i) => {
	const at = (2 * i) / TONES, k = at < 1 ? 0 : 1
	return mix(lit[k]!, lit[k + 1]!, at - k).map(Math.round).join(',')
})

function nearest(t: PulseLine, x: number, y: number) {
	const n = t.x.length
	let best = Infinity, at = 0
	for (let i = 0; i < n; i++) {
		const far = (t.x[i]! - x) ** 2 + (t.y[i]! - y) ** 2
		if (far < best) { best = far; at = i }
	}
	let far = Infinity, spot = at, gap = t.gap
	for (let i = at - 1; i <= at; i++) {
		let a = i, b = i + 1
		if (t.shut) { a = (a + n) % n; b %= n } else if (a < 0 || b > n - 1) continue
		const ax = t.x[a]!, ay = t.y[a]!, ex = t.x[b]! - ax, ey = t.y[b]! - ay, long = ex * ex + ey * ey || 1e-6
		const u = clamp(((x - ax) * ex + (y - ay) * ey) / long)
		const off = Math.hypot(x - ax - ex * u, y - ay - ey * u)
		if (off < far) { far = off; spot = a + u; gap = Math.max(Math.sqrt(long), 0.01) }
	}
	return { far, spot, gap }
}

/** Pulses of light run along the lines from the pointer. Returns whether any line is lit. */
export function runPulse(lines: PulseLine[], x: number, y: number, on: boolean, dt: number, scale = 1): boolean {
	const h = dt / 1000
	let any = false
	for (const t of lines) {
		if (!on && !t.moved) continue
		let near = 0
		if (on) {
			const spot = nearest(t, x, y), far = spot.far / scale
			if (!t.moved && far > REACH) continue
			near = smooth(1.15 - far / NEAR)
			if (near > 0) { t.spot = spot.spot; t.gap = spot.gap / scale }
		}
		t.lit += (near - t.lit) * (1 - Math.exp(-h / (near > t.lit ? RISES : FALLS)))
		if (t.lit > 0.008) {
			t.moved = any = true
			t.time += h
			const n = t.x.length
			for (let i = 0; i < n; i++) {
				const d = Math.abs(i - t.spot), s = (t.shut ? Math.min(d, n - d) : d) * t.gap
				let u = (s - 300 * t.time) / 118
				u = (u - Math.round(u)) * 118
				t.light[i] = t.lit * Math.exp(-s / 480) * (0.16 + 0.84 * Math.exp(-(u * u) / 620))
				t.hue[i] = Math.min(1, s / 420)
			}
		} else if (t.moved) {
			t.moved = false
			t.lit = 0
			t.light.fill(0)
		}
	}
	return any
}

export function paintPulse(ctx: LineContext, lines: PulseLine[], rampAt: (i: number) => string[], width = 1.1) {
	const lit = lines.filter((t) => t.moved)
	for (const [wide, part] of [[width + 6, 0.2], [width + 1.1, 1]] as const) for (const t of lit) for (let a = 0; a < t.x.length - 1; a += 8) {
		const b = Math.min(t.x.length - 1, a + 8)
		let most = 0
		for (let i = a; i <= b; i++) most = Math.max(most, t.light[i]! * (t.fade?.[i] ?? 1))
		if (most < 0.015) continue
		const x = t.x[a]!, y = t.y[a]!, ex = t.x[b]! - x, ey = t.y[b]! - y, long = ex * ex + ey * ey || 1
		const wash = ctx.createLinearGradient(x, y, x + ex, y + ey)
		let reach = 0
		ctx.beginPath()
		for (let i = a; i <= b; i++) {
			reach = Math.max(reach, clamp(((t.x[i]! - x) * ex + (t.y[i]! - y) * ey) / long))
			wash.addColorStop(reach, `rgba(${rampAt(i)[Math.round(clamp(t.hue[i]!) * TONES)]},${(Math.min(1, t.light[i]! * (t.fade?.[i] ?? 1)) * part).toFixed(3)})`)
			ctx[i > a ? 'lineTo' : 'moveTo'](t.x[i]!, t.y[i]!)
		}
		ctx.strokeStyle = wash
		ctx.lineWidth = wide
		ctx.stroke()
	}
}

export const parentAcross = (el: Element): Element | null => el.parentElement ?? ((el.getRootNode() as ShadowRoot).host ?? null)

/** Calls back when the theme or the ground around an element changes. */
export function watchTheme(el: Element, changed: () => void): () => void {
	const seen = new MutationObserver(changed)
	for (let up: Element | null = el; up; up = parentAcross(up)) seen.observe(up, { attributes: true, attributeFilter: ['data-theme', 'data-ground'] })
	return () => seen.disconnect()
}

/** The pointer over the page, for drawings that answer it. A finger never counts, and reduced motion turns it off. */
export function watchPointer(): { x: number; y: number; on: boolean; stop(): void } {
	const fine = matchMedia('(hover: hover) and (pointer: fine)'), reduce = matchMedia('(prefers-reduced-motion: reduce)')
	const move = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = e.pointerType === 'mouse' && fine.matches && !reduce.matches }
	const leave = () => { mouse.on = false }
	const mouse = {
		x: 0, y: 0, on: false,
		stop() { removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); removeEventListener('blur', leave) },
	}
	addEventListener('pointermove', move, { passive: true })
	document.documentElement.addEventListener('pointerleave', leave)
	addEventListener('blur', leave)
	return mouse
}
