import { html, LitElement, type PropertyValues } from 'lit'
import { DsFormElement, define } from '@/elements/lib/element'
import styles from 'virtual:tw'

/**
 * @summary On or off, with no words.
 * @fires input - It was turned (read `checked`).
 * @fires change - It was turned (read `checked`).
 */
export class Switch extends DsFormElement {
	static styles = [DsFormElement.styles, styles]
	static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true }
	static properties = { checked: { type: Boolean, reflect: true }, label: {}, disabled: { type: Boolean, reflect: true }, name: {}, required: { type: Boolean } }

	checked = false
	/** What it turns, for assistive tech (the row beside it says it for the eye). */
	label = ''
	disabled = false
	name?: string

	/** It must be on for its form to send. */
	required = false

	syncValidity() {
		this.setMissing(this.required && !this.checked, 'checkbox', this.renderRoot.querySelector('button'))
	}
	protected updated(changed: PropertyValues) {
		super.updated(changed)
		if (changed.has('checked')) this.internals.setFormValue(this.checked ? 'on' : null)
	}
	render() {
		return html`<button data-ds="switch" type="button" role="switch" class="ds-switch" aria-checked=${String(this.checked)} aria-label=${this.label} ?disabled=${this.inactive} @click=${() => this.commit(!this.checked, 'checked')}><span aria-hidden="true"></span></button>`
	}
}

define('switch', Switch)
