import { html } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { copyText } from '@/lib/code'
import styles from 'virtual:tw'

export const COPY_BUTTON =
	'rounded-control ds-copy relative inline-flex h-control-sm shrink-0 cursor-pointer items-center justify-center bg-transparent px-3 type-label text-fg-muted select-none transition-[background-color,color,scale] duration-(--ds-duration-micro) ease-out hover:bg-action-ghost-hover hover:text-fg active:scale-[0.97] motion-reduce:active:scale-100 before:absolute before:-inset-y-1 before:inset-x-0'

/**
 * @summary A quiet button that copies text and says so.
 * @fires copy - After copying; detail.text.
 */
export class CopyButton extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('button'))
	static properties = { text: {}, label: {}, copiedLabel: { attribute: 'copied-label' }, name: {}, selectId: { attribute: 'select-id' }, copied: { state: true } }
	text = ''
	label = 'Copy'
	copiedLabel = 'Copied'
	/** Its accessible name. */
	name = 'Copy code'
	selectId?: string
	private copied = false
	private timer = 0

	disconnectedCallback() {
		super.disconnectedCallback()
		clearTimeout(this.timer)
	}

	private async copy() {
		const ok = await copyText(this.text)
		if (!ok) {
			const root = this.getRootNode() as Document | ShadowRoot
			const target = this.selectId ? root.getElementById?.(this.selectId) : null
			if (target) window.getSelection()?.selectAllChildren(target)
			return
		}
		this.copied = true
		this.emit('copy', { text: this.text })
		clearTimeout(this.timer)
		this.timer = window.setTimeout(() => (this.copied = false), 2000)
	}

	render() {
		return html`<span data-ds="copy-button" class="contents"><button type="button" aria-label=${this.name} data-copied=${ifDefined(this.copied ? '' : undefined)} class=${COPY_BUTTON} @click=${this.copy}><span aria-hidden="true" class="grid justify-items-center"><span class="ds-copy-idle [grid-area:1/1]">${this.label}</span><span class="ds-copy-done [grid-area:1/1]">${this.copiedLabel}</span></span></button><span role="status" class="sr-only">${this.copied ? this.copiedLabel : ''}</span></span>`
	}
}

define('copy-button', CopyButton)
