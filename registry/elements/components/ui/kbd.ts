import { html } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import styles from 'virtual:tw'

/**
 * @summary A key.
 * @slot - The key's name or symbol.
 */
export class Kbd extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('kbd'))

	render() {
		return html`<kbd data-ds="kbd" class="inline-flex h-4.5 min-w-4.5 shrink-0 items-center justify-center gap-1 rounded-check border border-kbd-edge bg-kbd px-1 font-code text-small whitespace-nowrap text-fg-soft select-none"><slot></slot></kbd>`
	}
}

define('kbd', Kbd)
