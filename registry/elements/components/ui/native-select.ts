import { html, LitElement, type PropertyValues } from 'lit'
import CaretDown from 'virtual:icon/caret-down'
import { ifDefined } from 'lit/directives/if-defined.js'
import { DsFormElement, define } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import styles from 'virtual:tw'

const SIZES = { sm: 'h-control-sm pr-8 pl-2.5', md: 'h-control-md pr-9 pl-3', lg: 'h-control-lg pr-10 pl-4' } as const
const CHEVRON = { sm: 'right-2.5', md: 'right-3', lg: 'right-4' } as const
export type NativeSelectSize = keyof typeof SIZES

/**
 * @summary The browser's own select, drawn as the input.
 * @slot - The <option>s (copied into the select).
 * @fires input - The pick changed (read `value`).
 * @fires change - The pick changed (read `value`).
 */
export class NativeSelect extends DsFormElement {
	static styles = [DsFormElement.styles, styles]
	static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true }
	static dsField = true
	static properties = {
		value: {},
		name: {},
		size: { reflect: true },
		disabled: { type: Boolean, reflect: true },
		required: { type: Boolean },
		invalid: { type: Boolean, reflect: true },
		label: { attribute: 'aria-label' },
		description: { attribute: 'aria-description' },
	}

	/** The picked option's value (the first option's when unset, as a select's). */
	value?: string
	name?: string
	/** sm (40px), md (48px) or lg (56px); 28, 32 and 36px in a product surface. */
	size: NativeSelectSize = 'md'
	disabled = false
	required = false
	/** A red line (with the message beside it). */
	invalid = false
	/** The name for assistive tech, passed to the inner select. */
	label?: string
	/** The description or error, passed to the inner select (a field sets it). */
	description?: string
	private observer = new MutationObserver(() => this.requestUpdate())

	connectedCallback() {
		super.connectedCallback()
		this.observer.observe(this, { childList: true, subtree: true, characterData: true, attributes: true })
	}
	disconnectedCallback() {
		super.disconnectedCallback()
		this.observer.disconnect()
	}

	private get select() {
		return this.renderRoot.querySelector('select')
	}
	protected updated(changed: PropertyValues) {
		super.updated(changed)
		const select = this.select
		if (!select) return
		if (this.value === undefined) this.value = select.value
		else if (select.value !== this.value) select.value = this.value
		this.internals.setFormValue(this.value ?? null)
		this.syncValidity()
	}
	protected validityControl() {
		return this.renderRoot.querySelector<HTMLSelectElement>('select')
	}
	formResetCallback() {
		this.value = this.getAttribute('value') ?? undefined
	}
	private onInput(event: Event) {
		this.value = (event.target as HTMLSelectElement).value
	}
	private onChange() {
		this.dispatchEvent(new Event('change', { bubbles: true, composed: true }))
	}

	render() {
		const size = SIZES[this.size] ? this.size : 'md'
		const options = [...this.querySelectorAll('option')]
		const classes = ['w-full min-w-0 cursor-pointer appearance-none notch-field border rim-edge-strong bg-surface-field type-ui text-fg outline-none transition-[background-color,box-shadow] duration-160 ease-out hover:not-disabled:bg-surface-hover focus-visible:rim-edge-focus focus-visible:rim-thick focus-visible:shadow-ds-field-focus aria-invalid:rim-edge-danger aria-invalid:bg-surface-danger disabled:cursor-not-allowed disabled:text-fg-faint max-md:text-input pointer-coarse:text-input', SIZES[size]].join(' ')
		return html`<select name=${ifDefined(this.name)} ?disabled=${this.inactive} ?required=${this.required} aria-invalid=${ifDefined(this.invalid ? 'true' : undefined)} aria-label=${ifDefined(this.label)} aria-description=${ifDefined(this.description)} class=${classes} @input=${this.onInput} @change=${this.onChange}>${options.map((o) => html`<option value=${o.value} ?disabled=${o.disabled}>${o.text}</option>`)}</select>${icon(CaretDown, { size: 16, class: `pointer-events-none absolute text-fg-muted ${CHEVRON[size]}`, attrs: { 'aria-hidden': 'true' } })}`
	}
}

define('native-select', NativeSelect)
