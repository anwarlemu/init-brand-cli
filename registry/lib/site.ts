import { LOGO_PATHS } from '@/lib/logos'

export interface SiteAction { label: string; href: string; variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'inverse' }
export interface SiteLink { label: string; href: string }

export const LINED_WORDMARK = {
	width: 359.34,
	height: 140,
	letters: LOGO_PATHS.letters,
	lines: Array.from({ length: 129 }, (_, i) => `M${(i * 2.8 + 0.7).toFixed(1)} 0V140`).join(''),
}
