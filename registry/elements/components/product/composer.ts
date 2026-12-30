import { html } from 'lit'
import { live } from 'lit/directives/live.js'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import '@/elements/components/ui/button'
import '@/elements/components/ui/kbd'
import styles from 'virtual:tw'

/**
 * @summary The field for writing to Init, with its button.
 * @slot - Buttons under the field, on the left.
 * @fires value-change - While typing, with the text in detail.
 * @fires send - With the message in detail, on the button or Enter.
 */
export class Composer extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="composer"]'))
	static properties = { label: {}, action: {}, value: {}, busy: { type: Boolean } }
	/** The field's name and its placeholder. */
	label = 'Message Init'
	/** The button's words. */
	action = 'Ask Init'
	value = ''
	/** A reply is being written: nothing can be sent. */
	busy = false

	private set(value: string) {
		this.value = value
		this.dispatchEvent(new CustomEvent('value-change', { bubbles: true, composed: true, detail: value }))
	}
	private send() {
		const message = this.value.trim()
		if (!message || this.busy) return
		this.dispatchEvent(new CustomEvent('send', { bubbles: true, composed: true, detail: message }))
		this.set('')
		this.renderRoot.querySelector('textarea')?.focus()
	}
	private onKeyDown(event: KeyboardEvent) {
		if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return
		event.preventDefault()
		this.send()
	}

	render() {
		return html`<div data-ds="composer" class="flex w-full flex-col gap-2">
			<textarea rows="3" aria-label=${this.label} placeholder=${this.label} .value=${live(this.value)} @input=${(e: Event) => this.set((e.target as HTMLTextAreaElement).value)} @keydown=${this.onKeyDown} class="block w-full resize-none notch-container border rim-edge-card bg-surface-raised p-3.5 type-body-lg shadow-ds-rest transition-[box-shadow] duration-160 ease-out text-fg outline-none placeholder:text-fg-muted focus-visible:rim-edge-focus focus-visible:rim-thick focus-visible:shadow-ds-field-focus max-md:text-input"></textarea>
			<div class="flex items-center justify-between gap-2">
				<div class="flex min-w-0 items-center gap-1"><slot></slot></div>
				<init-button size="sm" ?disabled=${!this.value.trim() || this.busy} @click=${() => this.send()}>${this.action} <init-kbd>↵</init-kbd></init-button>
			</div>
		</div>`
	}
}

define('composer', Composer)
