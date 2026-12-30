import { html, nothing } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'
import { DsElement, define } from '@/elements/lib/element'
import styles from 'virtual:tw'

/**
 * @summary A label over one control, with a description or an error under it.
 * @slot - The control: <init-input>, <init-textarea>, <init-native-select>, or any input.
 */
export class Field extends DsElement {
	static styles = [DsElement.styles, styles]
	static properties = { label: {}, description: {}, error: {} }

	/** The label over the control. */
	label = ''
	/** A line under the control: what to type, or what happens next. */
	description?: string
	/** What is wrong, in the description's place (the control turns red). */
	error?: string

	private control() {
		return [...this.children].find((c) => !c.hasAttribute('slot')) as (HTMLElement & { invalid?: boolean }) | undefined
	}
	protected updated() {
		const c = this.control()
		if (!c) return
		c.setAttribute('aria-label', this.label)
		const text = this.error || this.description
		if (text) c.setAttribute('aria-description', text)
		else c.removeAttribute('aria-description')
		if ('invalid' in c) c.invalid = !!this.error
	}

	render() {
		const text = this.error || this.description
		return html`<label class="type-label text-fg-soft" @click=${() => this.control()?.focus()}>${this.label}</label>
			<slot @slotchange=${() => this.updated()}></slot>
			${text ? html`<p class=${`type-caption ${this.error ? 'text-fg-danger' : 'text-fg-muted'}`} role=${ifDefined(this.error ? 'alert' : undefined)}>${text}</p>` : nothing}`
	}
}

define('field', Field)
