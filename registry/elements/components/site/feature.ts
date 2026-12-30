import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

/**
 * @summary A headline and paragraph beside a picture of the product.
 * @slot - The picture: a window, a stamp, a chat.
 */
export class Feature extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="feature"]'))
	static properties = { number: { type: Number }, label: {}, heading: {}, text: {}, points: { type: Array }, flip: { type: Boolean } }
	/** A number in a blue tile over the label. */
	number?: number
	/** A word or two over the headline, in blue. */
	label?: string
	/** The headline (React's `title`). */
	heading = ''
	text?: string
	/** Short lines under the paragraph. */
	points: string[] = []
	/** The picture on the left. */
	flip = false

	render() {
		const points = this.points ?? []
		return html`<div data-ds="feature" class=${`grid w-full items-center gap-12 lg:gap-16 ${this.flip ? 'lg:grid-cols-[3fr_2fr]' : 'lg:grid-cols-[2fr_3fr]'}`}>
			<div class=${`flex flex-col items-start ${this.flip ? 'lg:order-last' : ''}`}>
				${this.number !== undefined && this.number !== null ? html`<span class="mb-6 flex size-10 items-center justify-center notch-control bg-action-primary type-ui text-action-primary-fg">${this.number}</span>` : nothing}
				${this.label ? html`<p class="mb-4 type-label text-fg-accent">${this.label}</p>` : nothing}
				<h2 class="type-heading-2 text-fg">${this.heading}</h2>
				${this.text ? html`<p class="mt-6 max-w-115 type-body text-pretty text-fg-soft">${this.text}</p>` : nothing}
				${points.length ? html`<ul role="list" class="mt-6 flex flex-col gap-3">${points.map((p) => html`<li class="flex items-center gap-3 type-ui text-fg"><span class="size-2 shrink-0 bg-action-primary" aria-hidden="true"></span>${p}</li>`)}</ul>` : nothing}
			</div>
			<div class="min-w-0"><slot></slot></div>
		</div>`
	}
}

define('feature', Feature)
