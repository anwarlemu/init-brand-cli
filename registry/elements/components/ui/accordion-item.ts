import { html } from 'lit'
import CaretDown from 'virtual:icon/caret-down'
import { accordionOf } from '@/elements/controllers/accordion'
import { DsElement, define, uid } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import styles from 'virtual:tw'

/**
 * @summary One row of an accordion.
 * @slot - The answer.
 * @slot title - The question, in place of `heading`.
 */
export class AccordionItem extends DsElement {
	static styles = [DsElement.styles, styles]
	static properties = { value: {}, heading: {}, disabled: { type: Boolean } }

	/** The value the accordion opens it by. */
	value = ''
	/** The question (React's `title`). */
	heading?: string
	disabled = false
	private rowId = uid('accordion')

	render() {
		const ctx = accordionOf(this)
		const open = ctx?.isOpen(this.value) ?? false
		return html`<div data-ds="accordion-item" class="border-b border-edge" data-open=${String(open)}>
			<h3>
				<button id=${`${this.rowId}-head`} type="button" aria-expanded=${String(open)} aria-controls=${`${this.rowId}-body`} ?disabled=${this.disabled} class="flex min-h-control-lg w-full cursor-pointer items-center justify-between gap-6 py-5 text-left type-body text-fg-soft transition-[color] duration-160 ease-standard hover:text-fg aria-expanded:text-fg disabled:cursor-not-allowed disabled:text-fg-faint" @click=${() => ctx?.toggle(this.value)}><slot name="title">${this.heading}</slot>${icon(CaretDown, { size: 16, class: 'ds-accordion-chev shrink-0 text-fg-muted', attrs: { 'aria-hidden': 'true' } })}</button>
			</h3>
			<div id=${`${this.rowId}-body`} role="region" aria-labelledby=${`${this.rowId}-head`} ?inert=${!open} class="ds-collapse" data-open=${String(open)}>
				<div><div class="ds-collapse-body max-w-measure pb-6 type-body text-fg-soft"><slot></slot></div></div>
			</div>
		</div>`
	}
}

define('accordion-item', AccordionItem)
