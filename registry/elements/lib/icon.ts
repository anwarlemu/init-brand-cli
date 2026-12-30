import { unsafeHTML } from 'lit/directives/unsafe-html.js'

export interface IconOptions {
	size?: number
	class?: string
	attrs?: Record<string, string | undefined>
}

const escape = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function iconMarkup(body: string, options: IconOptions = {}): string {
	const size = String(options.size ?? 16)
	const attrs: Record<string, string | undefined> = { xmlns: 'http://www.w3.org/2000/svg', width: size, height: size, fill: 'currentColor', viewBox: '0 0 256 256', class: options.class, ...options.attrs }
	return `<svg ${Object.entries(attrs).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}="${escape(v!)}"`).join(' ')}>${body}</svg>`
}

export const icon = (body: string, options: IconOptions = {}) => unsafeHTML(iconMarkup(body, options))
