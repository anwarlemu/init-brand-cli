import { html, LitElement, nothing, type PropertyValues } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'
import { live } from 'lit/directives/live.js'
import { DsFormElement, define, uid } from '@/elements/lib/element'
import styles from 'virtual:tw'

export interface RadioOption { value: string, label: string, hint?: string, disabled?: boolean }

/**
 * @summary One of a few, all in view.
 * @fires input - The pick moved (read `value`).
 * @fires change - The pick moved (read `value`).
 */
export class RadioGroup extends DsFormElement {
	static styles = [DsFormElement.styles, styles]
	static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true }
	static dsField = true
	static properties = { options: { type: Array }, label: {}, name: {}, inline: { type: Boolean }, disabled: { type: Boolean, reflect: true }, required: { type: Boolean }, value: {} }

	options: RadioOption[] = []
	/** The group's name for assistive tech. */
	label = ''
	/** The form field's name (also the radios' group). */
	name?: string
	/** The options in a row. */
	inline = false
	disabled = false
	value?: string
	/** One must be picked for its form to send. */
	required = false
	private group = uid('radio')

	protected updated(changed: PropertyValues) {
		super.updated(changed)
		if (changed.has('value')) this.internals.setFormValue(this.value ?? null)
	}
	protected validityControl() {
		return this.renderRoot.querySelector<HTMLInputElement>('input:not(:disabled)')
	}
	formResetCallback() {
		this.value = this.getAttribute('value') ?? undefined
	}
	private onChange() {
		this.dispatchEvent(new Event('change', { bubbles: true, composed: true }))
	}

	render() {
		const name = this.name ?? this.group
		return html`<div data-ds="radio-group" role="radiogroup" aria-label=${this.label} class="ds-radios" data-inline=${ifDefined(this.inline ? 'true' : undefined)}>${this.options.map((o) => html`<label class="ds-radiorow" data-disabled=${ifDefined(this.inactive || o.disabled ? 'true' : undefined)}>
				<span class="ds-radio"><input type="radio" name=${name} .value=${o.value} .checked=${live(this.value === o.value)} ?disabled=${this.inactive || !!o.disabled} ?required=${this.required} aria-describedby=${ifDefined(o.hint ? `${name}-${o.value}` : undefined)} @input=${() => { this.value = o.value }} @change=${this.onChange}><i aria-hidden="true"></i></span>
				<span class="flex min-w-0 flex-col">
					<span>${o.label}</span>
					${o.hint ? html`<span id=${`${name}-${o.value}`} class="type-caption text-fg-muted">${o.hint}</span>` : nothing}
				</span>
			</label>`)}</div>`
	}
}

define('radio-group', RadioGroup)
