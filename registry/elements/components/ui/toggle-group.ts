import { html } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

export type ToggleGroupOption = string | { value: string, label: string, disabled?: boolean }
export type ToggleGroupValue = string | string[] | null
const ITEM = { sm: 'h-5.5 px-2', md: 'h-7.5 px-3' } as const
export type ToggleGroupSize = keyof typeof ITEM

const norm = (o: ToggleGroupOption) => (typeof o === 'string' ? { value: o, label: o, disabled: false } : { disabled: false, ...o })
const fromAttribute = (v: string | null): ToggleGroupValue => (v === null ? null : v.trim().startsWith('[') ? JSON.parse(v) as string[] : v)

/**
 * @summary Buttons that stay pressed, on one track.
 * @fires input - A button was pressed (read `value`).
 * @fires change - A button was pressed (read `value`).
 */
export class ToggleGroup extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="toggle-group"]'))
	static properties = { options: { type: Array }, label: {}, multiple: { type: Boolean }, size: { reflect: true }, value: { converter: { fromAttribute } } }

	/** The buttons: a label that is its own value, or { value, label, disabled }. */
	options: ToggleGroupOption[] = []
	/** The group's name for assistive tech. */
	label = ''
	/** Several can stay on (the value is an array). */
	multiple = false
	/** sm (40px) or md (48px); 28 and 32px in a product surface in all. */
	size: ToggleGroupSize = 'md'
	value: ToggleGroupValue = null

	private on(v: string) {
		return Array.isArray(this.value) ? this.value.includes(v) : this.value === v
	}
	private press(v: string) {
		if (this.multiple) {
			const list = Array.isArray(this.value) ? this.value : []
			this.commit(list.includes(v) ? list.filter((x) => x !== v) : [...list, v])
		} else this.commit(this.value === v ? null : v)
	}

	render() {
		const item = ITEM[this.size] ?? ITEM.md
		const classes = `inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-chip whitespace-nowrap type-ui-strong text-fg-soft select-none transition-[background-color,color] duration-160 ease-out not-aria-pressed:hover:not-disabled:text-fg aria-pressed:bg-surface-raised aria-pressed:shadow-ds-control aria-pressed:text-fg disabled:cursor-not-allowed disabled:text-action-disabled-fg ${item}`
		return html`<div data-ds="toggle-group" role="group" aria-label=${this.label} class="inline-flex max-w-full rounded-frame border border-edge bg-surface-field"><div class="flex min-w-0 items-center gap-1 overflow-x-auto p-1 fade-x">${this.options.map(norm).map((o) => html`<button type="button" aria-pressed=${String(this.on(o.value))} ?disabled=${o.disabled} class=${classes} @click=${() => this.press(o.value)}>${o.label}</button>`)}</div></div>`
	}
}

define('toggle-group', ToggleGroup)
