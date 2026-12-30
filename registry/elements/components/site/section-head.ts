import { nothing } from 'lit'
import { html, literal } from 'lit/static-html.js'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

const LEVELS = { 1: literal`h1`, 2: literal`h2`, 3: literal`h3` }

/**
 * @summary A section's label, headline and paragraph.
 */
export class SectionHead extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layoutBox = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="section-head"]'))
	static properties = { label: {}, heading: {}, text: {}, layout: {}, level: { type: Number } }
	/** A word or two over the headline, in blue. */
	label?: string
	/** The headline (React's `title`). A line break in it shows from 768px up. */
	heading = ''
	/** The paragraph. */
	text?: string
	/** stack (the paragraph under the headline) or split (beside it). */
	layout: 'stack' | 'split' = 'stack'
	/** The heading's level. */
	level: 1 | 2 | 3 = 2

	render() {
		const H = LEVELS[this.level] ?? LEVELS[2]
		const split = this.layout === 'split'
		return html`<header data-ds="section-head" class=${`flex w-full flex-col gap-6 ${split ? 'lg:flex-row lg:items-end lg:justify-between lg:gap-16' : ''}`}>
			<div class="flex flex-col gap-4">
				${this.label ? html`<p class="type-label text-fg-accent">${this.label}</p>` : nothing}
				<${H} class="type-heading-1 text-fg md:whitespace-pre-line">${this.heading}</${H}>
			</div>
			${this.text ? html`<p class=${`type-body text-pretty text-fg-soft ${split ? 'max-w-115 lg:pb-3' : 'max-w-140'}`}>${this.text}</p>` : nothing}
		</header>`
	}
}

define('section-head', SectionHead)
