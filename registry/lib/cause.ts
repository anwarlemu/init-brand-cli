export interface CauseTicket { tile: string; at: string; far: number; turn: number }
export interface CauseDrawing {
	view: string
	threads: { d: string; far: number }[]
	out: string
	tickets: CauseTicket[]
	mark: { x: number; y: number; size: number }
	cause: { tile: string; at: string }
}

const round = (n: number) => Math.round(n * 100) / 100
const tile = (x: number, y: number, w: number, h: number, cut: number) => `M${x} ${y}H${x + w - cut}L${x + w} ${y + cut}V${y + h}H${x}Z`
const turn = (i: number) => (i * 17) % 40

function wide(): CauseDrawing {
	const threads: CauseDrawing['threads'] = []
	const tickets: CauseTicket[] = []
	const rows = [3, 5, 6, 6, 6, 6, 5, 3]
	rows.forEach((count, r) => {
		const before = threads.length
		for (let i = 0; i < count; i++) {
			const x = (r % 2 ? 38 : 0) + i * 76
			const y = 18 + r * 52
			const far = round(0.923 - 0.00172 * x)
			const end = round(173.2 + 2.4 * (before + (r < 4 ? count - 1 - i : i)))
			const middle = (x + 640) / 2
			tickets.push({ tile: tile(x, y, 52, 40, 8), at: `translate(${x + 26} ${y + 20})`, far, turn: turn(before + i) })
			threads.push({ d: `M${x + 52} ${y + 20}C${middle} ${y + 20} ${middle} ${end} 588 ${end}`, far })
		}
	})
	return { view: '0 0 1200 440', threads, out: 'M700 220L1084 220', tickets, mark: { x: 580, y: 156, size: 128 }, cause: { tile: tile(1076, 172, 124, 96, 20), at: 'translate(1138 220) scale(2.4)' } }
}

function narrow(): CauseDrawing {
	const threads: CauseDrawing['threads'] = []
	const tickets: CauseTicket[] = []
	const columns = [4, 6, 7, 6, 7, 6, 4]
	columns.forEach((count, c) => {
		const before = threads.length
		for (let i = 0; i < count; i++) {
			const x = 15 + c * 44
			const y = (c % 2 ? 19 : 0) + i * 38
			const far = round(0.946 - 0.00305 * y)
			const end = 125 + 2 * (before + (c < 3 ? count - 1 - i : i))
			const middle = (y + 362) / 2
			tickets.push({ tile: tile(x, y, 34, 26, 6), at: `translate(${x + 17} ${y + 13}) scale(0.7)`, far, turn: turn(before + i) })
			threads.push({ d: `M${x + 17} ${y + 26}C${x + 17} ${middle} ${end} ${middle} ${end} 336`, far })
		}
	})
	return { view: '0 0 328 560', threads, out: 'M164 416L164 488', tickets, mark: { x: 116, y: 328, size: 96 }, cause: { tile: tile(112, 480, 104, 80, 16), at: 'translate(164 520) scale(1.68)' } }
}

export const CAUSE_DRAWINGS: Record<'wide' | 'narrow', CauseDrawing> = { wide: wide(), narrow: narrow() }
export const CAUSE_BANG = 'M-1.5-8.5h3v11h-3zM-1.5 5.5h3v3h-3z'
export const CAUSE_TICK = 'M-6 0.5l4 4 8-9'

const AT = [0, 40, 260, 540, 960, 1220]
const END = AT.length - 1

export function playCause(figure: HTMLElement): () => void {
	const reduced = matchMedia('(prefers-reduced-motion: reduce)')
	let clock = 0
	let last = 0
	let frame = 0
	let step = END
	let seen = false
	const show = (i: number) => {
		step = i
		figure.dataset.step = String(i)
	}
	const tick = (time: number) => {
		frame = 0
		clock += Math.max(0, Math.min(250, time - last))
		last = time
		let next = step
		while (next < END && AT[next + 1]! <= clock) next++
		if (next !== step) show(next)
		if (step !== END) frame = requestAnimationFrame(tick)
	}
	const run = () => {
		if (frame || step === END || !seen || document.hidden) return
		last = performance.now()
		frame = requestAnimationFrame(tick)
	}
	const stop = () => {
		cancelAnimationFrame(frame)
		frame = 0
	}
	const finish = () => {
		stop()
		step = END
		delete figure.dataset.step
	}
	const onVisible = () => (document.hidden ? stop() : run())
	if (reduced.matches) return finish
	show(0)
	const watch = new IntersectionObserver((entries) => {
		const e = entries[entries.length - 1]!
		seen = e.isIntersecting && (clock > 0 || e.intersectionRect.height >= 0.6 * Math.min(e.boundingClientRect.height, innerHeight))
		if (seen) run()
		else stop()
	}, { threshold: [0, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8] })
	watch.observe(figure)
	document.addEventListener('visibilitychange', onVisible)
	reduced.addEventListener('change', finish)
	return () => {
		watch.disconnect()
		document.removeEventListener('visibilitychange', onVisible)
		reduced.removeEventListener('change', finish)
		finish()
	}
}

