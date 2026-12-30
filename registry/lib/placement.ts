export type Side = 'top' | 'right' | 'bottom' | 'left'
export type Align = 'start' | 'center' | 'end'
export interface Box { left: number, top: number, right: number, bottom: number, width: number, height: number }

const MARGIN = 8
const OPPOSITE: Record<Side, Side> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' }
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(n, hi))

export function place(a: Box, w: number, h: number, vw: number, vh: number, side: Side, align: Align, gap: number) {
	const room: Record<Side, number> = { top: a.top - MARGIN, bottom: vh - a.bottom - MARGIN, left: a.left - MARGIN, right: vw - a.right - MARGIN }
	const need = (side === 'top' || side === 'bottom' ? h : w) + gap
	const s = room[side] < need && room[OPPOSITE[side]] > room[side] ? OPPOSITE[side] : side
	let x: number
	let y: number
	if (s === 'top' || s === 'bottom') {
		y = s === 'bottom' ? a.bottom + gap : a.top - gap - h
		x = align === 'start' ? a.left : align === 'end' ? a.right - w : a.left + a.width / 2 - w / 2
	} else {
		x = s === 'right' ? a.right + gap : a.left - gap - w
		y = align === 'start' ? a.top : align === 'end' ? a.bottom - h : a.top + a.height / 2 - h / 2
	}
	x = Math.max(MARGIN, Math.min(x, vw - w - MARGIN))
	y = Math.max(MARGIN, Math.min(y, vh - h - MARGIN))
	const ox = s === 'left' ? w : s === 'right' ? 0 : clamp(a.left + a.width / 2 - x, 0, w)
	const oy = s === 'top' ? h : s === 'bottom' ? 0 : clamp(a.top + a.height / 2 - y, 0, h)
	return { x: Math.round(x), y: Math.round(y), side: s, origin: `${Math.round(ox)}px ${Math.round(oy)}px` }
}
