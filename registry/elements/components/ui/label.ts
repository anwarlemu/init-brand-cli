import { html, nothing, type PropertyValues } from 'lit'
import { DsElement, define } from '@/elements/lib/element'
import styles from 'virtual:tw'

/**
 * @summary A label for one control.
 * @slot - The label's text.
 */
export class Label extends DsElement {
	static styles = [DsElement.styles, styles]
	static properties = { htmlFor: { attribute: 'for' }, hint: {} }

	/** The id of the control it names (the `for` attribute). */
	htmlFor?: string
	/** A muted note after the label, such as "Optional". */
	hint?: string

	private target() {
		if (!this.htmlFor) return null
		const root = this.getRootNode() as Document | ShadowRoot
		return root.getElementById?.(this.htmlFor) ?? null
	}
	private name() {
		return [this.textContent?.replace(/\s+/g, ' ').trim(), this.hint].filter(Boolean).join(' ')
	}
	protected updated(changed: PropertyValues) {
		super.updated(changed)
		this.target()?.setAttribute('aria-label', this.name())
	}
	connectedCallback() {
		super.connectedCallback()
		queueMicrotask(() => this.requestUpdate())
	}
	private onClick() {
		const t = this.target()
		if (!t) return
		const text = t.matches('init-input, init-textarea, textarea, input:not([type=checkbox], [type=radio], [type=range], [type=button], [type=submit], [type=reset], [type=color], [type=file])')
		t.focus({ focusVisible: text } as FocusOptions)
		t.click()
	}

	render() {
		return html`<label data-ds="label" class="inline-flex items-baseline gap-1.5 type-label text-fg-soft" @click=${this.onClick}><slot @slotchange=${() => this.requestUpdate()}></slot>${this.hint ? html`<span class="text-fg-muted">${this.hint}</span>` : nothing}</label>`
	}
}

define('label', Label)
