import { html, nothing } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

/**
 * @summary What shows where a list is empty: an icon, a title, a line and the actions that fill it.
 * @slot - The actions (buttons).
 * @slot icon - A 20px Phosphor icon.
 */
export class Empty extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="empty"]'))
	static properties = { heading: {}, description: {} }

	/** What is missing (React's `title`; `title` is HTML's tooltip attribute). */
	heading = ''
	/** One muted line on how to fill it. */
	description?: string

	render() {
		return html`<div data-ds="empty" class="flex w-full flex-col items-center gap-2 relative plate-container rim-edge px-6 py-12 text-center">${this.hasSlot('icon') ? html`<span class="mb-2 flex size-10 items-center justify-center notch-control bg-surface-subtle text-fg-accent" aria-hidden="true"><slot name="icon"></slot></span>` : nothing}<p class="type-heading-4 text-fg">${this.heading}</p>${this.description ? html`<p class="max-w-sm type-ui text-fg-muted">${this.description}</p>` : nothing}${this.hasSlot() ? html`<div class="mt-4 flex flex-wrap justify-center gap-3"><slot></slot></div>` : nothing}</div>`
	}
}

define('empty', Empty)