const FROM = (to: number) => `:is(${Array.from({ length: to + 1 }, (_, i) => `[data-step="${i}"]`).join(', ')})`

export const CAUSE_CSS = `
.ds-cause { --drawn: 304px; --in: var(--ds-duration-glide) var(--ds-easing-out); width: 100%; container-type: inline-size; color: var(--ds-color-fg); font-family: var(--ds-font-heading); }
.ds-cause-art { position: relative; width: var(--drawn); }
.ds-cause-plot { position: relative; margin: var(--ds-space-md) 0 0 -4.792%; }
.ds-cause-plot > svg { display: block; width: 100%; height: auto; overflow: visible; }
.ds-cause-plot > .ds-cause-wide { display: none; }
.ds-cause-word { margin: 0; font-size: 24px; line-height: 24px; font-weight: var(--ds-font-weight-medium); letter-spacing: -0.02em; white-space: nowrap; }
.ds-cause-after { position: absolute; bottom: calc(var(--drawn) * 0.122 - 24px); left: calc(64.22% + var(--ds-space-md)); width: 6.5em; white-space: normal; }
.ds-cause-tile { fill: var(--ds-color-surface-subtle); }
.ds-cause-bang { fill: var(--ds-color-fg); opacity: 0; }
.ds-cause-tick { fill: none; stroke: var(--ds-color-surface-accent); stroke-width: 2; stroke-dasharray: 18 18; }
.ds-cause-pop { transform-box: fill-box; transform-origin: center; }
.ds-cause :is(.ds-cause-first, .ds-cause-found) .ds-cause-tile { fill: var(--ds-color-surface-accent); }
.ds-cause :is(.ds-cause-first, .ds-cause-found) .ds-cause-bang { fill: var(--ds-color-white); }
.ds-cause :is(.ds-cause-first, .ds-cause-found) .ds-cause-tick { stroke: var(--ds-color-white); }
.ds-cause .ds-cause-found .ds-cause-tick { stroke-width: 1.25; }
.ds-cause-threads path { fill: none; stroke-width: var(--ds-border-thread); stroke-dasharray: 1.2 2; stroke-dashoffset: 0.16; }
.ds-cause-trace path { stroke: var(--ds-color-thread); }
.ds-cause-live path { stroke: var(--ds-color-surface-accent); stroke-dasharray: 0.16 2; }
.ds-cause .ds-cause-threads :is(path:first-child, .ds-cause-out) { stroke: var(--ds-color-surface-accent); stroke-dasharray: 1 1; stroke-dashoffset: 0; }
.ds-cause :is(.ds-cause-threads path, .ds-cause-ticket) { --run: calc(240ms + 420ms * var(--far)); --there: calc(var(--run) * 0.84); }
.ds-cause[data-step] .ds-cause-ticket .ds-cause-pop { transition: opacity var(--in) calc(var(--turn) * 5ms), transform var(--in) calc(var(--turn) * 5ms); }
.ds-cause[data-step] .ds-cause-before { transition: opacity var(--in), transform var(--in); }
.ds-cause[data-step="0"] :is(.ds-cause-ticket .ds-cause-pop, .ds-cause-before), .ds-cause${FROM(2)} :is(.ds-cause-found .ds-cause-pop, .ds-cause-after) { opacity: 0; transform: translateY(8px); transition: none; }
.ds-cause${FROM(4)} .ds-cause-trace :is(path:first-child, .ds-cause-out) { stroke: var(--ds-color-fg); }
.ds-cause[data-step] .ds-cause-trace path:first-child { transition: stroke-dashoffset var(--ds-duration-slow) var(--ds-easing-in-out); }
.ds-cause${FROM(1)} .ds-cause-trace path:first-child, .ds-cause${FROM(2)} .ds-cause-trace .ds-cause-out { stroke-dashoffset: 1; transition: none; }
.ds-cause[data-step]:not(${FROM(2)}) .ds-cause-trace .ds-cause-out { transition: stroke-dashoffset var(--ds-duration-glide) var(--ds-easing-in-out); }
.ds-cause[data-step]:not(${FROM(2)}) :is(.ds-cause-found .ds-cause-pop, .ds-cause-after) { transition: opacity var(--in) 120ms, transform var(--in) 120ms; }
.ds-cause${FROM(3)} :is(.ds-cause-first, .ds-cause-found) .ds-cause-tile { fill: var(--ds-color-fg); }
.ds-cause${FROM(3)} :is(.ds-cause-first, .ds-cause-found) .ds-cause-bang { fill: var(--ds-color-surface-solid); opacity: 1; }
.ds-cause${FROM(4)} .ds-cause-tick { stroke-dashoffset: 18; opacity: 0; }
.ds-cause:is([data-step="4"], [data-step="5"]) :is(.ds-cause-first, .ds-cause-found) .ds-cause-tick { stroke-dashoffset: 0; opacity: 1; }
.ds-cause[data-step="4"] .ds-cause-found { --at: 0ms; }
.ds-cause[data-step="4"] .ds-cause-first { --at: 240ms; }
.ds-cause[data-step="4"] :is(.ds-cause-first, .ds-cause-found) .ds-cause-tile { transition: fill var(--ds-duration-press) var(--at); }
.ds-cause[data-step="4"] :is(.ds-cause-first, .ds-cause-found) .ds-cause-bang { transition: opacity 80ms linear var(--at); }
.ds-cause[data-step="4"] :is(.ds-cause-first, .ds-cause-found) .ds-cause-tick { transition: stroke-dashoffset var(--ds-duration-micro) var(--ds-easing-out) calc(var(--at) + 40ms), opacity 0s calc(var(--at) + 40ms); }
.ds-cause${FROM(3)} .ds-cause-live :is(path:first-child, .ds-cause-out) { stroke-dashoffset: -1; transition: none; }
.ds-cause:is([data-step="4"], [data-step="5"]) .ds-cause-live .ds-cause-out { transition: stroke-dashoffset 130ms linear; }
.ds-cause:is([data-step="4"], [data-step="5"]) .ds-cause-live path:first-child { transition: stroke-dashoffset var(--ds-duration-micro) linear 100ms; }
.ds-cause${FROM(4)} .ds-cause-threads path:not(:first-child, .ds-cause-out) { stroke-dashoffset: -1; transition: none; }
.ds-cause[data-step="5"] .ds-cause-threads path:not(:first-child, .ds-cause-out) { transition: stroke-dashoffset var(--run) linear; }
.ds-cause[data-step="5"] .ds-cause-ticket:not(.ds-cause-first) .ds-cause-tick { transition: stroke-dashoffset var(--ds-duration-micro) var(--ds-easing-out) var(--there), opacity 0s var(--there); }
.ds-cause[data-step="5"] .ds-cause-ticket:not(.ds-cause-first) .ds-cause-tile { transform-box: fill-box; transform-origin: center; animation: ds-cause-solved 220ms var(--ds-easing-out) var(--there); }
@keyframes ds-cause-solved { 30% { transform: scale(1.08); } }
@media (max-width: 359px) { .ds-cause { --drawn: 232px; } }
@media (prefers-reduced-motion: reduce) { .ds-cause * { transition: none !important; animation: none !important; } }
@media (min-width: 560px) {
  .ds-cause-art { width: auto; padding-top: calc(24px + var(--ds-space-md) - 1.5%); }
  .ds-cause-plot { margin: 0 0 -1.5%; }
  .ds-cause-plot > .ds-cause-narrow { display: none; }
  .ds-cause-plot > .ds-cause-wide { display: block; }
  .ds-cause-word { position: absolute; }
  .ds-cause-before { top: 0; left: 0; text-indent: -0.05em; }
  .ds-cause-after { right: 0; bottom: calc(22.333cqw + var(--ds-space-md)); left: auto; width: auto; white-space: nowrap; }
}
@media (min-width: 768px) {
  .ds-cause-word { line-height: 32px; }
  .ds-cause-art { padding-top: calc(32px + var(--ds-space-md) - 1.5%); }
}
`
