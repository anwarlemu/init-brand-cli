export interface SiteAction { label: string; href: string; variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'inverse' }
export interface SiteLink { label: string; href: string }

const round = (n: number) => Math.round(n * 1000) / 1000
const STROKE = 30.769

function lettering(count: number) {
	const at = Array.from({ length: count }, (_, i) => (STROKE / count) * (i + 0.5))
	const each = (draw: (d: number) => string) => at.map(draw).join('')
	const stem = (x: number, top: number) => each((d) => `M${round(x + d)} ${top}V140`)
	const dot = (x: number) => at.slice(0, Math.floor(count / 2)).map((d) => `M${round(x + d)} ${round(d)}H${round(x + STROKE - d)}V${round(STROKE - d)}H${round(x + d)}Z`).join('')
	const arch = each((d) => `M${round(59.341 + d)} 140V${round(46.154 + d)}H${round(175.824 - 0.4142 * d)}L${round(195.605 - d)} ${round(65.934 + 0.4142 * d)}V140`)
	const bar = each((d) => `M273.63 ${round(46.154 + d)}H359.341`)
	return stem(0, 46.154) + dot(0) + arch + stem(224.18, 46.154) + dot(224.18) + stem(295.6, 6.593) + bar
}

export const LINED_WORDMARK = { width: 359.34, height: 140, lines: lettering(11), phone: lettering(5) }
