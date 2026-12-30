import { mix, paintPulse, parentAcross, parseRgb, pulseLine, pulseRamp, runPulse, watchPointer, watchTheme, type LineContext, type PulseLine, type Rgb } from '@/lib/pulse'
import { THREAD_KINDS, WAVE_KINDS, curlLines, drawThreads, threadModel, threadOps, waveLines, type ThreadKind, type ThreadPart, type WaveKind } from '@/lib/threads'

export type ThreadArtKind = ThreadKind | WaveKind | 'curl'
export const THREAD_ART_KINDS: ThreadArtKind[] = [...THREAD_KINDS, ...WAVE_KINDS, 'curl']

const REST = -0.55, LINGER = 0.2, SPIN = 30000

export interface ThreadArtMount {
	art: ThreadArtKind | ThreadPart[]
	still?: boolean
	turn?: number
}

export function mountThreadArt(canvas: HTMLCanvasElement, { art, still = false, turn = 0 }: ThreadArtMount): () => void {
	const ctx = canvas.getContext('2d')
	if (!ctx) return () => {}
	const reduce = matchMedia('(prefers-reduced-motion: reduce)'), mouse = watchPointer()
	const host = canvas.parentElement ?? canvas
	const object = typeof art === 'string' && ([...WAVE_KINDS, 'curl'] as string[]).includes(art) ? null : threadModel(art as ThreadKind | ThreadPart[])
	const wave = object || art === 'curl' ? null : (art as WaveKind)
	let W = 0, H = 0, dpr = 1, angle = REST + turn, clock = 0, much = 0, pace = 0.8, frame = 0, last = 0, seen = false, over = false, stopped = false
	let ink = '#fff', paper = '#4F6AAE', ramp: string[] = [], tones: string[] = [], lines: PulseLine[] = []

	const dye = () => {
		const style = getComputedStyle(canvas)
		ink = style.color
		paper = style.getPropertyValue('--paper').trim() || 'transparent'
		const read = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback
		ramp = pulseRamp([read('--ds-color-lit-1', '#FFE2C6'), read('--ds-color-lit-2', '#FFB37A'), read('--ds-color-lit-3', '#FF8452')].map(parseRgb))
		const from = parseRgb(ink), to: Rgb = art === 'curl' ? parseRgb(read('--ds-color-cover-thread-end', '#FCD5D0')) : from
		tones = [0, 1, 2, 3].map((i) => `rgb(${mix(from, to, i / 3).map(Math.round).join(',')})`)
	}
	const share = (list: { x: ArrayLike<number>; y: ArrayLike<number> }[]) => {
		if (lines.length !== list.length || lines[0]?.x.length !== list[0]?.x.length) lines = list.map((l) => pulseLine(l.x.length, 8))
		list.forEach((l, i) => { lines[i]!.x.set(l.x); lines[i]!.y.set(l.y) })
	}
	const strokes = (tone?: Float32Array[]) => {
		const pen = ctx as unknown as LineContext
		pen.lineCap = 'round'
		pen.lineJoin = 'round'
		lines.forEach((l, k) => {
			const step = tone ? 6 : l.x.length - 1
			for (let a = 0; a < l.x.length - 1; a += step) {
				const b = Math.min(l.x.length - 1, a + step), shade = tone ? tone[k]![Math.min(b, a + 3)]! : 1
				if (shade < 0.02) continue
				pen.beginPath()
				for (let i = a; i <= b; i++) pen[i > a ? 'lineTo' : 'moveTo'](l.x[i]!, l.y[i]!)
				pen.globalAlpha = Math.min(1, shade)
				pen.strokeStyle = tones[tone ? Math.min(3, Math.floor((k / lines.length) * 4)) : 0]!
				pen.lineWidth = tone ? 0.9 : 1
				pen.stroke()
			}
		})
		pen.globalAlpha = 1
	}

	function paint(dt: number) {
		if (!W || !H || !ctx) return
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
		ctx.clearRect(0, 0, W, H)
		if (object) {
			pace += ((over ? 3 : 0.8) - pace) * (1 - Math.exp(-dt / 350))
			angle += ((2 * Math.PI * dt) / SPIN) * pace
			const size = Math.min(W / 320, H / 264)
			const ops = threadOps(object, { x: W / 2, y: H / 2, size, turn: angle - LINGER * Math.sin(2 * angle) })
			drawThreads(ctx as unknown as LineContext, ops, paper, ink, size)
			if (lines.length !== object.threads.length) lines = object.threads.map((t) => pulseLine(t.n, 8, { shut: true }))
			object.threads.forEach((t, i) => { lines[i]!.x.set(t.x); lines[i]!.y.set(t.y); lines[i]!.fade = t.s })
		} else if (wave) {
			much += ((over ? 1 : 0.35) - much) * (1 - Math.exp(-dt / 600))
			if (!dt) much = 0
			clock += (dt / 9000) * 2 * Math.PI * (over ? 2 : 1)
			const size = Math.max(W / 396, H / 516), dx = (W - 396 * size) / 2, dy = (H - 516 * size) / 2
			share(waveLines(wave, clock, much).map((w) => ({ x: w.x.map((v) => v * size + dx), y: w.y.map((v) => v * size + dy) })))
			strokes()
		} else {
			clock += dt
			const curls = curlLines(W, H, clock)
			share(curls)
			strokes(curls.map((c) => c.tone))
			curls.forEach((c, i) => { lines[i]!.fade = c.tone })
		}
		if (dt) {
			const box = canvas.getBoundingClientRect(), k = box.width ? W / box.width : 1
			runPulse(lines, (mouse.x - box.left) * k, (mouse.y - box.top) * k, mouse.on, dt, Math.max(0.6, Math.min(1, W / 640)))
			paintPulse(ctx as unknown as LineContext, lines, () => ramp)
		}
	}
	const moving = () => !still && seen && !stopped && !document.hidden && !reduce.matches
	const step = (now: number) => {
		frame = 0
		const dt = Math.max(0.1, Math.min(50, now - last))
		last = now
		paint(dt)
		run()
	}
	const run = () => {
		if (moving() && !frame) { if (!last) last = performance.now(); frame = requestAnimationFrame(step) }
		if (!moving()) { cancelAnimationFrame(frame); frame = 0; last = 0 }
	}
	const fit = () => {
		if (stopped) return
		W = canvas.clientWidth
		H = canvas.clientHeight
		dpr = Math.min(2, devicePixelRatio || 1)
		canvas.width = Math.round(W * dpr)
		canvas.height = Math.round(H * dpr)
		dye()
		if (!frame) paint(0)
		run()
	}
	const enter = (e: PointerEvent) => { over = e.pointerType === 'mouse' && mouse.on }
	const leave = () => { over = false }
	let area: Element = host
	for (let up: Element | null = canvas; up; up = parentAcross(up)) if (up.hasAttribute('data-thread-area')) { area = up; break }
	area.addEventListener('pointermove', enter as EventListener, { passive: true })
	area.addEventListener('pointerleave', leave)
	const size = new ResizeObserver(fit)
	size.observe(canvas)
	const view = new IntersectionObserver(([entry]) => { seen = !!entry?.isIntersecting; run() }, { threshold: 0.05 })
	view.observe(canvas)
	const unwatch = watchTheme(canvas, () => { dye(); if (!frame) paint(0) })
	document.addEventListener('visibilitychange', run)
	reduce.addEventListener('change', fit)
	fit()
	return () => {
		stopped = true
		cancelAnimationFrame(frame)
		size.disconnect()
		view.disconnect()
		unwatch()
		mouse.stop()
		area.removeEventListener('pointermove', enter as EventListener)
		area.removeEventListener('pointerleave', leave)
		document.removeEventListener('visibilitychange', run)
		reduce.removeEventListener('change', fit)
	}
}
