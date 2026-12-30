import { html, type PropertyValues } from 'lit'
import { DsElement, define, HostLayoutController, tagName } from '@/elements/lib/element'
import styles from 'virtual:tw'

export type AccordionValue = string | string[] | null

/**
 * @summary A stack of disclosures, one open at a time or several.
 * @slot - The rows: <init-accordion-item>.
 * @fires input - A row opened or closed (read `value`).
 * @fires change - A row opened or closed (read `value`).
 */
export class Accordion extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="accordion"]'))
	static properties = {
		multiple: { type: Boolean },
		value: { converter: { fromAttribute: (v: string | null) => (v?.trim().startsWith('[') ? JSON.parse(v) : v || null), toAttribute: (v: AccordionValue) => (Array.isArray(v) ? JSON.stringify(v) : v) } },
	}

	/** Several rows stay open. */
	multiple = false
	/** The open row's value, or the list of them with `multiple`. */
	value: AccordionValue = null

	private list() {
		return Array.isArray(this.value) ? this.value : this.value ? [this.value] : []
	}
	/** Whether the row with this value is open (read by the items). */
	isOpen(v: string) {
		return this.list().includes(v)
	}
	/** Opens or closes the row with this value (the items' press). */
	toggle(v: string) {
		const open = this.list()
		if (this.multiple) this.commit(open.includes(v) ? open.filter((x) => x !== v) : [...open, v])
		else this.commit(open.includes(v) ? null : v)
	}

	protected updated(changed: PropertyValues<this>) {
		super.updated(changed)
		if (changed.has('value')) for (const item of this.querySelectorAll<HTMLElement & { requestUpdate?(): void }>(tagName('accordion-item'))) item.requestUpdate?.()
	}

	render() {
		return html`<div data-ds="accordion" class="border-t border-edge"><slot></slot></div>`
	}
}

define('accordion', Accordion)
