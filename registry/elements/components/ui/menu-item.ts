import { html, LitElement } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'
import { DsElement, define } from '@/elements/lib/element'
import styles from 'virtual:tw'

/**
 * @summary One row of a menu.
 * @slot - The row: an icon, the label, a count or a check.
 * @fires select - The row was chosen.
 */
export class MenuItem extends DsElement {
	static styles = [DsElement.styles, styles]
	static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true }
	static properties = { href: {}, current: { type: Boolean }, danger: { type: Boolean }, disabled: { type: Boolean, reflect: true }, keepOpen: { type: Boolean, attribute: 'keep-open' }, itemRole: { attribute: false }, checked: { attribute: false } }
	static get observedAttributes() {
		return [...super.observedAttributes, 'role', 'aria-checked']
	}

	href?: string
	/** The current choice, in Medium. */
	current = false
	/** The red for leaving or deleting. */
	danger = false
	disabled = false
	/** Choosing it leaves the menu open. */
	keepOpen = false
	/** The button's role: menuitem, or menuitemradio and menuitemcheckbox (the `role` attribute). */
	itemRole = 'menuitem'
	/** A radio or checkbox row's state (the `aria-checked` attribute). */
	checked?: boolean

	attributeChangedCallback(name: string, old: string | null, value: string | null) {
		if (name === 'role' || name === 'aria-checked') {
			if (value === null) return
			if (name === 'role') this.itemRole = value
			else this.checked = value === 'true'
			this.removeAttribute(name)
			return
		}
		super.attributeChangedCallback(name, old, value)
	}

	private choose = () => {
		this.emit('select')
	}

	render() {
		const current = this.current ? 'true' : undefined
		const checked = this.checked === undefined ? undefined : String(this.checked)
		return this.href && !this.disabled
			? html`<a data-ds="menu-item" href=${this.href} role=${this.itemRole} class="rounded-control flex h-control-sm w-full shrink-0 cursor-pointer items-center gap-2 px-2 text-left type-ui text-fg outline-none transition-[background-color] duration-160 ease-standard hover:bg-action-ghost-hover focus-visible:bg-action-ghost-hover aria-[current=true]:font-medium disabled:cursor-not-allowed disabled:text-fg-faint disabled:hover:bg-transparent data-danger:text-fg-danger data-danger:hover:bg-surface-danger data-danger:focus-visible:bg-surface-danger max-md:h-auto max-md:min-h-control-touch" aria-current=${ifDefined(current)} aria-checked=${ifDefined(checked)} ?data-danger=${this.danger} @click=${this.choose}><slot></slot></a>`
			: html`<button data-ds="menu-item" type="button" role=${this.itemRole} class="rounded-control flex h-control-sm w-full shrink-0 cursor-pointer items-center gap-2 px-2 text-left type-ui text-fg outline-none transition-[background-color] duration-160 ease-standard hover:bg-action-ghost-hover focus-visible:bg-action-ghost-hover aria-[current=true]:font-medium disabled:cursor-not-allowed disabled:text-fg-faint disabled:hover:bg-transparent data-danger:text-fg-danger data-danger:hover:bg-surface-danger data-danger:focus-visible:bg-surface-danger max-md:h-auto max-md:min-h-control-touch" aria-current=${ifDefined(current)} aria-checked=${ifDefined(checked)} ?data-danger=${this.danger} ?disabled=${this.disabled} @click=${this.choose}><slot></slot></button>`
	}
}

define('menu-item', MenuItem)
